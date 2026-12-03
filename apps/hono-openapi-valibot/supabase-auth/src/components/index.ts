import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoTrueSecuritySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ captcha_token: v.string() })),
    v.description(
      'Use this property to pass a CAPTCHA token only if you have enabled CAPTCHA protection.\n',
    ),
  ),
  v.metadata({ ref: 'GoTrueSecurity' }),
)

export type GoTrueSecurity = v.InferOutput<typeof GoTrueSecuritySchema>

export const ErrorSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ErrorSchema' }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchemaSchema>

export const MFAFactorSchemaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MFAFactorSchema' }),
)

export type MFAFactorSchema = v.InferOutput<typeof MFAFactorSchemaSchema>

export const IdentitySchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'IdentitySchema' }),
)

export type IdentitySchema = v.InferOutput<typeof IdentitySchemaSchema>

export const UserSchemaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UserSchema' }),
)

export type UserSchema = v.InferOutput<typeof UserSchemaSchema>

export const SAMLAttributeMappingSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SAMLAttributeMappingSchema' }),
)

export type SAMLAttributeMappingSchema = v.InferOutput<typeof SAMLAttributeMappingSchemaSchema>

export const SSOProviderSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SSOProviderSchema' }),
)

export type SSOProviderSchema = v.InferOutput<typeof SSOProviderSchemaSchema>

export const AccessTokenResponseSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AccessTokenResponseSchema' }),
)

export type AccessTokenResponseSchema = v.InferOutput<typeof AccessTokenResponseSchemaSchema>

export const MFARecoveryCodesStatusSchemaSchema = v.pipe(
  v.pipe(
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
    v.description(
      "Enrollment status of the user's MFA recovery codes. Never contains code values.",
    ),
  ),
  v.metadata({ ref: 'MFARecoveryCodesStatusSchema' }),
)

export type MFARecoveryCodesStatusSchema = v.InferOutput<typeof MFARecoveryCodesStatusSchemaSchema>

export const MFARecoveryCodesSchemaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MFARecoveryCodesSchema' }),
)

export type MFARecoveryCodesSchema = v.InferOutput<typeof MFARecoveryCodesSchemaSchema>

export const TOTPPhoneChallengeResponseSchema = v.pipe(
  v.object({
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
      v.description(
        'UNIX seconds of the timestamp past which the challenge should not be verified.',
      ),
      v.metadata({ examples: [1674840917] }),
    ),
  }),
  v.metadata({ ref: 'TOTPPhoneChallengeResponse' }),
)

export type TOTPPhoneChallengeResponse = v.InferOutput<typeof TOTPPhoneChallengeResponseSchema>

export const PublicKeyCredentialDescriptorSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('public-key'), v.description('Credential type')),
    id: v.pipe(v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]*$/)), v.description('Credential ID')),
    transports: v.optional(
      v.pipe(
        v.array(v.picklist(['usb', 'nfc', 'ble', 'internal', 'hybrid'])),
        v.description('Supported transports for this credential'),
      ),
    ),
  }),
  v.metadata({ ref: 'PublicKeyCredentialDescriptor' }),
)

export type PublicKeyCredentialDescriptor = v.InferOutput<
  typeof PublicKeyCredentialDescriptorSchema
>

export const CredentialCreationOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      rp: v.object({
        id: v.pipe(v.string(), v.description('Relying Party ID (usually the domain)')),
        name: v.pipe(v.string(), v.description('Human-readable Relying Party name')),
      }),
      user: v.object({
        id: v.pipe(
          v.union([v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]*$/)), v.string()]),
          v.description(
            'User handle (opaque byte sequence, base64url encoded string or raw bytes)',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('User account identifier (e.g., username or email)'),
        ),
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
  ),
  v.metadata({ ref: 'CredentialCreationOptions' }),
)

export type CredentialCreationOptions = v.InferOutput<typeof CredentialCreationOptionsSchema>

export const CredentialRequestOptionsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CredentialRequestOptions' }),
)

export type CredentialRequestOptions = v.InferOutput<typeof CredentialRequestOptionsSchema>

export const WebAuthnChallengeResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WebAuthnChallengeResponse' }),
)

export type WebAuthnChallengeResponse = v.InferOutput<typeof WebAuthnChallengeResponseSchema>

export const OAuthClientSchemaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OAuthClientSchema' }),
)

export type OAuthClientSchema = v.InferOutput<typeof OAuthClientSchemaSchema>

export const CustomOAuthProviderSchemaSchema = v.pipe(
  v.pipe(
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
      provider_type: v.pipe(
        v.picklist(['oauth2', 'oidc']),
        v.description('Type of OAuth provider'),
      ),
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
  ),
  v.metadata({ ref: 'CustomOAuthProviderSchema' }),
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
      schema: resolver(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({
            examples: [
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
      schema: resolver(v.pipe(v.string(), v.url())),
    },
  },
}
export const RateLimitResponseResponse = {
  description: 'HTTP Too Many Requests response, when a rate limiter has been breached.\n',
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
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
      ),
    },
  },
}
export const BadRequestResponseResponse = {
  description:
    'HTTP Bad Request response. Can occur if the passed in JSON cannot be unmarshalled properly or when CAPTCHA verification was not successful. In certain cases can also occur when features are disabled on the server (e.g. sign ups). It may also mean that the operation failed due to some constraint not being met (such a user already exists for example).\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const UnauthorizedResponseResponse = {
  description: 'HTTP Unauthorized response.\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const ForbiddenResponseResponse = {
  description: 'HTTP Forbidden response.\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const InternalServerErrorResponseResponse = {
  description: 'HTTP Internal Server Error.\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const AccessRefreshTokenRedirectResponseResponse = {
  description:
    'HTTP See Other redirect response where `Location` is a specially formatted URL that includes an `access_token`, `refresh_token`, `expires_in` as URL query encoded values in the URL fragment (anything after `#`). These values are encoded in the fragment as this value is only visible to the browser handling the redirect and is not sent to the server.\n',
  headers: {
    Location: {
      schema: resolver(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({
            examples: ['https://example.com/#access_token=...&refresh_token=...&expires_in=...'],
          }),
        ),
      ),
    },
  },
}
