import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActionOverrideRequestSchema = z
  .object({
    associatedObjectTypeIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings, each representing an associated object type ID relevant to the action override.',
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
          'An array of integers representing list IDs that are associated with the action override. The integers are in int64 format.',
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
          'An array of integers, each representing an object ID for which the action override is applicable. The integers are in int64 format.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the properties to be overridden in the action. Each string corresponds to a property name.',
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
          'A string representing the unique identifier for the event type that the subscription pertains to. This value corresponds to an internal event classification at HubSpot. \n\n4-1909196: App install event\n4-1916193: App uninstall event',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the properties of the event associated with the subscription.',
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
          "An array of strings specifying the actions that trigger the subscription. Valid actions include  'ASSOCIATION_ADDED' and 'ASSOCIATION_REMOVED'.",
        examples: [null],
      }),
    associatedObjectTypeIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the type identifiers of the associated objects involved in the subscription. If present, events will only fire if the TO objectTypeId in the association is included in this array.  ',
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
          'An array of integers representing the unique identifiers of the objects involved in the subscription.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the type identifier of the object involved in the subscription. For example "0-1" for Contacts. This corresponds to the FROM side of the association. An objectTypeId of "0-1" would match a CONTACT_TO_COMPANY association change.  ',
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
          "A string indicating the type of subscription, which is 'ASSOCIATION' by default.",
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
        description: 'An array of strings to be processed. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputString = z.infer<typeof BatchInputStringSchema>

export const SubscriptionBatchUpdateRequestSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the subscription is active.',
        examples: [null],
      }),
    id: z
      .int32()
      .meta({
        description: 'The unique identifier for the subscription. It is an integer.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SubscriptionBatchUpdateRequest = z.infer<typeof SubscriptionBatchUpdateRequestSchema>

export const BatchInputSubscriptionBatchUpdateRequestSchema = z
  .object({
    inputs: z
      .array(SubscriptionBatchUpdateRequestSchema)
      .meta({
        description:
          'An array of SubscriptionBatchUpdateRequest objects, each representing a subscription to be updated. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputSubscriptionBatchUpdateRequest = z.infer<
  typeof BatchInputSubscriptionBatchUpdateRequestSchema
>

export const JournalFetchResponseSchema = z
  .object({
    currentOffset: z
      .uuid()
      .meta({
        description:
          'The unique identifier for the current offset of the journal entry, formatted as a UUID.',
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
          'The Pre-signed S3 URL where the journal entry can be accessed. It is a string.',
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
        description: 'A map of link names to associated URIs related to the batch operation.',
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
          'An array of results from the batch operation, each represented as a JournalFetchResponse object.',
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
          'An object containing additional context about the error condition, with each property being an array of strings.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects providing further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the error instance.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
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
        description: 'An object providing more specific categorization of the error.',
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
        description: 'The date and time when the batch process was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of standard errors that occurred during the batch process, providing details about each error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional context or actions related to the batch process.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors that occurred during the batch process.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch request was made, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(JournalFetchResponseSchema)
      .meta({
        description:
          'An array of journal fetch responses, each representing a result from the batch process.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch process started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch process. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseJournalFetchResponseWithErrors = z.infer<
  typeof BatchResponseJournalFetchResponseWithErrorsSchema
>

export const SubscriptionResponseSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the subscription is currently active.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the subscription was created, in ISO 8601 format.',
        examples: [null],
      }),
    eventType: z
      .enum([
        'company.associationChange',
        'company.creation',
        'company.deletion',
        'company.merge',
        'company.propertyChange',
        'company.restore',
        'contact.associationChange',
        'contact.creation',
        'contact.deletion',
        'contact.merge',
        'contact.privacyDeletion',
        'contact.propertyChange',
        'contact.restore',
        'conversation.creation',
        'conversation.deletion',
        'conversation.newMessage',
        'conversation.privacyDeletion',
        'conversation.propertyChange',
        'deal.associationChange',
        'deal.creation',
        'deal.deletion',
        'deal.merge',
        'deal.propertyChange',
        'deal.restore',
        'event.completed',
        'line_item.associationChange',
        'line_item.creation',
        'line_item.deletion',
        'line_item.merge',
        'line_item.propertyChange',
        'line_item.restore',
        'object.associationChange',
        'object.creation',
        'object.deletion',
        'object.merge',
        'object.propertyChange',
        'object.restore',
        'product.creation',
        'product.deletion',
        'product.merge',
        'product.propertyChange',
        'product.restore',
        'ticket.associationChange',
        'ticket.creation',
        'ticket.deletion',
        'ticket.merge',
        'ticket.propertyChange',
        'ticket.restore',
      ])
      .meta({
        description:
          'The type of event that triggers the subscription. Valid values include various property changes, creations, deletions, merges, restores, and association changes for different HubSpot objects.',
        examples: [null],
      }),
    eventTypeName: z
      .string()
      .meta({ description: 'The name of the event type for the subscription.', examples: [null] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the subscription. It is an integer formatted as int64.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'The identifier for the object type associated with the subscription. It is a string.',
        examples: [null],
      })
      .exactOptional(),
    propertyName: z
      .string()
      .meta({
        description:
          'The name of the property associated with the subscription event, if applicable.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the subscription was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type SubscriptionResponse = z.infer<typeof SubscriptionResponseSchema>

export const BatchResponseSubscriptionResponseSchema = z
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
          'A map of link names to associated URIs providing additional information about the batch operation.',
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
      .array(SubscriptionResponseSchema)
      .meta({
        description:
          'An array containing the results of the batch operation, with each item representing an individual subscription response.',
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

export type BatchResponseSubscriptionResponse = z.infer<
  typeof BatchResponseSubscriptionResponseSchema
>

export const BatchResponseSubscriptionResponseWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch processing was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch processing.',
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
        description: 'The total number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch request was initially made, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(SubscriptionResponseSchema)
      .meta({
        description:
          'An array of SubscriptionResponse objects representing the results of each subscription update processed in the batch.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch processing began, in ISO 8601 format.',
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

export type BatchResponseSubscriptionResponseWithErrors = z.infer<
  typeof BatchResponseSubscriptionResponseWithErrorsSchema
>

export const SubscriptionResponse1Schema = z
  .object({
    actionOverrides: z
      .record(z.string(), ActionOverrideRequestSchema)
      .meta({
        description:
          'An object containing action overrides, where each key is an action and the value is an ActionOverrideRequest object.',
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
          "A list of actions that trigger the subscription. Possible values include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE', 'ASSOCIATION_ADDED', 'ASSOCIATION_REMOVED', 'SNAPSHOT', 'APP_INSTALL', 'APP_UNINSTALL', 'ADDED_TO_LIST', 'REMOVED_FROM_LIST', and 'GDPR_DELETE'.",
        examples: [null],
      }),
    appId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the app associated with the subscription. It is an integer formatted as int64.',
        examples: [null],
      }),
    associatedObjectTypeIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'A list of associated object type IDs. Each ID is a string.',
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
          'The ID of the user who created the subscription. It is an integer formatted as int64.',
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
        description:
          'The unique identifier for the subscription. It is an integer formatted as int64.',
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
          'A list of list IDs associated with the subscription. Each ID is an integer formatted as int64.',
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
          'A list of object IDs associated with the subscription. Each ID is an integer formatted as int64.',
        examples: [null],
      })
      .exactOptional(),
    objectTypeId: z
      .string()
      .meta({
        description:
          'The identifier for the object type associated with the subscription. It is a string.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the portal associated with the subscription. It is an integer formatted as int64.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A list of property names associated with the subscription. Each property is a string.',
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
          "The type of subscription, which can be one of the following: 'OBJECT', 'ASSOCIATION', 'EVENT', 'APP_LIFECYCLE_EVENT', 'LIST_MEMBERSHIP', or 'GDPR_PRIVACY_DELETION'.",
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

export type SubscriptionResponse1 = z.infer<typeof SubscriptionResponse1Schema>

export const CollectionResponseSubscriptionResponseNoPagingSchema = z
  .object({
    results: z
      .array(SubscriptionResponse1Schema)
      .meta({
        description:
          "An array of SubscriptionResponse objects, each representing a subscription's details such as actions, appId, createdAt, and other relevant properties.",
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
          "A string indicating the type of filter being applied. Valid value is 'CRM_OBJECT_PROPERTY'.",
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
          "A string specifying the operation to be performed in the condition. Valid values include 'EQ', 'N_EQ', 'LT', 'GT', 'LTE', 'GTE', 'CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'IS_EMPTY', and 'IS_NOT_EMPTY'.",
        examples: [null],
      }),
    property: z
      .string()
      .meta({
        description:
          'A string representing the specific property of the CRM object that the condition applies to.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'A string representing the value to be compared against the specified property when using single-value operators.',
        examples: [null],
      })
      .exactOptional(),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An array of strings used to specify multiple values for comparison when using operators that support multiple values, such as 'IN' or 'NOT_IN'.",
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
        description:
          'An integer representing the unique identifier of the CRM object for which the snapshot is requested.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the type identifier of the CRM object, specifying what kind of object it is within HubSpot.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the unique identifier of the HubSpot account (portal) where the CRM object resides.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings, each representing a property of the CRM object that should be included in the snapshot.',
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
          'An integer representing the unique identifier of the CRM object for which the snapshot is taken.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string indicating the type of the CRM object, such as contact, company, or deal.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the unique identifier of the HubSpot portal associated with the CRM object.',
        examples: [null],
      }),
    snapshotStatusId: z
      .uuid()
      .meta({
        description:
          'A UUID string representing the status identifier of the snapshot request, indicating the current state of the snapshot process.',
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
          'An array of CrmObjectSnapshotResponse objects, each representing the result of a snapshot operation for a specific CRM object. This property is required.',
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
          'An array of conditions that define the criteria for the filter. Each condition specifies a property, an operator, and optionally a value or values.',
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
          'The unique identifier of the subscription to which the filter will be applied. It is an integer formatted as int64.',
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
          'The unique identifier for the created filter. It is an integer formatted as int64.',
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
        description: 'The unique identifier for the filter. It is an integer in int64 format.',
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
          "An array of strings specifying the actions that trigger the subscription. Valid action is 'GDPR_DELETE'. ",
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier for the type of object associated with the subscription.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the unique identifier for the HubSpot portal that is being listened to for changes. ',
        examples: [null],
      }),
    subscriptionType: z
      .literal('GDPR_PRIVACY_DELETION')
      .default('GDPR_PRIVACY_DELETION')
      .meta({
        description:
          'A string indicating the type of subscription. GDPR_PRIVACY_DELETION is the only valid option for GdprPrivacyDeletionSubscriptionUpsertRequest. ',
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
          "An array of strings specifying the actions that trigger the subscription. Valid actions include 'ADDED_TO_LIST', and 'REMOVED_FROM_LIST'",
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
          'An array of integers representing the IDs of the lists involved in the subscription. Empty means listen to all lists.',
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
          'An array of integers representing the IDs of the objects associated with the subscription. Empty means listen to all objectsIds.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the ID of the portal where the subscription is being managed.',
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
          "An array of strings specifying the actions that trigger the subscription. Valid actions include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE'.",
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
          'An array of integers representing the IDs of the objects involved in the subscription. Empty means listen to all objectIds.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string that identifies the type of object for which the subscription is being created or updated. For example "0-1" for contacts.',
        examples: [null],
      }),
    portalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the portal ID associated with the subscription.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings listing the properties of the objects that are relevant to the subscription. Empty means listen to all properties.',
        examples: [null],
      }),
    subscriptionType: z
      .literal('OBJECT')
      .default('OBJECT')
      .meta({
        description:
          "A string indicating the type of subscription. The default and only valid value is 'OBJECT'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ObjectSubscriptionUpsertRequest = z.infer<typeof ObjectSubscriptionUpsertRequestSchema>

export const ThrottlingSettingsSchema = z
  .object({
    maxConcurrentRequests: z
      .int32()
      .meta({
        description: 'The maximum number of concurrent requests allowed. This is an integer value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ThrottlingSettings = z.infer<typeof ThrottlingSettingsSchema>

export const SettingsChangeRequestSchema = z
  .object({
    targetUrl: z
      .string()
      .meta({
        description: 'The URL to which webhook events will be sent. It is a string.',
        examples: [null],
      }),
    throttling: ThrottlingSettingsSchema,
  })
  .meta({ examples: [null] })

export type SettingsChangeRequest = z.infer<typeof SettingsChangeRequestSchema>

export const SettingsResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the webhook settings were created, in ISO 8601 format.',
        examples: [null],
      }),
    targetUrl: z
      .string()
      .meta({
        description: 'The URL to which the webhook events will be sent. It is a string.',
        examples: [null],
      }),
    throttling: ThrottlingSettingsSchema,
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the webhook settings were last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type SettingsResponse = z.infer<typeof SettingsResponseSchema>

export const SnapshotStatusResponseSchema = z
  .object({
    completedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp indicating when the snapshot operation was completed, represented as a Unix timestamp in milliseconds.',
        examples: [null],
      })
      .exactOptional(),
    errorCode: z
      .enum(['INTERNAL_ERROR', 'PERMISSION_DENIED', 'TIMEOUT', 'VALIDATION_ERROR'])
      .meta({
        description:
          "A code representing the error that occurred, if any. Possible values are 'TIMEOUT', 'VALIDATION_ERROR', 'INTERNAL_ERROR', and 'PERMISSION_DENIED'.",
        examples: [null],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'The unique identifier for the snapshot operation, represented as a UUID.',
        examples: [null],
      }),
    initiatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp indicating when the snapshot operation was initiated, represented as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description:
          'A descriptive message providing additional information about the snapshot operation or error.',
        examples: [null],
      })
      .exactOptional(),
    status: z
      .enum(['EXPIRED', 'FAILED', 'IN_PROGRESS', 'PENDING', 'SUCCESS'])
      .meta({
        description:
          "The current status of the snapshot. Valid values include 'PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED', and 'EXPIRED'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SnapshotStatusResponse = z.infer<typeof SnapshotStatusResponseSchema>

export const SubscriptionCreateRequestSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the subscription is active.',
        examples: [null],
      }),
    eventType: z
      .enum([
        'company.associationChange',
        'company.creation',
        'company.deletion',
        'company.merge',
        'company.propertyChange',
        'company.restore',
        'contact.associationChange',
        'contact.creation',
        'contact.deletion',
        'contact.merge',
        'contact.privacyDeletion',
        'contact.propertyChange',
        'contact.restore',
        'conversation.creation',
        'conversation.deletion',
        'conversation.newMessage',
        'conversation.privacyDeletion',
        'conversation.propertyChange',
        'deal.associationChange',
        'deal.creation',
        'deal.deletion',
        'deal.merge',
        'deal.propertyChange',
        'deal.restore',
        'event.completed',
        'line_item.associationChange',
        'line_item.creation',
        'line_item.deletion',
        'line_item.merge',
        'line_item.propertyChange',
        'line_item.restore',
        'object.associationChange',
        'object.creation',
        'object.deletion',
        'object.merge',
        'object.propertyChange',
        'object.restore',
        'product.creation',
        'product.deletion',
        'product.merge',
        'product.propertyChange',
        'product.restore',
        'ticket.associationChange',
        'ticket.creation',
        'ticket.deletion',
        'ticket.merge',
        'ticket.propertyChange',
        'ticket.restore',
      ])
      .meta({
        description:
          'A string representing the type of event to subscribe to. Valid values include various property changes, creations, deletions, merges, restorations, association changes, and event completions.',
        examples: [null],
      }),
    eventTypeName: z
      .string()
      .meta({
        description: 'A string providing a human-readable name for the event type.',
        examples: [null],
      })
      .exactOptional(),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the ID of the object type associated with the subscription.',
        examples: [null],
      })
      .exactOptional(),
    propertyName: z
      .string()
      .meta({
        description:
          'A string indicating the specific property name related to the event type, if applicable.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type SubscriptionCreateRequest = z.infer<typeof SubscriptionCreateRequestSchema>

export const SubscriptionListResponseSchema = z
  .object({
    results: z
      .array(SubscriptionResponseSchema)
      .meta({
        description:
          "An array of subscription responses, each detailing a specific subscription's properties and status.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SubscriptionListResponse = z.infer<typeof SubscriptionListResponseSchema>

export const SubscriptionPatchRequestSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the subscription is active. If true, the subscription is active; if false, it is inactive.',
        examples: [null],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type SubscriptionPatchRequest = z.infer<typeof SubscriptionPatchRequestSchema>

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

export const getAppWebhooks202609AppIdSettingsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: SettingsResponseSchema,
})

export const putAppWebhooks202609AppIdSettingsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: SettingsChangeRequestSchema,
  response: SettingsResponseSchema,
})

export const deleteAppWebhooks202609AppIdSettingsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
})

export const getAppWebhooks202609AppIdSubscriptionsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: SubscriptionListResponseSchema,
})

export const postAppWebhooks202609AppIdSubscriptionsHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: SubscriptionCreateRequestSchema,
  response: SubscriptionResponseSchema,
})

export const postAppWebhooks202609AppIdSubscriptionsBatchUpdateHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: BatchInputSubscriptionBatchUpdateRequestSchema,
  response: z.union([
    BatchResponseSubscriptionResponseSchema,
    BatchResponseSubscriptionResponseWithErrorsSchema,
  ]),
})

export const getAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    subscriptionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: SubscriptionResponseSchema,
})

export const deleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    subscriptionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
})

export const patchAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    subscriptionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: SubscriptionPatchRequestSchema,
  response: SubscriptionResponseSchema,
})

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
  response: SubscriptionResponse1Schema,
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
  response: SubscriptionResponse1Schema,
})

export const deleteWebhooksJournalSubscriptions202609SubscriptionIdHandler = defineHandler({
  param: z.object({
    subscriptionId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})
