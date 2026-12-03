import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssociatedIdSchema = type({
  id: type('string').describe('The ID for the association type.'),
  type: type('string').describe('The type of association.'),
}).describe('Contains the id and type of an association')

export type AssociatedId = typeof AssociatedIdSchema.infer

export const AssociationSpecSchema = type({
  associationCategory: type(
    "'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'",
  ).describe('The category of the association, such as "HUBSPOT_DEFINED".'),
  associationTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID representing the specific type of association.',
  ),
}).describe('Defines the type, direction, and details of the relationship between two CRM objects.')

export type AssociationSpec = typeof AssociationSpecSchema.infer

export const AssociationSpecWithLabelSchema = type({
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    'The category of the association, such as HUBSPOT_DEFINED, USER_DEFINED, or INTEGRATOR_DEFINED.',
  ),
  'fromObjectTypeId?': type('string').describe(
    'A string representing the object type ID from which the association originates.',
  ),
  'label?': type('string').describe('A label describing the association between two objects.'),
  'toObjectTypeId?': type('string').describe(
    'A string representing the object type ID to which the association is directed.',
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier for the type of association.',
  ),
}).describe('Defines the type, direction, and details of the relationship between two CRM objects.')

export type AssociationSpecWithLabel = typeof AssociationSpecWithLabelSchema.infer

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = type({
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
  ),
  maxToObjectIds: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the maximum number of object IDs that can be associated with this configuration.',
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer that uniquely identifies the type of association being created.',
  ),
})

export type PublicAssociationDefinitionConfigurationCreateRequest =
  typeof PublicAssociationDefinitionConfigurationCreateRequestSchema.infer

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = type({
  inputs: type(PublicAssociationDefinitionConfigurationCreateRequestSchema)
    .array()
    .describe(
      'An array of PublicAssociationDefinitionConfigurationCreateRequest objects, each defining a user-defined association configuration to be created. This property is required.',
    ),
})

export type BatchInputPublicAssociationDefinitionConfigurationCreateRequest =
  typeof BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema.infer

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = type({
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
  ),
  maxToObjectIds: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the maximum number of object IDs that can be associated.',
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer that uniquely identifies the type of the association.',
  ),
})

export type PublicAssociationDefinitionConfigurationUpdateRequest =
  typeof PublicAssociationDefinitionConfigurationUpdateRequestSchema.infer

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = type({
  inputs: type(PublicAssociationDefinitionConfigurationUpdateRequestSchema)
    .array()
    .describe(
      'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects, each representing a configuration update for an association definition. This property is required.',
    ),
})

export type BatchInputPublicAssociationDefinitionConfigurationUpdateRequest =
  typeof BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema.infer

export const PublicObjectIdSchema = type({
  id: type('string').describe('ID of the object'),
}).describe('Contains the Id of a Public Object')

export type PublicObjectId = typeof PublicObjectIdSchema.infer

export const PublicAssociationMultiArchiveSchema = type({
  from: PublicObjectIdSchema,
  to: type(PublicObjectIdSchema)
    .array()
    .describe(
      'An array of target objects to which the associations from the source object will be archived. Each target object is represented by a PublicObjectId.',
    ),
})

export type PublicAssociationMultiArchive = typeof PublicAssociationMultiArchiveSchema.infer

export const BatchInputPublicAssociationMultiArchiveSchema = type({
  inputs: type(PublicAssociationMultiArchiveSchema)
    .array()
    .describe(
      'An array of PublicAssociationMultiArchive objects, each specifying the associations to be archived. This is a required field.',
    ),
})

export type BatchInputPublicAssociationMultiArchive =
  typeof BatchInputPublicAssociationMultiArchiveSchema.infer

export const PublicAssociationMultiPostSchema = type({
  from: PublicObjectIdSchema,
  to: PublicObjectIdSchema,
  types: type(AssociationSpecSchema)
    .array()
    .describe(
      'An array of AssociationSpec objects that define the types of associations to be created between the source and target objects.',
    ),
})

export type PublicAssociationMultiPost = typeof PublicAssociationMultiPostSchema.infer

export const BatchInputPublicAssociationMultiPostSchema = type({
  inputs: type(PublicAssociationMultiPostSchema)
    .array()
    .describe(
      'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
    ),
})

export type BatchInputPublicAssociationMultiPost =
  typeof BatchInputPublicAssociationMultiPostSchema.infer

export const PublicAssociationSpecSchema = type({
  category: type('string').describe(
    "A string indicating the category of the association. Valid categories include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier for the association type.',
  ),
})

export type PublicAssociationSpec = typeof PublicAssociationSpecSchema.infer

export const BatchInputPublicAssociationSpecSchema = type({
  inputs: type(PublicAssociationSpecSchema)
    .array()
    .describe(
      'An array of PublicAssociationSpec objects, each specifying the details of an association to be processed in the batch operation.',
    ),
})

export type BatchInputPublicAssociationSpec = typeof BatchInputPublicAssociationSpecSchema.infer

export const PublicDefaultAssociationMultiPostSchema = type({
  from: PublicObjectIdSchema,
  to: PublicObjectIdSchema,
})

export type PublicDefaultAssociationMultiPost = typeof PublicDefaultAssociationMultiPostSchema.infer

export const BatchInputPublicDefaultAssociationMultiPostSchema = type({
  inputs: type(PublicDefaultAssociationMultiPostSchema)
    .array()
    .describe(
      'An array of PublicDefaultAssociationMultiPost objects, each specifying the details of the default association to be created between two objects. This property is required.',
    ),
})

export type BatchInputPublicDefaultAssociationMultiPost =
  typeof BatchInputPublicDefaultAssociationMultiPostSchema.infer

export const PublicFetchAssociationsBatchRequestSchema = type({
  'after?': type('string').describe(
    'A paging cursor token used to retrieve the next set of results in a paginated response.',
  ),
  id: type('string').describe(
    'The unique identifier for the object whose associations are being fetched.',
  ),
})

export type PublicFetchAssociationsBatchRequest =
  typeof PublicFetchAssociationsBatchRequestSchema.infer

export const BatchInputPublicFetchAssociationsBatchRequestSchema = type({
  inputs: type(PublicFetchAssociationsBatchRequestSchema)
    .array()
    .describe(
      'An array of PublicFetchAssociationsBatchRequest objects, each specifying the details for fetching associations for a particular object. This property is required.',
    ),
})

export type BatchInputPublicFetchAssociationsBatchRequest =
  typeof BatchInputPublicFetchAssociationsBatchRequestSchema.infer

export const SimplePublicObjectBatchInputSchema = type({
  id: type('string').describe('The unique ID of the object.'),
  'idProperty?': type('string').describe(
    'The name of a unique identifier property, which can be used for identifying objects instead of the object ID.',
  ),
  'objectWriteTraceId?': type('string').describe(
    'A string identifier used to trace the write operation for this object.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'Key-value pairs representing the properties of the object.',
  ),
}).describe(
  'Contains an array of CRM object records to be processed in a batch operation, each defined by their ID and properties.',
)

export type SimplePublicObjectBatchInput = typeof SimplePublicObjectBatchInputSchema.infer

export const BatchInputSimplePublicObjectBatchInputSchema = type({
  inputs: type(SimplePublicObjectBatchInputSchema)
    .array()
    .describe(
      'An array of SimplePublicObjectBatchInput objects, each containing the properties and associations necessary for creating or updating a CRM object. This array is required and must include at least one item.',
    ),
}).describe(
  'Represents a batch input component used to handle multiple simple public objects in a single API request. This component is typically used when performing batch operations to create, update, or delete multiple records simultaneously.',
)

export type BatchInputSimplePublicObjectBatchInput =
  typeof BatchInputSimplePublicObjectBatchInputSchema.infer

export const PublicAssociationsForObjectSchema = type({
  to: PublicObjectIdSchema,
  types: type(AssociationSpecSchema)
    .array()
    .describe(
      'An array of association specifications, detailing the types of associations that exist between the objects.',
    ),
}).describe(
  'Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved.',
)

export type PublicAssociationsForObject = typeof PublicAssociationsForObjectSchema.infer

export const SimplePublicObjectBatchInputForCreateSchema = type({
  associations: type(PublicAssociationsForObjectSchema)
    .array()
    .describe(
      "An array of associations to be created for the objects. Each association is represented by a 'PublicAssociationsForObject' object.",
    ),
  'objectWriteTraceId?': type('string').describe(
    'A unique identifier for tracing the creation request.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'Key-value pairs representing the properties of the object.',
  ),
}).describe(
  'An input object that contains a collection of objects to be created together in a batch.',
)

export type SimplePublicObjectBatchInputForCreate =
  typeof SimplePublicObjectBatchInputForCreateSchema.infer

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = type({
  inputs: type(SimplePublicObjectBatchInputForCreateSchema)
    .array()
    .describe(
      'An array of objects to be created, where each object is defined by the SimplePublicObjectBatchInputForCreate schema.',
    ),
}).describe(
  'Represents a batch input for creating multiple simple public objects in a single request. This component is used to streamline the process of adding new objects to a HubSpot account by allowing multiple entries to be created at once.',
)

export type BatchInputSimplePublicObjectBatchInputForCreate =
  typeof BatchInputSimplePublicObjectBatchInputForCreateSchema.infer

export const SimplePublicObjectBatchInputUpsertSchema = type({
  id: type('string').describe('A string representing the unique identifier of the CRM object.'),
  'idProperty?': type('string').describe(
    'A string specifying the name of a property whose values are unique for this object type. This property is used to identify objects uniquely during the upsert operation.',
  ),
  'objectWriteTraceId?': type('string').describe(
    'A string identifier used to trace the write operation for debugging or logging purposes.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    "An object containing key-value pairs representing the properties of the CRM object. Each key is a property name, and each value is the property's value.",
  ),
}).describe(
  'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
)

export type SimplePublicObjectBatchInputUpsert =
  typeof SimplePublicObjectBatchInputUpsertSchema.infer

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = type({
  inputs: type(SimplePublicObjectBatchInputUpsertSchema)
    .array()
    .describe(
      'An array of objects to be upserted, each represented by a SimplePublicObjectBatchInputUpsert object.',
    ),
}).describe(
  'Represents a batch input operation for upserting simple public objects in HubSpot. This component is used to process multiple upsert operations in a single request, improving efficiency and performance.',
)

export type BatchInputSimplePublicObjectBatchInputUpsert =
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema.infer

export const SimplePublicObjectIdSchema = type({
  id: type('string').describe('Object ID'),
}).describe('Contains the Id of a Public Object')

export type SimplePublicObjectId = typeof SimplePublicObjectIdSchema.infer

export const BatchInputSimplePublicObjectIdSchema = type({
  inputs: type(SimplePublicObjectIdSchema)
    .array()
    .describe(
      'An array of objects, each containing a simple public object ID. This array is used to specify the objects that are included in the batch operation.',
    ),
}).describe(
  'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
)

export type BatchInputSimplePublicObjectId = typeof BatchInputSimplePublicObjectIdSchema.infer

export const BatchReadInputSimplePublicObjectIdSchema = type({
  'idProperty?': type('string').describe(
    'A unique property used to identify objects instead of the default ID.',
  ),
  inputs: type(SimplePublicObjectIdSchema)
    .array()
    .describe(
      'An array of SimplePublicObjectId objects, each containing an ID of an object to be read in the batch.',
    ),
  properties: type('string[]').describe(
    'Key-value pairs for setting properties for the new object.',
  ),
  propertiesWithHistory: type('string[]').describe(
    'Key-value pairs for setting properties for the new object and their histories.',
  ),
}).describe(
  'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
)

export type BatchReadInputSimplePublicObjectId =
  typeof BatchReadInputSimplePublicObjectIdSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe('The main category of the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'Additional context-specific information related to the error.',
  ),
  errors: type(ErrorDetailSchema).array().describe('The detailed error objects.'),
  'id?': type('string').describe('A unique ID for the error instance.'),
  links: type({ '[string]': 'string' }).describe(
    'URLs linking to documentation or resources associated with the error.',
  ),
  message: type('string').describe(
    'A human-readable string describing the error and possible remediation steps.',
  ),
  status: type('string').describe('The HTTP status code associated with the error.'),
  'subCategory?': type({}).describe('A more specific error category within each main category.'),
}).describe(
  'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
)

export type StandardError = typeof StandardErrorSchema.infer

export const BatchResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors encountered during the batch operation. Each item is a StandardError object detailing the error.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing additional links related to the batch operation, where each key is a link name and the value is a URL.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(type({}))
    .array()
    .describe(
      'An array containing the results of the batch operation. Each item is an object representing the outcome of an individual operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponse = typeof BatchResponseSchema.infer

export const LabelsBetweenObjectPairSchema = type({
  fromObjectId: type('string').describe('The ID of the source object in the association.'),
  fromObjectTypeId: type('string').describe('The type ID of the source object in the association.'),
  labels: type('string[]').describe(
    'An array of labels associated with the relationship between the objects.',
  ),
  toObjectId: type('string').describe('The ID of the target object in the association.'),
  toObjectTypeId: type('string').describe('The type ID of the target object in the association.'),
}).describe('The relationship descriptors applicable between two object types.')

export type LabelsBetweenObjectPair = typeof LabelsBetweenObjectPairSchema.infer

export const BatchResponseLabelsBetweenObjectPairSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch processing was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing relevant links related to the batch request.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch request was initially made, in ISO 8601 format.'),
  results: type(LabelsBetweenObjectPairSchema)
    .array()
    .describe(
      'An array of results for the batch operation, each representing a set of labels between an object pair.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch processing began, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
  ),
})

export type BatchResponseLabelsBetweenObjectPair =
  typeof BatchResponseLabelsBetweenObjectPairSchema.infer

export const BatchResponseLabelsBetweenObjectPairWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors encountered during the batch operation, each detailing the nature of the error.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(LabelsBetweenObjectPairSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each representing a label between an object pair.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponseLabelsBetweenObjectPairWithErrors =
  typeof BatchResponseLabelsBetweenObjectPairWithErrorsSchema.infer

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = type({
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier for the type of association being updated.',
  ),
  'userEnforcedMaxToObjectIds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "An integer representing the maximum number of 'to' object IDs that can be associated, as enforced by the user.",
  ),
})

export type PublicAssociationDefinitionConfigurationUpdateResult =
  typeof PublicAssociationDefinitionConfigurationUpdateResultSchema.infer

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing additional links related to the batch operation. Each property is a string representing a URI.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicAssociationDefinitionConfigurationUpdateResultSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResult =
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema.infer

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  type({
    completedAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
    'errors?': type(StandardErrorSchema)
      .array()
      .describe(
        'An array of errors encountered during the batch operation, each item detailing a specific error.',
      ),
    'links?': type({ '[string]': 'string' }).describe(
      'A map of link names to associated URIs, providing additional information related to the batch operation.',
    ),
    'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The total number of errors encountered during the batch operation.',
    ),
    'requestedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
    results: type(PublicAssociationDefinitionConfigurationUpdateResultSchema)
      .array()
      .describe(
        'An array of results from the batch update operation, each item representing an update result for a public association definition configuration.',
      ),
    startedAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
    status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    ),
  })

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrors =
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema.infer

export const PublicAssociationDefinitionUserConfigurationSchema = type({
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
  ),
  'label?': type('string').describe(
    'A string representing the label for the association, which provides a human-readable name for the association type.',
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier for the association type, represented as an integer.',
  ),
  'userEnforcedMaxToObjectIds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "An integer specifying the maximum number of 'to' object IDs that can be associated with a single 'from' object ID, as enforced by the user.",
  ),
})

export type PublicAssociationDefinitionUserConfiguration =
  typeof PublicAssociationDefinitionUserConfigurationSchema.infer

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional information related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicAssociationDefinitionUserConfigurationSchema)
    .array()
    .describe(
      'An array containing the results of the batch operation, each item representing a public association definition user configuration.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePublicAssociationDefinitionUserConfiguration =
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationSchema.infer

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors encountered during the batch operation, each represented by a StandardError object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs of link names to their associated URIs, providing additional resources or documentation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicAssociationDefinitionUserConfigurationSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each representing a user configuration of a public association definition.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePublicAssociationDefinitionUserConfigurationWithErrors =
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema.infer

export const NextPageSchema = type({
  after: type('string').describe('A paging cursor token for retrieving subsequent pages.'),
  'link?': type('string').describe('A URL that can be used to retrieve the next page results.'),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe('A paging cursor token for retrieving previous pages.'),
  'link?': type('string').describe(
    "A URL that can be used to retrieve the previous pages' results.",
  ),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPage = typeof PreviousPageSchema.infer

export const Paging1Schema = type({
  'next?': NextPageSchema,
  'prev?': PreviousPageSchema,
}).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging1 = typeof Paging1Schema.infer

export const MultiAssociatedObjectWithLabelSchema = type({
  associationTypes: type(AssociationSpecWithLabelSchema)
    .array()
    .describe(
      'An array of association types with labels, defining the nature of the associations between objects. Each item in the array is an AssociationSpecWithLabel object.',
    ),
  toObjectId: type('string').describe(
    'The unique identifier for the target object in the association.',
  ),
}).describe(
  'Represents an object that is associated with multiple other objects, with optional context.',
)

export type MultiAssociatedObjectWithLabel = typeof MultiAssociatedObjectWithLabelSchema.infer

export const PublicAssociationMultiWithLabelSchema = type({
  from: PublicObjectIdSchema,
  'paging?': Paging1Schema,
  to: type(MultiAssociatedObjectWithLabelSchema)
    .array()
    .describe(
      "An array of objects representing the target objects in the association. Each object includes the target object's ID and the types of associations, which are specified with labels.",
    ),
})

export type PublicAssociationMultiWithLabel = typeof PublicAssociationMultiWithLabelSchema.infer

export const BatchResponsePublicAssociationMultiWithLabelSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch processing was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing relevant links related to the batch request.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch request was initially made, in ISO 8601 format.'),
  results: type(PublicAssociationMultiWithLabelSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each representing an association with labels between objects.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch processing began, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
  ),
})

export type BatchResponsePublicAssociationMultiWithLabel =
  typeof BatchResponsePublicAssociationMultiWithLabelSchema.infer

export const BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors that occurred during the batch operation, with each error represented by a standard error object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing additional links related to the batch operation, with each link represented as a string.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors that occurred during the batch operation, represented as an integer.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicAssociationMultiWithLabelSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each item representing a public association with labels.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePublicAssociationMultiWithLabelWithErrors =
  typeof BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema.infer

export const PublicDefaultAssociation1Schema = type({
  associationSpec: AssociationSpecSchema,
  from: PublicObjectIdSchema,
  to: PublicObjectIdSchema,
}).describe(
  'The PublicDefaultAssociation component represents the default association configuration between two objects in HubSpot. It is used to define how objects are related to each other within the platform.',
)

export type PublicDefaultAssociation1 = typeof PublicDefaultAssociation1Schema.infer

export const BatchResponsePublicDefaultAssociationSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe('An array of errors that occurred during the batch operation, if any.'),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing relevant links related to the batch request.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch processing.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process was initiated, in ISO 8601 format.'),
  results: type(PublicDefaultAssociation1Schema)
    .array()
    .describe(
      'An array of results from the batch operation, each representing a default association created between objects.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process began execution, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
  ),
}).describe('The response returned after performing a batch operation on associations.')

export type BatchResponsePublicDefaultAssociation =
  typeof BatchResponsePublicDefaultAssociationSchema.infer

export const ValueWithTimestampSchema = type({
  'sourceId?': type('string').describe('The unique ID of the property.'),
  'sourceLabel?': type('string').describe('A human-readable label.'),
  sourceType: type('string').describe('The property type.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the property was updated, in ISO 8601 format.'),
  'updatedByUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user who last updated the property.',
  ),
  value: type('string').describe('The property value.'),
}).describe('Property model that includes timestamp.')

export type ValueWithTimestamp = typeof ValueWithTimestampSchema.infer

export const PublicObjectWarningSchema = type({
  category: type('string').describe('A string indicating the category of the warning.'),
  context: type({ '[string]': 'string' }).describe(
    'An object providing additional context about the warning, with string properties.',
  ),
  message: type('string').describe('A string containing the warning message.'),
}).describe(
  'Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning.',
)

export type PublicObjectWarning = typeof PublicObjectWarningSchema.infer

export const SimplePublicObjectSchema = type({
  archived: type('boolean').describe('Whether the object is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was archived, in ISO 8601 format.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was created, in ISO 8601 format.'),
  id: type('string').describe('The unique ID of the object.'),
  'objectWriteTraceId?': type('string').describe(
    'A unique identifier for tracing the creation request.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'Key-value pairs representing the properties of the object.',
  ),
  'propertiesWithHistory?': type({ '[string]': type(ValueWithTimestampSchema).array() }).describe(
    'Key-value pairs representing the properties of the object along with their history.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was last updated, in ISO 8601 format.'),
  'url?': type('string').describe('A string representing the URL of this object.'),
  'warnings?': type(PublicObjectWarningSchema)
    .array()
    .describe(
      'An array of warnings related to this object, each represented as an object containing a category, message, and context.',
    ),
}).describe('A simple public object.')

export type SimplePublicObject = typeof SimplePublicObjectSchema.infer

export const BatchResponseSimplePublicObjectSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch processing was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing relevant links related to the batch request.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch request was initially made, in ISO 8601 format.'),
  results: type(SimplePublicObjectSchema)
    .array()
    .describe(
      'An array of SimplePublicObject instances that represent the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch processing began, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
  ),
}).describe('A public object batch response object')

export type BatchResponseSimplePublicObject = typeof BatchResponseSimplePublicObjectSchema.infer

export const BatchResponseSimplePublicObjectWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of StandardError objects detailing any errors that occurred during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing relevant links related to the batch request.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch process.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process was initiated, in ISO 8601 format.'),
  results: type(SimplePublicObjectSchema)
    .array()
    .describe(
      'An array of SimplePublicObject items representing the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the batch process began execution, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The status of the batch processing request - "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
  ),
}).describe(
  'Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation.',
)

export type BatchResponseSimplePublicObjectWithErrors =
  typeof BatchResponseSimplePublicObjectWithErrorsSchema.infer

export const SimplePublicUpsertObjectSchema = type({
  archived: type('boolean').describe('A boolean indicating whether this object is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was archived, in ISO 8601 format.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for this object.'),
  new: type('boolean').describe('A boolean indicating whether this object is newly created.'),
  'objectWriteTraceId?': type('string').describe(
    'A unique identifier for tracing the creation or update request.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'A map of property names to their current values for this object.',
  ),
  'propertiesWithHistory?': type({ '[string]': type(ValueWithTimestampSchema).array() }).describe(
    'A map of property names to arrays of historical values, each with a timestamp.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was last updated, in ISO 8601 format.'),
  'url?': type('string').describe('The URL associated with this object.'),
  'warnings?': type(PublicObjectWarningSchema)
    .array()
    .describe(
      'An array of warnings related to this object, each containing a category, message, and context.',
    ),
}).describe('Represents a CRM object that has either been created or updated (upserted)')

export type SimplePublicUpsertObject = typeof SimplePublicUpsertObjectSchema.infer

export const BatchResponseSimplePublicUpsertObjectSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs for additional information related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(SimplePublicUpsertObjectSchema)
    .array()
    .describe(
      'An array of objects representing the results of the batch upsert operation. Each object in the array is a SimplePublicUpsertObject.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
}).describe(
  'Represents the result of a batch upsert operation, including the operation’s status, timestamps, and a list of successfully created or updated objects.',
)

export type BatchResponseSimplePublicUpsertObject =
  typeof BatchResponseSimplePublicUpsertObjectSchema.infer

export const BatchResponseSimplePublicUpsertObjectWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors encountered during the batch operation, each represented as a StandardError.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(SimplePublicUpsertObjectSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each represented as a SimplePublicUpsertObject.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
}).describe(
  'Represents the response from a batch upsert operation, including the status, timestamps, successfully processed objects, and any errors that occurred during processing.',
)

export type BatchResponseSimplePublicUpsertObjectWithErrors =
  typeof BatchResponseSimplePublicUpsertObjectWithErrorsSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging = typeof PagingSchema.infer

export const CollectionResponseAssociatedIdSchema = type({
  'paging?': PagingSchema,
  results: type(AssociatedIdSchema)
    .array()
    .describe(
      'An array of associated IDs, each represented by an object containing the ID and type of the association.',
    ),
}).describe(
  'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
)

export type CollectionResponseAssociatedId = typeof CollectionResponseAssociatedIdSchema.infer

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = type({
  results: type(AssociationSpecWithLabelSchema)
    .array()
    .describe(
      'An array of association specifications with labels. Each item in the array is an object that defines the association type, category, and labels between two object types.',
    ),
})

export type CollectionResponseAssociationSpecWithLabelNoPaging =
  typeof CollectionResponseAssociationSpecWithLabelNoPagingSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(MultiAssociatedObjectWithLabelSchema)
    .array()
    .describe(
      'An array of objects, each representing an association with multiple labels. Each object contains details about the association, including the associated object ID and the types of associations.',
    ),
}).describe(
  'Represents a paginated collection of objects that are associated with multiple labels, including the results and pagination details. This component is used when retrieving associated objects with specific labels in a forward-paging manner.',
)

export type CollectionResponseMultiAssociatedObjectWithLabelForwardPaging =
  typeof CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema.infer

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema = type({
  results: type(PublicAssociationDefinitionUserConfigurationSchema)
    .array()
    .describe(
      'An array of PublicAssociationDefinitionUserConfiguration objects. Each object contains details about a specific user configuration for an association definition.',
    ),
})

export type CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging =
  typeof CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema.infer

export const SimplePublicObjectWithAssociationsSchema = type({
  archived: type('boolean').describe('Whether the object is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was archived, in ISO 8601 format.'),
  'associations?': type({ '[string]': CollectionResponseAssociatedIdSchema }).describe(
    'A list defining relationships with other objects.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was created, in ISO 8601 format.'),
  id: type('string').describe('The unique ID of the object.'),
  'objectWriteTraceId?': type('string').describe(
    'A unique identifier for tracing the creation request.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'Key value pairs representing the properties of the object.',
  ),
  'propertiesWithHistory?': type({ '[string]': type(ValueWithTimestampSchema).array() }).describe(
    'Key-value pairs representing the properties of the object along with their history.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the object was last updated, in ISO 8601 format.'),
  'url?': type('string').describe('The URL for accessing this object.'),
  'warnings?': type(PublicObjectWarningSchema)
    .array()
    .describe(
      'An array of warnings related to this object, each containing a category, message, and context.',
    ),
}).describe(
  'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
)

export type SimplePublicObjectWithAssociations =
  typeof SimplePublicObjectWithAssociationsSchema.infer

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(SimplePublicObjectWithAssociationsSchema)
    .array()
    .describe(
      'An array of SimplePublicObjectWithAssociations, representing the objects retrieved in the current page.',
    ),
}).describe(
  'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
)

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging =
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema.infer

export const CollectionResponseWithTotalSimplePublicObjectSchema = type({
  'paging?': PagingSchema,
  results: type(SimplePublicObjectSchema)
    .array()
    .describe(
      'An array of SimplePublicObject items, each representing a public object in the CRM.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of objects in the collection.',
  ),
}).describe(
  'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
)

export type CollectionResponseWithTotalSimplePublicObject =
  typeof CollectionResponseWithTotalSimplePublicObjectSchema.infer

export const DateTimeSchema = type({
  dateOnly: type('boolean').describe(
    'Indicates whether the DateTime value represents only a date without a time component.',
  ),
  timeZoneShift: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The integer value representing the shift in minutes from UTC for the DateTime value.',
  ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The integer value representing a specific point in time.'),
})

export type DateTime = typeof DateTimeSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const FilterSchema = type({
  'highValue?': type('string').describe(
    "The upper bound value used when the operator is a range type, such as 'BETWEEN'. It is a string.",
  ),
  operator: type(
    "'BETWEEN' | 'CONTAINS_TOKEN' | 'EQ' | 'GT' | 'GTE' | 'HAS_PROPERTY' | 'IN' | 'LT' | 'LTE' | 'NEQ' | 'NOT_CONTAINS_TOKEN' | 'NOT_HAS_PROPERTY' | 'NOT_IN'",
  ).describe(
    "The operator used to compare the property value. Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'. It is a string.",
  ),
  propertyName: type('string').describe(
    'The name of the property on which the filter is applied. It is a string.',
  ),
  'value?': type('string').describe(
    'The specific value that the property should match. It is a string.',
  ),
  'values?': type('string[]').describe(
    "An array of values used for operators that require multiple values, such as 'IN' or 'NOT_IN'. Each value in the array is a string.",
  ),
}).describe(
  'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
)

export type Filter = typeof FilterSchema.infer

export const FilterGroupSchema = type({
  filters: type(FilterSchema)
    .array()
    .describe(
      'An array of Filter objects that specify the conditions to be applied in the search query. Each filter defines a property, an operator, and a value to filter by.',
    ),
}).describe(
  'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
)

export type FilterGroup = typeof FilterGroupSchema.infer

export const PublicAssociationDefinitionCreateRequestSchema = type({
  'inverseLabel?': type('string').describe(
    'A string representing the inverse label for the association. This property is optional.',
  ),
  label: type('string').describe(
    'A string representing the label for the association. This is a required property.',
  ),
  name: type('string').describe(
    'A string representing the name of the association definition. This is a required property.',
  ),
})

export type PublicAssociationDefinitionCreateRequest =
  typeof PublicAssociationDefinitionCreateRequestSchema.infer

export const PublicAssociationDefinitionUpdateRequestSchema = type({
  associationTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier for the association type.',
  ),
  'inverseLabel?': type('string').describe(
    'A string representing the inverse label for the association.',
  ),
  label: type('string').describe('A string representing the label for the association.'),
})

export type PublicAssociationDefinitionUpdateRequest =
  typeof PublicAssociationDefinitionUpdateRequestSchema.infer

export const PublicGdprDeleteInputSchema = type({
  'idProperty?': type('string').describe('ID property'),
  objectId: type('string').describe('ID of the object'),
}).describe(
  'An input that contains the information required to process a public GDPR data deletion request.',
)

export type PublicGdprDeleteInput = typeof PublicGdprDeleteInputSchema.infer

export const PublicMergeInputSchema = type({
  objectIdToMerge: type('string').describe(
    'The unique identifier of the CRM object that will be merged into the primary object.',
  ),
  primaryObjectId: type('string').describe(
    'The unique identifier of the CRM object that will remain after the merge.',
  ),
}).describe('Input data for merging two records.')

export type PublicMergeInput = typeof PublicMergeInputSchema.infer

export const PublicObjectSearchRequestSchema = type({
  after: type('string').describe(
    'A string representing the paging cursor token of the last successfully read resource. This is used for pagination to retrieve the next set of results.',
  ),
  filterGroups: type(FilterGroupSchema)
    .array()
    .describe(
      'An array of filter groups used to specify the criteria for the search. Each filter group contains a set of filters that are combined using logical AND operations.',
    ),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the maximum number of results to return per page.',
  ),
  properties: type('string[]').describe(
    'An array of strings specifying the properties to be returned in the search results. If any specified properties are not present on the requested objects, they will be ignored.',
  ),
  'query?': type('string').describe(
    'A string representing a search query to be applied across all searchable properties.',
  ),
  sorts: type('string[]').describe(
    "An array of strings specifying the sorting order of the search results. Each string represents a property name and the direction of sorting (e.g., 'propertyName ASC' or 'propertyName DESC').",
  ),
}).describe('Describes a search request')

export type PublicObjectSearchRequest = typeof PublicObjectSearchRequestSchema.infer

export const ReportCreationResponseSchema = type({
  enqueueTime: DateTimeSchema,
  userEmail: type('string').describe('Email of the user'),
  userId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the user',
  ),
})

export type ReportCreationResponse = typeof ReportCreationResponseSchema.infer

export const SimplePublicObjectInputSchema = type({
  properties: type({ '[string]': 'string' }).describe(
    'Key value pairs representing the properties of the object.',
  ),
}).describe(
  'Represents the input required to update a CRM object, containing an object with property names and their corresponding values.',
)

export type SimplePublicObjectInput = typeof SimplePublicObjectInputSchema.infer

export const SimplePublicObjectInputForCreateSchema = type({
  associations: type(PublicAssociationsForObjectSchema)
    .array()
    .describe(
      "An array of objects that define associations between the new object and existing objects. Each association is represented by a 'PublicAssociationsForObject' object.",
    ),
  properties: type({ '[string]': 'string' }).describe(
    'Key-value pairs for setting properties for the new object.',
  ),
}).describe(
  'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
)

export type SimplePublicObjectInputForCreate = typeof SimplePublicObjectInputForCreateSchema.infer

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
  response: {
    '~standard':
      CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema['~standard'],
  },
})

export const getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeHandler =
  defineHandler({
    param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
    response: {
      '~standard':
        CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema['~standard'],
    },
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateHandler =
  defineHandler({
    param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
    json: {
      '~standard':
        BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema['~standard'],
    },
    response: {
      '~standard': type(BatchResponsePublicAssociationDefinitionUserConfigurationSchema).or(
        BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema,
      )['~standard'],
    },
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeHandler =
  defineHandler({
    param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
    json: { '~standard': BatchInputPublicAssociationSpecSchema['~standard'] },
    response: { '~standard': BatchResponseSchema['~standard'] },
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateHandler =
  defineHandler({
    param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
    json: {
      '~standard':
        BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema['~standard'],
    },
    response: {
      '~standard': type(BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema).or(
        BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema,
      )['~standard'],
    },
  })

export const postCrmAssociations202609UsageHighUsageReportUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ReportCreationResponseSchema['~standard'] },
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchArchiveHandler = defineHandler(
  {
    param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
    json: { '~standard': BatchInputPublicAssociationMultiArchiveSchema['~standard'] },
    response: { '~standard': BatchResponseSchema['~standard'] },
  },
)

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchAssociateDefaultHandler =
  defineHandler({
    param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
    json: { '~standard': BatchInputPublicDefaultAssociationMultiPostSchema['~standard'] },
    response: { '~standard': BatchResponsePublicDefaultAssociationSchema['~standard'] },
  })

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchCreateHandler = defineHandler({
  param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
  json: { '~standard': BatchInputPublicAssociationMultiPostSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseLabelsBetweenObjectPairSchema).or(
      BatchResponseLabelsBetweenObjectPairWithErrorsSchema,
    )['~standard'],
  },
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchLabelsArchiveHandler =
  defineHandler({
    param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
    json: { '~standard': BatchInputPublicAssociationMultiPostSchema['~standard'] },
    response: { '~standard': BatchResponseSchema['~standard'] },
  })

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchReadHandler = defineHandler({
  param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
  json: { '~standard': BatchInputPublicFetchAssociationsBatchRequestSchema['~standard'] },
  response: {
    '~standard': type(BatchResponsePublicAssociationMultiWithLabelSchema).or(
      BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema,
    )['~standard'],
  },
})

export const getCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
  response: { '~standard': CollectionResponseAssociationSpecWithLabelNoPagingSchema['~standard'] },
})

export const putCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
  json: { '~standard': PublicAssociationDefinitionUpdateRequestSchema['~standard'] },
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: { '~standard': type({ fromObjectType: 'string', toObjectType: 'string' })['~standard'] },
  json: { '~standard': PublicAssociationDefinitionCreateRequestSchema['~standard'] },
  response: { '~standard': CollectionResponseAssociationSpecWithLabelNoPagingSchema['~standard'] },
})

export const deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        associationTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        fromObjectType: 'string',
        toObjectType: 'string',
      })['~standard'],
    },
  })

export const putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        fromObjectId: 'string',
        fromObjectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
      })['~standard'],
    },
    response: { '~standard': BatchResponsePublicDefaultAssociationSchema['~standard'] },
  })

export const getCrmObjects202609ObjectTypeHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'associations?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'propertiesWithHistory?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard':
      CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema['~standard'],
  },
})

export const postCrmObjects202609ObjectTypeHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': SimplePublicObjectInputForCreateSchema['~standard'] },
  response: { '~standard': SimplePublicObjectSchema['~standard'] },
})

export const postCrmObjects202609ObjectTypeBatchArchiveHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': BatchInputSimplePublicObjectIdSchema['~standard'] },
})

export const postCrmObjects202609ObjectTypeBatchCreateHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': BatchInputSimplePublicObjectBatchInputForCreateSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseSimplePublicObjectSchema).or(
      BatchResponseSimplePublicObjectWithErrorsSchema,
    )['~standard'],
  },
})

export const postCrmObjects202609ObjectTypeBatchReadHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': BatchReadInputSimplePublicObjectIdSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseSimplePublicObjectSchema).or(
      BatchResponseSimplePublicObjectWithErrorsSchema,
    )['~standard'],
  },
})

export const postCrmObjects202609ObjectTypeBatchUpdateHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': BatchInputSimplePublicObjectBatchInputSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseSimplePublicObjectSchema).or(
      BatchResponseSimplePublicObjectWithErrorsSchema,
    )['~standard'],
  },
})

export const postCrmObjects202609ObjectTypeBatchUpsertHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': BatchInputSimplePublicObjectBatchInputUpsertSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseSimplePublicUpsertObjectSchema).or(
      BatchResponseSimplePublicUpsertObjectWithErrorsSchema,
    )['~standard'],
  },
})

export const postCrmObjects202609ObjectTypeGdprDeleteHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': PublicGdprDeleteInputSchema['~standard'] },
})

export const postCrmObjects202609ObjectTypeMergeHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': PublicMergeInputSchema['~standard'] },
  response: { '~standard': SimplePublicObjectSchema['~standard'] },
})

export const postCrmObjects202609ObjectTypeSearchHandler = defineHandler({
  param: { '~standard': type({ objectType: 'string' })['~standard'] },
  json: { '~standard': PublicObjectSearchRequestSchema['~standard'] },
  response: { '~standard': CollectionResponseWithTotalSimplePublicObjectSchema['~standard'] },
})

export const getCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: { '~standard': type({ objectId: 'string', objectType: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'associations?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'idProperty?': 'string',
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'propertiesWithHistory?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SimplePublicObjectWithAssociationsSchema['~standard'] },
})

export const deleteCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: { '~standard': type({ objectId: 'string', objectType: 'string' })['~standard'] },
})

export const patchCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: { '~standard': type({ objectId: 'string', objectType: 'string' })['~standard'] },
  query: { '~standard': type({ 'idProperty?': 'string' })['~standard'] },
  json: { '~standard': SimplePublicObjectInputSchema['~standard'] },
  response: { '~standard': SimplePublicObjectSchema['~standard'] },
})

export const getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeHandler = defineHandler({
  param: {
    '~standard': type({ objectId: 'string', objectType: 'string', toObjectType: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema['~standard'],
  },
})

export const putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        objectId: 'string',
        objectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
      })['~standard'],
    },
    json: { '~standard': type(AssociationSpecSchema).array()['~standard'] },
    response: { '~standard': LabelsBetweenObjectPairSchema['~standard'] },
  })

export const deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        objectId: 'string',
        objectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
      })['~standard'],
    },
  })
