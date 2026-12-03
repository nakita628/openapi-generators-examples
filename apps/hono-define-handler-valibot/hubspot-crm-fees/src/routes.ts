import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociatedIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('A string representing the unique identifier of the associated object.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('A string indicating the type of the associated object.'),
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
      v.description(
        "A string indicating the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    associationTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer representing the unique identifier for the type of association.'),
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
        "The category of the association, indicating its origin. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    fromObjectTypeId: v.optional(
      v.pipe(
        v.string(),
        v.description('The object type ID of the source object in the association.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.optional(
      v.pipe(
        v.string(),
        v.description('A string label that describes the association.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    toObjectTypeId: v.optional(
      v.pipe(
        v.string(),
        v.description('The object type ID of the target object in the association.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    typeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer representing the unique identifier for the type of association.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Defines the type, direction, and details of the relationship between two CRM objects.',
  ),
  v.metadata({ examples: [null] }),
)

export type AssociationSpecWithLabel = v.InferOutput<typeof AssociationSpecWithLabelSchema>

export const SimplePublicObjectBatchInputSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The id to be updated. This can be the object id, or the unique property value of the idProperty property',
      ),
      v.metadata({ examples: [null] }),
    ),
    idProperty: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of a property whose values are unique for this object'),
        v.metadata({ examples: ['my_unique_property_name'] }),
      ),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string used to trace the write operation for debugging or logging purposes.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'A map of property names to their values, representing the data of the CRM object. Each property is a string.',
      ),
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
        'An array of SimplePublicObjectBatchInput objects, each containing the properties and identifiers for a CRM object to be updated.',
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

export const PublicObjectIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('A string representing the unique identifier for the object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('Contains the Id of a Public Object'),
  v.metadata({ examples: [null] }),
)

export type PublicObjectId = v.InferOutput<typeof PublicObjectIdSchema>

export const PublicAssociationsForObjectSchema = v.pipe(
  v.object({
    to: PublicObjectIdSchema,
    types: v.pipe(
      v.array(AssociationSpecSchema),
      v.description(
        'An array of association specifications, each detailing the type of association between the objects. This includes information such as the association category and type ID.',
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
        "An array of objects representing associations between the CRM object being created and other objects. Each association is defined by a 'PublicAssociationsForObject' schema.",
      ),
      v.metadata({ examples: [null] }),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string used to trace the write operation for debugging or logging purposes.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing key-value pairs where keys are property names and values are the corresponding property values for the CRM object. Each property is a string.',
      ),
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
        'An array of objects to be created, each represented by a SimplePublicObjectBatchInputForCreate. Each object includes properties and associations necessary for creation.',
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
      v.description('A string representing the unique identifier for the object.'),
      v.metadata({ examples: [null] }),
    ),
    idProperty: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of a property whose values are unique for this object'),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional string identifier used to trace the write operation for debugging or logging purposes.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'A map of property names to their values for the object. Each property is a string.',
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
        "An array of SimplePublicObjectBatchInputUpsert objects, each representing a CRM object to be created or updated. Each object must include properties such as 'id' and 'properties'.",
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
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the object, represented as a string.'),
      v.metadata({ examples: ['430001'] }),
    ),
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
        'An array of SimplePublicObjectId objects, each containing an ID of a simple public object to be processed in the batch operation.',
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
        v.description(
          'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    inputs: v.pipe(
      v.array(SimplePublicObjectIdSchema),
      v.description(
        'An array of SimplePublicObjectId objects, each containing an ID that identifies the CRM objects to be read.',
      ),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the properties to be returned in the response. If any of the specified properties are not present on the requested objects, they will be ignored.',
      ),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested objects, they will be ignored.',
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
      v.description('A string indicating the category of the error.'),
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
      v.description(
        'An object containing additional context about the error, represented as a map of string keys to arrays of strings.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description(
        'An array of ErrorDetail objects, each providing further information about specific aspects of the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A string that uniquely identifies the error instance.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing a map of link names to associated URIs, providing documentation or recommended remediation steps related to the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A string containing a human-readable message that describes the error.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('A string representing the status of the error.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description(
          'An object providing additional categorization of the error, allowing for more specific error details.',
        ),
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

export const PublicDefaultAssociationSchema = v.pipe(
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

export type PublicDefaultAssociation = v.InferOutput<typeof PublicDefaultAssociationSchema>

export const BatchResponsePublicDefaultAssociationSchema = v.pipe(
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
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional information or resources related to the batch operation.',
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
      v.array(PublicDefaultAssociationSchema),
      v.description(
        'An array of PublicDefaultAssociation objects representing the results of the batch operation.',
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
        v.description(
          'The unique identifier of the source that provided the value. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    sourceLabel: v.optional(
      v.pipe(
        v.string(),
        v.description('A label describing the source of the value. It is a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    sourceType: v.pipe(
      v.string(),
      v.description('The type of source that provided the value. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the value was recorded, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    updatedByUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the user who last updated the value. It is an integer.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description('The value of the property at the given timestamp. It is a string.'),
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
        'An object providing additional context for the warning, with string properties.',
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
      v.description('The unique identifier for this object, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('A string used to trace the write operations on this object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'A map of property names to their current values, represented as key-value pairs where both keys and values are strings.',
      ),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.array(ValueWithTimestampSchema), v.metadata({ examples: [null] })),
        ),
        v.description(
          'A map of property names to their historical values, where each value is an array of objects containing the value and the timestamp when it was recorded.',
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
        v.description('A string representing the URL of this object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    warnings: v.optional(
      v.pipe(
        v.array(PublicObjectWarningSchema),
        v.description(
          'An array of warnings related to this object, where each warning includes a category, message, and context.',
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
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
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
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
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
        v.description(
          'A map of link names to associated URIs for additional information or actions related to the batch operation.',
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
      v.description('The unique identifier for this object, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    new: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether this object is newly created (true) or updated (false).',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('A string used to trace the write operation for this object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'A map of property names to their values for this object, with each value represented as a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.array(ValueWithTimestampSchema), v.metadata({ examples: [null] })),
        ),
        v.description(
          'A map of property names to their historical values, where each value is an array of objects containing the value and the timestamp when it was recorded.',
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
        v.description('A string representing the URL of this object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    warnings: v.optional(
      v.pipe(
        v.array(PublicObjectWarningSchema),
        v.description(
          'An array of warnings associated with this object, where each warning includes a category, message, and context.',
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
          'A map of link names to associated URIs, providing additional information about the batch operation.',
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
        'An array of results from the batch upsert operation, each represented as a SimplePublicUpsertObject.',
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
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional context or navigation related to the batch operation.',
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
      v.array(SimplePublicUpsertObjectSchema),
      v.description(
        'An array of SimplePublicUpsertObject items representing the results of the batch upsert operation.',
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

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description(
        'A string token that indicates the position after the last item on the current page. This token is used to fetch the next set of results.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string URL that provides a direct link to the next page of results.'),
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
      v.description(
        'A string token that indicates the position of the last item on the previous page.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string URL that provides a direct link to the previous page of results.'),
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

export const ForwardPagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema })),
  v.description(
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  ),
  v.metadata({ examples: [null] }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const MultiAssociatedObjectWithLabelSchema = v.pipe(
  v.object({
    associationTypes: v.pipe(
      v.array(AssociationSpecWithLabelSchema),
      v.description(
        'An array of association specifications with labels, detailing the types of associations and their corresponding labels. Each item in the array is an object of type AssociationSpecWithLabel.',
      ),
      v.metadata({ examples: [null] }),
    ),
    toObjectId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the object to which associations are being made. This is a string value.',
      ),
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

export const CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(MultiAssociatedObjectWithLabelSchema),
      v.description(
        'An array of objects, each representing an association with multiple labels. Each object includes details about the associated object and the types of associations.',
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

export const SimplePublicObjectWithAssociationsSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether this object has been archived.'),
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
    associations: v.optional(
      v.pipe(
        v.record(v.string(), CollectionResponseAssociatedIdSchema),
        v.description(
          'A map of associated object types to their associated IDs, representing the relationships this object has with other objects.',
        ),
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
    objectWriteTraceId: v.optional(
      v.pipe(
        v.string(),
        v.description('An identifier used for tracing the write operations on this object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('A map of property names to their values for this object.'),
      v.metadata({ examples: [null] }),
    ),
    propertiesWithHistory: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.array(ValueWithTimestampSchema), v.metadata({ examples: [null] })),
        ),
        v.description(
          'A map of property names to their values along with a history of changes, including timestamps.',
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
        v.description('The URL link to access this object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    warnings: v.optional(
      v.pipe(
        v.array(PublicObjectWarningSchema),
        v.description(
          'A list of warnings related to this object, each containing a category, message, and context.',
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
        'An array of SimplePublicObjectWithAssociations, each representing a CRM object with its associated data.',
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
        'An array of SimplePublicObject items, each representing an individual CRM object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of available results'),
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
          'An optional string used for range-based filters to specify the upper bound of the range.',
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
        "The operator used to compare the property value with the specified value(s). Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    propertyName: v.pipe(
      v.string(),
      v.description(
        'The name of the property to filter by. It is a string that specifies which property of the object is being evaluated.',
      ),
      v.metadata({ examples: [null] }),
    ),
    value: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The value to compare against the specified property. It is a string used in conjunction with the operator to determine if the object meets the filter criteria.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    values: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          "An array of strings used for filters that involve multiple values, such as 'IN' or 'NOT_IN' operators.",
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
        'An array of filter objects that specify the conditions to apply in the search. Each filter defines a property, an operator, and a value to match against.',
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

export const LabelsBetweenObjectPairSchema = v.pipe(
  v.object({
    fromObjectId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the source object in the association. It is a string that identifies the specific object instance initiating the association.',
      ),
      v.metadata({ examples: [null] }),
    ),
    fromObjectTypeId: v.pipe(
      v.string(),
      v.description(
        'The type identifier of the source object in the association. It is a string that specifies what kind of object is initiating the association.',
      ),
      v.metadata({ examples: [null] }),
    ),
    labels: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the labels that describe the relationship between the two objects. These labels help categorize or specify the nature of the association.',
      ),
      v.metadata({ examples: [null] }),
    ),
    toObjectId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the target object in the association. It is a string that identifies the specific object instance that is the target of the association.',
      ),
      v.metadata({ examples: [null] }),
    ),
    toObjectTypeId: v.pipe(
      v.string(),
      v.description(
        'The type identifier of the target object in the association. It is a string that specifies what kind of object is the target of the association.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('The relationship descriptors applicable between two object types.'),
  v.metadata({ examples: [null] }),
)

export type LabelsBetweenObjectPair = v.InferOutput<typeof LabelsBetweenObjectPairSchema>

export const PublicGdprDeleteInputSchema = v.pipe(
  v.object({
    idProperty: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of a property whose values are unique for this object'),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectId: v.pipe(
      v.string(),
      v.description(
        'A string representing the unique identifier of the object to be deleted. This field is required.',
      ),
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
        'The unique identifier of the object that will be merged into the primary object. This is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    primaryObjectId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the object that will remain as the primary object after the merge. This is a string.',
      ),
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
        'A string representing the paging cursor token, used to retrieve the next set of results in a paginated response.',
      ),
      v.metadata({ examples: [null] }),
    ),
    filterGroups: v.pipe(
      v.array(FilterGroupSchema),
      v.description(
        'An array of filter groups used to narrow down the search results. Each filter group contains multiple filters that are combined using logical AND operations.',
      ),
      v.metadata({ examples: [null] }),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer specifying the maximum number of results to return.'),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings indicating which properties of the objects should be included in the search results.',
      ),
      v.metadata({ examples: [null] }),
    ),
    query: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string used to perform a full-text search across the specified properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    sorts: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "An array of strings specifying the sorting order of the search results. Each string represents a property to sort by, optionally prefixed with a '-' to indicate descending order.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description('Describes a search request'),
  v.metadata({ examples: [null] }),
)

export type PublicObjectSearchRequest = v.InferOutput<typeof PublicObjectSearchRequestSchema>

export const SimplePublicObjectInputSchema = v.pipe(
  v.object({
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing key-value pairs where each key is a property name and the value is the property value. All properties are represented as strings.',
      ),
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
        'An array of objects that define the associations between the new CRM object and other existing objects. Each association specifies the related object and the type of relationship.',
      ),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "An object containing key-value pairs representing the properties of the CRM object to be created. Each key is a property name, and the value is the property's value.",
      ),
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
    oauth: { portal: ['public', 'private'], user: ['public', 'private'], developer: false },
    'revenue.contracts.read': { portal: ['public', 'private'], developer: false },
    'tickets.highly_sensitive.v2': { portal: ['private'], developer: false },
    'tickets.sensitive.v2': { portal: ['private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmObjects202609FeesHandler = defineHandler({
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

export const postCrmObjects202609FeesHandler = defineHandler({
  json: SimplePublicObjectInputForCreateSchema,
  response: SimplePublicObjectSchema,
})

export const postCrmObjects202609FeesBatchArchiveHandler = defineHandler({
  json: BatchInputSimplePublicObjectIdSchema,
})

export const postCrmObjects202609FeesBatchCreateHandler = defineHandler({
  json: BatchInputSimplePublicObjectBatchInputForCreateSchema,
  response: v.union([
    BatchResponseSimplePublicObjectSchema,
    BatchResponseSimplePublicObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609FeesBatchReadHandler = defineHandler({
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

export const postCrmObjects202609FeesBatchUpdateHandler = defineHandler({
  json: BatchInputSimplePublicObjectBatchInputSchema,
  response: v.union([
    BatchResponseSimplePublicObjectSchema,
    BatchResponseSimplePublicObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609FeesBatchUpsertHandler = defineHandler({
  json: BatchInputSimplePublicObjectBatchInputUpsertSchema,
  response: v.union([
    BatchResponseSimplePublicUpsertObjectSchema,
    BatchResponseSimplePublicUpsertObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609FeesGdprDeleteHandler = defineHandler({
  json: PublicGdprDeleteInputSchema,
})

export const postCrmObjects202609FeesMergeHandler = defineHandler({
  json: PublicMergeInputSchema,
  response: SimplePublicObjectSchema,
})

export const postCrmObjects202609FeesSearchHandler = defineHandler({
  json: PublicObjectSearchRequestSchema,
  response: CollectionResponseWithTotalSimplePublicObjectSchema,
})

export const getCrmObjects202609FeesFeeIdHandler = defineHandler({
  param: v.object({
    feeId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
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

export const deleteCrmObjects202609FeesFeeIdHandler = defineHandler({
  param: v.object({
    feeId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
  }),
})

export const patchCrmObjects202609FeesFeeIdHandler = defineHandler({
  param: v.object({
    feeId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
  }),
  query: v.partial(v.object({ idProperty: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
  json: SimplePublicObjectInputSchema,
  response: SimplePublicObjectSchema,
})

export const getCrmObjects202609FeesFeeIdAssociationsToObjectTypeHandler = defineHandler({
  param: v.object({
    feeId: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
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
