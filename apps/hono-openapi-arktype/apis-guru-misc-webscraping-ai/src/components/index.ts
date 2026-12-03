import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccountSchema = type({
  'remaining_api_calls?': type('number.integer').describe('Remaining API calls quota'),
  'remaining_concurrency?': type('number.integer').describe('Remaining concurrent requests'),
  'resets_at?': type('number.integer').describe('Next billing cycle start time (UNIX timestamp)'),
}).configure({ ref: 'Account' })

export type Account = typeof AccountSchema.infer

export const ErrorSchema = type({
  'message?': type('string').describe('Error description'),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const PageErrorSchema = type({
  'status_code?': type('number.integer').describe('Response HTTP status code (403, 500, etc)'),
  'status_message?': type('string').describe('Response HTTP status message'),
}).configure({ ref: 'PageError' })

export type PageError = typeof PageErrorSchema.infer

export const SelectedAreasSchema = type('string[]')
  .describe('Array of elements matched by selectors')
  .configure({ ref: 'SelectedAreas' })

export type SelectedAreas = typeof SelectedAreasSchema.infer

export const CountryParamsSchema = resolver(
  type("'us' | 'gb' | 'de' | 'it' | 'fr' | 'ca' | 'es' | 'ru' | 'jp' | 'kr'"),
)
export const DeviceParamsSchema = resolver(type("'desktop' | 'mobile' | 'tablet'"))
export const ErrorOn404ParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ErrorOnRedirectParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const HeadersParamsSchema = resolver(type({ '[string]': 'string' }))
export const JsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const JsTimeoutParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 20000'),
)
export const PostUrlParamsSchema = resolver(type('string'))
export const ProxyParamsSchema = resolver(type("'datacenter' | 'residential'"))
export const TimeoutParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 30000'),
)
export const UrlParamsSchema = resolver(type('string'))

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type('unknown')) },
    'application/x-www-form-urlencoded': { schema: resolver(type('unknown')) },
    'application/xml': { schema: resolver(type('unknown')) },
    'text/plain': { schema: resolver(type('string')) },
  },
  description: 'Request body to pass to the target page',
}

export const _400Response = {
  content: {
    'application/json': {
      example: { message: 'Invalid CSS selector' },
      schema: resolver(ErrorSchema),
    },
  },
  description: 'Parameters validation error',
}
export const _402Response = {
  content: {
    'application/json': { example: { message: 'Some error' }, schema: resolver(ErrorSchema) },
  },
  description: "Billing issue, probably you've ran out of credits",
}
export const _403Response = {
  content: {
    'application/json': { example: { message: 'Some error' }, schema: resolver(ErrorSchema) },
  },
  description: 'Wrong API key',
}
export const _429Response = {
  content: {
    'application/json': { example: { message: 'Some error' }, schema: resolver(ErrorSchema) },
  },
  description: 'Too many concurrent requests',
}
export const _500Response = {
  content: {
    'application/json': { example: { message: 'Some error' }, schema: resolver(ErrorSchema) },
  },
  description: 'Unexpected error, try again or contact support@webscraping.ai',
}
export const _502Response = {
  content: {
    'application/json': {
      example: { status_code: 500, status_message: 'Some website error' },
      schema: resolver(PageErrorSchema),
    },
  },
  description: 'Non-2xx and non-404 HTTP status code on the target page',
}
export const _504Response = {
  content: {
    'application/json': { example: { message: 'Some error' }, schema: resolver(ErrorSchema) },
  },
  description: 'Timeout error, try increasing timeout parameter value',
}
