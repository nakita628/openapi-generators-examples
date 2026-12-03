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
          'An array of strings, each representing an associated object type ID relevant to the action override.',
        examples: [null],
      }),
    ),
    listIds: Type.Optional(
      Type.Array(Type.Integer({ examples: [null] }), {
        description:
          'An array of integers representing list IDs that are associated with the action override. The integers are in int64 format.',
        examples: [null],
      }),
    ),
    objectIds: Type.Optional(
      Type.Array(Type.Integer({ examples: [null] }), {
        description:
          'An array of integers, each representing an object ID for which the action override is applicable. The integers are in int64 format.',
        examples: [null],
      }),
    ),
    properties: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings representing the properties to be overridden in the action. Each string corresponds to a property name.',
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
        'A string representing the unique identifier for the event type that the subscription pertains to. This value corresponds to an internal event classification at HubSpot. \n\n4-1909196: App install event\n4-1916193: App uninstall event',
      examples: [null],
    }),
    properties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings specifying the properties of the event associated with the subscription.',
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
          "An array of strings specifying the actions that trigger the subscription. Valid actions include  'ASSOCIATION_ADDED' and 'ASSOCIATION_REMOVED'.",
        examples: [null],
      },
    ),
    associatedObjectTypeIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the type identifiers of the associated objects involved in the subscription. If present, events will only fire if the TO objectTypeId in the association is included in this array.  ',
      examples: [null],
    }),
    objectIds: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing the unique identifiers of the objects involved in the subscription.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'A string representing the type identifier of the object involved in the subscription. For example "0-1" for Contacts. This corresponds to the FROM side of the association. An objectTypeId of "0-1" would match a CONTACT_TO_COMPANY association change.  ',
      examples: [null],
    }),
    portalId: Type.Integer({
      description: 'An integer representing the unique identifier of the HubSpot portal.',
      examples: [null],
    }),
    subscriptionType: Type.Optional(
      Type.Literal('ASSOCIATION', {
        description:
          "A string indicating the type of subscription, which is 'ASSOCIATION' by default.",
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
      description: 'An array of strings to be processed. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputString', examples: [null] },
)

export type BatchInputString = Static<typeof BatchInputStringSchema>

export const SubscriptionBatchUpdateRequestSchema = Type.Object(
  {
    active: Type.Boolean({
      description: 'A boolean indicating whether the subscription is active.',
      examples: [null],
    }),
    id: Type.Integer({
      description: 'The unique identifier for the subscription. It is an integer.',
      examples: [null],
    }),
  },
  { ref: 'SubscriptionBatchUpdateRequest', examples: [null] },
)

export type SubscriptionBatchUpdateRequest = Static<typeof SubscriptionBatchUpdateRequestSchema>

export const BatchInputSubscriptionBatchUpdateRequestSchema = Type.Object(
  {
    inputs: Type.Array(SubscriptionBatchUpdateRequestSchema, {
      description:
        'An array of SubscriptionBatchUpdateRequest objects, each representing a subscription to be updated. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputSubscriptionBatchUpdateRequest', examples: [null] },
)

export type BatchInputSubscriptionBatchUpdateRequest = Static<
  typeof BatchInputSubscriptionBatchUpdateRequestSchema
>

export const JournalFetchResponseSchema = Type.Object(
  {
    currentOffset: Type.String({
      format: 'uuid',
      description:
        'The unique identifier for the current offset of the journal entry, formatted as a UUID.',
      examples: [null],
    }),
    expiresAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the URL will expire, in ISO 8601 format.',
      examples: [null],
    }),
    url: Type.String({
      description: 'The Pre-signed S3 URL where the journal entry can be accessed. It is a string.',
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
        description: 'A map of link names to associated URIs related to the batch operation.',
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
        'An array of results from the batch operation, each represented as a JournalFetchResponse object.',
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
          'An object containing additional context about the error condition, with each property being an array of strings.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'An array of ErrorDetail objects providing further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string that uniquely identifies the error instance.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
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
          description: 'An object providing more specific categorization of the error.',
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
      description: 'The date and time when the batch process was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of standard errors that occurred during the batch process, providing details about each error.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs, providing additional context or actions related to the batch process.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors that occurred during the batch process.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the batch request was made, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(JournalFetchResponseSchema, {
      description:
        'An array of journal fetch responses, each representing a result from the batch process.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch process started, in ISO 8601 format.',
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
          "The current status of the batch process. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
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
    active: Type.Boolean({
      description: 'A boolean indicating whether the subscription is currently active.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the subscription was created, in ISO 8601 format.',
      examples: [null],
    }),
    eventType: Type.Union(
      [
        Type.Literal('company.associationChange'),
        Type.Literal('company.creation'),
        Type.Literal('company.deletion'),
        Type.Literal('company.merge'),
        Type.Literal('company.propertyChange'),
        Type.Literal('company.restore'),
        Type.Literal('contact.associationChange'),
        Type.Literal('contact.creation'),
        Type.Literal('contact.deletion'),
        Type.Literal('contact.merge'),
        Type.Literal('contact.privacyDeletion'),
        Type.Literal('contact.propertyChange'),
        Type.Literal('contact.restore'),
        Type.Literal('conversation.creation'),
        Type.Literal('conversation.deletion'),
        Type.Literal('conversation.newMessage'),
        Type.Literal('conversation.privacyDeletion'),
        Type.Literal('conversation.propertyChange'),
        Type.Literal('deal.associationChange'),
        Type.Literal('deal.creation'),
        Type.Literal('deal.deletion'),
        Type.Literal('deal.merge'),
        Type.Literal('deal.propertyChange'),
        Type.Literal('deal.restore'),
        Type.Literal('event.completed'),
        Type.Literal('line_item.associationChange'),
        Type.Literal('line_item.creation'),
        Type.Literal('line_item.deletion'),
        Type.Literal('line_item.merge'),
        Type.Literal('line_item.propertyChange'),
        Type.Literal('line_item.restore'),
        Type.Literal('object.associationChange'),
        Type.Literal('object.creation'),
        Type.Literal('object.deletion'),
        Type.Literal('object.merge'),
        Type.Literal('object.propertyChange'),
        Type.Literal('object.restore'),
        Type.Literal('product.creation'),
        Type.Literal('product.deletion'),
        Type.Literal('product.merge'),
        Type.Literal('product.propertyChange'),
        Type.Literal('product.restore'),
        Type.Literal('ticket.associationChange'),
        Type.Literal('ticket.creation'),
        Type.Literal('ticket.deletion'),
        Type.Literal('ticket.merge'),
        Type.Literal('ticket.propertyChange'),
        Type.Literal('ticket.restore'),
      ],
      {
        description:
          'The type of event that triggers the subscription. Valid values include various property changes, creations, deletions, merges, restores, and association changes for different HubSpot objects.',
        examples: [null],
      },
    ),
    eventTypeName: Type.Optional(
      Type.String({
        description: 'The name of the event type for the subscription.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description:
        'The unique identifier for the subscription. It is an integer formatted as int64.',
      examples: [null],
    }),
    objectTypeId: Type.Optional(
      Type.String({
        description:
          'The identifier for the object type associated with the subscription. It is a string.',
        examples: [null],
      }),
    ),
    propertyName: Type.Optional(
      Type.String({
        description:
          'The name of the property associated with the subscription event, if applicable.',
        examples: [null],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the subscription was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'SubscriptionResponse', examples: [null] },
)

export type SubscriptionResponse = Static<typeof SubscriptionResponseSchema>

export const BatchResponseSubscriptionResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs providing additional information about the batch operation.',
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
    results: Type.Array(SubscriptionResponseSchema, {
      description:
        'An array containing the results of the batch operation, with each item representing an individual subscription response.',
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
  { ref: 'BatchResponseSubscriptionResponse', examples: [null] },
)

export type BatchResponseSubscriptionResponse = Static<
  typeof BatchResponseSubscriptionResponseSchema
>

export const BatchResponseSubscriptionResponseWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch processing was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch processing.',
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
        description: 'The total number of errors encountered during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch request was initially made, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(SubscriptionResponseSchema, {
      description:
        'An array of SubscriptionResponse objects representing the results of each subscription update processed in the batch.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch processing began, in ISO 8601 format.',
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
  { ref: 'BatchResponseSubscriptionResponseWithErrors', examples: [null] },
)

export type BatchResponseSubscriptionResponseWithErrors = Static<
  typeof BatchResponseSubscriptionResponseWithErrorsSchema
>

export const SubscriptionResponse1Schema = Type.Object(
  {
    actionOverrides: Type.Optional(
      Type.Record(Type.String(), ActionOverrideRequestSchema, {
        description:
          'An object containing action overrides, where each key is an action and the value is an ActionOverrideRequest object.',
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
          "A list of actions that trigger the subscription. Possible values include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE', 'ASSOCIATION_ADDED', 'ASSOCIATION_REMOVED', 'SNAPSHOT', 'APP_INSTALL', 'APP_UNINSTALL', 'ADDED_TO_LIST', 'REMOVED_FROM_LIST', and 'GDPR_DELETE'.",
        examples: [null],
      },
    ),
    appId: Type.Integer({
      description:
        'The unique identifier for the app associated with the subscription. It is an integer formatted as int64.',
      examples: [null],
    }),
    associatedObjectTypeIds: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description: 'A list of associated object type IDs. Each ID is a string.',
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
          'The ID of the user who created the subscription. It is an integer formatted as int64.',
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
      description:
        'The unique identifier for the subscription. It is an integer formatted as int64.',
      examples: [null],
    }),
    listIds: Type.Optional(
      Type.Array(Type.Integer({ examples: [null] }), {
        description:
          'A list of list IDs associated with the subscription. Each ID is an integer formatted as int64.',
        examples: [null],
      }),
    ),
    objectIds: Type.Optional(
      Type.Array(Type.Integer({ examples: [null] }), {
        description:
          'A list of object IDs associated with the subscription. Each ID is an integer formatted as int64.',
        examples: [null],
      }),
    ),
    objectTypeId: Type.String({
      description:
        'The identifier for the object type associated with the subscription. It is a string.',
      examples: [null],
    }),
    portalId: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier for the portal associated with the subscription. It is an integer formatted as int64.',
        examples: [null],
      }),
    ),
    properties: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'A list of property names associated with the subscription. Each property is a string.',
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
          "The type of subscription, which can be one of the following: 'OBJECT', 'ASSOCIATION', 'EVENT', 'APP_LIFECYCLE_EVENT', 'LIST_MEMBERSHIP', or 'GDPR_PRIVACY_DELETION'.",
        examples: [null],
      },
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the subscription was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'SubscriptionResponse_1', examples: [null] },
)

export type SubscriptionResponse1 = Static<typeof SubscriptionResponse1Schema>

export const CollectionResponseSubscriptionResponseNoPagingSchema = Type.Object(
  {
    results: Type.Array(SubscriptionResponse1Schema, {
      description:
        "An array of SubscriptionResponse objects, each representing a subscription's details such as actions, appId, createdAt, and other relevant properties.",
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
        "A string indicating the type of filter being applied. Valid value is 'CRM_OBJECT_PROPERTY'.",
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
          "A string specifying the operation to be performed in the condition. Valid values include 'EQ', 'N_EQ', 'LT', 'GT', 'LTE', 'GTE', 'CONTAINS', 'STARTS_WITH', 'ENDS_WITH', 'IN', 'NOT_IN', 'IS_EMPTY', and 'IS_NOT_EMPTY'.",
        examples: [null],
      },
    ),
    property: Type.String({
      description:
        'A string representing the specific property of the CRM object that the condition applies to.',
      examples: [null],
    }),
    value: Type.Optional(
      Type.String({
        description:
          'A string representing the value to be compared against the specified property when using single-value operators.',
        examples: [null],
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          "An array of strings used to specify multiple values for comparison when using operators that support multiple values, such as 'IN' or 'NOT_IN'.",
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
      description:
        'An integer representing the unique identifier of the CRM object for which the snapshot is requested.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'A string representing the type identifier of the CRM object, specifying what kind of object it is within HubSpot.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description:
        'An integer representing the unique identifier of the HubSpot account (portal) where the CRM object resides.',
      examples: [null],
    }),
    properties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings, each representing a property of the CRM object that should be included in the snapshot.',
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
        'An integer representing the unique identifier of the CRM object for which the snapshot is taken.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'A string indicating the type of the CRM object, such as contact, company, or deal.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description:
        'An integer representing the unique identifier of the HubSpot portal associated with the CRM object.',
      examples: [null],
    }),
    snapshotStatusId: Type.String({
      format: 'uuid',
      description:
        'A UUID string representing the status identifier of the snapshot request, indicating the current state of the snapshot process.',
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
        'An array of CrmObjectSnapshotResponse objects, each representing the result of a snapshot operation for a specific CRM object. This property is required.',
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
        'An array of conditions that define the criteria for the filter. Each condition specifies a property, an operator, and optionally a value or values.',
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
        'The unique identifier of the subscription to which the filter will be applied. It is an integer formatted as int64.',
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
        'The unique identifier for the created filter. It is an integer formatted as int64.',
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
      description: 'The unique identifier for the filter. It is an integer in int64 format.',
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
          "An array of strings specifying the actions that trigger the subscription. Valid action is 'GDPR_DELETE'. ",
        examples: [null],
      },
    ),
    objectTypeId: Type.String({
      description:
        'A string representing the unique identifier for the type of object associated with the subscription.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description:
        'An integer representing the unique identifier for the HubSpot portal that is being listened to for changes. ',
      examples: [null],
    }),
    subscriptionType: Type.Optional(
      Type.Literal('GDPR_PRIVACY_DELETION', {
        description:
          'A string indicating the type of subscription. GDPR_PRIVACY_DELETION is the only valid option for GdprPrivacyDeletionSubscriptionUpsertRequest. ',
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
          "An array of strings specifying the actions that trigger the subscription. Valid actions include 'ADDED_TO_LIST', and 'REMOVED_FROM_LIST'",
        examples: [null],
      },
    ),
    listIds: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing the IDs of the lists involved in the subscription. Empty means listen to all lists.',
      examples: [null],
    }),
    objectIds: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing the IDs of the objects associated with the subscription. Empty means listen to all objectsIds.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description:
        'An integer representing the ID of the portal where the subscription is being managed.',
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
          "An array of strings specifying the actions that trigger the subscription. Valid actions include 'CREATE', 'UPDATE', 'DELETE', 'MERGE', 'RESTORE'.",
        examples: [null],
      },
    ),
    objectIds: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing the IDs of the objects involved in the subscription. Empty means listen to all objectIds.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'A string that identifies the type of object for which the subscription is being created or updated. For example "0-1" for contacts.',
      examples: [null],
    }),
    portalId: Type.Integer({
      description: 'An integer representing the portal ID associated with the subscription.',
      examples: [null],
    }),
    properties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings listing the properties of the objects that are relevant to the subscription. Empty means listen to all properties.',
      examples: [null],
    }),
    subscriptionType: Type.Optional(
      Type.Literal('OBJECT', {
        description:
          "A string indicating the type of subscription. The default and only valid value is 'OBJECT'.",
        examples: [null],
        default: 'OBJECT',
      }),
    ),
  },
  { ref: 'ObjectSubscriptionUpsertRequest', examples: [null] },
)

export type ObjectSubscriptionUpsertRequest = Static<typeof ObjectSubscriptionUpsertRequestSchema>

export const ThrottlingSettingsSchema = Type.Object(
  {
    maxConcurrentRequests: Type.Integer({
      description: 'The maximum number of concurrent requests allowed. This is an integer value.',
      examples: [null],
    }),
  },
  { ref: 'ThrottlingSettings', examples: [null] },
)

export type ThrottlingSettings = Static<typeof ThrottlingSettingsSchema>

export const SettingsChangeRequestSchema = Type.Object(
  {
    targetUrl: Type.String({
      description: 'The URL to which webhook events will be sent. It is a string.',
      examples: [null],
    }),
    throttling: ThrottlingSettingsSchema,
  },
  { ref: 'SettingsChangeRequest', examples: [null] },
)

export type SettingsChangeRequest = Static<typeof SettingsChangeRequestSchema>

export const SettingsResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the webhook settings were created, in ISO 8601 format.',
      examples: [null],
    }),
    targetUrl: Type.String({
      description: 'The URL to which the webhook events will be sent. It is a string.',
      examples: [null],
    }),
    throttling: ThrottlingSettingsSchema,
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the webhook settings were last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'SettingsResponse', examples: [null] },
)

export type SettingsResponse = Static<typeof SettingsResponseSchema>

export const SnapshotStatusResponseSchema = Type.Object(
  {
    completedAt: Type.Optional(
      Type.Integer({
        description:
          'The timestamp indicating when the snapshot operation was completed, represented as a Unix timestamp in milliseconds.',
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
            "A code representing the error that occurred, if any. Possible values are 'TIMEOUT', 'VALIDATION_ERROR', 'INTERNAL_ERROR', and 'PERMISSION_DENIED'.",
          examples: [null],
        },
      ),
    ),
    id: Type.String({
      format: 'uuid',
      description: 'The unique identifier for the snapshot operation, represented as a UUID.',
      examples: [null],
    }),
    initiatedAt: Type.Integer({
      description:
        'The timestamp indicating when the snapshot operation was initiated, represented as a Unix timestamp in milliseconds.',
      examples: [null],
    }),
    message: Type.Optional(
      Type.String({
        description:
          'A descriptive message providing additional information about the snapshot operation or error.',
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
          "The current status of the snapshot. Valid values include 'PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED', and 'EXPIRED'.",
        examples: [null],
      },
    ),
  },
  { ref: 'SnapshotStatusResponse', examples: [null] },
)

export type SnapshotStatusResponse = Static<typeof SnapshotStatusResponseSchema>

export const SubscriptionCreateRequestSchema = Type.Object(
  {
    active: Type.Boolean({
      description: 'A boolean indicating whether the subscription is active.',
      examples: [null],
    }),
    eventType: Type.Union(
      [
        Type.Literal('company.associationChange'),
        Type.Literal('company.creation'),
        Type.Literal('company.deletion'),
        Type.Literal('company.merge'),
        Type.Literal('company.propertyChange'),
        Type.Literal('company.restore'),
        Type.Literal('contact.associationChange'),
        Type.Literal('contact.creation'),
        Type.Literal('contact.deletion'),
        Type.Literal('contact.merge'),
        Type.Literal('contact.privacyDeletion'),
        Type.Literal('contact.propertyChange'),
        Type.Literal('contact.restore'),
        Type.Literal('conversation.creation'),
        Type.Literal('conversation.deletion'),
        Type.Literal('conversation.newMessage'),
        Type.Literal('conversation.privacyDeletion'),
        Type.Literal('conversation.propertyChange'),
        Type.Literal('deal.associationChange'),
        Type.Literal('deal.creation'),
        Type.Literal('deal.deletion'),
        Type.Literal('deal.merge'),
        Type.Literal('deal.propertyChange'),
        Type.Literal('deal.restore'),
        Type.Literal('event.completed'),
        Type.Literal('line_item.associationChange'),
        Type.Literal('line_item.creation'),
        Type.Literal('line_item.deletion'),
        Type.Literal('line_item.merge'),
        Type.Literal('line_item.propertyChange'),
        Type.Literal('line_item.restore'),
        Type.Literal('object.associationChange'),
        Type.Literal('object.creation'),
        Type.Literal('object.deletion'),
        Type.Literal('object.merge'),
        Type.Literal('object.propertyChange'),
        Type.Literal('object.restore'),
        Type.Literal('product.creation'),
        Type.Literal('product.deletion'),
        Type.Literal('product.merge'),
        Type.Literal('product.propertyChange'),
        Type.Literal('product.restore'),
        Type.Literal('ticket.associationChange'),
        Type.Literal('ticket.creation'),
        Type.Literal('ticket.deletion'),
        Type.Literal('ticket.merge'),
        Type.Literal('ticket.propertyChange'),
        Type.Literal('ticket.restore'),
      ],
      {
        description:
          'A string representing the type of event to subscribe to. Valid values include various property changes, creations, deletions, merges, restorations, association changes, and event completions.',
        examples: [null],
      },
    ),
    eventTypeName: Type.Optional(
      Type.String({
        description: 'A string providing a human-readable name for the event type.',
        examples: [null],
      }),
    ),
    objectTypeId: Type.Optional(
      Type.String({
        description:
          'A string representing the ID of the object type associated with the subscription.',
        examples: [null],
      }),
    ),
    propertyName: Type.Optional(
      Type.String({
        description:
          'A string indicating the specific property name related to the event type, if applicable.',
        examples: [null],
      }),
    ),
  },
  { ref: 'SubscriptionCreateRequest', examples: [null] },
)

export type SubscriptionCreateRequest = Static<typeof SubscriptionCreateRequestSchema>

export const SubscriptionListResponseSchema = Type.Object(
  {
    results: Type.Array(SubscriptionResponseSchema, {
      description:
        "An array of subscription responses, each detailing a specific subscription's properties and status.",
      examples: [null],
    }),
  },
  { ref: 'SubscriptionListResponse', examples: [null] },
)

export type SubscriptionListResponse = Static<typeof SubscriptionListResponseSchema>

export const SubscriptionPatchRequestSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether the subscription is active. If true, the subscription is active; if false, it is inactive.',
        examples: [null],
      }),
    ),
    enabled: Type.Optional(Type.Boolean({ examples: [null] })),
  },
  { ref: 'SubscriptionPatchRequest', examples: [null] },
)

export type SubscriptionPatchRequest = Static<typeof SubscriptionPatchRequestSchema>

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
