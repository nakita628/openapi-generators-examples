import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountSchema = type({
  'remaining_api_calls?': type('number.integer').describe('Remaining API calls quota'),
  'remaining_concurrency?': type('number.integer').describe('Remaining concurrent requests'),
  'resets_at?': type('number.integer').describe('Next billing cycle start time (UNIX timestamp)'),
})

export type Account = typeof AccountSchema.infer

export const ErrorSchema = type({ 'message?': type('string').describe('Error description') })

export type Error = typeof ErrorSchema.infer

export const PageErrorSchema = type({
  'status_code?': type('number.integer').describe('Response HTTP status code (403, 500, etc)'),
  'status_message?': type('string').describe('Response HTTP status message'),
})

export type PageError = typeof PageErrorSchema.infer

export const SelectedAreasSchema = type('string[]').describe(
  'Array of elements matched by selectors',
)

export type SelectedAreas = typeof SelectedAreasSchema.infer

export const CountryParamsSchema = type(
  "'us' | 'gb' | 'de' | 'it' | 'fr' | 'ca' | 'es' | 'ru' | 'jp' | 'kr'",
)
export const DeviceParamsSchema = type("'desktop' | 'mobile' | 'tablet'")
export const ErrorOn404ParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ErrorOnRedirectParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const HeadersParamsSchema = type({ '[string]': 'string' })
export const JsParamsSchema = type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
)
export const JsTimeoutParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 20000')
export const PostUrlParamsSchema = type('string')
export const ProxyParamsSchema = type("'datacenter' | 'residential'")
export const TimeoutParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 30000')
export const UrlParamsSchema = type('string')

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BodyRequestBody = {
  content: {
    'application/json': { schema: type('unknown') },
    'application/x-www-form-urlencoded': { schema: type('unknown') },
    'application/xml': { schema: type('unknown') },
    'text/plain': { schema: type('string') },
  },
  description: 'Request body to pass to the target page',
}

export const _400Response = {
  content: {
    'application/json': { example: { message: 'Invalid CSS selector' }, schema: ErrorSchema },
  },
  description: 'Parameters validation error',
}
export const _402Response = {
  content: { 'application/json': { example: { message: 'Some error' }, schema: ErrorSchema } },
  description: "Billing issue, probably you've ran out of credits",
}
export const _403Response = {
  content: { 'application/json': { example: { message: 'Some error' }, schema: ErrorSchema } },
  description: 'Wrong API key',
}
export const _429Response = {
  content: { 'application/json': { example: { message: 'Some error' }, schema: ErrorSchema } },
  description: 'Too many concurrent requests',
}
export const _500Response = {
  content: { 'application/json': { example: { message: 'Some error' }, schema: ErrorSchema } },
  description: 'Unexpected error, try again or contact support@webscraping.ai',
}
export const _502Response = {
  content: {
    'application/json': {
      example: { status_code: 500, status_message: 'Some website error' },
      schema: PageErrorSchema,
    },
  },
  description: 'Non-2xx and non-404 HTTP status code on the target page',
}
export const _504Response = {
  content: { 'application/json': { example: { message: 'Some error' }, schema: ErrorSchema } },
  description: 'Timeout error, try increasing timeout parameter value',
}

export const getAccountHandler = defineHandler({
  response: { '~standard': AccountSchema['~standard'] },
})

export const getHtmlHandler = defineHandler({
  query: {
    '~standard': type({
      url: 'string',
      'headers?': type({ '[string]': 'string' }),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30000'),
      'js?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'js_timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20000'),
      'proxy?': "'datacenter' | 'residential'",
      'country?': "'us' | 'gb' | 'de' | 'it' | 'fr' | 'ca' | 'es' | 'ru' | 'jp' | 'kr'",
      'device?': "'desktop' | 'mobile' | 'tablet'",
      'error_on_404?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'error_on_redirect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getSelectedHandler = defineHandler({
  query: {
    '~standard': type({
      'selector?': 'string',
      url: 'string',
      'headers?': type({ '[string]': 'string' }),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30000'),
      'js?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'js_timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20000'),
      'proxy?': "'datacenter' | 'residential'",
      'country?': "'us' | 'gb' | 'de' | 'it' | 'fr' | 'ca' | 'es' | 'ru' | 'jp' | 'kr'",
      'device?': "'desktop' | 'mobile' | 'tablet'",
      'error_on_404?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'error_on_redirect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getSelectedMultipleHandler = defineHandler({
  query: {
    '~standard': type({
      'selectors?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      url: 'string',
      'headers?': type({ '[string]': 'string' }),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30000'),
      'js?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'js_timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20000'),
      'proxy?': "'datacenter' | 'residential'",
      'country?': "'us' | 'gb' | 'de' | 'it' | 'fr' | 'ca' | 'es' | 'ru' | 'jp' | 'kr'",
      'device?': "'desktop' | 'mobile' | 'tablet'",
      'error_on_404?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'error_on_redirect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': SelectedAreasSchema['~standard'] },
})
