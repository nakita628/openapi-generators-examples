import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ApiVersionSchema = Type.Object(
  {
    added: Type.String({
      format: 'date-time',
      description: 'Timestamp when the version was added',
    }),
    externalDocs: Type.Optional(
      Type.Object(
        {},
        { minProperties: 1, description: 'Copy of `externalDocs` section from OpenAPI definition' },
      ),
    ),
    info: Type.Object(
      {},
      { minProperties: 1, description: 'Copy of `info` section from OpenAPI definition' },
    ),
    link: Type.Optional(
      Type.String({ description: 'Link to the individual API entry for this API' }),
    ),
    openapiVer: Type.String({
      description: 'The value of the `openapi` or `swagger` property of the source definition',
    }),
    swaggerUrl: Type.String({ description: 'URL to OpenAPI definition in JSON format' }),
    swaggerYamlUrl: Type.String({ description: 'URL to OpenAPI definition in YAML format' }),
    updated: Type.String({
      format: 'date-time',
      description: 'Timestamp when the version was updated',
    }),
  },
  { ref: 'ApiVersion', additionalProperties: false },
)

export type ApiVersion = Static<typeof ApiVersionSchema>

export const APISchema = Type.Object(
  {
    added: Type.String({
      format: 'date-time',
      description: 'Timestamp when the API was first added to the directory',
    }),
    preferred: Type.String({ description: 'Recommended version' }),
    versions: Type.Record(Type.String(), ApiVersionSchema, {
      minProperties: 1,
      description: 'List of supported versions of the API',
    }),
  },
  { ref: 'API', additionalProperties: false, description: 'Meta information about API' },
)

export type API = Static<typeof APISchema>

export const APIsSchema = Type.Record(Type.String(), APISchema, {
  ref: 'APIs',
  minProperties: 1,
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

export type APIs = Static<typeof APIsSchema>

export const MetricsSchema = Type.Object(
  {
    datasets: Type.Optional(Type.Array(Type.Any(), { description: 'Data used for charting etc' })),
    fixedPct: Type.Optional(
      Type.Integer({ description: 'Percentage of all APIs where auto fixes have been applied' }),
    ),
    fixes: Type.Optional(
      Type.Integer({ description: 'Total number of fixes applied across all APIs' }),
    ),
    invalid: Type.Optional(Type.Integer({ description: 'Number of newly invalid APIs' })),
    issues: Type.Optional(Type.Integer({ description: 'Open GitHub issues on our main repo' })),
    numAPIs: Type.Integer({ minimum: 1, description: 'Number of unique APIs' }),
    numDrivers: Type.Optional(Type.Integer({ description: 'Number of methods of API retrieval' })),
    numEndpoints: Type.Integer({
      minimum: 1,
      description: 'Total number of endpoints inside all definitions',
    }),
    numProviders: Type.Optional(
      Type.Integer({ description: 'Number of API providers in directory' }),
    ),
    numSpecs: Type.Integer({
      minimum: 1,
      description: 'Number of API definitions including different versions of the same API',
    }),
    stars: Type.Optional(Type.Integer({ description: 'GitHub stars for our main repo' })),
    thisWeek: Type.Optional(
      Type.Object(
        {
          added: Type.Optional(Type.Integer({ description: 'APIs added in the last week' })),
          updated: Type.Optional(Type.Integer({ description: 'APIs updated in the last week' })),
        },
        { description: 'Summary totals for the last 7 days' },
      ),
    ),
    unofficial: Type.Optional(Type.Integer({ description: 'Number of unofficial APIs' })),
    unreachable: Type.Optional(
      Type.Integer({ description: 'Number of unreachable (4XX,5XX status) APIs' }),
    ),
  },
  {
    ref: 'Metrics',
    additionalProperties: false,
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
  },
)

export type Metrics = Static<typeof MetricsSchema>

export const ApiParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 1, maxLength: 255, examples: ['2.1.0'] })),
)
export const ProviderParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 1, maxLength: 255, examples: ['apis.guru'] })),
)
