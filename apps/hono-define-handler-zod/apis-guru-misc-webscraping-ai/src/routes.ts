import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountSchema = z.object({
  remaining_api_calls: z.int().meta({ description: 'Remaining API calls quota' }).exactOptional(),
  remaining_concurrency: z
    .int()
    .meta({ description: 'Remaining concurrent requests' })
    .exactOptional(),
  resets_at: z
    .int()
    .meta({ description: 'Next billing cycle start time (UNIX timestamp)' })
    .exactOptional(),
})

export type Account = z.infer<typeof AccountSchema>

export const ErrorSchema = z.object({
  message: z.string().meta({ description: 'Error description' }).exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const PageErrorSchema = z.object({
  status_code: z
    .int()
    .meta({ description: 'Response HTTP status code (403, 500, etc)' })
    .exactOptional(),
  status_message: z.string().meta({ description: 'Response HTTP status message' }).exactOptional(),
})

export type PageError = z.infer<typeof PageErrorSchema>

export const SelectedAreasSchema = z
  .array(z.string())
  .meta({ description: 'Array of elements matched by selectors' })

export type SelectedAreas = z.infer<typeof SelectedAreasSchema>

export const CountryParamsSchema = z
  .enum(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr'])
  .default('us')
export const DeviceParamsSchema = z.enum(['desktop', 'mobile', 'tablet']).default('desktop')
export const ErrorOn404ParamsSchema = z.stringbool().default(false)
export const ErrorOnRedirectParamsSchema = z.stringbool().default(false)
export const HeadersParamsSchema = z.record(z.string(), z.string())
export const JsParamsSchema = z.stringbool().default(true)
export const JsTimeoutParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(20000),
  )
  .default(2000)
export const PostUrlParamsSchema = z.string()
export const ProxyParamsSchema = z.enum(['datacenter', 'residential']).default('datacenter')
export const TimeoutParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(30000),
  )
  .default(10000)
export const UrlParamsSchema = z.string()

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BodyRequestBody = {
  content: {
    'application/json': { schema: z.any() },
    'application/x-www-form-urlencoded': { schema: z.any() },
    'application/xml': { schema: z.any() },
    'text/plain': { schema: z.string() },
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

export const getAccountHandler = defineHandler({ response: AccountSchema })

export const getHtmlHandler = defineHandler({
  query: z.object({
    url: z.string(),
    headers: z.record(z.string(), z.string()).exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(30000),
      )
      .default(10000)
      .exactOptional(),
    js: z.stringbool().default(true).exactOptional(),
    js_timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(20000),
      )
      .default(2000)
      .exactOptional(),
    proxy: z.enum(['datacenter', 'residential']).default('datacenter').exactOptional(),
    country: z
      .enum(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr'])
      .default('us')
      .exactOptional(),
    device: z.enum(['desktop', 'mobile', 'tablet']).default('desktop').exactOptional(),
    error_on_404: z.stringbool().default(false).exactOptional(),
    error_on_redirect: z.stringbool().default(false).exactOptional(),
  }),
})

export const getSelectedHandler = defineHandler({
  query: z.object({
    selector: z.string().exactOptional(),
    url: z.string(),
    headers: z.record(z.string(), z.string()).exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(30000),
      )
      .default(10000)
      .exactOptional(),
    js: z.stringbool().default(true).exactOptional(),
    js_timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(20000),
      )
      .default(2000)
      .exactOptional(),
    proxy: z.enum(['datacenter', 'residential']).default('datacenter').exactOptional(),
    country: z
      .enum(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr'])
      .default('us')
      .exactOptional(),
    device: z.enum(['desktop', 'mobile', 'tablet']).default('desktop').exactOptional(),
    error_on_404: z.stringbool().default(false).exactOptional(),
    error_on_redirect: z.stringbool().default(false).exactOptional(),
  }),
})

export const getSelectedMultipleHandler = defineHandler({
  query: z.object({
    selectors: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    url: z.string(),
    headers: z.record(z.string(), z.string()).exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(30000),
      )
      .default(10000)
      .exactOptional(),
    js: z.stringbool().default(true).exactOptional(),
    js_timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(20000),
      )
      .default(2000)
      .exactOptional(),
    proxy: z.enum(['datacenter', 'residential']).default('datacenter').exactOptional(),
    country: z
      .enum(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr'])
      .default('us')
      .exactOptional(),
    device: z.enum(['desktop', 'mobile', 'tablet']).default('desktop').exactOptional(),
    error_on_404: z.stringbool().default(false).exactOptional(),
    error_on_redirect: z.stringbool().default(false).exactOptional(),
  }),
  response: SelectedAreasSchema,
})
