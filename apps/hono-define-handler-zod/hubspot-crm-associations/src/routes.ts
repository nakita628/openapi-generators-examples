import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociatedIdSchema = z
  .object({
    id: z.string().meta({ description: 'The ID for the association type.', examples: [null] }),
    type: z
      .string()
      .meta({ description: 'The type of association.', examples: ['deal_to_contact'] }),
  })
  .meta({ description: 'Contains the id and type of an association', examples: [null] })

export type AssociatedId = z.infer<typeof AssociatedIdSchema>

export const AssociationSpecSchema = z
  .object({
    associationCategory: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description: 'The category of the association, such as "HUBSPOT_DEFINED".',
        examples: [null],
      }),
    associationTypeId: z
      .int32()
      .meta({
        description: 'The ID representing the specific type of association.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
    examples: [null],
  })

export type AssociationSpec = z.infer<typeof AssociationSpecSchema>

export const AssociationSpecWithLabelSchema = z
  .object({
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          'The category of the association, such as HUBSPOT_DEFINED, USER_DEFINED, or INTEGRATOR_DEFINED.',
        examples: [null],
      }),
    fromObjectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the object type ID from which the association originates.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A label describing the association between two objects.',
        examples: [null],
      })
      .exactOptional(),
    toObjectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the object type ID to which the association is directed.',
        examples: [null],
      })
      .exactOptional(),
    typeId: z
      .int32()
      .meta({
        description: 'The unique identifier for the type of association.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
    examples: [null],
  })

export type AssociationSpecWithLabel = z.infer<typeof AssociationSpecWithLabelSchema>

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = z
  .object({
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      }),
    maxToObjectIds: z
      .int32()
      .meta({
        description:
          'An integer specifying the maximum number of object IDs that can be associated with this configuration.',
        examples: [null],
      }),
    typeId: z
      .int32()
      .meta({
        description: 'An integer that uniquely identifies the type of association being created.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionConfigurationCreateRequest = z.infer<
  typeof PublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = z
  .object({
    inputs: z
      .array(PublicAssociationDefinitionConfigurationCreateRequestSchema)
      .meta({
        description:
          'An array of PublicAssociationDefinitionConfigurationCreateRequest objects, each defining a user-defined association configuration to be created. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicAssociationDefinitionConfigurationCreateRequest = z.infer<
  typeof BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = z
  .object({
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          "A string representing the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      }),
    maxToObjectIds: z
      .int32()
      .meta({
        description:
          'An integer specifying the maximum number of object IDs that can be associated.',
        examples: [null],
      }),
    typeId: z
      .int32()
      .meta({
        description: 'An integer that uniquely identifies the type of the association.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionConfigurationUpdateRequest = z.infer<
  typeof PublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = z
  .object({
    inputs: z
      .array(PublicAssociationDefinitionConfigurationUpdateRequestSchema)
      .meta({
        description:
          'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects, each representing a configuration update for an association definition. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicAssociationDefinitionConfigurationUpdateRequest = z.infer<
  typeof BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const PublicObjectIdSchema = z
  .object({ id: z.string().meta({ description: 'ID of the object', examples: [null] }) })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })

export type PublicObjectId = z.infer<typeof PublicObjectIdSchema>

export const PublicAssociationMultiArchiveSchema = z
  .object({
    from: PublicObjectIdSchema,
    to: z
      .array(PublicObjectIdSchema)
      .meta({
        description:
          'An array of target objects to which the associations from the source object will be archived. Each target object is represented by a PublicObjectId.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationMultiArchive = z.infer<typeof PublicAssociationMultiArchiveSchema>

export const BatchInputPublicAssociationMultiArchiveSchema = z
  .object({
    inputs: z
      .array(PublicAssociationMultiArchiveSchema)
      .meta({
        description:
          'An array of PublicAssociationMultiArchive objects, each specifying the associations to be archived. This is a required field.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicAssociationMultiArchive = z.infer<
  typeof BatchInputPublicAssociationMultiArchiveSchema
>

export const PublicAssociationMultiPostSchema = z
  .object({
    from: PublicObjectIdSchema,
    to: PublicObjectIdSchema,
    types: z
      .array(AssociationSpecSchema)
      .meta({
        description:
          'An array of AssociationSpec objects that define the types of associations to be created between the source and target objects.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationMultiPost = z.infer<typeof PublicAssociationMultiPostSchema>

export const BatchInputPublicAssociationMultiPostSchema = z
  .object({
    inputs: z
      .array(PublicAssociationMultiPostSchema)
      .meta({
        description:
          'An array of PublicAssociationMultiPost objects, each specifying the details of an association to be created. This includes the source and target objects and the types of associations to be applied.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicAssociationMultiPost = z.infer<
  typeof BatchInputPublicAssociationMultiPostSchema
>

export const PublicAssociationSpecSchema = z
  .object({
    category: z
      .string()
      .meta({
        description:
          "A string indicating the category of the association. Valid categories include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      }),
    typeId: z
      .int32()
      .meta({
        description: 'An integer representing the unique identifier for the association type.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationSpec = z.infer<typeof PublicAssociationSpecSchema>

export const BatchInputPublicAssociationSpecSchema = z
  .object({
    inputs: z
      .array(PublicAssociationSpecSchema)
      .meta({
        description:
          'An array of PublicAssociationSpec objects, each specifying the details of an association to be processed in the batch operation.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicAssociationSpec = z.infer<typeof BatchInputPublicAssociationSpecSchema>

export const PublicDefaultAssociationMultiPostSchema = z
  .object({ from: PublicObjectIdSchema, to: PublicObjectIdSchema })
  .meta({ examples: [null] })

export type PublicDefaultAssociationMultiPost = z.infer<
  typeof PublicDefaultAssociationMultiPostSchema
>

export const BatchInputPublicDefaultAssociationMultiPostSchema = z
  .object({
    inputs: z
      .array(PublicDefaultAssociationMultiPostSchema)
      .meta({
        description:
          'An array of PublicDefaultAssociationMultiPost objects, each specifying the details of the default association to be created between two objects. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicDefaultAssociationMultiPost = z.infer<
  typeof BatchInputPublicDefaultAssociationMultiPostSchema
>

export const PublicFetchAssociationsBatchRequestSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A paging cursor token used to retrieve the next set of results in a paginated response.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the object whose associations are being fetched.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicFetchAssociationsBatchRequest = z.infer<
  typeof PublicFetchAssociationsBatchRequestSchema
>

export const BatchInputPublicFetchAssociationsBatchRequestSchema = z
  .object({
    inputs: z
      .array(PublicFetchAssociationsBatchRequestSchema)
      .meta({
        description:
          'An array of PublicFetchAssociationsBatchRequest objects, each specifying the details for fetching associations for a particular object. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicFetchAssociationsBatchRequest = z.infer<
  typeof BatchInputPublicFetchAssociationsBatchRequestSchema
>

export const SimplePublicObjectBatchInputSchema = z
  .object({
    id: z.string().meta({ description: 'The unique ID of the object.', examples: [null] }),
    idProperty: z
      .string()
      .meta({
        description:
          'The name of a unique identifier property, which can be used for identifying objects instead of the object ID.',
        examples: ['my_unique_property_name'],
      })
      .exactOptional(),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A string identifier used to trace the write operation for this object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Key-value pairs representing the properties of the object.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Contains an array of CRM object records to be processed in a batch operation, each defined by their ID and properties.',
    examples: [null],
  })

export type SimplePublicObjectBatchInput = z.infer<typeof SimplePublicObjectBatchInputSchema>

export const BatchInputSimplePublicObjectBatchInputSchema = z
  .object({
    inputs: z
      .array(SimplePublicObjectBatchInputSchema)
      .meta({
        description:
          'An array of SimplePublicObjectBatchInput objects, each containing the properties and associations necessary for creating or updating a CRM object. This array is required and must include at least one item.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a batch input component used to handle multiple simple public objects in a single API request. This component is typically used when performing batch operations to create, update, or delete multiple records simultaneously.',
    examples: [null],
  })

export type BatchInputSimplePublicObjectBatchInput = z.infer<
  typeof BatchInputSimplePublicObjectBatchInputSchema
>

export const PublicAssociationsForObjectSchema = z
  .object({
    to: PublicObjectIdSchema,
    types: z
      .array(AssociationSpecSchema)
      .meta({
        description:
          'An array of association specifications, detailing the types of associations that exist between the objects.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved.',
    examples: [null],
  })

export type PublicAssociationsForObject = z.infer<typeof PublicAssociationsForObjectSchema>

export const SimplePublicObjectBatchInputForCreateSchema = z
  .object({
    associations: z
      .array(PublicAssociationsForObjectSchema)
      .meta({
        description:
          "An array of associations to be created for the objects. Each association is represented by a 'PublicAssociationsForObject' object.",
        examples: [null],
      }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A unique identifier for tracing the creation request.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Key-value pairs representing the properties of the object.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'An input object that contains a collection of objects to be created together in a batch.',
    examples: [null],
  })

export type SimplePublicObjectBatchInputForCreate = z.infer<
  typeof SimplePublicObjectBatchInputForCreateSchema
>

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = z
  .object({
    inputs: z
      .array(SimplePublicObjectBatchInputForCreateSchema)
      .meta({
        description:
          'An array of objects to be created, where each object is defined by the SimplePublicObjectBatchInputForCreate schema.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a batch input for creating multiple simple public objects in a single request. This component is used to streamline the process of adding new objects to a HubSpot account by allowing multiple entries to be created at once.',
    examples: [null],
  })

export type BatchInputSimplePublicObjectBatchInputForCreate = z.infer<
  typeof BatchInputSimplePublicObjectBatchInputForCreateSchema
>

export const SimplePublicObjectBatchInputUpsertSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the CRM object.',
        examples: [null],
      }),
    idProperty: z
      .string()
      .meta({
        description:
          'A string specifying the name of a property whose values are unique for this object type. This property is used to identify objects uniquely during the upsert operation.',
        examples: [null],
      })
      .exactOptional(),
    objectWriteTraceId: z
      .string()
      .meta({
        description:
          'A string identifier used to trace the write operation for debugging or logging purposes.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An object containing key-value pairs representing the properties of the CRM object. Each key is a property name, and each value is the property's value.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
    examples: [null],
  })

export type SimplePublicObjectBatchInputUpsert = z.infer<
  typeof SimplePublicObjectBatchInputUpsertSchema
>

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = z
  .object({
    inputs: z
      .array(SimplePublicObjectBatchInputUpsertSchema)
      .meta({
        description:
          'An array of objects to be upserted, each represented by a SimplePublicObjectBatchInputUpsert object.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a batch input operation for upserting simple public objects in HubSpot. This component is used to process multiple upsert operations in a single request, improving efficiency and performance.',
    examples: [null],
  })

export type BatchInputSimplePublicObjectBatchInputUpsert = z.infer<
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema
>

export const SimplePublicObjectIdSchema = z
  .object({ id: z.string().meta({ description: 'Object ID', examples: ['430001'] }) })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })

export type SimplePublicObjectId = z.infer<typeof SimplePublicObjectIdSchema>

export const BatchInputSimplePublicObjectIdSchema = z
  .object({
    inputs: z
      .array(SimplePublicObjectIdSchema)
      .meta({
        description:
          'An array of objects, each containing a simple public object ID. This array is used to specify the objects that are included in the batch operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
    examples: [null],
  })

export type BatchInputSimplePublicObjectId = z.infer<typeof BatchInputSimplePublicObjectIdSchema>

export const BatchReadInputSimplePublicObjectIdSchema = z
  .object({
    idProperty: z
      .string()
      .meta({
        description: 'A unique property used to identify objects instead of the default ID.',
        examples: [null],
      })
      .exactOptional(),
    inputs: z
      .array(SimplePublicObjectIdSchema)
      .meta({
        description:
          'An array of SimplePublicObjectId objects, each containing an ID of an object to be read in the batch.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'Key-value pairs for setting properties for the new object.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'Key-value pairs for setting properties for the new object and their histories.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
    examples: [null],
  })

export type BatchReadInputSimplePublicObjectId = z.infer<
  typeof BatchReadInputSimplePublicObjectIdSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const StandardErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The main category of the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Additional context-specific information related to the error.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'The detailed error objects.', examples: [null] }),
    id: z
      .string()
      .meta({ description: 'A unique ID for the error instance.', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'URLs linking to documentation or resources associated with the error.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A human-readable string describing the error and possible remediation steps.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'The HTTP status code associated with the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'A more specific error category within each main category.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
    examples: [null],
  })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation. Each item is a StandardError object detailing the error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional links related to the batch operation, where each key is a link name and the value is a URL.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'An array containing the results of the batch operation. Each item is an object representing the outcome of an individual operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponse = z.infer<typeof BatchResponseSchema>

export const LabelsBetweenObjectPairSchema = z
  .object({
    fromObjectId: z
      .string()
      .meta({ description: 'The ID of the source object in the association.', examples: [null] }),
    fromObjectTypeId: z
      .string()
      .meta({
        description: 'The type ID of the source object in the association.',
        examples: [null],
      }),
    labels: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of labels associated with the relationship between the objects.',
        examples: [null],
      }),
    toObjectId: z
      .string()
      .meta({ description: 'The ID of the target object in the association.', examples: [null] }),
    toObjectTypeId: z
      .string()
      .meta({
        description: 'The type ID of the target object in the association.',
        examples: [null],
      }),
  })
  .meta({
    description: 'The relationship descriptors applicable between two object types.',
    examples: [null],
  })

export type LabelsBetweenObjectPair = z.infer<typeof LabelsBetweenObjectPairSchema>

export const BatchResponseLabelsBetweenObjectPairSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'An object containing relevant links related to the batch request.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(LabelsBetweenObjectPairSchema)
      .meta({
        description:
          'An array of results for the batch operation, each representing a set of labels between an object pair.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch processing began, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseLabelsBetweenObjectPair = z.infer<
  typeof BatchResponseLabelsBetweenObjectPairSchema
>

export const BatchResponseLabelsBetweenObjectPairWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation, each detailing the nature of the error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(LabelsBetweenObjectPairSchema)
      .meta({
        description:
          'An array of results from the batch operation, each representing a label between an object pair.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseLabelsBetweenObjectPairWithErrors = z.infer<
  typeof BatchResponseLabelsBetweenObjectPairWithErrorsSchema
>

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = z
  .object({
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      }),
    typeId: z
      .int32()
      .meta({
        description: 'The unique identifier for the type of association being updated.',
        examples: [null],
      }),
    userEnforcedMaxToObjectIds: z
      .int32()
      .meta({
        description:
          "An integer representing the maximum number of 'to' object IDs that can be associated, as enforced by the user.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionConfigurationUpdateResult = z.infer<
  typeof PublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional links related to the batch operation. Each property is a string representing a URI.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicAssociationDefinitionConfigurationUpdateResultSchema)
      .meta({
        description:
          'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResult = z.infer<
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation, each item detailing a specific error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional information related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The total number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicAssociationDefinitionConfigurationUpdateResultSchema)
      .meta({
        description:
          'An array of results from the batch update operation, each item representing an update result for a public association definition configuration.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrors = z.infer<
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema
>

export const PublicAssociationDefinitionUserConfigurationSchema = z
  .object({
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          "The category of the association definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      }),
    label: z
      .string()
      .meta({
        description:
          'A string representing the label for the association, which provides a human-readable name for the association type.',
        examples: [null],
      })
      .exactOptional(),
    typeId: z
      .int32()
      .meta({
        description: 'The unique identifier for the association type, represented as an integer.',
        examples: [null],
      }),
    userEnforcedMaxToObjectIds: z
      .int32()
      .meta({
        description:
          "An integer specifying the maximum number of 'to' object IDs that can be associated with a single 'from' object ID, as enforced by the user.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionUserConfiguration = z.infer<
  typeof PublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional information related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicAssociationDefinitionUserConfigurationSchema)
      .meta({
        description:
          'An array containing the results of the batch operation, each item representing a public association definition user configuration.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicAssociationDefinitionUserConfiguration = z.infer<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation, each represented by a StandardError object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing key-value pairs of link names to their associated URIs, providing additional resources or documentation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The total number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicAssociationDefinitionUserConfigurationSchema)
      .meta({
        description:
          'An array of results from the batch operation, each representing a user configuration of a public association definition.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicAssociationDefinitionUserConfigurationWithErrors = z.infer<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema
>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description: 'A paging cursor token for retrieving subsequent pages.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL that can be used to retrieve the next page results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description: 'A paging cursor token for retrieving previous pages.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: "A URL that can be used to retrieve the previous pages' results.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const Paging1Schema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging1 = z.infer<typeof Paging1Schema>

export const MultiAssociatedObjectWithLabelSchema = z
  .object({
    associationTypes: z
      .array(AssociationSpecWithLabelSchema)
      .meta({
        description:
          'An array of association types with labels, defining the nature of the associations between objects. Each item in the array is an AssociationSpecWithLabel object.',
        examples: [null],
      }),
    toObjectId: z
      .string()
      .meta({
        description: 'The unique identifier for the target object in the association.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an object that is associated with multiple other objects, with optional context.',
    examples: [null],
  })

export type MultiAssociatedObjectWithLabel = z.infer<typeof MultiAssociatedObjectWithLabelSchema>

export const PublicAssociationMultiWithLabelSchema = z
  .object({
    from: PublicObjectIdSchema,
    paging: Paging1Schema.exactOptional(),
    to: z
      .array(MultiAssociatedObjectWithLabelSchema)
      .meta({
        description:
          "An array of objects representing the target objects in the association. Each object includes the target object's ID and the types of associations, which are specified with labels.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationMultiWithLabel = z.infer<typeof PublicAssociationMultiWithLabelSchema>

export const BatchResponsePublicAssociationMultiWithLabelSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'An object containing relevant links related to the batch request.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicAssociationMultiWithLabelSchema)
      .meta({
        description:
          'An array of results from the batch operation, each representing an association with labels between objects.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch processing began, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicAssociationMultiWithLabel = z.infer<
  typeof BatchResponsePublicAssociationMultiWithLabelSchema
>

export const BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors that occurred during the batch operation, with each error represented by a standard error object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional links related to the batch operation, with each link represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description:
          'The number of errors that occurred during the batch operation, represented as an integer.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicAssociationMultiWithLabelSchema)
      .meta({
        description:
          'An array of results from the batch operation, each item representing a public association with labels.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicAssociationMultiWithLabelWithErrors = z.infer<
  typeof BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema
>

export const PublicDefaultAssociation1Schema = z
  .object({
    associationSpec: AssociationSpecSchema,
    from: PublicObjectIdSchema,
    to: PublicObjectIdSchema,
  })
  .meta({
    description:
      'The PublicDefaultAssociation component represents the default association configuration between two objects in HubSpot. It is used to define how objects are related to each other within the platform.',
    examples: [null],
  })

export type PublicDefaultAssociation1 = z.infer<typeof PublicDefaultAssociation1Schema>

export const BatchResponsePublicDefaultAssociationSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description: 'An array of errors that occurred during the batch operation, if any.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'An object containing relevant links related to the batch request.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch processing.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicDefaultAssociation1Schema)
      .meta({
        description:
          'An array of results from the batch operation, each representing a default association created between objects.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE".',
        examples: [null],
      }),
  })
  .meta({
    description: 'The response returned after performing a batch operation on associations.',
    examples: [null],
  })

export type BatchResponsePublicDefaultAssociation = z.infer<
  typeof BatchResponsePublicDefaultAssociationSchema
>

export const ValueWithTimestampSchema = z
  .object({
    sourceId: z
      .string()
      .meta({ description: 'The unique ID of the property.', examples: [null] })
      .exactOptional(),
    sourceLabel: z
      .string()
      .meta({ description: 'A human-readable label.', examples: [null] })
      .exactOptional(),
    sourceType: z.string().meta({ description: 'The property type.', examples: [null] }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the property was updated, in ISO 8601 format.',
        examples: [null],
      }),
    updatedByUserId: z
      .int32()
      .meta({ description: 'The ID of the user who last updated the property.', examples: [null] })
      .exactOptional(),
    value: z.string().meta({ description: 'The property value.', examples: [null] }),
  })
  .meta({ description: 'Property model that includes timestamp.', examples: [null] })

export type ValueWithTimestamp = z.infer<typeof ValueWithTimestampSchema>

export const PublicObjectWarningSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'A string indicating the category of the warning.', examples: [null] }),
    context: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object providing additional context about the warning, with string properties.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({ description: 'A string containing the warning message.', examples: [null] }),
  })
  .meta({
    description:
      'Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning.',
    examples: [null],
  })

export type PublicObjectWarning = z.infer<typeof PublicObjectWarningSchema>

export const SimplePublicObjectSchema = z
  .object({
    archived: z
      .boolean()
      .meta({ description: 'Whether the object is archived.', examples: [null] }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the object was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the object was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z.string().meta({ description: 'The unique ID of the object.', examples: [null] }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A unique identifier for tracing the creation request.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Key-value pairs representing the properties of the object.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .record(z.string(), z.array(ValueWithTimestampSchema).meta({ examples: [null] }))
      .meta({
        description:
          'Key-value pairs representing the properties of the object along with their history.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the object was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({ description: 'A string representing the URL of this object.', examples: [null] })
      .exactOptional(),
    warnings: z
      .array(PublicObjectWarningSchema)
      .meta({
        description:
          'An array of warnings related to this object, each represented as an object containing a category, message, and context.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'A simple public object.', examples: [null] })

export type SimplePublicObject = z.infer<typeof SimplePublicObjectSchema>

export const BatchResponseSimplePublicObjectSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'An object containing relevant links related to the batch request.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(SimplePublicObjectSchema)
      .meta({
        description:
          'An array of SimplePublicObject instances that represent the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch processing began, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
        examples: [null],
      }),
  })
  .meta({ description: 'A public object batch response object', examples: [null] })

export type BatchResponseSimplePublicObject = z.infer<typeof BatchResponseSimplePublicObjectSchema>

export const BatchResponseSimplePublicObjectWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'An object containing relevant links related to the batch request.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch process.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(SimplePublicObjectSchema)
      .meta({
        description:
          'An array of SimplePublicObject items representing the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch process began execution, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The status of the batch processing request - "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE"',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation.',
    examples: [null],
  })

export type BatchResponseSimplePublicObjectWithErrors = z.infer<
  typeof BatchResponseSimplePublicObjectWithErrorsSchema
>

export const SimplePublicUpsertObjectSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this object is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this object.', examples: [null] }),
    new: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this object is newly created.',
        examples: [null],
      }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A unique identifier for tracing the creation or update request.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A map of property names to their current values for this object.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .record(z.string(), z.array(ValueWithTimestampSchema).meta({ examples: [null] }))
      .meta({
        description:
          'A map of property names to arrays of historical values, each with a timestamp.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({ description: 'The URL associated with this object.', examples: [null] })
      .exactOptional(),
    warnings: z
      .array(PublicObjectWarningSchema)
      .meta({
        description:
          'An array of warnings related to this object, each containing a category, message, and context.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a CRM object that has either been created or updated (upserted)',
    examples: [null],
  })

export type SimplePublicUpsertObject = z.infer<typeof SimplePublicUpsertObjectSchema>

export const BatchResponseSimplePublicUpsertObjectSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs for additional information related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(SimplePublicUpsertObjectSchema)
      .meta({
        description:
          'An array of objects representing the results of the batch upsert operation. Each object in the array is a SimplePublicUpsertObject.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents the result of a batch upsert operation, including the operation’s status, timestamps, and a list of successfully created or updated objects.',
    examples: [null],
  })

export type BatchResponseSimplePublicUpsertObject = z.infer<
  typeof BatchResponseSimplePublicUpsertObjectSchema
>

export const BatchResponseSimplePublicUpsertObjectWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation, each represented as a StandardError.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(SimplePublicUpsertObjectSchema)
      .meta({
        description:
          'An array of results from the batch operation, each represented as a SimplePublicUpsertObject.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents the response from a batch upsert operation, including the status, timestamps, successfully processed objects, and any errors that occurred during processing.',
    examples: [null],
  })

export type BatchResponseSimplePublicUpsertObjectWithErrors = z.infer<
  typeof BatchResponseSimplePublicUpsertObjectWithErrorsSchema
>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const CollectionResponseAssociatedIdSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(AssociatedIdSchema)
      .meta({
        description:
          'An array of associated IDs, each represented by an object containing the ID and type of the association.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
    examples: [null],
  })

export type CollectionResponseAssociatedId = z.infer<typeof CollectionResponseAssociatedIdSchema>

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = z
  .object({
    results: z
      .array(AssociationSpecWithLabelSchema)
      .meta({
        description:
          'An array of association specifications with labels. Each item in the array is an object that defines the association type, category, and labels between two object types.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseAssociationSpecWithLabelNoPaging = z.infer<
  typeof CollectionResponseAssociationSpecWithLabelNoPagingSchema
>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(MultiAssociatedObjectWithLabelSchema)
      .meta({
        description:
          'An array of objects, each representing an association with multiple labels. Each object contains details about the association, including the associated object ID and the types of associations.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a paginated collection of objects that are associated with multiple labels, including the results and pagination details. This component is used when retrieving associated objects with specific labels in a forward-paging manner.',
    examples: [null],
  })

export type CollectionResponseMultiAssociatedObjectWithLabelForwardPaging = z.infer<
  typeof CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema
>

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema = z
  .object({
    results: z
      .array(PublicAssociationDefinitionUserConfigurationSchema)
      .meta({
        description:
          'An array of PublicAssociationDefinitionUserConfiguration objects. Each object contains details about a specific user configuration for an association definition.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicAssociationDefinitionUserConfigurationNoPaging = z.infer<
  typeof CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema
>

export const SimplePublicObjectWithAssociationsSchema = z
  .object({
    archived: z
      .boolean()
      .meta({ description: 'Whether the object is archived.', examples: [null] }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the object was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    associations: z
      .record(z.string(), CollectionResponseAssociatedIdSchema)
      .meta({ description: 'A list defining relationships with other objects.', examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the object was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z.string().meta({ description: 'The unique ID of the object.', examples: [null] }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A unique identifier for tracing the creation request.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Key value pairs representing the properties of the object.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .record(z.string(), z.array(ValueWithTimestampSchema).meta({ examples: [null] }))
      .meta({
        description:
          'Key-value pairs representing the properties of the object along with their history.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the object was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({ description: 'The URL for accessing this object.', examples: [null] })
      .exactOptional(),
    warnings: z
      .array(PublicObjectWarningSchema)
      .meta({
        description:
          'An array of warnings related to this object, each containing a category, message, and context.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
    examples: [null],
  })

export type SimplePublicObjectWithAssociations = z.infer<
  typeof SimplePublicObjectWithAssociationsSchema
>

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(SimplePublicObjectWithAssociationsSchema)
      .meta({
        description:
          'An array of SimplePublicObjectWithAssociations, representing the objects retrieved in the current page.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
    examples: [null],
  })

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = z.infer<
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema
>

export const CollectionResponseWithTotalSimplePublicObjectSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(SimplePublicObjectSchema)
      .meta({
        description:
          'An array of SimplePublicObject items, each representing a public object in the CRM.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({ description: 'The total number of objects in the collection.', examples: [null] }),
  })
  .meta({
    description:
      'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
    examples: [null],
  })

export type CollectionResponseWithTotalSimplePublicObject = z.infer<
  typeof CollectionResponseWithTotalSimplePublicObjectSchema
>

export const DateTimeSchema = z
  .object({
    dateOnly: z
      .boolean()
      .meta({
        description:
          'Indicates whether the DateTime value represents only a date without a time component.',
        examples: [null],
      }),
    timeZoneShift: z
      .int32()
      .meta({
        description:
          'The integer value representing the shift in minutes from UTC for the DateTime value.',
        examples: [null],
      }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The integer value representing a specific point in time.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type DateTime = z.infer<typeof DateTimeSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const FilterSchema = z
  .object({
    highValue: z
      .string()
      .meta({
        description:
          "The upper bound value used when the operator is a range type, such as 'BETWEEN'. It is a string.",
        examples: [null],
      })
      .exactOptional(),
    operator: z
      .enum([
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
      ])
      .meta({
        description:
          "The operator used to compare the property value. Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'. It is a string.",
        examples: [null],
      }),
    propertyName: z
      .string()
      .meta({
        description: 'The name of the property on which the filter is applied. It is a string.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'The specific value that the property should match. It is a string.',
        examples: [null],
      })
      .exactOptional(),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An array of values used for operators that require multiple values, such as 'IN' or 'NOT_IN'. Each value in the array is a string.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
    examples: [null],
  })

export type Filter = z.infer<typeof FilterSchema>

export const FilterGroupSchema = z
  .object({
    filters: z
      .array(FilterSchema)
      .meta({
        description:
          'An array of Filter objects that specify the conditions to be applied in the search query. Each filter defines a property, an operator, and a value to filter by.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
    examples: [null],
  })

export type FilterGroup = z.infer<typeof FilterGroupSchema>

export const PublicAssociationDefinitionCreateRequestSchema = z
  .object({
    inverseLabel: z
      .string()
      .meta({
        description:
          'A string representing the inverse label for the association. This property is optional.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'A string representing the label for the association. This is a required property.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description:
          'A string representing the name of the association definition. This is a required property.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionCreateRequest = z.infer<
  typeof PublicAssociationDefinitionCreateRequestSchema
>

export const PublicAssociationDefinitionUpdateRequestSchema = z
  .object({
    associationTypeId: z
      .int32()
      .meta({
        description: 'An integer representing the unique identifier for the association type.',
        examples: [null],
      }),
    inverseLabel: z
      .string()
      .meta({
        description: 'A string representing the inverse label for the association.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A string representing the label for the association.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionUpdateRequest = z.infer<
  typeof PublicAssociationDefinitionUpdateRequestSchema
>

export const PublicGdprDeleteInputSchema = z
  .object({
    idProperty: z
      .string()
      .meta({ description: 'ID property', examples: [null] })
      .exactOptional(),
    objectId: z.string().meta({ description: 'ID of the object', examples: [null] }),
  })
  .meta({
    description:
      'An input that contains the information required to process a public GDPR data deletion request.',
    examples: [null],
  })

export type PublicGdprDeleteInput = z.infer<typeof PublicGdprDeleteInputSchema>

export const PublicMergeInputSchema = z
  .object({
    objectIdToMerge: z
      .string()
      .meta({
        description:
          'The unique identifier of the CRM object that will be merged into the primary object.',
        examples: [null],
      }),
    primaryObjectId: z
      .string()
      .meta({
        description: 'The unique identifier of the CRM object that will remain after the merge.',
        examples: [null],
      }),
  })
  .meta({ description: 'Input data for merging two records.', examples: [null] })

export type PublicMergeInput = z.infer<typeof PublicMergeInputSchema>

export const PublicObjectSearchRequestSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string representing the paging cursor token of the last successfully read resource. This is used for pagination to retrieve the next set of results.',
        examples: [null],
      }),
    filterGroups: z
      .array(FilterGroupSchema)
      .meta({
        description:
          'An array of filter groups used to specify the criteria for the search. Each filter group contains a set of filters that are combined using logical AND operations.',
        examples: [null],
      }),
    limit: z
      .int32()
      .meta({
        description: 'An integer specifying the maximum number of results to return per page.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the properties to be returned in the search results. If any specified properties are not present on the requested objects, they will be ignored.',
        examples: [null],
      }),
    query: z
      .string()
      .meta({
        description:
          'A string representing a search query to be applied across all searchable properties.',
        examples: [null],
      })
      .exactOptional(),
    sorts: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An array of strings specifying the sorting order of the search results. Each string represents a property name and the direction of sorting (e.g., 'propertyName ASC' or 'propertyName DESC').",
        examples: [null],
      }),
  })
  .meta({ description: 'Describes a search request', examples: [null] })

export type PublicObjectSearchRequest = z.infer<typeof PublicObjectSearchRequestSchema>

export const ReportCreationResponseSchema = z
  .object({
    enqueueTime: DateTimeSchema,
    userEmail: z.string().meta({ description: 'Email of the user', examples: [null] }),
    userId: z.int32().meta({ description: 'ID of the user', examples: [null] }),
  })
  .meta({ examples: [null] })

export type ReportCreationResponse = z.infer<typeof ReportCreationResponseSchema>

export const SimplePublicObjectInputSchema = z
  .object({
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Key value pairs representing the properties of the object.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents the input required to update a CRM object, containing an object with property names and their corresponding values.',
    examples: [null],
  })

export type SimplePublicObjectInput = z.infer<typeof SimplePublicObjectInputSchema>

export const SimplePublicObjectInputForCreateSchema = z
  .object({
    associations: z
      .array(PublicAssociationsForObjectSchema)
      .meta({
        description:
          "An array of objects that define associations between the new object and existing objects. Each association is represented by a 'PublicAssociationsForObject' object.",
        examples: [null],
      }),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Key-value pairs for setting properties for the new object.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
    examples: [null],
  })

export type SimplePublicObjectInputForCreate = z.infer<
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
    param: z.object({
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
    response: CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema,
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateHandler =
  defineHandler({
    param: z.object({
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
    json: BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema,
    response: z.union([
      BatchResponsePublicAssociationDefinitionUserConfigurationSchema,
      BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema,
    ]),
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeHandler =
  defineHandler({
    param: z.object({
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
    json: BatchInputPublicAssociationSpecSchema,
    response: BatchResponseSchema,
  })

export const postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateHandler =
  defineHandler({
    param: z.object({
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
    json: BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema,
    response: z.union([
      BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema,
      BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema,
    ]),
  })

export const postCrmAssociations202609UsageHighUsageReportUserIdHandler = defineHandler({
  param: z.object({
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: ReportCreationResponseSchema,
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchArchiveHandler = defineHandler(
  {
    param: z.object({
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
    json: BatchInputPublicAssociationMultiArchiveSchema,
    response: BatchResponseSchema,
  },
)

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchAssociateDefaultHandler =
  defineHandler({
    param: z.object({
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
    json: BatchInputPublicDefaultAssociationMultiPostSchema,
    response: BatchResponsePublicDefaultAssociationSchema,
  })

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchCreateHandler = defineHandler({
  param: z.object({
    fromObjectType: z.string().meta({ examples: [null] }),
    toObjectType: z.string().meta({ examples: [null] }),
  }),
  json: BatchInputPublicAssociationMultiPostSchema,
  response: z.union([
    BatchResponseLabelsBetweenObjectPairSchema,
    BatchResponseLabelsBetweenObjectPairWithErrorsSchema,
  ]),
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchLabelsArchiveHandler =
  defineHandler({
    param: z.object({
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
    json: BatchInputPublicAssociationMultiPostSchema,
    response: BatchResponseSchema,
  })

export const postCrmAssociations202609FromObjectTypeToObjectTypeBatchReadHandler = defineHandler({
  param: z.object({
    fromObjectType: z.string().meta({ examples: [null] }),
    toObjectType: z.string().meta({ examples: [null] }),
  }),
  json: BatchInputPublicFetchAssociationsBatchRequestSchema,
  response: z.union([
    BatchResponsePublicAssociationMultiWithLabelSchema,
    BatchResponsePublicAssociationMultiWithLabelWithErrorsSchema,
  ]),
})

export const getCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: z.object({
    fromObjectType: z.string().meta({ examples: [null] }),
    toObjectType: z.string().meta({ examples: [null] }),
  }),
  response: CollectionResponseAssociationSpecWithLabelNoPagingSchema,
})

export const putCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: z.object({
    fromObjectType: z.string().meta({ examples: [null] }),
    toObjectType: z.string().meta({ examples: [null] }),
  }),
  json: PublicAssociationDefinitionUpdateRequestSchema,
})

export const postCrmAssociations202609FromObjectTypeToObjectTypeLabelsHandler = defineHandler({
  param: z.object({
    fromObjectType: z.string().meta({ examples: [null] }),
    toObjectType: z.string().meta({ examples: [null] }),
  }),
  json: PublicAssociationDefinitionCreateRequestSchema,
  response: CollectionResponseAssociationSpecWithLabelNoPagingSchema,
})

export const deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdHandler =
  defineHandler({
    param: z.object({
      associationTypeId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
  })

export const putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdHandler =
  defineHandler({
    param: z.object({
      fromObjectId: z.string().meta({ examples: [null] }),
      fromObjectType: z.string().meta({ examples: [null] }),
      toObjectId: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
    response: BatchResponsePublicDefaultAssociationSchema,
  })

export const getCrmObjects202609ObjectTypeHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
    associations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    propertiesWithHistory: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
})

export const postCrmObjects202609ObjectTypeHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: SimplePublicObjectInputForCreateSchema,
  response: SimplePublicObjectSchema,
})

export const postCrmObjects202609ObjectTypeBatchArchiveHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: BatchInputSimplePublicObjectIdSchema,
})

export const postCrmObjects202609ObjectTypeBatchCreateHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: BatchInputSimplePublicObjectBatchInputForCreateSchema,
  response: z.union([
    BatchResponseSimplePublicObjectSchema,
    BatchResponseSimplePublicObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609ObjectTypeBatchReadHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchReadInputSimplePublicObjectIdSchema,
  response: z.union([
    BatchResponseSimplePublicObjectSchema,
    BatchResponseSimplePublicObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609ObjectTypeBatchUpdateHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: BatchInputSimplePublicObjectBatchInputSchema,
  response: z.union([
    BatchResponseSimplePublicObjectSchema,
    BatchResponseSimplePublicObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609ObjectTypeBatchUpsertHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: BatchInputSimplePublicObjectBatchInputUpsertSchema,
  response: z.union([
    BatchResponseSimplePublicUpsertObjectSchema,
    BatchResponseSimplePublicUpsertObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609ObjectTypeGdprDeleteHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: PublicGdprDeleteInputSchema,
})

export const postCrmObjects202609ObjectTypeMergeHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: PublicMergeInputSchema,
  response: SimplePublicObjectSchema,
})

export const postCrmObjects202609ObjectTypeSearchHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: PublicObjectSearchRequestSchema,
  response: CollectionResponseWithTotalSimplePublicObjectSchema,
})

export const getCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: z.object({
    objectId: z.string().meta({ examples: [null] }),
    objectType: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
    associations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    idProperty: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    propertiesWithHistory: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: SimplePublicObjectWithAssociationsSchema,
})

export const deleteCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: z.object({
    objectId: z.string().meta({ examples: [null] }),
    objectType: z.string().meta({ examples: [null] }),
  }),
})

export const patchCrmObjects202609ObjectTypeObjectIdHandler = defineHandler({
  param: z.object({
    objectId: z.string().meta({ examples: [null] }),
    objectType: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    idProperty: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: SimplePublicObjectInputSchema,
  response: SimplePublicObjectSchema,
})

export const getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeHandler = defineHandler({
  param: z.object({
    objectId: z.string().meta({ examples: [null] }),
    objectType: z.string().meta({ examples: [null] }),
    toObjectType: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(500)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
})

export const putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: z.object({
      objectId: z.string().meta({ examples: [null] }),
      objectType: z.string().meta({ examples: [null] }),
      toObjectId: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
    json: z.array(AssociationSpecSchema).meta({ examples: [null] }),
    response: LabelsBetweenObjectPairSchema,
  })

export const deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdHandler =
  defineHandler({
    param: z.object({
      objectId: z.string().meta({ examples: [null] }),
      objectType: z.string().meta({ examples: [null] }),
      toObjectId: z.string().meta({ examples: [null] }),
      toObjectType: z.string().meta({ examples: [null] }),
    }),
  })
