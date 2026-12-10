import { t } from 'elysia'

export const ActionOverrideRequestSchema = t.Object(
  {
    associatedObjectTypeIds: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing the IDs of the associated object types involved in the action.',
      }),
    ),
    listIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
        description:
          'An array of integers (int64 format) representing the IDs of the lists involved in the action.',
      }),
    ),
    objectIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
        description:
          'An array of integers (int64 format) representing the IDs of the objects involved in the action.',
      }),
    ),
    properties: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing the properties to be overridden or specified for the action.',
      }),
    ),
  },
  { example: null },
)

export const AppLifecycleEventSubscriptionUpsertRequestSchema = t.Object(
  {
    eventTypeId: t.String({
      example: null,
      description:
        'A string representing the unique identifier for the event type that the subscription is related to.',
    }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings specifying the properties associated with the event type that should be included in the subscription.',
    }),
    subscriptionType: t.Literal('APP_LIFECYCLE_EVENT', {
      example: null,
      description:
        "A string indicating the type of subscription, which is 'APP_LIFECYCLE_EVENT' by default.",
      default: 'APP_LIFECYCLE_EVENT',
    }),
  },
  { example: null },
)

export const AssociationSubscriptionUpsertRequestSchema = t.Object(
  {
    actions: t.Array(
      t.UnionEnum(
        [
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
        ],
        { example: null, default: undefined },
      ),
      {
        example: null,
        description: 'The actions to track: `ASSOCIATION_ADDED` or `ASSOCIATION_REMOVED`.',
      },
    ),
    associatedObjectTypeIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the type identifiers of the associated objects in the subscription.',
    }),
    objectIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
      example: null,
      description:
        'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
    }),
    objectTypeId: t.String({
      example: null,
      description:
        'A string representing the type identifier of the object involved in the subscription.',
    }),
    portalId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer representing the unique identifier of the HubSpot portal.',
    }),
    subscriptionType: t.Literal('ASSOCIATION', {
      example: null,
      description:
        "A string indicating the type of subscription, which is 'ASSOCIATION' for this component.",
      default: 'ASSOCIATION',
    }),
  },
  { example: null },
)

export const BatchInputStringSchema = t.Object(
  {
    inputs: t.Array(t.String({ example: null }), {
      example: null,
      description:
        "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
    }),
  },
  { example: null },
)

export const JournalFetchResponseSchema = t.Object(
  {
    currentOffset: t.String({
      format: 'uuid',
      example: null,
      description: 'A UUID string indicating the current offset for pagination purposes.',
    }),
    expiresAt: t.Date({
      example: null,
      description: 'The date and time when the URL will expire, in ISO 8601 format.',
    }),
    url: t.String({
      example: null,
      description:
        "A temporary, pre-signed URL for downloading this entry's JSON file. Request it without an `Authorization` header.",
    }),
  },
  { example: null },
)

export const BatchResponseJournalFetchResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs, providing additional resources or information related to the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(JournalFetchResponseSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each represented by a JournalFetchResponse object.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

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

export const StandardErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'A string indicating the category of the error.',
    }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description:
        'An array of ErrorDetail objects that provide further information about the error.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string that uniquely identifies this error instance.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to associated URIs that provide documentation or remediation steps related to the error.',
    }),
    message: t.String({
      example: null,
      description: 'A string containing a human-readable message describing the error.',
    }),
    status: t.String({
      example: null,
      description: 'A string representing the status of the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'An object providing more specific details about the error category.',
        },
      ),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const BatchResponseJournalFetchResponseWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of standard errors, detailing any issues encountered during the batch operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(JournalFetchResponseSchema, {
      example: null,
      description:
        'An array of journal fetch responses, each representing a successful fetch attempt.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const SubscriptionResponseSchema = t.Object(
  {
    actionOverrides: t.Optional(
      t.Record(t.String(), ActionOverrideRequestSchema, {
        example: null,
        description:
          'An object containing overrides for actions, where each key is an action and the value is an ActionOverrideRequest object.',
      }),
    ),
    actions: t.Array(
      t.UnionEnum(
        [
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
        ],
        { example: null, default: undefined },
      ),
      {
        example: null,
        description:
          "An array of actions associated with the subscription. Valid actions include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE', 'ASSOCIATION_ADDED', 'ASSOCIATION_REMOVED', 'SNAPSHOT', 'APP_INSTALL', 'APP_UNINSTALL', 'ADDED_TO_LIST', 'REMOVED_FROM_LIST', and 'GDPR_DELETE'.",
      },
    ),
    appId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier for the app associated with the subscription, represented as an integer.',
    }),
    associatedObjectTypeIds: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description: 'An array of strings representing the IDs of associated object types.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the subscription was created, in ISO 8601 format.',
    }),
    createdBy: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The unique identifier of the user who created the subscription, represented as an integer.',
      }),
    ),
    deletedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the subscription was deleted, in ISO 8601 format, if applicable.',
      }),
    ),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the subscription, represented as an integer.',
    }),
    listIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
        description:
          'An array of integers representing the IDs of lists associated with the subscription.',
      }),
    ),
    objectIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
        description:
          'An array of integers representing the IDs of objects associated with the subscription.',
      }),
    ),
    objectTypeId: t.String({
      example: null,
      description:
        'The identifier for the type of object associated with the subscription, represented as a string.',
    }),
    portalId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The unique identifier for the portal associated with the subscription, represented as an integer.',
      }),
    ),
    properties: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing the properties associated with the subscription.',
      }),
    ),
    subscriptionType: t.UnionEnum(
      [
        'APP_LIFECYCLE_EVENT',
        'ASSOCIATION',
        'EVENT',
        'GDPR_PRIVACY_DELETION',
        'LIST_MEMBERSHIP',
        'OBJECT',
      ],
      {
        example: null,
        description:
          "The type of subscription, indicating the nature of events it pertains to. Valid values include 'OBJECT', 'ASSOCIATION', 'EVENT', 'APP_LIFECYCLE_EVENT', 'LIST_MEMBERSHIP', and 'GDPR_PRIVACY_DELETION'.",
        default: undefined,
      },
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the subscription was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const CollectionResponseSubscriptionResponseNoPagingSchema = t.Object(
  {
    results: t.Array(SubscriptionResponseSchema, {
      example: null,
      description:
        'An array of subscription responses, where each item contains details about a specific subscription. Each item follows the SubscriptionResponse schema.',
    }),
  },
  { example: null },
)

export const ConditionSchema = t.Object(
  {
    filterType: t.Literal('CRM_OBJECT_PROPERTY', {
      example: null,
      description:
        "A string indicating the type of filter applied. Valid value is 'CRM_OBJECT_PROPERTY'.",
    }),
    operator: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description:
          "A string specifying the operation used for comparison. Valid values include 'EQ', 'N_EQ', 'LT', 'GT', 'LTE', 'GTE', 'CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'IS_EMPTY', and 'IS_NOT_EMPTY'.",
        default: undefined,
      },
    ),
    property: t.String({
      example: null,
      description: 'A string representing the property name that the condition is evaluating.',
    }),
    value: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the value to compare against the specified property using the defined operator.',
      }),
    ),
    values: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          "An array of strings containing multiple values for comparison when using operators like 'IN' or 'NOT_IN'.",
      }),
    ),
  },
  { example: null },
)

export const CrmObjectSnapshotRequestSchema = t.Object(
  {
    objectId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer representing the unique identifier of the CRM object.',
    }),
    objectTypeId: t.String({
      example: null,
      description: 'A string representing the type identifier of the CRM object.',
    }),
    portalId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer representing the unique identifier of the HubSpot portal.',
    }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings specifying the properties of the CRM object to include in the snapshot.',
    }),
  },
  { example: null },
)

export const CrmObjectSnapshotBatchRequestSchema = t.Object(
  {
    snapshotRequests: t.Array(CrmObjectSnapshotRequestSchema, {
      example: null,
      description:
        'An array of CrmObjectSnapshotRequest objects, each representing a request to create a snapshot for a specific CRM object. This property is required.',
    }),
  },
  { example: null },
)

export const CrmObjectSnapshotResponseSchema = t.Object(
  {
    objectId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the unique identifier of the CRM object for which the snapshot was taken. It is in int64 format.',
    }),
    objectTypeId: t.String({
      example: null,
      description:
        'A string representing the type identifier of the CRM object involved in the snapshot.',
    }),
    portalId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the unique identifier of the HubSpot portal associated with the CRM object snapshot. It is in int64 format.',
    }),
    snapshotStatusId: t.String({
      format: 'uuid',
      example: null,
      description:
        'The ID for tracking this snapshot. Pass it to the status endpoint to check progress.',
    }),
  },
  { example: null },
)

export const CrmObjectSnapshotBatchResponseSchema = t.Object(
  {
    snapshotResponses: t.Array(CrmObjectSnapshotResponseSchema, {
      example: null,
      description:
        'An array of responses for each CRM object snapshot request. Each item in the array is a CrmObjectSnapshotResponse object, detailing the outcome of a single snapshot request.',
    }),
  },
  { example: null },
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

export const FilterSchema = t.Object(
  {
    conditions: t.Array(ConditionSchema, {
      example: null,
      description:
        'The conditions that define the filter. An event matches the filter only if it matches every condition.',
    }),
  },
  {
    example: null,
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  },
)

export const FilterCreateRequestSchema = t.Object(
  {
    filter: FilterSchema,
    subscriptionId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the unique identifier of the subscription to which the filter will be applied. It is required and uses the int64 format.',
    }),
  },
  { example: null },
)

export const FilterCreateResponseSchema = t.Object(
  {
    filterId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier for the created filter. It is an integer in int64 format.',
    }),
  },
  { example: null },
)

export const FilterResponseSchema = t.Object(
  {
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'A Unix timestamp in milliseconds indicating when the filter was created.',
    }),
    filter: FilterSchema,
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the filter, represented as a 64-bit integer.',
    }),
  },
  { example: null },
)

export const GdprPrivacyDeletionSubscriptionUpsertRequestSchema = t.Object(
  {
    actions: t.Array(
      t.UnionEnum(
        [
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
        ],
        { example: null, default: undefined },
      ),
      {
        example: null,
        description: 'The actions to track. The only valid action is `GDPR_DELETE`.',
      },
    ),
    objectTypeId: t.String({
      example: null,
      description:
        'A string representing the unique identifier for the object type associated with the subscription.',
    }),
    portalId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the HubSpot portal, represented as a 64-bit integer.',
    }),
    subscriptionType: t.Literal('GDPR_PRIVACY_DELETION', {
      example: null,
      description: "The type of subscription, which is fixed as 'GDPR_PRIVACY_DELETION'.",
      default: 'GDPR_PRIVACY_DELETION',
    }),
  },
  { example: null },
)

export const ListMembershipSubscriptionUpsertRequestSchema = t.Object(
  {
    actions: t.Array(
      t.UnionEnum(
        [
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
        ],
        { example: null, default: undefined },
      ),
      {
        example: null,
        description: 'The actions to track: `ADDED_TO_LIST` or `REMOVED_FROM_LIST`.',
      },
    ),
    listIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
      example: null,
      description: 'The IDs of the lists to track. Use an empty array to track all lists.',
    }),
    objectIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
      example: null,
      description: 'The IDs of specific records to track. Use an empty array to track all records.',
    }),
    portalId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the unique identifier of the portal in which the subscription is being managed.',
    }),
    subscriptionType: t.Literal('LIST_MEMBERSHIP', {
      example: null,
      description:
        "A string indicating the type of subscription. The default and only valid value is 'LIST_MEMBERSHIP'.",
      default: 'LIST_MEMBERSHIP',
    }),
  },
  { example: null },
)

export const ObjectSubscriptionUpsertRequestSchema = t.Object(
  {
    actions: t.Array(
      t.UnionEnum(
        [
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
        ],
        { example: null, default: undefined },
      ),
      {
        example: null,
        description: 'The actions to track: `CREATE`, `UPDATE`, `DELETE`, `MERGE`, or `RESTORE`.',
      },
    ),
    objectIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
      example: null,
      description:
        'The IDs of specific objects to track. Use an empty array to track all objects of this type.',
    }),
    objectTypeId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the object type for which the subscription is being created or updated.',
    }),
    portalId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer representing the unique identifier of the HubSpot portal.',
    }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'The properties to track. When set, updates are only recorded if one of these properties changed. Use an empty array to track all properties.',
    }),
    subscriptionType: t.Literal('OBJECT', {
      example: null,
      description:
        "A string indicating the type of subscription, which is always 'OBJECT' for this request.",
      default: 'OBJECT',
    }),
  },
  { example: null },
)

export const SnapshotStatusResponseSchema = t.Object(
  {
    completedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'When the snapshot finished, in milliseconds since the Unix epoch. Absent until the snapshot finishes.',
      }),
    ),
    errorCode: t.Optional(
      t.UnionEnum(['INTERNAL_ERROR', 'PERMISSION_DENIED', 'TIMEOUT', 'VALIDATION_ERROR'], {
        example: null,
        description:
          "An optional code indicating the error that occurred, if any. Possible values are 'TIMEOUT', 'VALIDATION_ERROR', 'INTERNAL_ERROR', and 'PERMISSION_DENIED'.",
        default: undefined,
      }),
    ),
    id: t.String({
      format: 'uuid',
      example: null,
      description: 'A unique identifier for the snapshot, represented as a UUID.',
    }),
    initiatedAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'When the snapshot was requested, in milliseconds since the Unix epoch.',
    }),
    message: t.Optional(
      t.String({
        example: null,
        description:
          'A descriptive message providing additional information about the snapshot status or error.',
      }),
    ),
    status: t.UnionEnum(['EXPIRED', 'FAILED', 'IN_PROGRESS', 'PENDING', 'SUCCESS'], {
      example: null,
      description:
        'The current status of the snapshot: `PENDING`, `IN_PROGRESS`, `SUCCESS`, `FAILED`, or `EXPIRED`.',
      default: undefined,
    }),
  },
  { example: null },
)

export const SubscriptionUpsertRequestSchema = t.Union(
  [
    ObjectSubscriptionUpsertRequestSchema,
    AssociationSubscriptionUpsertRequestSchema,
    AppLifecycleEventSubscriptionUpsertRequestSchema,
    ListMembershipSubscriptionUpsertRequestSchema,
    GdprPrivacyDeletionSubscriptionUpsertRequestSchema,
  ],
  { example: null },
)
