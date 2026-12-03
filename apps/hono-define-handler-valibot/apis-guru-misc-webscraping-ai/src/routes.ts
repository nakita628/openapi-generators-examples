import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountSchema = v.partial(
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
)

export type Account = v.InferOutput<typeof AccountSchema>

export const ErrorSchema = v.partial(
  v.object({ message: v.pipe(v.string(), v.description('Error description')) }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PageErrorSchema = v.partial(
  v.object({
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Response HTTP status code (403, 500, etc)'),
    ),
    status_message: v.pipe(v.string(), v.description('Response HTTP status message')),
  }),
)

export type PageError = v.InferOutput<typeof PageErrorSchema>

export const SelectedAreasSchema = v.pipe(
  v.array(v.string()),
  v.description('Array of elements matched by selectors'),
)

export type SelectedAreas = v.InferOutput<typeof SelectedAreasSchema>

export const CountryParamsSchema = v.optional(
  v.picklist(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']),
  'us',
)
export const DeviceParamsSchema = v.optional(v.picklist(['desktop', 'mobile', 'tablet']), 'desktop')
export const ErrorOn404ParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const ErrorOnRedirectParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const HeadersParamsSchema = v.record(v.string(), v.string())
export const JsParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const JsTimeoutParamsSchema = v.pipe(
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
)
export const PostUrlParamsSchema = v.string()
export const ProxyParamsSchema = v.optional(v.picklist(['datacenter', 'residential']), 'datacenter')
export const TimeoutParamsSchema = v.pipe(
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
)
export const UrlParamsSchema = v.string()

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BodyRequestBody = {
  content: {
    'application/json': { schema: v.any() },
    'application/x-www-form-urlencoded': { schema: v.any() },
    'application/xml': { schema: v.any() },
    'text/plain': { schema: v.string() },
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
  query: v.object({
    url: v.string(),
    headers: v.optional(v.record(v.string(), v.string())),
    timeout: v.pipe(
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
    js: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    js_timeout: v.pipe(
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
    proxy: v.optional(v.picklist(['datacenter', 'residential']), 'datacenter'),
    country: v.optional(
      v.picklist(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']),
      'us',
    ),
    device: v.optional(v.picklist(['desktop', 'mobile', 'tablet']), 'desktop'),
    error_on_404: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    error_on_redirect: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getSelectedHandler = defineHandler({
  query: v.object({
    selector: v.optional(v.string()),
    url: v.string(),
    headers: v.optional(v.record(v.string(), v.string())),
    timeout: v.pipe(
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
    js: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    js_timeout: v.pipe(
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
    proxy: v.optional(v.picklist(['datacenter', 'residential']), 'datacenter'),
    country: v.optional(
      v.picklist(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']),
      'us',
    ),
    device: v.optional(v.picklist(['desktop', 'mobile', 'tablet']), 'desktop'),
    error_on_404: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    error_on_redirect: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getSelectedMultipleHandler = defineHandler({
  query: v.object({
    selectors: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    url: v.string(),
    headers: v.optional(v.record(v.string(), v.string())),
    timeout: v.pipe(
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
    js: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    js_timeout: v.pipe(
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
    proxy: v.optional(v.picklist(['datacenter', 'residential']), 'datacenter'),
    country: v.optional(
      v.picklist(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']),
      'us',
    ),
    device: v.optional(v.picklist(['desktop', 'mobile', 'tablet']), 'desktop'),
    error_on_404: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    error_on_redirect: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: SelectedAreasSchema,
})
