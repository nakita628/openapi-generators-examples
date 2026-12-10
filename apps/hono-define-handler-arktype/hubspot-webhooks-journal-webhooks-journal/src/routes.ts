import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActionOverrideRequestSchema = type({
  'associatedObjectTypeIds?': type('string[]').describe(
    'An array of strings representing the IDs of the associated object types involved in the action.',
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
      'An array of integers (int64 format) representing the IDs of the lists involved in the action.',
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
      'An array of integers (int64 format) representing the IDs of the objects involved in the action.',
    ),
  'properties?': type('string[]').describe(
    'An array of strings representing the properties to be overridden or specified for the action.',
  ),
})

export type ActionOverrideRequest = typeof ActionOverrideRequestSchema.infer

export const AppLifecycleEventSubscriptionUpsertRequestSchema = type({
  eventTypeId: type('string').describe(
    'A string representing the unique identifier for the event type that the subscription is related to.',
  ),
  properties: type('string[]').describe(
    'An array of strings specifying the properties associated with the event type that should be included in the subscription.',
  ),
  subscriptionType: type("'APP_LIFECYCLE_EVENT'").describe(
    "A string indicating the type of subscription, which is 'APP_LIFECYCLE_EVENT' by default.",
  ),
})

export type AppLifecycleEventSubscriptionUpsertRequest =
  typeof AppLifecycleEventSubscriptionUpsertRequestSchema.infer

export const AssociationSubscriptionUpsertRequestSchema = type({
  actions: type(
    "'CREATE' | 'UPDATE' | 'DELETE' | 'MERGE' | 'RESTORE' | 'MERGE_REVERT' | 'ASSOCIATION_ADDED' | 'ASSOCIATION_REMOVED' | 'SNAPSHOT' | 'APP_INSTALL' | 'APP_UNINSTALL' | 'ADDED_TO_LIST' | 'REMOVED_FROM_LIST' | 'GDPR_DELETE'",
  )
    .array()
    .describe('The actions to track: `ASSOCIATION_ADDED` or `ASSOCIATION_REMOVED`.'),
  associatedObjectTypeIds: type('string[]').describe(
    'An array of strings representing the type identifiers of the associated objects in the subscription.',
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
      'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
    ),
  objectTypeId: type('string').describe(
    'A string representing the type identifier of the object involved in the subscription.',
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
    "A string indicating the type of subscription, which is 'ASSOCIATION' for this component.",
  ),
})

export type AssociationSubscriptionUpsertRequest =
  typeof AssociationSubscriptionUpsertRequestSchema.infer

export const BatchInputStringSchema = type({
  inputs: type('string[]').describe(
    "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
  ),
})

export type BatchInputString = typeof BatchInputStringSchema.infer

export const JournalFetchResponseSchema = type({
  currentOffset: type('string.uuid').describe(
    'A UUID string indicating the current offset for pagination purposes.',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the URL will expire, in ISO 8601 format.'),
  url: type('string').describe(
    "A temporary, pre-signed URL for downloading this entry's JSON file. Request it without an `Authorization` header.",
  ),
})

export type JournalFetchResponse = typeof JournalFetchResponseSchema.infer

export const BatchResponseJournalFetchResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional resources or information related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(JournalFetchResponseSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each represented by a JournalFetchResponse object.',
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
    'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects that provide further information about the error.'),
  'id?': type('string').describe('A string that uniquely identifies this error instance.'),
  links: type({ '[string]': 'string' }).describe(
    'An object mapping link names to associated URIs that provide documentation or remediation steps related to the error.',
  ),
  message: type('string').describe(
    'A string containing a human-readable message describing the error.',
  ),
  status: type('string').describe('A string representing the status of the error.'),
  'subCategory?': type({}).describe(
    'An object providing more specific details about the error category.',
  ),
}).describe('Ye olde error')

export type StandardError = typeof StandardErrorSchema.infer

export const BatchResponseJournalFetchResponseWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of standard errors, detailing any issues encountered during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(JournalFetchResponseSchema)
    .array()
    .describe('An array of journal fetch responses, each representing a successful fetch attempt.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponseJournalFetchResponseWithErrors =
  typeof BatchResponseJournalFetchResponseWithErrorsSchema.infer

export const SubscriptionResponseSchema = type({
  'actionOverrides?': type({ '[string]': ActionOverrideRequestSchema }).describe(
    'An object containing overrides for actions, where each key is an action and the value is an ActionOverrideRequest object.',
  ),
  actions: type(
    "'CREATE' | 'UPDATE' | 'DELETE' | 'MERGE' | 'RESTORE' | 'MERGE_REVERT' | 'ASSOCIATION_ADDED' | 'ASSOCIATION_REMOVED' | 'SNAPSHOT' | 'APP_INSTALL' | 'APP_UNINSTALL' | 'ADDED_TO_LIST' | 'REMOVED_FROM_LIST' | 'GDPR_DELETE'",
  )
    .array()
    .describe(
      "An array of actions associated with the subscription. Valid actions include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE', 'ASSOCIATION_ADDED', 'ASSOCIATION_REMOVED', 'SNAPSHOT', 'APP_INSTALL', 'APP_UNINSTALL', 'ADDED_TO_LIST', 'REMOVED_FROM_LIST', and 'GDPR_DELETE'.",
    ),
  appId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier for the app associated with the subscription, represented as an integer.',
    ),
  'associatedObjectTypeIds?': type('string[]').describe(
    'An array of strings representing the IDs of associated object types.',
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
      'The unique identifier of the user who created the subscription, represented as an integer.',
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
    .describe('The unique identifier for the subscription, represented as an integer.'),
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
      'An array of integers representing the IDs of lists associated with the subscription.',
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
      'An array of integers representing the IDs of objects associated with the subscription.',
    ),
  objectTypeId: type('string').describe(
    'The identifier for the type of object associated with the subscription, represented as a string.',
  ),
  'portalId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier for the portal associated with the subscription, represented as an integer.',
    ),
  'properties?': type('string[]').describe(
    'An array of strings representing the properties associated with the subscription.',
  ),
  subscriptionType: type(
    "'APP_LIFECYCLE_EVENT' | 'ASSOCIATION' | 'EVENT' | 'GDPR_PRIVACY_DELETION' | 'LIST_MEMBERSHIP' | 'OBJECT'",
  ).describe(
    "The type of subscription, indicating the nature of events it pertains to. Valid values include 'OBJECT', 'ASSOCIATION', 'EVENT', 'APP_LIFECYCLE_EVENT', 'LIST_MEMBERSHIP', and 'GDPR_PRIVACY_DELETION'.",
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the subscription was last updated, in ISO 8601 format.'),
})

export type SubscriptionResponse = typeof SubscriptionResponseSchema.infer

export const CollectionResponseSubscriptionResponseNoPagingSchema = type({
  results: type(SubscriptionResponseSchema)
    .array()
    .describe(
      'An array of subscription responses, where each item contains details about a specific subscription. Each item follows the SubscriptionResponse schema.',
    ),
})

export type CollectionResponseSubscriptionResponseNoPaging =
  typeof CollectionResponseSubscriptionResponseNoPagingSchema.infer

export const ConditionSchema = type({
  filterType: type("'CRM_OBJECT_PROPERTY'").describe(
    "A string indicating the type of filter applied. Valid value is 'CRM_OBJECT_PROPERTY'.",
  ),
  operator: type(
    "'CONTAINS' | 'ENDS_WITH' | 'EQ' | 'GT' | 'GTE' | 'IN' | 'IS_EMPTY' | 'IS_NOT_EMPTY' | 'LT' | 'LTE' | 'N_EQ' | 'NOT_IN' | 'STARTS_WITH'",
  ).describe(
    "A string specifying the operation used for comparison. Valid values include 'EQ', 'N_EQ', 'LT', 'GT', 'LTE', 'GTE', 'CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'IS_EMPTY', and 'IS_NOT_EMPTY'.",
  ),
  property: type('string').describe(
    'A string representing the property name that the condition is evaluating.',
  ),
  'value?': type('string').describe(
    'A string representing the value to compare against the specified property using the defined operator.',
  ),
  'values?': type('string[]').describe(
    "An array of strings containing multiple values for comparison when using operators like 'IN' or 'NOT_IN'.",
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
    .describe('An integer representing the unique identifier of the CRM object.'),
  objectTypeId: type('string').describe(
    'A string representing the type identifier of the CRM object.',
  ),
  portalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the unique identifier of the HubSpot portal.'),
  properties: type('string[]').describe(
    'An array of strings specifying the properties of the CRM object to include in the snapshot.',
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
      'An integer representing the unique identifier of the CRM object for which the snapshot was taken. It is in int64 format.',
    ),
  objectTypeId: type('string').describe(
    'A string representing the type identifier of the CRM object involved in the snapshot.',
  ),
  portalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the unique identifier of the HubSpot portal associated with the CRM object snapshot. It is in int64 format.',
    ),
  snapshotStatusId: type('string.uuid').describe(
    'The ID for tracking this snapshot. Pass it to the status endpoint to check progress.',
  ),
})

export type CrmObjectSnapshotResponse = typeof CrmObjectSnapshotResponseSchema.infer

export const CrmObjectSnapshotBatchResponseSchema = type({
  snapshotResponses: type(CrmObjectSnapshotResponseSchema)
    .array()
    .describe(
      'An array of responses for each CRM object snapshot request. Each item in the array is a CrmObjectSnapshotResponse object, detailing the outcome of a single snapshot request.',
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
      'The conditions that define the filter. An event matches the filter only if it matches every condition.',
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
      'An integer representing the unique identifier of the subscription to which the filter will be applied. It is required and uses the int64 format.',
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
    .describe('The unique identifier for the created filter. It is an integer in int64 format.'),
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
    .describe('The unique identifier for the filter, represented as a 64-bit integer.'),
})

export type FilterResponse = typeof FilterResponseSchema.infer

export const GdprPrivacyDeletionSubscriptionUpsertRequestSchema = type({
  actions: type(
    "'CREATE' | 'UPDATE' | 'DELETE' | 'MERGE' | 'RESTORE' | 'MERGE_REVERT' | 'ASSOCIATION_ADDED' | 'ASSOCIATION_REMOVED' | 'SNAPSHOT' | 'APP_INSTALL' | 'APP_UNINSTALL' | 'ADDED_TO_LIST' | 'REMOVED_FROM_LIST' | 'GDPR_DELETE'",
  )
    .array()
    .describe('The actions to track. The only valid action is `GDPR_DELETE`.'),
  objectTypeId: type('string').describe(
    'A string representing the unique identifier for the object type associated with the subscription.',
  ),
  portalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the HubSpot portal, represented as a 64-bit integer.'),
  subscriptionType: type("'GDPR_PRIVACY_DELETION'").describe(
    "The type of subscription, which is fixed as 'GDPR_PRIVACY_DELETION'.",
  ),
})

export type GdprPrivacyDeletionSubscriptionUpsertRequest =
  typeof GdprPrivacyDeletionSubscriptionUpsertRequestSchema.infer

export const ListMembershipSubscriptionUpsertRequestSchema = type({
  actions: type(
    "'CREATE' | 'UPDATE' | 'DELETE' | 'MERGE' | 'RESTORE' | 'MERGE_REVERT' | 'ASSOCIATION_ADDED' | 'ASSOCIATION_REMOVED' | 'SNAPSHOT' | 'APP_INSTALL' | 'APP_UNINSTALL' | 'ADDED_TO_LIST' | 'REMOVED_FROM_LIST' | 'GDPR_DELETE'",
  )
    .array()
    .describe('The actions to track: `ADDED_TO_LIST` or `REMOVED_FROM_LIST`.'),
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
    .describe('The IDs of the lists to track. Use an empty array to track all lists.'),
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
    .describe('The IDs of specific records to track. Use an empty array to track all records.'),
  portalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the unique identifier of the portal in which the subscription is being managed.',
    ),
  subscriptionType: type("'LIST_MEMBERSHIP'").describe(
    "A string indicating the type of subscription. The default and only valid value is 'LIST_MEMBERSHIP'.",
  ),
})

export type ListMembershipSubscriptionUpsertRequest =
  typeof ListMembershipSubscriptionUpsertRequestSchema.infer

export const ObjectSubscriptionUpsertRequestSchema = type({
  actions: type(
    "'CREATE' | 'UPDATE' | 'DELETE' | 'MERGE' | 'RESTORE' | 'MERGE_REVERT' | 'ASSOCIATION_ADDED' | 'ASSOCIATION_REMOVED' | 'SNAPSHOT' | 'APP_INSTALL' | 'APP_UNINSTALL' | 'ADDED_TO_LIST' | 'REMOVED_FROM_LIST' | 'GDPR_DELETE'",
  )
    .array()
    .describe('The actions to track: `CREATE`, `UPDATE`, `DELETE`, `MERGE`, or `RESTORE`.'),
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
      'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
    ),
  objectTypeId: type('string').describe(
    'A string representing the unique identifier of the object type for which the subscription is being created or updated.',
  ),
  portalId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the unique identifier of the HubSpot portal.'),
  properties: type('string[]').describe(
    'The properties to track. When set, updates are only recorded if one of these properties changed. Use an empty array to track all properties.',
  ),
  subscriptionType: type("'OBJECT'").describe(
    "A string indicating the type of subscription, which is always 'OBJECT' for this request.",
  ),
})

export type ObjectSubscriptionUpsertRequest = typeof ObjectSubscriptionUpsertRequestSchema.infer

export const SnapshotStatusResponseSchema = type({
  'completedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the snapshot finished, in milliseconds since the Unix epoch. Absent until the snapshot finishes.',
    ),
  'errorCode?': type(
    "'INTERNAL_ERROR' | 'PERMISSION_DENIED' | 'TIMEOUT' | 'VALIDATION_ERROR'",
  ).describe(
    "An optional code indicating the error that occurred, if any. Possible values are 'TIMEOUT', 'VALIDATION_ERROR', 'INTERNAL_ERROR', and 'PERMISSION_DENIED'.",
  ),
  id: type('string.uuid').describe('A unique identifier for the snapshot, represented as a UUID.'),
  initiatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When the snapshot was requested, in milliseconds since the Unix epoch.'),
  'message?': type('string').describe(
    'A descriptive message providing additional information about the snapshot status or error.',
  ),
  status: type("'EXPIRED' | 'FAILED' | 'IN_PROGRESS' | 'PENDING' | 'SUCCESS'").describe(
    'The current status of the snapshot: `PENDING`, `IN_PROGRESS`, `SUCCESS`, `FAILED`, or `EXPIRED`.',
  ),
})

export type SnapshotStatusResponse = typeof SnapshotStatusResponseSchema.infer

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
  response: { '~standard': SubscriptionResponseSchema['~standard'] },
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
  response: { '~standard': SubscriptionResponseSchema['~standard'] },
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
