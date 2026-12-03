import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ApiVersionSchema = Schema.StructWithRest(
  Schema.Struct({
    added: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the version was added' }),
    externalDocs: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Copy of `externalDocs` section from OpenAPI definition',
      }),
    ),
    info: Schema.Struct({}).annotate({
      description: 'Copy of `info` section from OpenAPI definition',
    }),
    link: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Link to the individual API entry for this API',
      }),
    ),
    openapiVer: Schema.String.annotate({
      description: 'The value of the `openapi` or `swagger` property of the source definition',
    }),
    swaggerUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL to OpenAPI definition in JSON format',
    }),
    swaggerYamlUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
      { description: 'URL to OpenAPI definition in YAML format' },
    ),
    updated: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the version was updated' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'added',
        'externalDocs',
        'info',
        'link',
        'openapiVer',
        'swaggerUrl',
        'swaggerYamlUrl',
        'updated',
      ].includes(key),
    ),
  ),
)

export type ApiVersion = Schema.Schema.Type<typeof ApiVersionSchema>

export const APISchema = Schema.StructWithRest(
  Schema.Struct({
    added: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the API was first added to the directory' }),
    preferred: Schema.String.annotate({ description: 'Recommended version' }),
    versions: Schema.Record(Schema.String, ApiVersionSchema).annotate({
      description: 'List of supported versions of the API',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['added', 'preferred', 'versions'].includes(key)),
    ),
  )
  .annotate({ description: 'Meta information about API' })

export type API = Schema.Schema.Type<typeof APISchema>

export const APIsSchema = Schema.Record(Schema.String, APISchema).annotate({
  description:
    'List of API details.\nIt is a JSON object with API IDs(`<provider>[:<service>]`) as keys.\n',
  jsonSchemaExamples: [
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

export type APIs = Schema.Schema.Type<typeof APIsSchema>

export const MetricsSchema = Schema.StructWithRest(
  Schema.Struct({
    datasets: Schema.optionalKey(
      Schema.Array(Schema.Unknown).annotate({ description: 'Data used for charting etc' }),
    ),
    fixedPct: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Percentage of all APIs where auto fixes have been applied',
      }),
    ),
    fixes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total number of fixes applied across all APIs',
      }),
    ),
    invalid: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of newly invalid APIs' }),
    ),
    issues: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Open GitHub issues on our main repo',
      }),
    ),
    numAPIs: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Number of unique APIs',
    }),
    numDrivers: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of methods of API retrieval',
      }),
    ),
    numEndpoints: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Total number of endpoints inside all definitions',
    }),
    numProviders: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of API providers in directory',
      }),
    ),
    numSpecs: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Number of API definitions including different versions of the same API',
    }),
    stars: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'GitHub stars for our main repo',
      }),
    ),
    thisWeek: Schema.optionalKey(
      Schema.Struct({
        added: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'APIs added in the last week',
          }),
        ),
        updated: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'APIs updated in the last week',
          }),
        ),
      }).annotate({ description: 'Summary totals for the last 7 days' }),
    ),
    unofficial: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of unofficial APIs' }),
    ),
    unreachable: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of unreachable (4XX,5XX status) APIs',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'datasets',
          'fixedPct',
          'fixes',
          'invalid',
          'issues',
          'numAPIs',
          'numDrivers',
          'numEndpoints',
          'numProviders',
          'numSpecs',
          'stars',
          'thisWeek',
          'unofficial',
          'unreachable',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'List of basic metrics',
    jsonSchemaExamples: [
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

export type Metrics = Schema.Schema.Type<typeof MetricsSchema>

export const ApiParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['2.1.0'] })
export const ProviderParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['apis.guru'] })

export const getListJsonHandler = defineHandler({ response: Schema.toStandardSchemaV1(APIsSchema) })

export const getMetricsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MetricsSchema),
})

export const getProvidersJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        ).check(Schema.isMinLength(1)),
      ),
    }),
  ),
})

export const getSpecsProviderApiJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['apis.guru'] }),
      api: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['2.1.0'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APISchema),
})

export const getSpecsProviderServiceApiJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['apis.guru'] }),
      service: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['graph'] }),
      api: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['2.1.0'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APISchema),
})

export const getProviderJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['apis.guru'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIsSchema),
})

export const getProviderServicesJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['apis.guru'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
          ),
        ).check(Schema.isMinLength(1)),
      ),
    }),
  ),
})
