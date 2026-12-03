import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActionOverrideRequestSchema = type({
  'associatedObjectTypeIds?': type('string[]').describe(
    'An array of strings, each representing an associated object type ID relevant to the action override.',
  ),
  'listIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'An array of integers representing list IDs that are associated with the action override. The integers are in int64 format.',
    ),
  'objectIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'An array of integers, each representing an object ID for which the action override is applicable. The integers are in int64 format.',
    ),
  'properties?': type('string[]').describe(
    'An array of strings representing the properties to be overridden in the action. Each string corresponds to a property name.',
  ),
})

export type ActionOverrideRequest = typeof ActionOverrideRequestSchema.infer

export const AppLifecycleEventSubscriptionUpsertRequestSchema = type({
  eventTypeId: type('string').describe(
    'A string representing the unique identifier for the event type that the subscription pertains to. This value corresponds to an internal event classification at HubSpot. \n\n4-1909196: App install event\n4-1916193: App uninstall event',
  ),
  properties: type('string[]').describe(
    'An array of strings specifying the properties of the event associated with the subscription.',
  ),
  subscriptionType: type("'APP_LIFECYCLE_EVENT'").describe(
    "A string indicating the type of subscription, which is 'APP_LIFECYCLE_EVENT' by default.",
  ),
})

export type AppLifecycleEventSubscriptionUpsertRequest =
  typeof AppLifecycleEventSubscriptionUpsertRequestSchema.infer

export const AssociationSubscriptionUpsertRequestSchema = type({
  actions: type(
    "'CREATE' | 'UPDATE' | 'DELETE' | 'MERGE' | 'RESTORE' | 'ASSOCIATION_ADDED' | 'ASSOCIATION_REMOVED' | 'SNAPSHOT' | 'APP_INSTALL' | 'APP_UNINSTALL' | 'ADDED_TO_LIST' | 'REMOVED_FROM_LIST' | 'GDPR_DELETE'",
  )
    .array()
    .describe(
      "An array of strings specifying the actions that trigger the subscription. Valid actions include  'ASSOCIATION_ADDED' and 'ASSOCIATION_REMOVED'.",
    ),
  associatedObjectTypeIds: type('string[]').describe(
    'An array of strings representing the type identifiers of the associated objects involved in the subscription. If present, events will only fire if the TO objectTypeId in the association is included in this array.  ',
  ),
  objectIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'An array of integers representing the unique identifiers of the objects involved in the subscription.',
    ),
  objectTypeId: type('string').describe(
    'A string representing the type identifier of the object involved in the subscription. For example "0-1" for Contacts. This corresponds to the FROM side of the association. An objectTypeId of "0-1" would match a CONTACT_TO_COMPANY association change.  ',
  ),
  portalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the unique identifier of the HubSpot portal.'),
  subscriptionType: type("'ASSOCIATION'").describe(
    "A string indicating the type of subscription, which is 'ASSOCIATION' by default.",
  ),
})

export type AssociationSubscriptionUpsertRequest =
  typeof AssociationSubscriptionUpsertRequestSchema.infer

export const BatchInputStringSchema = type({
  inputs: type('string[]').describe(
    'An array of strings to be processed. This property is required.',
  ),
})

export type BatchInputString = typeof BatchInputStringSchema.infer

export const SubscriptionBatchUpdateRequestSchema = type({
  active: type('boolean').describe('A boolean indicating whether the subscription is active.'),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier for the subscription. It is an integer.',
  ),
})

export type SubscriptionBatchUpdateRequest = typeof SubscriptionBatchUpdateRequestSchema.infer

export const BatchInputSubscriptionBatchUpdateRequestSchema = type({
  inputs: type(SubscriptionBatchUpdateRequestSchema)
    .array()
    .describe(
      'An array of SubscriptionBatchUpdateRequest objects, each representing a subscription to be updated. This property is required.',
    ),
})

export type BatchInputSubscriptionBatchUpdateRequest =
  typeof BatchInputSubscriptionBatchUpdateRequestSchema.infer

export const JournalFetchResponseSchema = type({
  currentOffset: type('string.uuid').describe(
    'The unique identifier for the current offset of the journal entry, formatted as a UUID.',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the URL will expire, in ISO 8601 format.'),
  url: type('string').describe(
    'The Pre-signed S3 URL where the journal entry can be accessed. It is a string.',
  ),
})

export type JournalFetchResponse = typeof JournalFetchResponseSchema.infer

export const BatchResponseJournalFetchResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(JournalFetchResponseSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each represented as a JournalFetchResponse object.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponseJournalFetchResponse = typeof BatchResponseJournalFetchResponseSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe('A string indicating the category of the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error condition, with each property being an array of strings.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects providing further information about the error.'),
  'id?': type('string').describe('A string that uniquely identifies the error instance.'),
  links: type({ '[string]': 'string' }).describe(
    'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
  ),
  message: type('string').describe(
    'A string containing a human-readable message describing the error.',
  ),
  status: type('string').describe('A string representing the status of the error.'),
  'subCategory?': type({}).describe(
    'An object providing more specific categorization of the error.',
  ),
}).describe('Ye olde error')

export type StandardError = typeof StandardErrorSchema.infer

export const BatchResponseJournalFetchResponseWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch process was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of standard errors that occurred during the batch process, providing details about each error.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional context or actions related to the batch process.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors that occurred during the batch process.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch request was made, in ISO 8601 format.'),
  results: type(JournalFetchResponseSchema)
    .array()
    .describe(
      'An array of journal fetch responses, each representing a result from the batch process.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch process started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch process. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponseJournalFetchResponseWithErrors =
  typeof BatchResponseJournalFetchResponseWithErrorsSchema.infer

export const SubscriptionResponseSchema = type({
  active: type('boolean').describe(
    'A boolean indicating whether the subscription is currently active.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the subscription was created, in ISO 8601 format.'),
  eventType: type
    .enumerated(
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
    )
    .describe(
      'The type of event that triggers the subscription. Valid values include various property changes, creations, deletions, merges, restores, and association changes for different HubSpot objects.',
    ),
  'eventTypeName?': type('string').describe('The name of the event type for the subscription.'),
  id: type('string').describe(
    'The unique identifier for the subscription. It is an integer formatted as int64.',
  ),
  'objectTypeId?': type('string').describe(
    'The identifier for the object type associated with the subscription. It is a string.',
  ),
  'propertyName?': type('string').describe(
    'The name of the property associated with the subscription event, if applicable.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the subscription was last updated, in ISO 8601 format.'),
})

export type SubscriptionResponse = typeof SubscriptionResponseSchema.infer

export const BatchResponseSubscriptionResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs providing additional information about the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(SubscriptionResponseSchema)
    .array()
    .describe(
      'An array containing the results of the batch operation, with each item representing an individual subscription response.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponseSubscriptionResponse = typeof BatchResponseSubscriptionResponseSchema.infer

export const BatchResponseSubscriptionResponseWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch processing was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of StandardError objects detailing any errors that occurred during the batch processing.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch request was initially made, in ISO 8601 format.'),
  results: type(SubscriptionResponseSchema)
    .array()
    .describe(
      'An array of SubscriptionResponse objects representing the results of each subscription update processed in the batch.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch processing began, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponseSubscriptionResponseWithErrors =
  typeof BatchResponseSubscriptionResponseWithErrorsSchema.infer

export const SubscriptionResponse1Schema = type({
  'actionOverrides?': type({ '[string]': ActionOverrideRequestSchema }).describe(
    'An object containing action overrides, where each key is an action and the value is an ActionOverrideRequest object.',
  ),
  actions: type(
    "'CREATE' | 'UPDATE' | 'DELETE' | 'MERGE' | 'RESTORE' | 'ASSOCIATION_ADDED' | 'ASSOCIATION_REMOVED' | 'SNAPSHOT' | 'APP_INSTALL' | 'APP_UNINSTALL' | 'ADDED_TO_LIST' | 'REMOVED_FROM_LIST' | 'GDPR_DELETE'",
  )
    .array()
    .describe(
      "A list of actions that trigger the subscription. Possible values include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE', 'ASSOCIATION_ADDED', 'ASSOCIATION_REMOVED', 'SNAPSHOT', 'APP_INSTALL', 'APP_UNINSTALL', 'ADDED_TO_LIST', 'REMOVED_FROM_LIST', and 'GDPR_DELETE'.",
    ),
  appId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier for the app associated with the subscription. It is an integer formatted as int64.',
    ),
  'associatedObjectTypeIds?': type('string[]').describe(
    'A list of associated object type IDs. Each ID is a string.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the subscription was created, in ISO 8601 format.'),
  'createdBy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the user who created the subscription. It is an integer formatted as int64.',
    ),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the subscription was deleted, in ISO 8601 format, if applicable.',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the subscription. It is an integer formatted as int64.'),
  'listIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'A list of list IDs associated with the subscription. Each ID is an integer formatted as int64.',
    ),
  'objectIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'A list of object IDs associated with the subscription. Each ID is an integer formatted as int64.',
    ),
  objectTypeId: type('string').describe(
    'The identifier for the object type associated with the subscription. It is a string.',
  ),
  'portalId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier for the portal associated with the subscription. It is an integer formatted as int64.',
    ),
  'properties?': type('string[]').describe(
    'A list of property names associated with the subscription. Each property is a string.',
  ),
  subscriptionType: type(
    "'APP_LIFECYCLE_EVENT' | 'ASSOCIATION' | 'EVENT' | 'GDPR_PRIVACY_DELETION' | 'LIST_MEMBERSHIP' | 'OBJECT'",
  ).describe(
    "The type of subscription, which can be one of the following: 'OBJECT', 'ASSOCIATION', 'EVENT', 'APP_LIFECYCLE_EVENT', 'LIST_MEMBERSHIP', or 'GDPR_PRIVACY_DELETION'.",
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the subscription was last updated, in ISO 8601 format.'),
})

export type SubscriptionResponse1 = typeof SubscriptionResponse1Schema.infer

export const CollectionResponseSubscriptionResponseNoPagingSchema = type({
  results: type(SubscriptionResponse1Schema)
    .array()
    .describe(
      "An array of SubscriptionResponse objects, each representing a subscription's details such as actions, appId, createdAt, and other relevant properties.",
    ),
})

export type CollectionResponseSubscriptionResponseNoPaging =
  typeof CollectionResponseSubscriptionResponseNoPagingSchema.infer

export const ConditionSchema = type({
  filterType: type("'CRM_OBJECT_PROPERTY'").describe(
    "A string indicating the type of filter being applied. Valid value is 'CRM_OBJECT_PROPERTY'.",
  ),
  operator: type(
    "'CONTAINS' | 'ENDS_WITH' | 'EQ' | 'GT' | 'GTE' | 'IN' | 'IS_EMPTY' | 'IS_NOT_EMPTY' | 'LT' | 'LTE' | 'N_EQ' | 'NOT_IN' | 'STARTS_WITH'",
  ).describe(
    "A string specifying the operation to be performed in the condition. Valid values include 'EQ', 'N_EQ', 'LT', 'GT', 'LTE', 'GTE', 'CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'IS_EMPTY', and 'IS_NOT_EMPTY'.",
  ),
  property: type('string').describe(
    'A string representing the specific property of the CRM object that the condition applies to.',
  ),
  'value?': type('string').describe(
    'A string representing the value to be compared against the specified property when using single-value operators.',
  ),
  'values?': type('string[]').describe(
    "An array of strings used to specify multiple values for comparison when using operators that support multiple values, such as 'IN' or 'NOT_IN'.",
  ),
})

export type Condition = typeof ConditionSchema.infer

export const CrmObjectSnapshotRequestSchema = type({
  objectId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the unique identifier of the CRM object for which the snapshot is requested.',
    ),
  objectTypeId: type('string').describe(
    'A string representing the type identifier of the CRM object, specifying what kind of object it is within HubSpot.',
  ),
  portalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the unique identifier of the HubSpot account (portal) where the CRM object resides.',
    ),
  properties: type('string[]').describe(
    'An array of strings, each representing a property of the CRM object that should be included in the snapshot.',
  ),
})

export type CrmObjectSnapshotRequest = typeof CrmObjectSnapshotRequestSchema.infer

export const CrmObjectSnapshotBatchRequestSchema = type({
  snapshotRequests: type(CrmObjectSnapshotRequestSchema)
    .array()
    .describe(
      'An array of CrmObjectSnapshotRequest objects, each representing a request to create a snapshot for a specific CRM object. This property is required.',
    ),
})

export type CrmObjectSnapshotBatchRequest = typeof CrmObjectSnapshotBatchRequestSchema.infer

export const CrmObjectSnapshotResponseSchema = type({
  objectId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the unique identifier of the CRM object for which the snapshot is taken.',
    ),
  objectTypeId: type('string').describe(
    'A string indicating the type of the CRM object, such as contact, company, or deal.',
  ),
  portalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the unique identifier of the HubSpot portal associated with the CRM object.',
    ),
  snapshotStatusId: type('string.uuid').describe(
    'A UUID string representing the status identifier of the snapshot request, indicating the current state of the snapshot process.',
  ),
})

export type CrmObjectSnapshotResponse = typeof CrmObjectSnapshotResponseSchema.infer

export const CrmObjectSnapshotBatchResponseSchema = type({
  snapshotResponses: type(CrmObjectSnapshotResponseSchema)
    .array()
    .describe(
      'An array of CrmObjectSnapshotResponse objects, each representing the result of a snapshot operation for a specific CRM object. This property is required.',
    ),
})

export type CrmObjectSnapshotBatchResponse = typeof CrmObjectSnapshotBatchResponseSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const FilterSchema = type({
  conditions: type(ConditionSchema)
    .array()
    .describe(
      'An array of conditions that define the criteria for the filter. Each condition specifies a property, an operator, and optionally a value or values.',
    ),
}).describe(
  'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
)

export type Filter = typeof FilterSchema.infer

export const FilterCreateRequestSchema = type({
  filter: FilterSchema,
  subscriptionId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier of the subscription to which the filter will be applied. It is an integer formatted as int64.',
    ),
})

export type FilterCreateRequest = typeof FilterCreateRequestSchema.infer

export const FilterCreateResponseSchema = type({
  filterId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the created filter. It is an integer formatted as int64.'),
})

export type FilterCreateResponse = typeof FilterCreateResponseSchema.infer

export const FilterResponseSchema = type({
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A Unix timestamp in milliseconds indicating when the filter was created.'),
  filter: FilterSchema,
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the filter. It is an integer in int64 format.'),
})

export type FilterResponse = typeof FilterResponseSchema.infer

export const GdprPrivacyDeletionSubscriptionUpsertRequestSchema = type({
  actions: type(
    "'CREATE' | 'UPDATE' | 'DELETE' | 'MERGE' | 'RESTORE' | 'ASSOCIATION_ADDED' | 'ASSOCIATION_REMOVED' | 'SNAPSHOT' | 'APP_INSTALL' | 'APP_UNINSTALL' | 'ADDED_TO_LIST' | 'REMOVED_FROM_LIST' | 'GDPR_DELETE'",
  )
    .array()
    .describe(
      "An array of strings specifying the actions that trigger the subscription. Valid action is 'GDPR_DELETE'. ",
    ),
  objectTypeId: type('string').describe(
    'A string representing the unique identifier for the type of object associated with the subscription.',
  ),
  portalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the unique identifier for the HubSpot portal that is being listened to for changes. ',
    ),
  subscriptionType: type("'GDPR_PRIVACY_DELETION'").describe(
    'A string indicating the type of subscription. GDPR_PRIVACY_DELETION is the only valid option for GdprPrivacyDeletionSubscriptionUpsertRequest. ',
  ),
})

export type GdprPrivacyDeletionSubscriptionUpsertRequest =
  typeof GdprPrivacyDeletionSubscriptionUpsertRequestSchema.infer

export const ListMembershipSubscriptionUpsertRequestSchema = type({
  actions: type(
    "'CREATE' | 'UPDATE' | 'DELETE' | 'MERGE' | 'RESTORE' | 'ASSOCIATION_ADDED' | 'ASSOCIATION_REMOVED' | 'SNAPSHOT' | 'APP_INSTALL' | 'APP_UNINSTALL' | 'ADDED_TO_LIST' | 'REMOVED_FROM_LIST' | 'GDPR_DELETE'",
  )
    .array()
    .describe(
      "An array of strings specifying the actions that trigger the subscription. Valid actions include 'ADDED_TO_LIST', and 'REMOVED_FROM_LIST'",
    ),
  listIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'An array of integers representing the IDs of the lists involved in the subscription. Empty means listen to all lists.',
    ),
  objectIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'An array of integers representing the IDs of the objects associated with the subscription. Empty means listen to all objectsIds.',
    ),
  portalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the ID of the portal where the subscription is being managed.',
    ),
  subscriptionType: type("'LIST_MEMBERSHIP'").describe(
    "A string indicating the type of subscription. The default and only valid value is 'LIST_MEMBERSHIP'.",
  ),
})

export type ListMembershipSubscriptionUpsertRequest =
  typeof ListMembershipSubscriptionUpsertRequestSchema.infer

export const ObjectSubscriptionUpsertRequestSchema = type({
  actions: type(
    "'CREATE' | 'UPDATE' | 'DELETE' | 'MERGE' | 'RESTORE' | 'ASSOCIATION_ADDED' | 'ASSOCIATION_REMOVED' | 'SNAPSHOT' | 'APP_INSTALL' | 'APP_UNINSTALL' | 'ADDED_TO_LIST' | 'REMOVED_FROM_LIST' | 'GDPR_DELETE'",
  )
    .array()
    .describe(
      "An array of strings specifying the actions that trigger the subscription. Valid actions include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE'.",
    ),
  objectIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'An array of integers representing the IDs of the objects involved in the subscription. Empty means listen to all objectIds.',
    ),
  objectTypeId: type('string').describe(
    'A string that identifies the type of object for which the subscription is being created or updated. For example "0-1" for contacts.',
  ),
  portalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the portal ID associated with the subscription.'),
  properties: type('string[]').describe(
    'An array of strings listing the properties of the objects that are relevant to the subscription. Empty means listen to all properties.',
  ),
  subscriptionType: type("'OBJECT'").describe(
    "A string indicating the type of subscription. The default and only valid value is 'OBJECT'.",
  ),
})

export type ObjectSubscriptionUpsertRequest = typeof ObjectSubscriptionUpsertRequestSchema.infer

export const ThrottlingSettingsSchema = type({
  maxConcurrentRequests: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The maximum number of concurrent requests allowed. This is an integer value.'),
})

export type ThrottlingSettings = typeof ThrottlingSettingsSchema.infer

export const SettingsChangeRequestSchema = type({
  targetUrl: type('string').describe(
    'The URL to which webhook events will be sent. It is a string.',
  ),
  throttling: ThrottlingSettingsSchema,
})

export type SettingsChangeRequest = typeof SettingsChangeRequestSchema.infer

export const SettingsResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the webhook settings were created, in ISO 8601 format.'),
  targetUrl: type('string').describe(
    'The URL to which the webhook events will be sent. It is a string.',
  ),
  throttling: ThrottlingSettingsSchema,
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the webhook settings were last updated, in ISO 8601 format.'),
})

export type SettingsResponse = typeof SettingsResponseSchema.infer

export const SnapshotStatusResponseSchema = type({
  'completedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The timestamp indicating when the snapshot operation was completed, represented as a Unix timestamp in milliseconds.',
    ),
  'errorCode?': type(
    "'INTERNAL_ERROR' | 'PERMISSION_DENIED' | 'TIMEOUT' | 'VALIDATION_ERROR'",
  ).describe(
    "A code representing the error that occurred, if any. Possible values are 'TIMEOUT', 'VALIDATION_ERROR', 'INTERNAL_ERROR', and 'PERMISSION_DENIED'.",
  ),
  id: type('string.uuid').describe(
    'The unique identifier for the snapshot operation, represented as a UUID.',
  ),
  initiatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The timestamp indicating when the snapshot operation was initiated, represented as a Unix timestamp in milliseconds.',
    ),
  'message?': type('string').describe(
    'A descriptive message providing additional information about the snapshot operation or error.',
  ),
  status: type("'EXPIRED' | 'FAILED' | 'IN_PROGRESS' | 'PENDING' | 'SUCCESS'").describe(
    "The current status of the snapshot. Valid values include 'PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED', and 'EXPIRED'.",
  ),
})

export type SnapshotStatusResponse = typeof SnapshotStatusResponseSchema.infer

export const SubscriptionCreateRequestSchema = type({
  active: type('boolean').describe('A boolean indicating whether the subscription is active.'),
  eventType: type
    .enumerated(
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
    )
    .describe(
      'A string representing the type of event to subscribe to. Valid values include various property changes, creations, deletions, merges, restorations, association changes, and event completions.',
    ),
  'eventTypeName?': type('string').describe(
    'A string providing a human-readable name for the event type.',
  ),
  'objectTypeId?': type('string').describe(
    'A string representing the ID of the object type associated with the subscription.',
  ),
  'propertyName?': type('string').describe(
    'A string indicating the specific property name related to the event type, if applicable.',
  ),
})

export type SubscriptionCreateRequest = typeof SubscriptionCreateRequestSchema.infer

export const SubscriptionListResponseSchema = type({
  results: type(SubscriptionResponseSchema)
    .array()
    .describe(
      "An array of subscription responses, each detailing a specific subscription's properties and status.",
    ),
})

export type SubscriptionListResponse = typeof SubscriptionListResponseSchema.infer

export const SubscriptionPatchRequestSchema = type({
  'active?': type('boolean').describe(
    'A boolean indicating whether the subscription is active. If true, the subscription is active; if false, it is inactive.',
  ),
  'enabled?': 'boolean',
})

export type SubscriptionPatchRequest = typeof SubscriptionPatchRequestSchema.infer

export const SubscriptionUpsertRequestSchema = type(
  type(
    type(
      type(ObjectSubscriptionUpsertRequestSchema).or(AssociationSubscriptionUpsertRequestSchema),
    ).or(AppLifecycleEventSubscriptionUpsertRequestSchema),
  ).or(ListMembershipSubscriptionUpsertRequestSchema),
).or(GdprPrivacyDeletionSubscriptionUpsertRequestSchema)

export type SubscriptionUpsertRequest = typeof SubscriptionUpsertRequestSchema.infer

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
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SettingsResponseSchema['~standard'] },
})

export const putAppWebhooks202609AppIdSettingsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': SettingsChangeRequestSchema['~standard'] },
  response: { '~standard': SettingsResponseSchema['~standard'] },
})

export const deleteAppWebhooks202609AppIdSettingsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getAppWebhooks202609AppIdSubscriptionsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SubscriptionListResponseSchema['~standard'] },
})

export const postAppWebhooks202609AppIdSubscriptionsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': SubscriptionCreateRequestSchema['~standard'] },
  response: { '~standard': SubscriptionResponseSchema['~standard'] },
})

export const postAppWebhooks202609AppIdSubscriptionsBatchUpdateHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': BatchInputSubscriptionBatchUpdateRequestSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseSubscriptionResponseSchema).or(
      BatchResponseSubscriptionResponseWithErrorsSchema,
    )['~standard'],
  },
})

export const getAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      subscriptionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SubscriptionResponseSchema['~standard'] },
})

export const deleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      subscriptionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchAppWebhooks202609AppIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      subscriptionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': SubscriptionPatchRequestSchema['~standard'] },
  response: { '~standard': SubscriptionResponseSchema['~standard'] },
})

export const getWebhooksJournalJournalLocal202609BatchEarliestCountHandler = defineHandler({
  param: {
    '~standard': type({
      count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BatchResponseJournalFetchResponseSchema['~standard'] },
})

export const getWebhooksJournalJournalLocal202609BatchLatestCountHandler = defineHandler({
  param: {
    '~standard': type({
      count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BatchResponseJournalFetchResponseSchema['~standard'] },
})

export const postWebhooksJournalJournalLocal202609BatchReadHandler = defineHandler({
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': BatchInputStringSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseJournalFetchResponseSchema).or(
      BatchResponseJournalFetchResponseWithErrorsSchema,
    )['~standard'],
  },
})

export const getWebhooksJournalJournalLocal202609BatchOffsetNextCountHandler = defineHandler({
  param: {
    '~standard': type({
      count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      offset: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BatchResponseJournalFetchResponseSchema['~standard'] },
})

export const getWebhooksJournalJournalLocal202609EarliestHandler = defineHandler({
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': JournalFetchResponseSchema['~standard'] },
})

export const getWebhooksJournalJournalLocal202609LatestHandler = defineHandler({
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': JournalFetchResponseSchema['~standard'] },
})

export const getWebhooksJournalJournalLocal202609OffsetOffsetNextHandler = defineHandler({
  param: { '~standard': type({ offset: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': JournalFetchResponseSchema['~standard'] },
})

export const getWebhooksJournalJournalLocal202609StatusStatusIdHandler = defineHandler({
  param: { '~standard': type({ statusId: 'string.uuid' })['~standard'] },
  response: { '~standard': SnapshotStatusResponseSchema['~standard'] },
})

export const getWebhooksJournalJournal202609BatchEarliestCountHandler = defineHandler({
  param: {
    '~standard': type({
      count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BatchResponseJournalFetchResponseSchema['~standard'] },
})

export const getWebhooksJournalJournal202609BatchLatestCountHandler = defineHandler({
  param: {
    '~standard': type({
      count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BatchResponseJournalFetchResponseSchema['~standard'] },
})

export const postWebhooksJournalJournal202609BatchReadHandler = defineHandler({
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': BatchInputStringSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseJournalFetchResponseSchema).or(
      BatchResponseJournalFetchResponseWithErrorsSchema,
    )['~standard'],
  },
})

export const getWebhooksJournalJournal202609BatchOffsetNextCountHandler = defineHandler({
  param: {
    '~standard': type({
      count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      offset: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BatchResponseJournalFetchResponseSchema['~standard'] },
})

export const getWebhooksJournalJournal202609EarliestHandler = defineHandler({
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': JournalFetchResponseSchema['~standard'] },
})

export const getWebhooksJournalJournal202609LatestHandler = defineHandler({
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': JournalFetchResponseSchema['~standard'] },
})

export const getWebhooksJournalJournal202609OffsetOffsetNextHandler = defineHandler({
  param: { '~standard': type({ offset: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'installPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': JournalFetchResponseSchema['~standard'] },
})

export const getWebhooksJournalJournal202609StatusStatusIdHandler = defineHandler({
  param: { '~standard': type({ statusId: 'string.uuid' })['~standard'] },
  response: { '~standard': SnapshotStatusResponseSchema['~standard'] },
})

export const postWebhooksJournalSnapshots202609CrmHandler = defineHandler({
  json: { '~standard': CrmObjectSnapshotBatchRequestSchema['~standard'] },
  response: { '~standard': CrmObjectSnapshotBatchResponseSchema['~standard'] },
})

export const getWebhooksJournalSubscriptions202609Handler = defineHandler({
  response: { '~standard': CollectionResponseSubscriptionResponseNoPagingSchema['~standard'] },
})

export const postWebhooksJournalSubscriptions202609Handler = defineHandler({
  json: { '~standard': SubscriptionUpsertRequestSchema['~standard'] },
  response: { '~standard': SubscriptionResponse1Schema['~standard'] },
})

export const postWebhooksJournalSubscriptions202609FiltersHandler = defineHandler({
  json: { '~standard': FilterCreateRequestSchema['~standard'] },
  response: { '~standard': FilterCreateResponseSchema['~standard'] },
})

export const getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        subscriptionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    response: { '~standard': type(FilterResponseSchema).array()['~standard'] },
  })

export const getWebhooksJournalSubscriptions202609FiltersFilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      filterId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': FilterResponseSchema['~standard'] },
})

export const deleteWebhooksJournalSubscriptions202609FiltersFilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      filterId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const deleteWebhooksJournalSubscriptions202609PortalsPortalIdHandler = defineHandler({
  param: {
    '~standard': type({
      portalId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getWebhooksJournalSubscriptions202609SubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': SubscriptionResponse1Schema['~standard'] },
})

export const deleteWebhooksJournalSubscriptions202609SubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({
      subscriptionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})
