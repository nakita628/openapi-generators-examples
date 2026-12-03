import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TokeninfoSchema = z.object({
  audience: z
    .string()
    .meta({
      description: 'Who is the intended audience for this token. In general the same as issued_to.',
    })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description:
        'The email address of the user. Present only if the email scope is present in the request.',
    })
    .exactOptional(),
  expires_in: z
    .int32()
    .meta({ description: 'The expiry time of the token, as number of seconds left until expiry.' })
    .exactOptional(),
  issued_to: z
    .string()
    .meta({ description: 'To whom was the token issued to. In general the same as audience.' })
    .exactOptional(),
  scope: z
    .string()
    .meta({ description: 'The space separated list of scopes granted to this token.' })
    .exactOptional(),
  user_id: z.string().meta({ description: 'The obfuscated user id.' }).exactOptional(),
  verified_email: z
    .boolean()
    .meta({
      description:
        'Boolean flag which is true if the email address is verified. Present only if the email scope is present in the request.',
    })
    .exactOptional(),
})

export type Tokeninfo = z.infer<typeof TokeninfoSchema>

export const UserinfoSchema = z.object({
  email: z.string().meta({ description: "The user's email address." }).exactOptional(),
  family_name: z.string().meta({ description: "The user's last name." }).exactOptional(),
  gender: z.string().meta({ description: "The user's gender." }).exactOptional(),
  given_name: z.string().meta({ description: "The user's first name." }).exactOptional(),
  hd: z
    .string()
    .meta({ description: 'The hosted domain e.g. example.com if the user is Google apps user.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The obfuscated ID of the user.' }).exactOptional(),
  link: z.string().meta({ description: 'URL of the profile page.' }).exactOptional(),
  locale: z.string().meta({ description: "The user's preferred locale." }).exactOptional(),
  name: z.string().meta({ description: "The user's full name." }).exactOptional(),
  picture: z.string().meta({ description: "URL of the user's picture image." }).exactOptional(),
  verified_email: z
    .boolean()
    .default(true)
    .meta({
      description:
        "Boolean flag which is true if the email address is verified. Always verified because we only return the user's primary email address.",
    })
    .exactOptional(),
})

export type Userinfo = z.infer<typeof UserinfoSchema>

export const AltParamsSchema = z.literal('json')
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UserIpParamsSchema = z.string()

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
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    access_token: z.string().exactOptional(),
    id_token: z.string().exactOptional(),
  }),
  response: TokeninfoSchema,
})

export const getOauth2V2UserinfoHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: UserinfoSchema,
})

export const getUserinfoV2MeHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: UserinfoSchema,
})
