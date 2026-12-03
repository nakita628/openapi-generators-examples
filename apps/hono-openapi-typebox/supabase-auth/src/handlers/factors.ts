import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchemaSchema,
  AccessTokenResponseSchemaSchema,
  MFARecoveryCodesStatusSchemaSchema,
  MFARecoveryCodesSchemaSchema,
  TOTPPhoneChallengeResponseSchema,
  WebAuthnChallengeResponseSchema,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const factorsHandler = new Hono()
  .post(
    '/factors',
    describeRoute({
      summary: 'Begin enrolling a new factor for MFA.',
      description:
        'Starts enrollment of a `totp`, `phone` or `webauthn` factor. Recovery codes are not enrolled through this endpoint; use `POST /factors/recovery-codes` instead.\n',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description:
            "A new factor was created in the unverified state. Call `POST /factors/{factorId}/verify' to verify it.\n",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String()),
                    type: Type.Optional(
                      Type.Union([
                        Type.Literal('totp'),
                        Type.Literal('phone'),
                        Type.Literal('webauthn'),
                      ]),
                    ),
                    totp: Type.Optional(
                      Type.Object({
                        qr_code: Type.Optional(Type.String()),
                        secret: Type.Optional(Type.String()),
                        uri: Type.Optional(Type.String()),
                      }),
                    ),
                    phone: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponseResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          factor_type: Type.Union([
            Type.Literal('totp'),
            Type.Literal('phone'),
            Type.Literal('webauthn'),
          ]),
          friendly_name: Type.Optional(Type.String()),
          issuer: Type.Optional(Type.String({ format: 'uri' })),
          phone: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/challenge',
    describeRoute({
      summary: 'Create a new challenge for a MFA factor.',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description:
            'A new challenge was generated for the factor. Use `POST /factors/{factorId}/verify` to verify the challenge.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([TOTPPhoneChallengeResponseSchema, WebAuthnChallengeResponseSchema]),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ factorId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          channel: Type.Optional(Type.Union([Type.Literal('sms'), Type.Literal('whatsapp')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/:factorId/verify',
    describeRoute({
      summary: 'Verify a challenge on a factor.',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description:
            'This challenge has been verified. Client libraries should replace their stored access and refresh tokens with the ones provided in this response. These new credentials have an increased Authenticator Assurance Level (AAL).\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessTokenResponseSchemaSchema)),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '429': RateLimitResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ factorId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          challenge_id: Type.String({ format: 'uuid' }),
          code: Type.Optional(Type.String()),
          webauthn: Type.Optional(
            Type.Object({
              type: Type.Union([Type.Literal('create'), Type.Literal('request')], {
                description: 'Type of WebAuthn operation',
              }),
              credential_response: Type.Object(
                {},
                { description: 'WebAuthn credential response from the client' },
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/factors/:factorId',
    describeRoute({
      summary: 'Remove a MFA factor from a user.',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description:
            "This MFA factor is removed (unenrolled) and cannot be used for increasing the AAL level of user's sessions. Client libraries should use the `POST /token?grant_type=refresh_token` endpoint to get a new access and refresh token with a decreased AAL.\n",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '422': {
          description:
            "Unprocessable entity. Returned when the factor is a recovery-code factor (use `DELETE /factors/recovery-codes` instead), when unenrolling the user's last verified second factor would leave recovery codes as the only second factor, or when the session does not have the required AAL.\n",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'validation_failed',
                  value: { error_code: 'validation_failed' },
                },
                example1: {
                  summary: 'mfa_recovery_codes_sole_factor',
                  value: { error_code: 'mfa_recovery_codes_sole_factor' },
                },
                example2: {
                  summary: 'insufficient_aal',
                  value: { error_code: 'insufficient_aal' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ factorId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/factors/recovery-codes',
    describeRoute({
      summary: "Get the status of the user's MFA recovery codes.",
      description:
        'Returns the recovery-code factor ID together with the total number of codes and how many are still unused. Code values are never returned after generation. Works regardless of whether recovery-code enrollment or verification is enabled on the server.\n',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description: "The user's recovery-code status.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MFARecoveryCodesStatusSchemaSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden error. Anonymous users cannot use recovery codes.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: { summary: 'no_authorization', value: { error_code: 'no_authorization' } },
              },
            },
          },
        },
        '404': {
          description: 'The user has not enrolled recovery codes.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'mfa_factor_not_found',
                  value: { error_code: 'mfa_factor_not_found' },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/recovery-codes',
    describeRoute({
      summary: "Generate the user's one-time set of MFA recovery codes.",
      description:
        "Creates a verified `recovery_code` factor together with a set of single-use codes. The plaintext codes are returned exactly once, in canonical form. Requires an AAL2 session and at least one other verified factor, because recovery codes can never be the user's only second factor. Use `POST /factors/recovery-codes/regenerate` to rotate an existing set.\n",
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description:
            'Recovery codes were generated. Show the `codes` to the user now; they cannot be retrieved again.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MFARecoveryCodesSchemaSchema)),
            },
          },
        },
        '400': BadRequestResponseResponse,
        '403': {
          description:
            'Forbidden error. Requires an AAL2 session; anonymous users cannot use recovery codes.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: { summary: 'insufficient_aal', value: { error_code: 'insufficient_aal' } },
                example1: {
                  summary: 'no_authorization',
                  value: { error_code: 'no_authorization' },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable entity. Recovery-code enrollment is disabled on the server, the user has no other verified factor, recovery codes are already enrolled (use `POST /factors/recovery-codes/regenerate`), the friendly name is already used by another factor, or the user has reached the maximum number of enrolled or verified factors.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'mfa_recovery_codes_enroll_not_enabled',
                  value: { error_code: 'mfa_recovery_codes_enroll_not_enabled' },
                },
                example1: {
                  summary: 'mfa_recovery_codes_sole_factor',
                  value: { error_code: 'mfa_recovery_codes_sole_factor' },
                },
                example2: {
                  summary: 'mfa_verified_factor_exists',
                  value: { error_code: 'mfa_verified_factor_exists' },
                },
                example3: {
                  summary: 'mfa_factor_name_conflict',
                  value: { error_code: 'mfa_factor_name_conflict' },
                },
                example4: {
                  summary: 'too_many_enrolled_mfa_factors',
                  value: { error_code: 'too_many_enrolled_mfa_factors' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          friendly_name: Type.Optional(
            Type.String({
              description:
                "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/factors/recovery-codes',
    describeRoute({
      summary: "Revoke the user's MFA recovery codes.",
      description:
        'Removes the recovery-code factor and all of its codes. Sessions that reached AAL2 with a recovery code are downgraded to AAL1. Requires an AAL2 session. Works regardless of whether recovery-code enrollment or verification is enabled on the server.\n',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description: 'The recovery-code factor was removed.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'Forbidden error. Requires an AAL2 session; anonymous users cannot use recovery codes.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: { summary: 'insufficient_aal', value: { error_code: 'insufficient_aal' } },
                example1: {
                  summary: 'no_authorization',
                  value: { error_code: 'no_authorization' },
                },
              },
            },
          },
        },
        '404': {
          description: 'The user has not enrolled recovery codes.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'mfa_factor_not_found',
                  value: { error_code: 'mfa_factor_not_found' },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/recovery-codes/verify',
    describeRoute({
      summary: 'Verify a recovery code and upgrade the session to AAL2.',
      description:
        'Redeems one single-use recovery code from an AAL1 session. The submitted code is normalized before comparison: whitespace and `-` separators are removed and letters are lowercased, so `K4M9-X7QP-2AB8-HT3Z` and `k4m9x7qp2ab8ht3z` are equivalent. A matched code is consumed and cannot be used again.\n',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description:
            'The recovery code was accepted and consumed. These new credentials have an increased Authenticator Assurance Level (AAL) and an `amr` claim that includes `mfa/recovery_code`.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessTokenResponseSchemaSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request. The body could not be parsed or `code` is missing or empty.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'validation_failed',
                  value: { error_code: 'validation_failed' },
                },
              },
            },
          },
        },
        '403': {
          description:
            'Forbidden error. The MFA verification attempt hook rejected the attempt or the user is anonymous.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'mfa_verification_rejected',
                  value: { error_code: 'mfa_verification_rejected' },
                },
                example1: {
                  summary: 'no_authorization',
                  value: { error_code: 'no_authorization' },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable entity. `mfa_verification_failed` is returned for a wrong code, an already-used code and when no recovery codes are enrolled. `mfa_recovery_codes_verify_not_enabled` is returned when recovery-code verification is disabled on the server.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'mfa_verification_failed',
                  value: { error_code: 'mfa_verification_failed' },
                },
                example1: {
                  summary: 'mfa_recovery_codes_verify_not_enabled',
                  value: { error_code: 'mfa_recovery_codes_verify_not_enabled' },
                },
              },
            },
          },
        },
        '429': {
          description:
            'Too many requests. Either the IP-based rate limit was breached (`over_request_rate_limit`), or the per-user lockout is active after too many consecutive failed attempts (`mfa_recovery_codes_locked`). Regenerating the codes from an AAL2 session clears the lock.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'over_request_rate_limit',
                  value: { error_code: 'over_request_rate_limit' },
                },
                example1: {
                  summary: 'mfa_recovery_codes_locked',
                  value: { error_code: 'mfa_recovery_codes_locked' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          code: Type.String({
            description:
              'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
            examples: ['K4M9-X7QP-2AB8-HT3Z'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/factors/recovery-codes/regenerate',
    describeRoute({
      summary: "Replace the user's MFA recovery codes with a new set.",
      description:
        'Atomically invalidates all existing codes, issues a fresh set and clears any active verification lockout. The new plaintext codes are returned exactly once. Requires an AAL2 session.\n',
      tags: ['user'],
      security: [{ APIKeyAuth: [], UserAuth: [] }],
      responses: {
        '200': {
          description:
            'Recovery codes were regenerated. Show the `codes` to the user now; they cannot be retrieved again and the previous codes no longer work.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MFARecoveryCodesSchemaSchema)),
            },
          },
        },
        '403': {
          description:
            'Forbidden error. Requires an AAL2 session; anonymous users cannot use recovery codes.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: { summary: 'insufficient_aal', value: { error_code: 'insufficient_aal' } },
                example1: {
                  summary: 'no_authorization',
                  value: { error_code: 'no_authorization' },
                },
              },
            },
          },
        },
        '404': {
          description: 'The user has not enrolled recovery codes.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'mfa_factor_not_found',
                  value: { error_code: 'mfa_factor_not_found' },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity. Recovery-code enrollment is disabled on the server.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)),
              examples: {
                example: {
                  summary: 'mfa_recovery_codes_enroll_not_enabled',
                  value: { error_code: 'mfa_recovery_codes_enroll_not_enabled' },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
