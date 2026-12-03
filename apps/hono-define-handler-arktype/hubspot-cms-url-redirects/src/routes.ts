import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NextPageSchema = type({
  after: type('string').describe(
    'The cursor value indicating where to begin fetching the next page of results in a paginated collection.',
  ),
  'link?': type('string').describe(
    'An optional URL for directly accessing the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const UrlMappingSchema = type({
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the URL mapping was initially created.'),
  destination: type('string').describe(
    'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
  ),
  id: type('string').describe('The unique ID of this URL redirect.'),
  isMatchFullUrl: type('boolean').describe(
    'Whether the `routePrefix` should match on the entire URL, including the domain.',
  ),
  isMatchQueryString: type('boolean').describe(
    'Whether the `routePrefix` should match on the entire URL path, including the query string.',
  ),
  isOnlyAfterNotFound: type('boolean').describe(
    "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
  ),
  isPattern: type('boolean').describe('Whether the `routePrefix` should match based on pattern.'),
  isProtocolAgnostic: type('boolean').describe(
    'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
  ),
  isTrailingSlashOptional: type('boolean').describe('Whether a trailing slash will be ignored.'),
  precedence: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
  ),
  redirectStyle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
  ),
  routePrefix: type('string').describe(
    'The target incoming URL, path, or pattern to match for redirection.',
  ),
  updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the URL mapping was last modified.'),
})

export type UrlMapping = typeof UrlMappingSchema.infer

export const CollectionResponseWithTotalUrlMappingForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(UrlMappingSchema)
    .array()
    .describe('An array of UrlMapping objects, each representing a specific URL mapping.'),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of URL mappings available.',
  ),
})

export type CollectionResponseWithTotalUrlMappingForwardPaging =
  typeof CollectionResponseWithTotalUrlMappingForwardPagingSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const UrlMappingCreateRequestBodySchema = type({
  destination: type('string').describe(
    'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
  ),
  'isMatchFullUrl?': type('boolean').describe(
    'Whether the `routePrefix` should match on the entire URL, including the domain.',
  ),
  'isMatchQueryString?': type('boolean').describe(
    'Whether the `routePrefix` should match on the entire URL path, including the query string.',
  ),
  'isOnlyAfterNotFound?': type('boolean').describe(
    "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
  ),
  'isPattern?': type('boolean').describe(
    'Whether the `routePrefix` should match based on pattern.',
  ),
  'isProtocolAgnostic?': type('boolean').describe(
    'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
  ),
  'isTrailingSlashOptional?': type('boolean').describe('Whether a trailing slash will be ignored.'),
  'precedence?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
  ),
  redirectStyle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
  ),
  routePrefix: type('string').describe(
    'The target incoming URL, path, or pattern to match for redirection.',
  ),
})

export type UrlMappingCreateRequestBody = typeof UrlMappingCreateRequestBodySchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { content: '' },
    },
  },
  'x-hubspot-app-availability': { content: { portal: ['public', 'private'], developer: false } },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCmsUrlRedirects202609Handler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': CollectionResponseWithTotalUrlMappingForwardPagingSchema['~standard'] },
})

export const postCmsUrlRedirects202609Handler = defineHandler({
  json: { '~standard': UrlMappingCreateRequestBodySchema['~standard'] },
  response: { '~standard': UrlMappingSchema['~standard'] },
})

export const getCmsUrlRedirects202609UrlMappingsHandler = defineHandler({})

export const postCmsUrlRedirects202609UrlMappingsHandler = defineHandler({})

export const getCmsUrlRedirects202609UrlMappingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const deleteCmsUrlRedirects202609UrlMappingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getCmsUrlRedirects202609UrlRedirectIdHandler = defineHandler({
  param: { '~standard': type({ urlRedirectId: 'string' })['~standard'] },
  response: { '~standard': UrlMappingSchema['~standard'] },
})

export const deleteCmsUrlRedirects202609UrlRedirectIdHandler = defineHandler({
  param: { '~standard': type({ urlRedirectId: 'string' })['~standard'] },
})

export const patchCmsUrlRedirects202609UrlRedirectIdHandler = defineHandler({
  param: { '~standard': type({ urlRedirectId: 'string' })['~standard'] },
  json: { '~standard': UrlMappingSchema['~standard'] },
  response: { '~standard': UrlMappingSchema['~standard'] },
})
