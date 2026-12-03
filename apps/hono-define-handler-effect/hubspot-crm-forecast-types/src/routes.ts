import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ForecastTypeDealSplitPropertiesSchema = Schema.Struct({
  dealCustomAmountProperty: Schema.String.annotate({
    description: 'A string representing a custom amount property for a deal.',
    jsonSchemaExamples: [null],
  }),
  dealCustomAmountPropertyInHomeCurrency: Schema.String.annotate({
    description:
      'A string representing a custom amount property for a deal, expressed in the home currency.',
    jsonSchemaExamples: [null],
  }),
  dealCustomDateProperty: Schema.String.annotate({
    description: 'A string representing a custom date property for a deal.',
    jsonSchemaExamples: [null],
  }),
  dealSplitCustomAmountProperty: Schema.String.annotate({
    description: 'A string representing a custom amount property for a deal split.',
    jsonSchemaExamples: [null],
  }),
  dealSplitCustomAmountPropertyInHomeCurrency: Schema.String.annotate({
    description:
      'A string representing a custom amount property for a deal split, expressed in the home currency.',
    jsonSchemaExamples: [null],
  }),
  dealSplitWeightedCustomAmountProperty: Schema.String.annotate({
    description: 'A string representing a weighted custom amount property for a deal split.',
    jsonSchemaExamples: [null],
  }),
  dealSplitWeightedCustomAmountPropertyInHomeCurrency: Schema.String.annotate({
    description:
      'A string representing a weighted custom amount property for a deal split, expressed in the home currency.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ForecastTypeDealSplitProperties = Schema.Schema.Type<
  typeof ForecastTypeDealSplitPropertiesSchema
>

export const ForecastTypeSettingPublicResponseSchema = Schema.Struct({
  amountInHomeCurrencyProperty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the property for the amount in the home currency.',
      jsonSchemaExamples: [null],
    }),
  ),
  amountOrDatePropertyRestrictedForUser: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the amount or date property is restricted for the user.',
    jsonSchemaExamples: [null],
  }),
  amountProperty: Schema.String.annotate({
    description:
      'The property used to represent the amount in the forecast, specified as a string.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the forecast type was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  createdAtTimestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer representing the timestamp of creation, in milliseconds since the Unix epoch.',
      jsonSchemaExamples: [null],
    }),
  createdBy: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the ID of the user who created the forecast type.',
    jsonSchemaExamples: [null],
  }),
  dateProperty: Schema.String.annotate({
    description: 'The property used to represent the date in the forecast, specified as a string.',
    jsonSchemaExamples: [null],
  }),
  dealSplitProperties: Schema.optionalKey(ForecastTypeDealSplitPropertiesSchema),
  defaultType: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this forecast type is the default.',
    jsonSchemaExamples: [null],
  }),
  forecastName: Schema.String.annotate({
    description: 'The name of the forecast type, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  forecastTypeId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'An integer identifier for the forecast type.',
      jsonSchemaExamples: [null],
    }),
  id: Schema.String.annotate({
    description: 'A string identifier for the forecast type setting.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description: 'A string identifier for the object type associated with the forecast.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the forecast type was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  updatedBy: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the ID of the user who last updated the forecast type.',
    jsonSchemaExamples: [null],
  }),
  updatedTimestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer representing the timestamp of the last update, in milliseconds since the Unix epoch.',
      jsonSchemaExamples: [null],
    }),
  weightedAmountInHomeCurrencyProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the property for the weighted amount in the home currency.',
      jsonSchemaExamples: [null],
    }),
  ),
  weightedAmountProperty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The property representing the weighted amount, specified as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ForecastTypeSettingPublicResponse = Schema.Schema.Type<
  typeof ForecastTypeSettingPublicResponseSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'crm.objects.forecasts.read': '', 'crm.schemas.forecasts.read': '' },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.forecasts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.forecasts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getForecastSettings202609ForecastTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ForecastTypeSettingPublicResponseSchema),
})

export const getForecastSettings202609ForecastTypesForecastTypeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      forecastTypeId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ForecastTypeSettingPublicResponseSchema),
})
