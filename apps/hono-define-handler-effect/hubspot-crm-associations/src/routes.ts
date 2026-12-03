import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AssociatedIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID for the association type.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'The type of association.',
    jsonSchemaExamples: ['deal_to_contact'],
  }),
}).annotate({
  description: 'Contains the id and type of an association',
  jsonSchemaExamples: [null],
})

export type AssociatedId = Schema.Schema.Type<typeof AssociatedIdSchema>

export const AssociationSpecSchema = Schema.Struct({
  associationCategory: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description: 'The category of the association, such as "HUBSPOT_DEFINED".',
    jsonSchemaExamples: [null],
  }),
  associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The ID representing the specific type of association.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Defines the type, direction, and details of the relationship between two CRM objects.',
  jsonSchemaExamples: [null],
})

export type AssociationSpec = Schema.Schema.Type<typeof AssociationSpecSchema>

export const AssociationSpecWithLabelSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      'The category of the association, such as HUBSPOT_DEFINED, USER_DEFINED, or INTEGRATOR_DEFINED.',
    jsonSchemaExamples: [null],
  }),
  fromObjectTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the object type ID from which the association originates.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A label describing the association between two objects.',
      jsonSchemaExamples: [null],
    }),
  ),
  toObjectTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the object type ID to which the association is directed.',
      jsonSchemaExamples: [null],
    }),
  ),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The unique identifier for the type of association.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Defines the type, direction, and details of the relationship between two CRM objects.',
  jsonSchemaExamples: [null],
})

export type AssociationSpecWithLabel = Schema.Schema.Type<typeof AssociationSpecWithLabelSchema>

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
    jsonSchemaExamples: [null],
  }),
  maxToObjectIds: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer specifying the maximum number of object IDs that can be associated with this configuration.',
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer that uniquely identifies the type of association being created.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionConfigurationCreateRequest = Schema.Schema.Type<
  typeof PublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = Schema.Struct({
  inputs: Schema.Array(PublicAssociationDefinitionConfigurationCreateRequestSchema).annotate({
    description:
      'An array of PublicAssociationDefinitionConfigurationCreateRequest objects, each defining a user-defined association configuration to be created. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicAssociationDefinitionConfigurationCreateRequest = Schema.Schema.Type<
  typeof BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
    jsonSchemaExamples: [null],
  }),
  maxToObjectIds: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer specifying the maximum number of object IDs that can be associated.',
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer that uniquely identifies the type of the association.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionConfigurationUpdateRequest = Schema.Schema.Type<
  typeof PublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = Schema.Struct({
  inputs: Schema.Array(PublicAssociationDefinitionConfigurationUpdateRequestSchema).annotate({
    description:
      'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects, each representing a configuration update for an association definition. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicAssociationDefinitionConfigurationUpdateRequest = Schema.Schema.Type<
  typeof BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const PublicObjectIdSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the object', jsonSchemaExamples: [null] }),
}).annotate({ description: 'Contains the Id of a Public Object', jsonSchemaExamples: [null] })

export type PublicObjectId = Schema.Schema.Type<typeof PublicObjectIdSchema>

export const PublicAssociationMultiArchiveSchema = Schema.Struct({
  from: PublicObjectIdSchema,
  to: Schema.Array(PublicObjectIdSchema).annotate({
    description:
      'An array of target objects to which the associations from the source object will be archived. Each target object is represented by a PublicObjectId.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationMultiArchive = Schema.Schema.Type<
  typeof PublicAssociationMultiArchiveSchema
>

export const BatchInputPublicAssociationMultiArchiveSchema = Schema.Struct({
  inputs: Schema.Array(PublicAssociationMultiArchiveSchema).annotate({
    description:
      'An array of PublicAssociationMultiArchive objects, each specifying the associations to be archived. This is a required field.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicAssociationMultiArchive = Schema.Schema.Type<
  typeof BatchInputPublicAssociationMultiArchiveSchema
>

export const PublicAssociationMultiPostSchema = Schema.Struct({
  from: PublicObjectIdSchema,
  to: PublicObjectIdSchema,
  types: Schema.Array(AssociationSpecSchema).annotate({
    description:
      'An array of AssociationSpec objects that define the types of associations to be created between the source and target objects.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationMultiPost = Schema.Schema.Type<typeof PublicAssociationMultiPostSchema>

export const BatchInputPublicAssociationMultiPostSchema = Schema.Struct({
  inputs: Schema.Array(PublicAssociationMultiPostSchema).annotate({
    description:
      'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicAssociationMultiPost = Schema.Schema.Type<
  typeof BatchInputPublicAssociationMultiPostSchema
>

export const PublicAssociationSpecSchema = Schema.Struct({
  category: Schema.String.annotate({
    description:
      "A string indicating the category of the association. Valid categories include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the unique identifier for the association type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationSpec = Schema.Schema.Type<typeof PublicAssociationSpecSchema>

export const BatchInputPublicAssociationSpecSchema = Schema.Struct({
  inputs: Schema.Array(PublicAssociationSpecSchema).annotate({
    description:
      'An array of PublicAssociationSpec objects, each specifying the details of an association to be processed in the batch operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicAssociationSpec = Schema.Schema.Type<
  typeof BatchInputPublicAssociationSpecSchema
>

export const PublicDefaultAssociationMultiPostSchema = Schema.Struct({
  from: PublicObjectIdSchema,
  to: PublicObjectIdSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type PublicDefaultAssociationMultiPost = Schema.Schema.Type<
  typeof PublicDefaultAssociationMultiPostSchema
>

export const BatchInputPublicDefaultAssociationMultiPostSchema = Schema.Struct({
  inputs: Schema.Array(PublicDefaultAssociationMultiPostSchema).annotate({
    description:
      'An array of PublicDefaultAssociationMultiPost objects, each specifying the details of the default association to be created between two objects. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicDefaultAssociationMultiPost = Schema.Schema.Type<
  typeof BatchInputPublicDefaultAssociationMultiPostSchema
>

export const PublicFetchAssociationsBatchRequestSchema = Schema.Struct({
  after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A paging cursor token used to retrieve the next set of results in a paginated response.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for the object whose associations are being fetched.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicFetchAssociationsBatchRequest = Schema.Schema.Type<
  typeof PublicFetchAssociationsBatchRequestSchema
>

export const BatchInputPublicFetchAssociationsBatchRequestSchema = Schema.Struct({
  inputs: Schema.Array(PublicFetchAssociationsBatchRequestSchema).annotate({
    description:
      'An array of PublicFetchAssociationsBatchRequest objects, each specifying the details for fetching associations for a particular object. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicFetchAssociationsBatchRequest = Schema.Schema.Type<
  typeof BatchInputPublicFetchAssociationsBatchRequestSchema
>

export const SimplePublicObjectBatchInputSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique ID of the object.',
    jsonSchemaExamples: [null],
  }),
  idProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of a unique identifier property, which can be used for identifying objects instead of the object ID.',
      jsonSchemaExamples: ['my_unique_property_name'],
    }),
  ),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string identifier used to trace the write operation for this object.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key-value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Contains an array of CRM object records to be processed in a batch operation, each defined by their ID and properties.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectBatchInput = Schema.Schema.Type<
  typeof SimplePublicObjectBatchInputSchema
>

export const BatchInputSimplePublicObjectBatchInputSchema = Schema.Struct({
  inputs: Schema.Array(SimplePublicObjectBatchInputSchema).annotate({
    description:
      'An array of SimplePublicObjectBatchInput objects, each containing the properties and associations necessary for creating or updating a CRM object. This array is required and must include at least one item.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a batch input component used to handle multiple simple public objects in a single API request. This component is typically used when performing batch operations to create, update, or delete multiple records simultaneously.',
  jsonSchemaExamples: [null],
})

export type BatchInputSimplePublicObjectBatchInput = Schema.Schema.Type<
  typeof BatchInputSimplePublicObjectBatchInputSchema
>

export const PublicAssociationsForObjectSchema = Schema.Struct({
  to: PublicObjectIdSchema,
  types: Schema.Array(AssociationSpecSchema).annotate({
    description:
      'An array of association specifications, detailing the types of associations that exist between the objects.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved.',
  jsonSchemaExamples: [null],
})

export type PublicAssociationsForObject = Schema.Schema.Type<
  typeof PublicAssociationsForObjectSchema
>

export const SimplePublicObjectBatchInputForCreateSchema = Schema.Struct({
  associations: Schema.Array(PublicAssociationsForObjectSchema).annotate({
    description:
      "An array of associations to be created for the objects. Each association is represented by a 'PublicAssociationsForObject' object.",
    jsonSchemaExamples: [null],
  }),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for tracing the creation request.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key-value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'An input object that contains a collection of objects to be created together in a batch.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectBatchInputForCreate = Schema.Schema.Type<
  typeof SimplePublicObjectBatchInputForCreateSchema
>

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = Schema.Struct({
  inputs: Schema.Array(SimplePublicObjectBatchInputForCreateSchema).annotate({
    description:
      'An array of objects to be created, where each object is defined by the SimplePublicObjectBatchInputForCreate schema.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a batch input for creating multiple simple public objects in a single request. This component is used to streamline the process of adding new objects to a HubSpot account by allowing multiple entries to be created at once.',
  jsonSchemaExamples: [null],
})

export type BatchInputSimplePublicObjectBatchInputForCreate = Schema.Schema.Type<
  typeof BatchInputSimplePublicObjectBatchInputForCreateSchema
>

export const SimplePublicObjectBatchInputUpsertSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'A string representing the unique identifier of the CRM object.',
    jsonSchemaExamples: [null],
  }),
  idProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string specifying the name of a property whose values are unique for this object type. This property is used to identify objects uniquely during the upsert operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string identifier used to trace the write operation for debugging or logging purposes.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "An object containing key-value pairs representing the properties of the CRM object. Each key is a property name, and each value is the property's value.",
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectBatchInputUpsert = Schema.Schema.Type<
  typeof SimplePublicObjectBatchInputUpsertSchema
>

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = Schema.Struct({
  inputs: Schema.Array(SimplePublicObjectBatchInputUpsertSchema).annotate({
    description:
      'An array of objects to be upserted, each represented by a SimplePublicObjectBatchInputUpsert object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a batch input operation for upserting simple public objects in HubSpot. This component is used to process multiple upsert operations in a single request, improving efficiency and performance.',
  jsonSchemaExamples: [null],
})

export type BatchInputSimplePublicObjectBatchInputUpsert = Schema.Schema.Type<
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema
>

export const SimplePublicObjectIdSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Object ID', jsonSchemaExamples: ['430001'] }),
}).annotate({ description: 'Contains the Id of a Public Object', jsonSchemaExamples: [null] })

export type SimplePublicObjectId = Schema.Schema.Type<typeof SimplePublicObjectIdSchema>

export const BatchInputSimplePublicObjectIdSchema = Schema.Struct({
  inputs: Schema.Array(SimplePublicObjectIdSchema).annotate({
    description:
      'An array of objects, each containing a simple public object ID. This array is used to specify the objects that are included in the batch operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
  jsonSchemaExamples: [null],
})

export type BatchInputSimplePublicObjectId = Schema.Schema.Type<
  typeof BatchInputSimplePublicObjectIdSchema
>

export const BatchReadInputSimplePublicObjectIdSchema = Schema.Struct({
  idProperty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique property used to identify objects instead of the default ID.',
      jsonSchemaExamples: [null],
    }),
  ),
  inputs: Schema.Array(SimplePublicObjectIdSchema).annotate({
    description:
      'An array of SimplePublicObjectId objects, each containing an ID of an object to be read in the batch.',
    jsonSchemaExamples: [null],
  }),
  properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'Key-value pairs for setting properties for the new object.',
    jsonSchemaExamples: [null],
  }),
  propertiesWithHistory: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key-value pairs for setting properties for the new object and their histories.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
  jsonSchemaExamples: [null],
})

export type BatchReadInputSimplePublicObjectId = Schema.Schema.Type<
  typeof BatchReadInputSimplePublicObjectIdSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The main category of the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description: 'Additional context-specific information related to the error.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'The detailed error objects.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique ID for the error instance.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'URLs linking to documentation or resources associated with the error.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A human-readable string describing the error and possible remediation steps.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'The HTTP status code associated with the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A more specific error category within each main category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  jsonSchemaExamples: [null],
})

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors encountered during the batch operation. Each item is a StandardError object detailing the error.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An object containing additional links related to the batch operation, where each key is a link name and the value is a URL.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array containing the results of the batch operation. Each item is an object representing the outcome of an individual operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponse = Schema.Schema.Type<typeof BatchResponseSchema>

export const LabelsBetweenObjectPairSchema = Schema.Struct({
  fromObjectId: Schema.String.annotate({
    description: 'The ID of the source object in the association.',
    jsonSchemaExamples: [null],
  }),
  fromObjectTypeId: Schema.String.annotate({
    description: 'The type ID of the source object in the association.',
    jsonSchemaExamples: [null],
  }),
  labels: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of labels associated with the relationship between the objects.',
    jsonSchemaExamples: [null],
  }),
  toObjectId: Schema.String.annotate({
    description: 'The ID of the target object in the association.',
    jsonSchemaExamples: [null],
  }),
  toObjectTypeId: Schema.String.annotate({
    description: 'The type ID of the target object in the association.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description: 'The relationship descriptors applicable between two object types.',
  jsonSchemaExamples: [null],
})

export type LabelsBetweenObjectPair = Schema.Schema.Type<typeof LabelsBetweenObjectPairSchema>

export const BatchResponseLabelsBetweenObjectPairSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An object containing relevant links related to the batch request.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(LabelsBetweenObjectPairSchema).annotate({
    description:
      'An array of results for the batch operation, each representing a set of labels between an object pair.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch processing began, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseLabelsBetweenObjectPair = Schema.Schema.Type<
  typeof BatchResponseLabelsBetweenObjectPairSchema
>

export const BatchResponseLabelsBetweenObjectPairWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors encountered during the batch operation, each detailing the nature of the error.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(LabelsBetweenObjectPairSchema).annotate({
    description:
      'An array of results from the batch operation, each representing a label between an object pair.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseLabelsBetweenObjectPairWithErrors = Schema.Schema.Type<
  typeof BatchResponseLabelsBetweenObjectPairWithErrorsSchema
>

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
    jsonSchemaExamples: [null],
  }),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The unique identifier for the type of association being updated.',
    jsonSchemaExamples: [null],
  }),
  userEnforcedMaxToObjectIds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "An integer representing the maximum number of 'to' object IDs that can be associated, as enforced by the user.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionConfigurationUpdateResult = Schema.Schema.Type<
  typeof PublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema =
  Schema.Struct({
    completedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
    links: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
        {
          description:
            'An object containing additional links related to the batch operation. Each property is a string representing a URI.',
          jsonSchemaExamples: [null],
        },
      ),
    ),
    requestedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        jsonSchemaExamples: [null],
      }),
    ),
    results: Schema.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema).annotate({
      description:
        'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
      jsonSchemaExamples: [null],
    }),
    startedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
    status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResult = Schema.Schema.Type<
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  Schema.Struct({
    completedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
    errors: Schema.optionalKey(
      Schema.Array(StandardErrorSchema).annotate({
        description:
          'An array of errors encountered during the batch operation, each item detailing a specific error.',
        jsonSchemaExamples: [null],
      }),
    ),
    links: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
        {
          description:
            'A map of link names to associated URIs, providing additional information related to the batch operation.',
          jsonSchemaExamples: [null],
        },
      ),
    ),
    numErrors: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of errors encountered during the batch operation.',
        jsonSchemaExamples: [null],
      }),
    ),
    requestedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        jsonSchemaExamples: [null],
      }),
    ),
    results: Schema.Array(PublicAssociationDefinitionConfigurationUpdateResultSchema).annotate({
      description:
        'An array of results from the batch update operation, each item representing an update result for a public association definition configuration.',
      jsonSchemaExamples: [null],
    }),
    startedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
    status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrors =
  Schema.Schema.Type<
    typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema
  >

export const PublicAssociationDefinitionUserConfigurationSchema = Schema.Struct({
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
    jsonSchemaExamples: [null],
  }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the label for the association, which provides a human-readable name for the association type.',
      jsonSchemaExamples: [null],
    }),
  ),
  typeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The unique identifier for the association type, represented as an integer.',
    jsonSchemaExamples: [null],
  }),
  userEnforcedMaxToObjectIds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "An integer specifying the maximum number of 'to' object IDs that can be associated with a single 'from' object ID, as enforced by the user.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionUserConfiguration = Schema.Schema.Type<
  typeof PublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs, providing additional information related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicAssociationDefinitionUserConfigurationSchema).annotate({
    description:
      'An array containing the results of the batch operation, each item representing a public association definition user configuration.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationDefinitionUserConfiguration = Schema.Schema.Type<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema =
  Schema.Struct({
    completedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
    errors: Schema.optionalKey(
      Schema.Array(StandardErrorSchema).annotate({
        description:
          'An array of errors encountered during the batch operation, each represented by a StandardError object.',
        jsonSchemaExamples: [null],
      }),
    ),
    links: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate(
        {
          description:
            'An object containing key-value pairs of link names to their associated URIs, providing additional resources or documentation.',
          jsonSchemaExamples: [null],
        },
      ),
    ),
    numErrors: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of errors encountered during the batch operation.',
        jsonSchemaExamples: [null],
      }),
    ),
    requestedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        jsonSchemaExamples: [null],
      }),
    ),
    results: Schema.Array(PublicAssociationDefinitionUserConfigurationSchema).annotate({
      description:
        'An array of results from the batch operation, each representing a user configuration of a public association definition.',
      jsonSchemaExamples: [null],
    }),
    startedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
    status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationDefinitionUserConfigurationWithErrors =
  Schema.Schema.Type<
    typeof BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema
  >

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description: 'A paging cursor token for retrieving subsequent pages.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL that can be used to retrieve the next page results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description: 'A paging cursor token for retrieving previous pages.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: "A URL that can be used to retrieve the previous pages' results.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type PreviousPage = Schema.Schema.Type<typeof PreviousPageSchema>

export const Paging1Schema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({
  description:
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  jsonSchemaExamples: [null],
})

export type Paging1 = Schema.Schema.Type<typeof Paging1Schema>

export const MultiAssociatedObjectWithLabelSchema = Schema.Struct({
  associationTypes: Schema.Array(AssociationSpecWithLabelSchema).annotate({
    description:
      'An array of association types with labels, defining the nature of the associations between objects. Each item in the array is an AssociationSpecWithLabel object.',
    jsonSchemaExamples: [null],
  }),
  toObjectId: Schema.String.annotate({
    description: 'The unique identifier for the target object in the association.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents an object that is associated with multiple other objects, with optional context.',
  jsonSchemaExamples: [null],
})

export type MultiAssociatedObjectWithLabel = Schema.Schema.Type<
  typeof MultiAssociatedObjectWithLabelSchema
>

export const PublicAssociationMultiWithLabelSchema = Schema.Struct({
  from: PublicObjectIdSchema,
  paging: Schema.optionalKey(Paging1Schema),
  to: Schema.Array(MultiAssociatedObjectWithLabelSchema).annotate({
    description:
      "An array of objects representing the target objects in the association. Each object includes the target object's ID and the types of associations, which are specified with labels.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationMultiWithLabel = Schema.Schema.Type<
  typeof PublicAssociationMultiWithLabelSchema
>

export const BatchResponsePublicAssociationMultiWithLabelSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An object containing relevant links related to the batch request.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicAssociationMultiWithLabelSchema).annotate({
    description:
      'An array of results from the batch operation, each representing an association with labels between objects.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch processing began, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationMultiWithLabel = Schema.Schema.Type<
  typeof BatchResponsePublicAssociationMultiWithLabelSchema
>

export const BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors that occurred during the batch operation, with each error represented by a standard error object.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An object containing additional links related to the batch operation, with each link represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of errors that occurred during the batch operation, represented as an integer.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicAssociationMultiWithLabelSchema).annotate({
    description:
      'An array of results from the batch operation, each item representing a public association with labels.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePublicAssociationMultiWithLabelWithErrors = Schema.Schema.Type<
  typeof BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema
>

export const PublicDefaultAssociation1Schema = Schema.Struct({
  associationSpec: AssociationSpecSchema,
  from: PublicObjectIdSchema,
  to: PublicObjectIdSchema,
}).annotate({
  description:
    'The PublicDefaultAssociation component represents the default association configuration between two objects in HubSpot. It is used to define how objects are related to each other within the platform.',
  jsonSchemaExamples: [null],
})

export type PublicDefaultAssociation1 = Schema.Schema.Type<typeof PublicDefaultAssociation1Schema>

export const BatchResponsePublicDefaultAssociationSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description: 'An array of errors that occurred during the batch operation, if any.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An object containing relevant links related to the batch request.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch processing.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PublicDefaultAssociation1Schema).annotate({
    description:
      'An array of results from the batch operation, each representing a default association created between objects.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description: 'The response returned after performing a batch operation on associations.',
  jsonSchemaExamples: [null],
})

export type BatchResponsePublicDefaultAssociation = Schema.Schema.Type<
  typeof BatchResponsePublicDefaultAssociationSchema
>

export const ValueWithTimestampSchema = Schema.Struct({
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  sourceLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-readable label.', jsonSchemaExamples: [null] }),
  ),
  sourceType: Schema.String.annotate({
    description: 'The property type.',
    jsonSchemaExamples: [null],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the property was updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  updatedByUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the user who last updated the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.String.annotate({ description: 'The property value.', jsonSchemaExamples: [null] }),
}).annotate({ description: 'Property model that includes timestamp.', jsonSchemaExamples: [null] })

export type ValueWithTimestamp = Schema.Schema.Type<typeof ValueWithTimestampSchema>

export const PublicObjectWarningSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'A string indicating the category of the warning.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object providing additional context about the warning, with string properties.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing the warning message.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning.',
  jsonSchemaExamples: [null],
})

export type PublicObjectWarning = Schema.Schema.Type<typeof PublicObjectWarningSchema>

export const SimplePublicObjectSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Whether the object is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the object was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the object was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique ID of the object.',
    jsonSchemaExamples: [null],
  }),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for tracing the creation request.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key-value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
  propertiesWithHistory: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(ValueWithTimestampSchema).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'Key-value pairs representing the properties of the object along with their history.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the object was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL of this object.',
      jsonSchemaExamples: [null],
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(PublicObjectWarningSchema).annotate({
      description:
        'An array of warnings related to this object, each represented as an object containing a category, message, and context.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'A simple public object.', jsonSchemaExamples: [null] })

export type SimplePublicObject = Schema.Schema.Type<typeof SimplePublicObjectSchema>

export const BatchResponseSimplePublicObjectSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An object containing relevant links related to the batch request.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(SimplePublicObjectSchema).annotate({
    description:
      'An array of SimplePublicObject instances that represent the results of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch processing began, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'A public object batch response object', jsonSchemaExamples: [null] })

export type BatchResponseSimplePublicObject = Schema.Schema.Type<
  typeof BatchResponseSimplePublicObjectSchema
>

export const BatchResponseSimplePublicObjectWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of StandardError objects detailing any errors that occurred during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An object containing relevant links related to the batch request.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch process.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(SimplePublicObjectSchema).annotate({
    description:
      'An array of SimplePublicObject items representing the results of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The status of the batch processing request - "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation.',
  jsonSchemaExamples: [null],
})

export type BatchResponseSimplePublicObjectWithErrors = Schema.Schema.Type<
  typeof BatchResponseSimplePublicObjectWithErrorsSchema
>

export const SimplePublicUpsertObjectSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this object is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this object was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this object was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this object.',
    jsonSchemaExamples: [null],
  }),
  new: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this object is newly created.',
    jsonSchemaExamples: [null],
  }),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for tracing the creation or update request.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'A map of property names to their current values for this object.',
    jsonSchemaExamples: [null],
  }),
  propertiesWithHistory: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(ValueWithTimestampSchema).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description: 'A map of property names to arrays of historical values, each with a timestamp.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this object was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL associated with this object.',
      jsonSchemaExamples: [null],
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(PublicObjectWarningSchema).annotate({
      description:
        'An array of warnings related to this object, each containing a category, message, and context.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description: 'Represents a CRM object that has either been created or updated (upserted)',
  jsonSchemaExamples: [null],
})

export type SimplePublicUpsertObject = Schema.Schema.Type<typeof SimplePublicUpsertObjectSchema>

export const BatchResponseSimplePublicUpsertObjectSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs for additional information related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(SimplePublicUpsertObjectSchema).annotate({
    description:
      'An array of objects representing the results of the batch upsert operation. Each object in the array is a SimplePublicUpsertObject.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents the result of a batch upsert operation, including the operation’s status, timestamps, and a list of successfully created or updated objects.',
  jsonSchemaExamples: [null],
})

export type BatchResponseSimplePublicUpsertObject = Schema.Schema.Type<
  typeof BatchResponseSimplePublicUpsertObjectSchema
>

export const BatchResponseSimplePublicUpsertObjectWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors encountered during the batch operation, each represented as a StandardError.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(SimplePublicUpsertObjectSchema).annotate({
    description:
      'An array of results from the batch operation, each represented as a SimplePublicUpsertObject.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents the response from a batch upsert operation, including the status, timestamps, successfully processed objects, and any errors that occurred during processing.',
  jsonSchemaExamples: [null],
})

export type BatchResponseSimplePublicUpsertObjectWithErrors = Schema.Schema.Type<
  typeof BatchResponseSimplePublicUpsertObjectWithErrorsSchema
>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({
  description:
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  jsonSchemaExamples: [null],
})

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const CollectionResponseAssociatedIdSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(AssociatedIdSchema).annotate({
    description:
      'An array of associated IDs, each represented by an object containing the ID and type of the association.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
  jsonSchemaExamples: [null],
})

export type CollectionResponseAssociatedId = Schema.Schema.Type<
  typeof CollectionResponseAssociatedIdSchema
>

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = Schema.Struct({
  results: Schema.Array(AssociationSpecWithLabelSchema).annotate({
    description:
      'An array of association specifications with labels. Each item in the array is an object that defines the association type, category, and labels between two object types.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseAssociationSpecWithLabelNoPaging = Schema.Schema.Type<
  typeof CollectionResponseAssociationSpecWithLabelNoPagingSchema
>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(MultiAssociatedObjectWithLabelSchema).annotate({
    description:
      'An array of objects, each representing an association with multiple labels. Each object contains details about the association, including the associated object ID and the types of associations.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a paginated collection of objects that are associated with multiple labels, including the results and pagination details. This component is used when retrieving associated objects with specific labels in a forward-paging manner.',
  jsonSchemaExamples: [null],
})

export type CollectionResponseMultiAssociatedObjectWithLabelForwardPaging = Schema.Schema.Type<
  typeof CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema
>

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema =
  Schema.Struct({
    results: Schema.Array(PublicAssociationDefinitionUserConfigurationSchema).annotate({
      description:
        'An array of PublicAssociationDefinitionUserConfiguration objects. Each object contains details about a specific user configuration for an association definition.',
      jsonSchemaExamples: [null],
    }),
  }).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging =
  Schema.Schema.Type<
    typeof CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema
  >

export const SimplePublicObjectWithAssociationsSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Whether the object is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the object was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  associations: Schema.optionalKey(
    Schema.Record(Schema.String, CollectionResponseAssociatedIdSchema).annotate({
      description: 'A list defining relationships with other objects.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the object was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique ID of the object.',
    jsonSchemaExamples: [null],
  }),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for tracing the creation request.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
  propertiesWithHistory: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(ValueWithTimestampSchema).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'Key-value pairs representing the properties of the object along with their history.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the object was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for accessing this object.',
      jsonSchemaExamples: [null],
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(PublicObjectWarningSchema).annotate({
      description:
        'An array of warnings related to this object, each containing a category, message, and context.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectWithAssociations = Schema.Schema.Type<
  typeof SimplePublicObjectWithAssociationsSchema
>

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema =
  Schema.Struct({
    paging: Schema.optionalKey(ForwardPagingSchema),
    results: Schema.Array(SimplePublicObjectWithAssociationsSchema).annotate({
      description:
        'An array of SimplePublicObjectWithAssociations, representing the objects retrieved in the current page.',
      jsonSchemaExamples: [null],
    }),
  }).annotate({
    description:
      'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
    jsonSchemaExamples: [null],
  })

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = Schema.Schema.Type<
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema
>

export const CollectionResponseWithTotalSimplePublicObjectSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(SimplePublicObjectSchema).annotate({
    description:
      'An array of SimplePublicObject items, each representing a public object in the CRM.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of objects in the collection.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
  jsonSchemaExamples: [null],
})

export type CollectionResponseWithTotalSimplePublicObject = Schema.Schema.Type<
  typeof CollectionResponseWithTotalSimplePublicObjectSchema
>

export const DateTimeSchema = Schema.Struct({
  dateOnly: Schema.Boolean.annotate({
    description:
      'Indicates whether the DateTime value represents only a date without a time component.',
    jsonSchemaExamples: [null],
  }),
  timeZoneShift: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The integer value representing the shift in minutes from UTC for the DateTime value.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The integer value representing a specific point in time.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FilterSchema = Schema.Struct({
  highValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The upper bound value used when the operator is a range type, such as 'BETWEEN'. It is a string.",
      jsonSchemaExamples: [null],
    }),
  ),
  operator: Schema.Literals([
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
  ]).annotate({
    description:
      "The operator used to compare the property value. Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'. It is a string.",
    jsonSchemaExamples: [null],
  }),
  propertyName: Schema.String.annotate({
    description: 'The name of the property on which the filter is applied. It is a string.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The specific value that the property should match. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        "An array of values used for operators that require multiple values, such as 'IN' or 'NOT_IN'. Each value in the array is a string.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  jsonSchemaExamples: [null],
})

export type Filter = Schema.Schema.Type<typeof FilterSchema>

export const FilterGroupSchema = Schema.Struct({
  filters: Schema.Array(FilterSchema).annotate({
    description:
      'An array of Filter objects that specify the conditions to be applied in the search query. Each filter defines a property, an operator, and a value to filter by.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
  jsonSchemaExamples: [null],
})

export type FilterGroup = Schema.Schema.Type<typeof FilterGroupSchema>

export const PublicAssociationDefinitionCreateRequestSchema = Schema.Struct({
  inverseLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the inverse label for the association. This property is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description:
      'A string representing the label for the association. This is a required property.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description:
      'A string representing the name of the association definition. This is a required property.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionCreateRequest = Schema.Schema.Type<
  typeof PublicAssociationDefinitionCreateRequestSchema
>

export const PublicAssociationDefinitionUpdateRequestSchema = Schema.Struct({
  associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the unique identifier for the association type.',
    jsonSchemaExamples: [null],
  }),
  inverseLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the inverse label for the association.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A string representing the label for the association.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAssociationDefinitionUpdateRequest = Schema.Schema.Type<
  typeof PublicAssociationDefinitionUpdateRequestSchema
>

export const PublicGdprDeleteInputSchema = Schema.Struct({
  idProperty: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID property', jsonSchemaExamples: [null] }),
  ),
  objectId: Schema.String.annotate({ description: 'ID of the object', jsonSchemaExamples: [null] }),
}).annotate({
  description:
    'An input that contains the information required to process a public GDPR data deletion request.',
  jsonSchemaExamples: [null],
})

export type PublicGdprDeleteInput = Schema.Schema.Type<typeof PublicGdprDeleteInputSchema>

export const PublicMergeInputSchema = Schema.Struct({
  objectIdToMerge: Schema.String.annotate({
    description:
      'The unique identifier of the CRM object that will be merged into the primary object.',
    jsonSchemaExamples: [null],
  }),
  primaryObjectId: Schema.String.annotate({
    description: 'The unique identifier of the CRM object that will remain after the merge.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'Input data for merging two records.', jsonSchemaExamples: [null] })

export type PublicMergeInput = Schema.Schema.Type<typeof PublicMergeInputSchema>

export const PublicObjectSearchRequestSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string representing the paging cursor token of the last successfully read resource. This is used for pagination to retrieve the next set of results.',
    jsonSchemaExamples: [null],
  }),
  filterGroups: Schema.Array(FilterGroupSchema).annotate({
    description:
      'An array of filter groups used to specify the criteria for the search. Each filter group contains a set of filters that are combined using logical AND operations.',
    jsonSchemaExamples: [null],
  }),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer specifying the maximum number of results to return per page.',
    jsonSchemaExamples: [null],
  }),
  properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings specifying the properties to be returned in the search results. If any specified properties are not present on the requested objects, they will be ignored.',
    jsonSchemaExamples: [null],
  }),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing a search query to be applied across all searchable properties.',
      jsonSchemaExamples: [null],
    }),
  ),
  sorts: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      "An array of strings specifying the sorting order of the search results. Each string represents a property name and the direction of sorting (e.g., 'propertyName ASC' or 'propertyName DESC').",
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'Describes a search request', jsonSchemaExamples: [null] })

export type PublicObjectSearchRequest = Schema.Schema.Type<typeof PublicObjectSearchRequestSchema>

export const ReportCreationResponseSchema = Schema.Struct({
  enqueueTime: DateTimeSchema,
  userEmail: Schema.String.annotate({
    description: 'Email of the user',
    jsonSchemaExamples: [null],
  }),
  userId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'ID of the user',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ReportCreationResponse = Schema.Schema.Type<typeof ReportCreationResponseSchema>

export const SimplePublicObjectInputSchema = Schema.Struct({
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key value pairs representing the properties of the object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents the input required to update a CRM object, containing an object with property names and their corresponding values.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectInput = Schema.Schema.Type<typeof SimplePublicObjectInputSchema>

export const SimplePublicObjectInputForCreateSchema = Schema.Struct({
  associations: Schema.Array(PublicAssociationsForObjectSchema).annotate({
    description:
      "An array of objects that define associations between the new object and existing objects. Each association is represented by a 'PublicAssociationsForObject' object.",
    jsonSchemaExamples: [null],
  }),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'Key-value pairs for setting properties for the new object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectInputForCreate = Schema.Schema.Type<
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
  response: Schema.toStandardSchemaV1(
    CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
  ),
})

export const getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
    ),
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema,
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Union([
        BatchResponsePublicAssociationDefinitionUserConfigurationSchema,
        BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema,
      ]),
    ),
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputPublicAssociationSpecSchema),
    response: Schema.toStandardSchemaV1(BatchResponseSchema),
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema,
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Union([
        BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema,
        BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema,
      ]),
    ),
  })

export const postCrmAssociations202609UsageHighUsageReportUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReportCreationResponseSchema),
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchArchiveHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputPublicAssociationMultiArchiveSchema),
    response: Schema.toStandardSchemaV1(BatchResponseSchema),
  },
)

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchAssociateDefaultHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputPublicDefaultAssociationMultiPostSchema),
    response: Schema.toStandardSchemaV1(BatchResponsePublicDefaultAssociationSchema),
  })

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputPublicAssociationMultiPostSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseLabelsBetweenObjectPairSchema,
      BatchResponseLabelsBetweenObjectPairWithErrorsSchema,
    ]),
  ),
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchLabelsArchiveHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputPublicAssociationMultiPostSchema),
    response: Schema.toStandardSchemaV1(BatchResponseSchema),
  })

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputPublicFetchAssociationsBatchRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponsePublicAssociationMultiWithLabelSchema,
      BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema,
    ]),
  ),
})

export const getCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseAssociationSpecWithLabelNoPagingSchema),
})

export const putCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicAssociationDefinitionUpdateRequestSchema),
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicAssociationDefinitionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(CollectionResponseAssociationSpecWithLabelNoPagingSchema),
})

export const deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        associationTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })

export const putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        fromObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        fromObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(BatchResponsePublicDefaultAssociationSchema),
  })

export const getCrmObjects202609ObjectTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
      associations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [null] }),
      properties: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      propertiesWithHistory: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  ),
})

export const postCrmObjects202609ObjectTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(SimplePublicObjectInputForCreateSchema),
  response: Schema.toStandardSchemaV1(SimplePublicObjectSchema),
})

export const postCrmObjects202609ObjectTypeBatchArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputSimplePublicObjectIdSchema),
})

export const postCrmObjects202609ObjectTypeBatchCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputForCreateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseSimplePublicObjectSchema,
      BatchResponseSimplePublicObjectWithErrorsSchema,
    ]),
  ),
})

export const postCrmObjects202609ObjectTypeBatchReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchReadInputSimplePublicObjectIdSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseSimplePublicObjectSchema,
      BatchResponseSimplePublicObjectWithErrorsSchema,
    ]),
  ),
})

export const postCrmObjects202609ObjectTypeBatchUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseSimplePublicObjectSchema,
      BatchResponseSimplePublicObjectWithErrorsSchema,
    ]),
  ),
})

export const postCrmObjects202609ObjectTypeBatchUpsertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputSimplePublicObjectBatchInputUpsertSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseSimplePublicUpsertObjectSchema,
      BatchResponseSimplePublicUpsertObjectWithErrorsSchema,
    ]),
  ),
})

export const postCrmObjects202609ObjectTypeGdprDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PublicGdprDeleteInputSchema),
})

export const postCrmObjects202609ObjectTypeMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PublicMergeInputSchema),
  response: Schema.toStandardSchemaV1(SimplePublicObjectSchema),
})

export const postCrmObjects202609ObjectTypeSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PublicObjectSearchRequestSchema),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalSimplePublicObjectSchema),
})

export const getCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
      associations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      idProperty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      properties: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      propertiesWithHistory: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SimplePublicObjectWithAssociationsSchema),
})

export const deleteCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idProperty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  json: Schema.toStandardSchemaV1(SimplePublicObjectInputSchema),
  response: Schema.toStandardSchemaV1(SimplePublicObjectSchema),
})

export const getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
  ),
})

export const putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Array(AssociationSpecSchema).annotate({ jsonSchemaExamples: [null] }),
    ),
    response: Schema.toStandardSchemaV1(LabelsBetweenObjectPairSchema),
  })

export const deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        objectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        toObjectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })
