import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SiteVerificationWebResourceGettokenRequestSchema = z.object({
  site: z
    .object({
      identifier: z
        .string()
        .meta({
          description:
            'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
        })
        .exactOptional(),
    })
    .meta({ description: 'The site for which a verification token will be generated.' })
    .exactOptional(),
  verificationMethod: z
    .string()
    .meta({
      description:
        "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
    })
    .exactOptional(),
})

export type SiteVerificationWebResourceGettokenRequest = z.infer<
  typeof SiteVerificationWebResourceGettokenRequestSchema
>

export const SiteVerificationWebResourceGettokenResponseSchema = z.object({
  method: z
    .string()
    .meta({
      description:
        'The verification method to use in conjunction with this token. For FILE, the token should be placed in the top-level directory of the site, stored inside a file of the same name. For META, the token should be placed in the HEAD tag of the default page that is loaded for the site. For DNS, the token should be placed in a TXT record of the domain.',
    })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description:
        'The verification token. The token must be placed appropriately in order for verification to succeed.',
    })
    .exactOptional(),
})

export type SiteVerificationWebResourceGettokenResponse = z.infer<
  typeof SiteVerificationWebResourceGettokenResponseSchema
>

export const SiteVerificationWebResourceResourceSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
    })
    .exactOptional(),
  owners: z
    .array(z.string())
    .meta({ description: 'The email addresses of all verified owners.' })
    .exactOptional(),
  site: z
    .object({
      identifier: z
        .string()
        .meta({
          description:
            'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
        })
        .exactOptional(),
      type: z
        .string()
        .meta({ description: 'The site type. Can be SITE or INET_DOMAIN (domain name).' })
        .exactOptional(),
    })
    .meta({ description: 'The address and type of a site that is verified or will be verified.' })
    .exactOptional(),
})

export type SiteVerificationWebResourceResource = z.infer<
  typeof SiteVerificationWebResourceResourceSchema
>

export const SiteVerificationWebResourceListResponseSchema = z.object({
  items: z
    .array(SiteVerificationWebResourceResourceSchema)
    .meta({ description: 'The list of sites that are owned by the authenticated user.' })
    .exactOptional(),
})

export type SiteVerificationWebResourceListResponse = z.infer<
  typeof SiteVerificationWebResourceListResponseSchema
>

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

export const postTokenHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: SiteVerificationWebResourceGettokenRequestSchema,
  response: SiteVerificationWebResourceGettokenResponseSchema,
})

export const getWebResourceHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: SiteVerificationWebResourceListResponseSchema,
})

export const postWebResourceHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    verificationMethod: z.string(),
  }),
  json: SiteVerificationWebResourceResourceSchema,
  response: SiteVerificationWebResourceResourceSchema,
})

export const getWebResourceIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: SiteVerificationWebResourceResourceSchema,
})

export const putWebResourceIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: SiteVerificationWebResourceResourceSchema,
  response: SiteVerificationWebResourceResourceSchema,
})

export const deleteWebResourceIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const patchWebResourceIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: SiteVerificationWebResourceResourceSchema,
  response: SiteVerificationWebResourceResourceSchema,
})
