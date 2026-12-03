import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const ForecastTypeDealSplitPropertiesSchema = z
  .object({
    dealCustomAmountProperty: z
      .string()
      .meta({
        description: 'A string representing a custom amount property for a deal.',
        examples: [null],
      }),
    dealCustomAmountPropertyInHomeCurrency: z
      .string()
      .meta({
        description:
          'A string representing a custom amount property for a deal, expressed in the home currency.',
        examples: [null],
      }),
    dealCustomDateProperty: z
      .string()
      .meta({
        description: 'A string representing a custom date property for a deal.',
        examples: [null],
      }),
    dealSplitCustomAmountProperty: z
      .string()
      .meta({
        description: 'A string representing a custom amount property for a deal split.',
        examples: [null],
      }),
    dealSplitCustomAmountPropertyInHomeCurrency: z
      .string()
      .meta({
        description:
          'A string representing a custom amount property for a deal split, expressed in the home currency.',
        examples: [null],
      }),
    dealSplitWeightedCustomAmountProperty: z
      .string()
      .meta({
        description: 'A string representing a weighted custom amount property for a deal split.',
        examples: [null],
      }),
    dealSplitWeightedCustomAmountPropertyInHomeCurrency: z
      .string()
      .meta({
        description:
          'A string representing a weighted custom amount property for a deal split, expressed in the home currency.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ForecastTypeDealSplitProperties = z.infer<typeof ForecastTypeDealSplitPropertiesSchema>

export const ForecastTypeSettingPublicResponseSchema = z
  .object({
    amountInHomeCurrencyProperty: z
      .string()
      .meta({
        description: 'A string representing the property for the amount in the home currency.',
        examples: [null],
      })
      .exactOptional(),
    amountOrDatePropertyRestrictedForUser: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the amount or date property is restricted for the user.',
        examples: [null],
      }),
    amountProperty: z
      .string()
      .meta({
        description:
          'The property used to represent the amount in the forecast, specified as a string.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the forecast type was created, in ISO 8601 format.',
        examples: [null],
      }),
    createdAtTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the timestamp of creation, in milliseconds since the Unix epoch.',
        examples: [null],
      }),
    createdBy: z
      .int32()
      .meta({
        description: 'An integer representing the ID of the user who created the forecast type.',
        examples: [null],
      }),
    dateProperty: z
      .string()
      .meta({
        description:
          'The property used to represent the date in the forecast, specified as a string.',
        examples: [null],
      }),
    dealSplitProperties: ForecastTypeDealSplitPropertiesSchema.exactOptional(),
    defaultType: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this forecast type is the default.',
        examples: [null],
      }),
    forecastName: z
      .string()
      .meta({
        description: 'The name of the forecast type, represented as a string.',
        examples: [null],
      }),
    forecastTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'An integer identifier for the forecast type.', examples: [null] }),
    id: z
      .string()
      .meta({
        description: 'A string identifier for the forecast type setting.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description: 'A string identifier for the object type associated with the forecast.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the forecast type was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    updatedBy: z
      .int32()
      .meta({
        description:
          'An integer representing the ID of the user who last updated the forecast type.',
        examples: [null],
      }),
    updatedTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the timestamp of the last update, in milliseconds since the Unix epoch.',
        examples: [null],
      }),
    weightedAmountInHomeCurrencyProperty: z
      .string()
      .meta({
        description:
          'A string representing the property for the weighted amount in the home currency.',
        examples: [null],
      })
      .exactOptional(),
    weightedAmountProperty: z
      .string()
      .meta({
        description: 'The property representing the weighted amount, specified as a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ForecastTypeSettingPublicResponse = z.infer<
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
  response: ForecastTypeSettingPublicResponseSchema,
})

export const getForecastSettings202609ForecastTypesForecastTypeIdHandler = defineHandler({
  param: z.object({
    forecastTypeId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: ForecastTypeSettingPublicResponseSchema,
})
