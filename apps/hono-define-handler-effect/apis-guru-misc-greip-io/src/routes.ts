import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getBulkLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({
        jsonSchemaExamples: ['2517bc4fc3f790e8f09bc808bb63b899'],
        jsonSchemaExternalDocs: {
          description: 'Greip API - Authentication',
          url: 'https://docs.greip.io/get-started/authentication',
        },
      }),
      ips: Schema.String.annotate({
        jsonSchemaExamples: ['1.1.1.1,2.2.2.2'],
        jsonSchemaExternalDocs: {
          description: 'Greip API - Bulk Lookup',
          url: 'https://docs.greip.io/methods/bulk-lookup',
        },
      }),
      params: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['currency'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Custom Modules Response',
            url: 'https://docs.greip.io/options/custom-modules-response',
          },
        }),
      ),
      lang: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['AR'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Localization',
            url: 'https://docs.greip.io/options/localization',
          },
        }),
      ),
      format: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['XML'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        }),
      ),
    }),
  ),
})

export const getCountryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({
        jsonSchemaExamples: ['2517bc4fc3f790e8f09bc808bb63b899'],
        jsonSchemaExternalDocs: {
          description: 'Greip API - Authentication',
          url: 'https://docs.greip.io/get-started/authentication',
        },
      }),
      CountryCode: Schema.String.annotate({ jsonSchemaExamples: ['PS'] }),
      params: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['language'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Country - Possible Param',
            url: 'https://docs.greip.io/methods/country-data-api#possible-param',
          },
        }),
      ),
      lang: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['AR'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Localization',
            url: 'https://docs.greip.io/options/localization',
          },
        }),
      ),
      format: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['XML'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        }),
      ),
    }),
  ),
})

export const getGeoIPHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({
        jsonSchemaExamples: ['2517bc4fc3f790e8f09bc808bb63b899'],
        jsonSchemaExternalDocs: {
          description: 'Greip API - Authentication',
          url: 'https://docs.greip.io/get-started/authentication',
        },
      }),
      params: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['currency'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Custom Modules Response',
            url: 'https://docs.greip.io/options/custom-modules-response',
          },
        }),
      ),
      lang: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['AR'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Localization',
            url: 'https://docs.greip.io/options/localization',
          },
        }),
      ),
      format: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['XML'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        }),
      ),
    }),
  ),
})

export const getIPLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({
        jsonSchemaExamples: ['2517bc4fc3f790e8f09bc808bb63b899'],
        jsonSchemaExternalDocs: {
          description: 'Greip API - Authentication',
          url: 'https://docs.greip.io/get-started/authentication',
        },
      }),
      ip: Schema.String.annotate({
        jsonSchemaExamples: ['1.1.1.1'],
        jsonSchemaExternalDocs: {
          description: 'Greip API - Lookup IP Address',
          url: 'https://docs.greip.io/methods/lookup-ip-address',
        },
      }),
      params: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['currency'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Custom Modules Response',
            url: 'https://docs.greip.io/options/custom-modules-response',
          },
        }),
      ),
      lang: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['AR'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Localization',
            url: 'https://docs.greip.io/options/localization',
          },
        }),
      ),
      format: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['XML'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        }),
      ),
    }),
  ),
})

export const getBadWordsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({
        jsonSchemaExamples: ['2517bc4fc3f790e8f09bc808bb63b899'],
        jsonSchemaExternalDocs: {
          description: 'Greip API - Authentication',
          url: 'https://docs.greip.io/get-started/authentication',
        },
      }),
      text: Schema.String.annotate({
        jsonSchemaExamples: ['This is a sample text without profanity!'],
      }),
      listBadWords: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['no'] })),
      scoreOnly: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['no'] })),
      format: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['JSON'],
          jsonSchemaExternalDocs: {
            description: 'Greip API - Response Format',
            url: 'https://docs.greip.io/options/response-format',
          },
        }),
      ),
    }),
  ),
})
