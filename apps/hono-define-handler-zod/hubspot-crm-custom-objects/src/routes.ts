import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
  .meta({ examples: [null] })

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

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({ examples: [null] })

export type Paging = z.infer<typeof PagingSchema>

export const AssociatedIdSchema = z
  .object({
    id: z.string().meta({ description: 'The ID for the association type.', examples: [null] }),
    type: z
      .string()
      .meta({ description: 'The type of associations.', examples: ['deal_to_contact'] }),
  })
  .meta({ description: 'Contains the id and type of an association', examples: [null] })

export type AssociatedId = z.infer<typeof AssociatedIdSchema>

export const CollectionResponseAssociatedIdSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z.array(AssociatedIdSchema).meta({ examples: [null] }),
  })
  .meta({ examples: [null] })

export type CollectionResponseAssociatedId = z.infer<typeof CollectionResponseAssociatedIdSchema>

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
        description: 'An identifier used for tracing the write request for the object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(
        z.string(),
        z
          .string()
          .nullable()
          .meta({ examples: [null] }),
      )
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
      .meta({ description: 'The URL associated with the object.', examples: [null] })
      .exactOptional(),
  })
  .meta({ description: 'A simple public object.', examples: [null] })

export type SimplePublicObject = z.infer<typeof SimplePublicObjectSchema>

export const CollectionResponseWithTotalSimplePublicObjectSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z.array(SimplePublicObjectSchema).meta({ examples: [null] }),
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

export const LabelsBetweenObjectPairSchema = z
  .object({
    fromObjectId: z
      .string()
      .meta({ description: 'Source unique ID of the object.', examples: [null] }),
    fromObjectTypeId: z.string().meta({ description: 'Source object type.', examples: [null] }),
    labels: z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }),
    toObjectId: z
      .string()
      .meta({ description: 'Target unique ID of the object.', examples: [null] }),
    toObjectTypeId: z.string().meta({ description: 'Target object type.', examples: [null] }),
  })
  .meta({
    description: 'The relationship descriptors applicable between two object types.',
    examples: [null],
  })

export type LabelsBetweenObjectPair = z.infer<typeof LabelsBetweenObjectPairSchema>

export const PublicObjectIdSchema = z
  .object({
    id: z.string().meta({ description: 'The unique ID of the object.', examples: [null] }),
  })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })

export type PublicObjectId = z.infer<typeof PublicObjectIdSchema>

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

export const PublicAssociationsForObjectSchema = z
  .object({
    to: PublicObjectIdSchema,
    types: z.array(AssociationSpecSchema).meta({ examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicAssociationsForObject = z.infer<typeof PublicAssociationsForObjectSchema>

export const BatchResponseSimplePublicObjectSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({ examples: [null] })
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
        description: 'The total number of errors that occurred during the batch operation.',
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
    results: z.array(SimplePublicObjectSchema).meta({ examples: [null] }),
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
          'The status of the batch processing request. The expected value is "COMPLETE".',
        examples: [null],
      }),
  })
  .meta({ description: 'A public object batch response object', examples: [null] })

export type BatchResponseSimplePublicObject = z.infer<typeof BatchResponseSimplePublicObjectSchema>

export const FilterSchema = z
  .object({
    highValue: z
      .string()
      .meta({
        description: 'The upper boundary value when using ranged-based filters.',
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
      .meta({ description: 'null', examples: [null] }),
    propertyName: z
      .string()
      .meta({ description: 'The name of the property to apply the filter to.', examples: [null] }),
    value: z
      .string()
      .meta({ description: 'The value to match against the property.', examples: [null] })
      .exactOptional(),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'The values to match against the property.', examples: [null] })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
    examples: [null],
  })

export type Filter = z.infer<typeof FilterSchema>

export const FilterGroupSchema = z
  .object({ filters: z.array(FilterSchema).meta({ examples: [null] }) })
  .meta({ examples: [null] })

export type FilterGroup = z.infer<typeof FilterGroupSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({ examples: [null] })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const SimplePublicObjectIdSchema = z
  .object({
    id: z.string().meta({ description: 'The unique ID of the object.', examples: ['430001'] }),
  })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })

export type SimplePublicObjectId = z.infer<typeof SimplePublicObjectIdSchema>

export const BatchReadInputSimplePublicObjectIdSchema = z
  .object({
    idProperty: z
      .string()
      .meta({
        description:
          'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
        examples: [null],
      })
      .exactOptional(),
    inputs: z.array(SimplePublicObjectIdSchema).meta({ examples: [null] }),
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

export const SimplePublicUpsertObjectSchema = z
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
    new: z.boolean().meta({ description: 'Whether the property is new.', examples: [null] }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'An identifier used for tracing the write request for the object.',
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
      .meta({ description: 'The URL associated with the object.', examples: [null] })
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
        description: 'The timestamp when the batch process was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({ examples: [null] })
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
        description: 'The total number of errors that occurred during the operation.',
        examples: [10],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch process was initiated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z.array(SimplePublicUpsertObjectSchema).meta({ examples: [null] }),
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
          'The status of the batch processing request. The expected value is "COMPLETE".',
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

export const BatchInputSimplePublicObjectIdSchema = z
  .object({ inputs: z.array(SimplePublicObjectIdSchema).meta({ examples: [null] }) })
  .meta({ examples: [null] })

export type BatchInputSimplePublicObjectId = z.infer<typeof BatchInputSimplePublicObjectIdSchema>

export const SimplePublicObjectBatchInputUpsertSchema = z
  .object({
    id: z.string().meta({ description: 'The unique ID of the object.', examples: [null] }),
    idProperty: z
      .string()
      .meta({
        description: 'The name of a property whose values are unique for this object',
        examples: [null],
      })
      .exactOptional(),
    objectWriteTraceId: z
      .string()
      .meta({ description: 'An identifier for tracing the creation request.', examples: [null] })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Key value pairs representing the properties of the object.',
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
  .object({ inputs: z.array(SimplePublicObjectBatchInputUpsertSchema).meta({ examples: [null] }) })
  .meta({ examples: [null] })

export type BatchInputSimplePublicObjectBatchInputUpsert = z.infer<
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema
>

export const PublicDefaultAssociationSchema = z
  .object({
    associationSpec: AssociationSpecSchema,
    from: PublicObjectIdSchema,
    to: PublicObjectIdSchema,
  })
  .meta({ examples: [null] })

export type PublicDefaultAssociation = z.infer<typeof PublicDefaultAssociationSchema>

export const PublicObjectSearchRequestSchema = z
  .object({
    after: z
      .string()
      .meta({
        description: 'A paging cursor token for retrieving subsequent pages.',
        examples: [null],
      }),
    filterGroups: z
      .array(FilterGroupSchema)
      .meta({
        description: 'Up to 6 groups of filters defining additional query criteria.',
        examples: [null],
      }),
    limit: z
      .int32()
      .meta({ description: 'The maximum results to return, up to 200 objects.', examples: [null] }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'A list of property names to include in the response.',
        examples: [null],
      }),
    query: z
      .string()
      .meta({ description: 'The search query string, up to 3000 characters.', examples: [null] })
      .exactOptional(),
    sorts: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'Specifies sorting order based on object properties.',
        examples: [null],
      }),
  })
  .meta({ description: 'Describes a search request', examples: [null] })

export type PublicObjectSearchRequest = z.infer<typeof PublicObjectSearchRequestSchema>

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
      'Represents the input required to create or update a CRM object, containing an object with property names and their corresponding values.',
    examples: [null],
  })

export type SimplePublicObjectInput = z.infer<typeof SimplePublicObjectInputSchema>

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
      .meta({ examples: [null] })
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
        description: 'The total number of errors that occurred during the operation.',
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
    results: z.array(PublicDefaultAssociationSchema).meta({ examples: [null] }),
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
          'The status of the batch processing request. Can be: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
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
        description: 'An identifier used for tracing the creation or update request of the object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(
        z.string(),
        z
          .string()
          .nullable()
          .meta({ examples: [null] }),
      )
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
      .meta({
        description:
          'The URL on the API that provide direct navigation to the corresponding UI pages for the connectors.',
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
    results: z.array(SimplePublicObjectWithAssociationsSchema).meta({ examples: [null] }),
  })
  .meta({ examples: [null] })

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = z.infer<
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema
>

export const PublicMergeInputSchema = z
  .object({
    objectIdToMerge: z
      .string()
      .meta({
        description: 'The ID of the object that will be merged into the primary object.',
        examples: [null],
      }),
    primaryObjectId: z
      .string()
      .meta({
        description: 'The ID of the primary object into which another object will be merged.',
        examples: [null],
      }),
  })
  .meta({ description: 'Input data for merging two records.', examples: [null] })

export type PublicMergeInput = z.infer<typeof PublicMergeInputSchema>

export const SimplePublicObjectBatchInputSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The id to be updated. This can be the object id, or the unique property value of the idProperty property',
        examples: [null],
      }),
    idProperty: z
      .string()
      .meta({
        description: 'The name of a property whose values are unique for this object',
        examples: ['my_unique_property_name'],
      })
      .exactOptional(),
    objectWriteTraceId: z
      .string()
      .meta({ description: 'A unique identifier for tracing the request.', examples: [null] })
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
  .object({ inputs: z.array(SimplePublicObjectBatchInputSchema).meta({ examples: [null] }) })
  .meta({ examples: [null] })

export type BatchInputSimplePublicObjectBatchInput = z.infer<
  typeof BatchInputSimplePublicObjectBatchInputSchema
>

export const SimplePublicObjectBatchInputForCreateSchema = z
  .object({
    associations: z.array(PublicAssociationsForObjectSchema).meta({ examples: [null] }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'An identifier used for tracing the creation or update request of the object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Key value pairs representing the properties of the object.',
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

export const SimplePublicObjectInputForCreateSchema = z
  .object({
    associations: z.array(PublicAssociationsForObjectSchema).meta({ examples: [null] }),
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

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = z
  .object({
    inputs: z.array(SimplePublicObjectBatchInputForCreateSchema).meta({ examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchInputSimplePublicObjectBatchInputForCreate = z.infer<
  typeof BatchInputSimplePublicObjectBatchInputForCreateSchema
>

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.objects.appointments.read': 'Read appointments',
        'crm.objects.appointments.sensitive.read.v2': 'Read appointments (sensitive)',
        'crm.objects.appointments.sensitive.write.v2': 'Write appointments (sensitive)',
        'crm.objects.appointments.write': 'Write appointments',
        'crm.objects.carts.read': 'Read carts',
        'crm.objects.carts.write': 'Write cart',
        'crm.objects.commercepayments.read': 'Read commerce payments',
        'crm.objects.commercepayments.write': 'Write commerce payments',
        'crm.objects.companies.highly_sensitive.read.v2': 'View company records (highly-sensitive)',
        'crm.objects.companies.highly_sensitive.write.v2':
          'Change company records (highly-sensitive)',
        'crm.objects.companies.read': 'Create or update company records',
        'crm.objects.companies.sensitive.read.v2': 'View sensitive properties on company records',
        'crm.objects.companies.sensitive.write.v2':
          'Create or update sensitive properties on company records',
        'crm.objects.companies.write': 'View company records',
        'crm.objects.contacts.highly_sensitive.read.v2': 'View contact records (highly-sensitive)',
        'crm.objects.contacts.highly_sensitive.write.v2':
          'Change contact records (highly-sensitive)',
        'crm.objects.contacts.read': 'View contact records',
        'crm.objects.contacts.sensitive.read.v2': 'View sensitive properties on contact records',
        'crm.objects.contacts.sensitive.write.v2':
          'Create or update sensitive properties on contact records',
        'crm.objects.contacts.write': 'Create or update contact records',
        'crm.objects.courses.read': 'Read courses',
        'crm.objects.courses.write': 'Write courses',
        'crm.objects.custom.highly_sensitive.read.v2':
          'View custom object records (highly-sensitive)',
        'crm.objects.custom.highly_sensitive.write.v2':
          'Change custom object records (highly-sensitive)',
        'crm.objects.custom.read': 'View custom object records',
        'crm.objects.custom.sensitive.read.v2': 'View custom object records (sensitive)',
        'crm.objects.custom.sensitive.write.v2': 'Change custom object records (sensitive)',
        'crm.objects.custom.write': 'Change custom object records',
        'crm.objects.deals.highly_sensitive.read.v2': 'View deal records (highly-sensitive)',
        'crm.objects.deals.highly_sensitive.write.v2': 'Change deal records (highly-sensitive)',
        'crm.objects.deals.read': 'View deal records',
        'crm.objects.deals.sensitive.read.v2': 'View sensitive properties on deal records',
        'crm.objects.deals.sensitive.write.v2':
          'Create or update sensitive properties on deal records',
        'crm.objects.deals.write': 'Create or update deal records',
        'crm.objects.goals.read': 'Read access to goals',
        'crm.objects.goals.write': 'Create and update goals',
        'crm.objects.invoices.read': 'Read invoices',
        'crm.objects.invoices.write': 'Write invoices',
        'crm.objects.leads.read': 'Read lead objects',
        'crm.objects.leads.write': 'Modify lead objects',
        'crm.objects.line_items.read': 'Line Items',
        'crm.objects.line_items.write': 'Line Items',
        'crm.objects.listings.read': 'Read listings',
        'crm.objects.listings.write': 'Write listings',
        'crm.objects.orders.read': 'Read Orders',
        'crm.objects.orders.write': 'Write orders',
        'crm.objects.partner-clients.read': 'View Partner Client CRM objects',
        'crm.objects.partner-clients.write': 'Edit Partner Client CRM objects',
        'crm.objects.partner-services.read': 'View Partner Service CRM objects',
        'crm.objects.partner-services.write': 'Edit Partner Service CRM objects',
        'crm.objects.products.read': 'Read products in Products Library',
        'crm.objects.products.write': 'Write products in Products Library',
        'crm.objects.projects.highly_sensitive.read': 'Read projects (highly-sensitive)',
        'crm.objects.projects.highly_sensitive.write': 'Write projects (highly-sensitive)',
        'crm.objects.projects.read': 'Read projects',
        'crm.objects.projects.sensitive.read': 'Read projects (sensitive)',
        'crm.objects.projects.sensitive.write': 'Write projects (sensitive)',
        'crm.objects.projects.write': 'Write projects',
        'crm.objects.quotes.read': 'Quotes',
        'crm.objects.quotes.write': 'Quotes',
        'crm.objects.services.read': 'Read services',
        'crm.objects.services.write': 'Write services',
        'crm.objects.subscriptions.read': 'Read Commerce Subscriptions',
        'crm.objects.subscriptions.write': 'Write subscriptions',
        'crm.objects.users.read': 'Read User CRM objects',
        'crm.objects.users.write': 'Write User CRM objects',
        'e-commerce': 'Access to ecommerce',
        'media_bridge.read': 'Read media and media events',
        oauth: 'Basic HubSpot account information',
        tickets: 'Tickets',
        'tickets.highly_sensitive.v2': 'Tickets (highly-sensitive)',
        'tickets.sensitive.v2': 'Tickets (sensitive)',
      },
    },
  },
}
export const PrivateAppsLegacySecurityScheme = {
  type: 'apiKey',
  name: 'private-app-legacy',
  in: 'header',
}
export const PrivateAppsSecurityScheme = { type: 'apiKey', name: 'private-app', in: 'header' }

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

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
  response: BatchResponseSimplePublicObjectSchema,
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
  response: BatchResponseSimplePublicObjectSchema,
})

export const postCrmObjects202609ObjectTypeBatchUpdateHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: BatchInputSimplePublicObjectBatchInputSchema,
  response: BatchResponseSimplePublicObjectSchema,
})

export const postCrmObjects202609ObjectTypeBatchUpsertHandler = defineHandler({
  param: z.object({ objectType: z.string().meta({ examples: [null] }) }),
  json: BatchInputSimplePublicObjectBatchInputUpsertSchema,
  response: BatchResponseSimplePublicUpsertObjectSchema,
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
