import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccountSchema = z
  .object({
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
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const ErrorSchema = z
  .object({ message: z.string().meta({ description: 'Error description' }).exactOptional() })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const PageErrorSchema = z
  .object({
    status_code: z
      .int()
      .meta({ description: 'Response HTTP status code (403, 500, etc)' })
      .exactOptional(),
    status_message: z
      .string()
      .meta({ description: 'Response HTTP status message' })
      .exactOptional(),
  })
  .meta({ ref: 'PageError' })

export type PageError = z.infer<typeof PageErrorSchema>

export const SelectedAreasSchema = z
  .array(z.string())
  .meta({ description: 'Array of elements matched by selectors' })
  .meta({ ref: 'SelectedAreas' })

export type SelectedAreas = z.infer<typeof SelectedAreasSchema>

export const CountryParamsSchema = resolver(
  z.enum(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']).default('us'),
)
export const DeviceParamsSchema = resolver(
  z.enum(['desktop', 'mobile', 'tablet']).default('desktop'),
)
export const ErrorOn404ParamsSchema = resolver(z.stringbool().default(false))
export const ErrorOnRedirectParamsSchema = resolver(z.stringbool().default(false))
export const HeadersParamsSchema = resolver(z.record(z.string(), z.string()))
export const JsParamsSchema = resolver(z.stringbool().default(true))
export const JsTimeoutParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(20000),
    )
    .default(2000),
)
export const PostUrlParamsSchema = resolver(z.string())
export const ProxyParamsSchema = resolver(
  z.enum(['datacenter', 'residential']).default('datacenter'),
)
export const TimeoutParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(30000),
    )
    .default(10000),
)
export const UrlParamsSchema = resolver(z.string())

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BodyRequestBody = {
  content: {
    'application/json': { schema: resolver(z.any()) },
    'application/x-www-form-urlencoded': { schema: resolver(z.any()) },
    'application/xml': { schema: resolver(z.any()) },
    'text/plain': { schema: resolver(z.string()) },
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
