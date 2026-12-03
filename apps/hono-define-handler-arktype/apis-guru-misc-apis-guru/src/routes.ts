import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiVersionSchema = type({
  added: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the version was added'),
  'externalDocs?': type({}).describe('Copy of `externalDocs` section from OpenAPI definition'),
  info: type({}).describe('Copy of `info` section from OpenAPI definition'),
  'link?': type('string.url').describe('Link to the individual API entry for this API'),
  openapiVer: type('string').describe(
    'The value of the `openapi` or `swagger` property of the source definition',
  ),
  swaggerUrl: type('string.url').describe('URL to OpenAPI definition in JSON format'),
  swaggerYamlUrl: type('string.url').describe('URL to OpenAPI definition in YAML format'),
  updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the version was updated'),
  '+': 'reject',
})

export type ApiVersion = typeof ApiVersionSchema.infer

export const APISchema = type({
  added: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the API was first added to the directory'),
  preferred: type('string').describe('Recommended version'),
  versions: type({ '[string]': ApiVersionSchema }).describe(
    'List of supported versions of the API',
  ),
  '+': 'reject',
}).describe('Meta information about API')

export type API = typeof APISchema.infer

export const APIsSchema = type({ '[string]': APISchema }).describe(
  'List of API details.\nIt is a JSON object with API IDs(`<provider>[:<service>]`) as keys.\n',
)

export type APIs = typeof APIsSchema.infer

export const MetricsSchema = type({
  'datasets?': type('unknown[]').describe('Data used for charting etc'),
  'fixedPct?': type('number.integer').describe(
    'Percentage of all APIs where auto fixes have been applied',
  ),
  'fixes?': type('number.integer').describe('Total number of fixes applied across all APIs'),
  'invalid?': type('number.integer').describe('Number of newly invalid APIs'),
  'issues?': type('number.integer').describe('Open GitHub issues on our main repo'),
  numAPIs: type('number.integer >= 1').describe('Number of unique APIs'),
  'numDrivers?': type('number.integer').describe('Number of methods of API retrieval'),
  numEndpoints: type('number.integer >= 1').describe(
    'Total number of endpoints inside all definitions',
  ),
  'numProviders?': type('number.integer').describe('Number of API providers in directory'),
  numSpecs: type('number.integer >= 1').describe(
    'Number of API definitions including different versions of the same API',
  ),
  'stars?': type('number.integer').describe('GitHub stars for our main repo'),
  'thisWeek?': type({
    'added?': type('number.integer').describe('APIs added in the last week'),
    'updated?': type('number.integer').describe('APIs updated in the last week'),
  }).describe('Summary totals for the last 7 days'),
  'unofficial?': type('number.integer').describe('Number of unofficial APIs'),
  'unreachable?': type('number.integer').describe('Number of unreachable (4XX,5XX status) APIs'),
  '+': 'reject',
}).describe('List of basic metrics')

export type Metrics = typeof MetricsSchema.infer

export const ApiParamsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
export const ProviderParamsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export const getListJsonHandler = defineHandler({
  response: { '~standard': APIsSchema['~standard'] },
})

export const getMetricsJsonHandler = defineHandler({
  response: { '~standard': MetricsSchema['~standard'] },
})

export const getProvidersJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'data?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})

export const getSpecsProviderApiJsonHandler = defineHandler({
  param: {
    '~standard': type({
      provider: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      api: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  response: { '~standard': APISchema['~standard'] },
})

export const getSpecsProviderServiceApiJsonHandler = defineHandler({
  param: {
    '~standard': type({
      provider: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      service: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      api: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  response: { '~standard': APISchema['~standard'] },
})

export const getProviderJsonHandler = defineHandler({
  param: {
    '~standard': type({
      provider: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  response: { '~standard': APIsSchema['~standard'] },
})

export const getProviderServicesJsonHandler = defineHandler({
  param: {
    '~standard': type({
      provider: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
          ),
        ).array(),
      ).and(type('unknown[] >= 1')),
    })['~standard'],
  },
})
