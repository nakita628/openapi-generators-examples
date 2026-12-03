import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('The status code associated with the error detail'),
          v.metadata({ examples: [null] }),
        ),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description('Context about the error condition'),
          v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
        ),
      ),
      in: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the field or parameter in which the error was found.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('The error category'),
        v.metadata({ examples: [null] }),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description('Context about the error condition'),
          v.metadata({
            examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
          }),
        ),
      ),
      correlationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        ),
        v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorDetailSchema),
          v.description('further information about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: ['An error occurred'] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    ),
    v.metadata({
      examples: [
        {
          message: 'Invalid input (details will vary based on the error)',
          correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
          category: 'VALIDATION_ERROR',
          links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ForecastTypeDealSplitPropertiesSchema = v.pipe(
  v.pipe(
    v.object({
      dealCustomAmountProperty: v.pipe(
        v.string(),
        v.description('A string representing a custom amount property for a deal.'),
        v.metadata({ examples: [null] }),
      ),
      dealCustomAmountPropertyInHomeCurrency: v.pipe(
        v.string(),
        v.description(
          'A string representing a custom amount property for a deal, expressed in the home currency.',
        ),
        v.metadata({ examples: [null] }),
      ),
      dealCustomDateProperty: v.pipe(
        v.string(),
        v.description('A string representing a custom date property for a deal.'),
        v.metadata({ examples: [null] }),
      ),
      dealSplitCustomAmountProperty: v.pipe(
        v.string(),
        v.description('A string representing a custom amount property for a deal split.'),
        v.metadata({ examples: [null] }),
      ),
      dealSplitCustomAmountPropertyInHomeCurrency: v.pipe(
        v.string(),
        v.description(
          'A string representing a custom amount property for a deal split, expressed in the home currency.',
        ),
        v.metadata({ examples: [null] }),
      ),
      dealSplitWeightedCustomAmountProperty: v.pipe(
        v.string(),
        v.description('A string representing a weighted custom amount property for a deal split.'),
        v.metadata({ examples: [null] }),
      ),
      dealSplitWeightedCustomAmountPropertyInHomeCurrency: v.pipe(
        v.string(),
        v.description(
          'A string representing a weighted custom amount property for a deal split, expressed in the home currency.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ForecastTypeDealSplitProperties' }),
)

export type ForecastTypeDealSplitProperties = v.InferOutput<
  typeof ForecastTypeDealSplitPropertiesSchema
>

export const ForecastTypeSettingPublicResponseSchema = v.pipe(
  v.pipe(
    v.object({
      amountInHomeCurrencyProperty: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the property for the amount in the home currency.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      amountOrDatePropertyRestrictedForUser: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the amount or date property is restricted for the user.',
        ),
        v.metadata({ examples: [null] }),
      ),
      amountProperty: v.pipe(
        v.string(),
        v.description(
          'The property used to represent the amount in the forecast, specified as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the forecast type was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      createdAtTimestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the timestamp of creation, in milliseconds since the Unix epoch.',
        ),
        v.metadata({ examples: [null] }),
      ),
      createdBy: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the ID of the user who created the forecast type.'),
        v.metadata({ examples: [null] }),
      ),
      dateProperty: v.pipe(
        v.string(),
        v.description(
          'The property used to represent the date in the forecast, specified as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      dealSplitProperties: v.optional(ForecastTypeDealSplitPropertiesSchema),
      defaultType: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether this forecast type is the default.'),
        v.metadata({ examples: [null] }),
      ),
      forecastName: v.pipe(
        v.string(),
        v.description('The name of the forecast type, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      forecastTypeId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('An integer identifier for the forecast type.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('A string identifier for the forecast type setting.'),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.pipe(
        v.string(),
        v.description('A string identifier for the object type associated with the forecast.'),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the forecast type was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedBy: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the ID of the user who last updated the forecast type.',
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedTimestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the timestamp of the last update, in milliseconds since the Unix epoch.',
        ),
        v.metadata({ examples: [null] }),
      ),
      weightedAmountInHomeCurrencyProperty: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the property for the weighted amount in the home currency.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      weightedAmountProperty: v.optional(
        v.pipe(
          v.string(),
          v.description('The property representing the weighted amount, specified as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ForecastTypeSettingPublicResponse' }),
)

export type ForecastTypeSettingPublicResponse = v.InferOutput<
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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
