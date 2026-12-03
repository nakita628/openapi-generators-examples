import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const GoTrueSecuritySchema = Schema.Struct({
  captcha_token: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Use this property to pass a CAPTCHA token only if you have enabled CAPTCHA protection.\n',
})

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
})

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
}).annotate({ description: 'Represents a MFA factor.' })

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
})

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
}).annotate({
  description: 'Object describing the user related to the issued access and refresh tokens.',
})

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
})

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
})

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
})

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
}).annotate({
  description: "Enrollment status of the user's MFA recovery codes. Never contains code values.",
})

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
}).annotate({
  description:
    'A freshly generated set of MFA recovery codes. Returned only by `POST /factors/recovery-codes` and `POST /factors/recovery-codes/regenerate`; the codes cannot be retrieved afterwards.\n',
})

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
})

export type TOTPPhoneChallengeResponse = Schema.Schema.Type<typeof TOTPPhoneChallengeResponseSchema>

export const PublicKeyCredentialDescriptorSchema = Schema.Struct({
  type: Schema.Literal('public-key').annotate({ description: 'Credential type' }),
  id: Schema.String.check(Schema.isBase64Url()).annotate({ description: 'Credential ID' }),
  transports: Schema.optionalKey(
    Schema.Array(Schema.Literals(['usb', 'nfc', 'ble', 'internal', 'hybrid'])).annotate({
      description: 'Supported transports for this credential',
    }),
  ),
})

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
}).annotate({ description: 'PublicKeyCredentialCreationOptions for WebAuthn registration' })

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
}).annotate({ description: 'PublicKeyCredentialRequestOptions for WebAuthn authentication' })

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
})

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
}).annotate({ description: 'Represents an OAuth 2.1 client' })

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
}).annotate({ description: 'Represents a custom OAuth 2.0 or OIDC provider configuration' })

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
      schema: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        jsonSchemaExamples: [
          'https://example.com/?error=server_error&error_description=User%20does%20not%20exist.',
        ],
      }),
    },
  },
}
export const OAuthAuthorizeRedirectResponseResponse = {
  description: "HTTP Redirect to the OAuth identity provider's authorization URL.\n",
  headers: {
    Location: {
      description:
        'URL to which the user agent should redirect (or open in a browser for mobile apps).\n',
      schema: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    },
  },
}
export const RateLimitResponseResponse = {
  description: 'HTTP Too Many Requests response, when a rate limiter has been breached.\n',
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
}
export const BadRequestResponseResponse = {
  description:
    'HTTP Bad Request response. Can occur if the passed in JSON cannot be unmarshalled properly or when CAPTCHA verification was not successful. In certain cases can also occur when features are disabled on the server (e.g. sign ups). It may also mean that the operation failed due to some constraint not being met (such a user already exists for example).\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const UnauthorizedResponseResponse = {
  description: 'HTTP Unauthorized response.\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const ForbiddenResponseResponse = {
  description: 'HTTP Forbidden response.\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const InternalServerErrorResponseResponse = {
  description: 'HTTP Internal Server Error.\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const AccessRefreshTokenRedirectResponseResponse = {
  description:
    'HTTP See Other redirect response where `Location` is a specially formatted URL that includes an `access_token`, `refresh_token`, `expires_in` as URL query encoded values in the URL fragment (anything after `#`). These values are encoded in the fragment as this value is only visible to the browser handling the redirect and is not sent to the server.\n',
  headers: {
    Location: {
      schema: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        jsonSchemaExamples: [
          'https://example.com/#access_token=...&refresh_token=...&expires_in=...',
        ],
      }),
    },
  },
}

export const postTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      grant_type: Schema.Literals(['password', 'refresh_token', 'id_token', 'pkce', 'web3']),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      refresh_token: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
      phone: Schema.optionalKey(Schema.String),
      id_token: Schema.optionalKey(Schema.String),
      access_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
        }),
      ),
      nonce: Schema.optionalKey(Schema.String),
      provider: Schema.optionalKey(
        Schema.Literals(['google', 'apple', 'azure', 'facebook', 'keycloak']),
      ),
      client_id: Schema.optionalKey(Schema.String),
      issuer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
        }),
      ),
      gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
      auth_code: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      code_verifier: Schema.optionalKey(Schema.String),
      message: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
        }),
      ),
      signature: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
        }),
      ),
      chain: Schema.optionalKey(
        Schema.Literals(['solana', 'ethereum']).annotate({
          description: 'What blockchain is the Web3 message and signature for.',
          jsonSchemaExamples: ['solana'],
        }),
      ),
    }).annotate({
      description:
        'For the refresh token flow, supply only `refresh_token`.\nFor the email/phone with password flow, supply `email`, `phone` and `password` with an optional `gotrue_meta_security`.\nFor the OIDC ID token flow, supply `id_token`, `nonce`, `provider`, `client_id`, `issuer` with an optional `gotrue_meta_security`.\nFor the Web3 flow, supply `message`, `signature`, and `chain`.',
    }),
  ),
  response: Schema.toStandardSchemaV1(AccessTokenResponseSchemaSchema),
})

export const postLogoutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ scope: Schema.optionalKey(Schema.Literals(['global', 'local', 'others'])) }),
  ),
})

export const getVerifyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      type: Schema.Literals(['signup', 'invite', 'recovery', 'magiclink', 'email_change']),
      redirect_to: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
})

export const postVerifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literals([
          'signup',
          'recovery',
          'invite',
          'magiclink',
          'email_change',
          'sms',
          'phone_change',
        ]),
      ),
      token: Schema.optionalKey(Schema.String),
      token_hash: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({
          description: 'Applicable only if `type` is with regards to an email address.\n',
        }),
      ),
      phone: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Applicable only if `type` is with regards to an phone number.\n',
        }),
      ),
      redirect_to: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccessTokenResponseSchemaSchema),
})

export const getAuthorizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]+$/)),
      scopes: Schema.String.check(Schema.isPattern(/[^ ]+( +[^ ]+)*/)),
      invite_token: Schema.optionalKey(Schema.String),
      redirect_to: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
    }),
  ),
})

export const postSignupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
      phone: Schema.optionalKey(Schema.String),
      channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])),
      password: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(Schema.Struct({})),
      code_challenge: Schema.optionalKey(Schema.String),
      code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
      gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([AccessTokenResponseSchemaSchema, UserSchemaSchema]),
  ),
})

export const postRecoverHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
      code_challenge: Schema.optionalKey(Schema.String),
      code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
      gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postResendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({
          description: 'Applicable only if `type` is with regards to an email address.\n',
        }),
      ),
      phone: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Applicable only if `type` is with regards to an phone number.\n',
        }),
      ),
      type: Schema.optionalKey(Schema.Literals(['signup', 'email_change', 'sms', 'phone_change'])),
      gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
        }),
      ),
    }),
  ),
})

export const postMagiclinkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
      data: Schema.optionalKey(Schema.Struct({})),
      gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postOtpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
      phone: Schema.optionalKey(Schema.String),
      channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])),
      create_user: Schema.optionalKey(Schema.Boolean),
      data: Schema.optionalKey(Schema.Struct({})),
      code_challenge_method: Schema.optionalKey(Schema.Literals(['s256', 'plain'])),
      code_challenge: Schema.optionalKey(Schema.String),
      gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
        }),
      ),
    }),
  ),
})

export const getUserHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserSchemaSchema),
})

export const putUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
      phone: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
      nonce: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(Schema.Struct({})),
      app_metadata: Schema.optionalKey(Schema.Struct({})),
      channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchemaSchema),
})

export const getUserIdentitiesAuthorizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]+$/)),
      scopes: Schema.String.check(Schema.isPattern(/[^ ]+( +[^ ]+)*/)),
      redirect_to: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
    }),
  ),
})

export const deleteUserIdentitiesIdentityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ identityId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getUserOauthGrantsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        client: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique client identifier',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Human-readable name of the client application',
              }),
            ),
            uri: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: "URL of the client application's homepage",
              }),
            ),
            logo_uri: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: "URL of the client application's logo",
              }),
            ),
          }).annotate({ description: 'OAuth client details' }),
        ),
        scopes: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'List of scopes granted to this client',
          }),
        ),
        granted_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Timestamp when grant was authorized' }),
        ),
      }),
    ),
  ),
})

export const deleteUserOauthGrantsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ client_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const postReauthenticateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postFactorsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      factor_type: Schema.Literals(['totp', 'phone', 'webauthn']),
      friendly_name: Schema.optionalKey(Schema.String),
      issuer: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      phone: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['totp', 'phone', 'webauthn'])),
      totp: Schema.optionalKey(
        Schema.Struct({
          qr_code: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
      phone: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postFactorsFactorIdChallengeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ factorId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([TOTPPhoneChallengeResponseSchema, WebAuthnChallengeResponseSchema]),
  ),
})

export const postFactorsFactorIdVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ factorId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      challenge_id: Schema.String.check(Schema.isUUID()),
      code: Schema.optionalKey(Schema.String),
      webauthn: Schema.optionalKey(
        Schema.Struct({
          type: Schema.Literals(['create', 'request']).annotate({
            description: 'Type of WebAuthn operation',
          }),
          credential_response: Schema.Struct({}).annotate({
            description: 'WebAuthn credential response from the client',
          }),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccessTokenResponseSchemaSchema),
})

export const deleteFactorsFactorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ factorId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'],
        }),
      ),
    }),
  ),
})

export const getFactorsRecoveryCodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MFARecoveryCodesStatusSchemaSchema),
})

export const postFactorsRecoveryCodesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      friendly_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MFARecoveryCodesSchemaSchema),
})

export const deleteFactorsRecoveryCodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'],
        }),
      ),
    }),
  ),
})

export const postFactorsRecoveryCodesVerifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.String.annotate({
        description:
          'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
        jsonSchemaExamples: ['K4M9-X7QP-2AB8-HT3Z'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccessTokenResponseSchemaSchema),
})

export const postFactorsRecoveryCodesRegenerateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MFARecoveryCodesSchemaSchema),
})

export const getCallbackHandler = defineHandler({})

export const postCallbackHandler = defineHandler({})

export const postSsoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ).annotate({ description: 'Email address domain used to identify the SSO provider.' }),
      ),
      provider_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['40451fc2-4997-429c-bf7f-cc6f33c788e6'],
        }),
      ),
      redirect_to: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      skip_http_redirect: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
        }),
      ),
      code_challenge: Schema.optionalKey(Schema.String),
      code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
      gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
})

export const getSamlMetadataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      download: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postSamlAcsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      RelayState: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description:
              'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
          }),
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
          }),
        ]),
      ),
      SAMLArt: Schema.optionalKey(Schema.String),
      SAMLResponse: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postInviteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ email: Schema.String, data: Schema.optionalKey(Schema.Struct({})) }),
  ),
  response: Schema.toStandardSchemaV1(UserSchemaSchema),
})

export const postAdminGenerateLinkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals([
        'magiclink',
        'signup',
        'recovery',
        'email_change_current',
        'email_change_new',
      ]),
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
      new_email: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
      password: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(Schema.Struct({})),
      redirect_to: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action_link: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      email_otp: Schema.optionalKey(Schema.String),
      hashed_token: Schema.optionalKey(Schema.String),
      verification_type: Schema.optionalKey(Schema.String),
      redirect_to: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
})

export const getAdminAuditHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        payload: Schema.optionalKey(
          Schema.Struct({
            actor_id: Schema.optionalKey(Schema.String),
            actor_via_sso: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
              }),
            ),
            actor_username: Schema.optionalKey(Schema.String),
            actor_name: Schema.optionalKey(Schema.String),
            traits: Schema.optionalKey(Schema.Struct({})),
            action: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
              }),
            ),
            log_type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
              }),
            ),
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ip_address: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const getAdminUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      aud: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
      users: Schema.optionalKey(Schema.Array(UserSchemaSchema)),
    }),
  ),
})

export const getAdminUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(UserSchemaSchema),
})

export const putAdminUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(UserSchemaSchema),
  response: Schema.toStandardSchemaV1(UserSchemaSchema),
})

export const deleteAdminUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      should_soft_delete: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'Soft delete the user instead of permanently deleting their account.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)])
      .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
      .annotate({ jsonSchemaExamples: [{}] }),
  ),
})

export const getAdminUsersUserIdFactorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(Schema.Array(MFAFactorSchemaSchema)),
})

export const putAdminUsersUserIdFactorsFactorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isUUID()),
      factorId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(MFAFactorSchemaSchema),
})

export const deleteAdminUsersUserIdFactorsFactorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isUUID()),
      factorId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(MFAFactorSchemaSchema),
})

export const getAdminSsoProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(SSOProviderSchemaSchema)) }),
  ),
})

export const postAdminSsoProvidersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literal('saml'),
      metadata_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      metadata_xml: Schema.optionalKey(Schema.String),
      domains: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ),
      ),
      attribute_mapping: Schema.optionalKey(SAMLAttributeMappingSchemaSchema),
      dedicated_scope: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SSOProviderSchemaSchema),
})

export const getAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ssoProviderId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(SSOProviderSchemaSchema),
})

export const putAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ssoProviderId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      metadata_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      metadata_xml: Schema.optionalKey(Schema.String),
      domains: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isPattern(/[a-z0-9-]+([.][a-z0-9-]+)*/))),
      ),
      attribute_mapping: Schema.optionalKey(SAMLAttributeMappingSchemaSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SSOProviderSchemaSchema),
})

export const deleteAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ssoProviderId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(SSOProviderSchemaSchema),
})

export const getAdminOauthClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ clients: Schema.optionalKey(Schema.Array(OAuthClientSchemaSchema)) }),
  ),
})

export const postAdminOauthClientsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_name: Schema.String.annotate({
        description: 'Human-readable name of the client application',
      }),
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
      redirect_uris: Schema.Array(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
      client_type: Schema.optionalKey(
        Schema.Literals(['public', 'confidential']).annotate({
          description:
            "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
        }),
      ),
      token_endpoint_auth_method: Schema.optionalKey(
        Schema.Literals(['none', 'client_secret_basic', 'client_secret_post']).annotate({
          description:
            "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
        }),
      ),
      grant_types: Schema.optionalKey(
        Schema.Array(Schema.Literals(['authorization_code', 'refresh_token'])).annotate({
          description: 'OAuth grant types the client will use (defaults to both if not specified)',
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuthClientSchemaSchema),
})

export const getAdminOauthClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuthClientSchemaSchema),
})

export const putAdminOauthClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Human-readable name of the client application' }),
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
        Schema.Array(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ).annotate({ description: 'Array of redirect URIs used by the client' }),
      ),
      grant_types: Schema.optionalKey(
        Schema.Array(Schema.Literals(['authorization_code', 'refresh_token'])).annotate({
          description: 'OAuth grant types the client is authorized to use',
        }),
      ),
      token_endpoint_auth_method: Schema.optionalKey(
        Schema.Literals(['none', 'client_secret_basic', 'client_secret_post']).annotate({
          description:
            "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuthClientSchemaSchema),
})

export const deleteAdminOauthClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
})

export const postAdminOauthClientsClientIdRegenerateSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
  response: Schema.toStandardSchemaV1(OAuthClientSchemaSchema),
})

export const getAdminCustomProvidersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['oauth2', 'oidc'])) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ providers: Schema.optionalKey(Schema.Array(CustomOAuthProviderSchemaSchema)) }),
  ),
})

export const postAdminCustomProvidersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider_type: Schema.Literals(['oauth2', 'oidc']).annotate({
        description: 'Type of OAuth provider',
      }),
      identifier: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]+$/)).annotate({
        description:
          "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
        jsonSchemaExamples: ['mycompany'],
      }),
      name: Schema.String.annotate({
        description: 'Human-readable display name',
        jsonSchemaExamples: ['My Company SSO'],
      }),
      client_id: Schema.String.annotate({ description: 'OAuth client ID from the provider' }),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
        }),
      ),
      client_auth_method: Schema.Literals(['client_secret', 'private_key_jwt'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('client_secret')))
        .annotate({
          description:
            "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
        }),
      client_assertion_audience: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({
          description:
            "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
        }),
      ),
      acceptable_client_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Additional acceptable client IDs for token validation',
        }),
      ),
      scopes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "OAuth scopes to request (OIDC providers will automatically include 'openid')",
          jsonSchemaExamples: [['email', 'profile']],
        }),
      ),
      pkce_enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description: 'Enable PKCE (Proof Key for Code Exchange)',
      }),
      attribute_mapping: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            'Map provider claims to user attributes (cannot map to protected system fields)',
          jsonSchemaExamples: [{ email: 'user_email', name: 'full_name' }],
        }),
      ),
      custom_claims_allowlist: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
          jsonSchemaExamples: [['groups', 'org_id']],
        }),
      ),
      authorization_params: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
          jsonSchemaExamples: [{ prompt: 'consent' }],
        }),
      ),
      enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description: 'Whether the provider is enabled',
      }),
      email_optional: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Whether email is optional for users from this provider' }),
      issuer: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'OIDC issuer URL (required for provider_type: oidc)',
          jsonSchemaExamples: ['https://accounts.google.com'],
        }),
      ),
      discovery_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
        }),
      ),
      skip_nonce_check: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'Skip nonce validation for OIDC (not recommended for production)',
      }),
      authorization_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
          jsonSchemaExamples: ['https://provider.com/oauth/authorize'],
        }),
      ),
      token_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
          jsonSchemaExamples: ['https://provider.com/oauth/token'],
        }),
      ),
      userinfo_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
          jsonSchemaExamples: ['https://provider.com/oauth/userinfo'],
        }),
      ),
      jwks_uri: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'JWKS URI for token validation (optional for OAuth2)',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomOAuthProviderSchemaSchema),
})

export const getAdminCustomProvidersIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ identifier: Schema.String.check(Schema.isPattern(/^custom:[a-zA-Z0-9_-]+$/)) }),
  ),
  response: Schema.toStandardSchemaV1(CustomOAuthProviderSchemaSchema),
})

export const putAdminCustomProvidersIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ identifier: Schema.String.check(Schema.isPattern(/^custom:[a-zA-Z0-9_-]+$/)) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Human-readable display name' }),
      ),
      client_id: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth client ID' })),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
        }),
      ),
      client_auth_method: Schema.optionalKey(
        Schema.Literals(['client_secret', 'private_key_jwt']).annotate({
          description:
            "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
        }),
      ),
      client_assertion_audience: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({
          description:
            "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
        }),
      ),
      acceptable_client_ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'Additional acceptable client IDs' }),
      ),
      scopes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'OAuth scopes to request' }),
      ),
      pkce_enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enable PKCE' })),
      attribute_mapping: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'Map provider claims to user attributes' }),
      ),
      custom_claims_allowlist: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        }),
      ),
      authorization_params: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'Additional authorization request parameters as string key-value pairs',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the provider is enabled' }),
      ),
      email_optional: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether email is optional' }),
      ),
      issuer: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'OIDC issuer URL (for OIDC providers)',
        }),
      ),
      discovery_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'OIDC discovery URL (for OIDC providers)',
        }),
      ),
      skip_nonce_check: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Skip nonce validation for OIDC' }),
      ),
      authorization_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'OAuth 2.0 authorization endpoint (for OAuth2 providers)',
        }),
      ),
      token_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'OAuth 2.0 token endpoint (for OAuth2 providers)',
        }),
      ),
      userinfo_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'OAuth 2.0 userinfo endpoint (for OAuth2 providers)',
        }),
      ),
      jwks_uri: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'JWKS URI for token validation (for OAuth2 providers)',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomOAuthProviderSchemaSchema),
})

export const deleteAdminCustomProvidersIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ identifier: Schema.String.check(Schema.isPattern(/^custom:[a-zA-Z0-9_-]+$/)) }),
  ),
})

export const postOauthClientsRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_name: Schema.String.annotate({
        description: 'Human-readable name of the client application',
      }),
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
      redirect_uris: Schema.Array(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
      client_type: Schema.optionalKey(
        Schema.Literals(['public', 'confidential']).annotate({
          description:
            "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
        }),
      ),
      token_endpoint_auth_method: Schema.optionalKey(
        Schema.Literals(['none', 'client_secret_basic', 'client_secret_post']).annotate({
          description:
            "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
        }),
      ),
      grant_types: Schema.optionalKey(
        Schema.Array(Schema.Literals(['authorization_code', 'refresh_token'])).annotate({
          description: 'OAuth grant types the client will use (defaults to both if not specified)',
        }),
      ),
      response_types: Schema.optionalKey(
        Schema.Array(Schema.Literal('code')).annotate({
          description: 'OAuth response types the client will use',
        }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({ description: 'Space-separated list of scope values' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuthClientSchemaSchema),
})

export const postOauthTokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      grant_type: Schema.Literals(['authorization_code', 'refresh_token']).annotate({
        description: 'The grant type being used',
      }),
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Authorization code (required for authorization_code grant)',
        }),
      ),
      redirect_uri: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'Redirect URI (required for authorization_code grant)',
        }),
      ),
      code_verifier: Schema.optionalKey(
        Schema.String.annotate({
          description: 'PKCE code verifier (required for authorization_code grant)',
        }),
      ),
      refresh_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Refresh token (required for refresh_token grant)' }),
      ),
      client_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'OAuth client identifier' }),
      ),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({ description: 'OAuth client secret (for confidential clients)' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.optionalKey(Schema.String.annotate({ description: 'The access token' })),
      token_type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Type of token issued',
          jsonSchemaExamples: ['Bearer'],
        }),
      ),
      expires_in: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Lifetime in seconds of the access token',
        }),
      ),
      refresh_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Refresh token (if applicable)' }),
      ),
      scope: Schema.optionalKey(Schema.String.annotate({ description: 'Authorized scopes' })),
    }),
  ),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      response_type: Schema.Literal('code'),
      client_id: Schema.String,
      redirect_uri: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      scope: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
      code_challenge: Schema.String,
      code_challenge_method: Schema.Literal('S256'),
    }),
  ),
})

export const getOauthAuthorizationsAuthorizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ authorization_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization_id: Schema.optionalKey(Schema.String),
      redirect_uri: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      client: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          logo_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
      user: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
        }),
      ),
      scope: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postOauthAuthorizationsAuthorizationIdConsentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ authorization_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals(['approve', 'deny']).annotate({
        description: 'Whether to approve or deny the authorization',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      redirect_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
})

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['v2.40.1'] })),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['GoTrue'] })),
      description: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['GoTrue is a user registration and authentication API'],
        }),
      ),
    }),
  ),
})

export const getSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      disable_signup: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether new accounts can be created. (Valid for all providers.)',
          jsonSchemaExamples: [false],
        }),
      ),
      mailer_autoconfirm: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether new email addresses need to be confirmed before sign-in is possible.',
          jsonSchemaExamples: [false],
        }),
      ),
      phone_autoconfirm: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether new phone numbers need to be confirmed before sign-in is possible.',
          jsonSchemaExamples: [false],
        }),
      ),
      sms_provider: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Which SMS provider is being used to send messages to phone numbers.',
          jsonSchemaExamples: ['twilio'],
        }),
      ),
      saml_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether SAML is enabled on this API server. Defaults to false.',
          jsonSchemaExamples: [true],
        }),
      ),
      external: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.Unknown)
          .check(
            Schema.makeFilter((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  !new RegExp('[a-zA-Z0-9]+').test(key) ||
                  Schema.is(Schema.toEncoded(Schema.Boolean))(value),
              ),
            ),
          )
          .annotate({
            description: 'Which external identity providers are enabled.',
            jsonSchemaExamples: [{ github: true, apple: true, email: true, phone: true }],
          }),
      ),
    }),
  ),
})
