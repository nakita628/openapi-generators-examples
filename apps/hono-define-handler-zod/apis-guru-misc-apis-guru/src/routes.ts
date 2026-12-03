import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiVersionSchema = z.strictObject({
  added: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when the version was added' }),
  externalDocs: z
    .object({})
    .meta({ description: 'Copy of `externalDocs` section from OpenAPI definition' })
    .exactOptional(),
  info: z.object({}).meta({ description: 'Copy of `info` section from OpenAPI definition' }),
  link: z
    .url()
    .meta({ description: 'Link to the individual API entry for this API' })
    .exactOptional(),
  openapiVer: z
    .string()
    .meta({
      description: 'The value of the `openapi` or `swagger` property of the source definition',
    }),
  swaggerUrl: z.url().meta({ description: 'URL to OpenAPI definition in JSON format' }),
  swaggerYamlUrl: z.url().meta({ description: 'URL to OpenAPI definition in YAML format' }),
  updated: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when the version was updated' }),
})

export type ApiVersion = z.infer<typeof ApiVersionSchema>

export const APISchema = z
  .strictObject({
    added: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the API was first added to the directory' }),
    preferred: z.string().meta({ description: 'Recommended version' }),
    versions: z
      .record(z.string(), ApiVersionSchema)
      .meta({ description: 'List of supported versions of the API' }),
  })
  .meta({ description: 'Meta information about API' })

export type API = z.infer<typeof APISchema>

export const APIsSchema = z
  .record(z.string(), APISchema)
  .meta({
    description:
      'List of API details.\nIt is a JSON object with API IDs(`<provider>[:<service>]`) as keys.\n',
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
  })

export type APIs = z.infer<typeof APIsSchema>

export const MetricsSchema = z
  .strictObject({
    datasets: z.array(z.any()).meta({ description: 'Data used for charting etc' }).exactOptional(),
    fixedPct: z
      .int()
      .meta({ description: 'Percentage of all APIs where auto fixes have been applied' })
      .exactOptional(),
    fixes: z
      .int()
      .meta({ description: 'Total number of fixes applied across all APIs' })
      .exactOptional(),
    invalid: z.int().meta({ description: 'Number of newly invalid APIs' }).exactOptional(),
    issues: z.int().meta({ description: 'Open GitHub issues on our main repo' }).exactOptional(),
    numAPIs: z.int().min(1).meta({ description: 'Number of unique APIs' }),
    numDrivers: z.int().meta({ description: 'Number of methods of API retrieval' }).exactOptional(),
    numEndpoints: z
      .int()
      .min(1)
      .meta({ description: 'Total number of endpoints inside all definitions' }),
    numProviders: z
      .int()
      .meta({ description: 'Number of API providers in directory' })
      .exactOptional(),
    numSpecs: z
      .int()
      .min(1)
      .meta({
        description: 'Number of API definitions including different versions of the same API',
      }),
    stars: z.int().meta({ description: 'GitHub stars for our main repo' }).exactOptional(),
    thisWeek: z
      .object({
        added: z.int().meta({ description: 'APIs added in the last week' }).exactOptional(),
        updated: z.int().meta({ description: 'APIs updated in the last week' }).exactOptional(),
      })
      .meta({ description: 'Summary totals for the last 7 days' })
      .exactOptional(),
    unofficial: z.int().meta({ description: 'Number of unofficial APIs' }).exactOptional(),
    unreachable: z
      .int()
      .meta({ description: 'Number of unreachable (4XX,5XX status) APIs' })
      .exactOptional(),
  })
  .meta({
    description: 'List of basic metrics',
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
  })

export type Metrics = z.infer<typeof MetricsSchema>

export const ApiParamsSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({ examples: ['2.1.0'] })
export const ProviderParamsSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({ examples: ['apis.guru'] })

export const getListJsonHandler = defineHandler({ response: APIsSchema })

export const getMetricsJsonHandler = defineHandler({ response: MetricsSchema })

export const getProvidersJsonHandler = defineHandler({
  response: z.object({ data: z.array(z.string().min(1)).min(1).exactOptional() }),
})

export const getSpecsProviderApiJsonHandler = defineHandler({
  param: z.object({
    provider: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['apis.guru'] }),
    api: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['2.1.0'] }),
  }),
  response: APISchema,
})

export const getSpecsProviderServiceApiJsonHandler = defineHandler({
  param: z.object({
    provider: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['apis.guru'] }),
    service: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['graph'] }),
    api: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['2.1.0'] }),
  }),
  response: APISchema,
})

export const getProviderJsonHandler = defineHandler({
  param: z.object({
    provider: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['apis.guru'] }),
  }),
  response: APIsSchema,
})

export const getProviderServicesJsonHandler = defineHandler({
  param: z.object({
    provider: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['apis.guru'] }),
  }),
  response: z.object({ data: z.array(z.string().min(0)).min(1).exactOptional() }),
})
