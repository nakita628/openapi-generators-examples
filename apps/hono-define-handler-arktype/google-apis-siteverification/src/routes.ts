import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SiteVerificationWebResourceGettokenRequestSchema = type({
  'site?': type({
    'identifier?': type('string').describe(
      'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
    ),
    'type?': type('string').describe(
      'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
    ),
  }).describe('The site for which a verification token will be generated.'),
  'verificationMethod?': type('string').describe(
    "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
  ),
})

export type SiteVerificationWebResourceGettokenRequest =
  typeof SiteVerificationWebResourceGettokenRequestSchema.infer

export const SiteVerificationWebResourceGettokenResponseSchema = type({
  'method?': type('string').describe(
    'The verification method to use in conjunction with this token. For FILE, the token should be placed in the top-level directory of the site, stored inside a file of the same name. For META, the token should be placed in the HEAD tag of the default page that is loaded for the site. For DNS, the token should be placed in a TXT record of the domain.',
  ),
  'token?': type('string').describe(
    'The verification token. The token must be placed appropriately in order for verification to succeed.',
  ),
})

export type SiteVerificationWebResourceGettokenResponse =
  typeof SiteVerificationWebResourceGettokenResponseSchema.infer

export const SiteVerificationWebResourceResourceSchema = type({
  'id?': type('string').describe(
    'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
  ),
  'owners?': type('string[]').describe('The email addresses of all verified owners.'),
  'site?': type({
    'identifier?': type('string').describe(
      'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
    ),
    'type?': type('string').describe('The site type. Can be SITE or INET_DOMAIN (domain name).'),
  }).describe('The address and type of a site that is verified or will be verified.'),
})

export type SiteVerificationWebResourceResource =
  typeof SiteVerificationWebResourceResourceSchema.infer

export const SiteVerificationWebResourceListResponseSchema = type({
  'items?': type(SiteVerificationWebResourceResourceSchema)
    .array()
    .describe('The list of sites that are owned by the authenticated user.'),
})

export type SiteVerificationWebResourceListResponse =
  typeof SiteVerificationWebResourceListResponseSchema.infer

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
  json: { '~standard': SiteVerificationWebResourceGettokenRequestSchema['~standard'] },
  response: { '~standard': SiteVerificationWebResourceGettokenResponseSchema['~standard'] },
})

export const getWebResourceHandler = defineHandler({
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
  response: { '~standard': SiteVerificationWebResourceListResponseSchema['~standard'] },
})

export const postWebResourceHandler = defineHandler({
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
      verificationMethod: 'string',
    })['~standard'],
  },
  json: { '~standard': SiteVerificationWebResourceResourceSchema['~standard'] },
  response: { '~standard': SiteVerificationWebResourceResourceSchema['~standard'] },
})

export const getWebResourceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  response: { '~standard': SiteVerificationWebResourceResourceSchema['~standard'] },
})

export const putWebResourceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  json: { '~standard': SiteVerificationWebResourceResourceSchema['~standard'] },
  response: { '~standard': SiteVerificationWebResourceResourceSchema['~standard'] },
})

export const deleteWebResourceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
})

export const patchWebResourceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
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
  json: { '~standard': SiteVerificationWebResourceResourceSchema['~standard'] },
  response: { '~standard': SiteVerificationWebResourceResourceSchema['~standard'] },
})
