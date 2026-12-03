import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociatedIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID for the association type.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of association.'),
      v.metadata({ examples: ['deal_to_contact'] }),
    ),
  }),
  v.description('Contains the id and type of an association'),
  v.metadata({ examples: [null] }),
)

export type AssociatedId = v.InferOutput<typeof AssociatedIdSchema>

export const AssociationSpecSchema = v.pipe(
  v.object({
    associationCategory: v.pipe(
      v.picklist(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK']),
      v.description('The category of the association, such as "HUBSPOT_DEFINED".'),
      v.metadata({ examples: [null] }),
    ),
    associationTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID representing the specific type of association.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Defines the type, direction, and details of the relationship between two CRM objects.',
  ),
  v.metadata({ examples: [null] }),
)

export type AssociationSpec = v.InferOutput<typeof AssociationSpecSchema>

export const AssociationSpecWithLabelSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.picklist(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK']),
      v.description(
        'The category of the association, such as HUBSPOT_DEFINED, USER_DEFINED, or INTEGRATOR_DEFINED.',
      ),
      v.metadata({ examples: [null] }),
    ),
    fromObjectTypeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the object type ID from which the association originates.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.optional(
      v.pipe(
        v.string(),
        v.description('A label describing the association between two objects.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    toObjectTypeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the object type ID to which the association is directed.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    typeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The unique identifier for the type of association.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Defines the type, direction, and details of the relationship between two CRM objects.',
  ),
  v.metadata({ examples: [null] }),
)

export type AssociationSpecWithLabel = v.InferOutput<typeof AssociationSpecWithLabelSchema>

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.picklist(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK']),
      v.description(
        "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    maxToObjectIds: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer specifying the maximum number of object IDs that can be associated with this configuration.',
      ),
      v.metadata({ examples: [null] }),
    ),
    typeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer that uniquely identifies the type of association being created.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationDefinitionConfigurationCreateRequest = v.InferOutput<
  typeof PublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PublicAssociationDefinitionConfigurationCreateRequestSchema),
      v.description(
        'An array of PublicAssociationDefinitionConfigurationCreateRequest objects, each defining a user-defined association configuration to be created. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPublicAssociationDefinitionConfigurationCreateRequest = v.InferOutput<
  typeof BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.picklist(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK']),
      v.description(
        "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    maxToObjectIds: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer specifying the maximum number of object IDs that can be associated.',
      ),
      v.metadata({ examples: [null] }),
    ),
    typeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer that uniquely identifies the type of the association.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationDefinitionConfigurationUpdateRequest = v.InferOutput<
  typeof PublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PublicAssociationDefinitionConfigurationUpdateRequestSchema),
      v.description(
        'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects, each representing a configuration update for an association definition. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPublicAssociationDefinitionConfigurationUpdateRequest = v.InferOutput<
  typeof BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const PublicObjectIdSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('ID of the object'), v.metadata({ examples: [null] })),
  }),
  v.description('Contains the Id of a Public Object'),
  v.metadata({ examples: [null] }),
)

export type PublicObjectId = v.InferOutput<typeof PublicObjectIdSchema>

export const PublicAssociationMultiArchiveSchema = v.pipe(
  v.object({
    from: PublicObjectIdSchema,
    to: v.pipe(
      v.array(PublicObjectIdSchema),
      v.description(
        'An array of target objects to which the associations from the source object will be archived. Each target object is represented by a PublicObjectId.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationMultiArchive = v.InferOutput<
  typeof PublicAssociationMultiArchiveSchema
>

export const BatchInputPublicAssociationMultiArchiveSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PublicAssociationMultiArchiveSchema),
      v.description(
        'An array of PublicAssociationMultiArchive objects, each specifying the associations to be archived. This is a required field.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPublicAssociationMultiArchive = v.InferOutput<
  typeof BatchInputPublicAssociationMultiArchiveSchema
>

export const PublicAssociationMultiPostSchema = v.pipe(
  v.object({
    from: PublicObjectIdSchema,
    to: PublicObjectIdSchema,
    types: v.pipe(
      v.array(AssociationSpecSchema),
      v.description(
        'An array of AssociationSpec objects that define the types of associations to be created between the source and target objects.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationMultiPost = v.InferOutput<typeof PublicAssociationMultiPostSchema>

export const BatchInputPublicAssociationMultiPostSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PublicAssociationMultiPostSchema),
      v.description(
        'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPublicAssociationMultiPost = v.InferOutput<
  typeof BatchInputPublicAssociationMultiPostSchema
>

export const PublicAssociationSpecSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description(
        "A string indicating the category of the association. Valid categories include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    typeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer representing the unique identifier for the association type.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationSpec = v.InferOutput<typeof PublicAssociationSpecSchema>

export const BatchInputPublicAssociationSpecSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PublicAssociationSpecSchema),
      v.description(
        'An array of PublicAssociationSpec objects, each specifying the details of an association to be processed in the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPublicAssociationSpec = v.InferOutput<
  typeof BatchInputPublicAssociationSpecSchema
>

export const PublicDefaultAssociationMultiPostSchema = v.pipe(
  v.object({ from: PublicObjectIdSchema, to: PublicObjectIdSchema }),
  v.metadata({ examples: [null] }),
)

export type PublicDefaultAssociationMultiPost = v.InferOutput<
  typeof PublicDefaultAssociationMultiPostSchema
>

export const BatchInputPublicDefaultAssociationMultiPostSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PublicDefaultAssociationMultiPostSchema),
      v.description(
        'An array of PublicDefaultAssociationMultiPost objects, each specifying the details of the default association to be created between two objects. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPublicDefaultAssociationMultiPost = v.InferOutput<
  typeof BatchInputPublicDefaultAssociationMultiPostSchema
>

export const PublicFetchAssociationsBatchRequestSchema = v.pipe(
  v.object({
    after: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A paging cursor token used to retrieve the next set of results in a paginated response.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the object whose associations are being fetched.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicFetchAssociationsBatchRequest = v.InferOutput<
  typeof PublicFetchAssociationsBatchRequestSchema
>

export const BatchInputPublicFetchAssociationsBatchRequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PublicFetchAssociationsBatchRequestSchema),
      v.description(
        'An array of PublicFetchAssociationsBatchRequest objects, each specifying the details for fetching associations for a particular object. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPublicFetchAssociationsBatchRequest = v.InferOutput<
  typeof BatchInputPublicFetchAssociationsBatchRequestSchema
>

export const SimplePublicObjectBatchInputSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique ID of the object.'),
      v.metadata({ examples: [null] }),
    ),
    idProperty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of a unique identifier property, which can be used for identifying objects instead of the object ID.',
        ),
        v.metadata({ examples: ['my_unique_property_name'] }),
      ),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('A string identifier used to trace the write operation for this object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key-value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Contains an array of CRM object records to be processed in a batch operation, each defined by their ID and properties.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectBatchInput = v.InferOutput<typeof SimplePublicObjectBatchInputSchema>

export const BatchInputSimplePublicObjectBatchInputSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(SimplePublicObjectBatchInputSchema),
      v.description(
        'An array of SimplePublicObjectBatchInput objects, each containing the properties and associations necessary for creating or updating a CRM object. This array is required and must include at least one item.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a batch input component used to handle multiple simple public objects in a single API request. This component is typically used when performing batch operations to create, update, or delete multiple records simultaneously.',
  ),
  v.metadata({ examples: [null] }),
)

export type BatchInputSimplePublicObjectBatchInput = v.InferOutput<
  typeof BatchInputSimplePublicObjectBatchInputSchema
>

export const PublicAssociationsForObjectSchema = v.pipe(
  v.object({
    to: PublicObjectIdSchema,
    types: v.pipe(
      v.array(AssociationSpecSchema),
      v.description(
        'An array of association specifications, detailing the types of associations that exist between the objects.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved.',
  ),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationsForObject = v.InferOutput<typeof PublicAssociationsForObjectSchema>

export const SimplePublicObjectBatchInputForCreateSchema = v.pipe(
  v.object({
    associations: v.pipe(
      v.array(PublicAssociationsForObjectSchema),
      v.description(
        "An array of associations to be created for the objects. Each association is represented by a 'PublicAssociationsForObject' object.",
      ),
      v.metadata({ examples: [null] }),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique identifier for tracing the creation request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key-value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'An input object that contains a collection of objects to be created together in a batch.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectBatchInputForCreate = v.InferOutput<
  typeof SimplePublicObjectBatchInputForCreateSchema
>

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(SimplePublicObjectBatchInputForCreateSchema),
      v.description(
        'An array of objects to be created, where each object is defined by the SimplePublicObjectBatchInputForCreate schema.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a batch input for creating multiple simple public objects in a single request. This component is used to streamline the process of adding new objects to a HubSpot account by allowing multiple entries to be created at once.',
  ),
  v.metadata({ examples: [null] }),
)

export type BatchInputSimplePublicObjectBatchInputForCreate = v.InferOutput<
  typeof BatchInputSimplePublicObjectBatchInputForCreateSchema
>

export const SimplePublicObjectBatchInputUpsertSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('A string representing the unique identifier of the CRM object.'),
      v.metadata({ examples: [null] }),
    ),
    idProperty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string specifying the name of a property whose values are unique for this object type. This property is used to identify objects uniquely during the upsert operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string identifier used to trace the write operation for debugging or logging purposes.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "An object containing key-value pairs representing the properties of the CRM object. Each key is a property name, and each value is the property's value.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectBatchInputUpsert = v.InferOutput<
  typeof SimplePublicObjectBatchInputUpsertSchema
>

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(SimplePublicObjectBatchInputUpsertSchema),
      v.description(
        'An array of objects to be upserted, each represented by a SimplePublicObjectBatchInputUpsert object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a batch input operation for upserting simple public objects in HubSpot. This component is used to process multiple upsert operations in a single request, improving efficiency and performance.',
  ),
  v.metadata({ examples: [null] }),
)

export type BatchInputSimplePublicObjectBatchInputUpsert = v.InferOutput<
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema
>

export const SimplePublicObjectIdSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Object ID'), v.metadata({ examples: ['430001'] })),
  }),
  v.description('Contains the Id of a Public Object'),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectId = v.InferOutput<typeof SimplePublicObjectIdSchema>

export const BatchInputSimplePublicObjectIdSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(SimplePublicObjectIdSchema),
      v.description(
        'An array of objects, each containing a simple public object ID. This array is used to specify the objects that are included in the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
  ),
  v.metadata({ examples: [null] }),
)

export type BatchInputSimplePublicObjectId = v.InferOutput<
  typeof BatchInputSimplePublicObjectIdSchema
>

export const BatchReadInputSimplePublicObjectIdSchema = v.pipe(
  v.object({
    idProperty: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique property used to identify objects instead of the default ID.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    inputs: v.pipe(
      v.array(SimplePublicObjectIdSchema),
      v.description(
        'An array of SimplePublicObjectId objects, each containing an ID of an object to be read in the batch.',
      ),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key-value pairs for setting properties for the new object.'),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'Key-value pairs for setting properties for the new object and their histories.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
  ),
  v.metadata({ examples: [null] }),
)

export type BatchReadInputSimplePublicObjectId = v.InferOutput<
  typeof BatchReadInputSimplePublicObjectIdSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const StandardErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The main category of the error.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description('Additional context-specific information related to the error.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description('The detailed error objects.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique ID for the error instance.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('URLs linking to documentation or resources associated with the error.'),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable string describing the error and possible remediation steps.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The HTTP status code associated with the error.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('A more specific error category within each main category.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  ),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const BatchResponseSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of errors encountered during the batch operation. Each item is a StandardError object detailing the error.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An object containing additional links related to the batch operation, where each key is a link name and the value is a URL.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors encountered during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(v.pipe(v.partial(v.object({})), v.metadata({ examples: [null] }))),
      v.description(
        'An array containing the results of the batch operation. Each item is an object representing the outcome of an individual operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponse = v.InferOutput<typeof BatchResponseSchema>

export const LabelsBetweenObjectPairSchema = v.pipe(
  v.object({
    fromObjectId: v.pipe(
      v.string(),
      v.description('The ID of the source object in the association.'),
      v.metadata({ examples: [null] }),
    ),
    fromObjectTypeId: v.pipe(
      v.string(),
      v.description('The type ID of the source object in the association.'),
      v.metadata({ examples: [null] }),
    ),
    labels: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('An array of labels associated with the relationship between the objects.'),
      v.metadata({ examples: [null] }),
    ),
    toObjectId: v.pipe(
      v.string(),
      v.description('The ID of the target object in the association.'),
      v.metadata({ examples: [null] }),
    ),
    toObjectTypeId: v.pipe(
      v.string(),
      v.description('The type ID of the target object in the association.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('The relationship descriptors applicable between two object types.'),
  v.metadata({ examples: [null] }),
)

export type LabelsBetweenObjectPair = v.InferOutput<typeof LabelsBetweenObjectPairSchema>

export const BatchResponseLabelsBetweenObjectPairSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch processing was completed, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An object containing relevant links related to the batch request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp when the batch request was initially made, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(LabelsBetweenObjectPairSchema),
      v.description(
        'An array of results for the batch operation, each representing a set of labels between an object pair.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch processing began, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseLabelsBetweenObjectPair = v.InferOutput<
  typeof BatchResponseLabelsBetweenObjectPairSchema
>

export const BatchResponseLabelsBetweenObjectPairWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of errors encountered during the batch operation, each detailing the nature of the error.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors encountered during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(LabelsBetweenObjectPairSchema),
      v.description(
        'An array of results from the batch operation, each representing a label between an object pair.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseLabelsBetweenObjectPairWithErrors = v.InferOutput<
  typeof BatchResponseLabelsBetweenObjectPairWithErrorsSchema
>

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.picklist(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK']),
      v.description(
        "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    typeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The unique identifier for the type of association being updated.'),
      v.metadata({ examples: [null] }),
    ),
    userEnforcedMaxToObjectIds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "An integer representing the maximum number of 'to' object IDs that can be associated, as enforced by the user.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationDefinitionConfigurationUpdateResult = v.InferOutput<
  typeof PublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An object containing additional links related to the batch operation. Each property is a string representing a URI.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PublicAssociationDefinitionConfigurationUpdateResultSchema),
      v.description(
        'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResult = v.InferOutput<
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  v.pipe(
    v.object({
      completedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(StandardErrorSchema),
          v.description(
            'An array of errors encountered during the batch operation, each item detailing a specific error.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs, providing additional information related to the batch operation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      numErrors: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of errors encountered during the batch operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      requestedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when the batch operation was requested, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      results: v.pipe(
        v.array(PublicAssociationDefinitionConfigurationUpdateResultSchema),
        v.description(
          'An array of results from the batch update operation, each item representing an update result for a public association definition configuration.',
        ),
        v.metadata({ examples: [null] }),
      ),
      startedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the batch operation started, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
        v.description(
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  )

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrors =
  v.InferOutput<
    typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema
  >

export const PublicAssociationDefinitionUserConfigurationSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.picklist(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK']),
      v.description(
        "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    label: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the label for the association, which provides a human-readable name for the association type.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    typeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The unique identifier for the association type, represented as an integer.'),
      v.metadata({ examples: [null] }),
    ),
    userEnforcedMaxToObjectIds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "An integer specifying the maximum number of 'to' object IDs that can be associated with a single 'from' object ID, as enforced by the user.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationDefinitionUserConfiguration = v.InferOutput<
  typeof PublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional information related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PublicAssociationDefinitionUserConfigurationSchema),
      v.description(
        'An array containing the results of the batch operation, each item representing a public association definition user configuration.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePublicAssociationDefinitionUserConfiguration = v.InferOutput<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of errors encountered during the batch operation, each represented by a StandardError object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An object containing key-value pairs of link names to their associated URIs, providing additional resources or documentation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of errors encountered during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PublicAssociationDefinitionUserConfigurationSchema),
      v.description(
        'An array of results from the batch operation, each representing a user configuration of a public association definition.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePublicAssociationDefinitionUserConfigurationWithErrors = v.InferOutput<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema
>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description('A paging cursor token for retrieving subsequent pages.'),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL that can be used to retrieve the next page results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const PreviousPageSchema = v.pipe(
  v.object({
    before: v.pipe(
      v.string(),
      v.description('A paging cursor token for retrieving previous pages.'),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description("A URL that can be used to retrieve the previous pages' results."),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type PreviousPage = v.InferOutput<typeof PreviousPageSchema>

export const Paging1Schema = v.pipe(
  v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
  v.description(
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  ),
  v.metadata({ examples: [null] }),
)

export type Paging1 = v.InferOutput<typeof Paging1Schema>

export const MultiAssociatedObjectWithLabelSchema = v.pipe(
  v.object({
    associationTypes: v.pipe(
      v.array(AssociationSpecWithLabelSchema),
      v.description(
        'An array of association types with labels, defining the nature of the associations between objects. Each item in the array is an AssociationSpecWithLabel object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    toObjectId: v.pipe(
      v.string(),
      v.description('The unique identifier for the target object in the association.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents an object that is associated with multiple other objects, with optional context.',
  ),
  v.metadata({ examples: [null] }),
)

export type MultiAssociatedObjectWithLabel = v.InferOutput<
  typeof MultiAssociatedObjectWithLabelSchema
>

export const PublicAssociationMultiWithLabelSchema = v.pipe(
  v.object({
    from: PublicObjectIdSchema,
    paging: v.optional(Paging1Schema),
    to: v.pipe(
      v.array(MultiAssociatedObjectWithLabelSchema),
      v.description(
        "An array of objects representing the target objects in the association. Each object includes the target object's ID and the types of associations, which are specified with labels.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationMultiWithLabel = v.InferOutput<
  typeof PublicAssociationMultiWithLabelSchema
>

export const BatchResponsePublicAssociationMultiWithLabelSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch processing was completed, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An object containing relevant links related to the batch request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp when the batch request was initially made, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PublicAssociationMultiWithLabelSchema),
      v.description(
        'An array of results from the batch operation, each representing an association with labels between objects.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch processing began, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePublicAssociationMultiWithLabel = v.InferOutput<
  typeof BatchResponsePublicAssociationMultiWithLabelSchema
>

export const BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of errors that occurred during the batch operation, with each error represented by a standard error object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An object containing additional links related to the batch operation, with each link represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of errors that occurred during the batch operation, represented as an integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PublicAssociationMultiWithLabelSchema),
      v.description(
        'An array of results from the batch operation, each item representing a public association with labels.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePublicAssociationMultiWithLabelWithErrors = v.InferOutput<
  typeof BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema
>

export const PublicDefaultAssociation1Schema = v.pipe(
  v.object({
    associationSpec: AssociationSpecSchema,
    from: PublicObjectIdSchema,
    to: PublicObjectIdSchema,
  }),
  v.description(
    'The PublicDefaultAssociation component represents the default association configuration between two objects in HubSpot. It is used to define how objects are related to each other within the platform.',
  ),
  v.metadata({ examples: [null] }),
)

export type PublicDefaultAssociation1 = v.InferOutput<typeof PublicDefaultAssociation1Schema>

export const BatchResponsePublicDefaultAssociationSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch process was completed, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description('An array of errors that occurred during the batch operation, if any.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An object containing relevant links related to the batch request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors encountered during the batch processing.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the batch process was initiated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PublicDefaultAssociation1Schema),
      v.description(
        'An array of results from the batch operation, each representing a default association created between objects.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch process began execution, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('The response returned after performing a batch operation on associations.'),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePublicDefaultAssociation = v.InferOutput<
  typeof BatchResponsePublicDefaultAssociationSchema
>

export const ValueWithTimestampSchema = v.pipe(
  v.object({
    sourceId: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique ID of the property.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    sourceLabel: v.optional(
      v.pipe(
        v.string(),
        v.description('A human-readable label.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    sourceType: v.pipe(
      v.string(),
      v.description('The property type.'),
      v.metadata({ examples: [null] }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the property was updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    updatedByUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the user who last updated the property.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description('The property value.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('Property model that includes timestamp.'),
  v.metadata({ examples: [null] }),
)

export type ValueWithTimestamp = v.InferOutput<typeof ValueWithTimestampSchema>

export const PublicObjectWarningSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('A string indicating the category of the warning.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object providing additional context about the warning, with string properties.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A string containing the warning message.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning.',
  ),
  v.metadata({ examples: [null] }),
)

export type PublicObjectWarning = v.InferOutput<typeof PublicObjectWarningSchema>

export const SimplePublicObjectSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Whether the object is archived.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the object was archived, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the object was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique ID of the object.'),
      v.metadata({ examples: [null] }),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique identifier for tracing the creation request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key-value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.array(ValueWithTimestampSchema), v.metadata({ examples: [null] })),
        ),
        v.description(
          'Key-value pairs representing the properties of the object along with their history.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the object was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the URL of this object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    warnings: v.optional(
      v.pipe(
        v.array(PublicObjectWarningSchema),
        v.description(
          'An array of warnings related to this object, each represented as an object containing a category, message, and context.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('A simple public object.'),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObject = v.InferOutput<typeof SimplePublicObjectSchema>

export const BatchResponseSimplePublicObjectSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch processing was completed, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An object containing relevant links related to the batch request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp when the batch request was initially made, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(SimplePublicObjectSchema),
      v.description(
        'An array of SimplePublicObject instances that represent the results of the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch processing began, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('A public object batch response object'),
  v.metadata({ examples: [null] }),
)

export type BatchResponseSimplePublicObject = v.InferOutput<
  typeof BatchResponseSimplePublicObjectSchema
>

export const BatchResponseSimplePublicObjectWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch process was completed, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An object containing relevant links related to the batch request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors encountered during the batch process.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the batch process was initiated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(SimplePublicObjectSchema),
      v.description(
        'An array of SimplePublicObject items representing the results of the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the batch process began execution, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        'The status of the batch processing request - "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation.',
  ),
  v.metadata({ examples: [null] }),
)

export type BatchResponseSimplePublicObjectWithErrors = v.InferOutput<
  typeof BatchResponseSimplePublicObjectWithErrorsSchema
>

export const SimplePublicUpsertObjectSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether this object is archived.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this object was archived, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when this object was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this object.'),
      v.metadata({ examples: [null] }),
    ),
    new: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether this object is newly created.'),
      v.metadata({ examples: [null] }),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique identifier for tracing the creation or update request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('A map of property names to their current values for this object.'),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.array(ValueWithTimestampSchema), v.metadata({ examples: [null] })),
        ),
        v.description(
          'A map of property names to arrays of historical values, each with a timestamp.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when this object was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL associated with this object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    warnings: v.optional(
      v.pipe(
        v.array(PublicObjectWarningSchema),
        v.description(
          'An array of warnings related to this object, each containing a category, message, and context.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Represents a CRM object that has either been created or updated (upserted)'),
  v.metadata({ examples: [null] }),
)

export type SimplePublicUpsertObject = v.InferOutput<typeof SimplePublicUpsertObjectSchema>

export const BatchResponseSimplePublicUpsertObjectSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs for additional information related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(SimplePublicUpsertObjectSchema),
      v.description(
        'An array of objects representing the results of the batch upsert operation. Each object in the array is a SimplePublicUpsertObject.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents the result of a batch upsert operation, including the operation’s status, timestamps, and a list of successfully created or updated objects.',
  ),
  v.metadata({ examples: [null] }),
)

export type BatchResponseSimplePublicUpsertObject = v.InferOutput<
  typeof BatchResponseSimplePublicUpsertObjectSchema
>

export const BatchResponseSimplePublicUpsertObjectWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of errors encountered during the batch operation, each represented as a StandardError.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors encountered during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(SimplePublicUpsertObjectSchema),
      v.description(
        'An array of results from the batch operation, each represented as a SimplePublicUpsertObject.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents the response from a batch upsert operation, including the status, timestamps, successfully processed objects, and any errors that occurred during processing.',
  ),
  v.metadata({ examples: [null] }),
)

export type BatchResponseSimplePublicUpsertObjectWithErrors = v.InferOutput<
  typeof BatchResponseSimplePublicUpsertObjectWithErrorsSchema
>

export const PagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
  v.description(
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  ),
  v.metadata({ examples: [null] }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const CollectionResponseAssociatedIdSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(AssociatedIdSchema),
      v.description(
        'An array of associated IDs, each represented by an object containing the ID and type of the association.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
  ),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseAssociatedId = v.InferOutput<
  typeof CollectionResponseAssociatedIdSchema
>

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(AssociationSpecWithLabelSchema),
      v.description(
        'An array of association specifications with labels. Each item in the array is an object that defines the association type, category, and labels between two object types.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseAssociationSpecWithLabelNoPaging = v.InferOutput<
  typeof CollectionResponseAssociationSpecWithLabelNoPagingSchema
>

export const ForwardPagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema })),
  v.description(
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  ),
  v.metadata({ examples: [null] }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(MultiAssociatedObjectWithLabelSchema),
      v.description(
        'An array of objects, each representing an association with multiple labels. Each object contains details about the association, including the associated object ID and the types of associations.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a paginated collection of objects that are associated with multiple labels, including the results and pagination details. This component is used when retrieving associated objects with specific labels in a forward-paging manner.',
  ),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseMultiAssociatedObjectWithLabelForwardPaging = v.InferOutput<
  typeof CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema
>

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(PublicAssociationDefinitionUserConfigurationSchema),
      v.description(
        'An array of PublicAssociationDefinitionUserConfiguration objects. Each object contains details about a specific user configuration for an association definition.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging = v.InferOutput<
  typeof CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema
>

export const SimplePublicObjectWithAssociationsSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Whether the object is archived.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the object was archived, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    associations: v.optional(
      v.pipe(
        v.record(v.string(), CollectionResponseAssociatedIdSchema),
        v.description('A list defining relationships with other objects.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the object was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique ID of the object.'),
      v.metadata({ examples: [null] }),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique identifier for tracing the creation request.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.array(ValueWithTimestampSchema), v.metadata({ examples: [null] })),
        ),
        v.description(
          'Key-value pairs representing the properties of the object along with their history.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the object was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL for accessing this object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    warnings: v.optional(
      v.pipe(
        v.array(PublicObjectWarningSchema),
        v.description(
          'An array of warnings related to this object, each containing a category, message, and context.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectWithAssociations = v.InferOutput<
  typeof SimplePublicObjectWithAssociationsSchema
>

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(SimplePublicObjectWithAssociationsSchema),
      v.description(
        'An array of SimplePublicObjectWithAssociations, representing the objects retrieved in the current page.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
  ),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = v.InferOutput<
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema
>

export const CollectionResponseWithTotalSimplePublicObjectSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(SimplePublicObjectSchema),
      v.description(
        'An array of SimplePublicObject items, each representing a public object in the CRM.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of objects in the collection.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
  ),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalSimplePublicObject = v.InferOutput<
  typeof CollectionResponseWithTotalSimplePublicObjectSchema
>

export const DateTimeSchema = v.pipe(
  v.object({
    dateOnly: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the DateTime value represents only a date without a time component.',
      ),
      v.metadata({ examples: [null] }),
    ),
    timeZoneShift: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The integer value representing the shift in minutes from UTC for the DateTime value.',
      ),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The integer value representing a specific point in time.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FilterSchema = v.pipe(
  v.object({
    highValue: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The upper bound value used when the operator is a range type, such as 'BETWEEN'. It is a string.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    operator: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The operator used to compare the property value. Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'. It is a string.",
      ),
      v.metadata({ examples: [null] }),
    ),
    propertyName: v.pipe(
      v.string(),
      v.description('The name of the property on which the filter is applied. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    value: v.optional(
      v.pipe(
        v.string(),
        v.description('The specific value that the property should match. It is a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    values: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          "An array of values used for operators that require multiple values, such as 'IN' or 'NOT_IN'. Each value in the array is a string.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  ),
  v.metadata({ examples: [null] }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterGroupSchema = v.pipe(
  v.object({
    filters: v.pipe(
      v.array(FilterSchema),
      v.description(
        'An array of Filter objects that specify the conditions to be applied in the search query. Each filter defines a property, an operator, and a value to filter by.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
  ),
  v.metadata({ examples: [null] }),
)

export type FilterGroup = v.InferOutput<typeof FilterGroupSchema>

export const PublicAssociationDefinitionCreateRequestSchema = v.pipe(
  v.object({
    inverseLabel: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the inverse label for the association. This property is optional.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description(
        'A string representing the label for the association. This is a required property.',
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'A string representing the name of the association definition. This is a required property.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationDefinitionCreateRequest = v.InferOutput<
  typeof PublicAssociationDefinitionCreateRequestSchema
>

export const PublicAssociationDefinitionUpdateRequestSchema = v.pipe(
  v.object({
    associationTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer representing the unique identifier for the association type.'),
      v.metadata({ examples: [null] }),
    ),
    inverseLabel: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the inverse label for the association.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description('A string representing the label for the association.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicAssociationDefinitionUpdateRequest = v.InferOutput<
  typeof PublicAssociationDefinitionUpdateRequestSchema
>

export const PublicGdprDeleteInputSchema = v.pipe(
  v.object({
    idProperty: v.optional(
      v.pipe(v.string(), v.description('ID property'), v.metadata({ examples: [null] })),
    ),
    objectId: v.pipe(
      v.string(),
      v.description('ID of the object'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'An input that contains the information required to process a public GDPR data deletion request.',
  ),
  v.metadata({ examples: [null] }),
)

export type PublicGdprDeleteInput = v.InferOutput<typeof PublicGdprDeleteInputSchema>

export const PublicMergeInputSchema = v.pipe(
  v.object({
    objectIdToMerge: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the CRM object that will be merged into the primary object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    primaryObjectId: v.pipe(
      v.string(),
      v.description('The unique identifier of the CRM object that will remain after the merge.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('Input data for merging two records.'),
  v.metadata({ examples: [null] }),
)

export type PublicMergeInput = v.InferOutput<typeof PublicMergeInputSchema>

export const PublicObjectSearchRequestSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description(
        'A string representing the paging cursor token of the last successfully read resource. This is used for pagination to retrieve the next set of results.',
      ),
      v.metadata({ examples: [null] }),
    ),
    filterGroups: v.pipe(
      v.array(FilterGroupSchema),
      v.description(
        'An array of filter groups used to specify the criteria for the search. Each filter group contains a set of filters that are combined using logical AND operations.',
      ),
      v.metadata({ examples: [null] }),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer specifying the maximum number of results to return per page.'),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings specifying the properties to be returned in the search results. If any specified properties are not present on the requested objects, they will be ignored.',
      ),
      v.metadata({ examples: [null] }),
    ),
    query: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing a search query to be applied across all searchable properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    sorts: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "An array of strings specifying the sorting order of the search results. Each string represents a property name and the direction of sorting (e.g., 'propertyName ASC' or 'propertyName DESC').",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('Describes a search request'),
  v.metadata({ examples: [null] }),
)

export type PublicObjectSearchRequest = v.InferOutput<typeof PublicObjectSearchRequestSchema>

export const ReportCreationResponseSchema = v.pipe(
  v.object({
    enqueueTime: DateTimeSchema,
    userEmail: v.pipe(
      v.string(),
      v.description('Email of the user'),
      v.metadata({ examples: [null] }),
    ),
    userId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('ID of the user'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ReportCreationResponse = v.InferOutput<typeof ReportCreationResponseSchema>

export const SimplePublicObjectInputSchema = v.pipe(
  v.object({
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key value pairs representing the properties of the object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents the input required to update a CRM object, containing an object with property names and their corresponding values.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectInput = v.InferOutput<typeof SimplePublicObjectInputSchema>

export const SimplePublicObjectInputForCreateSchema = v.pipe(
  v.object({
    associations: v.pipe(
      v.array(PublicAssociationsForObjectSchema),
      v.description(
        "An array of objects that define associations between the new object and existing objects. Each association is represented by a 'PublicAssociationsForObject' object.",
      ),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('Key-value pairs for setting properties for the new object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
  ),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectInputForCreate = v.InferOutput<
  typeof SimplePublicObjectInputForCreateSchema
>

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmAssociations202609DefinitionsConfigurationsAllHandler = defineHandler({
  response: CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
})

export const getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeHandler =
  defineHandler({
    param: v.object({
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    response: CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateHandler =
  defineHandler({
    param: v.object({
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    json: BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema,
    response: v.union([
      BatchResponsePublicAssociationDefinitionUserConfigurationSchema,
      BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema,
    ]),
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeHandler =
  defineHandler({
    param: v.object({
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    json: BatchInputPublicAssociationSpecSchema,
    response: BatchResponseSchema,
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateHandler =
  defineHandler({
    param: v.object({
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    json: BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema,
    response: v.union([
      BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema,
      BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema,
    ]),
  })

export const postCrmAssociations202609UsageHighUsageReportUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: ReportCreationResponseSchema,
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchArchiveHandler = defineHandler(
  {
    param: v.object({
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    json: BatchInputPublicAssociationMultiArchiveSchema,
    response: BatchResponseSchema,
  },
)

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchAssociateDefaultHandler =
  defineHandler({
    param: v.object({
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    json: BatchInputPublicDefaultAssociationMultiPostSchema,
    response: BatchResponsePublicDefaultAssociationSchema,
  })

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchCreateHandler = defineHandler({
  param: v.object({
    fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: BatchInputPublicAssociationMultiPostSchema,
  response: v.union([
    BatchResponseLabelsBetweenObjectPairSchema,
    BatchResponseLabelsBetweenObjectPairWithErrorsSchema,
  ]),
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchLabelsArchiveHandler =
  defineHandler({
    param: v.object({
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    json: BatchInputPublicAssociationMultiPostSchema,
    response: BatchResponseSchema,
  })

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchReadHandler = defineHandler({
  param: v.object({
    fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: BatchInputPublicFetchAssociationsBatchRequestSchema,
  response: v.union([
    BatchResponsePublicAssociationMultiWithLabelSchema,
    BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema,
  ]),
})

export const getCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: v.object({
    fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  response: CollectionResponseAssociationSpecWithLabelNoPagingSchema,
})

export const putCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: v.object({
    fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: PublicAssociationDefinitionUpdateRequestSchema,
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: v.object({
    fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: PublicAssociationDefinitionCreateRequestSchema,
  response: CollectionResponseAssociationSpecWithLabelNoPagingSchema,
})

export const deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdHandler =
  defineHandler({
    param: v.object({
      associationTypeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  })

export const putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler =
  defineHandler({
    param: v.object({
      fromObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      fromObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    response: BatchResponsePublicDefaultAssociationSchema,
  })

export const getCrmObjects202609ObjectTypeHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.object({
    after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    archived: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [null] }),
    ),
    associations: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ examples: [null], default: 10 }),
    ),
    properties: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  response: CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
})

export const postCrmObjects202609ObjectTypeHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: SimplePublicObjectInputForCreateSchema,
  response: SimplePublicObjectSchema,
})

export const postCrmObjects202609ObjectTypeBatchArchiveHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputSimplePublicObjectIdSchema,
})

export const postCrmObjects202609ObjectTypeBatchCreateHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputSimplePublicObjectBatchInputForCreateSchema,
  response: v.union([
    BatchResponseSimplePublicObjectSchema,
    BatchResponseSimplePublicObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609ObjectTypeBatchReadHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.object({
    archived: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: BatchReadInputSimplePublicObjectIdSchema,
  response: v.union([
    BatchResponseSimplePublicObjectSchema,
    BatchResponseSimplePublicObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609ObjectTypeBatchUpdateHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputSimplePublicObjectBatchInputSchema,
  response: v.union([
    BatchResponseSimplePublicObjectSchema,
    BatchResponseSimplePublicObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609ObjectTypeBatchUpsertHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputSimplePublicObjectBatchInputUpsertSchema,
  response: v.union([
    BatchResponseSimplePublicUpsertObjectSchema,
    BatchResponseSimplePublicUpsertObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609ObjectTypeGdprDeleteHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: PublicGdprDeleteInputSchema,
})

export const postCrmObjects202609ObjectTypeMergeHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: PublicMergeInputSchema,
  response: SimplePublicObjectSchema,
})

export const postCrmObjects202609ObjectTypeSearchHandler = defineHandler({
  param: v.object({ objectType: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: PublicObjectSearchRequestSchema,
  response: CollectionResponseWithTotalSimplePublicObjectSchema,
})

export const getCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: v.object({
    objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.object({
    archived: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [null] }),
    ),
    associations: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    properties: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  response: SimplePublicObjectWithAssociationsSchema,
})

export const deleteCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: v.object({
    objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
})

export const patchCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: v.object({
    objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(v.object({ idProperty: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
  json: SimplePublicObjectInputSchema,
  response: SimplePublicObjectSchema,
})

export const getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeHandler = defineHandler({
  param: v.object({
    objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.object({
    after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '500',
      ),
      v.metadata({ examples: [null], default: 500 }),
    ),
  }),
  response: CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
})

export const putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    json: v.pipe(v.array(AssociationSpecSchema), v.metadata({ examples: [null] })),
    response: LabelsBetweenObjectPairSchema,
  })

export const deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: v.object({
      objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      toObjectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  })
