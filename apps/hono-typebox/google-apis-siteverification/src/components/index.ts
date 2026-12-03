import { Type, Codec, type Static } from 'typebox'

export const SiteVerificationWebResourceGettokenRequestSchema = Type.Object({
  site: Type.Optional(
    Type.Object(
      {
        identifier: Type.Optional(
          Type.String({
            description:
              'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
          }),
        ),
        type: Type.Optional(
          Type.String({
            description:
              'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
          }),
        ),
      },
      { description: 'The site for which a verification token will be generated.' },
    ),
  ),
  verificationMethod: Type.Optional(
    Type.String({
      description:
        "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
    }),
  ),
})

export type SiteVerificationWebResourceGettokenRequest = Static<
  typeof SiteVerificationWebResourceGettokenRequestSchema
>

export const SiteVerificationWebResourceGettokenResponseSchema = Type.Object({
  method: Type.Optional(
    Type.String({
      description:
        'The verification method to use in conjunction with this token. For FILE, the token should be placed in the top-level directory of the site, stored inside a file of the same name. For META, the token should be placed in the HEAD tag of the default page that is loaded for the site. For DNS, the token should be placed in a TXT record of the domain.',
    }),
  ),
  token: Type.Optional(
    Type.String({
      description:
        'The verification token. The token must be placed appropriately in order for verification to succeed.',
    }),
  ),
})

export type SiteVerificationWebResourceGettokenResponse = Static<
  typeof SiteVerificationWebResourceGettokenResponseSchema
>

export const SiteVerificationWebResourceResourceSchema = Type.Object({
  id: Type.Optional(
    Type.String({
      description:
        'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
    }),
  ),
  owners: Type.Optional(
    Type.Array(Type.String(), { description: 'The email addresses of all verified owners.' }),
  ),
  site: Type.Optional(
    Type.Object(
      {
        identifier: Type.Optional(
          Type.String({
            description:
              'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
          }),
        ),
        type: Type.Optional(
          Type.String({ description: 'The site type. Can be SITE or INET_DOMAIN (domain name).' }),
        ),
      },
      { description: 'The address and type of a site that is verified or will be verified.' },
    ),
  ),
})

export type SiteVerificationWebResourceResource = Static<
  typeof SiteVerificationWebResourceResourceSchema
>

export const SiteVerificationWebResourceListResponseSchema = Type.Object({
  items: Type.Optional(
    Type.Array(SiteVerificationWebResourceResourceSchema, {
      description: 'The list of sites that are owned by the authenticated user.',
    }),
  ),
})

export type SiteVerificationWebResourceListResponse = Static<
  typeof SiteVerificationWebResourceListResponseSchema
>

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
        'https://www.googleapis.com/auth/siteverification':
          'Manage the list of sites and domains you control',
        'https://www.googleapis.com/auth/siteverification.verify_only':
          'Manage your new site verifications with Google',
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
        'https://www.googleapis.com/auth/siteverification':
          'Manage the list of sites and domains you control',
        'https://www.googleapis.com/auth/siteverification.verify_only':
          'Manage your new site verifications with Google',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
