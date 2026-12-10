import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ActionOverrideRequestSchema = Type.Object(
  {
    associatedObjectTypeIds: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings representing the IDs of the associated object types involved in the action.',
        examples: [null],
      }),
    ),
    listIds: Type.Optional(
      Type.Array(Type.Integer({ examples: [null] }), {
        description:
          'An array of integers (int64 format) representing the IDs of the lists involved in the action.',
        examples: [null],
      }),
    ),
    objectIds: Type.Optional(
      Type.Array(Type.Integer({ examples: [null] }), {
        description:
          'An array of integers (int64 format) representing the IDs of the objects involved in the action.',
        examples: [null],
      }),
    ),
    properties: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings representing the properties to be overridden or specified for the action.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ActionOverrideRequest', examples: [null] },
)

export type ActionOverrideRequest = Static<typeof ActionOverrideRequestSchema>

export const AppLifecycleEventSubscriptionUpsertRequestSchema = Type.Object(
  {
    eventTypeId: Type.String({
      description:
        'A string representing the unique identifier for the event type that the subscription is related to.',
      examples: [null],
    }),
    properties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings specifying the properties associated with the event type that should be included in the subscription.',
      examples: [null],
    }),
    subscriptionType: Type.Optional(
      Type.Literal('APP_LIFECYCLE_EVENT', {
        description:
          "A string indicating the type of subscription, which is 'APP_LIFECYCLE_EVENT' by default.",
        examples: [null],
        default: 'APP_LIFECYCLE_EVENT',
      }),
    ),
  },
  { ref: 'AppLifecycleEventSubscriptionUpsertRequest', examples: [null] },
)

export type AppLifecycleEventSubscriptionUpsertRequest = Static<
  typeof AppLifecycleEventSubscriptionUpsertRequestSchema
>

export const AssociationSubscriptionUpsertRequestSchema = Type.Object(
  {
    actions: Type.Array(
      Type.Union(
        [
          Type.Literal('CREATE'),
          Type.Literal('UPDATE'),
          Type.Literal('DELETE'),
          Type.Literal('MERGE'),
          Type.Literal('RESTORE'),
          Type.Literal('MERGE_REVERT'),
          Type.Literal('ASSOCIATION_ADDED'),
          Type.Literal('ASSOCIATION_REMOVED'),
          Type.Literal('SNAPSHOT'),
          Type.Literal('APP_INSTALL'),
          Type.Literal('APP_UNINSTALL'),
          Type.Literal('ADDED_TO_LIST'),
          Type.Literal('REMOVED_FROM_LIST'),
          Type.Literal('GDPR_DELETE'),
        ],
        { examples: [null] },
      ),
      {
        description: 'The actions to track: `ASSOCIATION_ADDED` or `ASSOCIATION_REMOVED`.',
        examples: [null],
      },
    ),
    associatedObjectTypeIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the type identifiers of the associated objects in the subscription.',
      examples: [null],
    }),
    objectIds: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'A string representing the type identifier of the object involved in the subscription.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description: 'An integer representing the unique identifier of the HubSpot portal.',
      examples: [null],
    }),
    subscriptionType: Type.Optional(
      Type.Literal('ASSOCIATION', {
        description:
          "A string indicating the type of subscription, which is 'ASSOCIATION' for this component.",
        examples: [null],
        default: 'ASSOCIATION',
      }),
    ),
  },
  { ref: 'AssociationSubscriptionUpsertRequest', examples: [null] },
)

export type AssociationSubscriptionUpsertRequest = Static<
  typeof AssociationSubscriptionUpsertRequestSchema
>

export const BatchInputStringSchema = Type.Object(
  {
    inputs: Type.Array(Type.String({ examples: [null] }), {
      description:
        "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
      examples: [null],
    }),
  },
  { ref: 'BatchInputString', examples: [null] },
)

export type BatchInputString = Static<typeof BatchInputStringSchema>

export const JournalFetchResponseSchema = Type.Object(
  {
    currentOffset: Type.String({
      format: 'uuid',
      description: 'A UUID string indicating the current offset for pagination purposes.',
      examples: [null],
    }),
    expiresAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the URL will expire, in ISO 8601 format.',
      examples: [null],
    }),
    url: Type.String({
      description:
        "A temporary, pre-signed URL for downloading this entry's JSON file. Request it without an `Authorization` header.",
      examples: [null],
    }),
  },
  { ref: 'JournalFetchResponse', examples: [null] },
)

export type JournalFetchResponse = Static<typeof JournalFetchResponseSchema>

export const BatchResponseJournalFetchResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs, providing additional resources or information related to the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(JournalFetchResponseSchema, {
      description:
        'An array of results from the batch operation, each represented by a JournalFetchResponse object.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseJournalFetchResponse', examples: [null] },
)

export type BatchResponseJournalFetchResponse = Static<
  typeof BatchResponseJournalFetchResponseSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'A string indicating the category of the error.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description:
        'An array of ErrorDetail objects that provide further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string that uniquely identifies this error instance.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object mapping link names to associated URIs that provide documentation or remediation steps related to the error.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing a human-readable message describing the error.',
      examples: [null],
    }),
    status: Type.String({
      description: 'A string representing the status of the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'An object providing more specific details about the error category.',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const BatchResponseJournalFetchResponseWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of standard errors, detailing any issues encountered during the batch operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(JournalFetchResponseSchema, {
      description:
        'An array of journal fetch responses, each representing a successful fetch attempt.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseJournalFetchResponseWithErrors', examples: [null] },
)

export type BatchResponseJournalFetchResponseWithErrors = Static<
  typeof BatchResponseJournalFetchResponseWithErrorsSchema
>

export const SubscriptionResponseSchema = Type.Object(
  {
    actionOverrides: Type.Optional(
      Type.Record(Type.String(), ActionOverrideRequestSchema, {
        description:
          'An object containing overrides for actions, where each key is an action and the value is an ActionOverrideRequest object.',
        examples: [null],
      }),
    ),
    actions: Type.Array(
      Type.Union(
        [
          Type.Literal('CREATE'),
          Type.Literal('UPDATE'),
          Type.Literal('DELETE'),
          Type.Literal('MERGE'),
          Type.Literal('RESTORE'),
          Type.Literal('MERGE_REVERT'),
          Type.Literal('ASSOCIATION_ADDED'),
          Type.Literal('ASSOCIATION_REMOVED'),
          Type.Literal('SNAPSHOT'),
          Type.Literal('APP_INSTALL'),
          Type.Literal('APP_UNINSTALL'),
          Type.Literal('ADDED_TO_LIST'),
          Type.Literal('REMOVED_FROM_LIST'),
          Type.Literal('GDPR_DELETE'),
        ],
        { examples: [null] },
      ),
      {
        description:
          "An array of actions associated with the subscription. Valid actions include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE', 'ASSOCIATION_ADDED', 'ASSOCIATION_REMOVED', 'SNAPSHOT', 'APP_INSTALL', 'APP_UNINSTALL', 'ADDED_TO_LIST', 'REMOVED_FROM_LIST', and 'GDPR_DELETE'.",
        examples: [null],
      },
    ),
    appId: Type.Integer({
      description:
        'The unique identifier for the app associated with the subscription, represented as an integer.',
      examples: [null],
    }),
    associatedObjectTypeIds: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description: 'An array of strings representing the IDs of associated object types.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the subscription was created, in ISO 8601 format.',
      examples: [null],
    }),
    createdBy: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier of the user who created the subscription, represented as an integer.',
        examples: [null],
      }),
    ),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the subscription was deleted, in ISO 8601 format, if applicable.',
        examples: [null],
      }),
    ),
    id: Type.Integer({
      description: 'The unique identifier for the subscription, represented as an integer.',
      examples: [null],
    }),
    listIds: Type.Optional(
      Type.Array(Type.Integer({ examples: [null] }), {
        description:
          'An array of integers representing the IDs of lists associated with the subscription.',
        examples: [null],
      }),
    ),
    objectIds: Type.Optional(
      Type.Array(Type.Integer({ examples: [null] }), {
        description:
          'An array of integers representing the IDs of objects associated with the subscription.',
        examples: [null],
      }),
    ),
    objectTypeId: Type.String({
      description:
        'The identifier for the type of object associated with the subscription, represented as a string.',
      examples: [null],
    }),
    portalId: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier for the portal associated with the subscription, represented as an integer.',
        examples: [null],
      }),
    ),
    properties: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings representing the properties associated with the subscription.',
        examples: [null],
      }),
    ),
    subscriptionType: Type.Union(
      [
        Type.Literal('APP_LIFECYCLE_EVENT'),
        Type.Literal('ASSOCIATION'),
        Type.Literal('EVENT'),
        Type.Literal('GDPR_PRIVACY_DELETION'),
        Type.Literal('LIST_MEMBERSHIP'),
        Type.Literal('OBJECT'),
      ],
      {
        description:
          "The type of subscription, indicating the nature of events it pertains to. Valid values include 'OBJECT', 'ASSOCIATION', 'EVENT', 'APP_LIFECYCLE_EVENT', 'LIST_MEMBERSHIP', and 'GDPR_PRIVACY_DELETION'.",
        examples: [null],
      },
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the subscription was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'SubscriptionResponse', examples: [null] },
)

export type SubscriptionResponse = Static<typeof SubscriptionResponseSchema>

export const CollectionResponseSubscriptionResponseNoPagingSchema = Type.Object(
  {
    results: Type.Array(SubscriptionResponseSchema, {
      description:
        'An array of subscription responses, where each item contains details about a specific subscription. Each item follows the SubscriptionResponse schema.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseSubscriptionResponseNoPaging', examples: [null] },
)

export type CollectionResponseSubscriptionResponseNoPaging = Static<
  typeof CollectionResponseSubscriptionResponseNoPagingSchema
>

export const ConditionSchema = Type.Object(
  {
    filterType: Type.Literal('CRM_OBJECT_PROPERTY', {
      description:
        "A string indicating the type of filter applied. Valid value is 'CRM_OBJECT_PROPERTY'.",
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('CONTAINS'),
        Type.Literal('ENDS_WITH'),
        Type.Literal('EQ'),
        Type.Literal('GT'),
        Type.Literal('GTE'),
        Type.Literal('IN'),
        Type.Literal('IS_EMPTY'),
        Type.Literal('IS_NOT_EMPTY'),
        Type.Literal('LT'),
        Type.Literal('LTE'),
        Type.Literal('N_EQ'),
        Type.Literal('NOT_IN'),
        Type.Literal('STARTS_WITH'),
      ],
      {
        description:
          "A string specifying the operation used for comparison. Valid values include 'EQ', 'N_EQ', 'LT', 'GT', 'LTE', 'GTE', 'CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'IS_EMPTY', and 'IS_NOT_EMPTY'.",
        examples: [null],
      },
    ),
    property: Type.String({
      description: 'A string representing the property name that the condition is evaluating.',
      examples: [null],
    }),
    value: Type.Optional(
      Type.String({
        description:
          'A string representing the value to compare against the specified property using the defined operator.',
        examples: [null],
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          "An array of strings containing multiple values for comparison when using operators like 'IN' or 'NOT_IN'.",
        examples: [null],
      }),
    ),
  },
  { ref: 'Condition', examples: [null] },
)

export type Condition = Static<typeof ConditionSchema>

export const CrmObjectSnapshotRequestSchema = Type.Object(
  {
    objectId: Type.Integer({
      description: 'An integer representing the unique identifier of the CRM object.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description: 'A string representing the type identifier of the CRM object.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description: 'An integer representing the unique identifier of the HubSpot portal.',
      examples: [null],
    }),
    properties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings specifying the properties of the CRM object to include in the snapshot.',
      examples: [null],
    }),
  },
  { ref: 'CrmObjectSnapshotRequest', examples: [null] },
)

export type CrmObjectSnapshotRequest = Static<typeof CrmObjectSnapshotRequestSchema>

export const CrmObjectSnapshotBatchRequestSchema = Type.Object(
  {
    snapshotRequests: Type.Array(CrmObjectSnapshotRequestSchema, {
      description:
        'An array of CrmObjectSnapshotRequest objects, each representing a request to create a snapshot for a specific CRM object. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'CrmObjectSnapshotBatchRequest', examples: [null] },
)

export type CrmObjectSnapshotBatchRequest = Static<typeof CrmObjectSnapshotBatchRequestSchema>

export const CrmObjectSnapshotResponseSchema = Type.Object(
  {
    objectId: Type.Integer({
      description:
        'An integer representing the unique identifier of the CRM object for which the snapshot was taken. It is in int64 format.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'A string representing the type identifier of the CRM object involved in the snapshot.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description:
        'An integer representing the unique identifier of the HubSpot portal associated with the CRM object snapshot. It is in int64 format.',
      examples: [null],
    }),
    snapshotStatusId: Type.String({
      format: 'uuid',
      description:
        'The ID for tracking this snapshot. Pass it to the status endpoint to check progress.',
      examples: [null],
    }),
  },
  { ref: 'CrmObjectSnapshotResponse', examples: [null] },
)

export type CrmObjectSnapshotResponse = Static<typeof CrmObjectSnapshotResponseSchema>

export const CrmObjectSnapshotBatchResponseSchema = Type.Object(
  {
    snapshotResponses: Type.Array(CrmObjectSnapshotResponseSchema, {
      description:
        'An array of responses for each CRM object snapshot request. Each item in the array is a CrmObjectSnapshotResponse object, detailing the outcome of a single snapshot request.',
      examples: [null],
    }),
  },
  { ref: 'CrmObjectSnapshotBatchResponse', examples: [null] },
)

export type CrmObjectSnapshotBatchResponse = Static<typeof CrmObjectSnapshotBatchResponseSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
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
  },
)

export type Error = Static<typeof ErrorSchema>

export const FilterSchema = Type.Object(
  {
    conditions: Type.Array(ConditionSchema, {
      description:
        'The conditions that define the filter. An event matches the filter only if it matches every condition.',
      examples: [null],
    }),
  },
  {
    ref: 'Filter',
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
    examples: [null],
  },
)

export type Filter = Static<typeof FilterSchema>

export const FilterCreateRequestSchema = Type.Object(
  {
    filter: FilterSchema,
    subscriptionId: Type.Integer({
      description:
        'An integer representing the unique identifier of the subscription to which the filter will be applied. It is required and uses the int64 format.',
      examples: [null],
    }),
  },
  { ref: 'FilterCreateRequest', examples: [null] },
)

export type FilterCreateRequest = Static<typeof FilterCreateRequestSchema>

export const FilterCreateResponseSchema = Type.Object(
  {
    filterId: Type.Integer({
      description:
        'The unique identifier for the created filter. It is an integer in int64 format.',
      examples: [null],
    }),
  },
  { ref: 'FilterCreateResponse', examples: [null] },
)

export type FilterCreateResponse = Static<typeof FilterCreateResponseSchema>

export const FilterResponseSchema = Type.Object(
  {
    createdAt: Type.Integer({
      description: 'A Unix timestamp in milliseconds indicating when the filter was created.',
      examples: [null],
    }),
    filter: FilterSchema,
    id: Type.Integer({
      description: 'The unique identifier for the filter, represented as a 64-bit integer.',
      examples: [null],
    }),
  },
  { ref: 'FilterResponse', examples: [null] },
)

export type FilterResponse = Static<typeof FilterResponseSchema>

export const GdprPrivacyDeletionSubscriptionUpsertRequestSchema = Type.Object(
  {
    actions: Type.Array(
      Type.Union(
        [
          Type.Literal('CREATE'),
          Type.Literal('UPDATE'),
          Type.Literal('DELETE'),
          Type.Literal('MERGE'),
          Type.Literal('RESTORE'),
          Type.Literal('MERGE_REVERT'),
          Type.Literal('ASSOCIATION_ADDED'),
          Type.Literal('ASSOCIATION_REMOVED'),
          Type.Literal('SNAPSHOT'),
          Type.Literal('APP_INSTALL'),
          Type.Literal('APP_UNINSTALL'),
          Type.Literal('ADDED_TO_LIST'),
          Type.Literal('REMOVED_FROM_LIST'),
          Type.Literal('GDPR_DELETE'),
        ],
        { examples: [null] },
      ),
      {
        description: 'The actions to track. The only valid action is `GDPR_DELETE`.',
        examples: [null],
      },
    ),
    objectTypeId: Type.String({
      description:
        'A string representing the unique identifier for the object type associated with the subscription.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description: 'The unique identifier for the HubSpot portal, represented as a 64-bit integer.',
      examples: [null],
    }),
    subscriptionType: Type.Optional(
      Type.Literal('GDPR_PRIVACY_DELETION', {
        description: "The type of subscription, which is fixed as 'GDPR_PRIVACY_DELETION'.",
        examples: [null],
        default: 'GDPR_PRIVACY_DELETION',
      }),
    ),
  },
  { ref: 'GdprPrivacyDeletionSubscriptionUpsertRequest', examples: [null] },
)

export type GdprPrivacyDeletionSubscriptionUpsertRequest = Static<
  typeof GdprPrivacyDeletionSubscriptionUpsertRequestSchema
>

export const ListMembershipSubscriptionUpsertRequestSchema = Type.Object(
  {
    actions: Type.Array(
      Type.Union(
        [
          Type.Literal('CREATE'),
          Type.Literal('UPDATE'),
          Type.Literal('DELETE'),
          Type.Literal('MERGE'),
          Type.Literal('RESTORE'),
          Type.Literal('MERGE_REVERT'),
          Type.Literal('ASSOCIATION_ADDED'),
          Type.Literal('ASSOCIATION_REMOVED'),
          Type.Literal('SNAPSHOT'),
          Type.Literal('APP_INSTALL'),
          Type.Literal('APP_UNINSTALL'),
          Type.Literal('ADDED_TO_LIST'),
          Type.Literal('REMOVED_FROM_LIST'),
          Type.Literal('GDPR_DELETE'),
        ],
        { examples: [null] },
      ),
      {
        description: 'The actions to track: `ADDED_TO_LIST` or `REMOVED_FROM_LIST`.',
        examples: [null],
      },
    ),
    listIds: Type.Array(Type.Integer({ examples: [null] }), {
      description: 'The IDs of the lists to track. Use an empty array to track all lists.',
      examples: [null],
    }),
    objectIds: Type.Array(Type.Integer({ examples: [null] }), {
      description: 'The IDs of specific records to track. Use an empty array to track all records.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description:
        'An integer representing the unique identifier of the portal in which the subscription is being managed.',
      examples: [null],
    }),
    subscriptionType: Type.Optional(
      Type.Literal('LIST_MEMBERSHIP', {
        description:
          "A string indicating the type of subscription. The default and only valid value is 'LIST_MEMBERSHIP'.",
        examples: [null],
        default: 'LIST_MEMBERSHIP',
      }),
    ),
  },
  { ref: 'ListMembershipSubscriptionUpsertRequest', examples: [null] },
)

export type ListMembershipSubscriptionUpsertRequest = Static<
  typeof ListMembershipSubscriptionUpsertRequestSchema
>

export const ObjectSubscriptionUpsertRequestSchema = Type.Object(
  {
    actions: Type.Array(
      Type.Union(
        [
          Type.Literal('CREATE'),
          Type.Literal('UPDATE'),
          Type.Literal('DELETE'),
          Type.Literal('MERGE'),
          Type.Literal('RESTORE'),
          Type.Literal('MERGE_REVERT'),
          Type.Literal('ASSOCIATION_ADDED'),
          Type.Literal('ASSOCIATION_REMOVED'),
          Type.Literal('SNAPSHOT'),
          Type.Literal('APP_INSTALL'),
          Type.Literal('APP_UNINSTALL'),
          Type.Literal('ADDED_TO_LIST'),
          Type.Literal('REMOVED_FROM_LIST'),
          Type.Literal('GDPR_DELETE'),
        ],
        { examples: [null] },
      ),
      {
        description: 'The actions to track: `CREATE`, `UPDATE`, `DELETE`, `MERGE`, or `RESTORE`.',
        examples: [null],
      },
    ),
    objectIds: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'A string representing the unique identifier of the object type for which the subscription is being created or updated.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description: 'An integer representing the unique identifier of the HubSpot portal.',
      examples: [null],
    }),
    properties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'The properties to track. When set, updates are only recorded if one of these properties changed. Use an empty array to track all properties.',
      examples: [null],
    }),
    subscriptionType: Type.Optional(
      Type.Literal('OBJECT', {
        description:
          "A string indicating the type of subscription, which is always 'OBJECT' for this request.",
        examples: [null],
        default: 'OBJECT',
      }),
    ),
  },
  { ref: 'ObjectSubscriptionUpsertRequest', examples: [null] },
)

export type ObjectSubscriptionUpsertRequest = Static<typeof ObjectSubscriptionUpsertRequestSchema>

export const SnapshotStatusResponseSchema = Type.Object(
  {
    completedAt: Type.Optional(
      Type.Integer({
        description:
          'When the snapshot finished, in milliseconds since the Unix epoch. Absent until the snapshot finishes.',
        examples: [null],
      }),
    ),
    errorCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('TIMEOUT'),
          Type.Literal('VALIDATION_ERROR'),
        ],
        {
          description:
            "An optional code indicating the error that occurred, if any. Possible values are 'TIMEOUT', 'VALIDATION_ERROR', 'INTERNAL_ERROR', and 'PERMISSION_DENIED'.",
          examples: [null],
        },
      ),
    ),
    id: Type.String({
      format: 'uuid',
      description: 'A unique identifier for the snapshot, represented as a UUID.',
      examples: [null],
    }),
    initiatedAt: Type.Integer({
      description: 'When the snapshot was requested, in milliseconds since the Unix epoch.',
      examples: [null],
    }),
    message: Type.Optional(
      Type.String({
        description:
          'A descriptive message providing additional information about the snapshot status or error.',
        examples: [null],
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('EXPIRED'),
        Type.Literal('FAILED'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('PENDING'),
        Type.Literal('SUCCESS'),
      ],
      {
        description:
          'The current status of the snapshot: `PENDING`, `IN_PROGRESS`, `SUCCESS`, `FAILED`, or `EXPIRED`.',
        examples: [null],
      },
    ),
  },
  { ref: 'SnapshotStatusResponse', examples: [null] },
)

export type SnapshotStatusResponse = Static<typeof SnapshotStatusResponseSchema>

export const SubscriptionUpsertRequestSchema = Type.Union(
  [
    ObjectSubscriptionUpsertRequestSchema,
    AssociationSubscriptionUpsertRequestSchema,
    AppLifecycleEventSubscriptionUpsertRequestSchema,
    ListMembershipSubscriptionUpsertRequestSchema,
    GdprPrivacyDeletionSubscriptionUpsertRequestSchema,
  ],
  { ref: 'SubscriptionUpsertRequest', examples: [null] },
)

export type SubscriptionUpsertRequest = Static<typeof SubscriptionUpsertRequestSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
