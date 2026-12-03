import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const GoTrueSecuritySchema = Schema.Struct({
  captcha_token: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'Use this property to pass a CAPTCHA token only if you have enabled CAPTCHA protection.\n',
  })
  .annotate({ identifier: 'GoTrueSecurity' })

export type GoTrueSecurity = Schema.Schema.Type<typeof GoTrueSecuritySchema>

export const ErrorSchemaSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Certain responses will contain this property with the provided values.\n\nUsually one of these:\n  - invalid_request\n  - unauthorized_client\n  - access_denied\n  - server_error\n  - temporarily_unavailable\n  - unsupported_otp_type',
    }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Certain responses that have an `error` property may have this property which describes the error.\n',
    }),
  ),
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status code. Usually missing if `error` is present.\n',
      jsonSchemaExamples: [400],
    }),
  ),
  msg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A basic message describing the problem with the request. Usually missing if `error` is present.\n',
    }),
  ),
  error_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short code used to describe the class of error encountered.\n',
    }),
  ),
  weak_password: Schema.optionalKey(
    Schema.Struct({
      reasons: Schema.optionalKey(Schema.Array(Schema.Literals(['length', 'characters', 'pwned']))),
    }).annotate({
      description:
        'Only returned on the `/signup` endpoint if the password used is too weak. Inspect the `reasons` and `msg` property to identify the causes.\n',
    }),
  ),
}).annotate({ identifier: 'ErrorSchema' })

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchemaSchema>

export const MFAFactorSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Usually one of:\n- verified\n- unverified' }),
  ),
  friendly_name: Schema.optionalKey(Schema.String),
  factor_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Usually one of:\n- totp\n- phone\n- webauthn\n- recovery_code',
    }),
  ),
  webauthn_credential: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_challenged_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})
  .annotate({ description: 'Represents a MFA factor.' })
  .annotate({ identifier: 'MFAFactorSchema' })

export type MFAFactorSchema = Schema.Schema.Type<typeof MFAFactorSchemaSchema>

export const IdentitySchemaSchema = Schema.Struct({
  identity_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  user_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  identity_data: Schema.optionalKey(Schema.Struct({})),
  provider: Schema.optionalKey(Schema.String),
  last_sign_in_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
}).annotate({ identifier: 'IdentitySchema' })

export type IdentitySchema = Schema.Schema.Type<typeof IdentitySchemaSchema>

export const UserSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  aud: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  role: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
    }),
  ),
  email_confirmed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
    }),
  ),
  phone_confirmed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  confirmation_sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  confirmed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  recovery_sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  new_email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  email_change_sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  new_phone: Schema.optionalKey(Schema.String),
  phone_change_sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  reauthentication_sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_sign_in_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  app_metadata: Schema.optionalKey(Schema.Struct({})),
  user_metadata: Schema.optionalKey(Schema.Struct({})),
  factors: Schema.optionalKey(Schema.Array(MFAFactorSchemaSchema)),
  identities: Schema.optionalKey(Schema.Array(IdentitySchemaSchema)),
  banned_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  is_anonymous: Schema.optionalKey(Schema.Boolean),
})
  .annotate({
    description: 'Object describing the user related to the issued access and refresh tokens.',
  })
  .annotate({ identifier: 'UserSchema' })

export type UserSchema = Schema.Schema.Type<typeof UserSchemaSchema>

export const SAMLAttributeMappingSchemaSchema = Schema.Struct({
  keys: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            !new RegExp('.+').test(key) ||
            Schema.is(
              Schema.toEncoded(
                Schema.Struct({
                  name: Schema.optionalKey(Schema.String),
                  names: Schema.optionalKey(Schema.Array(Schema.String)),
                  default: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.Number, Schema.Boolean, Schema.Struct({})]),
                  ),
                }),
              ),
            )(value),
        ),
      ),
    ),
  ),
}).annotate({ identifier: 'SAMLAttributeMappingSchema' })

export type SAMLAttributeMappingSchema = Schema.Schema.Type<typeof SAMLAttributeMappingSchemaSchema>

export const SSOProviderSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  sso_domains: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        domain: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ),
      }),
    ),
  ),
  saml: Schema.optionalKey(
    Schema.Struct({
      entity_id: Schema.optionalKey(Schema.String),
      metadata_xml: Schema.optionalKey(Schema.String),
      metadata_url: Schema.optionalKey(Schema.String),
      attribute_mapping: Schema.optionalKey(SAMLAttributeMappingSchemaSchema),
      dedicated_scope: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'SSOProviderSchema' })

export type SSOProviderSchema = Schema.Schema.Type<typeof SSOProviderSchemaSchema>

export const AccessTokenResponseSchemaSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A valid JWT that will expire in `expires_in` seconds.',
    }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque string that can be used once to obtain a new access and refresh token.',
    }),
  ),
  token_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'What type of token this is. Only `bearer` returned, may change in the future.',
    }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of seconds after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'UNIX timestamp after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
    }),
  ),
  weak_password: Schema.optionalKey(
    Schema.Struct({
      reasons: Schema.optionalKey(Schema.Array(Schema.Literals(['length', 'characters', 'pwned']))),
      message: Schema.optionalKey(Schema.String),
    }).annotate({
      description:
        'Only returned on the `/token?grant_type=password` endpoint. When present, it indicates that the password used is weak. Inspect the `reasons` and/or `message` properties to identify why.',
    }),
  ),
  user: Schema.optionalKey(UserSchemaSchema),
}).annotate({ identifier: 'AccessTokenResponseSchema' })

export type AccessTokenResponseSchema = Schema.Schema.Type<typeof AccessTokenResponseSchemaSchema>

export const MFARecoveryCodesStatusSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: "ID of the user's `recovery_code` factor.",
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Always `recovery_code`.' })),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of codes in the current set.',
      jsonSchemaExamples: [10],
    }),
  ),
  remaining: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of codes in the current set that have not been used yet.',
      jsonSchemaExamples: [9],
    }),
  ),
})
  .annotate({
    description: "Enrollment status of the user's MFA recovery codes. Never contains code values.",
  })
  .annotate({ identifier: 'MFARecoveryCodesStatusSchema' })

export type MFARecoveryCodesStatusSchema = Schema.Schema.Type<
  typeof MFARecoveryCodesStatusSchemaSchema
>

export const MFARecoveryCodesSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: "ID of the user's `recovery_code` factor.",
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Always `recovery_code`.' })),
  friendly_name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Recovery codes'] }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of codes in the set.',
      jsonSchemaExamples: [10],
    }),
  ),
  codes: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['k4m9x7qp2ab8ht3z'] })).annotate({
      description:
        'The plaintext single-use codes in canonical form (16 characters by default). Show them to the user once.\n',
    }),
  ),
})
  .annotate({
    description:
      'A freshly generated set of MFA recovery codes. Returned only by `POST /factors/recovery-codes` and `POST /factors/recovery-codes/regenerate`; the codes cannot be retrieved afterwards.\n',
  })
  .annotate({ identifier: 'MFARecoveryCodesSchema' })

export type MFARecoveryCodesSchema = Schema.Schema.Type<typeof MFARecoveryCodesSchemaSchema>

export const TOTPPhoneChallengeResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the challenge.',
    jsonSchemaExamples: ['14c1560e-2749-4522-bb62-d1458451830a'],
  }),
  type: Schema.Literals(['totp', 'phone']).annotate({ description: 'Type of the challenge.' }),
  expires_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'UNIX seconds of the timestamp past which the challenge should not be verified.',
    jsonSchemaExamples: [1674840917],
  }),
}).annotate({ identifier: 'TOTPPhoneChallengeResponse' })

export type TOTPPhoneChallengeResponse = Schema.Schema.Type<typeof TOTPPhoneChallengeResponseSchema>

export const PublicKeyCredentialDescriptorSchema = Schema.Struct({
  type: Schema.Literal('public-key').annotate({ description: 'Credential type' }),
  id: Schema.String.check(Schema.isBase64Url()).annotate({ description: 'Credential ID' }),
  transports: Schema.optionalKey(
    Schema.Array(Schema.Literals(['usb', 'nfc', 'ble', 'internal', 'hybrid'])).annotate({
      description: 'Supported transports for this credential',
    }),
  ),
}).annotate({ identifier: 'PublicKeyCredentialDescriptor' })

export type PublicKeyCredentialDescriptor = Schema.Schema.Type<
  typeof PublicKeyCredentialDescriptorSchema
>

export const CredentialCreationOptionsSchema = Schema.Struct({
  rp: Schema.Struct({
    id: Schema.String.annotate({ description: 'Relying Party ID (usually the domain)' }),
    name: Schema.String.annotate({ description: 'Human-readable Relying Party name' }),
  }),
  user: Schema.Struct({
    id: Schema.Union([Schema.String.check(Schema.isBase64Url()), Schema.String]).annotate({
      description: 'User handle (opaque byte sequence, base64url encoded string or raw bytes)',
    }),
    name: Schema.String.annotate({
      description: 'User account identifier (e.g., username or email)',
    }),
    displayName: Schema.String.annotate({ description: 'Human-readable user display name' }),
  }),
  challenge: Schema.String.check(Schema.isBase64Url()).annotate({
    description: 'A challenge to be signed by the authenticator',
  }),
  pubKeyCredParams: Schema.Array(
    Schema.Struct({
      type: Schema.Literal('public-key'),
      alg: Schema.Number.check(Schema.isInt()).annotate({
        description: 'COSE algorithm identifier (e.g., -7 for ES256, -257 for RS256)',
      }),
    }),
  ).annotate({ description: 'List of supported public key algorithms' }),
  timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Time (in milliseconds) that the caller is willing to wait for the call to complete',
    }),
  ),
  excludeCredentials: Schema.optionalKey(
    Schema.Array(PublicKeyCredentialDescriptorSchema).annotate({
      description: 'List of credentials to exclude (prevent re-registration)',
    }),
  ),
  authenticatorSelection: Schema.optionalKey(
    Schema.Struct({
      authenticatorAttachment: Schema.optionalKey(
        Schema.Literals(['platform', 'cross-platform']).annotate({
          description: 'Preferred authenticator type',
        }),
      ),
      requireResidentKey: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to require a resident key (deprecated, use residentKey)',
        }),
      ),
      residentKey: Schema.optionalKey(
        Schema.Literals(['required', 'preferred', 'discouraged']).annotate({
          description: 'Resident key requirement',
        }),
      ),
      userVerification: Schema.optionalKey(
        Schema.Literals(['required', 'preferred', 'discouraged']).annotate({
          description: 'User verification requirement',
        }),
      ),
    }),
  ),
  attestation: Schema.optionalKey(
    Schema.Literals(['none', 'indirect', 'direct', 'enterprise']).annotate({
      description: 'Attestation conveyance preference',
    }),
  ),
  attestationFormats: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Preferred attestation statement formats',
    }),
  ),
  hints: Schema.optionalKey(
    Schema.Array(Schema.Literals(['security-key', 'client-device', 'hybrid'])).annotate({
      description: 'Hints for the browser about what types of authenticators to show',
    }),
  ),
  extensions: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'WebAuthn extensions to enable' }),
  ),
})
  .annotate({ description: 'PublicKeyCredentialCreationOptions for WebAuthn registration' })
  .annotate({ identifier: 'CredentialCreationOptions' })

export type CredentialCreationOptions = Schema.Schema.Type<typeof CredentialCreationOptionsSchema>

export const CredentialRequestOptionsSchema = Schema.Struct({
  challenge: Schema.String.check(Schema.isBase64Url()).annotate({
    description: 'A challenge to be signed by the authenticator',
  }),
  timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Time (in milliseconds) that the caller is willing to wait for the call to complete',
    }),
  ),
  rpId: Schema.optionalKey(Schema.String.annotate({ description: 'Relying Party ID' })),
  allowCredentials: Schema.optionalKey(
    Schema.Array(PublicKeyCredentialDescriptorSchema).annotate({
      description: 'List of acceptable credentials for authentication',
    }),
  ),
  userVerification: Schema.optionalKey(
    Schema.Literals(['required', 'preferred', 'discouraged']).annotate({
      description: 'User verification requirement',
    }),
  ),
  hints: Schema.optionalKey(
    Schema.Array(Schema.Literals(['security-key', 'client-device', 'hybrid'])).annotate({
      description: 'Hints for the browser about what types of authenticators to show',
    }),
  ),
  extensions: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'WebAuthn extensions to enable' }),
  ),
})
  .annotate({ description: 'PublicKeyCredentialRequestOptions for WebAuthn authentication' })
  .annotate({ identifier: 'CredentialRequestOptions' })

export type CredentialRequestOptions = Schema.Schema.Type<typeof CredentialRequestOptionsSchema>

export const WebAuthnChallengeResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the challenge.',
    jsonSchemaExamples: ['14c1560e-2749-4522-bb62-d1458451830a'],
  }),
  type: Schema.Literal('webauthn').annotate({ description: 'Type of the challenge.' }),
  expires_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'UNIX seconds of the timestamp past which the challenge should not be verified.',
      jsonSchemaExamples: [1674840917],
    }),
  ),
  webauthn: Schema.Union([
    Schema.Struct({
      type: Schema.Literal('create').annotate({ description: 'Credential creation operation' }),
      credential_options: Schema.Struct({ publicKey: CredentialCreationOptionsSchema }),
    }),
    Schema.Struct({
      type: Schema.Literal('request').annotate({ description: 'Credential request operation' }),
      credential_options: Schema.Struct({ publicKey: CredentialRequestOptionsSchema }),
    }),
  ]),
}).annotate({ identifier: 'WebAuthnChallengeResponse' })

export type WebAuthnChallengeResponse = Schema.Schema.Type<typeof WebAuthnChallengeResponseSchema>

export const OAuthClientSchemaSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique client identifier' }),
  ),
  client_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable name of the client application' }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client secret for confidential clients (only returned on registration/regeneration)',
    }),
  ),
  client_type: Schema.optionalKey(
    Schema.Literals(['public', 'confidential']).annotate({ description: 'Type of the client' }),
  ),
  token_endpoint_auth_method: Schema.optionalKey(
    Schema.Literals(['none', 'client_secret_basic', 'client_secret_post']).annotate({
      description: 'Authentication method for the token endpoint',
    }),
  ),
  registration_type: Schema.optionalKey(
    Schema.Literals(['dynamic', 'manual']).annotate({
      description: 'Registration type of the client',
    }),
  ),
  client_uri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "URL of the client application's homepage",
    }),
  ),
  logo_uri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "URL of the client application's logo",
    }),
  ),
  redirect_uris: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'Array of redirect URIs used by the client',
    }),
  ),
  grant_types: Schema.optionalKey(
    Schema.Array(Schema.Literals(['authorization_code', 'refresh_token'])).annotate({
      description: 'OAuth grant types the client is authorized to use',
    }),
  ),
  response_types: Schema.optionalKey(
    Schema.Array(Schema.Literal('code')).annotate({
      description: 'OAuth response types the client can use',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({ description: 'Space-separated list of scope values' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})
  .annotate({ description: 'Represents an OAuth 2.1 client' })
  .annotate({ identifier: 'OAuthClientSchema' })

export type OAuthClientSchema = Schema.Schema.Type<typeof OAuthClientSchemaSchema>

export const CustomOAuthProviderSchemaSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique provider identifier' }),
  provider_type: Schema.Literals(['oauth2', 'oidc']).annotate({
    description: 'Type of OAuth provider',
  }),
  identifier: Schema.String.check(Schema.isPattern(/^custom:[a-zA-Z0-9_-]+$/)).annotate({
    description: "Unique identifier for the provider (must start with 'custom:' prefix)",
    jsonSchemaExamples: ['custom:mycompany'],
  }),
  name: Schema.String.annotate({
    description: 'Human-readable name of the provider',
    jsonSchemaExamples: ['My Company SSO'],
  }),
  client_id: Schema.String.annotate({ description: 'OAuth client ID' }),
  client_auth_method: Schema.optionalKey(
    Schema.Literals(['client_secret', 'private_key_jwt']).annotate({
      description:
        "How the server authenticates to the provider's token endpoint. The client secret itself is never returned.",
    }),
  ),
  client_assertion_audience: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Override for the aud claim of client assertions. Omitted when not set.',
    }),
  ),
  acceptable_client_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Additional acceptable client IDs for token validation',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "OAuth scopes to request (OIDC providers will automatically include 'openid')",
      jsonSchemaExamples: [['openid', 'email', 'profile']],
    }),
  ),
  pkce_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether PKCE (Proof Key for Code Exchange) is enabled',
  }),
  attribute_mapping: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Maps provider claims to user attributes',
      jsonSchemaExamples: [{ email: 'user_email', name: 'full_name' }],
    }),
  ),
  custom_claims_allowlist: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Raw IdP claim keys copied verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
      jsonSchemaExamples: [['groups', 'org_id']],
    }),
  ),
  authorization_params: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional parameters to include in authorization requests as string key-value pairs (cannot override reserved OAuth parameters)',
      jsonSchemaExamples: [{ prompt: 'consent' }],
    }),
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether the provider is enabled',
  }),
  email_optional: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether email is optional for users from this provider',
  }),
  issuer: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'OIDC issuer URL (required for OIDC providers)',
      jsonSchemaExamples: ['https://accounts.google.com'],
    }),
  ),
  discovery_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'OIDC discovery URL (optional, defaults to {issuer}/.well-known/openid-configuration)',
    }),
  ),
  skip_nonce_check: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'Skip nonce validation for OIDC (not recommended for production)' },
  ),
  authorization_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'OAuth 2.0 authorization endpoint (required for OAuth2 providers)',
    }),
  ),
  token_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'OAuth 2.0 token endpoint (required for OAuth2 providers)',
    }),
  ),
  userinfo_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'OAuth 2.0 userinfo endpoint (required for OAuth2 providers)',
    }),
  ),
  jwks_uri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'JWKS URI for token validation (optional for OAuth2 providers)',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})
  .annotate({ description: 'Represents a custom OAuth 2.0 or OIDC provider configuration' })
  .annotate({ identifier: 'CustomOAuthProviderSchema' })

export type CustomOAuthProviderSchema = Schema.Schema.Type<typeof CustomOAuthProviderSchemaSchema>

export const UserAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'An access token in the form of a JWT issued by this server.\n',
}
export const AdminAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'A special admin JWT.\n',
}
export const APIKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'apikey',
  description:
    'When deployed on Supabase, this server requires an `apikey` header containing a valid Supabase-issued API key to call any endpoint.\n',
}

export const OAuthCallbackRedirectResponseResponse = {
  description:
    'HTTP Redirect to a URL containing the `error` and `error_description` query parameters which should be shown to the user requesting the OAuth sign-in flow.\n',
  headers: {
    Location: {
      description: 'URL containing the `error` and `error_description` query parameters.\n',
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            jsonSchemaExamples: [
              'https://example.com/?error=server_error&error_description=User%20does%20not%20exist.',
            ],
          }),
        ),
      ),
    },
  },
}
export const OAuthAuthorizeRedirectResponseResponse = {
  description: "HTTP Redirect to the OAuth identity provider's authorization URL.\n",
  headers: {
    Location: {
      description:
        'URL to which the user agent should redirect (or open in a browser for mobile apps).\n',
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
      ),
    },
  },
}
export const RateLimitResponseResponse = {
  description: 'HTTP Too Many Requests response, when a rate limiter has been breached.\n',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            code: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [429] }),
            ),
            msg: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A basic message describing the rate limit breach. Do not use as an error code identifier.',
                jsonSchemaExamples: ['Too many requests. Please try again in a few seconds.'],
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const BadRequestResponseResponse = {
  description:
    'HTTP Bad Request response. Can occur if the passed in JSON cannot be unmarshalled properly or when CAPTCHA verification was not successful. In certain cases can also occur when features are disabled on the server (e.g. sign ups). It may also mean that the operation failed due to some constraint not being met (such a user already exists for example).\n',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
  },
}
export const UnauthorizedResponseResponse = {
  description: 'HTTP Unauthorized response.\n',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
  },
}
export const ForbiddenResponseResponse = {
  description: 'HTTP Forbidden response.\n',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
  },
}
export const InternalServerErrorResponseResponse = {
  description: 'HTTP Internal Server Error.\n',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
  },
}
export const AccessRefreshTokenRedirectResponseResponse = {
  description:
    'HTTP See Other redirect response where `Location` is a specially formatted URL that includes an `access_token`, `refresh_token`, `expires_in` as URL query encoded values in the URL fragment (anything after `#`). These values are encoded in the fragment as this value is only visible to the browser handling the redirect and is not sent to the server.\n',
  headers: {
    Location: {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            jsonSchemaExamples: [
              'https://example.com/#access_token=...&refresh_token=...&expires_in=...',
            ],
          }),
        ),
      ),
    },
  },
}
