import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      remaining_api_calls: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Remaining API calls quota'),
      ),
      remaining_concurrency: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Remaining concurrent requests'),
      ),
      resets_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Next billing cycle start time (UNIX timestamp)'),
      ),
    }),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const ErrorSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.description('Error description')) })),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PageErrorSchema = v.pipe(
  v.partial(
    v.object({
      status_code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Response HTTP status code (403, 500, etc)'),
      ),
      status_message: v.pipe(v.string(), v.description('Response HTTP status message')),
    }),
  ),
  v.metadata({ ref: 'PageError' }),
)

export type PageError = v.InferOutput<typeof PageErrorSchema>

export const SelectedAreasSchema = v.pipe(
  v.pipe(v.array(v.string()), v.description('Array of elements matched by selectors')),
  v.metadata({ ref: 'SelectedAreas' }),
)

export type SelectedAreas = v.InferOutput<typeof SelectedAreasSchema>

export const CountryParamsSchema = resolver(
  v.optional(v.picklist(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']), 'us'),
)
export const DeviceParamsSchema = resolver(
  v.optional(v.picklist(['desktop', 'mobile', 'tablet']), 'desktop'),
)
export const ErrorOn404ParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const ErrorOnRedirectParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const HeadersParamsSchema = resolver(v.record(v.string(), v.string()))
export const JsParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
)
export const JsTimeoutParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 20000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(20000),
      ),
      '2000',
    ),
    v.metadata({ default: 2000 }),
  ),
)
export const PostUrlParamsSchema = resolver(v.string())
export const ProxyParamsSchema = resolver(
  v.optional(v.picklist(['datacenter', 'residential']), 'datacenter'),
)
export const TimeoutParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 30000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(30000),
      ),
      '10000',
    ),
    v.metadata({ default: 10000 }),
  ),
)
export const UrlParamsSchema = resolver(v.string())

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.any()) },
    'application/x-www-form-urlencoded': { schema: resolver(v.any()) },
    'application/xml': { schema: resolver(v.any()) },
    'text/plain': { schema: resolver(v.string()) },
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
