import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const PublicObjectIdSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for the public object.', examples: [null] }),
  })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })
  .meta({ ref: 'PublicObjectId' })

export type PublicObjectId = z.infer<typeof PublicObjectIdSchema>

export const BatchInputPublicObjectIdSchema = z
  .object({
    inputs: z
      .array(PublicObjectIdSchema)
      .meta({ description: 'An array of deal split inputs', examples: [null] }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'BatchInputPublicObjectId' })

export type BatchInputPublicObjectId = z.infer<typeof BatchInputPublicObjectIdSchema>

export const ValueWithTimestampSchema = z
  .object({
    sourceId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the source.',
        examples: [null],
      })
      .exactOptional(),
    sourceLabel: z
      .string()
      .meta({
        description: 'A string providing a human-readable label for the source.',
        examples: [null],
      })
      .exactOptional(),
    sourceType: z
      .string()
      .meta({
        description: 'A string indicating the type of source from which the value originated.',
        examples: [null],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'A string in date-time format indicating when the value was recorded.',
        examples: [null],
      }),
    updatedByUserId: z
      .int32()
      .meta({
        description: 'An integer representing the ID of the user who last updated the value.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'A string representing the main value being tracked.',
        examples: [null],
      }),
  })
  .meta({ description: 'Property model that includes timestamp.', examples: [null] })
  .meta({ ref: 'ValueWithTimestamp' })

export type ValueWithTimestamp = z.infer<typeof ValueWithTimestampSchema>

export const SimplePublicObjectSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this object is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this object, represented as a string.',
        examples: [null],
      }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A string identifier used for tracing write operations on this object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A map of property names to their values, where each value is a string.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .record(z.string(), z.array(ValueWithTimestampSchema).meta({ examples: [null] }))
      .meta({
        description:
          'A map of property names to arrays of historical values, each containing a value and its associated timestamp.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({
        description: 'A string representing the URL associated with this object.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'A simple public object.', examples: [null] })
  .meta({ ref: 'SimplePublicObject' })

export type SimplePublicObject = z.infer<typeof SimplePublicObjectSchema>

export const DealToDealSplitsSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the deal associated with the deal splits.',
        examples: [null],
      }),
    splits: z
      .array(SimplePublicObjectSchema)
      .meta({
        description:
          'An array of deal split objects, each representing a portion of the deal assigned to an owner.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'DealToDealSplits' })

export type DealToDealSplits = z.infer<typeof DealToDealSplitsSchema>

export const BatchResponseDealToDealSplitsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp indicating when the batch operation was completed, in date-time format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs for additional resources or documentation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp indicating when the batch operation was requested, in date-time format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(DealToDealSplitsSchema)
      .meta({
        description:
          'An array of deal-to-deal split objects representing the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp indicating when the batch operation started, in date-time format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'BatchResponseDealToDealSplits' })

export type BatchResponseDealToDealSplits = z.infer<typeof BatchResponseDealToDealSplitsSchema>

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
  .meta({ ref: 'ErrorDetail' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const StandardErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({ description: 'Context about the error condition', examples: [null] }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects that provide further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The id of the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    message: z.string().meta({ description: 'The error message', examples: [null] }),
    status: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .object({})
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })
  .meta({ ref: 'StandardError' })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponseDealToDealSplitsWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp indicating when the batch operation was completed, in date-time format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of error objects detailing the errors that occurred during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs for additional resources or documentation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The total number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp indicating when the batch operation was requested, in date-time format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(DealToDealSplitsSchema)
      .meta({
        description:
          'An array of deal-to-deal split objects representing the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp indicating when the batch operation started, in date-time format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'BatchResponseDealToDealSplitsWithErrors' })

export type BatchResponseDealToDealSplitsWithErrors = z.infer<
  typeof BatchResponseDealToDealSplitsWithErrorsSchema
>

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
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const PublicDealSplitInputSchema = z
  .object({
    ownerId: z
      .int32()
      .meta({
        description: 'The unique identifier of the owner receiving the deal split.',
        examples: [null],
      }),
    percentage: z
      .number()
      .meta({
        description:
          'The portion of the deal assigned to the owner, expressed as a percentage. The total percentage for all splits in a deal must sum up to 1.0 (100%) and can have up to 8 decimal places.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicDealSplitInput' })

export type PublicDealSplitInput = z.infer<typeof PublicDealSplitInputSchema>

export const PublicDealSplitsCreateRequestSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier for the deal.', examples: [null] }),
    splits: z
      .array(PublicDealSplitInputSchema)
      .meta({
        description:
          'An array of deal split inputs, each containing an owner ID and a percentage of the deal split.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicDealSplitsCreateRequest' })

export type PublicDealSplitsCreateRequest = z.infer<typeof PublicDealSplitsCreateRequestSchema>

export const PublicDealSplitsBatchCreateRequestSchema = z
  .object({
    inputs: z
      .array(PublicDealSplitsCreateRequestSchema)
      .meta({ description: 'An array of deal split inputs', examples: [null] }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicDealSplitsBatchCreateRequest' })

export type PublicDealSplitsBatchCreateRequest = z.infer<
  typeof PublicDealSplitsBatchCreateRequestSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'crm.objects.deal_splits.read': '', 'crm.objects.deal_splits.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.deal_splits.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.deal_splits.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
