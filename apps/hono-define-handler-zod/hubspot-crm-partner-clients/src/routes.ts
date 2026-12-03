import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociatedIdSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the associated object. It is a string.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({
        description: 'The type of the association, represented as a string.',
        examples: ['deal_to_contact'],
      }),
  })
  .meta({ description: 'Contains the id and type of an association', examples: [null] })

export type AssociatedId = z.infer<typeof AssociatedIdSchema>

export const AssociationSpecSchema = z
  .object({
    associationCategory: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          "A string indicating the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      }),
    associationTypeId: z
      .int32()
      .meta({
        description: 'An integer representing the unique identifier for the type of association.',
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
          "The category of the association, indicating its origin. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      }),
    fromObjectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the object type ID of the source object in the association.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'A string representing the label assigned to the association, providing a descriptive name for the relationship.',
        examples: [null],
      })
      .exactOptional(),
    toObjectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the object type ID of the target object in the association.',
        examples: [null],
      })
      .exactOptional(),
    typeId: z
      .int32()
      .meta({
        description: 'An integer representing the unique identifier for the association type.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
    examples: [null],
  })

export type AssociationSpecWithLabel = z.infer<typeof AssociationSpecWithLabelSchema>

export const SimplePublicObjectBatchInputSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the CRM object.',
        examples: [null],
      }),
    idProperty: z
      .string()
      .meta({
        description:
          'A string specifying the name of a property whose values are unique for this object type, used to identify the object.',
        examples: ['my_unique_property_name'],
      })
      .exactOptional(),
    objectWriteTraceId: z
      .string()
      .meta({
        description:
          'A string used to trace the write operation for the object, useful for debugging and tracking changes.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An object containing key-value pairs representing the properties of the CRM object. Each key is a property name and each value is the property's value.",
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
          'An array of SimplePublicObjectBatchInput objects, each containing the properties and identifiers for a single CRM object to be updated.',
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

export const PublicObjectIdSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the object, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })

export type PublicObjectId = z.infer<typeof PublicObjectIdSchema>

export const PublicAssociationsForObjectSchema = z
  .object({
    to: PublicObjectIdSchema,
    types: z
      .array(AssociationSpecSchema)
      .meta({
        description:
          "An array of association specifications, each detailing the type of association between the objects. Each item in the array is defined by the 'AssociationSpec' schema.",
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
          'An array of associations for the objects being created. Each association specifies a relationship between the new objects and existing objects in the CRM.',
        examples: [null],
      }),
    objectWriteTraceId: z
      .string()
      .meta({
        description:
          'A string identifier used for tracing the write operation of the objects. This can be used for tracking and debugging purposes.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An object containing key-value pairs where each key is a property name and each value is the property's value. This defines the attributes of the CRM objects being created.",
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
          'An array of objects to be created, each defined by its properties and associations. Each item in the array is a SimplePublicObjectBatchInputForCreate object.',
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
        description:
          'A string representing the unique identifier of the CRM object. This is required for identifying the object in upsert operations.',
        examples: [null],
      }),
    idProperty: z
      .string()
      .meta({
        description:
          'A string representing the name of a property whose values are unique for this object type. This is used to identify the object uniquely by a property other than the default ID.',
        examples: [null],
      })
      .exactOptional(),
    objectWriteTraceId: z
      .string()
      .meta({
        description:
          'A string identifier used for tracing the write operation of the object. This is optional and can be used for debugging or tracking purposes.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing key-value pairs where each key is a property name and each value is the property value. These properties define the attributes of the CRM object.',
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
          'An array of SimplePublicObjectBatchInputUpsert objects, each representing an object to be created or updated. This property is required.',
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
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the object, represented as a string.',
        examples: ['430001'],
      }),
  })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })

export type SimplePublicObjectId = z.infer<typeof SimplePublicObjectIdSchema>

export const BatchInputSimplePublicObjectIdSchema = z
  .object({
    inputs: z
      .array(SimplePublicObjectIdSchema)
      .meta({
        description:
          'An array of SimplePublicObjectId objects, each containing an ID string. This array is used to specify the IDs of the CRM objects involved in the batch operation.',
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
        description: 'The name of a property whose values are unique for this object.',
        examples: [null],
      })
      .exactOptional(),
    inputs: z
      .array(SimplePublicObjectIdSchema)
      .meta({
        description:
          'An array of SimplePublicObjectId objects, each representing an object to be read by its ID.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored.',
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
    category: z
      .string()
      .meta({ description: 'A string indicating the category of the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error, with keys as context names and values as arrays of strings.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects providing further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the error instance.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to associated URIs, which may contain documentation about the error or recommended remediation steps.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable message describing the error.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'A string representing the status of the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'An object providing more specific categorization of the error.',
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

export const PublicDefaultAssociationSchema = z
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

export type PublicDefaultAssociation = z.infer<typeof PublicDefaultAssociationSchema>

export const BatchResponsePublicDefaultAssociationSchema = z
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
          'An array of errors encountered during the batch operation, each represented as a StandardError object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of related links associated with the batch operation, where each key is a link name and the value is the URL.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors that occurred during the batch operation.',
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
      .array(PublicDefaultAssociationSchema)
      .meta({
        description:
          'An array of results from the batch operation, each being a PublicDefaultAssociation object.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation began, in ISO 8601 format.',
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
      .meta({
        description: 'A string identifier for the specific source of the value.',
        examples: [null],
      })
      .exactOptional(),
    sourceLabel: z
      .string()
      .meta({
        description: 'A string label providing additional context about the source.',
        examples: [null],
      })
      .exactOptional(),
    sourceType: z
      .string()
      .meta({
        description: 'A string indicating the type of source from which the value originated.',
        examples: [null],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the value was recorded, in ISO 8601 format.',
        examples: [null],
      }),
    updatedByUserId: z
      .int32()
      .meta({
        description: 'An integer representing the ID of the user who last updated the value.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'A string representing the value associated with the timestamp.',
        examples: [null],
      }),
  })
  .meta({ description: 'Property model that includes timestamp.', examples: [null] })

export type ValueWithTimestamp = z.infer<typeof ValueWithTimestampSchema>

export const PublicObjectWarningSchema = z
  .object({
    category: z
      .string()
      .meta({
        description: 'A string representing the category of the warning.',
        examples: [null],
      }),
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
      .meta({
        description: 'The unique identifier for this object, represented as a string.',
        examples: [null],
      }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A string representing the trace ID for write operations on this object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A map of property names to their values, where each value is a string.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .record(z.string(), z.array(ValueWithTimestampSchema).meta({ examples: [null] }))
      .meta({
        description:
          'A map of property names to their historical values, where each value is an array of objects containing the value and its timestamp.',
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
      .meta({
        description: 'A string containing the URL associated with this object.',
        examples: [null],
      })
      .exactOptional(),
    warnings: z
      .array(PublicObjectWarningSchema)
      .meta({
        description:
          'An array of warnings related to this object, where each warning includes a category, message, and context.',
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
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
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
      .array(SimplePublicObjectSchema)
      .meta({
        description:
          'An array of simple public objects that were processed in the batch operation.',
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
  .meta({ description: 'A public object batch response object', examples: [null] })

export type BatchResponseSimplePublicObject = z.infer<typeof BatchResponseSimplePublicObjectSchema>

export const BatchResponseSimplePublicObjectWithErrorsSchema = z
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
          'An array of StandardError objects that describe any errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs for additional information related to the batch operation.',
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
      .array(SimplePublicObjectSchema)
      .meta({
        description:
          'An array of SimplePublicObject items that represent the successful results of the batch operation.',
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
        description: 'A boolean indicating whether the object is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the object was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the object was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the object, represented as a string.',
        examples: [null],
      }),
    new: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the object is newly created.',
        examples: [null],
      }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A string used to trace the write operations on the object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A map of property names to their values, where each value is a string.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .record(z.string(), z.array(ValueWithTimestampSchema).meta({ examples: [null] }))
      .meta({
        description:
          'A map of property names to an array of values with timestamps, showing the history of changes for each property.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the object was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({ description: 'A string representing the URL of the object.', examples: [null] })
      .exactOptional(),
    warnings: z
      .array(PublicObjectWarningSchema)
      .meta({
        description:
          'An array of warnings related to the object, each represented by a PublicObjectWarning.',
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
          'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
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
          'An array of SimplePublicUpsertObject items representing the results of the upsert operation for each object in the batch.',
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
          'An array of errors encountered during the batch operation, each represented by a StandardError.',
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
      .array(SimplePublicUpsertObjectSchema)
      .meta({
        description:
          'An array of results from the batch upsert operation, each represented by a SimplePublicUpsertObject.',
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

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token used as a cursor to indicate the position after the last item in the current page, allowing retrieval of the next set of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string representing the URL link to the next page of results.',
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
        description: 'A string token used to retrieve the previous page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL string that provides a link to the previous page of results.',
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
          'An array of associated IDs, each represented by an object that includes the ID and type of the association.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
    examples: [null],
  })

export type CollectionResponseAssociatedId = z.infer<typeof CollectionResponseAssociatedIdSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const MultiAssociatedObjectWithLabelSchema = z
  .object({
    associationTypes: z
      .array(AssociationSpecWithLabelSchema)
      .meta({
        description:
          'An array of association specifications, each with a label. Each item in the array defines the type of association and includes additional metadata.',
        examples: [null],
      }),
    toObjectId: z
      .string()
      .meta({
        description:
          'The unique identifier of the target object to which associations are made. It is a string.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an object that is associated with multiple other objects, with optional context.',
    examples: [null],
  })

export type MultiAssociatedObjectWithLabel = z.infer<typeof MultiAssociatedObjectWithLabelSchema>

export const CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(MultiAssociatedObjectWithLabelSchema)
      .meta({
        description:
          'An array of objects, each representing an association with multiple labels. Each object contains details of the associated object and the labels applied to the association.',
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

export const SimplePublicObjectWithAssociationsSchema = z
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
    associations: z
      .record(z.string(), CollectionResponseAssociatedIdSchema)
      .meta({
        description: 'A map of associated object types to their corresponding associated IDs.',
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
      .meta({ description: 'The unique identifier for this CRM object.', examples: [null] }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A unique identifier for tracing the write operations on this object.',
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
          'A map of property names to their values, including historical values with timestamps.',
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
      .meta({ description: 'The URL for accessing this object.', examples: [null] })
      .exactOptional(),
    warnings: z
      .array(PublicObjectWarningSchema)
      .meta({
        description:
          'A list of warnings related to this object, each containing a category, message, and context.',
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
          'An array of SimplePublicObjectWithAssociations, each representing a CRM object along with its associated data.',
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
          'An array of SimplePublicObject items, each representing a simple public object returned in the response.',
        examples: [null],
      }),
    total: z.int32().meta({ description: 'The number of available results', examples: [null] }),
  })
  .meta({
    description:
      'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
    examples: [null],
  })

export type CollectionResponseWithTotalSimplePublicObject = z.infer<
  typeof CollectionResponseWithTotalSimplePublicObjectSchema
>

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
          "The upper bound of a range when using range-based operators like 'BETWEEN'. It is a string and is used in conjunction with the 'value' property.",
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
          "The operator that defines how the filter is applied. It is a string and can be one of several predefined values such as 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', or 'NOT_CONTAINS_TOKEN'.",
        examples: [null],
      }),
    propertyName: z
      .string()
      .meta({
        description:
          'The name of the property to filter by. It is a string that identifies which property of the CRM object the filter will apply to.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'The value to compare the property against. It is a string and is used with operators that require a single comparison value.',
        examples: [null],
      })
      .exactOptional(),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An array of strings representing multiple values to compare against the property. This is used with operators like 'IN' or 'NOT_IN' that require a list of potential matches.",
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
          'An array of Filter objects that specify the conditions for the search query. Each filter defines a property, an operator, and a value to filter the objects by.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
    examples: [null],
  })

export type FilterGroup = z.infer<typeof FilterGroupSchema>

export const LabelsBetweenObjectPairSchema = z
  .object({
    fromObjectId: z
      .string()
      .meta({
        description:
          'The unique identifier of the source object in the association. This is a string.',
        examples: [null],
      }),
    fromObjectTypeId: z
      .string()
      .meta({
        description:
          'The type identifier of the source object in the association. This is a string.',
        examples: [null],
      }),
    labels: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the labels associated with the relationship between the two objects.',
        examples: [null],
      }),
    toObjectId: z
      .string()
      .meta({
        description:
          'The unique identifier of the target object in the association. This is a string.',
        examples: [null],
      }),
    toObjectTypeId: z
      .string()
      .meta({
        description:
          'The type identifier of the target object in the association. This is a string.',
        examples: [null],
      }),
  })
  .meta({
    description: 'The relationship descriptors applicable between two object types.',
    examples: [null],
  })

export type LabelsBetweenObjectPair = z.infer<typeof LabelsBetweenObjectPairSchema>

export const PublicGdprDeleteInputSchema = z
  .object({
    idProperty: z
      .string()
      .meta({
        description:
          "An optional string property used to specify a unique property name, such as 'email', to identify the object. If the specified property value is not found, it will be added to a blocklist to prevent future use.",
        examples: [null],
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({
        description:
          'The unique identifier of the object to be deleted. This is a required string property.',
        examples: [null],
      }),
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
          'The unique identifier of the object that will be merged into the primary object. This is a string.',
        examples: [null],
      }),
    primaryObjectId: z
      .string()
      .meta({
        description:
          'The unique identifier of the primary object that will remain after the merge. This is a string.',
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
          'A string token used for pagination to retrieve results after a specific point. This is typically used to fetch the next set of results in a paginated response.',
        examples: [null],
      }),
    filterGroups: z
      .array(FilterGroupSchema)
      .meta({
        description:
          'An array of filter groups used to narrow down the search results. Each filter group contains multiple filters that are applied together.',
        examples: [null],
      }),
    limit: z
      .int32()
      .meta({
        description:
          'An integer indicating the maximum number of results to return. This helps control the size of the response.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying which properties of the CRM objects should be included in the search results.',
        examples: [null],
      }),
    query: z
      .string()
      .meta({
        description: 'A string representing a search query to match against object properties.',
        examples: [null],
      })
      .exactOptional(),
    sorts: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An array of strings specifying the sorting order of the search results. Each string represents a property name followed by a direction (e.g., 'propertyName ASC' or 'propertyName DESC').",
        examples: [null],
      }),
  })
  .meta({ description: 'Describes a search request', examples: [null] })

export type PublicObjectSearchRequest = z.infer<typeof PublicObjectSearchRequestSchema>

export const SimplePublicObjectInputSchema = z
  .object({
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An object containing key-value pairs where each key is the name of a property and the value is the property's value. Each property is represented as a string.",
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
          'An array of associations to be created between this object and other objects. Each association is defined by a PublicAssociationsForObject schema.',
        examples: [null],
      }),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of property names to their values, representing the attributes of the CRM object to be created. Each property is a string.',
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

export const getCrmObjects202609PartnerClientsHandler = defineHandler({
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

export const postCrmObjects202609PartnerClientsHandler = defineHandler({
  json: SimplePublicObjectInputForCreateSchema,
  response: SimplePublicObjectSchema,
})

export const postCrmObjects202609PartnerClientsBatchArchiveHandler = defineHandler({
  json: BatchInputSimplePublicObjectIdSchema,
})

export const postCrmObjects202609PartnerClientsBatchCreateHandler = defineHandler({
  json: BatchInputSimplePublicObjectBatchInputForCreateSchema,
  response: z.union([
    BatchResponseSimplePublicObjectSchema,
    BatchResponseSimplePublicObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609PartnerClientsBatchReadHandler = defineHandler({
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

export const postCrmObjects202609PartnerClientsBatchUpdateHandler = defineHandler({
  json: BatchInputSimplePublicObjectBatchInputSchema,
  response: z.union([
    BatchResponseSimplePublicObjectSchema,
    BatchResponseSimplePublicObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609PartnerClientsBatchUpsertHandler = defineHandler({
  json: BatchInputSimplePublicObjectBatchInputUpsertSchema,
  response: z.union([
    BatchResponseSimplePublicUpsertObjectSchema,
    BatchResponseSimplePublicUpsertObjectWithErrorsSchema,
  ]),
})

export const postCrmObjects202609PartnerClientsGdprDeleteHandler = defineHandler({
  json: PublicGdprDeleteInputSchema,
})

export const postCrmObjects202609PartnerClientsMergeHandler = defineHandler({
  json: PublicMergeInputSchema,
  response: SimplePublicObjectSchema,
})

export const postCrmObjects202609PartnerClientsSearchHandler = defineHandler({
  json: PublicObjectSearchRequestSchema,
  response: CollectionResponseWithTotalSimplePublicObjectSchema,
})

export const getCrmObjects202609PartnerClientsPartnerClientIdHandler = defineHandler({
  param: z.object({
    partnerClientId: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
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

export const deleteCrmObjects202609PartnerClientsPartnerClientIdHandler = defineHandler({
  param: z.object({
    partnerClientId: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
  }),
})

export const patchCrmObjects202609PartnerClientsPartnerClientIdHandler = defineHandler({
  param: z.object({
    partnerClientId: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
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

export const getCrmObjects202609PartnerClientsPartnerClientIdAssociationsToObjectTypeHandler =
  defineHandler({
    param: z.object({
      partnerClientId: z
        .string()
        .regex(/.+/)
        .meta({ examples: [null] }),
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
