import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TokeninfoSchema = type({
  'audience?': type('string').describe(
    'Who is the intended audience for this token. In general the same as issued_to.',
  ),
  'email?': type('string').describe(
    'The email address of the user. Present only if the email scope is present in the request.',
  ),
  'expires_in?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The expiry time of the token, as number of seconds left until expiry.',
  ),
  'issued_to?': type('string').describe(
    'To whom was the token issued to. In general the same as audience.',
  ),
  'scope?': type('string').describe('The space separated list of scopes granted to this token.'),
  'user_id?': type('string').describe('The obfuscated user id.'),
  'verified_email?': type('boolean').describe(
    'Boolean flag which is true if the email address is verified. Present only if the email scope is present in the request.',
  ),
})

export type Tokeninfo = typeof TokeninfoSchema.infer

export const UserinfoSchema = type({
  'email?': type('string').describe("The user's email address."),
  'family_name?': type('string').describe("The user's last name."),
  'gender?': type('string').describe("The user's gender."),
  'given_name?': type('string').describe("The user's first name."),
  'hd?': type('string').describe(
    'The hosted domain e.g. example.com if the user is Google apps user.',
  ),
  'id?': type('string').describe('The obfuscated ID of the user.'),
  'link?': type('string').describe('URL of the profile page.'),
  'locale?': type('string').describe("The user's preferred locale."),
  'name?': type('string').describe("The user's full name."),
  'picture?': type('string').describe("URL of the user's picture image."),
  'verified_email?': type('boolean').describe(
    "Boolean flag which is true if the email address is verified. Always verified because we only return the user's primary email address.",
  ),
})

export type Userinfo = typeof UserinfoSchema.infer

export const AltParamsSchema = type("'json'")
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UserIpParamsSchema = type('string')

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
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'access_token?': 'string',
      'id_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': TokeninfoSchema['~standard'] },
})

export const getOauth2V2UserinfoHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserinfoSchema['~standard'] },
})

export const getUserinfoV2MeHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserinfoSchema['~standard'] },
})
