import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActionOverrideRequestSchema = z
  .object({
    associatedObjectTypeIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of the associated object types involved in the action.',
        examples: [null],
      })
      .exactOptional(),
    listIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of integers (int64 format) representing the IDs of the lists involved in the action.',
        examples: [null],
      })
      .exactOptional(),
    objectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of integers (int64 format) representing the IDs of the objects involved in the action.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the properties to be overridden or specified for the action.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ActionOverrideRequest = z.infer<typeof ActionOverrideRequestSchema>

export const AppLifecycleEventSubscriptionUpsertRequestSchema = z
  .object({
    eventTypeId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier for the event type that the subscription is related to.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the properties associated with the event type that should be included in the subscription.',
        examples: [null],
      }),
    subscriptionType: z
      .literal('APP_LIFECYCLE_EVENT')
      .default('APP_LIFECYCLE_EVENT')
      .meta({
        description:
          "A string indicating the type of subscription, which is 'APP_LIFECYCLE_EVENT' by default.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type AppLifecycleEventSubscriptionUpsertRequest = z.infer<
  typeof AppLifecycleEventSubscriptionUpsertRequestSchema
>

export const AssociationSubscriptionUpsertRequestSchema = z
  .object({
    actions: z
      .array(
        z
          .enum([
            'CREATE',
            'UPDATE',
            'DELETE',
            'MERGE',
            'RESTORE',
            'MERGE_REVERT',
            'ASSOCIATION_ADDED',
            'ASSOCIATION_REMOVED',
            'SNAPSHOT',
            'APP_INSTALL',
            'APP_UNINSTALL',
            'ADDED_TO_LIST',
            'REMOVED_FROM_LIST',
            'GDPR_DELETE',
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description: 'The actions to track: `ASSOCIATION_ADDED` or `ASSOCIATION_REMOVED`.',
        examples: [null],
      }),
    associatedObjectTypeIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the type identifiers of the associated objects in the subscription.',
        examples: [null],
      }),
    objectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the type identifier of the object involved in the subscription.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the unique identifier of the HubSpot portal.',
        examples: [null],
      }),
    subscriptionType: z
      .literal('ASSOCIATION')
      .default('ASSOCIATION')
      .meta({
        description:
          "A string indicating the type of subscription, which is 'ASSOCIATION' for this component.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type AssociationSubscriptionUpsertRequest = z.infer<
  typeof AssociationSubscriptionUpsertRequestSchema
>

export const BatchInputStringSchema = z
  .object({
    inputs: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputString = z.infer<typeof BatchInputStringSchema>

export const JournalFetchResponseSchema = z
  .object({
    currentOffset: z
      .uuid()
      .meta({
        description: 'A UUID string indicating the current offset for pagination purposes.',
        examples: [null],
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the URL will expire, in ISO 8601 format.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({
        description:
          "A temporary, pre-signed URL for downloading this entry's JSON file. Request it without an `Authorization` header.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type JournalFetchResponse = z.infer<typeof JournalFetchResponseSchema>

export const BatchResponseJournalFetchResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional resources or information related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(JournalFetchResponseSchema)
      .meta({
        description:
          'An array of results from the batch operation, each represented by a JournalFetchResponse object.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseJournalFetchResponse = z.infer<
  typeof BatchResponseJournalFetchResponseSchema
>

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

export const StandardErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'A string indicating the category of the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects that provide further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string that uniquely identifies this error instance.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to associated URIs that provide documentation or remediation steps related to the error.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable message describing the error.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'A string representing the status of the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'An object providing more specific details about the error category.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponseJournalFetchResponseWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of standard errors, detailing any issues encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(JournalFetchResponseSchema)
      .meta({
        description:
          'An array of journal fetch responses, each representing a successful fetch attempt.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseJournalFetchResponseWithErrors = z.infer<
  typeof BatchResponseJournalFetchResponseWithErrorsSchema
>

export const SubscriptionResponseSchema = z
  .object({
    actionOverrides: z
      .record(z.string(), ActionOverrideRequestSchema)
      .meta({
        description:
          'An object containing overrides for actions, where each key is an action and the value is an ActionOverrideRequest object.',
        examples: [null],
      })
      .exactOptional(),
    actions: z
      .array(
        z
          .enum([
            'CREATE',
            'UPDATE',
            'DELETE',
            'MERGE',
            'RESTORE',
            'MERGE_REVERT',
            'ASSOCIATION_ADDED',
            'ASSOCIATION_REMOVED',
            'SNAPSHOT',
            'APP_INSTALL',
            'APP_UNINSTALL',
            'ADDED_TO_LIST',
            'REMOVED_FROM_LIST',
            'GDPR_DELETE',
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          "An array of actions associated with the subscription. Valid actions include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE', 'ASSOCIATION_ADDED', 'ASSOCIATION_REMOVED', 'SNAPSHOT', 'APP_INSTALL', 'APP_UNINSTALL', 'ADDED_TO_LIST', 'REMOVED_FROM_LIST', and 'GDPR_DELETE'.",
        examples: [null],
      }),
    appId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the app associated with the subscription, represented as an integer.',
        examples: [null],
      }),
    associatedObjectTypeIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings representing the IDs of associated object types.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the subscription was created, in ISO 8601 format.',
        examples: [null],
      }),
    createdBy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier of the user who created the subscription, represented as an integer.',
        examples: [null],
      })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the subscription was deleted, in ISO 8601 format, if applicable.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The unique identifier for the subscription, represented as an integer.',
        examples: [null],
      }),
    listIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of integers representing the IDs of lists associated with the subscription.',
        examples: [null],
      })
      .exactOptional(),
    objectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of integers representing the IDs of objects associated with the subscription.',
        examples: [null],
      })
      .exactOptional(),
    objectTypeId: z
      .string()
      .meta({
        description:
          'The identifier for the type of object associated with the subscription, represented as a string.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the portal associated with the subscription, represented as an integer.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the properties associated with the subscription.',
        examples: [null],
      })
      .exactOptional(),
    subscriptionType: z
      .enum([
        'APP_LIFECYCLE_EVENT',
        'ASSOCIATION',
        'EVENT',
        'GDPR_PRIVACY_DELETION',
        'LIST_MEMBERSHIP',
        'OBJECT',
      ])
      .meta({
        description:
          "The type of subscription, indicating the nature of events it pertains to. Valid values include 'OBJECT', 'ASSOCIATION', 'EVENT', 'APP_LIFECYCLE_EVENT', 'LIST_MEMBERSHIP', and 'GDPR_PRIVACY_DELETION'.",
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the subscription was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SubscriptionResponse = z.infer<typeof SubscriptionResponseSchema>

export const CollectionResponseSubscriptionResponseNoPagingSchema = z
  .object({
    results: z
      .array(SubscriptionResponseSchema)
      .meta({
        description:
          'An array of subscription responses, where each item contains details about a specific subscription. Each item follows the SubscriptionResponse schema.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseSubscriptionResponseNoPaging = z.infer<
  typeof CollectionResponseSubscriptionResponseNoPagingSchema
>

export const ConditionSchema = z
  .object({
    filterType: z
      .literal('CRM_OBJECT_PROPERTY')
      .meta({
        description:
          "A string indicating the type of filter applied. Valid value is 'CRM_OBJECT_PROPERTY'.",
        examples: [null],
      }),
    operator: z
      .enum([
        'CONTAINS',
        'ENDS_WITH',
        'EQ',
        'GT',
        'GTE',
        'IN',
        'IS_EMPTY',
        'IS_NOT_EMPTY',
        'LT',
        'LTE',
        'N_EQ',
        'NOT_IN',
        'STARTS_WITH',
      ])
      .meta({
        description:
          "A string specifying the operation used for comparison. Valid values include 'EQ', 'N_EQ', 'LT', 'GT', 'LTE', 'GTE', 'CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'IS_EMPTY', and 'IS_NOT_EMPTY'.",
        examples: [null],
      }),
    property: z
      .string()
      .meta({
        description: 'A string representing the property name that the condition is evaluating.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'A string representing the value to compare against the specified property using the defined operator.',
        examples: [null],
      })
      .exactOptional(),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An array of strings containing multiple values for comparison when using operators like 'IN' or 'NOT_IN'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type Condition = z.infer<typeof ConditionSchema>

export const CrmObjectSnapshotRequestSchema = z
  .object({
    objectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the unique identifier of the CRM object.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description: 'A string representing the type identifier of the CRM object.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the unique identifier of the HubSpot portal.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the properties of the CRM object to include in the snapshot.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CrmObjectSnapshotRequest = z.infer<typeof CrmObjectSnapshotRequestSchema>

export const CrmObjectSnapshotBatchRequestSchema = z
  .object({
    snapshotRequests: z
      .array(CrmObjectSnapshotRequestSchema)
      .meta({
        description:
          'An array of CrmObjectSnapshotRequest objects, each representing a request to create a snapshot for a specific CRM object. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CrmObjectSnapshotBatchRequest = z.infer<typeof CrmObjectSnapshotBatchRequestSchema>

export const CrmObjectSnapshotResponseSchema = z
  .object({
    objectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the unique identifier of the CRM object for which the snapshot was taken. It is in int64 format.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the type identifier of the CRM object involved in the snapshot.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the unique identifier of the HubSpot portal associated with the CRM object snapshot. It is in int64 format.',
        examples: [null],
      }),
    snapshotStatusId: z
      .uuid()
      .meta({
        description:
          'The ID for tracking this snapshot. Pass it to the status endpoint to check progress.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CrmObjectSnapshotResponse = z.infer<typeof CrmObjectSnapshotResponseSchema>

export const CrmObjectSnapshotBatchResponseSchema = z
  .object({
    snapshotResponses: z
      .array(CrmObjectSnapshotResponseSchema)
      .meta({
        description:
          'An array of responses for each CRM object snapshot request. Each item in the array is a CrmObjectSnapshotResponse object, detailing the outcome of a single snapshot request.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CrmObjectSnapshotBatchResponse = z.infer<typeof CrmObjectSnapshotBatchResponseSchema>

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

export const FilterSchema = z
  .object({
    conditions: z
      .array(ConditionSchema)
      .meta({
        description:
          'The conditions that define the filter. An event matches the filter only if it matches every condition.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
    examples: [null],
  })

export type Filter = z.infer<typeof FilterSchema>

export const FilterCreateRequestSchema = z
  .object({
    filter: FilterSchema,
    subscriptionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the unique identifier of the subscription to which the filter will be applied. It is required and uses the int64 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FilterCreateRequest = z.infer<typeof FilterCreateRequestSchema>

export const FilterCreateResponseSchema = z
  .object({
    filterId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the created filter. It is an integer in int64 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FilterCreateResponse = z.infer<typeof FilterCreateResponseSchema>

export const FilterResponseSchema = z
  .object({
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'A Unix timestamp in milliseconds indicating when the filter was created.',
        examples: [null],
      }),
    filter: FilterSchema,
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The unique identifier for the filter, represented as a 64-bit integer.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FilterResponse = z.infer<typeof FilterResponseSchema>

export const GdprPrivacyDeletionSubscriptionUpsertRequestSchema = z
  .object({
    actions: z
      .array(
        z
          .enum([
            'CREATE',
            'UPDATE',
            'DELETE',
            'MERGE',
            'RESTORE',
            'MERGE_REVERT',
            'ASSOCIATION_ADDED',
            'ASSOCIATION_REMOVED',
            'SNAPSHOT',
            'APP_INSTALL',
            'APP_UNINSTALL',
            'ADDED_TO_LIST',
            'REMOVED_FROM_LIST',
            'GDPR_DELETE',
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description: 'The actions to track. The only valid action is `GDPR_DELETE`.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier for the object type associated with the subscription.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the HubSpot portal, represented as a 64-bit integer.',
        examples: [null],
      }),
    subscriptionType: z
      .literal('GDPR_PRIVACY_DELETION')
      .default('GDPR_PRIVACY_DELETION')
      .meta({
        description: "The type of subscription, which is fixed as 'GDPR_PRIVACY_DELETION'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type GdprPrivacyDeletionSubscriptionUpsertRequest = z.infer<
  typeof GdprPrivacyDeletionSubscriptionUpsertRequestSchema
>

export const ListMembershipSubscriptionUpsertRequestSchema = z
  .object({
    actions: z
      .array(
        z
          .enum([
            'CREATE',
            'UPDATE',
            'DELETE',
            'MERGE',
            'RESTORE',
            'MERGE_REVERT',
            'ASSOCIATION_ADDED',
            'ASSOCIATION_REMOVED',
            'SNAPSHOT',
            'APP_INSTALL',
            'APP_UNINSTALL',
            'ADDED_TO_LIST',
            'REMOVED_FROM_LIST',
            'GDPR_DELETE',
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description: 'The actions to track: `ADDED_TO_LIST` or `REMOVED_FROM_LIST`.',
        examples: [null],
      }),
    listIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description: 'The IDs of the lists to track. Use an empty array to track all lists.',
        examples: [null],
      }),
    objectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'The IDs of specific records to track. Use an empty array to track all records.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the unique identifier of the portal in which the subscription is being managed.',
        examples: [null],
      }),
    subscriptionType: z
      .literal('LIST_MEMBERSHIP')
      .default('LIST_MEMBERSHIP')
      .meta({
        description:
          "A string indicating the type of subscription. The default and only valid value is 'LIST_MEMBERSHIP'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ListMembershipSubscriptionUpsertRequest = z.infer<
  typeof ListMembershipSubscriptionUpsertRequestSchema
>

export const ObjectSubscriptionUpsertRequestSchema = z
  .object({
    actions: z
      .array(
        z
          .enum([
            'CREATE',
            'UPDATE',
            'DELETE',
            'MERGE',
            'RESTORE',
            'MERGE_REVERT',
            'ASSOCIATION_ADDED',
            'ASSOCIATION_REMOVED',
            'SNAPSHOT',
            'APP_INSTALL',
            'APP_UNINSTALL',
            'ADDED_TO_LIST',
            'REMOVED_FROM_LIST',
            'GDPR_DELETE',
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description: 'The actions to track: `CREATE`, `UPDATE`, `DELETE`, `MERGE`, or `RESTORE`.',
        examples: [null],
      }),
    objectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the object type for which the subscription is being created or updated.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the unique identifier of the HubSpot portal.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'The properties to track. When set, updates are only recorded if one of these properties changed. Use an empty array to track all properties.',
        examples: [null],
      }),
    subscriptionType: z
      .literal('OBJECT')
      .default('OBJECT')
      .meta({
        description:
          "A string indicating the type of subscription, which is always 'OBJECT' for this request.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ObjectSubscriptionUpsertRequest = z.infer<typeof ObjectSubscriptionUpsertRequestSchema>

export const SnapshotStatusResponseSchema = z
  .object({
    completedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the snapshot finished, in milliseconds since the Unix epoch. Absent until the snapshot finishes.',
        examples: [null],
      })
      .exactOptional(),
    errorCode: z
      .enum(['INTERNAL_ERROR', 'PERMISSION_DENIED', 'TIMEOUT', 'VALIDATION_ERROR'])
      .meta({
        description:
          "An optional code indicating the error that occurred, if any. Possible values are 'TIMEOUT', 'VALIDATION_ERROR', 'INTERNAL_ERROR', and 'PERMISSION_DENIED'.",
        examples: [null],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'A unique identifier for the snapshot, represented as a UUID.',
        examples: [null],
      }),
    initiatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'When the snapshot was requested, in milliseconds since the Unix epoch.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description:
          'A descriptive message providing additional information about the snapshot status or error.',
        examples: [null],
      })
      .exactOptional(),
    status: z
      .enum(['EXPIRED', 'FAILED', 'IN_PROGRESS', 'PENDING', 'SUCCESS'])
      .meta({
        description:
          'The current status of the snapshot: `PENDING`, `IN_PROGRESS`, `SUCCESS`, `FAILED`, or `EXPIRED`.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SnapshotStatusResponse = z.infer<typeof SnapshotStatusResponseSchema>

export const SubscriptionUpsertRequestSchema = z
  .xor([
    ObjectSubscriptionUpsertRequestSchema,
    AssociationSubscriptionUpsertRequestSchema,
    AppLifecycleEventSubscriptionUpsertRequestSchema,
    ListMembershipSubscriptionUpsertRequestSchema,
    GdprPrivacyDeletionSubscriptionUpsertRequestSchema,
  ])
  .meta({ examples: [null] })

export type SubscriptionUpsertRequest = z.infer<typeof SubscriptionUpsertRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {},
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getWebhooksJournalJournalLocal202609BatchEarliestCountHandler = defineHandler({
  param: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({ examples: [null] }),
  }),
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609BatchLatestCountHandler = defineHandler({
  param: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({ examples: [null] }),
  }),
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: BatchResponseJournalFetchResponseSchema,
})

export const postWebhooksJournalJournalLocal202609BatchReadHandler = defineHandler({
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputStringSchema,
  response: z.union([
    BatchResponseJournalFetchResponseSchema,
    BatchResponseJournalFetchResponseWithErrorsSchema,
  ]),
})

export const getWebhooksJournalJournalLocal202609BatchOffsetNextCountHandler = defineHandler({
  param: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({ examples: [null] }),
    offset: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609EarliestHandler = defineHandler({
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609LatestHandler = defineHandler({
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609OffsetOffsetNextHandler = defineHandler({
  param: z.object({ offset: z.string().meta({ examples: [null] }) }),
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609StatusStatusIdHandler = defineHandler({
  param: z.object({ statusId: z.uuid().meta({ examples: [null] }) }),
  response: SnapshotStatusResponseSchema,
})

export const getWebhooksJournalJournal202609BatchEarliestCountHandler = defineHandler({
  param: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({ examples: [null] }),
  }),
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609BatchLatestCountHandler = defineHandler({
  param: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({ examples: [null] }),
  }),
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: BatchResponseJournalFetchResponseSchema,
})

export const postWebhooksJournalJournal202609BatchReadHandler = defineHandler({
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputStringSchema,
  response: z.union([
    BatchResponseJournalFetchResponseSchema,
    BatchResponseJournalFetchResponseWithErrorsSchema,
  ]),
})

export const getWebhooksJournalJournal202609BatchOffsetNextCountHandler = defineHandler({
  param: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .meta({ examples: [null] }),
    offset: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609EarliestHandler = defineHandler({
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609LatestHandler = defineHandler({
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609OffsetOffsetNextHandler = defineHandler({
  param: z.object({ offset: z.string().meta({ examples: [null] }) }),
  query: z.object({
    installPortalId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609StatusStatusIdHandler = defineHandler({
  param: z.object({ statusId: z.uuid().meta({ examples: [null] }) }),
  response: SnapshotStatusResponseSchema,
})

export const postWebhooksJournalSnapshots202609CrmHandler = defineHandler({
  json: CrmObjectSnapshotBatchRequestSchema,
  response: CrmObjectSnapshotBatchResponseSchema,
})

export const getWebhooksJournalSubscriptions202609Handler = defineHandler({
  response: CollectionResponseSubscriptionResponseNoPagingSchema,
})

export const postWebhooksJournalSubscriptions202609Handler = defineHandler({
  json: SubscriptionUpsertRequestSchema,
  response: SubscriptionResponseSchema,
})

export const postWebhooksJournalSubscriptions202609FiltersHandler = defineHandler({
  json: FilterCreateRequestSchema,
  response: FilterCreateResponseSchema,
})

export const getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdHandler =
  defineHandler({
    param: z.object({
      subscriptionId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    response: z.array(FilterResponseSchema).meta({ examples: [null] }),
  })

export const getWebhooksJournalSubscriptions202609FiltersFilterIdHandler = defineHandler({
  param: z.object({
    filterId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: FilterResponseSchema,
})

export const deleteWebhooksJournalSubscriptions202609FiltersFilterIdHandler = defineHandler({
  param: z.object({
    filterId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})

export const deleteWebhooksJournalSubscriptions202609PortalsPortalIdHandler = defineHandler({
  param: z.object({
    portalId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})

export const getWebhooksJournalSubscriptions202609SubscriptionIdHandler = defineHandler({
  param: z.object({
    subscriptionId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: SubscriptionResponseSchema,
})

export const deleteWebhooksJournalSubscriptions202609SubscriptionIdHandler = defineHandler({
  param: z.object({
    subscriptionId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})
