import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActionOverrideRequestSchema = v.pipe(
  v.partial(
    v.object({
      associatedObjectTypeIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings, each representing an associated object type ID relevant to the action override.',
        ),
        v.metadata({ examples: [null] }),
      ),
      listIds: v.pipe(
        v.array(
          v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of integers representing list IDs that are associated with the action override. The integers are in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      objectIds: v.pipe(
        v.array(
          v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of integers, each representing an object ID for which the action override is applicable. The integers are in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      properties: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the properties to be overridden in the action. Each string corresponds to a property name.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type ActionOverrideRequest = v.InferOutput<typeof ActionOverrideRequestSchema>

export const AppLifecycleEventSubscriptionUpsertRequestSchema = v.pipe(
  v.object({
    eventTypeId: v.pipe(
      v.string(),
      v.description(
        'A string representing the unique identifier for the event type that the subscription pertains to. This value corresponds to an internal event classification at HubSpot. \n\n4-1909196: App install event\n4-1916193: App uninstall event',
      ),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings specifying the properties of the event associated with the subscription.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subscriptionType: v.pipe(
      v.optional(v.literal('APP_LIFECYCLE_EVENT'), 'APP_LIFECYCLE_EVENT'),
      v.description(
        "A string indicating the type of subscription, which is 'APP_LIFECYCLE_EVENT' by default.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AppLifecycleEventSubscriptionUpsertRequest = v.InferOutput<
  typeof AppLifecycleEventSubscriptionUpsertRequestSchema
>

export const AssociationSubscriptionUpsertRequestSchema = v.pipe(
  v.object({
    actions: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        "An array of strings specifying the actions that trigger the subscription. Valid actions include  'ASSOCIATION_ADDED' and 'ASSOCIATION_REMOVED'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    associatedObjectTypeIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the type identifiers of the associated objects involved in the subscription. If present, events will only fire if the TO objectTypeId in the association is included in this array.  ',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectIds: v.pipe(
      v.array(
        v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of integers representing the unique identifiers of the objects involved in the subscription.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description(
        'A string representing the type identifier of the object involved in the subscription. For example "0-1" for Contacts. This corresponds to the FROM side of the association. An objectTypeId of "0-1" would match a CONTACT_TO_COMPANY association change.  ',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
      v.description('An integer representing the unique identifier of the HubSpot portal.'),
      v.metadata({ examples: [null] }),
    ),
    subscriptionType: v.pipe(
      v.optional(v.literal('ASSOCIATION'), 'ASSOCIATION'),
      v.description(
        "A string indicating the type of subscription, which is 'ASSOCIATION' by default.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AssociationSubscriptionUpsertRequest = v.InferOutput<
  typeof AssociationSubscriptionUpsertRequestSchema
>

export const BatchInputStringSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('An array of strings to be processed. This property is required.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputString = v.InferOutput<typeof BatchInputStringSchema>

export const SubscriptionBatchUpdateRequestSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the subscription is active.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The unique identifier for the subscription. It is an integer.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SubscriptionBatchUpdateRequest = v.InferOutput<
  typeof SubscriptionBatchUpdateRequestSchema
>

export const BatchInputSubscriptionBatchUpdateRequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(SubscriptionBatchUpdateRequestSchema),
      v.description(
        'An array of SubscriptionBatchUpdateRequest objects, each representing a subscription to be updated. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputSubscriptionBatchUpdateRequest = v.InferOutput<
  typeof BatchInputSubscriptionBatchUpdateRequestSchema
>

export const JournalFetchResponseSchema = v.pipe(
  v.object({
    currentOffset: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The unique identifier for the current offset of the journal entry, formatted as a UUID.',
      ),
      v.metadata({ examples: [null] }),
    ),
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the URL will expire, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'The Pre-signed S3 URL where the journal entry can be accessed. It is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type JournalFetchResponse = v.InferOutput<typeof JournalFetchResponseSchema>

export const BatchResponseJournalFetchResponseSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('A map of link names to associated URIs related to the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(JournalFetchResponseSchema),
      v.description(
        'An array of results from the batch operation, each represented as a JournalFetchResponse object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseJournalFetchResponse = v.InferOutput<
  typeof BatchResponseJournalFetchResponseSchema
>

export const ErrorDetailSchema = v.pipe(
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
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const StandardErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('A string indicating the category of the error.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object containing additional context about the error condition, with each property being an array of strings.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description(
        'An array of ErrorDetail objects providing further information about the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A string that uniquely identifies the error instance.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A string containing a human-readable message describing the error.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('A string representing the status of the error.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('An object providing more specific categorization of the error.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Ye olde error'),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const BatchResponseJournalFetchResponseWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch process was completed, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of standard errors that occurred during the batch process, providing details about each error.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional context or actions related to the batch process.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors that occurred during the batch process.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the batch request was made, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(JournalFetchResponseSchema),
      v.description(
        'An array of journal fetch responses, each representing a result from the batch process.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch process started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch process. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseJournalFetchResponseWithErrors = v.InferOutput<
  typeof BatchResponseJournalFetchResponseWithErrorsSchema
>

export const SubscriptionResponseSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the subscription is currently active.'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the subscription was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    eventType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'The type of event that triggers the subscription. Valid values include various property changes, creations, deletions, merges, restores, and association changes for different HubSpot objects.',
      ),
      v.metadata({ examples: [null] }),
    ),
    eventTypeName: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the event type for the subscription.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the subscription. It is an integer formatted as int64.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The identifier for the object type associated with the subscription. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    propertyName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the property associated with the subscription event, if applicable.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the subscription was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SubscriptionResponse = v.InferOutput<typeof SubscriptionResponseSchema>

export const BatchResponseSubscriptionResponseSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs providing additional information about the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(SubscriptionResponseSchema),
      v.description(
        'An array containing the results of the batch operation, with each item representing an individual subscription response.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseSubscriptionResponse = v.InferOutput<
  typeof BatchResponseSubscriptionResponseSchema
>

export const BatchResponseSubscriptionResponseWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch processing was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of StandardError objects detailing any errors that occurred during the batch processing.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of errors encountered during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch request was initially made, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(SubscriptionResponseSchema),
      v.description(
        'An array of SubscriptionResponse objects representing the results of each subscription update processed in the batch.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch processing began, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseSubscriptionResponseWithErrors = v.InferOutput<
  typeof BatchResponseSubscriptionResponseWithErrorsSchema
>

export const SubscriptionResponse1Schema = v.pipe(
  v.object({
    actionOverrides: v.optional(
      v.pipe(
        v.record(v.string(), ActionOverrideRequestSchema),
        v.description(
          'An object containing action overrides, where each key is an action and the value is an ActionOverrideRequest object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    actions: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        "A list of actions that trigger the subscription. Possible values include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE', 'ASSOCIATION_ADDED', 'ASSOCIATION_REMOVED', 'SNAPSHOT', 'APP_INSTALL', 'APP_UNINSTALL', 'ADDED_TO_LIST', 'REMOVED_FROM_LIST', and 'GDPR_DELETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    appId: v.pipe(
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
        'The unique identifier for the app associated with the subscription. It is an integer formatted as int64.',
      ),
      v.metadata({ examples: [null] }),
    ),
    associatedObjectTypeIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('A list of associated object type IDs. Each ID is a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the subscription was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.optional(
      v.pipe(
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
          'The ID of the user who created the subscription. It is an integer formatted as int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the subscription was deleted, in ISO 8601 format, if applicable.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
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
        'The unique identifier for the subscription. It is an integer formatted as int64.',
      ),
      v.metadata({ examples: [null] }),
    ),
    listIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'A list of list IDs associated with the subscription. Each ID is an integer formatted as int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectIds: v.optional(
      v.pipe(
        v.array(
          v.pipe(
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
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'A list of object IDs associated with the subscription. Each ID is an integer formatted as int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description(
        'The identifier for the object type associated with the subscription. It is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.optional(
      v.pipe(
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
          'The unique identifier for the portal associated with the subscription. It is an integer formatted as int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A list of property names associated with the subscription. Each property is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    subscriptionType: v.pipe(
      v.picklist([
        'APP_LIFECYCLE_EVENT',
        'ASSOCIATION',
        'EVENT',
        'GDPR_PRIVACY_DELETION',
        'LIST_MEMBERSHIP',
        'OBJECT',
      ]),
      v.description(
        "The type of subscription, which can be one of the following: 'OBJECT', 'ASSOCIATION', 'EVENT', 'APP_LIFECYCLE_EVENT', 'LIST_MEMBERSHIP', or 'GDPR_PRIVACY_DELETION'.",
      ),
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
        'The date and time when the subscription was last updated, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SubscriptionResponse1 = v.InferOutput<typeof SubscriptionResponse1Schema>

export const CollectionResponseSubscriptionResponseNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(SubscriptionResponse1Schema),
      v.description(
        "An array of SubscriptionResponse objects, each representing a subscription's details such as actions, appId, createdAt, and other relevant properties.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseSubscriptionResponseNoPaging = v.InferOutput<
  typeof CollectionResponseSubscriptionResponseNoPagingSchema
>

export const ConditionSchema = v.pipe(
  v.object({
    filterType: v.pipe(
      v.literal('CRM_OBJECT_PROPERTY'),
      v.description(
        "A string indicating the type of filter being applied. Valid value is 'CRM_OBJECT_PROPERTY'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    operator: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "A string specifying the operation to be performed in the condition. Valid values include 'EQ', 'N_EQ', 'LT', 'GT', 'LTE', 'GTE', 'CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'IS_EMPTY', and 'IS_NOT_EMPTY'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    property: v.pipe(
      v.string(),
      v.description(
        'A string representing the specific property of the CRM object that the condition applies to.',
      ),
      v.metadata({ examples: [null] }),
    ),
    value: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the value to be compared against the specified property when using single-value operators.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    values: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          "An array of strings used to specify multiple values for comparison when using operators that support multiple values, such as 'IN' or 'NOT_IN'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const CrmObjectSnapshotRequestSchema = v.pipe(
  v.object({
    objectId: v.pipe(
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
        'An integer representing the unique identifier of the CRM object for which the snapshot is requested.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description(
        'A string representing the type identifier of the CRM object, specifying what kind of object it is within HubSpot.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
        'An integer representing the unique identifier of the HubSpot account (portal) where the CRM object resides.',
      ),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings, each representing a property of the CRM object that should be included in the snapshot.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CrmObjectSnapshotRequest = v.InferOutput<typeof CrmObjectSnapshotRequestSchema>

export const CrmObjectSnapshotBatchRequestSchema = v.pipe(
  v.object({
    snapshotRequests: v.pipe(
      v.array(CrmObjectSnapshotRequestSchema),
      v.description(
        'An array of CrmObjectSnapshotRequest objects, each representing a request to create a snapshot for a specific CRM object. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CrmObjectSnapshotBatchRequest = v.InferOutput<
  typeof CrmObjectSnapshotBatchRequestSchema
>

export const CrmObjectSnapshotResponseSchema = v.pipe(
  v.object({
    objectId: v.pipe(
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
        'An integer representing the unique identifier of the CRM object for which the snapshot is taken.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description(
        'A string indicating the type of the CRM object, such as contact, company, or deal.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
        'An integer representing the unique identifier of the HubSpot portal associated with the CRM object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    snapshotStatusId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A UUID string representing the status identifier of the snapshot request, indicating the current state of the snapshot process.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CrmObjectSnapshotResponse = v.InferOutput<typeof CrmObjectSnapshotResponseSchema>

export const CrmObjectSnapshotBatchResponseSchema = v.pipe(
  v.object({
    snapshotResponses: v.pipe(
      v.array(CrmObjectSnapshotResponseSchema),
      v.description(
        'An array of CrmObjectSnapshotResponse objects, each representing the result of a snapshot operation for a specific CRM object. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CrmObjectSnapshotBatchResponse = v.InferOutput<
  typeof CrmObjectSnapshotBatchResponseSchema
>

export const ErrorSchema = v.pipe(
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
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FilterSchema = v.pipe(
  v.object({
    conditions: v.pipe(
      v.array(ConditionSchema),
      v.description(
        'An array of conditions that define the criteria for the filter. Each condition specifies a property, an operator, and optionally a value or values.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  ),
  v.metadata({ examples: [null] }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterCreateRequestSchema = v.pipe(
  v.object({
    filter: FilterSchema,
    subscriptionId: v.pipe(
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
        'The unique identifier of the subscription to which the filter will be applied. It is an integer formatted as int64.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FilterCreateRequest = v.InferOutput<typeof FilterCreateRequestSchema>

export const FilterCreateResponseSchema = v.pipe(
  v.object({
    filterId: v.pipe(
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
        'The unique identifier for the created filter. It is an integer formatted as int64.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FilterCreateResponse = v.InferOutput<typeof FilterCreateResponseSchema>

export const FilterResponseSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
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
      v.description('A Unix timestamp in milliseconds indicating when the filter was created.'),
      v.metadata({ examples: [null] }),
    ),
    filter: FilterSchema,
    id: v.pipe(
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
      v.description('The unique identifier for the filter. It is an integer in int64 format.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FilterResponse = v.InferOutput<typeof FilterResponseSchema>

export const GdprPrivacyDeletionSubscriptionUpsertRequestSchema = v.pipe(
  v.object({
    actions: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        "An array of strings specifying the actions that trigger the subscription. Valid action is 'GDPR_DELETE'. ",
      ),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description(
        'A string representing the unique identifier for the type of object associated with the subscription.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
        'An integer representing the unique identifier for the HubSpot portal that is being listened to for changes. ',
      ),
      v.metadata({ examples: [null] }),
    ),
    subscriptionType: v.pipe(
      v.optional(v.literal('GDPR_PRIVACY_DELETION'), 'GDPR_PRIVACY_DELETION'),
      v.description(
        'A string indicating the type of subscription. GDPR_PRIVACY_DELETION is the only valid option for GdprPrivacyDeletionSubscriptionUpsertRequest. ',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type GdprPrivacyDeletionSubscriptionUpsertRequest = v.InferOutput<
  typeof GdprPrivacyDeletionSubscriptionUpsertRequestSchema
>

export const ListMembershipSubscriptionUpsertRequestSchema = v.pipe(
  v.object({
    actions: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        "An array of strings specifying the actions that trigger the subscription. Valid actions include 'ADDED_TO_LIST', and 'REMOVED_FROM_LIST'",
      ),
      v.metadata({ examples: [null] }),
    ),
    listIds: v.pipe(
      v.array(
        v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of integers representing the IDs of the lists involved in the subscription. Empty means listen to all lists.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectIds: v.pipe(
      v.array(
        v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of integers representing the IDs of the objects associated with the subscription. Empty means listen to all objectsIds.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
        'An integer representing the ID of the portal where the subscription is being managed.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subscriptionType: v.pipe(
      v.optional(v.literal('LIST_MEMBERSHIP'), 'LIST_MEMBERSHIP'),
      v.description(
        "A string indicating the type of subscription. The default and only valid value is 'LIST_MEMBERSHIP'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ListMembershipSubscriptionUpsertRequest = v.InferOutput<
  typeof ListMembershipSubscriptionUpsertRequestSchema
>

export const ObjectSubscriptionUpsertRequestSchema = v.pipe(
  v.object({
    actions: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        "An array of strings specifying the actions that trigger the subscription. Valid actions include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    objectIds: v.pipe(
      v.array(
        v.pipe(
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
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of integers representing the IDs of the objects involved in the subscription. Empty means listen to all objectIds.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description(
        'A string that identifies the type of object for which the subscription is being created or updated. For example "0-1" for contacts.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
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
      v.description('An integer representing the portal ID associated with the subscription.'),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings listing the properties of the objects that are relevant to the subscription. Empty means listen to all properties.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subscriptionType: v.pipe(
      v.optional(v.literal('OBJECT'), 'OBJECT'),
      v.description(
        "A string indicating the type of subscription. The default and only valid value is 'OBJECT'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectSubscriptionUpsertRequest = v.InferOutput<
  typeof ObjectSubscriptionUpsertRequestSchema
>

export const ThrottlingSettingsSchema = v.pipe(
  v.object({
    maxConcurrentRequests: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The maximum number of concurrent requests allowed. This is an integer value.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ThrottlingSettings = v.InferOutput<typeof ThrottlingSettingsSchema>

export const SettingsChangeRequestSchema = v.pipe(
  v.object({
    targetUrl: v.pipe(
      v.string(),
      v.description('The URL to which webhook events will be sent. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    throttling: ThrottlingSettingsSchema,
  }),
  v.metadata({ examples: [null] }),
)

export type SettingsChangeRequest = v.InferOutput<typeof SettingsChangeRequestSchema>

export const SettingsResponseSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the webhook settings were created, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    targetUrl: v.pipe(
      v.string(),
      v.description('The URL to which the webhook events will be sent. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    throttling: ThrottlingSettingsSchema,
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the webhook settings were last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SettingsResponse = v.InferOutput<typeof SettingsResponseSchema>

export const SnapshotStatusResponseSchema = v.pipe(
  v.object({
    completedAt: v.optional(
      v.pipe(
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
          'The timestamp indicating when the snapshot operation was completed, represented as a Unix timestamp in milliseconds.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    errorCode: v.optional(
      v.pipe(
        v.picklist(['INTERNAL_ERROR', 'PERMISSION_DENIED', 'TIMEOUT', 'VALIDATION_ERROR']),
        v.description(
          "A code representing the error that occurred, if any. Possible values are 'TIMEOUT', 'VALIDATION_ERROR', 'INTERNAL_ERROR', and 'PERMISSION_DENIED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the snapshot operation, represented as a UUID.'),
      v.metadata({ examples: [null] }),
    ),
    initiatedAt: v.pipe(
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
        'The timestamp indicating when the snapshot operation was initiated, represented as a Unix timestamp in milliseconds.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A descriptive message providing additional information about the snapshot operation or error.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    status: v.pipe(
      v.picklist(['EXPIRED', 'FAILED', 'IN_PROGRESS', 'PENDING', 'SUCCESS']),
      v.description(
        "The current status of the snapshot. Valid values include 'PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED', and 'EXPIRED'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SnapshotStatusResponse = v.InferOutput<typeof SnapshotStatusResponseSchema>

export const SubscriptionCreateRequestSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the subscription is active.'),
      v.metadata({ examples: [null] }),
    ),
    eventType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'A string representing the type of event to subscribe to. Valid values include various property changes, creations, deletions, merges, restorations, association changes, and event completions.',
      ),
      v.metadata({ examples: [null] }),
    ),
    eventTypeName: v.optional(
      v.pipe(
        v.string(),
        v.description('A string providing a human-readable name for the event type.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectTypeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the ID of the object type associated with the subscription.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    propertyName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string indicating the specific property name related to the event type, if applicable.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SubscriptionCreateRequest = v.InferOutput<typeof SubscriptionCreateRequestSchema>

export const SubscriptionListResponseSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(SubscriptionResponseSchema),
      v.description(
        "An array of subscription responses, each detailing a specific subscription's properties and status.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SubscriptionListResponse = v.InferOutput<typeof SubscriptionListResponseSchema>

export const SubscriptionPatchRequestSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the subscription is active. If true, the subscription is active; if false, it is inactive.',
        ),
        v.metadata({ examples: [null] }),
      ),
      enabled: v.pipe(v.boolean(), v.metadata({ examples: [null] })),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type SubscriptionPatchRequest = v.InferOutput<typeof SubscriptionPatchRequestSchema>

export const SubscriptionUpsertRequestSchema = v.pipe(
  v.union([
    ObjectSubscriptionUpsertRequestSchema,
    AssociationSubscriptionUpsertRequestSchema,
    AppLifecycleEventSubscriptionUpsertRequestSchema,
    ListMembershipSubscriptionUpsertRequestSchema,
    GdprPrivacyDeletionSubscriptionUpsertRequestSchema,
  ]),
  v.metadata({ examples: [null] }),
)

export type SubscriptionUpsertRequest = v.InferOutput<typeof SubscriptionUpsertRequestSchema>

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
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: SettingsResponseSchema,
})

export const putAppWebhooks202609AppIdSettingsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: SettingsChangeRequestSchema,
  response: SettingsResponseSchema,
})

export const deleteAppWebhooks202609AppIdSettingsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})

export const getAppWebhooks202609AppIdSubscriptionsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: SubscriptionListResponseSchema,
})

export const postAppWebhooks202609AppIdSubscriptionsHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: SubscriptionCreateRequestSchema,
  response: SubscriptionResponseSchema,
})

export const postAppWebhooks202609AppIdSubscriptionsBatchUpdateHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: BatchInputSubscriptionBatchUpdateRequestSchema,
  response: v.union([
    BatchResponseSubscriptionResponseSchema,
    BatchResponseSubscriptionResponseWithErrorsSchema,
  ]),
})

export const getAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    subscriptionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: SubscriptionResponseSchema,
})

export const deleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    subscriptionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})

export const patchAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    subscriptionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: SubscriptionPatchRequestSchema,
  response: SubscriptionResponseSchema,
})

export const getWebhooksJournalJournalLocal202609BatchEarliestCountHandler = defineHandler({
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609BatchLatestCountHandler = defineHandler({
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const postWebhooksJournalJournalLocal202609BatchReadHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  json: BatchInputStringSchema,
  response: v.union([
    BatchResponseJournalFetchResponseSchema,
    BatchResponseJournalFetchResponseWithErrorsSchema,
  ]),
})

export const getWebhooksJournalJournalLocal202609BatchOffsetNextCountHandler = defineHandler({
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
    offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609EarliestHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609LatestHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609OffsetOffsetNextHandler = defineHandler({
  param: v.object({ offset: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournalLocal202609StatusStatusIdHandler = defineHandler({
  param: v.object({
    statusId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: SnapshotStatusResponseSchema,
})

export const getWebhooksJournalJournal202609BatchEarliestCountHandler = defineHandler({
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609BatchLatestCountHandler = defineHandler({
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const postWebhooksJournalJournal202609BatchReadHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  json: BatchInputStringSchema,
  response: v.union([
    BatchResponseJournalFetchResponseSchema,
    BatchResponseJournalFetchResponseWithErrorsSchema,
  ]),
})

export const getWebhooksJournalJournal202609BatchOffsetNextCountHandler = defineHandler({
  param: v.object({
    count: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.metadata({ examples: [null] }),
    ),
    offset: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: BatchResponseJournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609EarliestHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609LatestHandler = defineHandler({
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609OffsetOffsetNextHandler = defineHandler({
  param: v.object({ offset: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      installPortalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: JournalFetchResponseSchema,
})

export const getWebhooksJournalJournal202609StatusStatusIdHandler = defineHandler({
  param: v.object({
    statusId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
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
    param: v.object({
      subscriptionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    response: v.pipe(v.array(FilterResponseSchema), v.metadata({ examples: [null] })),
  })

export const getWebhooksJournalSubscriptions202609FiltersFilterIdHandler = defineHandler({
  param: v.object({
    filterId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: FilterResponseSchema,
})

export const deleteWebhooksJournalSubscriptions202609FiltersFilterIdHandler = defineHandler({
  param: v.object({
    filterId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})

export const deleteWebhooksJournalSubscriptions202609PortalsPortalIdHandler = defineHandler({
  param: v.object({
    portalId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})

export const getWebhooksJournalSubscriptions202609SubscriptionIdHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: SubscriptionResponse1Schema,
})

export const deleteWebhooksJournalSubscriptions202609SubscriptionIdHandler = defineHandler({
  param: v.object({
    subscriptionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})
