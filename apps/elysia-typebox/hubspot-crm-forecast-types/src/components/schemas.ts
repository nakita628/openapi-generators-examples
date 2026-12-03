import { t } from 'elysia'

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const ForecastTypeDealSplitPropertiesSchema = t.Object(
  {
    dealCustomAmountProperty: t.String({
      example: null,
      description: 'A string representing a custom amount property for a deal.',
    }),
    dealCustomAmountPropertyInHomeCurrency: t.String({
      example: null,
      description:
        'A string representing a custom amount property for a deal, expressed in the home currency.',
    }),
    dealCustomDateProperty: t.String({
      example: null,
      description: 'A string representing a custom date property for a deal.',
    }),
    dealSplitCustomAmountProperty: t.String({
      example: null,
      description: 'A string representing a custom amount property for a deal split.',
    }),
    dealSplitCustomAmountPropertyInHomeCurrency: t.String({
      example: null,
      description:
        'A string representing a custom amount property for a deal split, expressed in the home currency.',
    }),
    dealSplitWeightedCustomAmountProperty: t.String({
      example: null,
      description: 'A string representing a weighted custom amount property for a deal split.',
    }),
    dealSplitWeightedCustomAmountPropertyInHomeCurrency: t.String({
      example: null,
      description:
        'A string representing a weighted custom amount property for a deal split, expressed in the home currency.',
    }),
  },
  { example: null },
)

export const ForecastTypeSettingPublicResponseSchema = t.Object(
  {
    amountInHomeCurrencyProperty: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the property for the amount in the home currency.',
      }),
    ),
    amountOrDatePropertyRestrictedForUser: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the amount or date property is restricted for the user.',
    }),
    amountProperty: t.String({
      example: null,
      description:
        'The property used to represent the amount in the forecast, specified as a string.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the forecast type was created, in ISO 8601 format.',
    }),
    createdAtTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the timestamp of creation, in milliseconds since the Unix epoch.',
    }),
    createdBy: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the ID of the user who created the forecast type.',
    }),
    dateProperty: t.String({
      example: null,
      description:
        'The property used to represent the date in the forecast, specified as a string.',
    }),
    dealSplitProperties: t.Optional(ForecastTypeDealSplitPropertiesSchema),
    defaultType: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this forecast type is the default.',
    }),
    forecastName: t.String({
      example: null,
      description: 'The name of the forecast type, represented as a string.',
    }),
    forecastTypeId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer identifier for the forecast type.',
    }),
    id: t.String({
      example: null,
      description: 'A string identifier for the forecast type setting.',
    }),
    objectTypeId: t.String({
      example: null,
      description: 'A string identifier for the object type associated with the forecast.',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the forecast type was last updated, in ISO 8601 format.',
    }),
    updatedBy: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the ID of the user who last updated the forecast type.',
    }),
    updatedTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the timestamp of the last update, in milliseconds since the Unix epoch.',
    }),
    weightedAmountInHomeCurrencyProperty: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the property for the weighted amount in the home currency.',
      }),
    ),
    weightedAmountProperty: t.Optional(
      t.String({
        example: null,
        description: 'The property representing the weighted amount, specified as a string.',
      }),
    ),
  },
  { example: null },
)
