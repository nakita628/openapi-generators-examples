import { Type, Codec, type Static } from 'typebox'

export const TokeninfoSchema = Type.Object({
  audience: Type.Optional(
    Type.String({
      description: 'Who is the intended audience for this token. In general the same as issued_to.',
    }),
  ),
  email: Type.Optional(
    Type.String({
      description:
        'The email address of the user. Present only if the email scope is present in the request.',
    }),
  ),
  expires_in: Type.Optional(
    Type.Integer({
      description: 'The expiry time of the token, as number of seconds left until expiry.',
    }),
  ),
  issued_to: Type.Optional(
    Type.String({
      description: 'To whom was the token issued to. In general the same as audience.',
    }),
  ),
  scope: Type.Optional(
    Type.String({ description: 'The space separated list of scopes granted to this token.' }),
  ),
  user_id: Type.Optional(Type.String({ description: 'The obfuscated user id.' })),
  verified_email: Type.Optional(
    Type.Boolean({
      description:
        'Boolean flag which is true if the email address is verified. Present only if the email scope is present in the request.',
    }),
  ),
})

export type Tokeninfo = Static<typeof TokeninfoSchema>

export const UserinfoSchema = Type.Object({
  email: Type.Optional(Type.String({ description: "The user's email address." })),
  family_name: Type.Optional(Type.String({ description: "The user's last name." })),
  gender: Type.Optional(Type.String({ description: "The user's gender." })),
  given_name: Type.Optional(Type.String({ description: "The user's first name." })),
  hd: Type.Optional(
    Type.String({
      description: 'The hosted domain e.g. example.com if the user is Google apps user.',
    }),
  ),
  id: Type.Optional(Type.String({ description: 'The obfuscated ID of the user.' })),
  link: Type.Optional(Type.String({ description: 'URL of the profile page.' })),
  locale: Type.Optional(Type.String({ description: "The user's preferred locale." })),
  name: Type.Optional(Type.String({ description: "The user's full name." })),
  picture: Type.Optional(Type.String({ description: "URL of the user's picture image." })),
  verified_email: Type.Optional(
    Type.Boolean({
      description:
        "Boolean flag which is true if the email address is verified. Always verified because we only return the user's primary email address.",
      default: true,
    }),
  ),
})

export type Userinfo = Static<typeof UserinfoSchema>

export const AltParamsSchema = Type.Literal('json')
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UserIpParamsSchema = Type.String()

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
