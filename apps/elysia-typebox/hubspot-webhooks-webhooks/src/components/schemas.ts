import { t } from 'elysia'

export const ActionOverrideRequestSchema = t.Object(
  {
    associatedObjectTypeIds: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings, each representing an associated object type ID relevant to the action override.',
      }),
    ),
    listIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
        description:
          'An array of integers representing list IDs that are associated with the action override. The integers are in int64 format.',
      }),
    ),
    objectIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
        description:
          'An array of integers, each representing an object ID for which the action override is applicable. The integers are in int64 format.',
      }),
    ),
    properties: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing the properties to be overridden in the action. Each string corresponds to a property name.',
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
        'A string representing the unique identifier for the event type that the subscription pertains to. This value corresponds to an internal event classification at HubSpot. \n\n4-1909196: App install event\n4-1916193: App uninstall event',
    }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings specifying the properties of the event associated with the subscription.',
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
          "An array of strings specifying the actions that trigger the subscription. Valid actions include  'ASSOCIATION_ADDED' and 'ASSOCIATION_REMOVED'.",
      },
    ),
    associatedObjectTypeIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the type identifiers of the associated objects involved in the subscription. If present, events will only fire if the TO objectTypeId in the association is included in this array.  ',
    }),
    objectIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
      example: null,
      description:
        'An array of integers representing the unique identifiers of the objects involved in the subscription.',
    }),
    objectTypeId: t.String({
      example: null,
      description:
        'A string representing the type identifier of the object involved in the subscription. For example "0-1" for Contacts. This corresponds to the FROM side of the association. An objectTypeId of "0-1" would match a CONTACT_TO_COMPANY association change.  ',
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
        "A string indicating the type of subscription, which is 'ASSOCIATION' by default.",
      default: 'ASSOCIATION',
    }),
  },
  { example: null },
)

export const BatchInputStringSchema = t.Object(
  {
    inputs: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings to be processed. This property is required.',
    }),
  },
  { example: null },
)

export const SubscriptionBatchUpdateRequestSchema = t.Object(
  {
    active: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the subscription is active.',
    }),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The unique identifier for the subscription. It is an integer.',
    }),
  },
  { example: null },
)

export const BatchInputSubscriptionBatchUpdateRequestSchema = t.Object(
  {
    inputs: t.Array(SubscriptionBatchUpdateRequestSchema, {
      example: null,
      description:
        'An array of SubscriptionBatchUpdateRequest objects, each representing a subscription to be updated. This property is required.',
    }),
  },
  { example: null },
)

export const JournalFetchResponseSchema = t.Object(
  {
    currentOffset: t.String({
      format: 'uuid',
      example: null,
      description:
        'The unique identifier for the current offset of the journal entry, formatted as a UUID.',
    }),
    expiresAt: t.Date({
      example: null,
      description: 'The date and time when the URL will expire, in ISO 8601 format.',
    }),
    url: t.String({
      example: null,
      description: 'The Pre-signed S3 URL where the journal entry can be accessed. It is a string.',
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
        description: 'A map of link names to associated URIs related to the batch operation.',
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
        'An array of results from the batch operation, each represented as a JournalFetchResponse object.',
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
        'An object containing additional context about the error condition, with each property being an array of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'An array of ErrorDetail objects providing further information about the error.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string that uniquely identifies the error instance.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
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
          description: 'An object providing more specific categorization of the error.',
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
      description: 'The date and time when the batch process was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of standard errors that occurred during the batch process, providing details about each error.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs, providing additional context or actions related to the batch process.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors that occurred during the batch process.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the batch request was made, in ISO 8601 format.',
      }),
    ),
    results: t.Array(JournalFetchResponseSchema, {
      example: null,
      description:
        'An array of journal fetch responses, each representing a result from the batch process.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch process started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch process. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const SubscriptionResponseSchema = t.Object(
  {
    active: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the subscription is currently active.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the subscription was created, in ISO 8601 format.',
    }),
    eventType: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description:
          'The type of event that triggers the subscription. Valid values include various property changes, creations, deletions, merges, restores, and association changes for different HubSpot objects.',
        default: undefined,
      },
    ),
    eventTypeName: t.Optional(
      t.String({ example: null, description: 'The name of the event type for the subscription.' }),
    ),
    id: t.String({
      example: null,
      description:
        'The unique identifier for the subscription. It is an integer formatted as int64.',
    }),
    objectTypeId: t.Optional(
      t.String({
        example: null,
        description:
          'The identifier for the object type associated with the subscription. It is a string.',
      }),
    ),
    propertyName: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the property associated with the subscription event, if applicable.',
      }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the subscription was last updated, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)

export const BatchResponseSubscriptionResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs providing additional information about the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SubscriptionResponseSchema, {
      example: null,
      description:
        'An array containing the results of the batch operation, with each item representing an individual subscription response.',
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

export const BatchResponseSubscriptionResponseWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch processing was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch processing.',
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
        description: 'The total number of errors encountered during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch request was initially made, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SubscriptionResponseSchema, {
      example: null,
      description:
        'An array of SubscriptionResponse objects representing the results of each subscription update processed in the batch.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch processing began, in ISO 8601 format.',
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

export const SubscriptionResponse1Schema = t.Object(
  {
    actionOverrides: t.Optional(
      t.Record(t.String(), ActionOverrideRequestSchema, {
        example: null,
        description:
          'An object containing action overrides, where each key is an action and the value is an ActionOverrideRequest object.',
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
          "A list of actions that trigger the subscription. Possible values include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE', 'ASSOCIATION_ADDED', 'ASSOCIATION_REMOVED', 'SNAPSHOT', 'APP_INSTALL', 'APP_UNINSTALL', 'ADDED_TO_LIST', 'REMOVED_FROM_LIST', and 'GDPR_DELETE'.",
      },
    ),
    appId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier for the app associated with the subscription. It is an integer formatted as int64.',
    }),
    associatedObjectTypeIds: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description: 'A list of associated object type IDs. Each ID is a string.',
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
          'The ID of the user who created the subscription. It is an integer formatted as int64.',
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
      description:
        'The unique identifier for the subscription. It is an integer formatted as int64.',
    }),
    listIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
        description:
          'A list of list IDs associated with the subscription. Each ID is an integer formatted as int64.',
      }),
    ),
    objectIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
        description:
          'A list of object IDs associated with the subscription. Each ID is an integer formatted as int64.',
      }),
    ),
    objectTypeId: t.String({
      example: null,
      description:
        'The identifier for the object type associated with the subscription. It is a string.',
    }),
    portalId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The unique identifier for the portal associated with the subscription. It is an integer formatted as int64.',
      }),
    ),
    properties: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'A list of property names associated with the subscription. Each property is a string.',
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
          "The type of subscription, which can be one of the following: 'OBJECT', 'ASSOCIATION', 'EVENT', 'APP_LIFECYCLE_EVENT', 'LIST_MEMBERSHIP', or 'GDPR_PRIVACY_DELETION'.",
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
    results: t.Array(SubscriptionResponse1Schema, {
      example: null,
      description:
        "An array of SubscriptionResponse objects, each representing a subscription's details such as actions, appId, createdAt, and other relevant properties.",
    }),
  },
  { example: null },
)

export const ConditionSchema = t.Object(
  {
    filterType: t.Literal('CRM_OBJECT_PROPERTY', {
      example: null,
      description:
        "A string indicating the type of filter being applied. Valid value is 'CRM_OBJECT_PROPERTY'.",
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
          "A string specifying the operation to be performed in the condition. Valid values include 'EQ', 'N_EQ', 'LT', 'GT', 'LTE', 'GTE', 'CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'IS_EMPTY', and 'IS_NOT_EMPTY'.",
        default: undefined,
      },
    ),
    property: t.String({
      example: null,
      description:
        'A string representing the specific property of the CRM object that the condition applies to.',
    }),
    value: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the value to be compared against the specified property when using single-value operators.',
      }),
    ),
    values: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          "An array of strings used to specify multiple values for comparison when using operators that support multiple values, such as 'IN' or 'NOT_IN'.",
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
      description:
        'An integer representing the unique identifier of the CRM object for which the snapshot is requested.',
    }),
    objectTypeId: t.String({
      example: null,
      description:
        'A string representing the type identifier of the CRM object, specifying what kind of object it is within HubSpot.',
    }),
    portalId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the unique identifier of the HubSpot account (portal) where the CRM object resides.',
    }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings, each representing a property of the CRM object that should be included in the snapshot.',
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
        'An integer representing the unique identifier of the CRM object for which the snapshot is taken.',
    }),
    objectTypeId: t.String({
      example: null,
      description:
        'A string indicating the type of the CRM object, such as contact, company, or deal.',
    }),
    portalId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the unique identifier of the HubSpot portal associated with the CRM object.',
    }),
    snapshotStatusId: t.String({
      format: 'uuid',
      example: null,
      description:
        'A UUID string representing the status identifier of the snapshot request, indicating the current state of the snapshot process.',
    }),
  },
  { example: null },
)

export const CrmObjectSnapshotBatchResponseSchema = t.Object(
  {
    snapshotResponses: t.Array(CrmObjectSnapshotResponseSchema, {
      example: null,
      description:
        'An array of CrmObjectSnapshotResponse objects, each representing the result of a snapshot operation for a specific CRM object. This property is required.',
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
        'An array of conditions that define the criteria for the filter. Each condition specifies a property, an operator, and optionally a value or values.',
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
        'The unique identifier of the subscription to which the filter will be applied. It is an integer formatted as int64.',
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
        'The unique identifier for the created filter. It is an integer formatted as int64.',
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
      description: 'The unique identifier for the filter. It is an integer in int64 format.',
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
          "An array of strings specifying the actions that trigger the subscription. Valid action is 'GDPR_DELETE'. ",
      },
    ),
    objectTypeId: t.String({
      example: null,
      description:
        'A string representing the unique identifier for the type of object associated with the subscription.',
    }),
    portalId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the unique identifier for the HubSpot portal that is being listened to for changes. ',
    }),
    subscriptionType: t.Literal('GDPR_PRIVACY_DELETION', {
      example: null,
      description:
        'A string indicating the type of subscription. GDPR_PRIVACY_DELETION is the only valid option for GdprPrivacyDeletionSubscriptionUpsertRequest. ',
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
          "An array of strings specifying the actions that trigger the subscription. Valid actions include 'ADDED_TO_LIST', and 'REMOVED_FROM_LIST'",
      },
    ),
    listIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
      example: null,
      description:
        'An array of integers representing the IDs of the lists involved in the subscription. Empty means listen to all lists.',
    }),
    objectIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
      example: null,
      description:
        'An array of integers representing the IDs of the objects associated with the subscription. Empty means listen to all objectsIds.',
    }),
    portalId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the ID of the portal where the subscription is being managed.',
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
          "An array of strings specifying the actions that trigger the subscription. Valid actions include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE'.",
      },
    ),
    objectIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
      example: null,
      description:
        'An array of integers representing the IDs of the objects involved in the subscription. Empty means listen to all objectIds.',
    }),
    objectTypeId: t.String({
      example: null,
      description:
        'A string that identifies the type of object for which the subscription is being created or updated. For example "0-1" for contacts.',
    }),
    portalId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer representing the portal ID associated with the subscription.',
    }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings listing the properties of the objects that are relevant to the subscription. Empty means listen to all properties.',
    }),
    subscriptionType: t.Literal('OBJECT', {
      example: null,
      description:
        "A string indicating the type of subscription. The default and only valid value is 'OBJECT'.",
      default: 'OBJECT',
    }),
  },
  { example: null },
)

export const ThrottlingSettingsSchema = t.Object(
  {
    maxConcurrentRequests: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The maximum number of concurrent requests allowed. This is an integer value.',
    }),
  },
  { example: null },
)

export const SettingsChangeRequestSchema = t.Object(
  {
    targetUrl: t.String({
      example: null,
      description: 'The URL to which webhook events will be sent. It is a string.',
    }),
    throttling: ThrottlingSettingsSchema,
  },
  { example: null },
)

export const SettingsResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the webhook settings were created, in ISO 8601 format.',
    }),
    targetUrl: t.String({
      example: null,
      description: 'The URL to which the webhook events will be sent. It is a string.',
    }),
    throttling: ThrottlingSettingsSchema,
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the webhook settings were last updated, in ISO 8601 format.',
      }),
    ),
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
          'The timestamp indicating when the snapshot operation was completed, represented as a Unix timestamp in milliseconds.',
      }),
    ),
    errorCode: t.Optional(
      t.UnionEnum(['INTERNAL_ERROR', 'PERMISSION_DENIED', 'TIMEOUT', 'VALIDATION_ERROR'], {
        example: null,
        description:
          "A code representing the error that occurred, if any. Possible values are 'TIMEOUT', 'VALIDATION_ERROR', 'INTERNAL_ERROR', and 'PERMISSION_DENIED'.",
        default: undefined,
      }),
    ),
    id: t.String({
      format: 'uuid',
      example: null,
      description: 'The unique identifier for the snapshot operation, represented as a UUID.',
    }),
    initiatedAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The timestamp indicating when the snapshot operation was initiated, represented as a Unix timestamp in milliseconds.',
    }),
    message: t.Optional(
      t.String({
        example: null,
        description:
          'A descriptive message providing additional information about the snapshot operation or error.',
      }),
    ),
    status: t.UnionEnum(['EXPIRED', 'FAILED', 'IN_PROGRESS', 'PENDING', 'SUCCESS'], {
      example: null,
      description:
        "The current status of the snapshot. Valid values include 'PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED', and 'EXPIRED'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const SubscriptionCreateRequestSchema = t.Object(
  {
    active: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the subscription is active.',
    }),
    eventType: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description:
          'A string representing the type of event to subscribe to. Valid values include various property changes, creations, deletions, merges, restorations, association changes, and event completions.',
        default: undefined,
      },
    ),
    eventTypeName: t.Optional(
      t.String({
        example: null,
        description: 'A string providing a human-readable name for the event type.',
      }),
    ),
    objectTypeId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the ID of the object type associated with the subscription.',
      }),
    ),
    propertyName: t.Optional(
      t.String({
        example: null,
        description:
          'A string indicating the specific property name related to the event type, if applicable.',
      }),
    ),
  },
  { example: null },
)

export const SubscriptionListResponseSchema = t.Object(
  {
    results: t.Array(SubscriptionResponseSchema, {
      example: null,
      description:
        "An array of subscription responses, each detailing a specific subscription's properties and status.",
    }),
  },
  { example: null },
)

export const SubscriptionPatchRequestSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether the subscription is active. If true, the subscription is active; if false, it is inactive.',
      }),
    ),
    enabled: t.Optional(t.Boolean({ example: null })),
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
