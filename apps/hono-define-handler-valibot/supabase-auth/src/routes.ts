import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoTrueSecuritySchema = v.pipe(
  v.partial(v.object({ captcha_token: v.string() })),
  v.description(
    'Use this property to pass a CAPTCHA token only if you have enabled CAPTCHA protection.\n',
  ),
)

export type GoTrueSecurity = v.InferOutput<typeof GoTrueSecuritySchema>

export const ErrorSchemaSchema = v.partial(
  v.object({
    error: v.pipe(
      v.string(),
      v.description(
        'Certain responses will contain this property with the provided values.\n\nUsually one of these:\n  - invalid_request\n  - unauthorized_client\n  - access_denied\n  - server_error\n  - temporarily_unavailable\n  - unsupported_otp_type',
      ),
    ),
    error_description: v.pipe(
      v.string(),
      v.description(
        'Certain responses that have an `error` property may have this property which describes the error.\n',
      ),
    ),
    code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The HTTP status code. Usually missing if `error` is present.\n'),
      v.metadata({ examples: [400] }),
    ),
    msg: v.pipe(
      v.string(),
      v.description(
        'A basic message describing the problem with the request. Usually missing if `error` is present.\n',
      ),
    ),
    error_code: v.pipe(
      v.string(),
      v.description('A short code used to describe the class of error encountered.\n'),
    ),
    weak_password: v.pipe(
      v.partial(v.object({ reasons: v.array(v.picklist(['length', 'characters', 'pwned'])) })),
      v.description(
        'Only returned on the `/signup` endpoint if the password used is too weak. Inspect the `reasons` and `msg` property to identify the causes.\n',
      ),
    ),
  }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchemaSchema>

export const MFAFactorSchemaSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      status: v.pipe(v.string(), v.description('Usually one of:\n- verified\n- unverified')),
      friendly_name: v.string(),
      factor_type: v.pipe(
        v.string(),
        v.description('Usually one of:\n- totp\n- phone\n- webauthn\n- recovery_code'),
      ),
      webauthn_credential: v.string(),
      phone: v.nullable(v.string()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_challenged_at: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  v.description('Represents a MFA factor.'),
)

export type MFAFactorSchema = v.InferOutput<typeof MFAFactorSchemaSchema>

export const IdentitySchemaSchema = v.partial(
  v.object({
    identity_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    identity_data: v.object({}),
    provider: v.string(),
    last_sign_in_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    email: v.pipe(v.string(), v.email()),
  }),
)

export type IdentitySchema = v.InferOutput<typeof IdentitySchemaSchema>

export const UserSchemaSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      aud: v.pipe(v.string(), v.metadata({ deprecated: true })),
      role: v.string(),
      email: v.pipe(
        v.string(),
        v.description(
          "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
        ),
      ),
      email_confirmed_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      phone: v.pipe(
        v.string(),
        v.description(
          "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
        ),
      ),
      phone_confirmed_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      confirmation_sent_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      confirmed_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      recovery_sent_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      new_email: v.pipe(v.string(), v.email()),
      email_change_sent_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      new_phone: v.string(),
      phone_change_sent_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      reauthentication_sent_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_sign_in_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      app_metadata: v.object({}),
      user_metadata: v.object({}),
      factors: v.array(MFAFactorSchemaSchema),
      identities: v.array(IdentitySchemaSchema),
      banned_until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      deleted_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      is_anonymous: v.boolean(),
    }),
  ),
  v.description('Object describing the user related to the issued access and refresh tokens.'),
)

export type UserSchema = v.InferOutput<typeof UserSchemaSchema>

export const SAMLAttributeMappingSchemaSchema = v.partial(
  v.object({
    keys: v.pipe(
      v.record(v.string(), v.unknown()),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            !new RegExp('.+').test(key) ||
            v.safeParse(
              v.partial(
                v.object({
                  name: v.string(),
                  names: v.array(v.string()),
                  default: v.union([v.string(), v.number(), v.boolean(), v.object({})]),
                }),
              ),
              value,
            ).success,
        ),
      ),
    ),
  }),
)

export type SAMLAttributeMappingSchema = v.InferOutput<typeof SAMLAttributeMappingSchemaSchema>

export const SSOProviderSchemaSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    sso_domains: v.array(
      v.partial(
        v.object({
          domain: v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        }),
      ),
    ),
    saml: v.partial(
      v.object({
        entity_id: v.string(),
        metadata_xml: v.string(),
        metadata_url: v.string(),
        attribute_mapping: SAMLAttributeMappingSchemaSchema,
        dedicated_scope: v.pipe(
          v.boolean(),
          v.description(
            "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
          ),
        ),
      }),
    ),
  }),
)

export type SSOProviderSchema = v.InferOutput<typeof SSOProviderSchemaSchema>

export const AccessTokenResponseSchemaSchema = v.partial(
  v.object({
    access_token: v.pipe(
      v.string(),
      v.description('A valid JWT that will expire in `expires_in` seconds.'),
    ),
    refresh_token: v.pipe(
      v.string(),
      v.description(
        'An opaque string that can be used once to obtain a new access and refresh token.',
      ),
    ),
    token_type: v.pipe(
      v.string(),
      v.description(
        'What type of token this is. Only `bearer` returned, may change in the future.',
      ),
    ),
    expires_in: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of seconds after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
      ),
    ),
    expires_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'UNIX timestamp after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
      ),
    ),
    weak_password: v.pipe(
      v.partial(
        v.object({
          reasons: v.array(v.picklist(['length', 'characters', 'pwned'])),
          message: v.string(),
        }),
      ),
      v.description(
        'Only returned on the `/token?grant_type=password` endpoint. When present, it indicates that the password used is weak. Inspect the `reasons` and/or `message` properties to identify why.',
      ),
    ),
    user: UserSchemaSchema,
  }),
)

export type AccessTokenResponseSchema = v.InferOutput<typeof AccessTokenResponseSchemaSchema>

export const MFARecoveryCodesStatusSchemaSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description("ID of the user's `recovery_code` factor."),
      ),
      type: v.pipe(v.string(), v.description('Always `recovery_code`.')),
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of codes in the current set.'),
        v.metadata({ examples: [10] }),
      ),
      remaining: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of codes in the current set that have not been used yet.'),
        v.metadata({ examples: [9] }),
      ),
    }),
  ),
  v.description("Enrollment status of the user's MFA recovery codes. Never contains code values."),
)

export type MFARecoveryCodesStatusSchema = v.InferOutput<typeof MFARecoveryCodesStatusSchemaSchema>

export const MFARecoveryCodesSchemaSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description("ID of the user's `recovery_code` factor."),
      ),
      type: v.pipe(v.string(), v.description('Always `recovery_code`.')),
      friendly_name: v.pipe(v.string(), v.metadata({ examples: ['Recovery codes'] })),
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of codes in the set.'),
        v.metadata({ examples: [10] }),
      ),
      codes: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['k4m9x7qp2ab8ht3z'] }))),
        v.description(
          'The plaintext single-use codes in canonical form (16 characters by default). Show them to the user once.\n',
        ),
      ),
    }),
  ),
  v.description(
    'A freshly generated set of MFA recovery codes. Returned only by `POST /factors/recovery-codes` and `POST /factors/recovery-codes/regenerate`; the codes cannot be retrieved afterwards.\n',
  ),
)

export type MFARecoveryCodesSchema = v.InferOutput<typeof MFARecoveryCodesSchemaSchema>

export const TOTPPhoneChallengeResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of the challenge.'),
    v.metadata({ examples: ['14c1560e-2749-4522-bb62-d1458451830a'] }),
  ),
  type: v.pipe(v.picklist(['totp', 'phone']), v.description('Type of the challenge.')),
  expires_at: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('UNIX seconds of the timestamp past which the challenge should not be verified.'),
    v.metadata({ examples: [1674840917] }),
  ),
})

export type TOTPPhoneChallengeResponse = v.InferOutput<typeof TOTPPhoneChallengeResponseSchema>

export const PublicKeyCredentialDescriptorSchema = v.object({
  type: v.pipe(v.literal('public-key'), v.description('Credential type')),
  id: v.pipe(v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]*$/)), v.description('Credential ID')),
  transports: v.optional(
    v.pipe(
      v.array(v.picklist(['usb', 'nfc', 'ble', 'internal', 'hybrid'])),
      v.description('Supported transports for this credential'),
    ),
  ),
})

export type PublicKeyCredentialDescriptor = v.InferOutput<
  typeof PublicKeyCredentialDescriptorSchema
>

export const CredentialCreationOptionsSchema = v.pipe(
  v.object({
    rp: v.object({
      id: v.pipe(v.string(), v.description('Relying Party ID (usually the domain)')),
      name: v.pipe(v.string(), v.description('Human-readable Relying Party name')),
    }),
    user: v.object({
      id: v.pipe(
        v.union([v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]*$/)), v.string()]),
        v.description('User handle (opaque byte sequence, base64url encoded string or raw bytes)'),
      ),
      name: v.pipe(v.string(), v.description('User account identifier (e.g., username or email)')),
      displayName: v.pipe(v.string(), v.description('Human-readable user display name')),
    }),
    challenge: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]*$/)),
      v.description('A challenge to be signed by the authenticator'),
    ),
    pubKeyCredParams: v.pipe(
      v.array(
        v.object({
          type: v.literal('public-key'),
          alg: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('COSE algorithm identifier (e.g., -7 for ES256, -257 for RS256)'),
          ),
        }),
      ),
      v.description('List of supported public key algorithms'),
    ),
    timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Time (in milliseconds) that the caller is willing to wait for the call to complete',
        ),
      ),
    ),
    excludeCredentials: v.optional(
      v.pipe(
        v.array(PublicKeyCredentialDescriptorSchema),
        v.description('List of credentials to exclude (prevent re-registration)'),
      ),
    ),
    authenticatorSelection: v.optional(
      v.partial(
        v.object({
          authenticatorAttachment: v.pipe(
            v.picklist(['platform', 'cross-platform']),
            v.description('Preferred authenticator type'),
          ),
          requireResidentKey: v.pipe(
            v.boolean(),
            v.description('Whether to require a resident key (deprecated, use residentKey)'),
          ),
          residentKey: v.pipe(
            v.picklist(['required', 'preferred', 'discouraged']),
            v.description('Resident key requirement'),
          ),
          userVerification: v.pipe(
            v.picklist(['required', 'preferred', 'discouraged']),
            v.description('User verification requirement'),
          ),
        }),
      ),
    ),
    attestation: v.optional(
      v.pipe(
        v.picklist(['none', 'indirect', 'direct', 'enterprise']),
        v.description('Attestation conveyance preference'),
      ),
    ),
    attestationFormats: v.optional(
      v.pipe(v.array(v.string()), v.description('Preferred attestation statement formats')),
    ),
    hints: v.optional(
      v.pipe(
        v.array(v.picklist(['security-key', 'client-device', 'hybrid'])),
        v.description('Hints for the browser about what types of authenticators to show'),
      ),
    ),
    extensions: v.optional(v.pipe(v.object({}), v.description('WebAuthn extensions to enable'))),
  }),
  v.description('PublicKeyCredentialCreationOptions for WebAuthn registration'),
)

export type CredentialCreationOptions = v.InferOutput<typeof CredentialCreationOptionsSchema>

export const CredentialRequestOptionsSchema = v.pipe(
  v.object({
    challenge: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]*$/)),
      v.description('A challenge to be signed by the authenticator'),
    ),
    timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Time (in milliseconds) that the caller is willing to wait for the call to complete',
        ),
      ),
    ),
    rpId: v.optional(v.pipe(v.string(), v.description('Relying Party ID'))),
    allowCredentials: v.optional(
      v.pipe(
        v.array(PublicKeyCredentialDescriptorSchema),
        v.description('List of acceptable credentials for authentication'),
      ),
    ),
    userVerification: v.optional(
      v.pipe(
        v.picklist(['required', 'preferred', 'discouraged']),
        v.description('User verification requirement'),
      ),
    ),
    hints: v.optional(
      v.pipe(
        v.array(v.picklist(['security-key', 'client-device', 'hybrid'])),
        v.description('Hints for the browser about what types of authenticators to show'),
      ),
    ),
    extensions: v.optional(v.pipe(v.object({}), v.description('WebAuthn extensions to enable'))),
  }),
  v.description('PublicKeyCredentialRequestOptions for WebAuthn authentication'),
)

export type CredentialRequestOptions = v.InferOutput<typeof CredentialRequestOptionsSchema>

export const WebAuthnChallengeResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of the challenge.'),
    v.metadata({ examples: ['14c1560e-2749-4522-bb62-d1458451830a'] }),
  ),
  type: v.pipe(v.literal('webauthn'), v.description('Type of the challenge.')),
  expires_at: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'UNIX seconds of the timestamp past which the challenge should not be verified.',
      ),
      v.metadata({ examples: [1674840917] }),
    ),
  ),
  webauthn: v.variant('type', [
    v.object({
      type: v.pipe(v.literal('create'), v.description('Credential creation operation')),
      credential_options: v.object({ publicKey: CredentialCreationOptionsSchema }),
    }),
    v.object({
      type: v.pipe(v.literal('request'), v.description('Credential request operation')),
      credential_options: v.object({ publicKey: CredentialRequestOptionsSchema }),
    }),
  ]),
})

export type WebAuthnChallengeResponse = v.InferOutput<typeof WebAuthnChallengeResponseSchema>

export const OAuthClientSchemaSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.pipe(v.string(), v.description('Unique client identifier')),
      client_name: v.pipe(
        v.string(),
        v.description('Human-readable name of the client application'),
      ),
      client_secret: v.pipe(
        v.string(),
        v.description(
          'Client secret for confidential clients (only returned on registration/regeneration)',
        ),
      ),
      client_type: v.pipe(
        v.picklist(['public', 'confidential']),
        v.description('Type of the client'),
      ),
      token_endpoint_auth_method: v.pipe(
        v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
        v.description('Authentication method for the token endpoint'),
      ),
      registration_type: v.pipe(
        v.picklist(['dynamic', 'manual']),
        v.description('Registration type of the client'),
      ),
      client_uri: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("URL of the client application's homepage"),
      ),
      logo_uri: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("URL of the client application's logo"),
      ),
      redirect_uris: v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description('Array of redirect URIs used by the client'),
      ),
      grant_types: v.pipe(
        v.array(v.picklist(['authorization_code', 'refresh_token'])),
        v.description('OAuth grant types the client is authorized to use'),
      ),
      response_types: v.pipe(
        v.array(v.literal('code')),
        v.description('OAuth response types the client can use'),
      ),
      scope: v.pipe(v.string(), v.description('Space-separated list of scope values')),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description('Represents an OAuth 2.1 client'),
)

export type OAuthClientSchema = v.InferOutput<typeof OAuthClientSchemaSchema>

export const CustomOAuthProviderSchemaSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique provider identifier'),
    ),
    provider_type: v.pipe(v.picklist(['oauth2', 'oidc']), v.description('Type of OAuth provider')),
    identifier: v.pipe(
      v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)),
      v.description("Unique identifier for the provider (must start with 'custom:' prefix)"),
      v.metadata({ examples: ['custom:mycompany'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Human-readable name of the provider'),
      v.metadata({ examples: ['My Company SSO'] }),
    ),
    client_id: v.pipe(v.string(), v.description('OAuth client ID')),
    client_auth_method: v.optional(
      v.pipe(
        v.picklist(['client_secret', 'private_key_jwt']),
        v.description(
          "How the server authenticates to the provider's token endpoint. The client secret itself is never returned.",
        ),
      ),
    ),
    client_assertion_audience: v.optional(
      v.pipe(
        v.string(),
        v.description('Override for the aud claim of client assertions. Omitted when not set.'),
      ),
    ),
    acceptable_client_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Additional acceptable client IDs for token validation'),
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "OAuth scopes to request (OIDC providers will automatically include 'openid')",
        ),
        v.metadata({ examples: [['openid', 'email', 'profile']] }),
      ),
    ),
    pkce_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether PKCE (Proof Key for Code Exchange) is enabled'),
    ),
    attribute_mapping: v.optional(
      v.pipe(
        v.any(),
        v.description('Maps provider claims to user attributes'),
        v.metadata({ examples: [{ email: 'user_email', name: 'full_name' }] }),
      ),
    ),
    custom_claims_allowlist: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Raw IdP claim keys copied verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        ),
        v.metadata({ examples: [['groups', 'org_id']] }),
      ),
    ),
    authorization_params: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional parameters to include in authorization requests as string key-value pairs (cannot override reserved OAuth parameters)',
        ),
        v.metadata({ examples: [{ prompt: 'consent' }] }),
      ),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether the provider is enabled'),
    ),
    email_optional: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether email is optional for users from this provider'),
    ),
    issuer: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OIDC issuer URL (required for OIDC providers)'),
        v.metadata({ examples: ['https://accounts.google.com'] }),
      ),
    ),
    discovery_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'OIDC discovery URL (optional, defaults to {issuer}/.well-known/openid-configuration)',
        ),
      ),
    ),
    skip_nonce_check: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Skip nonce validation for OIDC (not recommended for production)'),
    ),
    authorization_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OAuth 2.0 authorization endpoint (required for OAuth2 providers)'),
      ),
    ),
    token_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OAuth 2.0 token endpoint (required for OAuth2 providers)'),
      ),
    ),
    userinfo_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OAuth 2.0 userinfo endpoint (required for OAuth2 providers)'),
      ),
    ),
    jwks_uri: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('JWKS URI for token validation (optional for OAuth2 providers)'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.description('Represents a custom OAuth 2.0 or OIDC provider configuration'),
)

export type CustomOAuthProviderSchema = v.InferOutput<typeof CustomOAuthProviderSchemaSchema>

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
      schema: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: [
            'https://example.com/?error=server_error&error_description=User%20does%20not%20exist.',
          ],
        }),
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
      schema: v.pipe(v.string(), v.url()),
    },
  },
}
export const RateLimitResponseResponse = {
  description: 'HTTP Too Many Requests response, when a rate limiter has been breached.\n',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [429] })),
          msg: v.pipe(
            v.string(),
            v.description(
              'A basic message describing the rate limit breach. Do not use as an error code identifier.',
            ),
            v.metadata({ examples: ['Too many requests. Please try again in a few seconds.'] }),
          ),
        }),
      ),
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
      schema: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://example.com/#access_token=...&refresh_token=...&expires_in=...'],
        }),
      ),
    },
  },
}

export const postTokenHandler = defineHandler({
  query: v.object({
    grant_type: v.picklist(['password', 'refresh_token', 'id_token', 'pkce', 'web3']),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        refresh_token: v.string(),
        password: v.string(),
        email: v.pipe(v.string(), v.email()),
        phone: v.string(),
        id_token: v.string(),
        access_token: v.pipe(
          v.string(),
          v.description(
            'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
          ),
        ),
        nonce: v.string(),
        provider: v.picklist(['google', 'apple', 'azure', 'facebook', 'keycloak']),
        client_id: v.string(),
        issuer: v.pipe(
          v.string(),
          v.description(
            'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
          ),
        ),
        gotrue_meta_security: GoTrueSecuritySchema,
        auth_code: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        code_verifier: v.string(),
        message: v.pipe(
          v.string(),
          v.description(
            'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
          ),
        ),
        signature: v.pipe(
          v.string(),
          v.description(
            'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
          ),
        ),
        chain: v.pipe(
          v.picklist(['solana', 'ethereum']),
          v.description('What blockchain is the Web3 message and signature for.'),
          v.metadata({ examples: ['solana'] }),
        ),
      }),
    ),
    v.description(
      'For the refresh token flow, supply only `refresh_token`.\nFor the email/phone with password flow, supply `email`, `phone` and `password` with an optional `gotrue_meta_security`.\nFor the OIDC ID token flow, supply `id_token`, `nonce`, `provider`, `client_id`, `issuer` with an optional `gotrue_meta_security`.\nFor the Web3 flow, supply `message`, `signature`, and `chain`.',
    ),
  ),
  response: AccessTokenResponseSchemaSchema,
})

export const postLogoutHandler = defineHandler({
  query: v.partial(v.object({ scope: v.picklist(['global', 'local', 'others']) })),
})

export const getVerifyHandler = defineHandler({
  query: v.object({
    token: v.string(),
    type: v.picklist(['signup', 'invite', 'recovery', 'magiclink', 'email_change']),
    redirect_to: v.optional(v.pipe(v.string(), v.url())),
  }),
})

export const postVerifyHandler = defineHandler({
  json: v.partial(
    v.object({
      type: v.picklist([
        'signup',
        'recovery',
        'invite',
        'magiclink',
        'email_change',
        'sms',
        'phone_change',
      ]),
      token: v.string(),
      token_hash: v.pipe(
        v.string(),
        v.description(
          'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
        ),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Applicable only if `type` is with regards to an email address.\n'),
      ),
      phone: v.pipe(
        v.string(),
        v.description('Applicable only if `type` is with regards to an phone number.\n'),
      ),
      redirect_to: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
        ),
      ),
    }),
  ),
  response: AccessTokenResponseSchemaSchema,
})

export const getAuthorizeHandler = defineHandler({
  query: v.object({
    provider: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/)),
    scopes: v.pipe(v.string(), v.regex(/[^ ]+( +[^ ]+)*/)),
    invite_token: v.optional(v.string()),
    redirect_to: v.optional(v.pipe(v.string(), v.url())),
    code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
  }),
})

export const postSignupHandler = defineHandler({
  json: v.partial(
    v.object({
      email: v.pipe(v.string(), v.email()),
      phone: v.string(),
      channel: v.picklist(['sms', 'whatsapp']),
      password: v.string(),
      data: v.object({}),
      code_challenge: v.string(),
      code_challenge_method: v.picklist(['plain', 's256']),
      gotrue_meta_security: GoTrueSecuritySchema,
    }),
  ),
  response: v.union([AccessTokenResponseSchemaSchema, UserSchemaSchema]),
})

export const postRecoverHandler = defineHandler({
  json: v.object({
    email: v.pipe(v.string(), v.email()),
    code_challenge: v.optional(v.string()),
    code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
    gotrue_meta_security: v.optional(GoTrueSecuritySchema),
  }),
  response: v.object({}),
})

export const postResendHandler = defineHandler({
  json: v.partial(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Applicable only if `type` is with regards to an email address.\n'),
      ),
      phone: v.pipe(
        v.string(),
        v.description('Applicable only if `type` is with regards to an phone number.\n'),
      ),
      type: v.picklist(['signup', 'email_change', 'sms', 'phone_change']),
      gotrue_meta_security: GoTrueSecuritySchema,
    }),
  ),
  response: v.partial(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.description(
          'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
        ),
      ),
    }),
  ),
})

export const postMagiclinkHandler = defineHandler({
  json: v.object({
    email: v.pipe(v.string(), v.email()),
    data: v.optional(v.object({})),
    gotrue_meta_security: v.optional(GoTrueSecuritySchema),
  }),
  response: v.object({}),
})

export const postOtpHandler = defineHandler({
  json: v.partial(
    v.object({
      email: v.pipe(v.string(), v.email()),
      phone: v.string(),
      channel: v.picklist(['sms', 'whatsapp']),
      create_user: v.boolean(),
      data: v.object({}),
      code_challenge_method: v.picklist(['s256', 'plain']),
      code_challenge: v.string(),
      gotrue_meta_security: GoTrueSecuritySchema,
    }),
  ),
  response: v.partial(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.description(
          'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
        ),
      ),
    }),
  ),
})

export const getUserHandler = defineHandler({ response: UserSchemaSchema })

export const putUserHandler = defineHandler({
  json: v.partial(
    v.object({
      email: v.pipe(v.string(), v.email()),
      phone: v.string(),
      password: v.string(),
      nonce: v.string(),
      data: v.object({}),
      app_metadata: v.object({}),
      channel: v.picklist(['sms', 'whatsapp']),
    }),
  ),
  response: UserSchemaSchema,
})

export const getUserIdentitiesAuthorizeHandler = defineHandler({
  query: v.object({
    provider: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/)),
    scopes: v.pipe(v.string(), v.regex(/[^ ]+( +[^ ]+)*/)),
    redirect_to: v.optional(v.pipe(v.string(), v.url())),
    code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
  }),
})

export const deleteUserIdentitiesIdentityIdHandler = defineHandler({
  param: v.object({
    identityId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({}),
})

export const getUserOauthGrantsHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        client: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Unique client identifier'),
              ),
              name: v.pipe(
                v.string(),
                v.description('Human-readable name of the client application'),
              ),
              uri: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description("URL of the client application's homepage"),
              ),
              logo_uri: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description("URL of the client application's logo"),
              ),
            }),
          ),
          v.description('OAuth client details'),
        ),
        scopes: v.pipe(v.array(v.string()), v.description('List of scopes granted to this client')),
        granted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp when grant was authorized'),
        ),
      }),
    ),
  ),
})

export const deleteUserOauthGrantsHandler = defineHandler({
  query: v.object({
    client_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postReauthenticateHandler = defineHandler({ response: v.object({}) })

export const postFactorsHandler = defineHandler({
  json: v.object({
    factor_type: v.picklist(['totp', 'phone', 'webauthn']),
    friendly_name: v.optional(v.string()),
    issuer: v.optional(v.pipe(v.string(), v.url())),
    phone: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      id: v.string(),
      type: v.picklist(['totp', 'phone', 'webauthn']),
      totp: v.partial(v.object({ qr_code: v.string(), secret: v.string(), uri: v.string() })),
      phone: v.string(),
    }),
  ),
})

export const postFactorsFactorIdChallengeHandler = defineHandler({
  param: v.object({
    factorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(v.object({ channel: v.picklist(['sms', 'whatsapp']) })),
  response: v.union([TOTPPhoneChallengeResponseSchema, WebAuthnChallengeResponseSchema]),
})

export const postFactorsFactorIdVerifyHandler = defineHandler({
  param: v.object({
    factorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    challenge_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    code: v.optional(v.string()),
    webauthn: v.optional(
      v.object({
        type: v.pipe(
          v.picklist(['create', 'request']),
          v.description('Type of WebAuthn operation'),
        ),
        credential_response: v.pipe(
          v.object({}),
          v.description('WebAuthn credential response from the client'),
        ),
      }),
    ),
  }),
  response: AccessTokenResponseSchemaSchema,
})

export const deleteFactorsFactorIdHandler = defineHandler({
  param: v.object({
    factorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'] }),
      ),
    }),
  ),
})

export const getFactorsRecoveryCodesHandler = defineHandler({
  response: MFARecoveryCodesStatusSchemaSchema,
})

export const postFactorsRecoveryCodesHandler = defineHandler({
  json: v.partial(
    v.object({
      friendly_name: v.pipe(
        v.string(),
        v.description(
          "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
        ),
      ),
    }),
  ),
  response: MFARecoveryCodesSchemaSchema,
})

export const deleteFactorsRecoveryCodesHandler = defineHandler({
  response: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'] }),
      ),
    }),
  ),
})

export const postFactorsRecoveryCodesVerifyHandler = defineHandler({
  json: v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
      ),
      v.metadata({ examples: ['K4M9-X7QP-2AB8-HT3Z'] }),
    ),
  }),
  response: AccessTokenResponseSchemaSchema,
})

export const postFactorsRecoveryCodesRegenerateHandler = defineHandler({
  response: MFARecoveryCodesSchemaSchema,
})

export const getCallbackHandler = defineHandler({})

export const postCallbackHandler = defineHandler({})

export const postSsoHandler = defineHandler({
  json: v.partial(
    v.object({
      domain: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
        v.description('Email address domain used to identify the SSO provider.'),
      ),
      provider_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['40451fc2-4997-429c-bf7f-cc6f33c788e6'] }),
      ),
      redirect_to: v.pipe(v.string(), v.url()),
      skip_http_redirect: v.pipe(
        v.boolean(),
        v.description(
          'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
        ),
      ),
      code_challenge: v.string(),
      code_challenge_method: v.picklist(['plain', 's256']),
      gotrue_meta_security: GoTrueSecuritySchema,
    }),
  ),
  response: v.partial(v.object({ url: v.pipe(v.string(), v.url()) })),
})

export const getSamlMetadataHandler = defineHandler({
  query: v.partial(
    v.object({
      download: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postSamlAcsHandler = defineHandler({
  query: v.partial(
    v.object({
      RelayState: v.union([
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
          ),
        ),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
          ),
        ),
      ]),
      SAMLArt: v.string(),
      SAMLResponse: v.string(),
    }),
  ),
})

export const postInviteHandler = defineHandler({
  json: v.object({ email: v.string(), data: v.optional(v.object({})) }),
  response: UserSchemaSchema,
})

export const postAdminGenerateLinkHandler = defineHandler({
  json: v.object({
    type: v.picklist([
      'magiclink',
      'signup',
      'recovery',
      'email_change_current',
      'email_change_new',
    ]),
    email: v.pipe(v.string(), v.email()),
    new_email: v.optional(v.pipe(v.string(), v.email())),
    password: v.optional(v.string()),
    data: v.optional(v.object({})),
    redirect_to: v.optional(v.pipe(v.string(), v.url())),
  }),
  response: v.partial(
    v.looseObject({
      action_link: v.pipe(v.string(), v.url()),
      email_otp: v.string(),
      hashed_token: v.string(),
      verification_type: v.string(),
      redirect_to: v.pipe(v.string(), v.url()),
    }),
  ),
})

export const getAdminAuditHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: v.array(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payload: v.partial(
          v.object({
            actor_id: v.string(),
            actor_via_sso: v.pipe(
              v.boolean(),
              v.description(
                'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
              ),
            ),
            actor_username: v.string(),
            actor_name: v.string(),
            traits: v.object({}),
            action: v.pipe(
              v.string(),
              v.description(
                'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
              ),
            ),
            log_type: v.pipe(
              v.string(),
              v.description(
                'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
              ),
            ),
          }),
        ),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        ip_address: v.string(),
      }),
    ),
  ),
})

export const getAdminUsersHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: v.partial(
    v.object({
      aud: v.pipe(v.string(), v.metadata({ deprecated: true })),
      users: v.array(UserSchemaSchema),
    }),
  ),
})

export const getAdminUsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: UserSchemaSchema,
})

export const putAdminUsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UserSchemaSchema,
  response: UserSchemaSchema,
})

export const deleteAdminUsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    should_soft_delete: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Soft delete the user instead of permanently deleting their account.'),
    ),
  }),
  response: v.pipe(v.partial(v.strictObject({})), v.metadata({ examples: [{}] })),
})

export const getAdminUsersUserIdFactorsHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(MFAFactorSchemaSchema),
})

export const putAdminUsersUserIdFactorsFactorIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    factorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({}),
  response: MFAFactorSchemaSchema,
})

export const deleteAdminUsersUserIdFactorsFactorIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    factorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: MFAFactorSchemaSchema,
})

export const getAdminSsoProvidersHandler = defineHandler({
  response: v.partial(v.object({ items: v.array(SSOProviderSchemaSchema) })),
})

export const postAdminSsoProvidersHandler = defineHandler({
  json: v.object({
    type: v.literal('saml'),
    metadata_url: v.optional(v.pipe(v.string(), v.url())),
    metadata_xml: v.optional(v.string()),
    domains: v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        ),
      ),
    ),
    attribute_mapping: v.optional(SAMLAttributeMappingSchemaSchema),
    dedicated_scope: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
        ),
      ),
    ),
  }),
  response: SSOProviderSchemaSchema,
})

export const getAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: v.object({
    ssoProviderId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SSOProviderSchemaSchema,
})

export const putAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: v.object({
    ssoProviderId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      metadata_url: v.pipe(v.string(), v.url()),
      metadata_xml: v.string(),
      domains: v.array(v.pipe(v.string(), v.regex(/[a-z0-9-]+([.][a-z0-9-]+)*/))),
      attribute_mapping: SAMLAttributeMappingSchemaSchema,
    }),
  ),
  response: SSOProviderSchemaSchema,
})

export const deleteAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: v.object({
    ssoProviderId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SSOProviderSchemaSchema,
})

export const getAdminOauthClientsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: v.partial(v.object({ clients: v.array(OAuthClientSchemaSchema) })),
})

export const postAdminOauthClientsHandler = defineHandler({
  json: v.object({
    client_name: v.pipe(v.string(), v.description('Human-readable name of the client application')),
    client_uri: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("URL of the client application's homepage"),
      ),
    ),
    logo_uri: v.optional(
      v.pipe(v.pipe(v.string(), v.url()), v.description("URL of the client application's logo")),
    ),
    redirect_uris: v.pipe(
      v.array(v.pipe(v.string(), v.url())),
      v.description('Array of redirect URIs used by the client (maximum 10)'),
    ),
    client_type: v.optional(
      v.pipe(
        v.picklist(['public', 'confidential']),
        v.description(
          "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
        ),
      ),
    ),
    token_endpoint_auth_method: v.optional(
      v.pipe(
        v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
        v.description(
          "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
        ),
      ),
    ),
    grant_types: v.optional(
      v.pipe(
        v.array(v.picklist(['authorization_code', 'refresh_token'])),
        v.description('OAuth grant types the client will use (defaults to both if not specified)'),
      ),
    ),
    response_types: v.optional(
      v.pipe(v.array(v.literal('code')), v.description('OAuth response types the client can use')),
    ),
    scope: v.optional(v.pipe(v.string(), v.description('Space-separated list of scope values'))),
  }),
  response: OAuthClientSchemaSchema,
})

export const getAdminOauthClientsClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  response: OAuthClientSchemaSchema,
})

export const putAdminOauthClientsClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  json: v.partial(
    v.object({
      client_name: v.pipe(
        v.string(),
        v.description('Human-readable name of the client application'),
      ),
      client_uri: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("URL of the client application's homepage"),
      ),
      logo_uri: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("URL of the client application's logo"),
      ),
      redirect_uris: v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description('Array of redirect URIs used by the client'),
      ),
      grant_types: v.pipe(
        v.array(v.picklist(['authorization_code', 'refresh_token'])),
        v.description('OAuth grant types the client is authorized to use'),
      ),
      token_endpoint_auth_method: v.pipe(
        v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
        v.description(
          "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
        ),
      ),
    }),
  ),
  response: OAuthClientSchemaSchema,
})

export const deleteAdminOauthClientsClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
})

export const postAdminOauthClientsClientIdRegenerateSecretHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  response: OAuthClientSchemaSchema,
})

export const getAdminCustomProvidersHandler = defineHandler({
  query: v.partial(v.object({ type: v.picklist(['oauth2', 'oidc']) })),
  response: v.partial(v.object({ providers: v.array(CustomOAuthProviderSchemaSchema) })),
})

export const postAdminCustomProvidersHandler = defineHandler({
  json: v.object({
    provider_type: v.pipe(v.picklist(['oauth2', 'oidc']), v.description('Type of OAuth provider')),
    identifier: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/)),
      v.description(
        "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
      ),
      v.metadata({ examples: ['mycompany'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Human-readable display name'),
      v.metadata({ examples: ['My Company SSO'] }),
    ),
    client_id: v.pipe(v.string(), v.description('OAuth client ID from the provider')),
    client_secret: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
        ),
      ),
    ),
    client_auth_method: v.pipe(
      v.optional(v.picklist(['client_secret', 'private_key_jwt']), 'client_secret'),
      v.description(
        "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
      ),
    ),
    client_assertion_audience: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2048)),
        v.description(
          "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
        ),
      ),
    ),
    acceptable_client_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Additional acceptable client IDs for token validation'),
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "OAuth scopes to request (OIDC providers will automatically include 'openid')",
        ),
        v.metadata({ examples: [['email', 'profile']] }),
      ),
    ),
    pkce_enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Enable PKCE (Proof Key for Code Exchange)'),
    ),
    attribute_mapping: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Map provider claims to user attributes (cannot map to protected system fields)',
        ),
        v.metadata({ examples: [{ email: 'user_email', name: 'full_name' }] }),
      ),
    ),
    custom_claims_allowlist: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        ),
        v.metadata({ examples: [['groups', 'org_id']] }),
      ),
    ),
    authorization_params: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
        ),
        v.metadata({ examples: [{ prompt: 'consent' }] }),
      ),
    ),
    enabled: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether the provider is enabled'),
    ),
    email_optional: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether email is optional for users from this provider'),
    ),
    issuer: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OIDC issuer URL (required for provider_type: oidc)'),
        v.metadata({ examples: ['https://accounts.google.com'] }),
      ),
    ),
    discovery_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
        ),
      ),
    ),
    skip_nonce_check: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Skip nonce validation for OIDC (not recommended for production)'),
    ),
    authorization_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OAuth 2.0 authorization endpoint (required for provider_type: oauth2)'),
        v.metadata({ examples: ['https://provider.com/oauth/authorize'] }),
      ),
    ),
    token_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OAuth 2.0 token endpoint (required for provider_type: oauth2)'),
        v.metadata({ examples: ['https://provider.com/oauth/token'] }),
      ),
    ),
    userinfo_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)'),
        v.metadata({ examples: ['https://provider.com/oauth/userinfo'] }),
      ),
    ),
    jwks_uri: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('JWKS URI for token validation (optional for OAuth2)'),
      ),
    ),
  }),
  response: CustomOAuthProviderSchemaSchema,
})

export const getAdminCustomProvidersIdentifierHandler = defineHandler({
  param: v.object({ identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)) }),
  response: CustomOAuthProviderSchemaSchema,
})

export const putAdminCustomProvidersIdentifierHandler = defineHandler({
  param: v.object({ identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)) }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Human-readable display name')),
      client_id: v.pipe(v.string(), v.description('OAuth client ID')),
      client_secret: v.pipe(
        v.string(),
        v.description(
          "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
        ),
      ),
      client_auth_method: v.pipe(
        v.picklist(['client_secret', 'private_key_jwt']),
        v.description(
          "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
        ),
      ),
      client_assertion_audience: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2048)),
        v.description(
          "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
        ),
      ),
      acceptable_client_ids: v.pipe(
        v.array(v.string()),
        v.description('Additional acceptable client IDs'),
      ),
      scopes: v.pipe(v.array(v.string()), v.description('OAuth scopes to request')),
      pkce_enabled: v.pipe(v.boolean(), v.description('Enable PKCE')),
      attribute_mapping: v.pipe(v.any(), v.description('Map provider claims to user attributes')),
      custom_claims_allowlist: v.pipe(
        v.array(v.string()),
        v.description(
          "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
        ),
      ),
      authorization_params: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Additional authorization request parameters as string key-value pairs'),
      ),
      enabled: v.pipe(v.boolean(), v.description('Whether the provider is enabled')),
      email_optional: v.pipe(v.boolean(), v.description('Whether email is optional')),
      issuer: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OIDC issuer URL (for OIDC providers)'),
      ),
      discovery_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OIDC discovery URL (for OIDC providers)'),
      ),
      skip_nonce_check: v.pipe(v.boolean(), v.description('Skip nonce validation for OIDC')),
      authorization_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OAuth 2.0 authorization endpoint (for OAuth2 providers)'),
      ),
      token_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OAuth 2.0 token endpoint (for OAuth2 providers)'),
      ),
      userinfo_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('OAuth 2.0 userinfo endpoint (for OAuth2 providers)'),
      ),
      jwks_uri: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('JWKS URI for token validation (for OAuth2 providers)'),
      ),
    }),
  ),
  response: CustomOAuthProviderSchemaSchema,
})

export const deleteAdminCustomProvidersIdentifierHandler = defineHandler({
  param: v.object({ identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)) }),
})

export const postOauthClientsRegisterHandler = defineHandler({
  json: v.object({
    client_name: v.pipe(v.string(), v.description('Human-readable name of the client application')),
    client_uri: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("URL of the client application's homepage"),
      ),
    ),
    logo_uri: v.optional(
      v.pipe(v.pipe(v.string(), v.url()), v.description("URL of the client application's logo")),
    ),
    redirect_uris: v.pipe(
      v.array(v.pipe(v.string(), v.url())),
      v.description('Array of redirect URIs used by the client (maximum 10)'),
    ),
    client_type: v.optional(
      v.pipe(
        v.picklist(['public', 'confidential']),
        v.description(
          "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
        ),
      ),
    ),
    token_endpoint_auth_method: v.optional(
      v.pipe(
        v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
        v.description(
          "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
        ),
      ),
    ),
    grant_types: v.optional(
      v.pipe(
        v.array(v.picklist(['authorization_code', 'refresh_token'])),
        v.description('OAuth grant types the client will use (defaults to both if not specified)'),
      ),
    ),
    response_types: v.optional(
      v.pipe(v.array(v.literal('code')), v.description('OAuth response types the client will use')),
    ),
    scope: v.optional(v.pipe(v.string(), v.description('Space-separated list of scope values'))),
  }),
  response: OAuthClientSchemaSchema,
})

export const postOauthTokenHandler = defineHandler({
  form: v.object({
    grant_type: v.pipe(
      v.picklist(['authorization_code', 'refresh_token']),
      v.description('The grant type being used'),
    ),
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('Authorization code (required for authorization_code grant)'),
      ),
    ),
    redirect_uri: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Redirect URI (required for authorization_code grant)'),
      ),
    ),
    code_verifier: v.optional(
      v.pipe(
        v.string(),
        v.description('PKCE code verifier (required for authorization_code grant)'),
      ),
    ),
    refresh_token: v.optional(
      v.pipe(v.string(), v.description('Refresh token (required for refresh_token grant)')),
    ),
    client_id: v.optional(v.pipe(v.string(), v.description('OAuth client identifier'))),
    client_secret: v.optional(
      v.pipe(v.string(), v.description('OAuth client secret (for confidential clients)')),
    ),
  }),
  response: v.partial(
    v.object({
      access_token: v.pipe(v.string(), v.description('The access token')),
      token_type: v.pipe(
        v.string(),
        v.description('Type of token issued'),
        v.metadata({ examples: ['Bearer'] }),
      ),
      expires_in: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Lifetime in seconds of the access token'),
      ),
      refresh_token: v.pipe(v.string(), v.description('Refresh token (if applicable)')),
      scope: v.pipe(v.string(), v.description('Authorized scopes')),
    }),
  ),
})

export const getOauthAuthorizeHandler = defineHandler({
  query: v.object({
    response_type: v.literal('code'),
    client_id: v.string(),
    redirect_uri: v.pipe(v.string(), v.url()),
    scope: v.optional(v.string()),
    state: v.optional(v.string()),
    code_challenge: v.string(),
    code_challenge_method: v.literal('S256'),
  }),
})

export const getOauthAuthorizationsAuthorizationIdHandler = defineHandler({
  param: v.object({ authorization_id: v.string() }),
  response: v.partial(
    v.object({
      authorization_id: v.string(),
      redirect_uri: v.pipe(v.string(), v.url()),
      client: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          name: v.string(),
          uri: v.pipe(v.string(), v.url()),
          logo_uri: v.pipe(v.string(), v.url()),
        }),
      ),
      user: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          email: v.pipe(v.string(), v.email()),
        }),
      ),
      scope: v.string(),
    }),
  ),
})

export const postOauthAuthorizationsAuthorizationIdConsentHandler = defineHandler({
  param: v.object({ authorization_id: v.string() }),
  json: v.object({
    action: v.pipe(
      v.picklist(['approve', 'deny']),
      v.description('Whether to approve or deny the authorization'),
    ),
  }),
  response: v.partial(v.object({ redirect_url: v.pipe(v.string(), v.url()) })),
})

export const getHealthHandler = defineHandler({
  response: v.partial(
    v.object({
      version: v.pipe(v.string(), v.metadata({ examples: ['v2.40.1'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['GoTrue'] })),
      description: v.pipe(
        v.string(),
        v.metadata({ examples: ['GoTrue is a user registration and authentication API'] }),
      ),
    }),
  ),
})

export const getSettingsHandler = defineHandler({
  response: v.partial(
    v.object({
      disable_signup: v.pipe(
        v.boolean(),
        v.description('Whether new accounts can be created. (Valid for all providers.)'),
        v.metadata({ examples: [false] }),
      ),
      mailer_autoconfirm: v.pipe(
        v.boolean(),
        v.description(
          'Whether new email addresses need to be confirmed before sign-in is possible.',
        ),
        v.metadata({ examples: [false] }),
      ),
      phone_autoconfirm: v.pipe(
        v.boolean(),
        v.description('Whether new phone numbers need to be confirmed before sign-in is possible.'),
        v.metadata({ examples: [false] }),
      ),
      sms_provider: v.pipe(
        v.string(),
        v.description('Which SMS provider is being used to send messages to phone numbers.'),
        v.metadata({ examples: ['twilio'] }),
      ),
      saml_enabled: v.pipe(
        v.boolean(),
        v.description('Whether SAML is enabled on this API server. Defaults to false.'),
        v.metadata({ examples: [true] }),
      ),
      external: v.pipe(
        v.pipe(
          v.record(v.string(), v.unknown()),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                !new RegExp('[a-zA-Z0-9]+').test(key) || v.safeParse(v.boolean(), value).success,
            ),
          ),
        ),
        v.description('Which external identity providers are enabled.'),
        v.metadata({ examples: [{ github: true, apple: true, email: true, phone: true }] }),
      ),
    }),
  ),
})
