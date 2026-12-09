import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const HubDbTableRowBatchCloneRequestSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the row to be cloned.', examples: [null] }),
    name: z
      .string()
      .meta({ description: 'The name for the cloned row.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type HubDbTableRowBatchCloneRequest = z.infer<typeof HubDbTableRowBatchCloneRequestSchema>

export const BatchInputHubDbTableRowBatchCloneRequestSchema = z
  .object({
    inputs: z
      .array(HubDbTableRowBatchCloneRequestSchema)
      .meta({
        description:
          'An array of HubDbTableRowBatchCloneRequest objects, each specifying the details of a row to be cloned. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputHubDbTableRowBatchCloneRequest = z.infer<
  typeof BatchInputHubDbTableRowBatchCloneRequestSchema
>

export const VariantSchema = z.object({}).meta({ examples: [null] })

export type Variant = z.infer<typeof VariantSchema>

export const HubDbTableRowV3BatchUpdateRequestSchema = z
  .object({
    childTableId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Specifies the value for the column child table id', examples: [null] }),
    displayIndex: z
      .int32()
      .meta({
        description: 'The index position for displaying the row within the table.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The id of the table row', examples: [null] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
        examples: [null],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
        examples: [null],
      })
      .exactOptional(),
    values: z
      .record(z.string(), VariantSchema)
      .meta({
        description: 'List of key value pairs with the column name and column value',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type HubDbTableRowV3BatchUpdateRequest = z.infer<
  typeof HubDbTableRowV3BatchUpdateRequestSchema
>

export const BatchInputHubDbTableRowV3BatchUpdateRequestSchema = z
  .object({
    inputs: z
      .array(HubDbTableRowV3BatchUpdateRequestSchema)
      .meta({
        description:
          'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputHubDbTableRowV3BatchUpdateRequest = z.infer<
  typeof BatchInputHubDbTableRowV3BatchUpdateRequestSchema
>

export const HubDbTableRowV3RequestSchema = z
  .object({
    childTableId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Specifies the value for the column child table id', examples: [null] }),
    displayIndex: z
      .int32()
      .meta({
        description: 'The index position for displaying the row within the table.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description:
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
        examples: [null],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
        examples: [null],
      })
      .exactOptional(),
    values: z
      .record(z.string(), VariantSchema)
      .meta({
        description: 'List of key value pairs with the column name and column value',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type HubDbTableRowV3Request = z.infer<typeof HubDbTableRowV3RequestSchema>

export const BatchInputHubDbTableRowV3RequestSchema = z
  .object({
    inputs: z
      .array(HubDbTableRowV3RequestSchema)
      .meta({
        description:
          'An array of HubDbTableRowV3Request objects, each representing a row to be created. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputHubDbTableRowV3Request = z.infer<
  typeof BatchInputHubDbTableRowV3RequestSchema
>

export const BatchInputStringSchema = z
  .object({
    inputs: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the batch input values. Each item in the array is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputString = z.infer<typeof BatchInputStringSchema>

export const HubDbTableRowV3Schema = z
  .object({
    childTableId: z
      .string()
      .meta({ description: 'Specifies the value for the column child table id', examples: [null] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp at which the row is created', examples: [null] }),
    id: z.string().meta({ description: 'The id of the table row', examples: [null] }),
    name: z
      .string()
      .meta({
        description:
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
        examples: [null],
      }),
    path: z
      .string()
      .meta({
        description:
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
        examples: [null],
      }),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp indicating when the row was last published, in date-time format.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp at which the row is updated last time', examples: [null] }),
    values: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description: 'List of key value pairs with the column name and column value',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type HubDbTableRowV3 = z.infer<typeof HubDbTableRowV3Schema>

export const BatchResponseHubDbTableRowV3Schema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the batch processing was completed.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A collection of related links associated with the batch response.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the batch request was made.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(HubDbTableRowV3Schema)
      .meta({
        description:
          'An array of HubDbTableRowV3 objects representing the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the batch processing began.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseHubDbTableRowV3 = z.infer<typeof BatchResponseHubDbTableRowV3Schema>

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
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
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
      .meta({
        description:
          'Specifies the main category of the error, determining the broad area of issue.',
        examples: [null],
      }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'An object containing context-specific information pertinent to the error.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'The detailed error objects.', examples: [null] }),
    id: z
      .string()
      .meta({ description: 'The unique ID of the error instance.', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing links related to the error, such as documentation URLs or support contact pages.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({ description: 'A detailed message describing the error.', examples: [null] }),
    status: z
      .string()
      .meta({ description: 'The HTTP status code associated with the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description:
          'Identifies the subcategory of the error, providing more specific context within the main category.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponseHubDbTableRowV3WithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the batch processing was completed.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of StandardError objects detailing any errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A collection of related links associated with the batch response.',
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
        description: 'The timestamp indicating when the batch request was made.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(HubDbTableRowV3Schema)
      .meta({
        description:
          'An array of HubDbTableRowV3 objects representing the successful results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the batch processing began.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseHubDbTableRowV3WithErrors = z.infer<
  typeof BatchResponseHubDbTableRowV3WithErrorsSchema
>

export const BoundedNextPageSchema = z
  .object({
    link: z
      .string()
      .meta({
        description: 'A URL that can be used to retrieve the next set of results.',
        examples: [null],
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description: 'The offset value indicating the starting point for the next set of results.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BoundedNextPage = z.infer<typeof BoundedNextPageSchema>

export const BoundedPagingSchema = z
  .object({ next: BoundedNextPageSchema.exactOptional() })
  .meta({ examples: [null] })

export type BoundedPaging = z.infer<typeof BoundedPagingSchema>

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
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const SimpleUserSchema = z
  .object({
    email: z.string().meta({ description: 'The email address of the user.', examples: [null] }),
    firstName: z.string().meta({ description: 'The first name of the user.', examples: [null] }),
    id: z.string().meta({ description: 'The unique identifier for the user.', examples: [null] }),
    lastName: z.string().meta({ description: 'The last name of the user.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type SimpleUser = z.infer<typeof SimpleUserSchema>

export const ForeignIdSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier for the foreign ID.', examples: [null] }),
    name: z.string().meta({ description: 'Name of the foreign ID.', examples: [null] }),
    type: z.string().meta({ description: 'Type of the foreign ID.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type ForeignId = z.infer<typeof ForeignIdSchema>

export const OptionSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the option was created, in ISO 8601 format.',
        examples: [null],
      }),
    createdBy: SimpleUserSchema.exactOptional(),
    createdByUserId: z
      .int32()
      .meta({ description: 'The ID of the user who created the option.', examples: [null] })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique ID of the option.', examples: [null] }),
    label: z
      .string()
      .meta({ description: 'A user-friendly label that identifies the option.', examples: [null] }),
    name: z
      .string()
      .meta({
        description: 'An internal name assigned to the option, distinct from the label.',
        examples: [null],
      }),
    order: z
      .int32()
      .meta({
        description: 'The order in which the option appears, represented as an integer.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({
        description: 'Indicates the category or data type of the option (e.g., string, number).',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the option was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    updatedBy: SimpleUserSchema.exactOptional(),
    updatedByUserId: z
      .int32()
      .meta({ description: 'The ID of the user who last updated the option.', examples: [null] })
      .exactOptional(),
  })
  .meta({ description: 'A HubSpot property option', examples: [null] })

export type Option = z.infer<typeof OptionSchema>

export const ColumnSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the column was created.', examples: [null] })
      .exactOptional(),
    createdBy: SimpleUserSchema.exactOptional(),
    createdByUserId: z
      .int32()
      .meta({ description: 'The ID of the user who created the column.', examples: [null] })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'Indicates whether the column has been deleted.', examples: [null] }),
    description: z
      .string()
      .meta({ description: 'The description of the column.', examples: [null] }),
    foreignColumnId: z
      .int32()
      .meta({ description: 'Foreign Column id', examples: [null] })
      .exactOptional(),
    foreignIds: z
      .array(ForeignIdSchema)
      .meta({ description: 'Foreign Ids', examples: [null] })
      .exactOptional(),
    foreignIdsById: z
      .record(z.string(), ForeignIdSchema)
      .meta({ description: 'Foreign ids', examples: [null] })
      .exactOptional(),
    foreignIdsByName: z
      .record(z.string(), ForeignIdSchema)
      .meta({ description: 'Foreign ids by name', examples: [null] })
      .exactOptional(),
    foreignTableId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Foreign table id referenced', examples: [null] })
      .exactOptional(),
    id: z.string().meta({ description: 'Column Id', examples: [null] }),
    label: z.string().meta({ description: 'Label of the column', examples: [null] }),
    name: z.string().meta({ description: 'Name of the column', examples: [null] }),
    optionCount: z
      .int32()
      .meta({ description: 'Number of options available', examples: [null] })
      .exactOptional(),
    options: z
      .array(OptionSchema)
      .meta({
        description: 'Options to choose for select and multi-select columns',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .enum([
        'BOOLEAN',
        'CODE',
        'COMPOSITE',
        'CTA',
        'CURRENCY',
        'DATE',
        'DATETIME',
        'EMBED',
        'FILE',
        'FOREIGN_ID',
        'HUBSPOT_VIDEO',
        'IMAGE',
        'JSON',
        'LOCATION',
        'MULTISELECT',
        'NULL',
        'NUMBER',
        'RICHTEXT',
        'SELECT',
        'TEXT',
        'URL',
        'VIDEO',
      ])
      .meta({ description: 'Type of the column', examples: [null] }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the column was last updated.', examples: [null] })
      .exactOptional(),
    updatedBy: SimpleUserSchema.exactOptional(),
    updatedByUserId: z
      .int32()
      .meta({ description: 'The ID of the user who last updated the column.', examples: [null] })
      .exactOptional(),
    width: z
      .int32()
      .meta({ description: 'Column width for HubDB UI', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type Column = z.infer<typeof ColumnSchema>

export const HubDbTableV3Schema = z
  .object({
    allowChildTables: z
      .boolean()
      .meta({ description: 'Specifies whether child tables can be created', examples: [null] }),
    allowPublicApiAccess: z
      .boolean()
      .meta({
        description: 'Specifies whether the table can be read by public without authorization',
        examples: [null],
      }),
    columnCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of columns including deleted', examples: [null] }),
    columns: z
      .array(ColumnSchema)
      .meta({ description: 'List of columns in the table', examples: [null] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp at which the table is created', examples: [null] }),
    createdBy: SimpleUserSchema.exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'Specifies whether the table is marked as deleted.', examples: [null] }),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp indicating when the table was deleted.',
        examples: [null],
      }),
    dynamicMetaTags: z
      .record(z.string(), z.int32().meta({ examples: [null] }))
      .meta({
        description:
          'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
        examples: [null],
      }),
    enableChildTablePages: z
      .boolean()
      .meta({
        description: 'Specifies creation of multi-level dynamic pages using child tables',
        examples: [null],
      }),
    id: z.string().meta({ description: 'Id of the table', examples: [null] }),
    isOrderedManually: z
      .boolean()
      .meta({
        description: 'Indicates whether the table rows are ordered manually.',
        examples: [null],
      })
      .exactOptional(),
    label: z.string().meta({ description: 'Label of the table', examples: [null] }),
    name: z.string().meta({ description: 'Name of the table', examples: [null] }),
    published: z
      .boolean()
      .meta({
        description: 'Indicates whether the table is currently published.',
        examples: [null],
      }),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp at which the table is published recently',
        examples: [null],
      }),
    rowCount: z.int32().meta({ description: 'Number of rows in the table', examples: [null] }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp at which the table is updated recently', examples: [null] }),
    updatedBy: SimpleUserSchema.exactOptional(),
    useForPages: z
      .boolean()
      .meta({
        description: 'Specifies whether the table can be used for creation of dynamic pages',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type HubDbTableV3 = z.infer<typeof HubDbTableV3Schema>

export const CollectionResponseWithTotalHubDbTableV3Schema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(HubDbTableV3Schema)
      .meta({
        description:
          'An array of HubDbTableV3 objects, each representing the details of a HubDB table.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'An integer representing the total number of HubDB tables available.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalHubDbTableV3 = z.infer<
  typeof CollectionResponseWithTotalHubDbTableV3Schema
>

export const ColumnRequestSchema = z
  .object({
    foreignColumnId: z
      .int32()
      .meta({
        description:
          'The id of the column from another table to which the column refers/points to.',
        examples: [null],
      })
      .exactOptional(),
    foreignTableId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The id of another table to which the column refers/points to.',
        examples: [null],
      })
      .exactOptional(),
    id: z.int32().meta({ description: 'Column Id', examples: [null] }),
    label: z.string().meta({ description: 'Label of the column', examples: [null] }),
    maxNumberOfCharacters: z
      .int32()
      .meta({
        description: 'Defines the maximum number of characters allowed in the column.',
        examples: [null],
      })
      .exactOptional(),
    maxNumberOfOptions: z
      .int32()
      .meta({
        description:
          'Specifies the maximum number of options that can be set for select and multi-select columns.',
        examples: [null],
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the column', examples: [null] }),
    options: z
      .array(OptionSchema)
      .meta({
        description: 'Options to choose for select and multi-select columns',
        examples: [null],
      }),
    type: z
      .enum([
        'BOOLEAN',
        'CODE',
        'COMPOSITE',
        'CTA',
        'CURRENCY',
        'DATE',
        'DATETIME',
        'EMBED',
        'FILE',
        'FOREIGN_ID',
        'HUBSPOT_VIDEO',
        'IMAGE',
        'JSON',
        'LOCATION',
        'MULTISELECT',
        'NULL',
        'NUMBER',
        'RICHTEXT',
        'SELECT',
        'TEXT',
        'URL',
        'VIDEO',
      ])
      .meta({ description: 'Type of the column', examples: [null] }),
  })
  .meta({ examples: [null] })

export type ColumnRequest = z.infer<typeof ColumnRequestSchema>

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

export const HubDbTableCloneRequestSchema = z
  .object({
    copyRows: z
      .boolean()
      .meta({ description: 'Specifies whether to copy the rows during clone', examples: [null] }),
    isHubspotDefined: z
      .boolean()
      .meta({
        description: 'Indicates whether the table is defined by HubSpot.',
        examples: [null],
      }),
    newLabel: z
      .string()
      .meta({ description: 'The new label for the cloned table', examples: [null] })
      .exactOptional(),
    newName: z
      .string()
      .meta({ description: 'The new name for the cloned table', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type HubDbTableCloneRequest = z.infer<typeof HubDbTableCloneRequestSchema>

export const HubDbTableV3RequestSchema = z
  .object({
    allowChildTables: z
      .boolean()
      .meta({ description: 'Specifies whether child tables can be created', examples: [null] }),
    allowPublicApiAccess: z
      .boolean()
      .meta({
        description: 'Specifies whether the table can be read by public without authorization',
        examples: [null],
      }),
    columns: z
      .array(ColumnRequestSchema)
      .meta({ description: 'List of columns in the table', examples: [null] }),
    dynamicMetaTags: z
      .record(z.string(), z.int32().meta({ examples: [null] }))
      .meta({
        description:
          'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
        examples: [null],
      }),
    enableChildTablePages: z
      .boolean()
      .meta({
        description: 'Specifies creation of multi-level dynamic pages using child tables',
        examples: [null],
      }),
    label: z.string().meta({ description: 'Label of the table', examples: [null] }),
    name: z.string().meta({ description: 'Name of the table', examples: [null] }),
    useForPages: z
      .boolean()
      .meta({
        description: 'Specifies whether the table can be used for creation of dynamic pages',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type HubDbTableV3Request = z.infer<typeof HubDbTableV3RequestSchema>

export const ImportResultSchema = z
  .object({
    duplicateRows: z
      .int32()
      .meta({ description: 'Specifies number of duplicate rows', examples: [null] }),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'List of errors during import', examples: [null] }),
    rowLimitExceeded: z
      .boolean()
      .meta({
        description: 'Specifies whether row limit exceeded during import',
        examples: [null],
      }),
    rowsImported: z
      .int32()
      .meta({ description: 'Specifies number of rows imported', examples: [null] }),
  })
  .meta({ examples: [null] })

export type ImportResult = z.infer<typeof ImportResultSchema>

export const RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema = z
  .object({
    paging: BoundedPagingSchema.exactOptional(),
    results: z
      .array(HubDbTableRowV3Schema)
      .meta({
        description:
          'An array containing the HubDb table rows wrapped in a HubDbTableRowV3Wrapper object.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'The total number of rows available in the collection.',
        examples: [null],
      }),
    type: z
      .literal('RANDOM_ACCESS')
      .default('RANDOM_ACCESS')
      .meta({
        description: "Indicates the type of response, which is 'RANDOM_ACCESS' by default.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type RandomAccessCollectionResponseWithTotalHubDbTableRowV3 = z.infer<
  typeof RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema
>

export const StreamingCollectionResponseWithTotalHubDbTableRowV3Schema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(HubDbTableRowV3Schema)
      .meta({
        description:
          'An array containing the HubDB table rows returned in the current response. Each item is a HubDbTableRowV3Wrapper object.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'The total number of rows available in the collection.',
        examples: [null],
      }),
    type: z
      .literal('STREAMING')
      .default('STREAMING')
      .meta({
        description: "Indicates the type of response, which is 'STREAMING' by default.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type StreamingCollectionResponseWithTotalHubDbTableRowV3 = z.infer<
  typeof StreamingCollectionResponseWithTotalHubDbTableRowV3Schema
>

export const UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema = z
  .xor([
    RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema,
    StreamingCollectionResponseWithTotalHubDbTableRowV3Schema,
  ])
  .meta({ examples: [null] })

export type UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3 = z.infer<
  typeof UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        hubdb: '',
        'hubdb.rows.read': '',
        'hubdb.rows.write': '',
        'hubdb.tables.publish': '',
        'hubdb.tables.read': '',
        'hubdb.tables.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    hubdb: { developer: true },
    'hubdb.rows.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.rows.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.tables.publish': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.tables.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.tables.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCmsHubdb202609TablesHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    contentType: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    isGetLocalizedSchema: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalHubDbTableV3Schema,
})

export const postCmsHubdb202609TablesHandler = defineHandler({
  json: HubDbTableV3RequestSchema,
  response: HubDbTableV3Schema,
})

export const getCmsHubdb202609TablesDraftHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    contentType: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    isGetLocalizedSchema: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalHubDbTableV3Schema,
})

export const getCmsHubdb202609TablesTableIdOrNameHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    includeForeignIds: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    isGetLocalizedSchema: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: HubDbTableV3Schema,
})

export const deleteCmsHubdb202609TablesTableIdOrNameHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
})

export const getCmsHubdb202609TablesTableIdOrNameDraftHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    includeForeignIds: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    isGetLocalizedSchema: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: HubDbTableV3Schema,
})

export const patchCmsHubdb202609TablesTableIdOrNameDraftHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    includeForeignIds: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    isGetLocalizedSchema: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: HubDbTableV3RequestSchema,
  response: HubDbTableV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameDraftCloneHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  json: HubDbTableCloneRequestSchema,
  response: HubDbTableV3Schema,
})

export const getCmsHubdb202609TablesTableIdOrNameDraftExportHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  query: z.object({
    format: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})

export const postCmsHubdb202609TablesTableIdOrNameDraftImportHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  form: z
    .object({
      config: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      file: z
        .file()
        .meta({ examples: [null] })
        .exactOptional(),
    })
    .meta({ examples: [null] }),
  response: ImportResultSchema,
})

export const postCmsHubdb202609TablesTableIdOrNameDraftPublishHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  query: z.object({
    includeForeignIds: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: HubDbTableV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameDraftResetHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  query: z.object({
    includeForeignIds: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: HubDbTableV3Schema,
})

export const getCmsHubdb202609TablesTableIdOrNameExportHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  query: z.object({
    format: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})

export const getCmsHubdb202609TablesTableIdOrNameRowsHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  json: HubDbTableRowV3RequestSchema,
  response: HubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsBatchReadHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  json: BatchInputStringSchema,
  response: z.union([
    BatchResponseHubDbTableRowV3Schema,
    BatchResponseHubDbTableRowV3WithErrorsSchema,
  ]),
})

export const getCmsHubdb202609TablesTableIdOrNameRowsDraftHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  json: BatchInputHubDbTableRowBatchCloneRequestSchema,
  response: BatchResponseHubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  json: BatchInputHubDbTableRowV3RequestSchema,
  response: z.union([
    BatchResponseHubDbTableRowV3Schema,
    BatchResponseHubDbTableRowV3WithErrorsSchema,
  ]),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  json: BatchInputStringSchema,
  response: BatchResponseHubDbTableRowV3WithErrorsSchema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  json: BatchInputStringSchema,
  response: z.union([
    BatchResponseHubDbTableRowV3Schema,
    BatchResponseHubDbTableRowV3WithErrorsSchema,
  ]),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  json: BatchInputHubDbTableRowV3BatchUpdateRequestSchema,
  response: z.union([
    BatchResponseHubDbTableRowV3Schema,
    BatchResponseHubDbTableRowV3WithErrorsSchema,
  ]),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  json: BatchInputHubDbTableRowV3BatchUpdateRequestSchema,
  response: z.union([
    BatchResponseHubDbTableRowV3Schema,
    BatchResponseHubDbTableRowV3WithErrorsSchema,
  ]),
})

export const getCmsHubdb202609TablesTableIdOrNameRowsRowIdHandler = defineHandler({
  param: z.object({
    rowId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
    tableIdOrName: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: HubDbTableRowV3Schema,
})

export const getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: z.object({
    rowId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
    tableIdOrName: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: HubDbTableRowV3Schema,
})

export const putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: z.object({
    rowId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
    tableIdOrName: z.string().meta({ examples: [null] }),
  }),
  json: HubDbTableRowV3RequestSchema,
  response: HubDbTableRowV3Schema,
})

export const deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: z.object({
    rowId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
    tableIdOrName: z.string().meta({ examples: [null] }),
  }),
})

export const patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: z.object({
    rowId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
    tableIdOrName: z.string().meta({ examples: [null] }),
  }),
  json: HubDbTableRowV3RequestSchema,
  response: HubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneHandler = defineHandler({
  param: z.object({
    rowId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
    tableIdOrName: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    name: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: HubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameUnpublishHandler = defineHandler({
  param: z.object({ tableIdOrName: z.string().meta({ examples: [null] }) }),
  query: z.object({
    includeForeignIds: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: HubDbTableV3Schema,
})

export const deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdHandler = defineHandler({
  param: z.object({
    tableIdOrName: z.string().meta({ examples: [null] }),
    versionId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})
