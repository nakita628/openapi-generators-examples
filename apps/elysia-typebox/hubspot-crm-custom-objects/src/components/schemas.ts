import { t } from 'elysia'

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
  { example: null },
)

export const StandardErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The main category of the error.' }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description: 'Additional context-specific information related to the error.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'The detailed error objects.',
    }),
    id: t.Optional(t.String({ example: null, description: 'A unique ID for the error instance.' })),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'URLs linking to documentation or resources associated with the error.',
    }),
    message: t.String({
      example: null,
      description: 'A human-readable string describing the error and possible remediation steps.',
    }),
    status: t.String({
      example: null,
      description: 'The HTTP status code associated with the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        { example: null, description: 'A more specific error category within each main category.' },
      ),
    ),
  },
  {
    example: null,
    description:
      'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description: 'A paging cursor token for retrieving subsequent pages.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A URL that can be used to retrieve the next page results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description: 'A paging cursor token for retrieving previous pages.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: "A URL that can be used to retrieve the previous pages' results.",
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  { example: null },
)

export const AssociatedIdSchema = t.Object(
  {
    id: t.String({ example: null, description: 'The ID for the association type.' }),
    type: t.String({ example: 'deal_to_contact', description: 'The type of associations.' }),
  },
  { example: null, description: 'Contains the id and type of an association' },
)

export const CollectionResponseAssociatedIdSchema = t.Object(
  { paging: t.Optional(PagingSchema), results: t.Array(AssociatedIdSchema, { example: null }) },
  { example: null },
)

export const ValueWithTimestampSchema = t.Object(
  {
    sourceId: t.Optional(
      t.String({ example: null, description: 'The unique ID of the property.' }),
    ),
    sourceLabel: t.Optional(t.String({ example: null, description: 'A human-readable label.' })),
    sourceType: t.String({ example: null, description: 'The property type.' }),
    timestamp: t.Date({
      example: null,
      description: 'The timestamp when the property was updated, in ISO 8601 format.',
    }),
    updatedByUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The ID of the user who last updated the property.',
      }),
    ),
    value: t.String({ example: null, description: 'The property value.' }),
  },
  { example: null, description: 'Property model that includes timestamp.' },
)

export const SimplePublicObjectSchema = t.Object(
  {
    archived: t.Boolean({ example: null, description: 'Whether the object is archived.' }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the object was archived, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The timestamp when the object was created, in ISO 8601 format.',
    }),
    id: t.String({ example: null, description: 'The unique ID of the object.' }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'An identifier used for tracing the write request for the object.',
      }),
    ),
    properties: t.Record(t.String(), t.Union([t.String({ example: null }), t.Null()]), {
      example: null,
      description: 'Key-value pairs representing the properties of the object.',
    }),
    propertiesWithHistory: t.Optional(
      t.Record(t.String(), t.Array(ValueWithTimestampSchema, { example: null }), {
        example: null,
        description:
          'Key-value pairs representing the properties of the object along with their history.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The timestamp when the object was last updated, in ISO 8601 format.',
    }),
    url: t.Optional(
      t.String({ example: null, description: 'The URL associated with the object.' }),
    ),
  },
  { example: null, description: 'A simple public object.' },
)

export const CollectionResponseWithTotalSimplePublicObjectSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(SimplePublicObjectSchema, { example: null }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The number of available results',
    }),
  },
  {
    example: null,
    description:
      'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
  },
)

export const LabelsBetweenObjectPairSchema = t.Object(
  {
    fromObjectId: t.String({ example: null, description: 'Source unique ID of the object.' }),
    fromObjectTypeId: t.String({ example: null, description: 'Source object type.' }),
    labels: t.Array(t.String({ example: null }), { example: null }),
    toObjectId: t.String({ example: null, description: 'Target unique ID of the object.' }),
    toObjectTypeId: t.String({ example: null, description: 'Target object type.' }),
  },
  {
    example: null,
    description: 'The relationship descriptors applicable between two object types.',
  },
)

export const PublicObjectIdSchema = t.Object(
  { id: t.String({ example: null, description: 'The unique ID of the object.' }) },
  { example: null, description: 'Contains the Id of a Public Object' },
)

export const AssociationSpecSchema = t.Object(
  {
    associationCategory: t.UnionEnum(
      ['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'],
      {
        example: null,
        description: 'The category of the association, such as "HUBSPOT_DEFINED".',
        default: undefined,
      },
    ),
    associationTypeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The ID representing the specific type of association.',
    }),
  },
  {
    example: null,
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
  },
)

export const PublicAssociationsForObjectSchema = t.Object(
  { to: PublicObjectIdSchema, types: t.Array(AssociationSpecSchema, { example: null }) },
  { example: null },
)

export const BatchResponseSimplePublicObjectSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(t.Array(StandardErrorSchema, { example: null })),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'An object containing relevant links related to the batch request.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The total number of errors that occurred during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SimplePublicObjectSchema, { example: null }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch processing began, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description: 'The status of the batch processing request. The expected value is "COMPLETE".',
      default: undefined,
    }),
  },
  { example: null, description: 'A public object batch response object' },
)

export const FilterSchema = t.Object(
  {
    highValue: t.Optional(
      t.String({
        example: null,
        description: 'The upper boundary value when using ranged-based filters.',
      }),
    ),
    operator: t.UnionEnum(
      [
        'BETWEEN',
        'CONTAINS_TOKEN',
        'EQ',
        'GT',
        'GTE',
        'HAS_PROPERTY',
        'IN',
        'LT',
        'LTE',
        'NEQ',
        'NOT_CONTAINS_TOKEN',
        'NOT_HAS_PROPERTY',
        'NOT_IN',
      ],
      { example: null, description: 'null', default: undefined },
    ),
    propertyName: t.String({
      example: null,
      description: 'The name of the property to apply the filter to.',
    }),
    value: t.Optional(
      t.String({ example: null, description: 'The value to match against the property.' }),
    ),
    values: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description: 'The values to match against the property.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  },
)

export const FilterGroupSchema = t.Object(
  { filters: t.Array(FilterSchema, { example: null }) },
  { example: null },
)

export const ForwardPagingSchema = t.Object({ next: t.Optional(NextPageSchema) }, { example: null })

export const SimplePublicObjectIdSchema = t.Object(
  { id: t.String({ example: '430001', description: 'The unique ID of the object.' }) },
  { example: null, description: 'Contains the Id of a Public Object' },
)

export const BatchReadInputSimplePublicObjectIdSchema = t.Object(
  {
    idProperty: t.Optional(
      t.String({
        example: null,
        description:
          'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
      }),
    ),
    inputs: t.Array(SimplePublicObjectIdSchema, { example: null }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description: 'Key-value pairs for setting properties for the new object.',
    }),
    propertiesWithHistory: t.Array(t.String({ example: null }), {
      example: null,
      description: 'Key-value pairs for setting properties for the new object and their histories.',
    }),
  },
  {
    example: null,
    description:
      'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
  },
)

export const SimplePublicUpsertObjectSchema = t.Object(
  {
    archived: t.Boolean({ example: null, description: 'Whether the object is archived.' }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the object was archived, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The timestamp when the object was created, in ISO 8601 format.',
    }),
    id: t.String({ example: null, description: 'The unique ID of the object.' }),
    new: t.Boolean({ example: null, description: 'Whether the property is new.' }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'An identifier used for tracing the write request for the object.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'Key value pairs representing the properties of the object.',
    }),
    propertiesWithHistory: t.Optional(
      t.Record(t.String(), t.Array(ValueWithTimestampSchema, { example: null }), {
        example: null,
        description:
          'Key-value pairs representing the properties of the object along with their history.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The timestamp when the object was last updated, in ISO 8601 format.',
    }),
    url: t.Optional(
      t.String({ example: null, description: 'The URL associated with the object.' }),
    ),
  },
  {
    example: null,
    description: 'Represents a CRM object that has either been created or updated (upserted)',
  },
)

export const BatchResponseSimplePublicUpsertObjectSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(t.Array(StandardErrorSchema, { example: null })),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'An object containing relevant links related to the batch request.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 10,
        description: 'The total number of errors that occurred during the operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SimplePublicUpsertObjectSchema, { example: null }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description: 'The status of the batch processing request. The expected value is "COMPLETE".',
      default: undefined,
    }),
  },
  {
    example: null,
    description:
      'Represents the result of a batch upsert operation, including the operation’s status, timestamps, and a list of successfully created or updated objects.',
  },
)

export const BatchInputSimplePublicObjectIdSchema = t.Object(
  { inputs: t.Array(SimplePublicObjectIdSchema, { example: null }) },
  { example: null },
)

export const SimplePublicObjectBatchInputUpsertSchema = t.Object(
  {
    id: t.String({ example: null, description: 'The unique ID of the object.' }),
    idProperty: t.Optional(
      t.String({
        example: null,
        description: 'The name of a property whose values are unique for this object',
      }),
    ),
    objectWriteTraceId: t.Optional(
      t.String({ example: null, description: 'An identifier for tracing the creation request.' }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'Key value pairs representing the properties of the object.',
    }),
  },
  {
    example: null,
    description:
      'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
  },
)

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = t.Object(
  { inputs: t.Array(SimplePublicObjectBatchInputUpsertSchema, { example: null }) },
  { example: null },
)

export const PublicDefaultAssociationSchema = t.Object(
  { associationSpec: AssociationSpecSchema, from: PublicObjectIdSchema, to: PublicObjectIdSchema },
  { example: null },
)

export const PublicObjectSearchRequestSchema = t.Object(
  {
    after: t.String({
      example: null,
      description: 'A paging cursor token for retrieving subsequent pages.',
    }),
    filterGroups: t.Array(FilterGroupSchema, {
      example: null,
      description: 'Up to 6 groups of filters defining additional query criteria.',
    }),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The maximum results to return, up to 200 objects.',
    }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description: 'A list of property names to include in the response.',
    }),
    query: t.Optional(
      t.String({ example: null, description: 'The search query string, up to 3000 characters.' }),
    ),
    sorts: t.Array(t.String({ example: null }), {
      example: null,
      description: 'Specifies sorting order based on object properties.',
    }),
  },
  { example: null, description: 'Describes a search request' },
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
  },
)

export const SimplePublicObjectInputSchema = t.Object(
  {
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'Key value pairs representing the properties of the object.',
    }),
  },
  {
    example: null,
    description:
      'Represents the input required to create or update a CRM object, containing an object with property names and their corresponding values.',
  },
)

export const BatchResponsePublicDefaultAssociationSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(t.Array(StandardErrorSchema, { example: null })),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'An object containing relevant links related to the batch request.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The total number of errors that occurred during the operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicDefaultAssociationSchema, { example: null }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The status of the batch processing request. Can be: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
      default: undefined,
    }),
  },
  {
    example: null,
    description: 'The response returned after performing a batch operation on associations.',
  },
)

export const SimplePublicObjectWithAssociationsSchema = t.Object(
  {
    archived: t.Boolean({ example: null, description: 'Whether the object is archived.' }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the object was archived, in ISO 8601 format.',
      }),
    ),
    associations: t.Optional(
      t.Record(t.String(), CollectionResponseAssociatedIdSchema, {
        example: null,
        description: 'A list defining relationships with other objects.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The timestamp when the object was created, in ISO 8601 format.',
    }),
    id: t.String({ example: null, description: 'The unique ID of the object.' }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'An identifier used for tracing the creation or update request of the object.',
      }),
    ),
    properties: t.Record(t.String(), t.Union([t.String({ example: null }), t.Null()]), {
      example: null,
      description: 'Key value pairs representing the properties of the object.',
    }),
    propertiesWithHistory: t.Optional(
      t.Record(t.String(), t.Array(ValueWithTimestampSchema, { example: null }), {
        example: null,
        description:
          'Key-value pairs representing the properties of the object along with their history.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The timestamp when the object was last updated, in ISO 8601 format.',
    }),
    url: t.Optional(
      t.String({
        example: null,
        description:
          'The URL on the API that provide direct navigation to the corresponding UI pages for the connectors.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
  },
)

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(SimplePublicObjectWithAssociationsSchema, { example: null }),
  },
  { example: null },
)

export const PublicMergeInputSchema = t.Object(
  {
    objectIdToMerge: t.String({
      example: null,
      description: 'The ID of the object that will be merged into the primary object.',
    }),
    primaryObjectId: t.String({
      example: null,
      description: 'The ID of the primary object into which another object will be merged.',
    }),
  },
  { example: null, description: 'Input data for merging two records.' },
)

export const SimplePublicObjectBatchInputSchema = t.Object(
  {
    id: t.String({
      example: null,
      description:
        'The id to be updated. This can be the object id, or the unique property value of the idProperty property',
    }),
    idProperty: t.Optional(
      t.String({
        example: 'my_unique_property_name',
        description: 'The name of a property whose values are unique for this object',
      }),
    ),
    objectWriteTraceId: t.Optional(
      t.String({ example: null, description: 'A unique identifier for tracing the request.' }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'Key-value pairs representing the properties of the object.',
    }),
  },
  {
    example: null,
    description:
      'Contains an array of CRM object records to be processed in a batch operation, each defined by their ID and properties.',
  },
)

export const BatchInputSimplePublicObjectBatchInputSchema = t.Object(
  { inputs: t.Array(SimplePublicObjectBatchInputSchema, { example: null }) },
  { example: null },
)

export const SimplePublicObjectBatchInputForCreateSchema = t.Object(
  {
    associations: t.Array(PublicAssociationsForObjectSchema, { example: null }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'An identifier used for tracing the creation or update request of the object.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'Key value pairs representing the properties of the object.',
    }),
  },
  {
    example: null,
    description:
      'An input object that contains a collection of objects to be created together in a batch.',
  },
)

export const SimplePublicObjectInputForCreateSchema = t.Object(
  {
    associations: t.Array(PublicAssociationsForObjectSchema, { example: null }),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'Key-value pairs for setting properties for the new object.',
    }),
  },
  {
    example: null,
    description:
      'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
  },
)

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = t.Object(
  { inputs: t.Array(SimplePublicObjectBatchInputForCreateSchema, { example: null }) },
  { example: null },
)
