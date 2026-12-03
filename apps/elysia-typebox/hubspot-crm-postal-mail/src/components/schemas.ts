import { t } from 'elysia'

export const AssociatedIdSchema = t.Object(
  {
    id: t.String({
      example: null,
      description:
        'The unique identifier for the association. It is a string that distinguishes this association from others.',
    }),
    type: t.String({
      example: 'deal_to_contact',
      description:
        'The type of association, represented as a string. This indicates the nature or category of the relationship between the associated objects.',
    }),
  },
  { example: null, description: 'Contains the id and type of an association' },
)

export const AssociationSpecSchema = t.Object(
  {
    associationCategory: t.UnionEnum(
      ['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'],
      {
        example: null,
        description:
          "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        default: undefined,
      },
    ),
    associationTypeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the unique identifier for the type of association.',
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
        "The category of the association, indicating its origin or purpose. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      default: undefined,
    }),
    fromObjectTypeId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the type ID of the object from which the association originates.',
      }),
    ),
    label: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the label of the association, providing a human-readable name or description.',
      }),
    ),
    toObjectTypeId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the type ID of the object to which the association is directed.',
      }),
    ),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer that uniquely identifies the type of association.',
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
      description: 'A string representing the unique identifier for the CRM object.',
    }),
    idProperty: t.Optional(
      t.String({
        example: 'my_unique_property_name',
        description:
          'A string indicating the name of a property whose values are unique for this object type. This can be used to identify objects by a unique property other than the default ID.',
      }),
    ),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description:
          'A string used to trace the write operation for the object. This can be useful for debugging or tracking changes.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        "An object containing key-value pairs representing the properties of the CRM object. Each key is a property name, and each value is the property's value.",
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
        'An array of SimplePublicObjectBatchInput objects, each containing the properties and identifiers necessary for updating a specific CRM object.',
    }),
  },
  {
    example: null,
    description:
      'Represents a batch input component used to handle multiple simple public objects in a single API request. This component is typically used when performing batch operations to create, update, or delete multiple records simultaneously.',
  },
)

export const PublicObjectIdSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the object, represented as a string.',
    }),
  },
  { example: null, description: 'Contains the Id of a Public Object' },
)

export const PublicAssociationsForObjectSchema = t.Object(
  {
    to: PublicObjectIdSchema,
    types: t.Array(AssociationSpecSchema, {
      example: null,
      description:
        "An array of association specifications, each detailing the type of association between the objects. Each item in the array is a reference to the 'AssociationSpec' schema.",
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
        'An array of objects defining the associations between the CRM objects being created and other existing objects. Each association specifies the target object and the type of association.',
    }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description:
          'A string identifier used to trace the write operations for the objects being created. This is optional and can be used for tracking purposes.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing key-value pairs where keys are property names and values are the corresponding property values for the CRM objects being created.',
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
        'An array of objects, each containing the properties and associations necessary to create a simple public object. Each item in the array is of type SimplePublicObjectBatchInputForCreate.',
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
    id: t.String({
      example: null,
      description:
        'A string representing the unique identifier for the CRM object. This is required for identifying the object to be upserted.',
    }),
    idProperty: t.Optional(
      t.String({
        example: null,
        description:
          'A string specifying the name of a property that uniquely identifies the object type. This is used when the object is identified by a unique property other than the default ID.',
      }),
    ),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description:
          'A string used to trace the write operation for the object. This is optional and can be used for debugging or tracking purposes.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        "An object containing key-value pairs representing the properties of the CRM object. Each key is a property name, and the corresponding value is the property's value.",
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
        'An array of SimplePublicObjectBatchInputUpsert objects, each containing the details for an individual upsert operation.',
    }),
  },
  {
    example: null,
    description:
      'Represents a batch input operation for upserting simple public objects in HubSpot. This component is used to process multiple upsert operations in a single request, improving efficiency and performance.',
  },
)

export const SimplePublicObjectIdSchema = t.Object(
  {
    id: t.String({
      example: '430001',
      description: 'The unique identifier for the object, represented as a string.',
    }),
  },
  { example: null, description: 'Contains the Id of a Public Object' },
)

export const BatchInputSimplePublicObjectIdSchema = t.Object(
  {
    inputs: t.Array(SimplePublicObjectIdSchema, {
      example: null,
      description:
        'An array of SimplePublicObjectId objects, each containing an ID of a CRM object. This array is used to specify multiple objects for batch processing.',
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
          'A string representing the name of a property whose values are unique for this object type.',
      }),
    ),
    inputs: t.Array(SimplePublicObjectIdSchema, {
      example: null,
      description:
        'An array of SimplePublicObjectId objects, each containing an ID of a CRM object to be read.',
    }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
    }),
    propertiesWithHistory: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the properties to be returned along with their history of previous values. Usage of this parameter will reduce the maximum number of objects that can be read by a single request.',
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
    category: t.String({ example: null, description: 'A string that categorizes the error.' }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing additional context about the error, with keys as context names and values as arrays of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description:
        'An array of ErrorDetail objects providing further information about individual errors.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the unique identifier for the error.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to associated URIs that provide documentation or recommended remediation steps for the error.',
    }),
    message: t.String({
      example: null,
      description: 'A string containing a human-readable message describing the error.',
    }),
    status: t.String({
      example: null,
      description: 'A string indicating the status of the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'An object that provides more specific categorization of the error.',
        },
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
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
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
        description:
          'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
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
    results: t.Array(PublicDefaultAssociationSchema, {
      example: null,
      description:
        'An array of PublicDefaultAssociation objects representing the successful associations created during the batch operation.',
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
  {
    example: null,
    description: 'The response returned after performing a batch operation on associations.',
  },
)

export const ValueWithTimestampSchema = t.Object(
  {
    sourceId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the unique identifier of the source from which the value was obtained.',
      }),
    ),
    sourceLabel: t.Optional(
      t.String({
        example: null,
        description: 'A string label providing additional context or description of the source.',
      }),
    ),
    sourceType: t.String({
      example: null,
      description: 'A string indicating the type of source from which the value was obtained.',
    }),
    timestamp: t.Date({
      example: null,
      description: 'The date and time when the value was recorded, in ISO 8601 format.',
    }),
    updatedByUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The ID of the user who last updated the value, represented as an integer.',
      }),
    ),
    value: t.String({
      example: null,
      description: 'The actual value being tracked, represented as a string.',
    }),
  },
  { example: null, description: 'Property model that includes timestamp.' },
)

export const PublicObjectWarningSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'A string indicating the category of the warning.',
    }),
    context: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object providing additional context about the warning, with string values for each context key.',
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
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the object is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this object was archived, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this object was created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for this object, represented as a string.',
    }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description:
          'An identifier used to trace the creation or update request of the CRM object.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'A map of property names to their values, where each value is a string.',
    }),
    propertiesWithHistory: t.Optional(
      t.Record(t.String(), t.Array(ValueWithTimestampSchema, { example: null }), {
        example: null,
        description:
          'A map of property names to arrays of their historical values, each entry containing a value and its timestamp.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when this object was last updated, in ISO 8601 format.',
    }),
    url: t.Optional(
      t.String({ example: null, description: 'A string representing the URL of the object.' }),
    ),
    warnings: t.Optional(
      t.Array(PublicObjectWarningSchema, {
        example: null,
        description:
          'An array of warnings related to the object, each containing a category, message, and context.',
      }),
    ),
  },
  { example: null, description: 'A simple public object.' },
)

export const BatchResponseSimplePublicObjectSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SimplePublicObjectSchema, {
      example: null,
      description:
        'An array of SimplePublicObject items that represent the results of the batch operation.',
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
  { example: null, description: 'A public object batch response object' },
)

export const BatchResponseSimplePublicObjectWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors that occurred during the batch operation, each represented as a StandardError.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'A map of link names to associated URIs related to the batch operation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors that occurred during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SimplePublicObjectSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each represented as a SimplePublicObject.',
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
  {
    example: null,
    description:
      'Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation.',
  },
)

export const SimplePublicUpsertObjectSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the object is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the object was archived, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the object was created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for the object, represented as a string.',
    }),
    new: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the object is newly created.',
    }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'A string used to trace the write operations for the object.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'A map of property names to their values, where each value is a string.',
    }),
    propertiesWithHistory: t.Optional(
      t.Record(t.String(), t.Array(ValueWithTimestampSchema, { example: null }), {
        example: null,
        description:
          'A map of property names to arrays of historical values, each containing a value and its timestamp.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the object was last updated, in ISO 8601 format.',
    }),
    url: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL associated with the object.',
      }),
    ),
    warnings: t.Optional(
      t.Array(PublicObjectWarningSchema, {
        example: null,
        description:
          'An array of warnings related to the object, each containing a category, message, and context.',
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
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs that provide additional information about the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SimplePublicUpsertObjectSchema, {
      example: null,
      description:
        'An array of results from the batch upsert operation, each represented as a SimplePublicUpsertObject.',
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
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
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
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(SimplePublicUpsertObjectSchema, {
      example: null,
      description:
        'An array of SimplePublicUpsertObject items representing the objects that were successfully upserted in the batch operation.',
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
      description:
        'A string token representing the cursor position for fetching the next page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides a direct link to the next page of results.',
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
      description:
        'A string token used to identify the position before the current page in the pagination sequence.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides a direct link to the previous page of results.',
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
        'An array of associated IDs, each represented by an AssociatedId object. This property is required.',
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
        'An array of association specifications, each including a label, that defines the types of associations between this object and the target object. Each item in the array is an AssociationSpecWithLabel object.',
    }),
    toObjectId: t.String({
      example: null,
      description:
        'The unique identifier of the target object to which this object is associated. It is a string.',
    }),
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
        'An array of objects, each representing an associated object with its labels. Each item in the array is a MultiAssociatedObjectWithLabel.',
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
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this object is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this object was archived, in ISO 8601 format.',
      }),
    ),
    associations: t.Optional(
      t.Record(t.String(), CollectionResponseAssociatedIdSchema, {
        example: null,
        description: 'A map of associated object types to their associated IDs.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this object was created, in ISO 8601 format.',
    }),
    id: t.String({ example: null, description: 'The unique identifier for this object.' }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'An identifier used for tracing the write operations on this object.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: "A map of the object's property names to their current values.",
    }),
    propertiesWithHistory: t.Optional(
      t.Record(t.String(), t.Array(ValueWithTimestampSchema, { example: null }), {
        example: null,
        description:
          "A map of the object's property names to their values, including historical data with timestamps.",
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when this object was last updated, in ISO 8601 format.',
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
        'An array of SimplePublicObjectWithAssociations, each representing a CRM object with its properties and associated data.',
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
        'An array of SimplePublicObject items, each representing a CRM object with basic properties.',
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
        description:
          'An optional string representing the upper bound of a range when using range-based operators like BETWEEN.',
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
          "The operator used to compare the property with the specified value(s). It is a string and valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
        default: undefined,
      },
    ),
    propertyName: t.String({
      example: null,
      description:
        'The name of the property to filter on. It is a string that identifies which property of the CRM object is being evaluated.',
    }),
    value: t.Optional(
      t.String({
        example: null,
        description:
          'The value to compare against the specified property. This is a string and is used in conjunction with the operator to determine if the property meets the filter condition.',
      }),
    ),
    values: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing multiple values to compare against the property. This is used with operators that support multiple values, such as IN or NOT_IN.',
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
        "An array of filter objects, each defining a condition to be applied in the search. Each filter includes properties such as 'operator' and 'propertyName' to specify the filtering logic.",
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
    fromObjectId: t.String({
      example: null,
      description: 'The unique identifier of the source object in the association. It is a string.',
    }),
    fromObjectTypeId: t.String({
      example: null,
      description: 'The type identifier of the source object in the association. It is a string.',
    }),
    labels: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the labels assigned to the association between the two objects.',
    }),
    toObjectId: t.String({
      example: null,
      description: 'The unique identifier of the target object in the association. It is a string.',
    }),
    toObjectTypeId: t.String({
      example: null,
      description: 'The type identifier of the target object in the association. It is a string.',
    }),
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
        description:
          "A string representing the name of a property used to uniquely identify the object, such as 'email'. This property is optional.",
      }),
    ),
    objectId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the object to be deleted. This property is required.',
    }),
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
      description:
        'A string used as a paging cursor token to retrieve results after a specific point.',
    }),
    filterGroups: t.Array(FilterGroupSchema, {
      example: null,
      description:
        'An array of filter groups used to specify the criteria for filtering CRM objects.',
    }),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer defining the maximum number of results to return.',
    }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings specifying which properties of the CRM objects should be included in the search results.',
    }),
    query: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the search query to be matched against CRM object properties.',
      }),
    ),
    sorts: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings indicating the properties by which the search results should be sorted.',
    }),
  },
  { example: null, description: 'Describes a search request' },
)

export const SimplePublicObjectInputSchema = t.Object(
  {
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        "An object containing key-value pairs where each key is a property name and the value is the property's value. All properties are strings.",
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
        'An array of objects that define associations between the new CRM object and other existing objects. Each association specifies the target object and the types of associations.',
    }),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing key-value pairs where keys are property names and values are the corresponding property values, represented as strings.',
    }),
  },
  {
    example: null,
    description:
      'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
  },
)
