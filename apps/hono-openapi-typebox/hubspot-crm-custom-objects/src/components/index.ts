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
  { ref: 'ErrorDetail', examples: [null] },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The main category of the error.', examples: [null] }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description: 'Additional context-specific information related to the error.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'The detailed error objects.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({ description: 'A unique ID for the error instance.', examples: [null] }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'URLs linking to documentation or resources associated with the error.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A human-readable string describing the error and possible remediation steps.',
      examples: [null],
    }),
    status: Type.String({
      description: 'The HTTP status code associated with the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'A more specific error category within each main category.',
          examples: [null],
        },
      ),
    ),
  },
  {
    ref: 'StandardError',
    description:
      'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
    examples: [null],
  },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description: 'A paging cursor token for retrieving subsequent pages.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A URL that can be used to retrieve the next page results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description: 'A paging cursor token for retrieving previous pages.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: "A URL that can be used to retrieve the previous pages' results.",
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  { ref: 'Paging', examples: [null] },
)

export type Paging = Static<typeof PagingSchema>

export const AssociatedIdSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID for the association type.', examples: [null] }),
    type: Type.String({ description: 'The type of associations.', examples: ['deal_to_contact'] }),
  },
  {
    ref: 'AssociatedId',
    description: 'Contains the id and type of an association',
    examples: [null],
  },
)

export type AssociatedId = Static<typeof AssociatedIdSchema>

export const CollectionResponseAssociatedIdSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(AssociatedIdSchema, { examples: [null] }),
  },
  { ref: 'CollectionResponseAssociatedId', examples: [null] },
)

export type CollectionResponseAssociatedId = Static<typeof CollectionResponseAssociatedIdSchema>

export const ValueWithTimestampSchema = Type.Object(
  {
    sourceId: Type.Optional(
      Type.String({ description: 'The unique ID of the property.', examples: [null] }),
    ),
    sourceLabel: Type.Optional(
      Type.String({ description: 'A human-readable label.', examples: [null] }),
    ),
    sourceType: Type.String({ description: 'The property type.', examples: [null] }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'The timestamp when the property was updated, in ISO 8601 format.',
      examples: [null],
    }),
    updatedByUserId: Type.Optional(
      Type.Integer({
        description: 'The ID of the user who last updated the property.',
        examples: [null],
      }),
    ),
    value: Type.String({ description: 'The property value.', examples: [null] }),
  },
  {
    ref: 'ValueWithTimestamp',
    description: 'Property model that includes timestamp.',
    examples: [null],
  },
)

export type ValueWithTimestamp = Static<typeof ValueWithTimestampSchema>

export const SimplePublicObjectSchema = Type.Object(
  {
    archived: Type.Boolean({ description: 'Whether the object is archived.', examples: [null] }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the object was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the object was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({ description: 'The unique ID of the object.', examples: [null] }),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'An identifier used for tracing the write request for the object.',
        examples: [null],
      }),
    ),
    properties: Type.Record(
      Type.String(),
      Type.Union([Type.String({ examples: [null] }), Type.Null()]),
      {
        description: 'Key-value pairs representing the properties of the object.',
        examples: [null],
      },
    ),
    propertiesWithHistory: Type.Optional(
      Type.Record(Type.String(), Type.Array(ValueWithTimestampSchema, { examples: [null] }), {
        description:
          'Key-value pairs representing the properties of the object along with their history.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the object was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    url: Type.Optional(
      Type.String({ description: 'The URL associated with the object.', examples: [null] }),
    ),
  },
  { ref: 'SimplePublicObject', description: 'A simple public object.', examples: [null] },
)

export type SimplePublicObject = Static<typeof SimplePublicObjectSchema>

export const CollectionResponseWithTotalSimplePublicObjectSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(SimplePublicObjectSchema, { examples: [null] }),
    total: Type.Integer({ description: 'The number of available results', examples: [null] }),
  },
  {
    ref: 'CollectionResponseWithTotalSimplePublicObject',
    description:
      'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
    examples: [null],
  },
)

export type CollectionResponseWithTotalSimplePublicObject = Static<
  typeof CollectionResponseWithTotalSimplePublicObjectSchema
>

export const LabelsBetweenObjectPairSchema = Type.Object(
  {
    fromObjectId: Type.String({ description: 'Source unique ID of the object.', examples: [null] }),
    fromObjectTypeId: Type.String({ description: 'Source object type.', examples: [null] }),
    labels: Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
    toObjectId: Type.String({ description: 'Target unique ID of the object.', examples: [null] }),
    toObjectTypeId: Type.String({ description: 'Target object type.', examples: [null] }),
  },
  {
    ref: 'LabelsBetweenObjectPair',
    description: 'The relationship descriptors applicable between two object types.',
    examples: [null],
  },
)

export type LabelsBetweenObjectPair = Static<typeof LabelsBetweenObjectPairSchema>

export const PublicObjectIdSchema = Type.Object(
  { id: Type.String({ description: 'The unique ID of the object.', examples: [null] }) },
  { ref: 'PublicObjectId', description: 'Contains the Id of a Public Object', examples: [null] },
)

export type PublicObjectId = Static<typeof PublicObjectIdSchema>

export const AssociationSpecSchema = Type.Object(
  {
    associationCategory: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description: 'The category of the association, such as "HUBSPOT_DEFINED".',
        examples: [null],
      },
    ),
    associationTypeId: Type.Integer({
      description: 'The ID representing the specific type of association.',
      examples: [null],
    }),
  },
  {
    ref: 'AssociationSpec',
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
    examples: [null],
  },
)

export type AssociationSpec = Static<typeof AssociationSpecSchema>

export const PublicAssociationsForObjectSchema = Type.Object(
  { to: PublicObjectIdSchema, types: Type.Array(AssociationSpecSchema, { examples: [null] }) },
  { ref: 'PublicAssociationsForObject', examples: [null] },
)

export type PublicAssociationsForObject = Static<typeof PublicAssociationsForObjectSchema>

export const BatchResponseSimplePublicObjectSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(Type.Array(StandardErrorSchema, { examples: [null] })),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'An object containing relevant links related to the batch request.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The total number of errors that occurred during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(SimplePublicObjectSchema, { examples: [null] }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the batch processing began, in ISO 8601 format.',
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
          'The status of the batch processing request. The expected value is "COMPLETE".',
        examples: [null],
      },
    ),
  },
  {
    ref: 'BatchResponseSimplePublicObject',
    description: 'A public object batch response object',
    examples: [null],
  },
)

export type BatchResponseSimplePublicObject = Static<typeof BatchResponseSimplePublicObjectSchema>

export const FilterSchema = Type.Object(
  {
    highValue: Type.Optional(
      Type.String({
        description: 'The upper boundary value when using ranged-based filters.',
        examples: [null],
      }),
    ),
    operator: Type.Union(
      [
        Type.Literal('BETWEEN'),
        Type.Literal('CONTAINS_TOKEN'),
        Type.Literal('EQ'),
        Type.Literal('GT'),
        Type.Literal('GTE'),
        Type.Literal('HAS_PROPERTY'),
        Type.Literal('IN'),
        Type.Literal('LT'),
        Type.Literal('LTE'),
        Type.Literal('NEQ'),
        Type.Literal('NOT_CONTAINS_TOKEN'),
        Type.Literal('NOT_HAS_PROPERTY'),
        Type.Literal('NOT_IN'),
      ],
      { description: 'null', examples: [null] },
    ),
    propertyName: Type.String({
      description: 'The name of the property to apply the filter to.',
      examples: [null],
    }),
    value: Type.Optional(
      Type.String({ description: 'The value to match against the property.', examples: [null] }),
    ),
    values: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description: 'The values to match against the property.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Filter',
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
    examples: [null],
  },
)

export type Filter = Static<typeof FilterSchema>

export const FilterGroupSchema = Type.Object(
  { filters: Type.Array(FilterSchema, { examples: [null] }) },
  { ref: 'FilterGroup', examples: [null] },
)

export type FilterGroup = Static<typeof FilterGroupSchema>

export const ForwardPagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema) },
  { ref: 'ForwardPaging', examples: [null] },
)

export type ForwardPaging = Static<typeof ForwardPagingSchema>

export const SimplePublicObjectIdSchema = Type.Object(
  { id: Type.String({ description: 'The unique ID of the object.', examples: ['430001'] }) },
  {
    ref: 'SimplePublicObjectId',
    description: 'Contains the Id of a Public Object',
    examples: [null],
  },
)

export type SimplePublicObjectId = Static<typeof SimplePublicObjectIdSchema>

export const BatchReadInputSimplePublicObjectIdSchema = Type.Object(
  {
    idProperty: Type.Optional(
      Type.String({
        description:
          'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
        examples: [null],
      }),
    ),
    inputs: Type.Array(SimplePublicObjectIdSchema, { examples: [null] }),
    properties: Type.Array(Type.String({ examples: [null] }), {
      description: 'Key-value pairs for setting properties for the new object.',
      examples: [null],
    }),
    propertiesWithHistory: Type.Array(Type.String({ examples: [null] }), {
      description: 'Key-value pairs for setting properties for the new object and their histories.',
      examples: [null],
    }),
  },
  {
    ref: 'BatchReadInputSimplePublicObjectId',
    description:
      'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
    examples: [null],
  },
)

export type BatchReadInputSimplePublicObjectId = Static<
  typeof BatchReadInputSimplePublicObjectIdSchema
>

export const SimplePublicUpsertObjectSchema = Type.Object(
  {
    archived: Type.Boolean({ description: 'Whether the object is archived.', examples: [null] }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the object was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the object was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({ description: 'The unique ID of the object.', examples: [null] }),
    new: Type.Boolean({ description: 'Whether the property is new.', examples: [null] }),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'An identifier used for tracing the write request for the object.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Key value pairs representing the properties of the object.',
      examples: [null],
    }),
    propertiesWithHistory: Type.Optional(
      Type.Record(Type.String(), Type.Array(ValueWithTimestampSchema, { examples: [null] }), {
        description:
          'Key-value pairs representing the properties of the object along with their history.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the object was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    url: Type.Optional(
      Type.String({ description: 'The URL associated with the object.', examples: [null] }),
    ),
  },
  {
    ref: 'SimplePublicUpsertObject',
    description: 'Represents a CRM object that has either been created or updated (upserted)',
    examples: [null],
  },
)

export type SimplePublicUpsertObject = Static<typeof SimplePublicUpsertObjectSchema>

export const BatchResponseSimplePublicUpsertObjectSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(Type.Array(StandardErrorSchema, { examples: [null] })),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'An object containing relevant links related to the batch request.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The total number of errors that occurred during the operation.',
        examples: [10],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(SimplePublicUpsertObjectSchema, { examples: [null] }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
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
          'The status of the batch processing request. The expected value is "COMPLETE".',
        examples: [null],
      },
    ),
  },
  {
    ref: 'BatchResponseSimplePublicUpsertObject',
    description:
      'Represents the result of a batch upsert operation, including the operation’s status, timestamps, and a list of successfully created or updated objects.',
    examples: [null],
  },
)

export type BatchResponseSimplePublicUpsertObject = Static<
  typeof BatchResponseSimplePublicUpsertObjectSchema
>

export const BatchInputSimplePublicObjectIdSchema = Type.Object(
  { inputs: Type.Array(SimplePublicObjectIdSchema, { examples: [null] }) },
  { ref: 'BatchInputSimplePublicObjectId', examples: [null] },
)

export type BatchInputSimplePublicObjectId = Static<typeof BatchInputSimplePublicObjectIdSchema>

export const SimplePublicObjectBatchInputUpsertSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique ID of the object.', examples: [null] }),
    idProperty: Type.Optional(
      Type.String({
        description: 'The name of a property whose values are unique for this object',
        examples: [null],
      }),
    ),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'An identifier for tracing the creation request.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Key value pairs representing the properties of the object.',
      examples: [null],
    }),
  },
  {
    ref: 'SimplePublicObjectBatchInputUpsert',
    description:
      'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
    examples: [null],
  },
)

export type SimplePublicObjectBatchInputUpsert = Static<
  typeof SimplePublicObjectBatchInputUpsertSchema
>

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = Type.Object(
  { inputs: Type.Array(SimplePublicObjectBatchInputUpsertSchema, { examples: [null] }) },
  { ref: 'BatchInputSimplePublicObjectBatchInputUpsert', examples: [null] },
)

export type BatchInputSimplePublicObjectBatchInputUpsert = Static<
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema
>

export const PublicDefaultAssociationSchema = Type.Object(
  { associationSpec: AssociationSpecSchema, from: PublicObjectIdSchema, to: PublicObjectIdSchema },
  { ref: 'PublicDefaultAssociation', examples: [null] },
)

export type PublicDefaultAssociation = Static<typeof PublicDefaultAssociationSchema>

export const PublicObjectSearchRequestSchema = Type.Object(
  {
    after: Type.String({
      description: 'A paging cursor token for retrieving subsequent pages.',
      examples: [null],
    }),
    filterGroups: Type.Array(FilterGroupSchema, {
      description: 'Up to 6 groups of filters defining additional query criteria.',
      examples: [null],
    }),
    limit: Type.Integer({
      description: 'The maximum results to return, up to 200 objects.',
      examples: [null],
    }),
    properties: Type.Array(Type.String({ examples: [null] }), {
      description: 'A list of property names to include in the response.',
      examples: [null],
    }),
    query: Type.Optional(
      Type.String({
        description: 'The search query string, up to 3000 characters.',
        examples: [null],
      }),
    ),
    sorts: Type.Array(Type.String({ examples: [null] }), {
      description: 'Specifies sorting order based on object properties.',
      examples: [null],
    }),
  },
  { ref: 'PublicObjectSearchRequest', description: 'Describes a search request', examples: [null] },
)

export type PublicObjectSearchRequest = Static<typeof PublicObjectSearchRequestSchema>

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

export const SimplePublicObjectInputSchema = Type.Object(
  {
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Key value pairs representing the properties of the object.',
      examples: [null],
    }),
  },
  {
    ref: 'SimplePublicObjectInput',
    description:
      'Represents the input required to create or update a CRM object, containing an object with property names and their corresponding values.',
    examples: [null],
  },
)

export type SimplePublicObjectInput = Static<typeof SimplePublicObjectInputSchema>

export const BatchResponsePublicDefaultAssociationSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(Type.Array(StandardErrorSchema, { examples: [null] })),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'An object containing relevant links related to the batch request.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The total number of errors that occurred during the operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicDefaultAssociationSchema, { examples: [null] }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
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
          'The status of the batch processing request. Can be: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
        examples: [null],
      },
    ),
  },
  {
    ref: 'BatchResponsePublicDefaultAssociation',
    description: 'The response returned after performing a batch operation on associations.',
    examples: [null],
  },
)

export type BatchResponsePublicDefaultAssociation = Static<
  typeof BatchResponsePublicDefaultAssociationSchema
>

export const SimplePublicObjectWithAssociationsSchema = Type.Object(
  {
    archived: Type.Boolean({ description: 'Whether the object is archived.', examples: [null] }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the object was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    associations: Type.Optional(
      Type.Record(Type.String(), CollectionResponseAssociatedIdSchema, {
        description: 'A list defining relationships with other objects.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the object was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({ description: 'The unique ID of the object.', examples: [null] }),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'An identifier used for tracing the creation or update request of the object.',
        examples: [null],
      }),
    ),
    properties: Type.Record(
      Type.String(),
      Type.Union([Type.String({ examples: [null] }), Type.Null()]),
      {
        description: 'Key value pairs representing the properties of the object.',
        examples: [null],
      },
    ),
    propertiesWithHistory: Type.Optional(
      Type.Record(Type.String(), Type.Array(ValueWithTimestampSchema, { examples: [null] }), {
        description:
          'Key-value pairs representing the properties of the object along with their history.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the object was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    url: Type.Optional(
      Type.String({
        description:
          'The URL on the API that provide direct navigation to the corresponding UI pages for the connectors.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'SimplePublicObjectWithAssociations',
    description:
      'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
    examples: [null],
  },
)

export type SimplePublicObjectWithAssociations = Static<
  typeof SimplePublicObjectWithAssociationsSchema
>

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(SimplePublicObjectWithAssociationsSchema, { examples: [null] }),
  },
  { ref: 'CollectionResponseSimplePublicObjectWithAssociationsForwardPaging', examples: [null] },
)

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = Static<
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema
>

export const PublicMergeInputSchema = Type.Object(
  {
    objectIdToMerge: Type.String({
      description: 'The ID of the object that will be merged into the primary object.',
      examples: [null],
    }),
    primaryObjectId: Type.String({
      description: 'The ID of the primary object into which another object will be merged.',
      examples: [null],
    }),
  },
  { ref: 'PublicMergeInput', description: 'Input data for merging two records.', examples: [null] },
)

export type PublicMergeInput = Static<typeof PublicMergeInputSchema>

export const SimplePublicObjectBatchInputSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The id to be updated. This can be the object id, or the unique property value of the idProperty property',
      examples: [null],
    }),
    idProperty: Type.Optional(
      Type.String({
        description: 'The name of a property whose values are unique for this object',
        examples: ['my_unique_property_name'],
      }),
    ),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'A unique identifier for tracing the request.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Key-value pairs representing the properties of the object.',
      examples: [null],
    }),
  },
  {
    ref: 'SimplePublicObjectBatchInput',
    description:
      'Contains an array of CRM object records to be processed in a batch operation, each defined by their ID and properties.',
    examples: [null],
  },
)

export type SimplePublicObjectBatchInput = Static<typeof SimplePublicObjectBatchInputSchema>

export const BatchInputSimplePublicObjectBatchInputSchema = Type.Object(
  { inputs: Type.Array(SimplePublicObjectBatchInputSchema, { examples: [null] }) },
  { ref: 'BatchInputSimplePublicObjectBatchInput', examples: [null] },
)

export type BatchInputSimplePublicObjectBatchInput = Static<
  typeof BatchInputSimplePublicObjectBatchInputSchema
>

export const SimplePublicObjectBatchInputForCreateSchema = Type.Object(
  {
    associations: Type.Array(PublicAssociationsForObjectSchema, { examples: [null] }),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'An identifier used for tracing the creation or update request of the object.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Key value pairs representing the properties of the object.',
      examples: [null],
    }),
  },
  {
    ref: 'SimplePublicObjectBatchInputForCreate',
    description:
      'An input object that contains a collection of objects to be created together in a batch.',
    examples: [null],
  },
)

export type SimplePublicObjectBatchInputForCreate = Static<
  typeof SimplePublicObjectBatchInputForCreateSchema
>

export const SimplePublicObjectInputForCreateSchema = Type.Object(
  {
    associations: Type.Array(PublicAssociationsForObjectSchema, { examples: [null] }),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Key-value pairs for setting properties for the new object.',
      examples: [null],
    }),
  },
  {
    ref: 'SimplePublicObjectInputForCreate',
    description:
      'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
    examples: [null],
  },
)

export type SimplePublicObjectInputForCreate = Static<typeof SimplePublicObjectInputForCreateSchema>

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = Type.Object(
  { inputs: Type.Array(SimplePublicObjectBatchInputForCreateSchema, { examples: [null] }) },
  { ref: 'BatchInputSimplePublicObjectBatchInputForCreate', examples: [null] },
)

export type BatchInputSimplePublicObjectBatchInputForCreate = Static<
  typeof BatchInputSimplePublicObjectBatchInputForCreateSchema
>

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.objects.appointments.read': 'Read appointments',
        'crm.objects.appointments.sensitive.read.v2': 'Read appointments (sensitive)',
        'crm.objects.appointments.sensitive.write.v2': 'Write appointments (sensitive)',
        'crm.objects.appointments.write': 'Write appointments',
        'crm.objects.carts.read': 'Read carts',
        'crm.objects.carts.write': 'Write cart',
        'crm.objects.commercepayments.read': 'Read commerce payments',
        'crm.objects.commercepayments.write': 'Write commerce payments',
        'crm.objects.companies.highly_sensitive.read.v2': 'View company records (highly-sensitive)',
        'crm.objects.companies.highly_sensitive.write.v2':
          'Change company records (highly-sensitive)',
        'crm.objects.companies.read': 'Create or update company records',
        'crm.objects.companies.sensitive.read.v2': 'View sensitive properties on company records',
        'crm.objects.companies.sensitive.write.v2':
          'Create or update sensitive properties on company records',
        'crm.objects.companies.write': 'View company records',
        'crm.objects.contacts.highly_sensitive.read.v2': 'View contact records (highly-sensitive)',
        'crm.objects.contacts.highly_sensitive.write.v2':
          'Change contact records (highly-sensitive)',
        'crm.objects.contacts.read': 'View contact records',
        'crm.objects.contacts.sensitive.read.v2': 'View sensitive properties on contact records',
        'crm.objects.contacts.sensitive.write.v2':
          'Create or update sensitive properties on contact records',
        'crm.objects.contacts.write': 'Create or update contact records',
        'crm.objects.courses.read': 'Read courses',
        'crm.objects.courses.write': 'Write courses',
        'crm.objects.custom.highly_sensitive.read.v2':
          'View custom object records (highly-sensitive)',
        'crm.objects.custom.highly_sensitive.write.v2':
          'Change custom object records (highly-sensitive)',
        'crm.objects.custom.read': 'View custom object records',
        'crm.objects.custom.sensitive.read.v2': 'View custom object records (sensitive)',
        'crm.objects.custom.sensitive.write.v2': 'Change custom object records (sensitive)',
        'crm.objects.custom.write': 'Change custom object records',
        'crm.objects.deals.highly_sensitive.read.v2': 'View deal records (highly-sensitive)',
        'crm.objects.deals.highly_sensitive.write.v2': 'Change deal records (highly-sensitive)',
        'crm.objects.deals.read': 'View deal records',
        'crm.objects.deals.sensitive.read.v2': 'View sensitive properties on deal records',
        'crm.objects.deals.sensitive.write.v2':
          'Create or update sensitive properties on deal records',
        'crm.objects.deals.write': 'Create or update deal records',
        'crm.objects.goals.read': 'Read access to goals',
        'crm.objects.goals.write': 'Create and update goals',
        'crm.objects.invoices.read': 'Read invoices',
        'crm.objects.invoices.write': 'Write invoices',
        'crm.objects.leads.read': 'Read lead objects',
        'crm.objects.leads.write': 'Modify lead objects',
        'crm.objects.line_items.read': 'Line Items',
        'crm.objects.line_items.write': 'Line Items',
        'crm.objects.listings.read': 'Read listings',
        'crm.objects.listings.write': 'Write listings',
        'crm.objects.orders.read': 'Read Orders',
        'crm.objects.orders.write': 'Write orders',
        'crm.objects.partner-clients.read': 'View Partner Client CRM objects',
        'crm.objects.partner-clients.write': 'Edit Partner Client CRM objects',
        'crm.objects.partner-services.read': 'View Partner Service CRM objects',
        'crm.objects.partner-services.write': 'Edit Partner Service CRM objects',
        'crm.objects.products.read': 'Read products in Products Library',
        'crm.objects.products.write': 'Write products in Products Library',
        'crm.objects.projects.highly_sensitive.read': 'Read projects (highly-sensitive)',
        'crm.objects.projects.highly_sensitive.write': 'Write projects (highly-sensitive)',
        'crm.objects.projects.read': 'Read projects',
        'crm.objects.projects.sensitive.read': 'Read projects (sensitive)',
        'crm.objects.projects.sensitive.write': 'Write projects (sensitive)',
        'crm.objects.projects.write': 'Write projects',
        'crm.objects.quotes.read': 'Quotes',
        'crm.objects.quotes.write': 'Quotes',
        'crm.objects.services.read': 'Read services',
        'crm.objects.services.write': 'Write services',
        'crm.objects.subscriptions.read': 'Read Commerce Subscriptions',
        'crm.objects.subscriptions.write': 'Write subscriptions',
        'crm.objects.users.read': 'Read User CRM objects',
        'crm.objects.users.write': 'Write User CRM objects',
        'e-commerce': 'Access to ecommerce',
        'media_bridge.read': 'Read media and media events',
        oauth: 'Basic HubSpot account information',
        tickets: 'Tickets',
        'tickets.highly_sensitive.v2': 'Tickets (highly-sensitive)',
        'tickets.sensitive.v2': 'Tickets (sensitive)',
      },
    },
  },
}
export const PrivateAppsLegacySecurityScheme = {
  type: 'apiKey',
  name: 'private-app-legacy',
  in: 'header',
}
export const PrivateAppsSecurityScheme = { type: 'apiKey', name: 'private-app', in: 'header' }

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
