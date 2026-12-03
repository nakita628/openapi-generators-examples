import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const SiteVerificationWebResourceGettokenRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SiteVerificationWebResourceGettokenRequest' }),
)

export type SiteVerificationWebResourceGettokenRequest = v.InferOutput<
  typeof SiteVerificationWebResourceGettokenRequestSchema
>

export const SiteVerificationWebResourceGettokenResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SiteVerificationWebResourceGettokenResponse' }),
)

export type SiteVerificationWebResourceGettokenResponse = v.InferOutput<
  typeof SiteVerificationWebResourceGettokenResponseSchema
>

export const SiteVerificationWebResourceResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SiteVerificationWebResourceResource' }),
)

export type SiteVerificationWebResourceResource = v.InferOutput<
  typeof SiteVerificationWebResourceResourceSchema
>

export const SiteVerificationWebResourceListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(SiteVerificationWebResourceResourceSchema),
        v.description('The list of sites that are owned by the authenticated user.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SiteVerificationWebResourceListResponse' }),
)

export type SiteVerificationWebResourceListResponse = v.InferOutput<
  typeof SiteVerificationWebResourceListResponseSchema
>

export const AltParamsSchema = resolver(v.literal('json'))
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UserIpParamsSchema = resolver(v.string())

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
