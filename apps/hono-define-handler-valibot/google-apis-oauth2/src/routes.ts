import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TokeninfoSchema = v.partial(
  v.object({
    audience: v.pipe(
      v.string(),
      v.description(
        'Who is the intended audience for this token. In general the same as issued_to.',
      ),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        'The email address of the user. Present only if the email scope is present in the request.',
      ),
    ),
    expires_in: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The expiry time of the token, as number of seconds left until expiry.'),
    ),
    issued_to: v.pipe(
      v.string(),
      v.description('To whom was the token issued to. In general the same as audience.'),
    ),
    scope: v.pipe(
      v.string(),
      v.description('The space separated list of scopes granted to this token.'),
    ),
    user_id: v.pipe(v.string(), v.description('The obfuscated user id.')),
    verified_email: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag which is true if the email address is verified. Present only if the email scope is present in the request.',
      ),
    ),
  }),
)

export type Tokeninfo = v.InferOutput<typeof TokeninfoSchema>

export const UserinfoSchema = v.object({
  email: v.optional(v.pipe(v.string(), v.description("The user's email address."))),
  family_name: v.optional(v.pipe(v.string(), v.description("The user's last name."))),
  gender: v.optional(v.pipe(v.string(), v.description("The user's gender."))),
  given_name: v.optional(v.pipe(v.string(), v.description("The user's first name."))),
  hd: v.optional(
    v.pipe(
      v.string(),
      v.description('The hosted domain e.g. example.com if the user is Google apps user.'),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('The obfuscated ID of the user.'))),
  link: v.optional(v.pipe(v.string(), v.description('URL of the profile page.'))),
  locale: v.optional(v.pipe(v.string(), v.description("The user's preferred locale."))),
  name: v.optional(v.pipe(v.string(), v.description("The user's full name."))),
  picture: v.optional(v.pipe(v.string(), v.description("URL of the user's picture image."))),
  verified_email: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      "Boolean flag which is true if the email address is verified. Always verified because we only return the user's primary email address.",
    ),
  ),
})

export type Userinfo = v.InferOutput<typeof UserinfoSchema>

export const AltParamsSchema = v.literal('json')
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UserIpParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/userinfo.email':
          'See your primary Google Account email address',
        'https://www.googleapis.com/auth/userinfo.profile':
          "See your personal info, including any personal info you've made publicly available",
        openid: 'Associate you with your personal info on Google',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/userinfo.email':
          'See your primary Google Account email address',
        'https://www.googleapis.com/auth/userinfo.profile':
          "See your personal info, including any personal info you've made publicly available",
        openid: 'Associate you with your personal info on Google',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postOauth2V2TokeninfoHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      access_token: v.string(),
      id_token: v.string(),
    }),
  ),
  response: TokeninfoSchema,
})

export const getOauth2V2UserinfoHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: UserinfoSchema,
})

export const getUserinfoV2MeHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: UserinfoSchema,
})
