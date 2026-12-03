import { t } from 'elysia'

export const ApiVersionSchema = t.Object(
  {
    added: t.Date({ description: 'Timestamp when the version was added' }),
    externalDocs: t.Optional(
      t.Object(
        {},
        { minProperties: 1, description: 'Copy of `externalDocs` section from OpenAPI definition' },
      ),
    ),
    info: t.Object(
      {},
      { minProperties: 1, description: 'Copy of `info` section from OpenAPI definition' },
    ),
    link: t.Optional(
      t.String({ format: 'url', description: 'Link to the individual API entry for this API' }),
    ),
    openapiVer: t.String({
      description: 'The value of the `openapi` or `swagger` property of the source definition',
    }),
    swaggerUrl: t.String({
      format: 'url',
      description: 'URL to OpenAPI definition in JSON format',
    }),
    swaggerYamlUrl: t.String({
      format: 'url',
      description: 'URL to OpenAPI definition in YAML format',
    }),
    updated: t.Date({ description: 'Timestamp when the version was updated' }),
  },
  { additionalProperties: false },
)

export const APISchema = t.Object(
  {
    added: t.Date({ description: 'Timestamp when the API was first added to the directory' }),
    preferred: t.String({ description: 'Recommended version' }),
    versions: t.Record(t.String(), ApiVersionSchema, {
      minProperties: 1,
      description: 'List of supported versions of the API',
    }),
  },
  { additionalProperties: false, description: 'Meta information about API' },
)

export const APIsSchema = t.Record(t.String(), APISchema, {
  minProperties: 1,
  example: {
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
  description:
    'List of API details.\nIt is a JSON object with API IDs(`<provider>[:<service>]`) as keys.\n',
})

export const MetricsSchema = t.Object(
  {
    datasets: t.Optional(t.Array(t.Unknown(), { description: 'Data used for charting etc' })),
    fixedPct: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Percentage of all APIs where auto fixes have been applied',
      }),
    ),
    fixes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of fixes applied across all APIs',
      }),
    ),
    invalid: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of newly invalid APIs' }),
    ),
    issues: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Open GitHub issues on our main repo' }),
    ),
    numAPIs: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Number of unique APIs',
    }),
    numDrivers: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of methods of API retrieval' }),
    ),
    numEndpoints: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Total number of endpoints inside all definitions',
    }),
    numProviders: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of API providers in directory' }),
    ),
    numSpecs: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Number of API definitions including different versions of the same API',
    }),
    stars: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'GitHub stars for our main repo' }),
    ),
    thisWeek: t.Optional(
      t.Object(
        {
          added: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'APIs added in the last week' }),
          ),
          updated: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'APIs updated in the last week' }),
          ),
        },
        { description: 'Summary totals for the last 7 days' },
      ),
    ),
    unofficial: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of unofficial APIs' }),
    ),
    unreachable: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of unreachable (4XX,5XX status) APIs',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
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
    description: 'List of basic metrics',
  },
)
