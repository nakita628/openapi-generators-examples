import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiVersionSchema = v.strictObject({
  added: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when the version was added'),
  ),
  externalDocs: v.optional(
    v.pipe(v.object({}), v.description('Copy of `externalDocs` section from OpenAPI definition')),
  ),
  info: v.pipe(v.object({}), v.description('Copy of `info` section from OpenAPI definition')),
  link: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Link to the individual API entry for this API'),
    ),
  ),
  openapiVer: v.pipe(
    v.string(),
    v.description('The value of the `openapi` or `swagger` property of the source definition'),
  ),
  swaggerUrl: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('URL to OpenAPI definition in JSON format'),
  ),
  swaggerYamlUrl: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('URL to OpenAPI definition in YAML format'),
  ),
  updated: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when the version was updated'),
  ),
})

export type ApiVersion = v.InferOutput<typeof ApiVersionSchema>

export const APISchema = v.pipe(
  v.strictObject({
    added: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the API was first added to the directory'),
    ),
    preferred: v.pipe(v.string(), v.description('Recommended version')),
    versions: v.pipe(
      v.record(v.string(), ApiVersionSchema),
      v.description('List of supported versions of the API'),
    ),
  }),
  v.description('Meta information about API'),
)

export type API = v.InferOutput<typeof APISchema>

export const APIsSchema = v.pipe(
  v.record(v.string(), APISchema),
  v.description(
    'List of API details.\nIt is a JSON object with API IDs(`<provider>[:<service>]`) as keys.\n',
  ),
  v.metadata({
    examples: [
      {
        'googleapis.com:drive': {
          added: '2015-02-22T20:00:45.000Z',
          preferred: 'v3',
          versions: {
            v2: {
              added: '2015-02-22T20:00:45.000Z',
              info: {
                title: 'Drive',
                version: 'v2',
                'x-apiClientRegistration': { url: 'https://console.developers.google.com' },
                'x-logo': {
                  url: 'https://api.apis.guru/v2/cache/logo/https_www.gstatic.com_images_icons_material_product_2x_drive_32dp.png',
                },
                'x-origin': {
                  format: 'google',
                  url: 'https://www.googleapis.com/discovery/v1/apis/drive/v2/rest',
                  version: 'v1',
                },
                'x-preferred': false,
                'x-providerName': 'googleapis.com',
                'x-serviceName': 'drive',
              },
              swaggerUrl: 'https://api.apis.guru/v2/specs/googleapis.com/drive/v2/swagger.json',
              swaggerYamlUrl: 'https://api.apis.guru/v2/specs/googleapis.com/drive/v2/swagger.yaml',
              updated: '2016-06-17T00:21:44.000Z',
            },
            v3: {
              added: '2015-12-12T00:25:13.000Z',
              info: {
                title: 'Drive',
                version: 'v3',
                'x-apiClientRegistration': { url: 'https://console.developers.google.com' },
                'x-logo': {
                  url: 'https://api.apis.guru/v2/cache/logo/https_www.gstatic.com_images_icons_material_product_2x_drive_32dp.png',
                },
                'x-origin': {
                  format: 'google',
                  url: 'https://www.googleapis.com/discovery/v1/apis/drive/v3/rest',
                  version: 'v1',
                },
                'x-preferred': true,
                'x-providerName': 'googleapis.com',
                'x-serviceName': 'drive',
              },
              swaggerUrl: 'https://api.apis.guru/v2/specs/googleapis.com/drive/v3/swagger.json',
              swaggerYamlUrl: 'https://api.apis.guru/v2/specs/googleapis.com/drive/v3/swagger.yaml',
              updated: '2016-06-17T00:21:44.000Z',
            },
          },
        },
      },
    ],
  }),
)

export type APIs = v.InferOutput<typeof APIsSchema>

export const MetricsSchema = v.pipe(
  v.strictObject({
    datasets: v.optional(v.pipe(v.array(v.any()), v.description('Data used for charting etc'))),
    fixedPct: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Percentage of all APIs where auto fixes have been applied'),
      ),
    ),
    fixes: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of fixes applied across all APIs'),
      ),
    ),
    invalid: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of newly invalid APIs')),
    ),
    issues: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Open GitHub issues on our main repo')),
    ),
    numAPIs: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Number of unique APIs'),
    ),
    numDrivers: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of methods of API retrieval')),
    ),
    numEndpoints: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Total number of endpoints inside all definitions'),
    ),
    numProviders: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of API providers in directory'),
      ),
    ),
    numSpecs: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Number of API definitions including different versions of the same API'),
    ),
    stars: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('GitHub stars for our main repo')),
    ),
    thisWeek: v.optional(
      v.pipe(
        v.partial(
          v.object({
            added: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('APIs added in the last week'),
            ),
            updated: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('APIs updated in the last week'),
            ),
          }),
        ),
        v.description('Summary totals for the last 7 days'),
      ),
    ),
    unofficial: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of unofficial APIs')),
    ),
    unreachable: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of unreachable (4XX,5XX status) APIs'),
      ),
    ),
  }),
  v.description('List of basic metrics'),
  v.metadata({
    examples: [
      {
        datasets: [],
        fixedPct: 22,
        fixes: 81119,
        invalid: 598,
        issues: 28,
        numAPIs: 2501,
        numDrivers: 10,
        numEndpoints: 106448,
        numProviders: 659,
        numSpecs: 3329,
        stars: 2429,
        thisWeek: { added: 45, updated: 171 },
        unofficial: 25,
        unreachable: 123,
      },
    ],
  }),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const ApiParamsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ examples: ['2.1.0'] }),
)
export const ProviderParamsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ examples: ['apis.guru'] }),
)

export const getListJsonHandler = defineHandler({ response: APIsSchema })

export const getMetricsJsonHandler = defineHandler({ response: MetricsSchema })

export const getProvidersJsonHandler = defineHandler({
  response: v.partial(
    v.object({ data: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)) }),
  ),
})

export const getSpecsProviderApiJsonHandler = defineHandler({
  param: v.object({
    provider: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['apis.guru'] }),
    ),
    api: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['2.1.0'] }),
    ),
  }),
  response: APISchema,
})

export const getSpecsProviderServiceApiJsonHandler = defineHandler({
  param: v.object({
    provider: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['apis.guru'] }),
    ),
    service: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['graph'] }),
    ),
    api: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['2.1.0'] }),
    ),
  }),
  response: APISchema,
})

export const getProviderJsonHandler = defineHandler({
  param: v.object({
    provider: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['apis.guru'] }),
    ),
  }),
  response: APIsSchema,
})

export const getProviderServicesJsonHandler = defineHandler({
  param: v.object({
    provider: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['apis.guru'] }),
    ),
  }),
  response: v.partial(
    v.object({ data: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(0))), v.minLength(1)) }),
  ),
})
