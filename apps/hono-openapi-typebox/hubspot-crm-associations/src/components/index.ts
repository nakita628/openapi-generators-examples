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

export const AssociatedIdSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID for the association type.', examples: [null] }),
    type: Type.String({ description: 'The type of association.', examples: ['deal_to_contact'] }),
  },
  {
    ref: 'AssociatedId',
    description: 'Contains the id and type of an association',
    examples: [null],
  },
)

export type AssociatedId = Static<typeof AssociatedIdSchema>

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

export const AssociationSpecWithLabelSchema = Type.Object(
  {
    category: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          'The category of the association, such as HUBSPOT_DEFINED, USER_DEFINED, or INTEGRATOR_DEFINED.',
        examples: [null],
      },
    ),
    fromObjectTypeId: Type.Optional(
      Type.String({
        description:
          'A string representing the object type ID from which the association originates.',
        examples: [null],
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'A label describing the association between two objects.',
        examples: [null],
      }),
    ),
    toObjectTypeId: Type.Optional(
      Type.String({
        description:
          'A string representing the object type ID to which the association is directed.',
        examples: [null],
      }),
    ),
    typeId: Type.Integer({
      description: 'The unique identifier for the type of association.',
      examples: [null],
    }),
  },
  {
    ref: 'AssociationSpecWithLabel',
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
    examples: [null],
  },
)

export type AssociationSpecWithLabel = Static<typeof AssociationSpecWithLabelSchema>

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = Type.Object(
  {
    category: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      },
    ),
    maxToObjectIds: Type.Integer({
      description:
        'An integer specifying the maximum number of object IDs that can be associated with this configuration.',
      examples: [null],
    }),
    typeId: Type.Integer({
      description: 'An integer that uniquely identifies the type of association being created.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationDefinitionConfigurationCreateRequest', examples: [null] },
)

export type PublicAssociationDefinitionConfigurationCreateRequest = Static<
  typeof PublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = Type.Object(
  {
    inputs: Type.Array(PublicAssociationDefinitionConfigurationCreateRequestSchema, {
      description:
        'An array of PublicAssociationDefinitionConfigurationCreateRequest objects, each defining a user-defined association configuration to be created. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicAssociationDefinitionConfigurationCreateRequest', examples: [null] },
)

export type BatchInputPublicAssociationDefinitionConfigurationCreateRequest = Static<
  typeof BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = Type.Object(
  {
    category: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      },
    ),
    maxToObjectIds: Type.Integer({
      description: 'An integer specifying the maximum number of object IDs that can be associated.',
      examples: [null],
    }),
    typeId: Type.Integer({
      description: 'An integer that uniquely identifies the type of the association.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationDefinitionConfigurationUpdateRequest', examples: [null] },
)

export type PublicAssociationDefinitionConfigurationUpdateRequest = Static<
  typeof PublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = Type.Object(
  {
    inputs: Type.Array(PublicAssociationDefinitionConfigurationUpdateRequestSchema, {
      description:
        'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects, each representing a configuration update for an association definition. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicAssociationDefinitionConfigurationUpdateRequest', examples: [null] },
)

export type BatchInputPublicAssociationDefinitionConfigurationUpdateRequest = Static<
  typeof BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const PublicObjectIdSchema = Type.Object(
  { id: Type.String({ description: 'ID of the object', examples: [null] }) },
  { ref: 'PublicObjectId', description: 'Contains the Id of a Public Object', examples: [null] },
)

export type PublicObjectId = Static<typeof PublicObjectIdSchema>

export const PublicAssociationMultiArchiveSchema = Type.Object(
  {
    from: PublicObjectIdSchema,
    to: Type.Array(PublicObjectIdSchema, {
      description:
        'An array of target objects to which the associations from the source object will be archived. Each target object is represented by a PublicObjectId.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationMultiArchive', examples: [null] },
)

export type PublicAssociationMultiArchive = Static<typeof PublicAssociationMultiArchiveSchema>

export const BatchInputPublicAssociationMultiArchiveSchema = Type.Object(
  {
    inputs: Type.Array(PublicAssociationMultiArchiveSchema, {
      description:
        'An array of PublicAssociationMultiArchive objects, each specifying the associations to be archived. This is a required field.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicAssociationMultiArchive', examples: [null] },
)

export type BatchInputPublicAssociationMultiArchive = Static<
  typeof BatchInputPublicAssociationMultiArchiveSchema
>

export const PublicAssociationMultiPostSchema = Type.Object(
  {
    from: PublicObjectIdSchema,
    to: PublicObjectIdSchema,
    types: Type.Array(AssociationSpecSchema, {
      description:
        'An array of AssociationSpec objects that define the types of associations to be created between the source and target objects.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationMultiPost', examples: [null] },
)

export type PublicAssociationMultiPost = Static<typeof PublicAssociationMultiPostSchema>

export const BatchInputPublicAssociationMultiPostSchema = Type.Object(
  {
    inputs: Type.Array(PublicAssociationMultiPostSchema, {
      description:
        'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicAssociationMultiPost', examples: [null] },
)

export type BatchInputPublicAssociationMultiPost = Static<
  typeof BatchInputPublicAssociationMultiPostSchema
>

export const PublicAssociationSpecSchema = Type.Object(
  {
    category: Type.String({
      description:
        "A string indicating the category of the association. Valid categories include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      examples: [null],
    }),
    typeId: Type.Integer({
      description: 'An integer representing the unique identifier for the association type.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationSpec', examples: [null] },
)

export type PublicAssociationSpec = Static<typeof PublicAssociationSpecSchema>

export const BatchInputPublicAssociationSpecSchema = Type.Object(
  {
    inputs: Type.Array(PublicAssociationSpecSchema, {
      description:
        'An array of PublicAssociationSpec objects, each specifying the details of an association to be processed in the batch operation.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicAssociationSpec', examples: [null] },
)

export type BatchInputPublicAssociationSpec = Static<typeof BatchInputPublicAssociationSpecSchema>

export const PublicDefaultAssociationMultiPostSchema = Type.Object(
  { from: PublicObjectIdSchema, to: PublicObjectIdSchema },
  { ref: 'PublicDefaultAssociationMultiPost', examples: [null] },
)

export type PublicDefaultAssociationMultiPost = Static<
  typeof PublicDefaultAssociationMultiPostSchema
>

export const BatchInputPublicDefaultAssociationMultiPostSchema = Type.Object(
  {
    inputs: Type.Array(PublicDefaultAssociationMultiPostSchema, {
      description:
        'An array of PublicDefaultAssociationMultiPost objects, each specifying the details of the default association to be created between two objects. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicDefaultAssociationMultiPost', examples: [null] },
)

export type BatchInputPublicDefaultAssociationMultiPost = Static<
  typeof BatchInputPublicDefaultAssociationMultiPostSchema
>

export const PublicFetchAssociationsBatchRequestSchema = Type.Object(
  {
    after: Type.Optional(
      Type.String({
        description:
          'A paging cursor token used to retrieve the next set of results in a paginated response.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier for the object whose associations are being fetched.',
      examples: [null],
    }),
  },
  { ref: 'PublicFetchAssociationsBatchRequest', examples: [null] },
)

export type PublicFetchAssociationsBatchRequest = Static<
  typeof PublicFetchAssociationsBatchRequestSchema
>

export const BatchInputPublicFetchAssociationsBatchRequestSchema = Type.Object(
  {
    inputs: Type.Array(PublicFetchAssociationsBatchRequestSchema, {
      description:
        'An array of PublicFetchAssociationsBatchRequest objects, each specifying the details for fetching associations for a particular object. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicFetchAssociationsBatchRequest', examples: [null] },
)

export type BatchInputPublicFetchAssociationsBatchRequest = Static<
  typeof BatchInputPublicFetchAssociationsBatchRequestSchema
>

export const SimplePublicObjectBatchInputSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique ID of the object.', examples: [null] }),
    idProperty: Type.Optional(
      Type.String({
        description:
          'The name of a unique identifier property, which can be used for identifying objects instead of the object ID.',
        examples: ['my_unique_property_name'],
      }),
    ),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'A string identifier used to trace the write operation for this object.',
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
  {
    inputs: Type.Array(SimplePublicObjectBatchInputSchema, {
      description:
        'An array of SimplePublicObjectBatchInput objects, each containing the properties and associations necessary for creating or updating a CRM object. This array is required and must include at least one item.',
      examples: [null],
    }),
  },
  {
    ref: 'BatchInputSimplePublicObjectBatchInput',
    description:
      'Represents a batch input component used to handle multiple simple public objects in a single API request. This component is typically used when performing batch operations to create, update, or delete multiple records simultaneously.',
    examples: [null],
  },
)

export type BatchInputSimplePublicObjectBatchInput = Static<
  typeof BatchInputSimplePublicObjectBatchInputSchema
>

export const PublicAssociationsForObjectSchema = Type.Object(
  {
    to: PublicObjectIdSchema,
    types: Type.Array(AssociationSpecSchema, {
      description:
        'An array of association specifications, detailing the types of associations that exist between the objects.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicAssociationsForObject',
    description:
      'Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved.',
    examples: [null],
  },
)

export type PublicAssociationsForObject = Static<typeof PublicAssociationsForObjectSchema>

export const SimplePublicObjectBatchInputForCreateSchema = Type.Object(
  {
    associations: Type.Array(PublicAssociationsForObjectSchema, {
      description:
        "An array of associations to be created for the objects. Each association is represented by a 'PublicAssociationsForObject' object.",
      examples: [null],
    }),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'A unique identifier for tracing the creation request.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Key-value pairs representing the properties of the object.',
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

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = Type.Object(
  {
    inputs: Type.Array(SimplePublicObjectBatchInputForCreateSchema, {
      description:
        'An array of objects to be created, where each object is defined by the SimplePublicObjectBatchInputForCreate schema.',
      examples: [null],
    }),
  },
  {
    ref: 'BatchInputSimplePublicObjectBatchInputForCreate',
    description:
      'Represents a batch input for creating multiple simple public objects in a single request. This component is used to streamline the process of adding new objects to a HubSpot account by allowing multiple entries to be created at once.',
    examples: [null],
  },
)

export type BatchInputSimplePublicObjectBatchInputForCreate = Static<
  typeof BatchInputSimplePublicObjectBatchInputForCreateSchema
>

export const SimplePublicObjectBatchInputUpsertSchema = Type.Object(
  {
    id: Type.String({
      description: 'A string representing the unique identifier of the CRM object.',
      examples: [null],
    }),
    idProperty: Type.Optional(
      Type.String({
        description:
          'A string specifying the name of a property whose values are unique for this object type. This property is used to identify objects uniquely during the upsert operation.',
        examples: [null],
      }),
    ),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description:
          'A string identifier used to trace the write operation for debugging or logging purposes.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        "An object containing key-value pairs representing the properties of the CRM object. Each key is a property name, and each value is the property's value.",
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
  {
    inputs: Type.Array(SimplePublicObjectBatchInputUpsertSchema, {
      description:
        'An array of objects to be upserted, each represented by a SimplePublicObjectBatchInputUpsert object.',
      examples: [null],
    }),
  },
  {
    ref: 'BatchInputSimplePublicObjectBatchInputUpsert',
    description:
      'Represents a batch input operation for upserting simple public objects in HubSpot. This component is used to process multiple upsert operations in a single request, improving efficiency and performance.',
    examples: [null],
  },
)

export type BatchInputSimplePublicObjectBatchInputUpsert = Static<
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema
>

export const SimplePublicObjectIdSchema = Type.Object(
  { id: Type.String({ description: 'Object ID', examples: ['430001'] }) },
  {
    ref: 'SimplePublicObjectId',
    description: 'Contains the Id of a Public Object',
    examples: [null],
  },
)

export type SimplePublicObjectId = Static<typeof SimplePublicObjectIdSchema>

export const BatchInputSimplePublicObjectIdSchema = Type.Object(
  {
    inputs: Type.Array(SimplePublicObjectIdSchema, {
      description:
        'An array of objects, each containing a simple public object ID. This array is used to specify the objects that are included in the batch operation.',
      examples: [null],
    }),
  },
  {
    ref: 'BatchInputSimplePublicObjectId',
    description:
      'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
    examples: [null],
  },
)

export type BatchInputSimplePublicObjectId = Static<typeof BatchInputSimplePublicObjectIdSchema>

export const BatchReadInputSimplePublicObjectIdSchema = Type.Object(
  {
    idProperty: Type.Optional(
      Type.String({
        description: 'A unique property used to identify objects instead of the default ID.',
        examples: [null],
      }),
    ),
    inputs: Type.Array(SimplePublicObjectIdSchema, {
      description:
        'An array of SimplePublicObjectId objects, each containing an ID of an object to be read in the batch.',
      examples: [null],
    }),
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

export const BatchResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors encountered during the batch operation. Each item is a StandardError object detailing the error.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'An object containing additional links related to the batch operation, where each key is a link name and the value is a URL.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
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
    results: Type.Array(Type.Object({}, { examples: [null] }), {
      description:
        'An array containing the results of the batch operation. Each item is an object representing the outcome of an individual operation.',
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
  { ref: 'BatchResponse', examples: [null] },
)

export type BatchResponse = Static<typeof BatchResponseSchema>

export const LabelsBetweenObjectPairSchema = Type.Object(
  {
    fromObjectId: Type.String({
      description: 'The ID of the source object in the association.',
      examples: [null],
    }),
    fromObjectTypeId: Type.String({
      description: 'The type ID of the source object in the association.',
      examples: [null],
    }),
    labels: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of labels associated with the relationship between the objects.',
      examples: [null],
    }),
    toObjectId: Type.String({
      description: 'The ID of the target object in the association.',
      examples: [null],
    }),
    toObjectTypeId: Type.String({
      description: 'The type ID of the target object in the association.',
      examples: [null],
    }),
  },
  {
    ref: 'LabelsBetweenObjectPair',
    description: 'The relationship descriptors applicable between two object types.',
    examples: [null],
  },
)

export type LabelsBetweenObjectPair = Static<typeof LabelsBetweenObjectPairSchema>

export const BatchResponseLabelsBetweenObjectPairSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'An object containing relevant links related to the batch request.',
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
    results: Type.Array(LabelsBetweenObjectPairSchema, {
      description:
        'An array of results for the batch operation, each representing a set of labels between an object pair.',
      examples: [null],
    }),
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
          'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseLabelsBetweenObjectPair', examples: [null] },
)

export type BatchResponseLabelsBetweenObjectPair = Static<
  typeof BatchResponseLabelsBetweenObjectPairSchema
>

export const BatchResponseLabelsBetweenObjectPairWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors encountered during the batch operation, each detailing the nature of the error.',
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
    results: Type.Array(LabelsBetweenObjectPairSchema, {
      description:
        'An array of results from the batch operation, each representing a label between an object pair.',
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
  { ref: 'BatchResponseLabelsBetweenObjectPairWithErrors', examples: [null] },
)

export type BatchResponseLabelsBetweenObjectPairWithErrors = Static<
  typeof BatchResponseLabelsBetweenObjectPairWithErrorsSchema
>

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = Type.Object(
  {
    category: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      },
    ),
    typeId: Type.Integer({
      description: 'The unique identifier for the type of association being updated.',
      examples: [null],
    }),
    userEnforcedMaxToObjectIds: Type.Optional(
      Type.Integer({
        description:
          "An integer representing the maximum number of 'to' object IDs that can be associated, as enforced by the user.",
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicAssociationDefinitionConfigurationUpdateResult', examples: [null] },
)

export type PublicAssociationDefinitionConfigurationUpdateResult = Static<
  typeof PublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'An object containing additional links related to the batch operation. Each property is a string representing a URI.',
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
    results: Type.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema, {
      description:
        'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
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
  { ref: 'BatchResponsePublicAssociationDefinitionConfigurationUpdateResult', examples: [null] },
)

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResult = Static<
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  Type.Object(
    {
      completedAt: Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
      errors: Type.Optional(
        Type.Array(StandardErrorSchema, {
          description:
            'An array of errors encountered during the batch operation, each item detailing a specific error.',
          examples: [null],
        }),
      ),
      links: Type.Optional(
        Type.Record(Type.String(), Type.String({ examples: [null] }), {
          description:
            'A map of link names to associated URIs, providing additional information related to the batch operation.',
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
            'The date and time when the batch operation was requested, in ISO 8601 format.',
          examples: [null],
        }),
      ),
      results: Type.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema, {
        description:
          'An array of results from the batch update operation, each item representing an update result for a public association definition configuration.',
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
    {
      ref: 'BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrors',
      examples: [null],
    },
  )

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrors = Static<
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema
>

export const PublicAssociationDefinitionUserConfigurationSchema = Type.Object(
  {
    category: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      },
    ),
    label: Type.Optional(
      Type.String({
        description:
          'A string representing the label for the association, which provides a human-readable name for the association type.',
        examples: [null],
      }),
    ),
    typeId: Type.Integer({
      description: 'The unique identifier for the association type, represented as an integer.',
      examples: [null],
    }),
    userEnforcedMaxToObjectIds: Type.Optional(
      Type.Integer({
        description:
          "An integer specifying the maximum number of 'to' object IDs that can be associated with a single 'from' object ID, as enforced by the user.",
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicAssociationDefinitionUserConfiguration', examples: [null] },
)

export type PublicAssociationDefinitionUserConfiguration = Static<
  typeof PublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs, providing additional information related to the batch operation.',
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
    results: Type.Array(PublicAssociationDefinitionUserConfigurationSchema, {
      description:
        'An array containing the results of the batch operation, each item representing a public association definition user configuration.',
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
  { ref: 'BatchResponsePublicAssociationDefinitionUserConfiguration', examples: [null] },
)

export type BatchResponsePublicAssociationDefinitionUserConfiguration = Static<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema =
  Type.Object(
    {
      completedAt: Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
      errors: Type.Optional(
        Type.Array(StandardErrorSchema, {
          description:
            'An array of errors encountered during the batch operation, each represented by a StandardError object.',
          examples: [null],
        }),
      ),
      links: Type.Optional(
        Type.Record(Type.String(), Type.String({ examples: [null] }), {
          description:
            'An object containing key-value pairs of link names to their associated URIs, providing additional resources or documentation.',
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
            'The date and time when the batch operation was requested, in ISO 8601 format.',
          examples: [null],
        }),
      ),
      results: Type.Array(PublicAssociationDefinitionUserConfigurationSchema, {
        description:
          'An array of results from the batch operation, each representing a user configuration of a public association definition.',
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
    {
      ref: 'BatchResponsePublicAssociationDefinitionUserConfigurationWithErrors',
      examples: [null],
    },
  )

export type BatchResponsePublicAssociationDefinitionUserConfigurationWithErrors = Static<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema
>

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

export const Paging1Schema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging_1',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging1 = Static<typeof Paging1Schema>

export const MultiAssociatedObjectWithLabelSchema = Type.Object(
  {
    associationTypes: Type.Array(AssociationSpecWithLabelSchema, {
      description:
        'An array of association types with labels, defining the nature of the associations between objects. Each item in the array is an AssociationSpecWithLabel object.',
      examples: [null],
    }),
    toObjectId: Type.String({
      description: 'The unique identifier for the target object in the association.',
      examples: [null],
    }),
  },
  {
    ref: 'MultiAssociatedObjectWithLabel',
    description:
      'Represents an object that is associated with multiple other objects, with optional context.',
    examples: [null],
  },
)

export type MultiAssociatedObjectWithLabel = Static<typeof MultiAssociatedObjectWithLabelSchema>

export const PublicAssociationMultiWithLabelSchema = Type.Object(
  {
    from: PublicObjectIdSchema,
    paging: Type.Optional(Paging1Schema),
    to: Type.Array(MultiAssociatedObjectWithLabelSchema, {
      description:
        "An array of objects representing the target objects in the association. Each object includes the target object's ID and the types of associations, which are specified with labels.",
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationMultiWithLabel', examples: [null] },
)

export type PublicAssociationMultiWithLabel = Static<typeof PublicAssociationMultiWithLabelSchema>

export const BatchResponsePublicAssociationMultiWithLabelSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'An object containing relevant links related to the batch request.',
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
    results: Type.Array(PublicAssociationMultiWithLabelSchema, {
      description:
        'An array of results from the batch operation, each representing an association with labels between objects.',
      examples: [null],
    }),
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
          'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicAssociationMultiWithLabel', examples: [null] },
)

export type BatchResponsePublicAssociationMultiWithLabel = Static<
  typeof BatchResponsePublicAssociationMultiWithLabelSchema
>

export const BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors that occurred during the batch operation, with each error represented by a standard error object.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'An object containing additional links related to the batch operation, with each link represented as a string.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description:
          'The number of errors that occurred during the batch operation, represented as an integer.',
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
    results: Type.Array(PublicAssociationMultiWithLabelSchema, {
      description:
        'An array of results from the batch operation, each item representing a public association with labels.',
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
  { ref: 'BatchResponsePublicAssociationMultiWithLabelWithErrors', examples: [null] },
)

export type BatchResponsePublicAssociationMultiWithLabelWithErrors = Static<
  typeof BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema
>

export const PublicDefaultAssociation1Schema = Type.Object(
  { associationSpec: AssociationSpecSchema, from: PublicObjectIdSchema, to: PublicObjectIdSchema },
  {
    ref: 'PublicDefaultAssociation_1',
    description:
      'The PublicDefaultAssociation component represents the default association configuration between two objects in HubSpot. It is used to define how objects are related to each other within the platform.',
    examples: [null],
  },
)

export type PublicDefaultAssociation1 = Static<typeof PublicDefaultAssociation1Schema>

export const BatchResponsePublicDefaultAssociationSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description: 'An array of errors that occurred during the batch operation, if any.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'An object containing relevant links related to the batch request.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors encountered during the batch processing.',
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
    results: Type.Array(PublicDefaultAssociation1Schema, {
      description:
        'An array of results from the batch operation, each representing a default association created between objects.',
      examples: [null],
    }),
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
          'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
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

export const PublicObjectWarningSchema = Type.Object(
  {
    category: Type.String({
      description: 'A string indicating the category of the warning.',
      examples: [null],
    }),
    context: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object providing additional context about the warning, with string properties.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing the warning message.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicObjectWarning',
    description:
      'Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning.',
    examples: [null],
  },
)

export type PublicObjectWarning = Static<typeof PublicObjectWarningSchema>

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
        description: 'A unique identifier for tracing the creation request.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Key-value pairs representing the properties of the object.',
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
      Type.String({
        description: 'A string representing the URL of this object.',
        examples: [null],
      }),
    ),
    warnings: Type.Optional(
      Type.Array(PublicObjectWarningSchema, {
        description:
          'An array of warnings related to this object, each represented as an object containing a category, message, and context.',
        examples: [null],
      }),
    ),
  },
  { ref: 'SimplePublicObject', description: 'A simple public object.', examples: [null] },
)

export type SimplePublicObject = Static<typeof SimplePublicObjectSchema>

export const BatchResponseSimplePublicObjectSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'An object containing relevant links related to the batch request.',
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
    results: Type.Array(SimplePublicObjectSchema, {
      description:
        'An array of SimplePublicObject instances that represent the results of the batch operation.',
      examples: [null],
    }),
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
          'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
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

export const BatchResponseSimplePublicObjectWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'An object containing relevant links related to the batch request.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors encountered during the batch process.',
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
    results: Type.Array(SimplePublicObjectSchema, {
      description:
        'An array of SimplePublicObject items representing the results of the batch operation.',
      examples: [null],
    }),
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
          'The status of the batch processing request - "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
        examples: [null],
      },
    ),
  },
  {
    ref: 'BatchResponseSimplePublicObjectWithErrors',
    description:
      'Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation.',
    examples: [null],
  },
)

export type BatchResponseSimplePublicObjectWithErrors = Static<
  typeof BatchResponseSimplePublicObjectWithErrorsSchema
>

export const SimplePublicUpsertObjectSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether this object is archived.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this object was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this object was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({ description: 'The unique identifier for this object.', examples: [null] }),
    new: Type.Boolean({
      description: 'A boolean indicating whether this object is newly created.',
      examples: [null],
    }),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'A unique identifier for tracing the creation or update request.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'A map of property names to their current values for this object.',
      examples: [null],
    }),
    propertiesWithHistory: Type.Optional(
      Type.Record(Type.String(), Type.Array(ValueWithTimestampSchema, { examples: [null] }), {
        description:
          'A map of property names to arrays of historical values, each with a timestamp.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this object was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    url: Type.Optional(
      Type.String({ description: 'The URL associated with this object.', examples: [null] }),
    ),
    warnings: Type.Optional(
      Type.Array(PublicObjectWarningSchema, {
        description:
          'An array of warnings related to this object, each containing a category, message, and context.',
        examples: [null],
      }),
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
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs for additional information related to the batch operation.',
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
    results: Type.Array(SimplePublicUpsertObjectSchema, {
      description:
        'An array of objects representing the results of the batch upsert operation. Each object in the array is a SimplePublicUpsertObject.',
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

export const BatchResponseSimplePublicUpsertObjectWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors encountered during the batch operation, each represented as a StandardError.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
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
    results: Type.Array(SimplePublicUpsertObjectSchema, {
      description:
        'An array of results from the batch operation, each represented as a SimplePublicUpsertObject.',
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
  {
    ref: 'BatchResponseSimplePublicUpsertObjectWithErrors',
    description:
      'Represents the response from a batch upsert operation, including the status, timestamps, successfully processed objects, and any errors that occurred during processing.',
    examples: [null],
  },
)

export type BatchResponseSimplePublicUpsertObjectWithErrors = Static<
  typeof BatchResponseSimplePublicUpsertObjectWithErrorsSchema
>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const CollectionResponseAssociatedIdSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(AssociatedIdSchema, {
      description:
        'An array of associated IDs, each represented by an object containing the ID and type of the association.',
      examples: [null],
    }),
  },
  {
    ref: 'CollectionResponseAssociatedId',
    description:
      'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
    examples: [null],
  },
)

export type CollectionResponseAssociatedId = Static<typeof CollectionResponseAssociatedIdSchema>

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = Type.Object(
  {
    results: Type.Array(AssociationSpecWithLabelSchema, {
      description:
        'An array of association specifications with labels. Each item in the array is an object that defines the association type, category, and labels between two object types.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseAssociationSpecWithLabelNoPaging', examples: [null] },
)

export type CollectionResponseAssociationSpecWithLabelNoPaging = Static<
  typeof CollectionResponseAssociationSpecWithLabelNoPagingSchema
>

export const ForwardPagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema) },
  {
    ref: 'ForwardPaging',
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  },
)

export type ForwardPaging = Static<typeof ForwardPagingSchema>

export const CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(MultiAssociatedObjectWithLabelSchema, {
      description:
        'An array of objects, each representing an association with multiple labels. Each object contains details about the association, including the associated object ID and the types of associations.',
      examples: [null],
    }),
  },
  {
    ref: 'CollectionResponseMultiAssociatedObjectWithLabelForwardPaging',
    description:
      'Represents a paginated collection of objects that are associated with multiple labels, including the results and pagination details. This component is used when retrieving associated objects with specific labels in a forward-paging manner.',
    examples: [null],
  },
)

export type CollectionResponseMultiAssociatedObjectWithLabelForwardPaging = Static<
  typeof CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema
>

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema =
  Type.Object(
    {
      results: Type.Array(PublicAssociationDefinitionUserConfigurationSchema, {
        description:
          'An array of PublicAssociationDefinitionUserConfiguration objects. Each object contains details about a specific user configuration for an association definition.',
        examples: [null],
      }),
    },
    {
      ref: 'CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging',
      examples: [null],
    },
  )

export type CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging = Static<
  typeof CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema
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
        description: 'A unique identifier for tracing the creation request.',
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
      Type.String({ description: 'The URL for accessing this object.', examples: [null] }),
    ),
    warnings: Type.Optional(
      Type.Array(PublicObjectWarningSchema, {
        description:
          'An array of warnings related to this object, each containing a category, message, and context.',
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
    results: Type.Array(SimplePublicObjectWithAssociationsSchema, {
      description:
        'An array of SimplePublicObjectWithAssociations, representing the objects retrieved in the current page.',
      examples: [null],
    }),
  },
  {
    ref: 'CollectionResponseSimplePublicObjectWithAssociationsForwardPaging',
    description:
      'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
    examples: [null],
  },
)

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = Static<
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema
>

export const CollectionResponseWithTotalSimplePublicObjectSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(SimplePublicObjectSchema, {
      description:
        'An array of SimplePublicObject items, each representing a public object in the CRM.',
      examples: [null],
    }),
    total: Type.Integer({
      description: 'The total number of objects in the collection.',
      examples: [null],
    }),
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

export const DateTimeSchema = Type.Object(
  {
    dateOnly: Type.Boolean({
      description:
        'Indicates whether the DateTime value represents only a date without a time component.',
      examples: [null],
    }),
    timeZoneShift: Type.Integer({
      description:
        'The integer value representing the shift in minutes from UTC for the DateTime value.',
      examples: [null],
    }),
    value: Type.Integer({
      description: 'The integer value representing a specific point in time.',
      examples: [null],
    }),
  },
  { ref: 'DateTime', examples: [null] },
)

export type DateTime = Static<typeof DateTimeSchema>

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
    highValue: Type.Optional(
      Type.String({
        description:
          "The upper bound value used when the operator is a range type, such as 'BETWEEN'. It is a string.",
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
      {
        description:
          "The operator used to compare the property value. Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'. It is a string.",
        examples: [null],
      },
    ),
    propertyName: Type.String({
      description: 'The name of the property on which the filter is applied. It is a string.',
      examples: [null],
    }),
    value: Type.Optional(
      Type.String({
        description: 'The specific value that the property should match. It is a string.',
        examples: [null],
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          "An array of values used for operators that require multiple values, such as 'IN' or 'NOT_IN'. Each value in the array is a string.",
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
  {
    filters: Type.Array(FilterSchema, {
      description:
        'An array of Filter objects that specify the conditions to be applied in the search query. Each filter defines a property, an operator, and a value to filter by.',
      examples: [null],
    }),
  },
  {
    ref: 'FilterGroup',
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
    examples: [null],
  },
)

export type FilterGroup = Static<typeof FilterGroupSchema>

export const PublicAssociationDefinitionCreateRequestSchema = Type.Object(
  {
    inverseLabel: Type.Optional(
      Type.String({
        description:
          'A string representing the inverse label for the association. This property is optional.',
        examples: [null],
      }),
    ),
    label: Type.String({
      description:
        'A string representing the label for the association. This is a required property.',
      examples: [null],
    }),
    name: Type.String({
      description:
        'A string representing the name of the association definition. This is a required property.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationDefinitionCreateRequest', examples: [null] },
)

export type PublicAssociationDefinitionCreateRequest = Static<
  typeof PublicAssociationDefinitionCreateRequestSchema
>

export const PublicAssociationDefinitionUpdateRequestSchema = Type.Object(
  {
    associationTypeId: Type.Integer({
      description: 'An integer representing the unique identifier for the association type.',
      examples: [null],
    }),
    inverseLabel: Type.Optional(
      Type.String({
        description: 'A string representing the inverse label for the association.',
        examples: [null],
      }),
    ),
    label: Type.String({
      description: 'A string representing the label for the association.',
      examples: [null],
    }),
  },
  { ref: 'PublicAssociationDefinitionUpdateRequest', examples: [null] },
)

export type PublicAssociationDefinitionUpdateRequest = Static<
  typeof PublicAssociationDefinitionUpdateRequestSchema
>

export const PublicGdprDeleteInputSchema = Type.Object(
  {
    idProperty: Type.Optional(Type.String({ description: 'ID property', examples: [null] })),
    objectId: Type.String({ description: 'ID of the object', examples: [null] }),
  },
  {
    ref: 'PublicGdprDeleteInput',
    description:
      'An input that contains the information required to process a public GDPR data deletion request.',
    examples: [null],
  },
)

export type PublicGdprDeleteInput = Static<typeof PublicGdprDeleteInputSchema>

export const PublicMergeInputSchema = Type.Object(
  {
    objectIdToMerge: Type.String({
      description:
        'The unique identifier of the CRM object that will be merged into the primary object.',
      examples: [null],
    }),
    primaryObjectId: Type.String({
      description: 'The unique identifier of the CRM object that will remain after the merge.',
      examples: [null],
    }),
  },
  { ref: 'PublicMergeInput', description: 'Input data for merging two records.', examples: [null] },
)

export type PublicMergeInput = Static<typeof PublicMergeInputSchema>

export const PublicObjectSearchRequestSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string representing the paging cursor token of the last successfully read resource. This is used for pagination to retrieve the next set of results.',
      examples: [null],
    }),
    filterGroups: Type.Array(FilterGroupSchema, {
      description:
        'An array of filter groups used to specify the criteria for the search. Each filter group contains a set of filters that are combined using logical AND operations.',
      examples: [null],
    }),
    limit: Type.Integer({
      description: 'An integer specifying the maximum number of results to return per page.',
      examples: [null],
    }),
    properties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings specifying the properties to be returned in the search results. If any specified properties are not present on the requested objects, they will be ignored.',
      examples: [null],
    }),
    query: Type.Optional(
      Type.String({
        description:
          'A string representing a search query to be applied across all searchable properties.',
        examples: [null],
      }),
    ),
    sorts: Type.Array(Type.String({ examples: [null] }), {
      description:
        "An array of strings specifying the sorting order of the search results. Each string represents a property name and the direction of sorting (e.g., 'propertyName ASC' or 'propertyName DESC').",
      examples: [null],
    }),
  },
  { ref: 'PublicObjectSearchRequest', description: 'Describes a search request', examples: [null] },
)

export type PublicObjectSearchRequest = Static<typeof PublicObjectSearchRequestSchema>

export const ReportCreationResponseSchema = Type.Object(
  {
    enqueueTime: DateTimeSchema,
    userEmail: Type.String({ description: 'Email of the user', examples: [null] }),
    userId: Type.Integer({ description: 'ID of the user', examples: [null] }),
  },
  { ref: 'ReportCreationResponse', examples: [null] },
)

export type ReportCreationResponse = Static<typeof ReportCreationResponseSchema>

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
      'Represents the input required to update a CRM object, containing an object with property names and their corresponding values.',
    examples: [null],
  },
)

export type SimplePublicObjectInput = Static<typeof SimplePublicObjectInputSchema>

export const SimplePublicObjectInputForCreateSchema = Type.Object(
  {
    associations: Type.Array(PublicAssociationsForObjectSchema, {
      description:
        "An array of objects that define associations between the new object and existing objects. Each association is represented by a 'PublicAssociationsForObject' object.",
      examples: [null],
    }),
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

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cpq.price_books.read': '',
        'crm.objects.appointments.read': '',
        'crm.objects.appointments.sensitive.read.v2': '',
        'crm.objects.appointments.sensitive.write.v2': '',
        'crm.objects.appointments.write': '',
        'crm.objects.calls.read': '',
        'crm.objects.calls.write': '',
        'crm.objects.carts.read': '',
        'crm.objects.carts.write': '',
        'crm.objects.commercepayments.read': '',
        'crm.objects.commercepayments.write': '',
        'crm.objects.companies.highly_sensitive.read.v2': '',
        'crm.objects.companies.highly_sensitive.write.v2': '',
        'crm.objects.companies.read': '',
        'crm.objects.companies.sensitive.read.v2': '',
        'crm.objects.companies.sensitive.write.v2': '',
        'crm.objects.companies.write': '',
        'crm.objects.contacts.highly_sensitive.read.v2': '',
        'crm.objects.contacts.highly_sensitive.write.v2': '',
        'crm.objects.contacts.read': '',
        'crm.objects.contacts.sensitive.read.v2': '',
        'crm.objects.contacts.sensitive.write.v2': '',
        'crm.objects.contacts.write': '',
        'crm.objects.contracts.read': '',
        'crm.objects.courses.read': '',
        'crm.objects.courses.write': '',
        'crm.objects.custom.highly_sensitive.read.v2': '',
        'crm.objects.custom.highly_sensitive.write.v2': '',
        'crm.objects.custom.read': '',
        'crm.objects.custom.sensitive.read.v2': '',
        'crm.objects.custom.sensitive.write.v2': '',
        'crm.objects.custom.write': '',
        'crm.objects.deals.highly_sensitive.read.v2': '',
        'crm.objects.deals.highly_sensitive.write.v2': '',
        'crm.objects.deals.read': '',
        'crm.objects.deals.sensitive.read.v2': '',
        'crm.objects.deals.sensitive.write.v2': '',
        'crm.objects.deals.write': '',
        'crm.objects.emails.read': '',
        'crm.objects.emails.write': '',
        'crm.objects.feedback_submissions.read': '',
        'crm.objects.forecasts.read': '',
        'crm.objects.goals.read': '',
        'crm.objects.goals.write': '',
        'crm.objects.invoices.read': '',
        'crm.objects.invoices.write': '',
        'crm.objects.leads.read': '',
        'crm.objects.leads.write': '',
        'crm.objects.line_items.read': '',
        'crm.objects.line_items.write': '',
        'crm.objects.listings.read': '',
        'crm.objects.listings.write': '',
        'crm.objects.meetings.read': '',
        'crm.objects.meetings.write': '',
        'crm.objects.notes.read': '',
        'crm.objects.notes.write': '',
        'crm.objects.orders.read': '',
        'crm.objects.orders.write': '',
        'crm.objects.partner-clients.read': '',
        'crm.objects.partner-clients.write': '',
        'crm.objects.partner-services.read': '',
        'crm.objects.partner-services.write': '',
        'crm.objects.products.read': '',
        'crm.objects.products.write': '',
        'crm.objects.projects.highly_sensitive.read': '',
        'crm.objects.projects.highly_sensitive.write': '',
        'crm.objects.projects.read': '',
        'crm.objects.projects.sensitive.read': '',
        'crm.objects.projects.sensitive.write': '',
        'crm.objects.projects.write': '',
        'crm.objects.quotes.read': '',
        'crm.objects.quotes.write': '',
        'crm.objects.services.read': '',
        'crm.objects.services.write': '',
        'crm.objects.subscriptions.read': '',
        'crm.objects.subscriptions.write': '',
        'crm.objects.tasks.read': '',
        'crm.objects.tasks.write': '',
        'crm.objects.tickets.highly_sensitive.read': '',
        'crm.objects.tickets.highly_sensitive.write': '',
        'crm.objects.tickets.read': '',
        'crm.objects.tickets.sensitive.read': '',
        'crm.objects.tickets.sensitive.write': '',
        'crm.objects.tickets.write': '',
        'crm.objects.users.read': '',
        'crm.objects.users.write': '',
        'e-commerce': '',
        'media_bridge.read': '',
        oauth: '',
        'revenue.contracts.read': '',
        'tickets.highly_sensitive.v2': '',
        'tickets.sensitive.v2': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cpq.price_books.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.appointments.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.appointments.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.appointments.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.appointments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.calls.read': { user: ['public', 'private'], developer: false },
    'crm.objects.calls.write': { user: ['public', 'private'], developer: false },
    'crm.objects.carts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.carts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.commercepayments.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.commercepayments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.companies.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.companies.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contacts.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.contacts.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contracts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.courses.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.courses.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.custom.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.custom.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.deals.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.deals.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.emails.read': { user: ['public', 'private'], developer: false },
    'crm.objects.emails.write': { user: ['public', 'private'], developer: false },
    'crm.objects.feedback_submissions.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.forecasts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.goals.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.goals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.invoices.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.invoices.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.leads.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.leads.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.line_items.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.line_items.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.listings.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.listings.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.meetings.read': { user: ['public', 'private'], developer: false },
    'crm.objects.meetings.write': { user: ['public', 'private'], developer: false },
    'crm.objects.notes.read': { user: ['public', 'private'], developer: false },
    'crm.objects.notes.write': { user: ['public', 'private'], developer: false },
    'crm.objects.orders.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.orders.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-clients.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-clients.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-services.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-services.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.products.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.products.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.projects.highly_sensitive.read': { portal: ['private'], developer: false },
    'crm.objects.projects.highly_sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.projects.sensitive.read': { portal: ['private'], developer: false },
    'crm.objects.projects.sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.write': { portal: ['public', 'private'], developer: false },
    'crm.objects.services.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.services.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.subscriptions.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.subscriptions.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tasks.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tasks.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.highly_sensitive.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.highly_sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.sensitive.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.users.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.users.write': { portal: ['public', 'private'], developer: false },
    'e-commerce': { portal: ['public', 'private'], developer: false },
    'media_bridge.read': { portal: ['public', 'private'], developer: false },
    'revenue.contracts.read': { portal: ['public', 'private'], developer: false },
    'tickets.highly_sensitive.v2': { portal: ['private'], developer: false },
    'tickets.sensitive.v2': { portal: ['private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
