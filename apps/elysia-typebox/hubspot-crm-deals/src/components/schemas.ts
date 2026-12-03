import { t } from 'elysia'

export const AssociatedIdSchema = t.Object(
  {
    id: t.String({ example: null, description: 'The ID for the association type.' }),
    type: t.String({ example: 'deal_to_contact', description: 'The type of association.' }),
  },
  { example: null, description: 'Contains the id and type of an association' },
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

export const AssociationSpecWithLabelSchema = t.Object(
  {
    category: t.UnionEnum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'], {
      example: null,
      description:
        'Association category. Can be HUBSPOT_DEFINED, USER_DEFINED, INTEGRATOR_DEFINED or WORK',
      default: undefined,
    }),
    fromObjectTypeId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the object type ID from which the association originates.',
      }),
    ),
    label: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the label for the association, which is optional.',
      }),
    ),
    toObjectTypeId: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the object type ID to which the association points.',
      }),
    ),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the unique identifier for the association type.',
    }),
  },
  {
    example: null,
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
  },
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
  {
    inputs: t.Array(SimplePublicObjectBatchInputSchema, {
      example: null,
      description:
        'An array of SimplePublicObjectBatchInput objects, each containing the properties and identifiers for a CRM object to be updated.',
    }),
  },
  {
    example: null,
    description:
      'Represents a batch input component used to handle multiple simple public objects in a single API request. This component is typically used when performing batch operations to create, update, or delete multiple records simultaneously.',
  },
)

export const PublicObjectIdSchema = t.Object(
  { id: t.String({ example: null, description: 'The unique ID of the object.' }) },
  { example: null, description: 'Contains the Id of a Public Object' },
)

export const PublicAssociationsForObjectSchema = t.Object(
  {
    to: PublicObjectIdSchema,
    types: t.Array(AssociationSpecSchema, {
      example: null,
      description:
        'An array of association specifications, each detailing a specific type of association between the objects.',
    }),
  },
  {
    example: null,
    description:
      'Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved.',
  },
)

export const SimplePublicObjectBatchInputForCreateSchema = t.Object(
  {
    associations: t.Array(PublicAssociationsForObjectSchema, {
      example: null,
      description:
        'An array of associations that define the relationships between the CRM objects being created and other objects. Each association is specified using the PublicAssociationsForObject schema.',
    }),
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

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = t.Object(
  {
    inputs: t.Array(SimplePublicObjectBatchInputForCreateSchema, {
      example: null,
      description:
        'An array of SimplePublicObjectBatchInputForCreate objects, each containing the properties and associations for a single object to be created.',
    }),
  },
  {
    example: null,
    description:
      'Represents a batch input for creating multiple simple public objects in a single request. This component is used to streamline the process of adding new objects to a HubSpot account by allowing multiple entries to be created at once.',
  },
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
  {
    inputs: t.Array(SimplePublicObjectBatchInputUpsertSchema, {
      example: null,
      description:
        'An array of SimplePublicObjectBatchInputUpsert objects, each containing the data for a single object to be created or updated. This is a required field.',
    }),
  },
  {
    example: null,
    description:
      'Represents a batch input operation for upserting simple public objects in HubSpot. This component is used to process multiple upsert operations in a single request, improving efficiency and performance.',
  },
)

export const SimplePublicObjectIdSchema = t.Object(
  { id: t.String({ example: '430001', description: 'The unique ID of the object.' }) },
  { example: null, description: 'Contains the Id of a Public Object' },
)

export const BatchInputSimplePublicObjectIdSchema = t.Object(
  {
    inputs: t.Array(SimplePublicObjectIdSchema, {
      example: null,
      description:
        'An array of SimplePublicObjectId objects, each representing a unique identifier for a CRM object. This is used to specify the objects that are part of the batch operation.',
    }),
  },
  {
    example: null,
    description:
      'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
  },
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
    inputs: t.Array(SimplePublicObjectIdSchema, {
      example: null,
      description:
        'An array of SimplePublicObjectId objects, each representing an object to be read in the batch operation.',
    }),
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

export const PublicDefaultAssociationSchema = t.Object(
  { associationSpec: AssociationSpecSchema, from: PublicObjectIdSchema, to: PublicObjectIdSchema },
  {
    example: null,
    description:
      'The PublicDefaultAssociation component represents the default association configuration between two objects in HubSpot. It is used to define how objects are related to each other within the platform.',
  },
)

export const BatchResponsePublicDefaultAssociationSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
      }),
    ),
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
        description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicDefaultAssociationSchema, {
      example: null,
      description:
        'An array of PublicDefaultAssociation objects representing the results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch processing began, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
      default: undefined,
    }),
  },
  {
    example: null,
    description: 'The response returned after performing a batch operation on associations.',
  },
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

export const PublicObjectWarningSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'A string representing the category of the warning.',
    }),
    context: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object providing additional context about the warning, with keys and values as strings.',
    }),
    message: t.String({ example: null, description: 'A string containing the warning message.' }),
  },
  {
    example: null,
    description:
      'Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning.',
  },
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
        description: 'An identifier used for tracing the creation or update request of the object.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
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
      t.String({ example: null, description: 'A string representing the URL for this object.' }),
    ),
    warnings: t.Optional(
      t.Array(PublicObjectWarningSchema, {
        example: null,
        description:
          'An array of warnings related to this object, each containing a category, message, and context.',
      }),
    ),
  },
  { example: null, description: 'A simple public object.' },
)

export const BatchResponseSimplePublicObjectSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'An object containing relevant links related to the batch request.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SimplePublicObjectSchema, {
      example: null,
      description:
        'An array of SimplePublicObject items representing the results of the batch operation.',
    }),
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

export const BatchResponseSimplePublicObjectWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of StandardError instances detailing any errors that occurred during the batch operation.',
      }),
    ),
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
        description: 'The number of errors encountered during the batch process.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SimplePublicObjectSchema, {
      example: null,
      description:
        'An array of SimplePublicObject instances representing the successful results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The status of the batch processing request - "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
      default: undefined,
    }),
  },
  {
    example: null,
    description:
      'Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation.',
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
    new: t.Boolean({ example: null, description: 'Whether the object is created.' }),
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
      t.String({ example: null, description: 'The URL associated with this object.' }),
    ),
    warnings: t.Optional(
      t.Array(PublicObjectWarningSchema, {
        example: null,
        description:
          'A list of warnings related to this object, each containing a category, message, and context.',
      }),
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
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'An object containing relevant links related to the batch request.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SimplePublicUpsertObjectSchema, {
      example: null,
      description:
        'An array of objects representing the results of the batch upsert operation. Each object includes details about the created or updated CRM object.',
    }),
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

export const BatchResponseSimplePublicUpsertObjectWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors that occurred during the batch operation. Each error is represented as a StandardError object.',
      }),
    ),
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
        description: 'The number of errors encountered during the batch process.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SimplePublicUpsertObjectSchema, {
      example: null,
      description:
        'An array of objects representing the results of the upsert operation. Each object is a SimplePublicUpsertObject.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The status of the batch processing request. Can be: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
      default: undefined,
    }),
  },
  {
    example: null,
    description:
      'Represents the response from a batch upsert operation, including the status, timestamps, successfully processed objects, and any errors that occurred during processing.',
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
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const CollectionResponseAssociatedIdSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(AssociatedIdSchema, {
      example: null,
      description:
        'An array of associated IDs, where each ID represents a linked object. The items in this array are of the type AssociatedId.',
    }),
  },
  {
    example: null,
    description:
      'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
  },
)

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const MultiAssociatedObjectWithLabelSchema = t.Object(
  {
    associationTypes: t.Array(AssociationSpecWithLabelSchema, {
      example: null,
      description:
        'An array of association specifications, each including a label. Each item in the array is an object that defines the type and category of the association.',
    }),
    toObjectId: t.String({ example: null, description: 'Target unique ID of the object.' }),
  },
  {
    example: null,
    description:
      'Represents an object that is associated with multiple other objects, with optional context.',
  },
)

export const CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(MultiAssociatedObjectWithLabelSchema, {
      example: null,
      description:
        'An array of objects, each representing an association with multiple labels. Each object includes details of the associated object and the labels applied to it.',
    }),
  },
  {
    example: null,
    description:
      'Represents a paginated collection of objects that are associated with multiple labels, including the results and pagination details. This component is used when retrieving associated objects with specific labels in a forward-paging manner.',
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
      t.String({ example: null, description: 'The URL link to access this object.' }),
    ),
    warnings: t.Optional(
      t.Array(PublicObjectWarningSchema, {
        example: null,
        description:
          'A list of warnings associated with this object, each containing a category, message, and context.',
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
    results: t.Array(SimplePublicObjectWithAssociationsSchema, {
      example: null,
      description:
        'An array of SimplePublicObjectWithAssociations objects, each representing a CRM object along with its associated data.',
    }),
  },
  {
    example: null,
    description:
      'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
  },
)

export const CollectionResponseWithTotalSimplePublicObjectSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(SimplePublicObjectSchema, {
      example: null,
      description:
        'An array of SimplePublicObject items, each representing a CRM object with its basic properties.',
    }),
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
      {
        example: null,
        description:
          "The operator that defines the type of comparison to be made. Valid values include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
        default: undefined,
      },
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
  {
    filters: t.Array(FilterSchema, {
      example: null,
      description:
        'An array of filter objects that define the criteria for filtering. Each filter specifies conditions such as property name, value, and operator.',
    }),
  },
  {
    example: null,
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
  },
)

export const LabelsBetweenObjectPairSchema = t.Object(
  {
    fromObjectId: t.String({ example: null, description: 'Source unique ID of the object.' }),
    fromObjectTypeId: t.String({ example: null, description: 'Source object type.' }),
    labels: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the labels that describe the nature of the association between the two objects.',
    }),
    toObjectId: t.String({ example: null, description: 'Target unique ID of the object.' }),
    toObjectTypeId: t.String({ example: null, description: 'Target object type.' }),
  },
  {
    example: null,
    description: 'The relationship descriptors applicable between two object types.',
  },
)

export const PublicGdprDeleteInputSchema = t.Object(
  {
    idProperty: t.Optional(
      t.String({
        example: null,
        description: 'The name of a property whose values are unique for this object',
      }),
    ),
    objectId: t.String({ example: null, description: 'The unique ID of the object.' }),
  },
  {
    example: null,
    description:
      'An input that contains the information required to process a public GDPR data deletion request.',
  },
)

export const PublicMergeInputSchema = t.Object(
  {
    objectIdToMerge: t.String({
      example: null,
      description: 'The ID of the object that will be merged into the primary object.',
    }),
    primaryObjectId: t.String({
      example: null,
      description: 'The ID of the object that will remain after the merge.',
    }),
  },
  { example: null, description: 'Input data for merging two records.' },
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
      'Represents the input required to update a CRM object, containing an object with property names and their corresponding values.',
  },
)

export const SimplePublicObjectInputForCreateSchema = t.Object(
  {
    associations: t.Array(PublicAssociationsForObjectSchema, {
      example: null,
      description:
        'An array of associations that link this object to other objects. Each association is defined by a PublicAssociationsForObject schema.',
    }),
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
