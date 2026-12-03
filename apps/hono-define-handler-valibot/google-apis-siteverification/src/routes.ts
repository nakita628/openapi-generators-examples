import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SiteVerificationWebResourceGettokenRequestSchema = v.partial(
  v.object({
    site: v.pipe(
      v.partial(
        v.object({
          identifier: v.pipe(
            v.string(),
            v.description(
              'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
            ),
          ),
        }),
      ),
      v.description('The site for which a verification token will be generated.'),
    ),
    verificationMethod: v.pipe(
      v.string(),
      v.description(
        "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
      ),
    ),
  }),
)

export type SiteVerificationWebResourceGettokenRequest = v.InferOutput<
  typeof SiteVerificationWebResourceGettokenRequestSchema
>

export const SiteVerificationWebResourceGettokenResponseSchema = v.partial(
  v.object({
    method: v.pipe(
      v.string(),
      v.description(
        'The verification method to use in conjunction with this token. For FILE, the token should be placed in the top-level directory of the site, stored inside a file of the same name. For META, the token should be placed in the HEAD tag of the default page that is loaded for the site. For DNS, the token should be placed in a TXT record of the domain.',
      ),
    ),
    token: v.pipe(
      v.string(),
      v.description(
        'The verification token. The token must be placed appropriately in order for verification to succeed.',
      ),
    ),
  }),
)

export type SiteVerificationWebResourceGettokenResponse = v.InferOutput<
  typeof SiteVerificationWebResourceGettokenResponseSchema
>

export const SiteVerificationWebResourceResourceSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
      ),
    ),
    owners: v.pipe(
      v.array(v.string()),
      v.description('The email addresses of all verified owners.'),
    ),
    site: v.pipe(
      v.partial(
        v.object({
          identifier: v.pipe(
            v.string(),
            v.description(
              'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description('The site type. Can be SITE or INET_DOMAIN (domain name).'),
          ),
        }),
      ),
      v.description('The address and type of a site that is verified or will be verified.'),
    ),
  }),
)

export type SiteVerificationWebResourceResource = v.InferOutput<
  typeof SiteVerificationWebResourceResourceSchema
>

export const SiteVerificationWebResourceListResponseSchema = v.partial(
  v.object({
    items: v.pipe(
      v.array(SiteVerificationWebResourceResourceSchema),
      v.description('The list of sites that are owned by the authenticated user.'),
    ),
  }),
)

export type SiteVerificationWebResourceListResponse = v.InferOutput<
  typeof SiteVerificationWebResourceListResponseSchema
>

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
  json: SiteVerificationWebResourceGettokenRequestSchema,
  response: SiteVerificationWebResourceGettokenResponseSchema,
})

export const getWebResourceHandler = defineHandler({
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
  response: SiteVerificationWebResourceListResponseSchema,
})

export const postWebResourceHandler = defineHandler({
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
    verificationMethod: v.string(),
  }),
  json: SiteVerificationWebResourceResourceSchema,
  response: SiteVerificationWebResourceResourceSchema,
})

export const getWebResourceIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  response: SiteVerificationWebResourceResourceSchema,
})

export const putWebResourceIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  json: SiteVerificationWebResourceResourceSchema,
  response: SiteVerificationWebResourceResourceSchema,
})

export const deleteWebResourceIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
})

export const patchWebResourceIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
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
  json: SiteVerificationWebResourceResourceSchema,
  response: SiteVerificationWebResourceResourceSchema,
})
