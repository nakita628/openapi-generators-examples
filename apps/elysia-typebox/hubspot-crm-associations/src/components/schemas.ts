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
        'The category of the association, such as HUBSPOT_DEFINED, USER_DEFINED, or INTEGRATOR_DEFINED.',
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
        description: 'A label describing the association between two objects.',
      }),
    ),
    toObjectTypeId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the object type ID to which the association is directed.',
      }),
    ),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The unique identifier for the type of association.',
    }),
  },
  {
    example: null,
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
  },
)

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = t.Object(
  {
    category: t.UnionEnum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'], {
      example: null,
      description:
        "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      default: undefined,
    }),
    maxToObjectIds: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer specifying the maximum number of object IDs that can be associated with this configuration.',
    }),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer that uniquely identifies the type of association being created.',
    }),
  },
  { example: null },
)

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = t.Object(
  {
    inputs: t.Array(PublicAssociationDefinitionConfigurationCreateRequestSchema, {
      example: null,
      description:
        'An array of PublicAssociationDefinitionConfigurationCreateRequest objects, each defining a user-defined association configuration to be created. This property is required.',
    }),
  },
  { example: null },
)

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = t.Object(
  {
    category: t.UnionEnum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'], {
      example: null,
      description:
        "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      default: undefined,
    }),
    maxToObjectIds: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer specifying the maximum number of object IDs that can be associated.',
    }),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer that uniquely identifies the type of the association.',
    }),
  },
  { example: null },
)

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = t.Object(
  {
    inputs: t.Array(PublicAssociationDefinitionConfigurationUpdateRequestSchema, {
      example: null,
      description:
        'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects, each representing a configuration update for an association definition. This property is required.',
    }),
  },
  { example: null },
)

export const PublicObjectIdSchema = t.Object(
  { id: t.String({ example: null, description: 'ID of the object' }) },
  { example: null, description: 'Contains the Id of a Public Object' },
)

export const PublicAssociationMultiArchiveSchema = t.Object(
  {
    from: PublicObjectIdSchema,
    to: t.Array(PublicObjectIdSchema, {
      example: null,
      description:
        'An array of target objects to which the associations from the source object will be archived. Each target object is represented by a PublicObjectId.',
    }),
  },
  { example: null },
)

export const BatchInputPublicAssociationMultiArchiveSchema = t.Object(
  {
    inputs: t.Array(PublicAssociationMultiArchiveSchema, {
      example: null,
      description:
        'An array of PublicAssociationMultiArchive objects, each specifying the associations to be archived. This is a required field.',
    }),
  },
  { example: null },
)

export const PublicAssociationMultiPostSchema = t.Object(
  {
    from: PublicObjectIdSchema,
    to: PublicObjectIdSchema,
    types: t.Array(AssociationSpecSchema, {
      example: null,
      description:
        'An array of AssociationSpec objects that define the types of associations to be created between the source and target objects.',
    }),
  },
  { example: null },
)

export const BatchInputPublicAssociationMultiPostSchema = t.Object(
  {
    inputs: t.Array(PublicAssociationMultiPostSchema, {
      example: null,
      description:
        'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
    }),
  },
  { example: null },
)

export const PublicAssociationSpecSchema = t.Object(
  {
    category: t.String({
      example: null,
      description:
        "A string indicating the category of the association. Valid categories include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
    }),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the unique identifier for the association type.',
    }),
  },
  { example: null },
)

export const BatchInputPublicAssociationSpecSchema = t.Object(
  {
    inputs: t.Array(PublicAssociationSpecSchema, {
      example: null,
      description:
        'An array of PublicAssociationSpec objects, each specifying the details of an association to be processed in the batch operation.',
    }),
  },
  { example: null },
)

export const PublicDefaultAssociationMultiPostSchema = t.Object(
  { from: PublicObjectIdSchema, to: PublicObjectIdSchema },
  { example: null },
)

export const BatchInputPublicDefaultAssociationMultiPostSchema = t.Object(
  {
    inputs: t.Array(PublicDefaultAssociationMultiPostSchema, {
      example: null,
      description:
        'An array of PublicDefaultAssociationMultiPost objects, each specifying the details of the default association to be created between two objects. This property is required.',
    }),
  },
  { example: null },
)

export const PublicFetchAssociationsBatchRequestSchema = t.Object(
  {
    after: t.Optional(
      t.String({
        example: null,
        description:
          'A paging cursor token used to retrieve the next set of results in a paginated response.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'The unique identifier for the object whose associations are being fetched.',
    }),
  },
  { example: null },
)

export const BatchInputPublicFetchAssociationsBatchRequestSchema = t.Object(
  {
    inputs: t.Array(PublicFetchAssociationsBatchRequestSchema, {
      example: null,
      description:
        'An array of PublicFetchAssociationsBatchRequest objects, each specifying the details for fetching associations for a particular object. This property is required.',
    }),
  },
  { example: null },
)

export const SimplePublicObjectBatchInputSchema = t.Object(
  {
    id: t.String({ example: null, description: 'The unique ID of the object.' }),
    idProperty: t.Optional(
      t.String({
        example: 'my_unique_property_name',
        description:
          'The name of a unique identifier property, which can be used for identifying objects instead of the object ID.',
      }),
    ),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'A string identifier used to trace the write operation for this object.',
      }),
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
        'An array of SimplePublicObjectBatchInput objects, each containing the properties and associations necessary for creating or updating a CRM object. This array is required and must include at least one item.',
    }),
  },
  {
    example: null,
    description:
      'Represents a batch input component used to handle multiple simple public objects in a single API request. This component is typically used when performing batch operations to create, update, or delete multiple records simultaneously.',
  },
)

export const PublicAssociationsForObjectSchema = t.Object(
  {
    to: PublicObjectIdSchema,
    types: t.Array(AssociationSpecSchema, {
      example: null,
      description:
        'An array of association specifications, detailing the types of associations that exist between the objects.',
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
        "An array of associations to be created for the objects. Each association is represented by a 'PublicAssociationsForObject' object.",
    }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'A unique identifier for tracing the creation request.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'Key-value pairs representing the properties of the object.',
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
        'An array of objects to be created, where each object is defined by the SimplePublicObjectBatchInputForCreate schema.',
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
      description: 'A string representing the unique identifier of the CRM object.',
    }),
    idProperty: t.Optional(
      t.String({
        example: null,
        description:
          'A string specifying the name of a property whose values are unique for this object type. This property is used to identify objects uniquely during the upsert operation.',
      }),
    ),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description:
          'A string identifier used to trace the write operation for debugging or logging purposes.',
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
      'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
  },
)

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = t.Object(
  {
    inputs: t.Array(SimplePublicObjectBatchInputUpsertSchema, {
      example: null,
      description:
        'An array of objects to be upserted, each represented by a SimplePublicObjectBatchInputUpsert object.',
    }),
  },
  {
    example: null,
    description:
      'Represents a batch input operation for upserting simple public objects in HubSpot. This component is used to process multiple upsert operations in a single request, improving efficiency and performance.',
  },
)

export const SimplePublicObjectIdSchema = t.Object(
  { id: t.String({ example: '430001', description: 'Object ID' }) },
  { example: null, description: 'Contains the Id of a Public Object' },
)

export const BatchInputSimplePublicObjectIdSchema = t.Object(
  {
    inputs: t.Array(SimplePublicObjectIdSchema, {
      example: null,
      description:
        'An array of objects, each containing a simple public object ID. This array is used to specify the objects that are included in the batch operation.',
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
        description: 'A unique property used to identify objects instead of the default ID.',
      }),
    ),
    inputs: t.Array(SimplePublicObjectIdSchema, {
      example: null,
      description:
        'An array of SimplePublicObjectId objects, each containing an ID of an object to be read in the batch.',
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

export const BatchResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors encountered during the batch operation. Each item is a StandardError object detailing the error.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing additional links related to the batch operation, where each key is a link name and the value is a URL.',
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
    results: t.Array(t.Object({}, { example: null }), {
      example: null,
      description:
        'An array containing the results of the batch operation. Each item is an object representing the outcome of an individual operation.',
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

export const LabelsBetweenObjectPairSchema = t.Object(
  {
    fromObjectId: t.String({
      example: null,
      description: 'The ID of the source object in the association.',
    }),
    fromObjectTypeId: t.String({
      example: null,
      description: 'The type ID of the source object in the association.',
    }),
    labels: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of labels associated with the relationship between the objects.',
    }),
    toObjectId: t.String({
      example: null,
      description: 'The ID of the target object in the association.',
    }),
    toObjectTypeId: t.String({
      example: null,
      description: 'The type ID of the target object in the association.',
    }),
  },
  {
    example: null,
    description: 'The relationship descriptors applicable between two object types.',
  },
)

export const BatchResponseLabelsBetweenObjectPairSchema = t.Object(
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
    results: t.Array(LabelsBetweenObjectPairSchema, {
      example: null,
      description:
        'An array of results for the batch operation, each representing a set of labels between an object pair.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch processing began, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
      default: undefined,
    }),
  },
  { example: null },
)

export const BatchResponseLabelsBetweenObjectPairWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors encountered during the batch operation, each detailing the nature of the error.',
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
    results: t.Array(LabelsBetweenObjectPairSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each representing a label between an object pair.',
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

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = t.Object(
  {
    category: t.UnionEnum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'], {
      example: null,
      description:
        "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      default: undefined,
    }),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The unique identifier for the type of association being updated.',
    }),
    userEnforcedMaxToObjectIds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          "An integer representing the maximum number of 'to' object IDs that can be associated, as enforced by the user.",
      }),
    ),
  },
  { example: null },
)

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing additional links related to the batch operation. Each property is a string representing a URI.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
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

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  t.Object(
    {
      completedAt: t.Date({
        example: null,
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
      }),
      errors: t.Optional(
        t.Array(StandardErrorSchema, {
          example: null,
          description:
            'An array of errors encountered during the batch operation, each item detailing a specific error.',
        }),
      ),
      links: t.Optional(
        t.Record(t.String(), t.String({ example: null }), {
          example: null,
          description:
            'A map of link names to associated URIs, providing additional information related to the batch operation.',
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
      results: t.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema, {
        example: null,
        description:
          'An array of results from the batch update operation, each item representing an update result for a public association definition configuration.',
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

export const PublicAssociationDefinitionUserConfigurationSchema = t.Object(
  {
    category: t.UnionEnum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'], {
      example: null,
      description:
        "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      default: undefined,
    }),
    label: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the label for the association, which provides a human-readable name for the association type.',
      }),
    ),
    typeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The unique identifier for the association type, represented as an integer.',
    }),
    userEnforcedMaxToObjectIds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          "An integer specifying the maximum number of 'to' object IDs that can be associated with a single 'from' object ID, as enforced by the user.",
      }),
    ),
  },
  { example: null },
)

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs, providing additional information related to the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicAssociationDefinitionUserConfigurationSchema, {
      example: null,
      description:
        'An array containing the results of the batch operation, each item representing a public association definition user configuration.',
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

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors encountered during the batch operation, each represented by a StandardError object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing key-value pairs of link names to their associated URIs, providing additional resources or documentation.',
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
    results: t.Array(PublicAssociationDefinitionUserConfigurationSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each representing a user configuration of a public association definition.',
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

export const Paging1Schema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const MultiAssociatedObjectWithLabelSchema = t.Object(
  {
    associationTypes: t.Array(AssociationSpecWithLabelSchema, {
      example: null,
      description:
        'An array of association types with labels, defining the nature of the associations between objects. Each item in the array is an AssociationSpecWithLabel object.',
    }),
    toObjectId: t.String({
      example: null,
      description: 'The unique identifier for the target object in the association.',
    }),
  },
  {
    example: null,
    description:
      'Represents an object that is associated with multiple other objects, with optional context.',
  },
)

export const PublicAssociationMultiWithLabelSchema = t.Object(
  {
    from: PublicObjectIdSchema,
    paging: t.Optional(Paging1Schema),
    to: t.Array(MultiAssociatedObjectWithLabelSchema, {
      example: null,
      description:
        "An array of objects representing the target objects in the association. Each object includes the target object's ID and the types of associations, which are specified with labels.",
    }),
  },
  { example: null },
)

export const BatchResponsePublicAssociationMultiWithLabelSchema = t.Object(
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
    results: t.Array(PublicAssociationMultiWithLabelSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each representing an association with labels between objects.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch processing began, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
      default: undefined,
    }),
  },
  { example: null },
)

export const BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors that occurred during the batch operation, with each error represented by a standard error object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing additional links related to the batch operation, with each link represented as a string.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The number of errors that occurred during the batch operation, represented as an integer.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicAssociationMultiWithLabelSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each item representing a public association with labels.',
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

export const PublicDefaultAssociation1Schema = t.Object(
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
      description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description: 'An array of errors that occurred during the batch operation, if any.',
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
        description: 'The number of errors encountered during the batch processing.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicDefaultAssociation1Schema, {
      example: null,
      description:
        'An array of results from the batch operation, each representing a default association created between objects.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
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
      description: 'A string indicating the category of the warning.',
    }),
    context: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object providing additional context about the warning, with string properties.',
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
        description: 'A unique identifier for tracing the creation request.',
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
      t.String({ example: null, description: 'A string representing the URL of this object.' }),
    ),
    warnings: t.Optional(
      t.Array(PublicObjectWarningSchema, {
        example: null,
        description:
          'An array of warnings related to this object, each represented as an object containing a category, message, and context.',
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
        'An array of SimplePublicObject instances that represent the results of the batch operation.',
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
        'An array of SimplePublicObject items representing the results of the batch operation.',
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
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this object was created, in ISO 8601 format.',
    }),
    id: t.String({ example: null, description: 'The unique identifier for this object.' }),
    new: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this object is newly created.',
    }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'A unique identifier for tracing the creation or update request.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'A map of property names to their current values for this object.',
    }),
    propertiesWithHistory: t.Optional(
      t.Record(t.String(), t.Array(ValueWithTimestampSchema, { example: null }), {
        example: null,
        description:
          'A map of property names to arrays of historical values, each with a timestamp.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when this object was last updated, in ISO 8601 format.',
    }),
    url: t.Optional(
      t.String({ example: null, description: 'The URL associated with this object.' }),
    ),
    warnings: t.Optional(
      t.Array(PublicObjectWarningSchema, {
        example: null,
        description:
          'An array of warnings related to this object, each containing a category, message, and context.',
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
          'A map of link names to associated URIs for additional information related to the batch operation.',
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
        'An array of objects representing the results of the batch upsert operation. Each object in the array is a SimplePublicUpsertObject.',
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
          'An array of errors encountered during the batch operation, each represented as a StandardError.',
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
    results: t.Array(SimplePublicUpsertObjectSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each represented as a SimplePublicUpsertObject.',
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
        'An array of associated IDs, each represented by an object containing the ID and type of the association.',
    }),
  },
  {
    example: null,
    description:
      'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
  },
)

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = t.Object(
  {
    results: t.Array(AssociationSpecWithLabelSchema, {
      example: null,
      description:
        'An array of association specifications with labels. Each item in the array is an object that defines the association type, category, and labels between two object types.',
    }),
  },
  { example: null },
)

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(MultiAssociatedObjectWithLabelSchema, {
      example: null,
      description:
        'An array of objects, each representing an association with multiple labels. Each object contains details about the association, including the associated object ID and the types of associations.',
    }),
  },
  {
    example: null,
    description:
      'Represents a paginated collection of objects that are associated with multiple labels, including the results and pagination details. This component is used when retrieving associated objects with specific labels in a forward-paging manner.',
  },
)

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema =
  t.Object(
    {
      results: t.Array(PublicAssociationDefinitionUserConfigurationSchema, {
        example: null,
        description:
          'An array of PublicAssociationDefinitionUserConfiguration objects. Each object contains details about a specific user configuration for an association definition.',
      }),
    },
    { example: null },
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
        description: 'A unique identifier for tracing the creation request.',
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
    url: t.Optional(t.String({ example: null, description: 'The URL for accessing this object.' })),
    warnings: t.Optional(
      t.Array(PublicObjectWarningSchema, {
        example: null,
        description:
          'An array of warnings related to this object, each containing a category, message, and context.',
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
        'An array of SimplePublicObjectWithAssociations, representing the objects retrieved in the current page.',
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
        'An array of SimplePublicObject items, each representing a public object in the CRM.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of objects in the collection.',
    }),
  },
  {
    example: null,
    description:
      'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
  },
)

export const DateTimeSchema = t.Object(
  {
    dateOnly: t.Boolean({
      example: null,
      description:
        'Indicates whether the DateTime value represents only a date without a time component.',
    }),
    timeZoneShift: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The integer value representing the shift in minutes from UTC for the DateTime value.',
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The integer value representing a specific point in time.',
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
    highValue: t.Optional(
      t.String({
        example: null,
        description:
          "The upper bound value used when the operator is a range type, such as 'BETWEEN'. It is a string.",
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
          "The operator used to compare the property value. Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'. It is a string.",
        default: undefined,
      },
    ),
    propertyName: t.String({
      example: null,
      description: 'The name of the property on which the filter is applied. It is a string.',
    }),
    value: t.Optional(
      t.String({
        example: null,
        description: 'The specific value that the property should match. It is a string.',
      }),
    ),
    values: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          "An array of values used for operators that require multiple values, such as 'IN' or 'NOT_IN'. Each value in the array is a string.",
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
        'An array of Filter objects that specify the conditions to be applied in the search query. Each filter defines a property, an operator, and a value to filter by.',
    }),
  },
  {
    example: null,
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
  },
)

export const PublicAssociationDefinitionCreateRequestSchema = t.Object(
  {
    inverseLabel: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the inverse label for the association. This property is optional.',
      }),
    ),
    label: t.String({
      example: null,
      description:
        'A string representing the label for the association. This is a required property.',
    }),
    name: t.String({
      example: null,
      description:
        'A string representing the name of the association definition. This is a required property.',
    }),
  },
  { example: null },
)

export const PublicAssociationDefinitionUpdateRequestSchema = t.Object(
  {
    associationTypeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the unique identifier for the association type.',
    }),
    inverseLabel: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the inverse label for the association.',
      }),
    ),
    label: t.String({
      example: null,
      description: 'A string representing the label for the association.',
    }),
  },
  { example: null },
)

export const PublicGdprDeleteInputSchema = t.Object(
  {
    idProperty: t.Optional(t.String({ example: null, description: 'ID property' })),
    objectId: t.String({ example: null, description: 'ID of the object' }),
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
      description:
        'The unique identifier of the CRM object that will be merged into the primary object.',
    }),
    primaryObjectId: t.String({
      example: null,
      description: 'The unique identifier of the CRM object that will remain after the merge.',
    }),
  },
  { example: null, description: 'Input data for merging two records.' },
)

export const PublicObjectSearchRequestSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string representing the paging cursor token of the last successfully read resource. This is used for pagination to retrieve the next set of results.',
    }),
    filterGroups: t.Array(FilterGroupSchema, {
      example: null,
      description:
        'An array of filter groups used to specify the criteria for the search. Each filter group contains a set of filters that are combined using logical AND operations.',
    }),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer specifying the maximum number of results to return per page.',
    }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings specifying the properties to be returned in the search results. If any specified properties are not present on the requested objects, they will be ignored.',
    }),
    query: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing a search query to be applied across all searchable properties.',
      }),
    ),
    sorts: t.Array(t.String({ example: null }), {
      example: null,
      description:
        "An array of strings specifying the sorting order of the search results. Each string represents a property name and the direction of sorting (e.g., 'propertyName ASC' or 'propertyName DESC').",
    }),
  },
  { example: null, description: 'Describes a search request' },
)

export const ReportCreationResponseSchema = t.Object(
  {
    enqueueTime: DateTimeSchema,
    userEmail: t.String({ example: null, description: 'Email of the user' }),
    userId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'ID of the user',
    }),
  },
  { example: null },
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
        "An array of objects that define associations between the new object and existing objects. Each association is represented by a 'PublicAssociationsForObject' object.",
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
