import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const SiteVerificationWebResourceGettokenRequestSchema = Schema.Struct({
  site: Schema.optionalKey(
    Schema.Struct({
      identifier: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
        }),
      ),
    }).annotate({ description: 'The site for which a verification token will be generated.' }),
  ),
  verificationMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
    }),
  ),
}).annotate({ identifier: 'SiteVerificationWebResourceGettokenRequest' })

export type SiteVerificationWebResourceGettokenRequest = Schema.Schema.Type<
  typeof SiteVerificationWebResourceGettokenRequestSchema
>

export const SiteVerificationWebResourceGettokenResponseSchema = Schema.Struct({
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The verification method to use in conjunction with this token. For FILE, the token should be placed in the top-level directory of the site, stored inside a file of the same name. For META, the token should be placed in the HEAD tag of the default page that is loaded for the site. For DNS, the token should be placed in a TXT record of the domain.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The verification token. The token must be placed appropriately in order for verification to succeed.',
    }),
  ),
}).annotate({ identifier: 'SiteVerificationWebResourceGettokenResponse' })

export type SiteVerificationWebResourceGettokenResponse = Schema.Schema.Type<
  typeof SiteVerificationWebResourceGettokenResponseSchema
>

export const SiteVerificationWebResourceResourceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
    }),
  ),
  owners: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The email addresses of all verified owners.',
    }),
  ),
  site: Schema.optionalKey(
    Schema.Struct({
      identifier: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The site type. Can be SITE or INET_DOMAIN (domain name).',
        }),
      ),
    }).annotate({
      description: 'The address and type of a site that is verified or will be verified.',
    }),
  ),
}).annotate({ identifier: 'SiteVerificationWebResourceResource' })

export type SiteVerificationWebResourceResource = Schema.Schema.Type<
  typeof SiteVerificationWebResourceResourceSchema
>

export const SiteVerificationWebResourceListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(SiteVerificationWebResourceResourceSchema).annotate({
      description: 'The list of sites that are owned by the authenticated user.',
    }),
  ),
}).annotate({ identifier: 'SiteVerificationWebResourceListResponse' })

export type SiteVerificationWebResourceListResponse = Schema.Schema.Type<
  typeof SiteVerificationWebResourceListResponseSchema
>

export const AltParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literal('json')))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserIpParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
