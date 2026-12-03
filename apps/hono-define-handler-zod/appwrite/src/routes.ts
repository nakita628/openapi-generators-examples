import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AnySchema = z.any().meta({ description: 'Any', examples: [[]] })

export type Any = z.infer<typeof AnySchema>

export const ErrorSchema = z
  .object({
    message: z.string().meta({ description: 'Error message.' }),
    code: z.string().meta({ description: 'Error code.' }),
    type: z
      .string()
      .meta({
        description:
          'Error type. You can learn more about all the error types at https://appwrite.io/docs/error-codes#errorTypes',
      }),
    version: z.string().meta({ description: 'Server version number.' }),
  })
  .meta({
    description: 'Error',
    examples: [{ message: 'Not found', code: '404', type: 'not_found', version: '1.0' }],
  })

export type Error = z.infer<typeof ErrorSchema>

export const DocumentSchema = z
  .looseObject({
    $id: z.string().meta({ description: 'Document ID.' }),
    $sequence: z
      .int32()
      .meta({ description: 'Document automatically incrementing ID.', readOnly: true }),
    $collectionId: z.string().meta({ description: 'Collection ID.', readOnly: true }),
    $databaseId: z.string().meta({ description: 'Database ID.', readOnly: true }),
    $createdAt: z.string().meta({ description: 'Document creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Document update date in ISO 8601 format.' }),
    $permissions: z
      .array(z.string())
      .meta({
        description:
          'Document permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
  })
  .meta({
    description: 'Document',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $sequence: 1,
        $collectionId: '5e5ea5c15117e',
        $databaseId: '5e5ea5c15117e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        $permissions: ['read("any")'],
        username: 'john.doe',
        email: 'john.doe@example.com',
        fullName: 'John Doe',
        age: 30,
        isAdmin: false,
      },
    ],
  })

export type Document = z.infer<typeof DocumentSchema>

export const DocumentListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of documents documents that matched your query.' }),
    documents: z.array(DocumentSchema).meta({ description: 'List of documents.' }),
  })
  .meta({ description: 'Documents List', examples: [{ total: 5, documents: '' }] })

export type DocumentList = z.infer<typeof DocumentListSchema>

export const AttributeBooleanSchema = z
  .object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    type: z.string().meta({ description: 'Attribute type.' }),
    status: z
      .string()
      .meta({
        description:
          'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      }),
    error: z
      .string()
      .meta({
        description:
          'Error message. Displays error generated on failure of creating or deleting an attribute.',
      }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    array: z.boolean().nullable().meta({ description: 'Is attribute an array?' }).exactOptional(),
    $createdAt: z.string().meta({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Attribute update date in ISO 8601 format.' }),
    default: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'AttributeBoolean',
    examples: [
      {
        key: 'isEnabled',
        type: 'boolean',
        status: 'available',
        error: 'string',
        required: true,
        array: false,
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        default: false,
      },
    ],
  })

export type AttributeBoolean = z.infer<typeof AttributeBooleanSchema>

export const AttributeIntegerSchema = z
  .object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    type: z.string().meta({ description: 'Attribute type.' }),
    status: z
      .string()
      .meta({
        description:
          'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      }),
    error: z
      .string()
      .meta({
        description:
          'Error message. Displays error generated on failure of creating or deleting an attribute.',
      }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    array: z.boolean().nullable().meta({ description: 'Is attribute an array?' }).exactOptional(),
    $createdAt: z.string().meta({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Attribute update date in ISO 8601 format.' }),
    min: z
      .int32()
      .nullable()
      .meta({ description: 'Minimum value to enforce for new documents.' })
      .exactOptional(),
    max: z
      .int32()
      .nullable()
      .meta({ description: 'Maximum value to enforce for new documents.' })
      .exactOptional(),
    default: z
      .int32()
      .nullable()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'AttributeInteger',
    examples: [
      {
        key: 'count',
        type: 'integer',
        status: 'available',
        error: 'string',
        required: true,
        array: false,
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        min: 1,
        max: 10,
        default: 10,
      },
    ],
  })

export type AttributeInteger = z.infer<typeof AttributeIntegerSchema>

export const AttributeFloatSchema = z
  .object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    type: z.string().meta({ description: 'Attribute type.' }),
    status: z
      .string()
      .meta({
        description:
          'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      }),
    error: z
      .string()
      .meta({
        description:
          'Error message. Displays error generated on failure of creating or deleting an attribute.',
      }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    array: z.boolean().nullable().meta({ description: 'Is attribute an array?' }).exactOptional(),
    $createdAt: z.string().meta({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Attribute update date in ISO 8601 format.' }),
    min: z
      .number()
      .nullable()
      .meta({ description: 'Minimum value to enforce for new documents.' })
      .exactOptional(),
    max: z
      .number()
      .nullable()
      .meta({ description: 'Maximum value to enforce for new documents.' })
      .exactOptional(),
    default: z
      .number()
      .nullable()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'AttributeFloat',
    examples: [
      {
        key: 'percentageCompleted',
        type: 'double',
        status: 'available',
        error: 'string',
        required: true,
        array: false,
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        min: 1.5,
        max: 10.5,
        default: 2.5,
      },
    ],
  })

export type AttributeFloat = z.infer<typeof AttributeFloatSchema>

export const AttributeEmailSchema = z
  .object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    type: z.string().meta({ description: 'Attribute type.' }),
    status: z
      .string()
      .meta({
        description:
          'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      }),
    error: z
      .string()
      .meta({
        description:
          'Error message. Displays error generated on failure of creating or deleting an attribute.',
      }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    array: z.boolean().nullable().meta({ description: 'Is attribute an array?' }).exactOptional(),
    $createdAt: z.string().meta({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Attribute update date in ISO 8601 format.' }),
    format: z.string().meta({ description: 'String format.' }),
    default: z
      .string()
      .nullable()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'AttributeEmail',
    examples: [
      {
        key: 'userEmail',
        type: 'string',
        status: 'available',
        error: 'string',
        required: true,
        array: false,
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        format: 'email',
        default: 'default@example.com',
      },
    ],
  })

export type AttributeEmail = z.infer<typeof AttributeEmailSchema>

export const AttributeEnumSchema = z
  .object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    type: z.string().meta({ description: 'Attribute type.' }),
    status: z
      .string()
      .meta({
        description:
          'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      }),
    error: z
      .string()
      .meta({
        description:
          'Error message. Displays error generated on failure of creating or deleting an attribute.',
      }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    array: z.boolean().nullable().meta({ description: 'Is attribute an array?' }).exactOptional(),
    $createdAt: z.string().meta({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Attribute update date in ISO 8601 format.' }),
    elements: z.array(z.string()).meta({ description: 'Array of elements in enumerated type.' }),
    format: z.string().meta({ description: 'String format.' }),
    default: z
      .string()
      .nullable()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'AttributeEnum',
    examples: [
      {
        key: 'status',
        type: 'string',
        status: 'available',
        error: 'string',
        required: true,
        array: false,
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        elements: 'element',
        format: 'enum',
        default: 'element',
      },
    ],
  })

export type AttributeEnum = z.infer<typeof AttributeEnumSchema>

export const AttributeUrlSchema = z
  .object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    type: z.string().meta({ description: 'Attribute type.' }),
    status: z
      .string()
      .meta({
        description:
          'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      }),
    error: z
      .string()
      .meta({
        description:
          'Error message. Displays error generated on failure of creating or deleting an attribute.',
      }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    array: z.boolean().nullable().meta({ description: 'Is attribute an array?' }).exactOptional(),
    $createdAt: z.string().meta({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Attribute update date in ISO 8601 format.' }),
    format: z.string().meta({ description: 'String format.' }),
    default: z
      .string()
      .nullable()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'AttributeURL',
    examples: [
      {
        key: 'githubUrl',
        type: 'string',
        status: 'available',
        error: 'string',
        required: true,
        array: false,
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        format: 'url',
        default: 'http://example.com',
      },
    ],
  })

export type AttributeUrl = z.infer<typeof AttributeUrlSchema>

export const AttributeIpSchema = z
  .object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    type: z.string().meta({ description: 'Attribute type.' }),
    status: z
      .string()
      .meta({
        description:
          'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      }),
    error: z
      .string()
      .meta({
        description:
          'Error message. Displays error generated on failure of creating or deleting an attribute.',
      }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    array: z.boolean().nullable().meta({ description: 'Is attribute an array?' }).exactOptional(),
    $createdAt: z.string().meta({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Attribute update date in ISO 8601 format.' }),
    format: z.string().meta({ description: 'String format.' }),
    default: z
      .string()
      .nullable()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'AttributeIP',
    examples: [
      {
        key: 'ipAddress',
        type: 'string',
        status: 'available',
        error: 'string',
        required: true,
        array: false,
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        format: 'ip',
        default: '192.0.2.0',
      },
    ],
  })

export type AttributeIp = z.infer<typeof AttributeIpSchema>

export const AttributeDatetimeSchema = z
  .object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    type: z.string().meta({ description: 'Attribute type.' }),
    status: z
      .string()
      .meta({
        description:
          'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      }),
    error: z
      .string()
      .meta({
        description:
          'Error message. Displays error generated on failure of creating or deleting an attribute.',
      }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    array: z.boolean().nullable().meta({ description: 'Is attribute an array?' }).exactOptional(),
    $createdAt: z.string().meta({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Attribute update date in ISO 8601 format.' }),
    format: z.string().meta({ description: 'ISO 8601 format.' }),
    default: z
      .string()
      .nullable()
      .meta({ description: 'Default value for attribute when not provided. Only null is optional' })
      .exactOptional(),
  })
  .meta({
    description: 'AttributeDatetime',
    examples: [
      {
        key: 'birthDay',
        type: 'datetime',
        status: 'available',
        error: 'string',
        required: true,
        array: false,
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        format: 'datetime',
        default: '2020-10-15T06:38:00.000+00:00',
      },
    ],
  })

export type AttributeDatetime = z.infer<typeof AttributeDatetimeSchema>

export const AttributeRelationshipSchema = z
  .object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    type: z.string().meta({ description: 'Attribute type.' }),
    status: z
      .string()
      .meta({
        description:
          'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      }),
    error: z
      .string()
      .meta({
        description:
          'Error message. Displays error generated on failure of creating or deleting an attribute.',
      }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    array: z.boolean().nullable().meta({ description: 'Is attribute an array?' }).exactOptional(),
    $createdAt: z.string().meta({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Attribute update date in ISO 8601 format.' }),
    relatedCollection: z.string().meta({ description: 'The ID of the related collection.' }),
    relationType: z.string().meta({ description: 'The type of the relationship.' }),
    twoWay: z.boolean().meta({ description: 'Is the relationship two-way?' }),
    twoWayKey: z.string().meta({ description: 'The key of the two-way relationship.' }),
    onDelete: z
      .string()
      .meta({ description: 'How deleting the parent document will propagate to child documents.' }),
    side: z
      .string()
      .meta({ description: 'Whether this is the parent or child side of the relationship' }),
  })
  .meta({
    description: 'AttributeRelationship',
    examples: [
      {
        key: 'fullName',
        type: 'string',
        status: 'available',
        error: 'string',
        required: true,
        array: false,
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        relatedCollection: 'collection',
        relationType: 'oneToOne|oneToMany|manyToOne|manyToMany',
        twoWay: false,
        twoWayKey: 'string',
        onDelete: 'restrict|cascade|setNull',
        side: 'parent|child',
      },
    ],
  })

export type AttributeRelationship = z.infer<typeof AttributeRelationshipSchema>

export const AttributeStringSchema = z
  .object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    type: z.string().meta({ description: 'Attribute type.' }),
    status: z
      .string()
      .meta({
        description:
          'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      }),
    error: z
      .string()
      .meta({
        description:
          'Error message. Displays error generated on failure of creating or deleting an attribute.',
      }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    array: z.boolean().nullable().meta({ description: 'Is attribute an array?' }).exactOptional(),
    $createdAt: z.string().meta({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Attribute update date in ISO 8601 format.' }),
    size: z.int32().meta({ description: 'Attribute size.' }),
    default: z
      .string()
      .nullable()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
    encrypt: z
      .boolean()
      .nullable()
      .meta({ description: 'Defines whether this attribute is encrypted or not.' })
      .exactOptional(),
  })
  .meta({
    description: 'AttributeString',
    examples: [
      {
        key: 'fullName',
        type: 'string',
        status: 'available',
        error: 'string',
        required: true,
        array: false,
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        size: 128,
        default: 'default',
        encrypt: false,
      },
    ],
  })

export type AttributeString = z.infer<typeof AttributeStringSchema>

export const IndexSchema = z
  .object({
    key: z.string().meta({ description: 'Index Key.' }),
    type: z.string().meta({ description: 'Index type.' }),
    status: z
      .string()
      .meta({
        description:
          'Index status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      }),
    error: z
      .string()
      .meta({
        description:
          'Error message. Displays error generated on failure of creating or deleting an index.',
      }),
    attributes: z.array(z.string()).meta({ description: 'Index attributes.' }),
    lengths: z.array(z.int32()).meta({ description: 'Index attributes length.' }),
    orders: z.array(z.string()).nullable().meta({ description: 'Index orders.' }).exactOptional(),
    $createdAt: z.string().meta({ description: 'Index creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Index update date in ISO 8601 format.' }),
  })
  .meta({
    description: 'Index',
    examples: [
      {
        key: 'index1',
        type: 'primary',
        status: 'available',
        error: 'string',
        attributes: [],
        lengths: [],
        orders: [],
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
      },
    ],
  })

export type Index = z.infer<typeof IndexSchema>

export const CollectionSchema = z
  .object({
    $id: z.string().meta({ description: 'Collection ID.' }),
    $createdAt: z.string().meta({ description: 'Collection creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Collection update date in ISO 8601 format.' }),
    $permissions: z
      .array(z.string())
      .meta({
        description:
          'Collection permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    databaseId: z.string().meta({ description: 'Database ID.' }),
    name: z.string().meta({ description: 'Collection name.' }),
    enabled: z
      .boolean()
      .meta({
        description:
          "Collection enabled. Can be 'enabled' or 'disabled'. When disabled, the collection is inaccessible to users, but remains accessible to Server SDKs using API keys.",
      }),
    documentSecurity: z
      .boolean()
      .meta({
        description:
          'Whether document-level permissions are enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    attributes: z
      .array(
        z.union([
          AttributeBooleanSchema,
          AttributeIntegerSchema,
          AttributeFloatSchema,
          AttributeEmailSchema,
          AttributeEnumSchema,
          AttributeUrlSchema,
          AttributeIpSchema,
          AttributeDatetimeSchema,
          AttributeRelationshipSchema,
          AttributeStringSchema,
        ]),
      )
      .meta({ description: 'Collection attributes.' }),
    indexes: z.array(IndexSchema).meta({ description: 'Collection indexes.' }),
  })
  .meta({
    description: 'Collection',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        $permissions: ['read("any")'],
        databaseId: '5e5ea5c16897e',
        name: 'My Collection',
        enabled: false,
        documentSecurity: true,
        attributes: {},
        indexes: {},
      },
    ],
  })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of collections documents that matched your query.' }),
    collections: z.array(CollectionSchema).meta({ description: 'List of collections.' }),
  })
  .meta({ description: 'Collections List', examples: [{ total: 5, collections: '' }] })

export type CollectionList = z.infer<typeof CollectionListSchema>

export const DatabaseSchema = z
  .object({
    $id: z.string().meta({ description: 'Database ID.' }),
    name: z.string().meta({ description: 'Database name.' }),
    $createdAt: z.string().meta({ description: 'Database creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Database update date in ISO 8601 format.' }),
    enabled: z
      .boolean()
      .meta({
        description:
          "If database is enabled. Can be 'enabled' or 'disabled'. When disabled, the database is inaccessible to users, but remains accessible to Server SDKs using API keys.",
      }),
  })
  .meta({
    description: 'Database',
    examples: [
      {
        $id: '5e5ea5c16897e',
        name: 'My Database',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        enabled: false,
      },
    ],
  })

export type Database = z.infer<typeof DatabaseSchema>

export const DatabaseListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of databases documents that matched your query.' }),
    databases: z.array(DatabaseSchema).meta({ description: 'List of databases.' }),
  })
  .meta({ description: 'Databases List', examples: [{ total: 5, databases: '' }] })

export type DatabaseList = z.infer<typeof DatabaseListSchema>

export const IndexListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of indexes documents that matched your query.' }),
    indexes: z.array(IndexSchema).meta({ description: 'List of indexes.' }),
  })
  .meta({ description: 'Indexes List', examples: [{ total: 5, indexes: '' }] })

export type IndexList = z.infer<typeof IndexListSchema>

export const AlgoArgon2Schema = z
  .object({
    type: z.string().meta({ description: 'Algo type.' }),
    memoryCost: z.int32().meta({ description: 'Memory used to compute hash.' }),
    timeCost: z.int32().meta({ description: 'Amount of time consumed to compute hash' }),
    threads: z.int32().meta({ description: 'Number of threads used to compute hash.' }),
  })
  .meta({
    description: 'AlgoArgon2',
    examples: [{ type: 'argon2', memoryCost: 65536, timeCost: 4, threads: 3 }],
  })

export type AlgoArgon2 = z.infer<typeof AlgoArgon2Schema>

export const AlgoScryptSchema = z
  .object({
    type: z.string().meta({ description: 'Algo type.' }),
    costCpu: z.int32().meta({ description: 'CPU complexity of computed hash.' }),
    costMemory: z.int32().meta({ description: 'Memory complexity of computed hash.' }),
    costParallel: z.int32().meta({ description: 'Parallelization of computed hash.' }),
    length: z.int32().meta({ description: 'Length used to compute hash.' }),
  })
  .meta({
    description: 'AlgoScrypt',
    examples: [{ type: 'scrypt', costCpu: 8, costMemory: 14, costParallel: 1, length: 64 }],
  })

export type AlgoScrypt = z.infer<typeof AlgoScryptSchema>

export const AlgoScryptModifiedSchema = z
  .object({
    type: z.string().meta({ description: 'Algo type.' }),
    salt: z.string().meta({ description: 'Salt used to compute hash.' }),
    saltSeparator: z.string().meta({ description: 'Separator used to compute hash.' }),
    signerKey: z.string().meta({ description: 'Key used to compute hash.' }),
  })
  .meta({
    description: 'AlgoScryptModified',
    examples: [
      {
        type: 'scryptMod',
        salt: 'UxLMreBr6tYyjQ==',
        saltSeparator: 'Bw==',
        signerKey:
          'XyEKE9RcTDeLEsL/RjwPDBv/RqDl8fb3gpYEOQaPihbxf1ZAtSOHCjuAAa7Q3oHpCYhXSN9tizHgVOwn6krflQ==',
      },
    ],
  })

export type AlgoScryptModified = z.infer<typeof AlgoScryptModifiedSchema>

export const AlgoBcryptSchema = z
  .object({ type: z.string().meta({ description: 'Algo type.' }) })
  .meta({ description: 'AlgoBcrypt', examples: [{ type: 'bcrypt' }] })

export type AlgoBcrypt = z.infer<typeof AlgoBcryptSchema>

export const AlgoPhpassSchema = z
  .object({ type: z.string().meta({ description: 'Algo type.' }) })
  .meta({ description: 'AlgoPHPass', examples: [{ type: 'phpass' }] })

export type AlgoPhpass = z.infer<typeof AlgoPhpassSchema>

export const AlgoShaSchema = z
  .object({ type: z.string().meta({ description: 'Algo type.' }) })
  .meta({ description: 'AlgoSHA', examples: [{ type: 'sha' }] })

export type AlgoSha = z.infer<typeof AlgoShaSchema>

export const AlgoMd5Schema = z
  .object({ type: z.string().meta({ description: 'Algo type.' }) })
  .meta({ description: 'AlgoMD5', examples: [{ type: 'md5' }] })

export type AlgoMd5 = z.infer<typeof AlgoMd5Schema>

export const PreferencesSchema = z
  .any()
  .meta({
    description: 'Preferences',
    examples: [{ language: 'en', timezone: 'UTC', darkTheme: true }],
  })

export type Preferences = z.infer<typeof PreferencesSchema>

export const TargetSchema = z
  .object({
    $id: z.string().meta({ description: 'Target ID.' }),
    $createdAt: z.string().meta({ description: 'Target creation time in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Target update date in ISO 8601 format.' }),
    name: z.string().meta({ description: 'Target Name.' }),
    userId: z.string().meta({ description: 'User ID.' }),
    providerId: z.string().nullable().meta({ description: 'Provider ID.' }).exactOptional(),
    providerType: z
      .string()
      .meta({
        description:
          'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
      }),
    identifier: z.string().meta({ description: 'The target identifier.' }),
    expired: z.boolean().meta({ description: 'Is the target expired.' }),
  })
  .meta({
    description: 'Target',
    examples: [
      {
        $id: '259125845563242502',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        name: 'Apple iPhone 12',
        userId: '259125845563242502',
        providerId: '259125845563242502',
        providerType: 'email',
        identifier: 'token',
        expired: false,
      },
    ],
  })

export type Target = z.infer<typeof TargetSchema>

export const UserSchema = z
  .object({
    $id: z.string().meta({ description: 'User ID.' }),
    $createdAt: z.string().meta({ description: 'User creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'User update date in ISO 8601 format.' }),
    name: z.string().meta({ description: 'User name.' }),
    password: z.string().nullable().meta({ description: 'Hashed user password.' }).exactOptional(),
    hash: z
      .string()
      .nullable()
      .meta({ description: 'Password hashing algorithm.' })
      .exactOptional(),
    hashOptions: z
      .object({})
      .nullable()
      .meta({ description: 'Password hashing algorithm configuration.' })
      .exactOptional(),
    registration: z.string().meta({ description: 'User registration date in ISO 8601 format.' }),
    status: z
      .boolean()
      .meta({ description: 'User status. Pass `true` for enabled and `false` for disabled.' }),
    labels: z.array(z.string()).meta({ description: 'Labels for the user.' }),
    passwordUpdate: z.string().meta({ description: 'Password update time in ISO 8601 format.' }),
    email: z.string().meta({ description: 'User email address.' }),
    phone: z.string().meta({ description: 'User phone number in E.164 format.' }),
    emailVerification: z.boolean().meta({ description: 'Email verification status.' }),
    phoneVerification: z.boolean().meta({ description: 'Phone verification status.' }),
    mfa: z.boolean().meta({ description: 'Multi factor authentication status.' }),
    prefs: z.object({}).meta({ description: 'User preferences as a key-value object' }),
    targets: z
      .array(TargetSchema)
      .meta({
        description:
          'A user-owned message receiver. A single user may have multiple e.g. emails, phones, and a browser. Each target is registered with a single provider.',
      }),
    accessedAt: z
      .string()
      .meta({
        description:
          'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
      }),
  })
  .meta({
    description: 'User',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        name: 'John Doe',
        password:
          '$argon2id$v=19$m=2048,t=4,p=3$aUZjLnliVWRINmFNTWMudg$5S+x+7uA31xFnrHFT47yFwcJeaP0w92L/4LdgrVRXxE',
        hash: 'argon2',
        hashOptions: {},
        registration: '2020-10-15T06:38:00.000+00:00',
        status: true,
        labels: ['vip'],
        passwordUpdate: '2020-10-15T06:38:00.000+00:00',
        email: 'john@appwrite.io',
        phone: '+4930901820',
        emailVerification: true,
        phoneVerification: true,
        mfa: true,
        prefs: { theme: 'pink', timezone: 'UTC' },
        targets: [],
        accessedAt: '2020-10-15T06:38:00.000+00:00',
      },
    ],
  })

export type User = z.infer<typeof UserSchema>

export const UserListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of users documents that matched your query.' }),
    users: z.array(UserSchema).meta({ description: 'List of users.' }),
  })
  .meta({ description: 'Users List', examples: [{ total: 5, users: '' }] })

export type UserList = z.infer<typeof UserListSchema>

export const SessionSchema = z
  .object({
    $id: z.string().meta({ description: 'Session ID.' }),
    $createdAt: z.string().meta({ description: 'Session creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Session update date in ISO 8601 format.' }),
    userId: z.string().meta({ description: 'User ID.' }),
    expire: z.string().meta({ description: 'Session expiration date in ISO 8601 format.' }),
    provider: z.string().meta({ description: 'Session Provider.' }),
    providerUid: z.string().meta({ description: 'Session Provider User ID.' }),
    providerAccessToken: z.string().meta({ description: 'Session Provider Access Token.' }),
    providerAccessTokenExpiry: z
      .string()
      .meta({ description: 'The date of when the access token expires in ISO 8601 format.' }),
    providerRefreshToken: z.string().meta({ description: 'Session Provider Refresh Token.' }),
    ip: z.string().meta({ description: 'IP in use when the session was created.' }),
    osCode: z
      .string()
      .meta({
        description:
          'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
      }),
    osName: z.string().meta({ description: 'Operating system name.' }),
    osVersion: z.string().meta({ description: 'Operating system version.' }),
    clientType: z.string().meta({ description: 'Client type.' }),
    clientCode: z
      .string()
      .meta({
        description:
          'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
      }),
    clientName: z.string().meta({ description: 'Client name.' }),
    clientVersion: z.string().meta({ description: 'Client version.' }),
    clientEngine: z.string().meta({ description: 'Client engine name.' }),
    clientEngineVersion: z.string().meta({ description: 'Client engine name.' }),
    deviceName: z.string().meta({ description: 'Device name.' }),
    deviceBrand: z.string().meta({ description: 'Device brand name.' }),
    deviceModel: z.string().meta({ description: 'Device model name.' }),
    countryCode: z.string().meta({ description: 'Country two-character ISO 3166-1 alpha code.' }),
    countryName: z.string().meta({ description: 'Country name.' }),
    current: z.boolean().meta({ description: 'Returns true if this the current user session.' }),
    factors: z.array(z.string()).meta({ description: 'Returns a list of active session factors.' }),
    secret: z
      .string()
      .meta({
        description:
          'Secret used to authenticate the user. Only included if the request was made with an API key',
      }),
    mfaUpdatedAt: z
      .string()
      .meta({
        description:
          'Most recent date in ISO 8601 format when the session successfully passed MFA challenge.',
      }),
  })
  .meta({
    description: 'Session',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        userId: '5e5bb8c16897e',
        expire: '2020-10-15T06:38:00.000+00:00',
        provider: 'email',
        providerUid: 'user@example.com',
        providerAccessToken: 'MTQ0NjJkZmQ5OTM2NDE1ZTZjNGZmZjI3',
        providerAccessTokenExpiry: '2020-10-15T06:38:00.000+00:00',
        providerRefreshToken: 'MTQ0NjJkZmQ5OTM2NDE1ZTZjNGZmZjI3',
        ip: '127.0.0.1',
        osCode: 'Mac',
        osName: 'Mac',
        osVersion: 'Mac',
        clientType: 'browser',
        clientCode: 'CM',
        clientName: 'Chrome Mobile iOS',
        clientVersion: '84.0',
        clientEngine: 'WebKit',
        clientEngineVersion: '605.1.15',
        deviceName: 'smartphone',
        deviceBrand: 'Google',
        deviceModel: 'Nexus 5',
        countryCode: 'US',
        countryName: 'United States',
        current: true,
        factors: ['email'],
        secret: '5e5bb8c16897e',
        mfaUpdatedAt: '2020-10-15T06:38:00.000+00:00',
      },
    ],
  })

export type Session = z.infer<typeof SessionSchema>

export const SessionListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of sessions documents that matched your query.' }),
    sessions: z.array(SessionSchema).meta({ description: 'List of sessions.' }),
  })
  .meta({ description: 'Sessions List', examples: [{ total: 5, sessions: '' }] })

export type SessionList = z.infer<typeof SessionListSchema>

export const IdentitySchema = z
  .object({
    $id: z.string().meta({ description: 'Identity ID.' }),
    $createdAt: z.string().meta({ description: 'Identity creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Identity update date in ISO 8601 format.' }),
    userId: z.string().meta({ description: 'User ID.' }),
    provider: z.string().meta({ description: 'Identity Provider.' }),
    providerUid: z.string().meta({ description: 'ID of the User in the Identity Provider.' }),
    providerEmail: z.string().meta({ description: 'Email of the User in the Identity Provider.' }),
    providerAccessToken: z.string().meta({ description: 'Identity Provider Access Token.' }),
    providerAccessTokenExpiry: z
      .string()
      .meta({ description: 'The date of when the access token expires in ISO 8601 format.' }),
    providerRefreshToken: z.string().meta({ description: 'Identity Provider Refresh Token.' }),
  })
  .meta({
    description: 'Identity',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        userId: '5e5bb8c16897e',
        provider: 'email',
        providerUid: '5e5bb8c16897e',
        providerEmail: 'user@example.com',
        providerAccessToken: 'MTQ0NjJkZmQ5OTM2NDE1ZTZjNGZmZjI3',
        providerAccessTokenExpiry: '2020-10-15T06:38:00.000+00:00',
        providerRefreshToken: 'MTQ0NjJkZmQ5OTM2NDE1ZTZjNGZmZjI3',
      },
    ],
  })

export type Identity = z.infer<typeof IdentitySchema>

export const IdentityListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of identities documents that matched your query.' }),
    identities: z.array(IdentitySchema).meta({ description: 'List of identities.' }),
  })
  .meta({ description: 'Identities List', examples: [{ total: 5, identities: '' }] })

export type IdentityList = z.infer<typeof IdentityListSchema>

export const LogSchema = z
  .object({
    event: z.string().meta({ description: 'Event name.' }),
    userId: z.string().meta({ description: 'User ID.' }),
    userEmail: z.string().meta({ description: 'User Email.' }),
    userName: z.string().meta({ description: 'User Name.' }),
    mode: z.string().meta({ description: 'API mode when event triggered.' }),
    ip: z.string().meta({ description: 'IP session in use when the session was created.' }),
    time: z.string().meta({ description: 'Log creation date in ISO 8601 format.' }),
    osCode: z
      .string()
      .meta({
        description:
          'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
      }),
    osName: z.string().meta({ description: 'Operating system name.' }),
    osVersion: z.string().meta({ description: 'Operating system version.' }),
    clientType: z.string().meta({ description: 'Client type.' }),
    clientCode: z
      .string()
      .meta({
        description:
          'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
      }),
    clientName: z.string().meta({ description: 'Client name.' }),
    clientVersion: z.string().meta({ description: 'Client version.' }),
    clientEngine: z.string().meta({ description: 'Client engine name.' }),
    clientEngineVersion: z.string().meta({ description: 'Client engine name.' }),
    deviceName: z.string().meta({ description: 'Device name.' }),
    deviceBrand: z.string().meta({ description: 'Device brand name.' }),
    deviceModel: z.string().meta({ description: 'Device model name.' }),
    countryCode: z.string().meta({ description: 'Country two-character ISO 3166-1 alpha code.' }),
    countryName: z.string().meta({ description: 'Country name.' }),
  })
  .meta({
    description: 'Log',
    examples: [
      {
        event: 'account.sessions.create',
        userId: '610fc2f985ee0',
        userEmail: 'john@appwrite.io',
        userName: 'John Doe',
        mode: 'admin',
        ip: '127.0.0.1',
        time: '2020-10-15T06:38:00.000+00:00',
        osCode: 'Mac',
        osName: 'Mac',
        osVersion: 'Mac',
        clientType: 'browser',
        clientCode: 'CM',
        clientName: 'Chrome Mobile iOS',
        clientVersion: '84.0',
        clientEngine: 'WebKit',
        clientEngineVersion: '605.1.15',
        deviceName: 'smartphone',
        deviceBrand: 'Google',
        deviceModel: 'Nexus 5',
        countryCode: 'US',
        countryName: 'United States',
      },
    ],
  })

export type Log = z.infer<typeof LogSchema>

export const LogListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of logs documents that matched your query.' }),
    logs: z.array(LogSchema).meta({ description: 'List of logs.' }),
  })
  .meta({ description: 'Logs List', examples: [{ total: 5, logs: '' }] })

export type LogList = z.infer<typeof LogListSchema>

export const FileSchema = z
  .object({
    $id: z.string().meta({ description: 'File ID.' }),
    bucketId: z.string().meta({ description: 'Bucket ID.' }),
    $createdAt: z.string().meta({ description: 'File creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'File update date in ISO 8601 format.' }),
    $permissions: z
      .array(z.string())
      .meta({
        description:
          'File permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    name: z.string().meta({ description: 'File name.' }),
    signature: z.string().meta({ description: 'File MD5 signature.' }),
    mimeType: z.string().meta({ description: 'File mime type.' }),
    sizeOriginal: z.int32().meta({ description: 'File original size in bytes.' }),
    chunksTotal: z.int32().meta({ description: 'Total number of chunks available' }),
    chunksUploaded: z.int32().meta({ description: 'Total number of chunks uploaded' }),
  })
  .meta({
    description: 'File',
    examples: [
      {
        $id: '5e5ea5c16897e',
        bucketId: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        $permissions: ['read("any")'],
        name: 'Pink.png',
        signature: '5d529fd02b544198ae075bd57c1762bb',
        mimeType: 'image/png',
        sizeOriginal: 17890,
        chunksTotal: 17890,
        chunksUploaded: 17890,
      },
    ],
  })

export type File = z.infer<typeof FileSchema>

export const FileListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of files documents that matched your query.' }),
    files: z.array(FileSchema).meta({ description: 'List of files.' }),
  })
  .meta({ description: 'Files List', examples: [{ total: 5, files: '' }] })

export type FileList = z.infer<typeof FileListSchema>

export const BucketSchema = z
  .object({
    $id: z.string().meta({ description: 'Bucket ID.' }),
    $createdAt: z.string().meta({ description: 'Bucket creation time in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Bucket update date in ISO 8601 format.' }),
    $permissions: z
      .array(z.string())
      .meta({
        description:
          'Bucket permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    fileSecurity: z
      .boolean()
      .meta({
        description:
          'Whether file-level security is enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    name: z.string().meta({ description: 'Bucket name.' }),
    enabled: z.boolean().meta({ description: 'Bucket enabled.' }),
    maximumFileSize: z.int32().meta({ description: 'Maximum file size supported.' }),
    allowedFileExtensions: z.array(z.string()).meta({ description: 'Allowed file extensions.' }),
    compression: z
      .string()
      .meta({
        description:
          'Compression algorithm choosen for compression. Will be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd).',
      }),
    encryption: z.boolean().meta({ description: 'Bucket is encrypted.' }),
    antivirus: z.boolean().meta({ description: 'Virus scanning is enabled.' }),
  })
  .meta({
    description: 'Bucket',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        $permissions: ['read("any")'],
        fileSecurity: true,
        name: 'Documents',
        enabled: false,
        maximumFileSize: 100,
        allowedFileExtensions: ['jpg', 'png'],
        compression: 'gzip',
        encryption: false,
        antivirus: false,
      },
    ],
  })

export type Bucket = z.infer<typeof BucketSchema>

export const BucketListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of buckets documents that matched your query.' }),
    buckets: z.array(BucketSchema).meta({ description: 'List of buckets.' }),
  })
  .meta({ description: 'Buckets List', examples: [{ total: 5, buckets: '' }] })

export type BucketList = z.infer<typeof BucketListSchema>

export const ResourceTokenSchema = z
  .object({
    $id: z.string().meta({ description: 'Token ID.' }),
    $createdAt: z.string().meta({ description: 'Token creation date in ISO 8601 format.' }),
    resourceId: z.string().meta({ description: 'Resource ID.' }),
    resourceType: z.string().meta({ description: 'Resource type.' }),
    expire: z.string().meta({ description: 'Token expiration date in ISO 8601 format.' }),
    secret: z.string().meta({ description: 'JWT encoded string.' }),
    accessedAt: z
      .string()
      .meta({
        description:
          'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
      }),
  })
  .meta({
    description: 'ResourceToken',
    examples: [
      {
        $id: 'bb8ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        resourceId: '5e5ea5c168bb8:5e5ea5c168bb8',
        resourceType: 'files',
        expire: '2020-10-15T06:38:00.000+00:00',
        secret:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
        accessedAt: '2020-10-15T06:38:00.000+00:00',
      },
    ],
  })

export type ResourceToken = z.infer<typeof ResourceTokenSchema>

export const ResourceTokenListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of tokens documents that matched your query.' }),
    tokens: z.array(ResourceTokenSchema).meta({ description: 'List of tokens.' }),
  })
  .meta({ description: 'Resource Tokens List', examples: [{ total: 5, tokens: '' }] })

export type ResourceTokenList = z.infer<typeof ResourceTokenListSchema>

export const TeamSchema = z
  .object({
    $id: z.string().meta({ description: 'Team ID.' }),
    $createdAt: z.string().meta({ description: 'Team creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Team update date in ISO 8601 format.' }),
    name: z.string().meta({ description: 'Team name.' }),
    total: z.int32().meta({ description: 'Total number of team members.' }),
    prefs: z.object({}).meta({ description: 'Team preferences as a key-value object' }),
  })
  .meta({
    description: 'Team',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        name: 'VIP',
        total: 7,
        prefs: { theme: 'pink', timezone: 'UTC' },
      },
    ],
  })

export type Team = z.infer<typeof TeamSchema>

export const TeamListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of teams documents that matched your query.' }),
    teams: z.array(TeamSchema).meta({ description: 'List of teams.' }),
  })
  .meta({ description: 'Teams List', examples: [{ total: 5, teams: '' }] })

export type TeamList = z.infer<typeof TeamListSchema>

export const MembershipSchema = z
  .object({
    $id: z.string().meta({ description: 'Membership ID.' }),
    $createdAt: z.string().meta({ description: 'Membership creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Membership update date in ISO 8601 format.' }),
    userId: z.string().meta({ description: 'User ID.' }),
    userName: z
      .string()
      .meta({
        description:
          'User name. Hide this attribute by toggling membership privacy in the Console.',
      }),
    userEmail: z
      .string()
      .meta({
        description:
          'User email address. Hide this attribute by toggling membership privacy in the Console.',
      }),
    teamId: z.string().meta({ description: 'Team ID.' }),
    teamName: z.string().meta({ description: 'Team name.' }),
    invited: z
      .string()
      .meta({
        description: 'Date, the user has been invited to join the team in ISO 8601 format.',
      }),
    joined: z
      .string()
      .meta({
        description:
          'Date, the user has accepted the invitation to join the team in ISO 8601 format.',
      }),
    confirm: z
      .boolean()
      .meta({
        description:
          'User confirmation status, true if the user has joined the team or false otherwise.',
      }),
    mfa: z
      .boolean()
      .meta({
        description:
          'Multi factor authentication status, true if the user has MFA enabled or false otherwise. Hide this attribute by toggling membership privacy in the Console.',
      }),
    roles: z.array(z.string()).meta({ description: 'User list of roles' }),
  })
  .meta({
    description: 'Membership',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        userId: '5e5ea5c16897e',
        userName: 'John Doe',
        userEmail: 'john@appwrite.io',
        teamId: '5e5ea5c16897e',
        teamName: 'VIP',
        invited: '2020-10-15T06:38:00.000+00:00',
        joined: '2020-10-15T06:38:00.000+00:00',
        confirm: false,
        mfa: false,
        roles: ['owner'],
      },
    ],
  })

export type Membership = z.infer<typeof MembershipSchema>

export const MembershipListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of memberships documents that matched your query.' }),
    memberships: z.array(MembershipSchema).meta({ description: 'List of memberships.' }),
  })
  .meta({ description: 'Memberships List', examples: [{ total: 5, memberships: '' }] })

export type MembershipList = z.infer<typeof MembershipListSchema>

export const VariableSchema = z
  .object({
    $id: z.string().meta({ description: 'Variable ID.' }),
    $createdAt: z.string().meta({ description: 'Variable creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Variable creation date in ISO 8601 format.' }),
    key: z.string().meta({ description: 'Variable key.' }),
    value: z.string().meta({ description: 'Variable value.' }),
    secret: z
      .boolean()
      .meta({
        description:
          'Variable secret flag. Secret variables can only be updated or deleted, but never read.',
      }),
    resourceType: z
      .string()
      .meta({
        description:
          'Service to which the variable belongs. Possible values are "project", "function"',
      }),
    resourceId: z
      .string()
      .meta({
        description:
          'ID of resource to which the variable belongs. If resourceType is "project", it is empty. If resourceType is "function", it is ID of the function.',
      }),
  })
  .meta({
    description: 'Variable',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        key: 'API_KEY',
        value: 'myPa$$word1',
        secret: false,
        resourceType: 'function',
        resourceId: 'myAwesomeFunction',
      },
    ],
  })

export type Variable = z.infer<typeof VariableSchema>

export const SiteSchema = z
  .object({
    $id: z.string().meta({ description: 'Site ID.' }),
    $createdAt: z.string().meta({ description: 'Site creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Site update date in ISO 8601 format.' }),
    name: z.string().meta({ description: 'Site name.' }),
    enabled: z.boolean().meta({ description: 'Site enabled.' }),
    live: z
      .boolean()
      .meta({
        description:
          "Is the site deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the site to update it with the latest configuration.",
      }),
    logging: z
      .boolean()
      .meta({
        description:
          'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
      }),
    framework: z.string().meta({ description: 'Site framework.' }),
    deploymentId: z.string().meta({ description: "Site's active deployment ID." }),
    deploymentCreatedAt: z
      .string()
      .meta({ description: 'Active deployment creation date in ISO 8601 format.' }),
    deploymentScreenshotLight: z
      .string()
      .meta({
        description: 'Screenshot of active deployment with light theme preference file ID.',
      }),
    deploymentScreenshotDark: z
      .string()
      .meta({ description: 'Screenshot of active deployment with dark theme preference file ID.' }),
    latestDeploymentId: z.string().meta({ description: "Site's latest deployment ID." }),
    latestDeploymentCreatedAt: z
      .string()
      .meta({ description: 'Latest deployment creation date in ISO 8601 format.' }),
    latestDeploymentStatus: z
      .string()
      .meta({
        description:
          'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
      }),
    vars: z.array(VariableSchema).meta({ description: 'Site variables.' }),
    timeout: z.int32().meta({ description: 'Site request timeout in seconds.' }),
    installCommand: z
      .string()
      .meta({ description: 'The install command used to install the site dependencies.' }),
    buildCommand: z.string().meta({ description: 'The build command used to build the site.' }),
    outputDirectory: z
      .string()
      .meta({ description: 'The directory where the site build output is located.' }),
    installationId: z
      .string()
      .meta({ description: 'Site VCS (Version Control System) installation id.' }),
    providerRepositoryId: z
      .string()
      .meta({ description: 'VCS (Version Control System) Repository ID' }),
    providerBranch: z.string().meta({ description: 'VCS (Version Control System) branch name' }),
    providerRootDirectory: z
      .string()
      .meta({ description: 'Path to site in VCS (Version Control System) repository' }),
    providerSilentMode: z
      .boolean()
      .meta({
        description:
          'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
      }),
    specification: z
      .string()
      .meta({ description: 'Machine specification for builds and executions.' }),
    buildRuntime: z.string().meta({ description: 'Site build runtime.' }),
    adapter: z.string().meta({ description: 'Site framework adapter.' }),
    fallbackFile: z
      .string()
      .meta({
        description:
          'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
      }),
  })
  .meta({
    description: 'Site',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        name: 'My Site',
        enabled: false,
        live: false,
        logging: false,
        framework: 'react',
        deploymentId: '5e5ea5c16897e',
        deploymentCreatedAt: '2020-10-15T06:38:00.000+00:00',
        deploymentScreenshotLight: '5e5ea5c16897e',
        deploymentScreenshotDark: '5e5ea5c16897e',
        latestDeploymentId: '5e5ea5c16897e',
        latestDeploymentCreatedAt: '2020-10-15T06:38:00.000+00:00',
        latestDeploymentStatus: 'ready',
        vars: [],
        timeout: 300,
        installCommand: 'npm install',
        buildCommand: 'npm run build',
        outputDirectory: 'build',
        installationId: '6m40at4ejk5h2u9s1hboo',
        providerRepositoryId: 'appwrite',
        providerBranch: 'main',
        providerRootDirectory: 'sites/helloWorld',
        providerSilentMode: false,
        specification: 's-1vcpu-512mb',
        buildRuntime: 'node-22',
        adapter: 'static',
        fallbackFile: 'index.html',
      },
    ],
  })

export type Site = z.infer<typeof SiteSchema>

export const SiteListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of sites documents that matched your query.' }),
    sites: z.array(SiteSchema).meta({ description: 'List of sites.' }),
  })
  .meta({ description: 'Sites List', examples: [{ total: 5, sites: '' }] })

export type SiteList = z.infer<typeof SiteListSchema>

export const FunctionSchema = z
  .object({
    $id: z.string().meta({ description: 'Function ID.' }),
    $createdAt: z.string().meta({ description: 'Function creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Function update date in ISO 8601 format.' }),
    execute: z.array(z.string()).meta({ description: 'Execution permissions.' }),
    name: z.string().meta({ description: 'Function name.' }),
    enabled: z.boolean().meta({ description: 'Function enabled.' }),
    live: z
      .boolean()
      .meta({
        description:
          "Is the function deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the function to update it with the latest configuration.",
      }),
    logging: z
      .boolean()
      .meta({
        description:
          'When disabled, executions will exclude logs and errors, and will be slightly faster.',
      }),
    runtime: z.string().meta({ description: 'Function execution and build runtime.' }),
    deploymentId: z.string().meta({ description: "Function's active deployment ID." }),
    deploymentCreatedAt: z
      .string()
      .meta({ description: 'Active deployment creation date in ISO 8601 format.' }),
    latestDeploymentId: z.string().meta({ description: "Function's latest deployment ID." }),
    latestDeploymentCreatedAt: z
      .string()
      .meta({ description: 'Latest deployment creation date in ISO 8601 format.' }),
    latestDeploymentStatus: z
      .string()
      .meta({
        description:
          'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
      }),
    scopes: z.array(z.string()).meta({ description: 'Allowed permission scopes.' }),
    vars: z.array(VariableSchema).meta({ description: 'Function variables.' }),
    events: z.array(z.string()).meta({ description: 'Function trigger events.' }),
    schedule: z.string().meta({ description: 'Function execution schedule in CRON format.' }),
    timeout: z.int32().meta({ description: 'Function execution timeout in seconds.' }),
    entrypoint: z
      .string()
      .meta({ description: 'The entrypoint file used to execute the deployment.' }),
    commands: z.string().meta({ description: 'The build command used to build the deployment.' }),
    version: z.string().meta({ description: 'Version of Open Runtimes used for the function.' }),
    installationId: z
      .string()
      .meta({ description: 'Function VCS (Version Control System) installation id.' }),
    providerRepositoryId: z
      .string()
      .meta({ description: 'VCS (Version Control System) Repository ID' }),
    providerBranch: z.string().meta({ description: 'VCS (Version Control System) branch name' }),
    providerRootDirectory: z
      .string()
      .meta({ description: 'Path to function in VCS (Version Control System) repository' }),
    providerSilentMode: z
      .boolean()
      .meta({
        description:
          'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
      }),
    specification: z
      .string()
      .meta({ description: 'Machine specification for builds and executions.' }),
  })
  .meta({
    description: 'Function',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        execute: 'users',
        name: 'My Function',
        enabled: false,
        live: false,
        logging: false,
        runtime: 'python-3.8',
        deploymentId: '5e5ea5c16897e',
        deploymentCreatedAt: '2020-10-15T06:38:00.000+00:00',
        latestDeploymentId: '5e5ea5c16897e',
        latestDeploymentCreatedAt: '2020-10-15T06:38:00.000+00:00',
        latestDeploymentStatus: 'ready',
        scopes: 'users.read',
        vars: [],
        events: 'account.create',
        schedule: '5 4 * * *',
        timeout: 300,
        entrypoint: 'index.js',
        commands: 'npm install',
        version: 'v2',
        installationId: '6m40at4ejk5h2u9s1hboo',
        providerRepositoryId: 'appwrite',
        providerBranch: 'main',
        providerRootDirectory: 'functions/helloWorld',
        providerSilentMode: false,
        specification: 's-1vcpu-512mb',
      },
    ],
  })

export type Function = z.infer<typeof FunctionSchema>

export const FunctionListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of functions documents that matched your query.' }),
    functions: z.array(FunctionSchema).meta({ description: 'List of functions.' }),
  })
  .meta({ description: 'Functions List', examples: [{ total: 5, functions: '' }] })

export type FunctionList = z.infer<typeof FunctionListSchema>

export const FrameworkAdapterSchema = z
  .object({
    key: z.string().meta({ description: 'Adapter key.' }),
    installCommand: z.string().meta({ description: 'Default command to download dependencies.' }),
    buildCommand: z
      .string()
      .meta({ description: 'Default command to build site into output directory.' }),
    outputDirectory: z.string().meta({ description: 'Default output directory of build.' }),
    fallbackFile: z
      .string()
      .meta({
        description:
          'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
      }),
  })
  .meta({
    description: 'Framework Adapter',
    examples: [
      {
        key: 'static',
        installCommand: 'npm install',
        buildCommand: 'npm run build',
        outputDirectory: './dist',
        fallbackFile: 'index.html',
      },
    ],
  })

export type FrameworkAdapter = z.infer<typeof FrameworkAdapterSchema>

export const FrameworkSchema = z
  .object({
    key: z.string().meta({ description: 'Framework key.' }),
    name: z.string().meta({ description: 'Framework Name.' }),
    buildRuntime: z.string().meta({ description: 'Default runtime version.' }),
    runtimes: z.array(z.string()).meta({ description: 'List of supported runtime versions.' }),
    adapters: z.array(FrameworkAdapterSchema).meta({ description: 'List of supported adapters.' }),
  })
  .meta({
    description: 'Framework',
    examples: [
      {
        key: 'sveltekit',
        name: 'SvelteKit',
        buildRuntime: 'node-22',
        runtimes: ['static-1', 'node-22'],
        adapters: [
          {
            key: 'static',
            buildRuntime: 'node-22',
            buildCommand: 'npm run build',
            installCommand: 'npm install',
            outputDirectory: './dist',
          },
        ],
      },
    ],
  })

export type Framework = z.infer<typeof FrameworkSchema>

export const FrameworkListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of frameworks documents that matched your query.' }),
    frameworks: z.array(FrameworkSchema).meta({ description: 'List of frameworks.' }),
  })
  .meta({ description: 'Frameworks List', examples: [{ total: 5, frameworks: '' }] })

export type FrameworkList = z.infer<typeof FrameworkListSchema>

export const RuntimeSchema = z
  .object({
    $id: z.string().meta({ description: 'Runtime ID.' }),
    key: z.string().meta({ description: 'Parent runtime key.' }),
    name: z.string().meta({ description: 'Runtime Name.' }),
    version: z.string().meta({ description: 'Runtime version.' }),
    base: z.string().meta({ description: 'Base Docker image used to build the runtime.' }),
    image: z.string().meta({ description: 'Image name of Docker Hub.' }),
    logo: z.string().meta({ description: 'Name of the logo image.' }),
    supports: z.array(z.string()).meta({ description: 'List of supported architectures.' }),
  })
  .meta({
    description: 'Runtime',
    examples: [
      {
        $id: 'python-3.8',
        key: 'python',
        name: 'Python',
        version: '3.8',
        base: 'python:3.8-alpine',
        image: 'appwrite\\/runtime-for-python:3.8',
        logo: 'python.png',
        supports: 'amd64',
      },
    ],
  })

export type Runtime = z.infer<typeof RuntimeSchema>

export const RuntimeListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of runtimes documents that matched your query.' }),
    runtimes: z.array(RuntimeSchema).meta({ description: 'List of runtimes.' }),
  })
  .meta({ description: 'Runtimes List', examples: [{ total: 5, runtimes: '' }] })

export type RuntimeList = z.infer<typeof RuntimeListSchema>

export const DeploymentSchema = z
  .object({
    $id: z.string().meta({ description: 'Deployment ID.' }),
    $createdAt: z.string().meta({ description: 'Deployment creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Deployment update date in ISO 8601 format.' }),
    type: z.string().meta({ description: 'Type of deployment.' }),
    resourceId: z.string().meta({ description: 'Resource ID.' }),
    resourceType: z.string().meta({ description: 'Resource type.' }),
    entrypoint: z
      .string()
      .meta({ description: 'The entrypoint file to use to execute the deployment code.' }),
    sourceSize: z.int32().meta({ description: 'The code size in bytes.' }),
    buildSize: z.int32().meta({ description: 'The build output size in bytes.' }),
    totalSize: z
      .int32()
      .meta({ description: 'The total size in bytes (source and build output).' }),
    buildId: z.string().meta({ description: 'The current build ID.' }),
    activate: z
      .boolean()
      .meta({ description: 'Whether the deployment should be automatically activated.' }),
    screenshotLight: z
      .string()
      .meta({ description: 'Screenshot with light theme preference file ID.' }),
    screenshotDark: z
      .string()
      .meta({ description: 'Screenshot with dark theme preference file ID.' }),
    status: z
      .string()
      .meta({
        description:
          'The deployment status. Possible values are "waiting", "processing", "building", "ready", and "failed".',
      }),
    buildLogs: z.string().meta({ description: 'The build logs.' }),
    buildDuration: z.int32().meta({ description: 'The current build time in seconds.' }),
    providerRepositoryName: z
      .string()
      .meta({ description: 'The name of the vcs provider repository' }),
    providerRepositoryOwner: z
      .string()
      .meta({ description: 'The name of the vcs provider repository owner' }),
    providerRepositoryUrl: z
      .string()
      .meta({ description: 'The url of the vcs provider repository' }),
    providerBranch: z.string().meta({ description: 'The branch of the vcs repository' }),
    providerCommitHash: z.string().meta({ description: 'The commit hash of the vcs commit' }),
    providerCommitAuthorUrl: z.string().meta({ description: 'The url of vcs commit author' }),
    providerCommitAuthor: z.string().meta({ description: 'The name of vcs commit author' }),
    providerCommitMessage: z.string().meta({ description: 'The commit message' }),
    providerCommitUrl: z.string().meta({ description: 'The url of the vcs commit' }),
    providerBranchUrl: z.string().meta({ description: 'The branch of the vcs repository' }),
  })
  .meta({
    description: 'Deployment',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        type: 'vcs',
        resourceId: '5e5ea6g16897e',
        resourceType: 'functions',
        entrypoint: 'index.js',
        sourceSize: 128,
        buildSize: 128,
        totalSize: 128,
        buildId: '5e5ea5c16897e',
        activate: true,
        screenshotLight: '5e5ea5c16897e',
        screenshotDark: '5e5ea5c16897e',
        status: 'ready',
        buildLogs: 'Compiling source files...',
        buildDuration: 128,
        providerRepositoryName: 'database',
        providerRepositoryOwner: 'utopia',
        providerRepositoryUrl: 'https://github.com/vermakhushboo/g4-node-function',
        providerBranch: '0.7.x',
        providerCommitHash: '7c3f25d',
        providerCommitAuthorUrl: 'https://github.com/vermakhushboo',
        providerCommitAuthor: 'Khushboo Verma',
        providerCommitMessage: 'Update index.js',
        providerCommitUrl:
          'https://github.com/vermakhushboo/g4-node-function/commit/60c0416257a9cbcdd96b2d370c38d8f8d150ccfb',
        providerBranchUrl: 'https://github.com/vermakhushboo/appwrite/tree/0.7.x',
      },
    ],
  })

export type Deployment = z.infer<typeof DeploymentSchema>

export const DeploymentListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of deployments documents that matched your query.' }),
    deployments: z.array(DeploymentSchema).meta({ description: 'List of deployments.' }),
  })
  .meta({ description: 'Deployments List', examples: [{ total: 5, deployments: '' }] })

export type DeploymentList = z.infer<typeof DeploymentListSchema>

export const HeadersSchema = z
  .object({
    name: z.string().meta({ description: 'Header name.' }),
    value: z.string().meta({ description: 'Header value.' }),
  })
  .meta({ description: 'Headers', examples: [{ name: 'Content-Type', value: 'application/json' }] })

export type Headers = z.infer<typeof HeadersSchema>

export const ExecutionSchema = z
  .object({
    $id: z.string().meta({ description: 'Execution ID.' }),
    $createdAt: z.string().meta({ description: 'Execution creation date in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Execution upate date in ISO 8601 format.' }),
    $permissions: z.array(z.string()).meta({ description: 'Execution roles.' }),
    functionId: z.string().meta({ description: 'Function ID.' }),
    deploymentId: z
      .string()
      .meta({ description: "Function's deployment ID used to create the execution." }),
    trigger: z
      .string()
      .meta({
        description:
          'The trigger that caused the function to execute. Possible values can be: `http`, `schedule`, or `event`.',
      }),
    status: z
      .string()
      .meta({
        description:
          'The status of the function execution. Possible values can be: `waiting`, `processing`, `completed`, or `failed`.',
      }),
    requestMethod: z.string().meta({ description: 'HTTP request method type.' }),
    requestPath: z.string().meta({ description: 'HTTP request path and query.' }),
    requestHeaders: z
      .array(HeadersSchema)
      .meta({
        description:
          'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
      }),
    responseStatusCode: z.int32().meta({ description: 'HTTP response status code.' }),
    responseBody: z
      .string()
      .meta({
        description:
          'HTTP response body. This will return empty unless execution is created as synchronous.',
      }),
    responseHeaders: z
      .array(HeadersSchema)
      .meta({
        description:
          'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
      }),
    logs: z
      .string()
      .meta({
        description:
          'Function logs. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
      }),
    errors: z
      .string()
      .meta({
        description:
          'Function errors. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
      }),
    duration: z
      .number()
      .meta({ description: 'Resource(function/site) execution duration in seconds.' }),
    scheduledAt: z
      .string()
      .nullable()
      .meta({
        description:
          'The scheduled time for execution. If left empty, execution will be queued immediately.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Execution',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        $permissions: ['any'],
        functionId: '5e5ea6g16897e',
        deploymentId: '5e5ea5c16897e',
        trigger: 'http',
        status: 'processing',
        requestMethod: 'GET',
        requestPath: '/articles?id=5',
        requestHeaders: [{ 'Content-Type': 'application/json' }],
        responseStatusCode: 200,
        responseBody: '',
        responseHeaders: [{ 'Content-Type': 'application/json' }],
        logs: '',
        errors: '',
        duration: 0.4,
        scheduledAt: '2020-10-15T06:38:00.000+00:00',
      },
    ],
  })

export type Execution = z.infer<typeof ExecutionSchema>

export const ExecutionListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of executions documents that matched your query.' }),
    executions: z.array(ExecutionSchema).meta({ description: 'List of executions.' }),
  })
  .meta({ description: 'Executions List', examples: [{ total: 5, executions: '' }] })

export type ExecutionList = z.infer<typeof ExecutionListSchema>

export const CountrySchema = z
  .object({
    name: z.string().meta({ description: 'Country name.' }),
    code: z.string().meta({ description: 'Country two-character ISO 3166-1 alpha code.' }),
  })
  .meta({ description: 'Country', examples: [{ name: 'United States', code: 'US' }] })

export type Country = z.infer<typeof CountrySchema>

export const CountryListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of countries documents that matched your query.' }),
    countries: z.array(CountrySchema).meta({ description: 'List of countries.' }),
  })
  .meta({ description: 'Countries List', examples: [{ total: 5, countries: '' }] })

export type CountryList = z.infer<typeof CountryListSchema>

export const ContinentSchema = z
  .object({
    name: z.string().meta({ description: 'Continent name.' }),
    code: z.string().meta({ description: 'Continent two letter code.' }),
  })
  .meta({ description: 'Continent', examples: [{ name: 'Europe', code: 'EU' }] })

export type Continent = z.infer<typeof ContinentSchema>

export const ContinentListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of continents documents that matched your query.' }),
    continents: z.array(ContinentSchema).meta({ description: 'List of continents.' }),
  })
  .meta({ description: 'Continents List', examples: [{ total: 5, continents: '' }] })

export type ContinentList = z.infer<typeof ContinentListSchema>

export const LanguageSchema = z
  .object({
    name: z.string().meta({ description: 'Language name.' }),
    code: z.string().meta({ description: 'Language two-character ISO 639-1 codes.' }),
    nativeName: z.string().meta({ description: 'Language native name.' }),
  })
  .meta({
    description: 'Language',
    examples: [{ name: 'Italian', code: 'it', nativeName: 'Italiano' }],
  })

export type Language = z.infer<typeof LanguageSchema>

export const LanguageListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of languages documents that matched your query.' }),
    languages: z.array(LanguageSchema).meta({ description: 'List of languages.' }),
  })
  .meta({ description: 'Languages List', examples: [{ total: 5, languages: '' }] })

export type LanguageList = z.infer<typeof LanguageListSchema>

export const CurrencySchema = z
  .object({
    symbol: z.string().meta({ description: 'Currency symbol.' }),
    name: z.string().meta({ description: 'Currency name.' }),
    symbolNative: z.string().meta({ description: 'Currency native symbol.' }),
    decimalDigits: z.int32().meta({ description: 'Number of decimal digits.' }),
    rounding: z.number().meta({ description: 'Currency digit rounding.' }),
    code: z
      .string()
      .meta({
        description:
          'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format.',
      }),
    namePlural: z.string().meta({ description: 'Currency plural name' }),
  })
  .meta({
    description: 'Currency',
    examples: [
      {
        symbol: '$',
        name: 'US dollar',
        symbolNative: '$',
        decimalDigits: 2,
        rounding: 0,
        code: 'USD',
        namePlural: 'US dollars',
      },
    ],
  })

export type Currency = z.infer<typeof CurrencySchema>

export const CurrencyListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of currencies documents that matched your query.' }),
    currencies: z.array(CurrencySchema).meta({ description: 'List of currencies.' }),
  })
  .meta({ description: 'Currencies List', examples: [{ total: 5, currencies: '' }] })

export type CurrencyList = z.infer<typeof CurrencyListSchema>

export const PhoneSchema = z
  .object({
    code: z.string().meta({ description: 'Phone code.' }),
    countryCode: z.string().meta({ description: 'Country two-character ISO 3166-1 alpha code.' }),
    countryName: z.string().meta({ description: 'Country name.' }),
  })
  .meta({
    description: 'Phone',
    examples: [{ code: '+1', countryCode: 'US', countryName: 'United States' }],
  })

export type Phone = z.infer<typeof PhoneSchema>

export const PhoneListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of phones documents that matched your query.' }),
    phones: z.array(PhoneSchema).meta({ description: 'List of phones.' }),
  })
  .meta({ description: 'Phones List', examples: [{ total: 5, phones: '' }] })

export type PhoneList = z.infer<typeof PhoneListSchema>

export const VariableListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of variables documents that matched your query.' }),
    variables: z.array(VariableSchema).meta({ description: 'List of variables.' }),
  })
  .meta({ description: 'Variables List', examples: [{ total: 5, variables: '' }] })

export type VariableList = z.infer<typeof VariableListSchema>

export const LocaleCodeSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'Locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)',
      }),
    name: z.string().meta({ description: 'Locale name' }),
  })
  .meta({ description: 'LocaleCode', examples: [{ code: 'en-us', name: 'US' }] })

export type LocaleCode = z.infer<typeof LocaleCodeSchema>

export const LocaleCodeListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of localeCodes documents that matched your query.' }),
    localeCodes: z.array(LocaleCodeSchema).meta({ description: 'List of localeCodes.' }),
  })
  .meta({ description: 'Locale codes list', examples: [{ total: 5, localeCodes: '' }] })

export type LocaleCodeList = z.infer<typeof LocaleCodeListSchema>

export const ProviderSchema = z
  .object({
    $id: z.string().meta({ description: 'Provider ID.' }),
    $createdAt: z.string().meta({ description: 'Provider creation time in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Provider update date in ISO 8601 format.' }),
    name: z.string().meta({ description: 'The name for the provider instance.' }),
    provider: z.string().meta({ description: 'The name of the provider service.' }),
    enabled: z.boolean().meta({ description: 'Is provider enabled?' }),
    type: z.string().meta({ description: 'Type of provider.' }),
    credentials: z.object({}).meta({ description: 'Provider credentials.' }),
    options: z.object({}).nullable().meta({ description: 'Provider options.' }).exactOptional(),
  })
  .meta({
    description: 'Provider',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        name: 'Mailgun',
        provider: 'mailgun',
        enabled: true,
        type: 'sms',
        credentials: { key: '123456789' },
        options: { from: 'sender-email@mydomain' },
      },
    ],
  })

export type Provider = z.infer<typeof ProviderSchema>

export const ProviderListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of providers documents that matched your query.' }),
    providers: z.array(ProviderSchema).meta({ description: 'List of providers.' }),
  })
  .meta({ description: 'Provider list', examples: [{ total: 5, providers: '' }] })

export type ProviderList = z.infer<typeof ProviderListSchema>

export const MessageSchema = z
  .object({
    $id: z.string().meta({ description: 'Message ID.' }),
    $createdAt: z.string().meta({ description: 'Message creation time in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Message update date in ISO 8601 format.' }),
    providerType: z.string().meta({ description: 'Message provider type.' }),
    topics: z.array(z.string()).meta({ description: 'Topic IDs set as recipients.' }),
    users: z.array(z.string()).meta({ description: 'User IDs set as recipients.' }),
    targets: z.array(z.string()).meta({ description: 'Target IDs set as recipients.' }),
    scheduledAt: z
      .string()
      .nullable()
      .meta({ description: 'The scheduled time for message.' })
      .exactOptional(),
    deliveredAt: z
      .string()
      .nullable()
      .meta({ description: 'The time when the message was delivered.' })
      .exactOptional(),
    deliveryErrors: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Delivery errors if any.' })
      .exactOptional(),
    deliveredTotal: z
      .int32()
      .meta({ description: 'Number of recipients the message was delivered to.' }),
    data: z.object({}).meta({ description: 'Data of the message.' }),
    status: z.string().meta({ description: 'Status of delivery.' }),
  })
  .meta({
    description: 'Message',
    examples: [
      {
        $id: '5e5ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        providerType: 'email',
        topics: ['5e5ea5c16897e'],
        users: ['5e5ea5c16897e'],
        targets: ['5e5ea5c16897e'],
        scheduledAt: '2020-10-15T06:38:00.000+00:00',
        deliveredAt: '2020-10-15T06:38:00.000+00:00',
        deliveryErrors: ['Failed to send message to target 5e5ea5c16897e: Credentials not valid.'],
        deliveredTotal: 1,
        data: { subject: 'Welcome to Appwrite', content: 'Hi there, welcome to Appwrite family.' },
        status:
          'Message status can be one of the following: draft, processing, scheduled, sent, or failed.',
      },
    ],
  })

export type Message = z.infer<typeof MessageSchema>

export const MessageListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of messages documents that matched your query.' }),
    messages: z.array(MessageSchema).meta({ description: 'List of messages.' }),
  })
  .meta({ description: 'Message list', examples: [{ total: 5, messages: '' }] })

export type MessageList = z.infer<typeof MessageListSchema>

export const TopicSchema = z
  .object({
    $id: z.string().meta({ description: 'Topic ID.' }),
    $createdAt: z.string().meta({ description: 'Topic creation time in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Topic update date in ISO 8601 format.' }),
    name: z.string().meta({ description: 'The name of the topic.' }),
    emailTotal: z
      .int32()
      .meta({ description: 'Total count of email subscribers subscribed to the topic.' }),
    smsTotal: z
      .int32()
      .meta({ description: 'Total count of SMS subscribers subscribed to the topic.' }),
    pushTotal: z
      .int32()
      .meta({ description: 'Total count of push subscribers subscribed to the topic.' }),
    subscribe: z.array(z.string()).meta({ description: 'Subscribe permissions.' }),
  })
  .meta({
    description: 'Topic',
    examples: [
      {
        $id: '259125845563242502',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        name: 'events',
        emailTotal: 100,
        smsTotal: 100,
        pushTotal: 100,
        subscribe: 'users',
      },
    ],
  })

export type Topic = z.infer<typeof TopicSchema>

export const TopicListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of topics documents that matched your query.' }),
    topics: z.array(TopicSchema).meta({ description: 'List of topics.' }),
  })
  .meta({ description: 'Topic list', examples: [{ total: 5, topics: '' }] })

export type TopicList = z.infer<typeof TopicListSchema>

export const SubscriberSchema = z
  .object({
    $id: z.string().meta({ description: 'Subscriber ID.' }),
    $createdAt: z.string().meta({ description: 'Subscriber creation time in ISO 8601 format.' }),
    $updatedAt: z.string().meta({ description: 'Subscriber update date in ISO 8601 format.' }),
    targetId: z.string().meta({ description: 'Target ID.' }),
    target: z.object({}).meta({ description: 'Target.' }),
    userId: z.string().meta({ description: 'Topic ID.' }),
    userName: z.string().meta({ description: 'User Name.' }),
    topicId: z.string().meta({ description: 'Topic ID.' }),
    providerType: z
      .string()
      .meta({
        description:
          'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
      }),
  })
  .meta({
    description: 'Subscriber',
    examples: [
      {
        $id: '259125845563242502',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        targetId: '259125845563242502',
        target: {
          $id: '259125845563242502',
          $createdAt: '2020-10-15T06:38:00.000+00:00',
          $updatedAt: '2020-10-15T06:38:00.000+00:00',
          providerType: 'email',
          providerId: '259125845563242502',
          name: 'ageon-app-email',
          identifier: 'random-mail@email.org',
          userId: '5e5ea5c16897e',
        },
        userId: '5e5ea5c16897e',
        userName: 'Aegon Targaryen',
        topicId: '259125845563242502',
        providerType: 'email',
      },
    ],
  })

export type Subscriber = z.infer<typeof SubscriberSchema>

export const SubscriberListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of subscribers documents that matched your query.' }),
    subscribers: z.array(SubscriberSchema).meta({ description: 'List of subscribers.' }),
  })
  .meta({ description: 'Subscriber list', examples: [{ total: 5, subscribers: '' }] })

export type SubscriberList = z.infer<typeof SubscriberListSchema>

export const TargetListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of targets documents that matched your query.' }),
    targets: z.array(TargetSchema).meta({ description: 'List of targets.' }),
  })
  .meta({ description: 'Target list', examples: [{ total: 5, targets: '' }] })

export type TargetList = z.infer<typeof TargetListSchema>

export const SpecificationSchema = z
  .object({
    memory: z.int32().meta({ description: 'Memory size in MB.' }),
    cpus: z.number().meta({ description: 'Number of CPUs.' }),
    enabled: z.boolean().meta({ description: 'Is size enabled.' }),
    slug: z.string().meta({ description: 'Size slug.' }),
  })
  .meta({
    description: 'Specification',
    examples: [{ memory: 512, cpus: 1, enabled: true, slug: 's-1vcpu-512mb' }],
  })

export type Specification = z.infer<typeof SpecificationSchema>

export const SpecificationListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of specifications documents that matched your query.' }),
    specifications: z.array(SpecificationSchema).meta({ description: 'List of specifications.' }),
  })
  .meta({ description: 'Specifications List', examples: [{ total: 5, specifications: '' }] })

export type SpecificationList = z.infer<typeof SpecificationListSchema>

export const AttributeListSchema = z
  .object({
    total: z.int32().meta({ description: 'Total number of attributes in the given collection.' }),
    attributes: z
      .array(
        z.union([
          AttributeBooleanSchema,
          AttributeIntegerSchema,
          AttributeFloatSchema,
          AttributeEmailSchema,
          AttributeEnumSchema,
          AttributeUrlSchema,
          AttributeIpSchema,
          AttributeDatetimeSchema,
          AttributeRelationshipSchema,
          AttributeStringSchema,
        ]),
      )
      .meta({ description: 'List of attributes.' }),
  })
  .meta({ description: 'Attributes List', examples: [{ total: 5, attributes: '' }] })

export type AttributeList = z.infer<typeof AttributeListSchema>

export const TokenSchema = z
  .object({
    $id: z.string().meta({ description: 'Token ID.' }),
    $createdAt: z.string().meta({ description: 'Token creation date in ISO 8601 format.' }),
    userId: z.string().meta({ description: 'User ID.' }),
    secret: z
      .string()
      .meta({
        description:
          'Token secret key. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
      }),
    expire: z.string().meta({ description: 'Token expiration date in ISO 8601 format.' }),
    phrase: z
      .string()
      .meta({
        description:
          'Security phrase of a token. Empty if security phrase was not requested when creating a token. It includes randomly generated phrase which is also sent in the external resource such as email.',
      }),
  })
  .meta({
    description: 'Token',
    examples: [
      {
        $id: 'bb8ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        userId: '5e5ea5c168bb8',
        secret: '',
        expire: '2020-10-15T06:38:00.000+00:00',
        phrase: 'Golden Fox',
      },
    ],
  })

export type Token = z.infer<typeof TokenSchema>

export const JwtSchema = z
  .object({ jwt: z.string().meta({ description: 'JWT encoded string.' }) })
  .meta({
    description: 'JWT',
    examples: [
      {
        jwt: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
      },
    ],
  })

export type Jwt = z.infer<typeof JwtSchema>

export const LocaleSchema = z
  .object({
    ip: z.string().meta({ description: 'User IP address.' }),
    countryCode: z
      .string()
      .meta({
        description:
          'Country code in [ISO 3166-1](http://en.wikipedia.org/wiki/ISO_3166-1) two-character format',
      }),
    country: z.string().meta({ description: 'Country name. This field support localization.' }),
    continentCode: z
      .string()
      .meta({
        description:
          'Continent code. A two character continent code "AF" for Africa, "AN" for Antarctica, "AS" for Asia, "EU" for Europe, "NA" for North America, "OC" for Oceania, and "SA" for South America.',
      }),
    continent: z.string().meta({ description: 'Continent name. This field support localization.' }),
    eu: z.boolean().meta({ description: 'True if country is part of the European Union.' }),
    currency: z
      .string()
      .meta({
        description:
          'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format',
      }),
  })
  .meta({
    description: 'Locale',
    examples: [
      {
        ip: '127.0.0.1',
        countryCode: 'US',
        country: 'United States',
        continentCode: 'NA',
        continent: 'North America',
        eu: false,
        currency: 'USD',
      },
    ],
  })

export type Locale = z.infer<typeof LocaleSchema>

export const HealthAntivirusSchema = z
  .object({
    version: z.string().meta({ description: 'Antivirus version.' }),
    status: z
      .string()
      .meta({
        description: 'Antivirus status. Possible values can are: `disabled`, `offline`, `online`',
      }),
  })
  .meta({ description: 'Health Antivirus', examples: [{ version: '1.0.0', status: 'online' }] })

export type HealthAntivirus = z.infer<typeof HealthAntivirusSchema>

export const HealthQueueSchema = z
  .object({ size: z.int32().meta({ description: 'Amount of actions in the queue.' }) })
  .meta({ description: 'Health Queue', examples: [{ size: 8 }] })

export type HealthQueue = z.infer<typeof HealthQueueSchema>

export const HealthStatusSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the service.' }),
    ping: z
      .int32()
      .meta({ description: 'Duration in milliseconds how long the health check took.' }),
    status: z
      .string()
      .meta({ description: 'Service status. Possible values can are: `pass`, `fail`' }),
  })
  .meta({
    description: 'Health Status',
    examples: [{ name: 'database', ping: 128, status: 'pass' }],
  })

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const HealthCertificateSchema = z
  .object({
    name: z.string().meta({ description: 'Certificate name' }),
    subjectSN: z.string().meta({ description: 'Subject SN' }),
    issuerOrganisation: z.string().meta({ description: 'Issuer organisation' }),
    validFrom: z.string().meta({ description: 'Valid from' }),
    validTo: z.string().meta({ description: 'Valid to' }),
    signatureTypeSN: z.string().meta({ description: 'Signature type SN' }),
  })
  .meta({
    description: 'Health Certificate',
    examples: [
      {
        name: '/CN=www.google.com',
        subjectSN: '',
        issuerOrganisation: '',
        validFrom: '1704200998',
        validTo: '1711458597',
        signatureTypeSN: 'RSA-SHA256',
      },
    ],
  })

export type HealthCertificate = z.infer<typeof HealthCertificateSchema>

export const HealthTimeSchema = z
  .object({
    remoteTime: z
      .int32()
      .meta({ description: 'Current unix timestamp on trustful remote server.' }),
    localTime: z
      .int32()
      .meta({ description: 'Current unix timestamp of local server where Appwrite runs.' }),
    diff: z
      .int32()
      .meta({ description: 'Difference of unix remote and local timestamps in milliseconds.' }),
  })
  .meta({
    description: 'Health Time',
    examples: [{ remoteTime: 1639490751, localTime: 1639490844, diff: 93 }],
  })

export type HealthTime = z.infer<typeof HealthTimeSchema>

export const MfaChallengeSchema = z
  .object({
    $id: z.string().meta({ description: 'Token ID.' }),
    $createdAt: z.string().meta({ description: 'Token creation date in ISO 8601 format.' }),
    userId: z.string().meta({ description: 'User ID.' }),
    expire: z.string().meta({ description: 'Token expiration date in ISO 8601 format.' }),
  })
  .meta({
    description: 'MFA Challenge',
    examples: [
      {
        $id: 'bb8ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        userId: '5e5ea5c168bb8',
        expire: '2020-10-15T06:38:00.000+00:00',
      },
    ],
  })

export type MfaChallenge = z.infer<typeof MfaChallengeSchema>

export const MfaRecoveryCodesSchema = z
  .object({ recoveryCodes: z.array(z.string()).meta({ description: 'Recovery codes.' }) })
  .meta({
    description: 'MFA Recovery Codes',
    examples: [{ recoveryCodes: ['a3kf0-s0cl2', 's0co1-as98s'] }],
  })

export type MfaRecoveryCodes = z.infer<typeof MfaRecoveryCodesSchema>

export const MfaTypeSchema = z
  .object({
    secret: z.string().meta({ description: 'Secret token used for TOTP factor.' }),
    uri: z.string().meta({ description: 'URI for authenticator apps.' }),
  })
  .meta({ description: 'MFAType', examples: [{ secret: true, uri: true }] })

export type MfaType = z.infer<typeof MfaTypeSchema>

export const MfaFactorsSchema = z
  .object({
    totp: z.boolean().meta({ description: 'Can TOTP be used for MFA challenge for this account.' }),
    phone: z
      .boolean()
      .meta({ description: 'Can phone (SMS) be used for MFA challenge for this account.' }),
    email: z
      .boolean()
      .meta({ description: 'Can email be used for MFA challenge for this account.' }),
    recoveryCode: z
      .boolean()
      .meta({ description: 'Can recovery code be used for MFA challenge for this account.' }),
  })
  .meta({
    description: 'MFAFactors',
    examples: [{ totp: true, phone: true, email: true, recoveryCode: true }],
  })

export type MfaFactors = z.infer<typeof MfaFactorsSchema>

export const ProjectSecurityScheme = {
  type: 'apiKey',
  name: 'X-Appwrite-Project',
  description: 'Your project ID',
  in: 'header',
  'x-appwrite': { demo: '<YOUR_PROJECT_ID>' },
}
export const KeySecurityScheme = {
  type: 'apiKey',
  name: 'X-Appwrite-Key',
  description: 'Your secret API key',
  in: 'header',
  'x-appwrite': { demo: '<YOUR_API_KEY>' },
}
export const JWTSecurityScheme = {
  type: 'apiKey',
  name: 'X-Appwrite-JWT',
  description: 'Your secret JSON Web Token',
  in: 'header',
}
export const LocaleSecurityScheme = {
  type: 'apiKey',
  name: 'X-Appwrite-Locale',
  description: '',
  in: 'header',
  'x-appwrite': { demo: 'en' },
}
export const SessionSecurityScheme = {
  type: 'apiKey',
  name: 'X-Appwrite-Session',
  description: 'The user session to authenticate with',
  in: 'header',
}
export const ForwardedUserAgentSecurityScheme = {
  type: 'apiKey',
  name: 'X-Forwarded-User-Agent',
  description: 'The user agent string of the client that made the request',
  in: 'header',
}

export const getAccountHandler = defineHandler({ response: UserSchema })

export const postAccountHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    email: z.string().meta({ description: 'User email.' }),
    password: z
      .string()
      .meta({ description: 'New user password. Must be between 8 and 256 chars.' }),
    name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
  }),
  response: UserSchema,
})

export const patchAccountEmailHandler = defineHandler({
  json: z.object({
    email: z.string().meta({ description: 'User email.' }),
    password: z.string().meta({ description: 'User password. Must be at least 8 chars.' }),
  }),
  response: UserSchema,
})

export const getAccountIdentitiesHandler = defineHandler({
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: IdentityListSchema,
})

export const deleteAccountIdentitiesIdentityIdHandler = defineHandler({
  param: z.object({ identityId: z.string() }),
})

export const postAccountJwtsHandler = defineHandler({ response: JwtSchema })

export const getAccountLogsHandler = defineHandler({
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: LogListSchema,
})

export const patchAccountMfaHandler = defineHandler({
  json: z.object({ mfa: z.boolean().meta({ description: 'Enable or disable MFA.' }) }),
  response: UserSchema,
})

export const putAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: z.object({ type: z.literal('totp') }),
  json: z.object({ otp: z.string().meta({ description: 'Valid verification token.' }) }),
  response: UserSchema,
})

export const postAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: z.object({ type: z.literal('totp') }),
  response: MfaTypeSchema,
})

export const deleteAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: z.object({ type: z.literal('totp') }),
})

export const putAccountMfaChallengeHandler = defineHandler({
  json: z.object({
    challengeId: z.string().meta({ description: 'ID of the challenge.' }),
    otp: z.string().meta({ description: 'Valid verification token.' }),
  }),
  response: SessionSchema,
})

export const postAccountMfaChallengeHandler = defineHandler({
  json: z.object({
    factor: z
      .enum(['email', 'phone', 'totp', 'recoverycode'])
      .meta({
        description:
          'Factor used for verification. Must be one of following: `email`, `phone`, `totp`, `recoveryCode`.',
      }),
  }),
  response: MfaChallengeSchema,
})

export const getAccountMfaFactorsHandler = defineHandler({ response: MfaFactorsSchema })

export const getAccountMfaRecoveryCodesHandler = defineHandler({ response: MfaRecoveryCodesSchema })

export const postAccountMfaRecoveryCodesHandler = defineHandler({
  response: MfaRecoveryCodesSchema,
})

export const patchAccountMfaRecoveryCodesHandler = defineHandler({
  response: MfaRecoveryCodesSchema,
})

export const patchAccountNameHandler = defineHandler({
  json: z.object({ name: z.string().meta({ description: 'User name. Max length: 128 chars.' }) }),
  response: UserSchema,
})

export const patchAccountPasswordHandler = defineHandler({
  json: z.object({
    password: z.string().meta({ description: 'New user password. Must be at least 8 chars.' }),
    oldPassword: z
      .string()
      .meta({ description: 'Current user password. Must be at least 8 chars.' })
      .exactOptional(),
  }),
  response: UserSchema,
})

export const patchAccountPhoneHandler = defineHandler({
  json: z.object({
    phone: z
      .string()
      .meta({
        description:
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      }),
    password: z.string().meta({ description: 'User password. Must be at least 8 chars.' }),
  }),
  response: UserSchema,
})

export const getAccountPrefsHandler = defineHandler({ response: PreferencesSchema })

export const patchAccountPrefsHandler = defineHandler({
  json: z.object({ prefs: z.object({}).meta({ description: 'Prefs key-value JSON object.' }) }),
  response: UserSchema,
})

export const putAccountRecoveryHandler = defineHandler({
  json: z.object({
    userId: z.string().meta({ description: 'User ID.' }),
    secret: z.string().meta({ description: 'Valid reset token.' }),
    password: z
      .string()
      .meta({ description: 'New user password. Must be between 8 and 256 chars.' }),
  }),
  response: TokenSchema,
})

export const postAccountRecoveryHandler = defineHandler({
  json: z.object({
    email: z.string().meta({ description: 'User email.' }),
    url: z
      .string()
      .meta({
        description:
          'URL to redirect the user back to your app from the recovery email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      }),
  }),
  response: TokenSchema,
})

export const getAccountSessionsHandler = defineHandler({ response: SessionListSchema })

export const deleteAccountSessionsHandler = defineHandler({})

export const postAccountSessionsAnonymousHandler = defineHandler({ response: SessionSchema })

export const postAccountSessionsEmailHandler = defineHandler({
  json: z.object({
    email: z.string().meta({ description: 'User email.' }),
    password: z.string().meta({ description: 'User password. Must be at least 8 chars.' }),
  }),
  response: SessionSchema,
})

export const putAccountSessionsMagicUrlHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    secret: z.string().meta({ description: 'Valid verification token.' }),
  }),
  response: SessionSchema,
})

export const putAccountSessionsPhoneHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    secret: z.string().meta({ description: 'Valid verification token.' }),
  }),
  response: SessionSchema,
})

export const postAccountSessionsTokenHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    secret: z
      .string()
      .meta({
        description:
          'Secret of a token generated by login methods. For example, the `createMagicURLToken` or `createPhoneToken` methods.',
      }),
  }),
  response: SessionSchema,
})

export const getAccountSessionsSessionIdHandler = defineHandler({
  param: z.object({ sessionId: z.string() }),
  response: SessionSchema,
})

export const deleteAccountSessionsSessionIdHandler = defineHandler({
  param: z.object({ sessionId: z.string() }),
})

export const patchAccountSessionsSessionIdHandler = defineHandler({
  param: z.object({ sessionId: z.string() }),
  response: SessionSchema,
})

export const patchAccountStatusHandler = defineHandler({ response: UserSchema })

export const postAccountTokensEmailHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
      }),
    email: z.string().meta({ description: 'User email.' }),
    phrase: z
      .boolean()
      .meta({
        description:
          'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
      })
      .exactOptional(),
  }),
  response: TokenSchema,
})

export const postAccountTokensMagicUrlHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
      }),
    email: z.string().meta({ description: 'User email.' }),
    url: z
      .string()
      .meta({
        description:
          'URL to redirect the user back to your app from the magic URL login. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      })
      .exactOptional(),
    phrase: z
      .boolean()
      .meta({
        description:
          'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
      })
      .exactOptional(),
  }),
  response: TokenSchema,
})

export const getAccountTokensOauth2ProviderHandler = defineHandler({
  param: z.object({
    provider: z.enum([
      'amazon',
      'apple',
      'auth0',
      'authentik',
      'autodesk',
      'bitbucket',
      'bitly',
      'box',
      'dailymotion',
      'discord',
      'disqus',
      'dropbox',
      'etsy',
      'facebook',
      'figma',
      'github',
      'gitlab',
      'google',
      'linkedin',
      'microsoft',
      'notion',
      'oidc',
      'okta',
      'paypal',
      'paypalSandbox',
      'podio',
      'salesforce',
      'slack',
      'spotify',
      'stripe',
      'tradeshift',
      'tradeshiftBox',
      'twitch',
      'wordpress',
      'yahoo',
      'yammer',
      'yandex',
      'zoho',
      'zoom',
      'mock',
    ]),
  }),
  query: z.object({
    success: z.url().default('').exactOptional(),
    failure: z.url().default('').exactOptional(),
    scopes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
})

export const postAccountTokensPhoneHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the phone number has never been used, a new account is created using the provided userId. Otherwise, if the phone number is already attached to an account, the user ID is ignored.",
      }),
    phone: z
      .string()
      .meta({
        description:
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      }),
  }),
  response: TokenSchema,
})

export const putAccountVerificationHandler = defineHandler({
  json: z.object({
    userId: z.string().meta({ description: 'User ID.' }),
    secret: z.string().meta({ description: 'Valid verification token.' }),
  }),
  response: TokenSchema,
})

export const postAccountVerificationHandler = defineHandler({
  json: z.object({
    url: z
      .string()
      .meta({
        description:
          'URL to redirect the user back to your app from the verification email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      }),
  }),
  response: TokenSchema,
})

export const putAccountVerificationPhoneHandler = defineHandler({
  json: z.object({
    userId: z.string().meta({ description: 'User ID.' }),
    secret: z.string().meta({ description: 'Valid verification token.' }),
  }),
  response: TokenSchema,
})

export const postAccountVerificationPhoneHandler = defineHandler({ response: TokenSchema })

export const getAvatarsBrowsersCodeHandler = defineHandler({
  param: z.object({
    code: z.enum([
      'aa',
      'an',
      'ch',
      'ci',
      'cm',
      'cr',
      'ff',
      'sf',
      'mf',
      'ps',
      'oi',
      'om',
      'op',
      'on',
    ]),
  }),
  query: z.object({
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(-1)
      .exactOptional(),
  }),
})

export const getAvatarsCreditCardsCodeHandler = defineHandler({
  param: z.object({
    code: z.enum([
      'amex',
      'argencard',
      'cabal',
      'cencosud',
      'diners',
      'discover',
      'elo',
      'hipercard',
      'jcb',
      'mastercard',
      'naranja',
      'targeta-shopping',
      'unionpay',
      'visa',
      'mir',
      'maestro',
      'rupay',
    ]),
  }),
  query: z.object({
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(-1)
      .exactOptional(),
  }),
})

export const getAvatarsFaviconHandler = defineHandler({ query: z.object({ url: z.url() }) })

export const getAvatarsFlagsCodeHandler = defineHandler({
  param: z.object({
    code: z.enum([
      'af',
      'ao',
      'al',
      'ad',
      'ae',
      'ar',
      'am',
      'ag',
      'au',
      'at',
      'az',
      'bi',
      'be',
      'bj',
      'bf',
      'bd',
      'bg',
      'bh',
      'bs',
      'ba',
      'by',
      'bz',
      'bo',
      'br',
      'bb',
      'bn',
      'bt',
      'bw',
      'cf',
      'ca',
      'ch',
      'cl',
      'cn',
      'ci',
      'cm',
      'cd',
      'cg',
      'co',
      'km',
      'cv',
      'cr',
      'cu',
      'cy',
      'cz',
      'de',
      'dj',
      'dm',
      'dk',
      'do',
      'dz',
      'ec',
      'eg',
      'er',
      'es',
      'ee',
      'et',
      'fi',
      'fj',
      'fr',
      'fm',
      'ga',
      'gb',
      'ge',
      'gh',
      'gn',
      'gm',
      'gw',
      'gq',
      'gr',
      'gd',
      'gt',
      'gy',
      'hn',
      'hr',
      'ht',
      'hu',
      'id',
      'in',
      'ie',
      'ir',
      'iq',
      'is',
      'il',
      'it',
      'jm',
      'jo',
      'jp',
      'kz',
      'ke',
      'kg',
      'kh',
      'ki',
      'kn',
      'kr',
      'kw',
      'la',
      'lb',
      'lr',
      'ly',
      'lc',
      'li',
      'lk',
      'ls',
      'lt',
      'lu',
      'lv',
      'ma',
      'mc',
      'md',
      'mg',
      'mv',
      'mx',
      'mh',
      'mk',
      'ml',
      'mt',
      'mm',
      'me',
      'mn',
      'mz',
      'mr',
      'mu',
      'mw',
      'my',
      'na',
      'ne',
      'ng',
      'ni',
      'nl',
      'no',
      'np',
      'nr',
      'nz',
      'om',
      'pk',
      'pa',
      'pe',
      'ph',
      'pw',
      'pg',
      'pl',
      'pf',
      'kp',
      'pt',
      'py',
      'qa',
      'ro',
      'ru',
      'rw',
      'sa',
      'sd',
      'sn',
      'sg',
      'sb',
      'sl',
      'sv',
      'sm',
      'so',
      'rs',
      'ss',
      'st',
      'sr',
      'sk',
      'si',
      'se',
      'sz',
      'sc',
      'sy',
      'td',
      'tg',
      'th',
      'tj',
      'tm',
      'tl',
      'to',
      'tt',
      'tn',
      'tr',
      'tv',
      'tz',
      'ug',
      'ua',
      'uy',
      'us',
      'uz',
      'va',
      'vc',
      've',
      'vn',
      'vu',
      'ws',
      'ye',
      'za',
      'zm',
      'zw',
    ]),
  }),
  query: z.object({
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(-1)
      .exactOptional(),
  }),
})

export const getAvatarsImageHandler = defineHandler({
  query: z.object({
    url: z.url(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(400)
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(400)
      .exactOptional(),
  }),
})

export const getAvatarsInitialsHandler = defineHandler({
  query: z.object({
    name: z.string().default('').exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(500)
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(500)
      .exactOptional(),
    background: z.string().default('').exactOptional(),
  }),
})

export const getAvatarsQrHandler = defineHandler({
  query: z.object({
    text: z.string(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(400)
      .exactOptional(),
    margin: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    download: z.stringbool().default(false).exactOptional(),
  }),
})

export const getDatabasesHandler = defineHandler({
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: DatabaseListSchema,
})

export const postDatabasesHandler = defineHandler({
  json: z.object({
    databaseId: z
      .string()
      .meta({
        description:
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Database name. Max length: 128 chars.' }),
    enabled: z
      .boolean()
      .meta({
        description:
          "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
      })
      .exactOptional(),
  }),
  response: DatabaseSchema,
})

export const getDatabasesDatabaseIdHandler = defineHandler({
  param: z.object({ databaseId: z.string() }),
  response: DatabaseSchema,
})

export const putDatabasesDatabaseIdHandler = defineHandler({
  param: z.object({ databaseId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Database name. Max length: 128 chars.' }),
    enabled: z
      .boolean()
      .meta({
        description:
          "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
      })
      .exactOptional(),
  }),
  response: DatabaseSchema,
})

export const deleteDatabasesDatabaseIdHandler = defineHandler({
  param: z.object({ databaseId: z.string() }),
})

export const getDatabasesDatabaseIdCollectionsHandler = defineHandler({
  param: z.object({ databaseId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: CollectionListSchema,
})

export const postDatabasesDatabaseIdCollectionsHandler = defineHandler({
  param: z.object({ databaseId: z.string() }),
  json: z.object({
    collectionId: z
      .string()
      .meta({
        description:
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Collection name. Max length: 128 chars.' }),
    permissions: z
      .array(z.string())
      .meta({
        description:
          'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      })
      .exactOptional(),
    documentSecurity: z
      .boolean()
      .meta({
        description:
          'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
      })
      .exactOptional(),
  }),
  response: CollectionSchema,
})

export const getDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  response: CollectionSchema,
})

export const putDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Collection name. Max length: 128 chars.' }),
    permissions: z
      .array(z.string())
      .meta({
        description:
          'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      })
      .exactOptional(),
    documentSecurity: z
      .boolean()
      .meta({
        description:
          'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
      })
      .exactOptional(),
  }),
  response: CollectionSchema,
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
})

export const getDatabasesDatabaseIdCollectionsCollectionIdAttributesHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: AttributeListSchema,
})

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanHandler = defineHandler(
  {
    param: z.object({ databaseId: z.string(), collectionId: z.string() }),
    json: z.object({
      key: z.string().meta({ description: 'Attribute Key.' }),
      required: z.boolean().meta({ description: 'Is attribute required?' }),
      default: z
        .boolean()
        .meta({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        })
        .exactOptional(),
      array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
    }),
    response: AttributeBooleanSchema,
  },
)

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    json: z.object({
      required: z.boolean().meta({ description: 'Is attribute required?' }),
      default: z
        .boolean()
        .meta({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
    }),
    response: AttributeBooleanSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string() }),
    json: z.object({
      key: z.string().meta({ description: 'Attribute Key.' }),
      required: z.boolean().meta({ description: 'Is attribute required?' }),
      default: z
        .string()
        .meta({
          description:
            'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
        })
        .exactOptional(),
      array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
    }),
    response: AttributeDatetimeSchema,
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    json: z.object({
      required: z.boolean().meta({ description: 'Is attribute required?' }),
      default: z
        .string()
        .meta({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
    }),
    response: AttributeDatetimeSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    default: z
      .string()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
    array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
  }),
  response: AttributeEmailSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    json: z.object({
      required: z.boolean().meta({ description: 'Is attribute required?' }),
      default: z
        .string()
        .meta({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
    }),
    response: AttributeEmailSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    elements: z
      .array(z.string())
      .meta({
        description:
          'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
      }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    default: z
      .string()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
    array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
  }),
  response: AttributeEnumSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    json: z.object({
      elements: z
        .array(z.string())
        .meta({
          description:
            'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
        }),
      required: z.boolean().meta({ description: 'Is attribute required?' }),
      default: z
        .string()
        .meta({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
    }),
    response: AttributeEnumSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    min: z
      .number()
      .meta({ description: 'Minimum value to enforce on new documents' })
      .exactOptional(),
    max: z
      .number()
      .meta({ description: 'Maximum value to enforce on new documents' })
      .exactOptional(),
    default: z
      .number()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
    array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
  }),
  response: AttributeFloatSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    json: z.object({
      required: z.boolean().meta({ description: 'Is attribute required?' }),
      min: z
        .number()
        .meta({ description: 'Minimum value to enforce on new documents' })
        .exactOptional(),
      max: z
        .number()
        .meta({ description: 'Maximum value to enforce on new documents' })
        .exactOptional(),
      default: z
        .number()
        .meta({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
    }),
    response: AttributeFloatSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerHandler = defineHandler(
  {
    param: z.object({ databaseId: z.string(), collectionId: z.string() }),
    json: z.object({
      key: z.string().meta({ description: 'Attribute Key.' }),
      required: z.boolean().meta({ description: 'Is attribute required?' }),
      min: z
        .int()
        .meta({ description: 'Minimum value to enforce on new documents' })
        .exactOptional(),
      max: z
        .int()
        .meta({ description: 'Maximum value to enforce on new documents' })
        .exactOptional(),
      default: z
        .int()
        .meta({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        })
        .exactOptional(),
      array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
    }),
    response: AttributeIntegerSchema,
  },
)

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    json: z.object({
      required: z.boolean().meta({ description: 'Is attribute required?' }),
      min: z
        .int()
        .meta({ description: 'Minimum value to enforce on new documents' })
        .exactOptional(),
      max: z
        .int()
        .meta({ description: 'Maximum value to enforce on new documents' })
        .exactOptional(),
      default: z
        .int()
        .meta({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
    }),
    response: AttributeIntegerSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesIpHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    default: z
      .string()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
    array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
  }),
  response: AttributeIpSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
  json: z.object({
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    default: z
      .string()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      }),
    newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
  }),
  response: AttributeIpSchema,
})

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string() }),
    json: z.object({
      relatedCollectionId: z
        .string()
        .meta({
          description:
            'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
        }),
      type: z
        .enum(['oneToOne', 'manyToOne', 'manyToMany', 'oneToMany'])
        .meta({ description: 'Relation type' }),
      twoWay: z.boolean().meta({ description: 'Is Two Way?' }).exactOptional(),
      key: z.string().meta({ description: 'Attribute Key.' }).exactOptional(),
      twoWayKey: z.string().meta({ description: 'Two Way Attribute Key.' }).exactOptional(),
      onDelete: z
        .enum(['cascade', 'restrict', 'setNull'])
        .meta({ description: 'Constraints option' })
        .exactOptional(),
    }),
    response: AttributeRelationshipSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesStringHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    size: z
      .int()
      .meta({ description: 'Attribute size for text attributes, in number of characters.' }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    default: z
      .string()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
    array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
    encrypt: z
      .boolean()
      .meta({
        description:
          'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
      })
      .exactOptional(),
  }),
  response: AttributeStringSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    json: z.object({
      required: z.boolean().meta({ description: 'Is attribute required?' }),
      default: z
        .string()
        .meta({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      size: z.int().meta({ description: 'Maximum size of the string attribute.' }).exactOptional(),
      newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
    }),
    response: AttributeStringSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    key: z.string().meta({ description: 'Attribute Key.' }),
    required: z.boolean().meta({ description: 'Is attribute required?' }),
    default: z
      .string()
      .meta({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      })
      .exactOptional(),
    array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
  }),
  response: AttributeUrlSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyHandler = defineHandler(
  {
    param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    json: z.object({
      required: z.boolean().meta({ description: 'Is attribute required?' }),
      default: z
        .string()
        .meta({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
    }),
    response: AttributeUrlSchema,
  },
)

export const getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
  response: z.xor([
    AttributeBooleanSchema,
    AttributeIntegerSchema,
    AttributeFloatSchema,
    AttributeEmailSchema,
    AttributeEnumSchema,
    AttributeUrlSchema,
    AttributeIpSchema,
    AttributeDatetimeSchema,
    AttributeRelationshipSchema,
    AttributeStringSchema,
  ]),
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    json: z.object({
      onDelete: z
        .enum(['cascade', 'restrict', 'setNull'])
        .meta({ description: 'Constraints option' })
        .exactOptional(),
      newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
    }),
    response: AttributeRelationshipSchema,
  })

export const getDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: DocumentListSchema,
})

export const putDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    documents: z
      .array(z.object({}))
      .meta({
        description: 'Array of document data as JSON objects. May contain partial documents.',
      }),
  }),
  response: DocumentListSchema,
})

export const postDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    documentId: z
      .string()
      .meta({
        description:
          "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      })
      .exactOptional(),
    data: z.object({}).meta({ description: 'Document data as JSON object.' }).exactOptional(),
    permissions: z
      .array(z.string())
      .meta({
        description:
          'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      })
      .exactOptional(),
    documents: z
      .array(z.object({}))
      .meta({ description: 'Array of documents data as JSON objects.' })
      .exactOptional(),
  }),
  response: DocumentSchema,
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    queries: z
      .array(z.string())
      .meta({
        description:
          'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
      })
      .exactOptional(),
  }),
  response: DocumentListSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    data: z
      .object({})
      .meta({
        description:
          'Document data as JSON object. Include only attribute and value pairs to be updated.',
      })
      .exactOptional(),
    queries: z
      .array(z.string())
      .meta({
        description:
          'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
      })
      .exactOptional(),
  }),
  response: DocumentListSchema,
})

export const getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), documentId: z.string() }),
    query: z.object({
      queries: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
    }),
    response: DocumentSchema,
  })

export const putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), documentId: z.string() }),
    json: z.object({
      data: z
        .object({})
        .meta({
          description:
            'Document data as JSON object. Include all required attributes of the document to be created or updated.',
        }),
      permissions: z
        .array(z.string())
        .meta({
          description:
            'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        })
        .exactOptional(),
    }),
    response: DocumentSchema,
  })

export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), documentId: z.string() }),
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: z.object({ databaseId: z.string(), collectionId: z.string(), documentId: z.string() }),
    json: z.object({
      data: z
        .object({})
        .meta({
          description:
            'Document data as JSON object. Include only attribute and value pairs to be updated.',
        })
        .exactOptional(),
      permissions: z
        .array(z.string())
        .meta({
          description:
            'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        })
        .exactOptional(),
    }),
    response: DocumentSchema,
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementHandler =
  defineHandler({
    param: z.object({
      databaseId: z.string(),
      collectionId: z.string(),
      documentId: z.string(),
      attribute: z.string(),
    }),
    json: z.object({
      value: z
        .number()
        .meta({ description: 'Value to decrement the attribute by. The value must be a number.' })
        .exactOptional(),
      min: z
        .number()
        .meta({
          description:
            'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
        })
        .exactOptional(),
    }),
    response: DocumentSchema,
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementHandler =
  defineHandler({
    param: z.object({
      databaseId: z.string(),
      collectionId: z.string(),
      documentId: z.string(),
      attribute: z.string(),
    }),
    json: z.object({
      value: z
        .number()
        .meta({ description: 'Value to increment the attribute by. The value must be a number.' })
        .exactOptional(),
      max: z
        .number()
        .meta({
          description:
            'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
        })
        .exactOptional(),
    }),
    response: DocumentSchema,
  })

export const getDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: IndexListSchema,
})

export const postDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string() }),
  json: z.object({
    key: z.string().meta({ description: 'Index Key.' }),
    type: z.enum(['key', 'fulltext', 'unique']).meta({ description: 'Index type.' }),
    attributes: z
      .array(z.string())
      .meta({
        description:
          'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
      }),
    orders: z
      .array(z.string())
      .meta({ description: 'Array of index orders. Maximum of 100 orders are allowed.' })
      .exactOptional(),
    lengths: z
      .array(z.int())
      .meta({ description: 'Length of index. Maximum of 100' })
      .exactOptional(),
  }),
  response: IndexSchema,
})

export const getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
  response: IndexSchema,
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler = defineHandler({
  param: z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
})

export const getFunctionsHandler = defineHandler({
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: FunctionListSchema,
})

export const postFunctionsHandler = defineHandler({
  json: z.object({
    functionId: z
      .string()
      .meta({
        description:
          "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Function name. Max length: 128 chars.' }),
    runtime: z
      .enum([
        'node-14.5',
        'node-16.0',
        'node-18.0',
        'node-19.0',
        'node-20.0',
        'node-21.0',
        'node-22',
        'php-8.0',
        'php-8.1',
        'php-8.2',
        'php-8.3',
        'ruby-3.0',
        'ruby-3.1',
        'ruby-3.2',
        'ruby-3.3',
        'python-3.8',
        'python-3.9',
        'python-3.10',
        'python-3.11',
        'python-3.12',
        'python-ml-3.11',
        'python-ml-3.12',
        'deno-1.21',
        'deno-1.24',
        'deno-1.35',
        'deno-1.40',
        'deno-1.46',
        'deno-2.0',
        'dart-2.15',
        'dart-2.16',
        'dart-2.17',
        'dart-2.18',
        'dart-2.19',
        'dart-3.0',
        'dart-3.1',
        'dart-3.3',
        'dart-3.5',
        'dart-3.8',
        'dotnet-6.0',
        'dotnet-7.0',
        'dotnet-8.0',
        'java-8.0',
        'java-11.0',
        'java-17.0',
        'java-18.0',
        'java-21.0',
        'java-22',
        'swift-5.5',
        'swift-5.8',
        'swift-5.9',
        'swift-5.10',
        'kotlin-1.6',
        'kotlin-1.8',
        'kotlin-1.9',
        'kotlin-2.0',
        'cpp-17',
        'cpp-20',
        'bun-1.0',
        'bun-1.1',
        'go-1.23',
        'static-1',
        'flutter-3.24',
        'flutter-3.27',
        'flutter-3.29',
        'flutter-3.32',
      ])
      .meta({ description: 'Execution runtime.' }),
    execute: z
      .array(z.string())
      .meta({
        description:
          'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({ description: 'Events list. Maximum of 100 events are allowed.' })
      .exactOptional(),
    schedule: z.string().meta({ description: 'Schedule CRON syntax.' }).exactOptional(),
    timeout: z
      .int()
      .meta({ description: 'Function maximum execution time in seconds.' })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
      })
      .exactOptional(),
    logging: z
      .boolean()
      .meta({
        description:
          'When disabled, executions will exclude logs and errors, and will be slightly faster.',
      })
      .exactOptional(),
    entrypoint: z
      .string()
      .meta({
        description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
      })
      .exactOptional(),
    commands: z.string().meta({ description: 'Build Commands.' }).exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description:
          'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
      })
      .exactOptional(),
    installationId: z
      .string()
      .meta({
        description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
      })
      .exactOptional(),
    providerRepositoryId: z
      .string()
      .meta({ description: 'Repository ID of the repo linked to the function.' })
      .exactOptional(),
    providerBranch: z
      .string()
      .meta({ description: 'Production branch for the repo linked to the function.' })
      .exactOptional(),
    providerSilentMode: z
      .boolean()
      .meta({
        description:
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
      })
      .exactOptional(),
    providerRootDirectory: z
      .string()
      .meta({ description: 'Path to function code in the linked repo.' })
      .exactOptional(),
    specification: z
      .string()
      .meta({ description: 'Runtime specification for the function and builds.' })
      .exactOptional(),
  }),
  response: FunctionSchema,
})

export const getFunctionsRuntimesHandler = defineHandler({ response: RuntimeListSchema })

export const getFunctionsSpecificationsHandler = defineHandler({
  response: SpecificationListSchema,
})

export const getFunctionsFunctionIdHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  response: FunctionSchema,
})

export const putFunctionsFunctionIdHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Function name. Max length: 128 chars.' }),
    runtime: z
      .enum([
        'node-14.5',
        'node-16.0',
        'node-18.0',
        'node-19.0',
        'node-20.0',
        'node-21.0',
        'node-22',
        'php-8.0',
        'php-8.1',
        'php-8.2',
        'php-8.3',
        'ruby-3.0',
        'ruby-3.1',
        'ruby-3.2',
        'ruby-3.3',
        'python-3.8',
        'python-3.9',
        'python-3.10',
        'python-3.11',
        'python-3.12',
        'python-ml-3.11',
        'python-ml-3.12',
        'deno-1.21',
        'deno-1.24',
        'deno-1.35',
        'deno-1.40',
        'deno-1.46',
        'deno-2.0',
        'dart-2.15',
        'dart-2.16',
        'dart-2.17',
        'dart-2.18',
        'dart-2.19',
        'dart-3.0',
        'dart-3.1',
        'dart-3.3',
        'dart-3.5',
        'dart-3.8',
        'dotnet-6.0',
        'dotnet-7.0',
        'dotnet-8.0',
        'java-8.0',
        'java-11.0',
        'java-17.0',
        'java-18.0',
        'java-21.0',
        'java-22',
        'swift-5.5',
        'swift-5.8',
        'swift-5.9',
        'swift-5.10',
        'kotlin-1.6',
        'kotlin-1.8',
        'kotlin-1.9',
        'kotlin-2.0',
        'cpp-17',
        'cpp-20',
        'bun-1.0',
        'bun-1.1',
        'go-1.23',
        'static-1',
        'flutter-3.24',
        'flutter-3.27',
        'flutter-3.29',
        'flutter-3.32',
      ])
      .meta({ description: 'Execution runtime.' })
      .exactOptional(),
    execute: z
      .array(z.string())
      .meta({
        description:
          'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({ description: 'Events list. Maximum of 100 events are allowed.' })
      .exactOptional(),
    schedule: z.string().meta({ description: 'Schedule CRON syntax.' }).exactOptional(),
    timeout: z.int().meta({ description: 'Maximum execution time in seconds.' }).exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
      })
      .exactOptional(),
    logging: z
      .boolean()
      .meta({
        description:
          'When disabled, executions will exclude logs and errors, and will be slightly faster.',
      })
      .exactOptional(),
    entrypoint: z
      .string()
      .meta({
        description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
      })
      .exactOptional(),
    commands: z.string().meta({ description: 'Build Commands.' }).exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description:
          'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
      })
      .exactOptional(),
    installationId: z
      .string()
      .meta({
        description: 'Appwrite Installation ID for VCS (Version Controle System) deployment.',
      })
      .exactOptional(),
    providerRepositoryId: z
      .string()
      .meta({ description: 'Repository ID of the repo linked to the function' })
      .exactOptional(),
    providerBranch: z
      .string()
      .meta({ description: 'Production branch for the repo linked to the function' })
      .exactOptional(),
    providerSilentMode: z
      .boolean()
      .meta({
        description:
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
      })
      .exactOptional(),
    providerRootDirectory: z
      .string()
      .meta({ description: 'Path to function code in the linked repo.' })
      .exactOptional(),
    specification: z
      .string()
      .meta({ description: 'Runtime specification for the function and builds.' })
      .exactOptional(),
  }),
  response: FunctionSchema,
})

export const deleteFunctionsFunctionIdHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
})

export const patchFunctionsFunctionIdDeploymentHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  json: z.object({ deploymentId: z.string().meta({ description: 'Deployment ID.' }) }),
  response: FunctionSchema,
})

export const getFunctionsFunctionIdDeploymentsHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: DeploymentListSchema,
})

export const postFunctionsFunctionIdDeploymentsHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  form: z.object({
    entrypoint: z.string().meta({ description: 'Entrypoint File.' }).exactOptional(),
    commands: z.string().meta({ description: 'Build Commands.' }).exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
      }),
    activate: z
      .stringbool()
      .meta({ description: 'Automatically activate the deployment when it is finished building.' }),
  }),
  response: DeploymentSchema,
})

export const postFunctionsFunctionIdDeploymentsDuplicateHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  json: z.object({
    deploymentId: z.string().meta({ description: 'Deployment ID.' }),
    buildId: z.string().meta({ description: 'Build unique ID.' }).exactOptional(),
  }),
  response: DeploymentSchema,
})

export const postFunctionsFunctionIdDeploymentsTemplateHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  json: z.object({
    repository: z.string().meta({ description: 'Repository name of the template.' }),
    owner: z.string().meta({ description: 'The name of the owner of the template.' }),
    rootDirectory: z.string().meta({ description: 'Path to function code in the template repo.' }),
    version: z
      .string()
      .meta({ description: 'Version (tag) for the repo linked to the function template.' }),
    activate: z
      .boolean()
      .meta({ description: 'Automatically activate the deployment when it is finished building.' })
      .exactOptional(),
  }),
  response: DeploymentSchema,
})

export const postFunctionsFunctionIdDeploymentsVcsHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  json: z.object({
    type: z
      .enum(['branch', 'commit'])
      .meta({ description: 'Type of reference passed. Allowed values are: branch, commit' }),
    reference: z
      .string()
      .meta({
        description:
          'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
      }),
    activate: z
      .boolean()
      .meta({ description: 'Automatically activate the deployment when it is finished building.' })
      .exactOptional(),
  }),
  response: DeploymentSchema,
})

export const getFunctionsFunctionIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ functionId: z.string(), deploymentId: z.string() }),
  response: DeploymentSchema,
})

export const deleteFunctionsFunctionIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ functionId: z.string(), deploymentId: z.string() }),
})

export const getFunctionsFunctionIdDeploymentsDeploymentIdDownloadHandler = defineHandler({
  param: z.object({ functionId: z.string(), deploymentId: z.string() }),
  query: z.object({ type: z.enum(['source', 'output']).default('source').exactOptional() }),
})

export const patchFunctionsFunctionIdDeploymentsDeploymentIdStatusHandler = defineHandler({
  param: z.object({ functionId: z.string(), deploymentId: z.string() }),
  response: DeploymentSchema,
})

export const getFunctionsFunctionIdExecutionsHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: ExecutionListSchema,
})

export const postFunctionsFunctionIdExecutionsHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  json: z.object({
    body: z
      .string()
      .meta({ description: 'HTTP body of execution. Default value is empty string.' })
      .exactOptional(),
    async: z
      .boolean()
      .meta({ description: 'Execute code in the background. Default value is false.' })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'HTTP path of execution. Path can include query params. Default value is /',
      })
      .exactOptional(),
    method: z
      .enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'])
      .meta({ description: 'HTTP method of execution. Default value is GET.' })
      .exactOptional(),
    headers: z
      .string()
      .meta({ description: 'HTTP headers of execution. Defaults to empty.' })
      .exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.',
      })
      .exactOptional(),
  }),
})

export const getFunctionsFunctionIdExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ functionId: z.string(), executionId: z.string() }),
  response: ExecutionSchema,
})

export const deleteFunctionsFunctionIdExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ functionId: z.string(), executionId: z.string() }),
})

export const getFunctionsFunctionIdVariablesHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  response: VariableListSchema,
})

export const postFunctionsFunctionIdVariablesHandler = defineHandler({
  param: z.object({ functionId: z.string() }),
  json: z.object({
    key: z.string().meta({ description: 'Variable key. Max length: 255 chars.' }),
    value: z.string().meta({ description: 'Variable value. Max length: 8192 chars.' }),
    secret: z
      .boolean()
      .meta({
        description:
          'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
      })
      .exactOptional(),
  }),
  response: VariableSchema,
})

export const getFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: z.object({ functionId: z.string(), variableId: z.string() }),
  response: VariableSchema,
})

export const putFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: z.object({ functionId: z.string(), variableId: z.string() }),
  json: z.object({
    key: z.string().meta({ description: 'Variable key. Max length: 255 chars.' }),
    value: z
      .string()
      .meta({ description: 'Variable value. Max length: 8192 chars.' })
      .exactOptional(),
    secret: z
      .boolean()
      .meta({
        description:
          'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
      })
      .exactOptional(),
  }),
  response: VariableSchema,
})

export const deleteFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: z.object({ functionId: z.string(), variableId: z.string() }),
})

export const postGraphqlHandler = defineHandler({ response: AnySchema })

export const postGraphqlMutationHandler = defineHandler({ response: AnySchema })

export const getHealthHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthAntiVirusHandler = defineHandler({ response: HealthAntivirusSchema })

export const getHealthCacheHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthCertificateHandler = defineHandler({
  query: z.object({ domain: z.string().exactOptional() }),
  response: HealthCertificateSchema,
})

export const getHealthDbHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthPubsubHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthQueueBuildsHandler = defineHandler({
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueCertificatesHandler = defineHandler({
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueDatabasesHandler = defineHandler({
  query: z.object({
    name: z.string().default('database_db_main').exactOptional(),
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueDeletesHandler = defineHandler({
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueFailedNameHandler = defineHandler({
  param: z.object({
    name: z.enum([
      'v1-database',
      'v1-deletes',
      'v1-audits',
      'v1-mails',
      'v1-functions',
      'v1-stats-resources',
      'v1-stats-usage',
      'v1-webhooks',
      'v1-certificates',
      'v1-builds',
      'v1-messaging',
      'v1-migrations',
    ]),
  }),
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueFunctionsHandler = defineHandler({
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueLogsHandler = defineHandler({
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueMailsHandler = defineHandler({
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueMessagingHandler = defineHandler({
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueMigrationsHandler = defineHandler({
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueStatsResourcesHandler = defineHandler({
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueStatsUsageHandler = defineHandler({
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueWebhooksHandler = defineHandler({
  query: z.object({
    threshold: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(5000)
      .exactOptional(),
  }),
  response: HealthQueueSchema,
})

export const getHealthStorageHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthStorageLocalHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthTimeHandler = defineHandler({ response: HealthTimeSchema })

export const getLocaleHandler = defineHandler({ response: LocaleSchema })

export const getLocaleCodesHandler = defineHandler({ response: LocaleCodeListSchema })

export const getLocaleContinentsHandler = defineHandler({ response: ContinentListSchema })

export const getLocaleCountriesHandler = defineHandler({ response: CountryListSchema })

export const getLocaleCountriesEuHandler = defineHandler({ response: CountryListSchema })

export const getLocaleCountriesPhonesHandler = defineHandler({ response: PhoneListSchema })

export const getLocaleCurrenciesHandler = defineHandler({ response: CurrencyListSchema })

export const getLocaleLanguagesHandler = defineHandler({ response: LanguageListSchema })

export const getMessagingMessagesHandler = defineHandler({
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: MessageListSchema,
})

export const postMessagingMessagesEmailHandler = defineHandler({
  json: z.object({
    messageId: z
      .string()
      .meta({
        description:
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    subject: z.string().meta({ description: 'Email Subject.' }),
    content: z.string().meta({ description: 'Email Content.' }),
    topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
    users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
    targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
    cc: z
      .array(z.string())
      .meta({ description: 'Array of target IDs to be added as CC.' })
      .exactOptional(),
    bcc: z
      .array(z.string())
      .meta({ description: 'Array of target IDs to be added as BCC.' })
      .exactOptional(),
    attachments: z
      .array(z.string())
      .meta({
        description:
          'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
      })
      .exactOptional(),
    draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
    html: z.boolean().meta({ description: 'Is content of type HTML' }).exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      })
      .exactOptional(),
  }),
  response: MessageSchema,
})

export const patchMessagingMessagesEmailMessageIdHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
  json: z.object({
    topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
    users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
    targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
    subject: z.string().meta({ description: 'Email Subject.' }).exactOptional(),
    content: z.string().meta({ description: 'Email Content.' }).exactOptional(),
    draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
    html: z.boolean().meta({ description: 'Is content of type HTML' }).exactOptional(),
    cc: z
      .array(z.string())
      .meta({ description: 'Array of target IDs to be added as CC.' })
      .exactOptional(),
    bcc: z
      .array(z.string())
      .meta({ description: 'Array of target IDs to be added as BCC.' })
      .exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      })
      .exactOptional(),
    attachments: z
      .array(z.string())
      .meta({
        description:
          'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
      })
      .exactOptional(),
  }),
  response: MessageSchema,
})

export const postMessagingMessagesPushHandler = defineHandler({
  json: z.object({
    messageId: z
      .string()
      .meta({
        description:
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    title: z.string().meta({ description: 'Title for push notification.' }).exactOptional(),
    body: z.string().meta({ description: 'Body for push notification.' }).exactOptional(),
    topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
    users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
    targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
    data: z
      .object({})
      .meta({ description: 'Additional key-value pair data for push notification.' })
      .exactOptional(),
    action: z.string().meta({ description: 'Action for push notification.' }).exactOptional(),
    image: z
      .string()
      .meta({
        description:
          'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description: 'Icon for push notification. Available only for Android and Web Platform.',
      })
      .exactOptional(),
    sound: z
      .string()
      .meta({
        description: 'Sound for push notification. Available only for Android and iOS Platform.',
      })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: 'Color for push notification. Available only for Android Platform.' })
      .exactOptional(),
    tag: z
      .string()
      .meta({ description: 'Tag for push notification. Available only for Android Platform.' })
      .exactOptional(),
    badge: z
      .int()
      .meta({ description: 'Badge for push notification. Available only for iOS Platform.' })
      .exactOptional(),
    draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      })
      .exactOptional(),
    contentAvailable: z
      .boolean()
      .meta({
        description:
          'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
      })
      .exactOptional(),
    critical: z
      .boolean()
      .meta({
        description:
          'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
      })
      .exactOptional(),
    priority: z
      .enum(['normal', 'high'])
      .meta({
        description:
          'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
      })
      .exactOptional(),
  }),
  response: MessageSchema,
})

export const patchMessagingMessagesPushMessageIdHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
  json: z.object({
    topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
    users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
    targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
    title: z.string().meta({ description: 'Title for push notification.' }).exactOptional(),
    body: z.string().meta({ description: 'Body for push notification.' }).exactOptional(),
    data: z
      .object({})
      .meta({ description: 'Additional Data for push notification.' })
      .exactOptional(),
    action: z.string().meta({ description: 'Action for push notification.' }).exactOptional(),
    image: z
      .string()
      .meta({
        description:
          'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description: 'Icon for push notification. Available only for Android and Web platforms.',
      })
      .exactOptional(),
    sound: z
      .string()
      .meta({
        description: 'Sound for push notification. Available only for Android and iOS platforms.',
      })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: 'Color for push notification. Available only for Android platforms.' })
      .exactOptional(),
    tag: z
      .string()
      .meta({ description: 'Tag for push notification. Available only for Android platforms.' })
      .exactOptional(),
    badge: z
      .int()
      .meta({ description: 'Badge for push notification. Available only for iOS platforms.' })
      .exactOptional(),
    draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      })
      .exactOptional(),
    contentAvailable: z
      .boolean()
      .meta({
        description:
          'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
      })
      .exactOptional(),
    critical: z
      .boolean()
      .meta({
        description:
          'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
      })
      .exactOptional(),
    priority: z
      .enum(['normal', 'high'])
      .meta({
        description:
          'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
      })
      .exactOptional(),
  }),
  response: MessageSchema,
})

export const postMessagingMessagesSmsHandler = defineHandler({
  json: z.object({
    messageId: z
      .string()
      .meta({
        description:
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    content: z.string().meta({ description: 'SMS Content.' }),
    topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
    users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
    targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
    draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      })
      .exactOptional(),
  }),
  response: MessageSchema,
})

export const patchMessagingMessagesSmsMessageIdHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
  json: z.object({
    topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
    users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
    targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
    content: z.string().meta({ description: 'Email Content.' }).exactOptional(),
    draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
    scheduledAt: z
      .string()
      .meta({
        description:
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
      })
      .exactOptional(),
  }),
  response: MessageSchema,
})

export const getMessagingMessagesMessageIdHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
  response: MessageSchema,
})

export const deleteMessagingMessagesMessageIdHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
})

export const getMessagingMessagesMessageIdLogsHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: LogListSchema,
})

export const getMessagingMessagesMessageIdTargetsHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: TargetListSchema,
})

export const getMessagingProvidersHandler = defineHandler({
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: ProviderListSchema,
})

export const postMessagingProvidersApnsHandler = defineHandler({
  json: z.object({
    providerId: z
      .string()
      .meta({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Provider name.' }),
    authKey: z.string().meta({ description: 'APNS authentication key.' }).exactOptional(),
    authKeyId: z.string().meta({ description: 'APNS authentication key ID.' }).exactOptional(),
    teamId: z.string().meta({ description: 'APNS team ID.' }).exactOptional(),
    bundleId: z.string().meta({ description: 'APNS bundle ID.' }).exactOptional(),
    sandbox: z.boolean().meta({ description: 'Use APNS sandbox environment.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersApnsProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
    authKey: z.string().meta({ description: 'APNS authentication key.' }).exactOptional(),
    authKeyId: z.string().meta({ description: 'APNS authentication key ID.' }).exactOptional(),
    teamId: z.string().meta({ description: 'APNS team ID.' }).exactOptional(),
    bundleId: z.string().meta({ description: 'APNS bundle ID.' }).exactOptional(),
    sandbox: z.boolean().meta({ description: 'Use APNS sandbox environment.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const postMessagingProvidersFcmHandler = defineHandler({
  json: z.object({
    providerId: z
      .string()
      .meta({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Provider name.' }),
    serviceAccountJSON: z
      .object({})
      .meta({ description: 'FCM service account JSON.' })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersFcmProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
    serviceAccountJSON: z
      .object({})
      .meta({ description: 'FCM service account JSON.' })
      .exactOptional(),
  }),
  response: ProviderSchema,
})

export const postMessagingProvidersMailgunHandler = defineHandler({
  json: z.object({
    providerId: z
      .string()
      .meta({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Provider name.' }),
    apiKey: z.string().meta({ description: 'Mailgun API Key.' }).exactOptional(),
    domain: z.string().meta({ description: 'Mailgun Domain.' }).exactOptional(),
    isEuRegion: z.boolean().meta({ description: 'Set as EU region.' }).exactOptional(),
    fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
    fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
    replyToName: z
      .string()
      .meta({
        description:
          'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
      })
      .exactOptional(),
    replyToEmail: z
      .string()
      .meta({
        description:
          'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
      })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersMailgunProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
    apiKey: z.string().meta({ description: 'Mailgun API Key.' }).exactOptional(),
    domain: z.string().meta({ description: 'Mailgun Domain.' }).exactOptional(),
    isEuRegion: z.boolean().meta({ description: 'Set as EU region.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
    fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
    fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
    replyToName: z
      .string()
      .meta({
        description: 'Name set in the reply to field for the mail. Default value is sender name.',
      })
      .exactOptional(),
    replyToEmail: z
      .string()
      .meta({
        description: 'Email set in the reply to field for the mail. Default value is sender email.',
      })
      .exactOptional(),
  }),
  response: ProviderSchema,
})

export const postMessagingProvidersMsg91Handler = defineHandler({
  json: z.object({
    providerId: z
      .string()
      .meta({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Provider name.' }),
    templateId: z.string().meta({ description: 'Msg91 template ID' }).exactOptional(),
    senderId: z.string().meta({ description: 'Msg91 sender ID.' }).exactOptional(),
    authKey: z.string().meta({ description: 'Msg91 auth key.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersMsg91ProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
    templateId: z.string().meta({ description: 'Msg91 template ID.' }).exactOptional(),
    senderId: z.string().meta({ description: 'Msg91 sender ID.' }).exactOptional(),
    authKey: z.string().meta({ description: 'Msg91 auth key.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const postMessagingProvidersSendgridHandler = defineHandler({
  json: z.object({
    providerId: z
      .string()
      .meta({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Provider name.' }),
    apiKey: z.string().meta({ description: 'Sendgrid API key.' }).exactOptional(),
    fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
    fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
    replyToName: z
      .string()
      .meta({
        description: 'Name set in the reply to field for the mail. Default value is sender name.',
      })
      .exactOptional(),
    replyToEmail: z
      .string()
      .meta({
        description: 'Email set in the reply to field for the mail. Default value is sender email.',
      })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersSendgridProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
    apiKey: z.string().meta({ description: 'Sendgrid API key.' }).exactOptional(),
    fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
    fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
    replyToName: z
      .string()
      .meta({
        description: 'Name set in the Reply To field for the mail. Default value is Sender Name.',
      })
      .exactOptional(),
    replyToEmail: z
      .string()
      .meta({
        description: 'Email set in the Reply To field for the mail. Default value is Sender Email.',
      })
      .exactOptional(),
  }),
  response: ProviderSchema,
})

export const postMessagingProvidersSmtpHandler = defineHandler({
  json: z.object({
    providerId: z
      .string()
      .meta({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Provider name.' }),
    host: z
      .string()
      .meta({
        description:
          'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
      }),
    port: z.int().meta({ description: 'The default SMTP server port.' }).exactOptional(),
    username: z.string().meta({ description: 'Authentication username.' }).exactOptional(),
    password: z.string().meta({ description: 'Authentication password.' }).exactOptional(),
    encryption: z
      .enum(['none', 'ssl', 'tls'])
      .meta({ description: "Encryption type. Can be omitted, 'ssl', or 'tls'" })
      .exactOptional(),
    autoTLS: z.boolean().meta({ description: 'Enable SMTP AutoTLS feature.' }).exactOptional(),
    mailer: z
      .string()
      .meta({ description: 'The value to use for the X-Mailer header.' })
      .exactOptional(),
    fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
    fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
    replyToName: z
      .string()
      .meta({
        description: 'Name set in the reply to field for the mail. Default value is sender name.',
      })
      .exactOptional(),
    replyToEmail: z
      .string()
      .meta({
        description: 'Email set in the reply to field for the mail. Default value is sender email.',
      })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersSmtpProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
    host: z
      .string()
      .meta({
        description:
          'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
      })
      .exactOptional(),
    port: z.int().meta({ description: 'SMTP port.' }).exactOptional(),
    username: z.string().meta({ description: 'Authentication username.' }).exactOptional(),
    password: z.string().meta({ description: 'Authentication password.' }).exactOptional(),
    encryption: z
      .enum(['none', 'ssl', 'tls'])
      .meta({ description: "Encryption type. Can be 'ssl' or 'tls'" })
      .exactOptional(),
    autoTLS: z.boolean().meta({ description: 'Enable SMTP AutoTLS feature.' }).exactOptional(),
    mailer: z
      .string()
      .meta({ description: 'The value to use for the X-Mailer header.' })
      .exactOptional(),
    fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
    fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
    replyToName: z
      .string()
      .meta({
        description: 'Name set in the Reply To field for the mail. Default value is Sender Name.',
      })
      .exactOptional(),
    replyToEmail: z
      .string()
      .meta({
        description: 'Email set in the Reply To field for the mail. Default value is Sender Email.',
      })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const postMessagingProvidersTelesignHandler = defineHandler({
  json: z.object({
    providerId: z
      .string()
      .meta({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Provider name.' }),
    from: z
      .string()
      .meta({
        description:
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      })
      .exactOptional(),
    customerId: z.string().meta({ description: 'Telesign customer ID.' }).exactOptional(),
    apiKey: z.string().meta({ description: 'Telesign API key.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersTelesignProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
    customerId: z.string().meta({ description: 'Telesign customer ID.' }).exactOptional(),
    apiKey: z.string().meta({ description: 'Telesign API key.' }).exactOptional(),
    from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const postMessagingProvidersTextmagicHandler = defineHandler({
  json: z.object({
    providerId: z
      .string()
      .meta({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Provider name.' }),
    from: z
      .string()
      .meta({
        description:
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      })
      .exactOptional(),
    username: z.string().meta({ description: 'Textmagic username.' }).exactOptional(),
    apiKey: z.string().meta({ description: 'Textmagic apiKey.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersTextmagicProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
    username: z.string().meta({ description: 'Textmagic username.' }).exactOptional(),
    apiKey: z.string().meta({ description: 'Textmagic apiKey.' }).exactOptional(),
    from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const postMessagingProvidersTwilioHandler = defineHandler({
  json: z.object({
    providerId: z
      .string()
      .meta({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Provider name.' }),
    from: z
      .string()
      .meta({
        description:
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      })
      .exactOptional(),
    accountSid: z.string().meta({ description: 'Twilio account secret ID.' }).exactOptional(),
    authToken: z.string().meta({ description: 'Twilio authentication token.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersTwilioProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
    accountSid: z.string().meta({ description: 'Twilio account secret ID.' }).exactOptional(),
    authToken: z.string().meta({ description: 'Twilio authentication token.' }).exactOptional(),
    from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const postMessagingProvidersVonageHandler = defineHandler({
  json: z.object({
    providerId: z
      .string()
      .meta({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Provider name.' }),
    from: z
      .string()
      .meta({
        description:
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      })
      .exactOptional(),
    apiKey: z.string().meta({ description: 'Vonage API key.' }).exactOptional(),
    apiSecret: z.string().meta({ description: 'Vonage API secret.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersVonageProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
    enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
    apiKey: z.string().meta({ description: 'Vonage API key.' }).exactOptional(),
    apiSecret: z.string().meta({ description: 'Vonage API secret.' }).exactOptional(),
    from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
  }),
  response: ProviderSchema,
})

export const getMessagingProvidersProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  response: ProviderSchema,
})

export const deleteMessagingProvidersProviderIdHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
})

export const getMessagingProvidersProviderIdLogsHandler = defineHandler({
  param: z.object({ providerId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: LogListSchema,
})

export const getMessagingSubscribersSubscriberIdLogsHandler = defineHandler({
  param: z.object({ subscriberId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: LogListSchema,
})

export const getMessagingTopicsHandler = defineHandler({
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: TopicListSchema,
})

export const postMessagingTopicsHandler = defineHandler({
  json: z.object({
    topicId: z
      .string()
      .meta({ description: 'Topic ID. Choose a custom Topic ID or a new Topic ID.' }),
    name: z.string().meta({ description: 'Topic Name.' }),
    subscribe: z
      .array(z.string())
      .meta({
        description:
          'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      })
      .exactOptional(),
  }),
  response: TopicSchema,
})

export const getMessagingTopicsTopicIdHandler = defineHandler({
  param: z.object({ topicId: z.string() }),
  response: TopicSchema,
})

export const deleteMessagingTopicsTopicIdHandler = defineHandler({
  param: z.object({ topicId: z.string() }),
})

export const patchMessagingTopicsTopicIdHandler = defineHandler({
  param: z.object({ topicId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Topic Name.' }).exactOptional(),
    subscribe: z
      .array(z.string())
      .meta({
        description:
          'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      })
      .exactOptional(),
  }),
  response: TopicSchema,
})

export const getMessagingTopicsTopicIdLogsHandler = defineHandler({
  param: z.object({ topicId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: LogListSchema,
})

export const getMessagingTopicsTopicIdSubscribersHandler = defineHandler({
  param: z.object({ topicId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: SubscriberListSchema,
})

export const postMessagingTopicsTopicIdSubscribersHandler = defineHandler({
  param: z.object({ topicId: z.string() }),
  json: z.object({
    subscriberId: z
      .string()
      .meta({
        description: 'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
      }),
    targetId: z
      .string()
      .meta({ description: 'Target ID. The target ID to link to the specified Topic ID.' }),
  }),
  response: SubscriberSchema,
})

export const getMessagingTopicsTopicIdSubscribersSubscriberIdHandler = defineHandler({
  param: z.object({ topicId: z.string(), subscriberId: z.string() }),
  response: SubscriberSchema,
})

export const deleteMessagingTopicsTopicIdSubscribersSubscriberIdHandler = defineHandler({
  param: z.object({ topicId: z.string(), subscriberId: z.string() }),
})

export const getSitesHandler = defineHandler({
  query: z.object({
    queries: z.string().exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: SiteListSchema,
})

export const postSitesHandler = defineHandler({
  json: z.object({
    siteId: z
      .string()
      .meta({
        description:
          "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Site name. Max length: 128 chars.' }),
    framework: z
      .enum([
        'analog',
        'angular',
        'nextjs',
        'react',
        'nuxt',
        'vue',
        'sveltekit',
        'astro',
        'remix',
        'lynx',
        'flutter',
        'react-native',
        'vite',
        'other',
      ])
      .meta({ description: 'Sites framework.' }),
    enabled: z
      .boolean()
      .meta({
        description:
          "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
      })
      .exactOptional(),
    logging: z
      .boolean()
      .meta({
        description:
          'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
      })
      .exactOptional(),
    timeout: z.int().meta({ description: 'Maximum request time in seconds.' }).exactOptional(),
    installCommand: z.string().meta({ description: 'Install Command.' }).exactOptional(),
    buildCommand: z.string().meta({ description: 'Build Command.' }).exactOptional(),
    outputDirectory: z.string().meta({ description: 'Output Directory for site.' }).exactOptional(),
    buildRuntime: z
      .enum([
        'node-14.5',
        'node-16.0',
        'node-18.0',
        'node-19.0',
        'node-20.0',
        'node-21.0',
        'node-22',
        'php-8.0',
        'php-8.1',
        'php-8.2',
        'php-8.3',
        'ruby-3.0',
        'ruby-3.1',
        'ruby-3.2',
        'ruby-3.3',
        'python-3.8',
        'python-3.9',
        'python-3.10',
        'python-3.11',
        'python-3.12',
        'python-ml-3.11',
        'python-ml-3.12',
        'deno-1.21',
        'deno-1.24',
        'deno-1.35',
        'deno-1.40',
        'deno-1.46',
        'deno-2.0',
        'dart-2.15',
        'dart-2.16',
        'dart-2.17',
        'dart-2.18',
        'dart-2.19',
        'dart-3.0',
        'dart-3.1',
        'dart-3.3',
        'dart-3.5',
        'dart-3.8',
        'dotnet-6.0',
        'dotnet-7.0',
        'dotnet-8.0',
        'java-8.0',
        'java-11.0',
        'java-17.0',
        'java-18.0',
        'java-21.0',
        'java-22',
        'swift-5.5',
        'swift-5.8',
        'swift-5.9',
        'swift-5.10',
        'kotlin-1.6',
        'kotlin-1.8',
        'kotlin-1.9',
        'kotlin-2.0',
        'cpp-17',
        'cpp-20',
        'bun-1.0',
        'bun-1.1',
        'go-1.23',
        'static-1',
        'flutter-3.24',
        'flutter-3.27',
        'flutter-3.29',
        'flutter-3.32',
      ])
      .meta({ description: 'Runtime to use during build step.' }),
    adapter: z
      .enum(['static', 'ssr'])
      .meta({
        description:
          'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
      })
      .exactOptional(),
    installationId: z
      .string()
      .meta({
        description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
      })
      .exactOptional(),
    fallbackFile: z
      .string()
      .meta({ description: 'Fallback file for single page application sites.' })
      .exactOptional(),
    providerRepositoryId: z
      .string()
      .meta({ description: 'Repository ID of the repo linked to the site.' })
      .exactOptional(),
    providerBranch: z
      .string()
      .meta({ description: 'Production branch for the repo linked to the site.' })
      .exactOptional(),
    providerSilentMode: z
      .boolean()
      .meta({
        description:
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
      })
      .exactOptional(),
    providerRootDirectory: z
      .string()
      .meta({ description: 'Path to site code in the linked repo.' })
      .exactOptional(),
    specification: z
      .string()
      .meta({ description: 'Framework specification for the site and builds.' })
      .exactOptional(),
  }),
  response: SiteSchema,
})

export const getSitesFrameworksHandler = defineHandler({ response: FrameworkListSchema })

export const getSitesSpecificationsHandler = defineHandler({ response: SpecificationListSchema })

export const getSitesSiteIdHandler = defineHandler({
  param: z.object({ siteId: z.string() }),
  response: SiteSchema,
})

export const putSitesSiteIdHandler = defineHandler({
  param: z.object({ siteId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Site name. Max length: 128 chars.' }),
    framework: z
      .enum([
        'analog',
        'angular',
        'nextjs',
        'react',
        'nuxt',
        'vue',
        'sveltekit',
        'astro',
        'remix',
        'lynx',
        'flutter',
        'react-native',
        'vite',
        'other',
      ])
      .meta({ description: 'Sites framework.' }),
    enabled: z
      .boolean()
      .meta({
        description:
          "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
      })
      .exactOptional(),
    logging: z
      .boolean()
      .meta({
        description:
          'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
      })
      .exactOptional(),
    timeout: z.int().meta({ description: 'Maximum request time in seconds.' }).exactOptional(),
    installCommand: z.string().meta({ description: 'Install Command.' }).exactOptional(),
    buildCommand: z.string().meta({ description: 'Build Command.' }).exactOptional(),
    outputDirectory: z.string().meta({ description: 'Output Directory for site.' }).exactOptional(),
    buildRuntime: z
      .enum([
        'node-14.5',
        'node-16.0',
        'node-18.0',
        'node-19.0',
        'node-20.0',
        'node-21.0',
        'node-22',
        'php-8.0',
        'php-8.1',
        'php-8.2',
        'php-8.3',
        'ruby-3.0',
        'ruby-3.1',
        'ruby-3.2',
        'ruby-3.3',
        'python-3.8',
        'python-3.9',
        'python-3.10',
        'python-3.11',
        'python-3.12',
        'python-ml-3.11',
        'python-ml-3.12',
        'deno-1.21',
        'deno-1.24',
        'deno-1.35',
        'deno-1.40',
        'deno-1.46',
        'deno-2.0',
        'dart-2.15',
        'dart-2.16',
        'dart-2.17',
        'dart-2.18',
        'dart-2.19',
        'dart-3.0',
        'dart-3.1',
        'dart-3.3',
        'dart-3.5',
        'dart-3.8',
        'dotnet-6.0',
        'dotnet-7.0',
        'dotnet-8.0',
        'java-8.0',
        'java-11.0',
        'java-17.0',
        'java-18.0',
        'java-21.0',
        'java-22',
        'swift-5.5',
        'swift-5.8',
        'swift-5.9',
        'swift-5.10',
        'kotlin-1.6',
        'kotlin-1.8',
        'kotlin-1.9',
        'kotlin-2.0',
        'cpp-17',
        'cpp-20',
        'bun-1.0',
        'bun-1.1',
        'go-1.23',
        'static-1',
        'flutter-3.24',
        'flutter-3.27',
        'flutter-3.29',
        'flutter-3.32',
      ])
      .meta({ description: 'Runtime to use during build step.' })
      .exactOptional(),
    adapter: z
      .enum(['static', 'ssr'])
      .meta({
        description:
          'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
      })
      .exactOptional(),
    fallbackFile: z
      .string()
      .meta({ description: 'Fallback file for single page application sites.' })
      .exactOptional(),
    installationId: z
      .string()
      .meta({
        description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
      })
      .exactOptional(),
    providerRepositoryId: z
      .string()
      .meta({ description: 'Repository ID of the repo linked to the site.' })
      .exactOptional(),
    providerBranch: z
      .string()
      .meta({ description: 'Production branch for the repo linked to the site.' })
      .exactOptional(),
    providerSilentMode: z
      .boolean()
      .meta({
        description:
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
      })
      .exactOptional(),
    providerRootDirectory: z
      .string()
      .meta({ description: 'Path to site code in the linked repo.' })
      .exactOptional(),
    specification: z
      .string()
      .meta({ description: 'Framework specification for the site and builds.' })
      .exactOptional(),
  }),
  response: SiteSchema,
})

export const deleteSitesSiteIdHandler = defineHandler({ param: z.object({ siteId: z.string() }) })

export const patchSitesSiteIdDeploymentHandler = defineHandler({
  param: z.object({ siteId: z.string() }),
  json: z.object({ deploymentId: z.string().meta({ description: 'Deployment ID.' }) }),
  response: SiteSchema,
})

export const getSitesSiteIdDeploymentsHandler = defineHandler({
  param: z.object({ siteId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: DeploymentListSchema,
})

export const postSitesSiteIdDeploymentsHandler = defineHandler({
  param: z.object({ siteId: z.string() }),
  form: z.object({
    installCommand: z.string().meta({ description: 'Install Commands.' }).exactOptional(),
    buildCommand: z.string().meta({ description: 'Build Commands.' }).exactOptional(),
    outputDirectory: z.string().meta({ description: 'Output Directory.' }).exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
      }),
    activate: z
      .stringbool()
      .meta({ description: 'Automatically activate the deployment when it is finished building.' }),
  }),
  response: DeploymentSchema,
})

export const postSitesSiteIdDeploymentsDuplicateHandler = defineHandler({
  param: z.object({ siteId: z.string() }),
  json: z.object({ deploymentId: z.string().meta({ description: 'Deployment ID.' }) }),
  response: DeploymentSchema,
})

export const postSitesSiteIdDeploymentsTemplateHandler = defineHandler({
  param: z.object({ siteId: z.string() }),
  json: z.object({
    repository: z.string().meta({ description: 'Repository name of the template.' }),
    owner: z.string().meta({ description: 'The name of the owner of the template.' }),
    rootDirectory: z.string().meta({ description: 'Path to site code in the template repo.' }),
    version: z
      .string()
      .meta({ description: 'Version (tag) for the repo linked to the site template.' }),
    activate: z
      .boolean()
      .meta({ description: 'Automatically activate the deployment when it is finished building.' })
      .exactOptional(),
  }),
  response: DeploymentSchema,
})

export const postSitesSiteIdDeploymentsVcsHandler = defineHandler({
  param: z.object({ siteId: z.string() }),
  json: z.object({
    type: z
      .enum(['branch', 'commit', 'tag'])
      .meta({ description: 'Type of reference passed. Allowed values are: branch, commit' }),
    reference: z
      .string()
      .meta({
        description:
          'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
      }),
    activate: z
      .boolean()
      .meta({ description: 'Automatically activate the deployment when it is finished building.' })
      .exactOptional(),
  }),
  response: DeploymentSchema,
})

export const getSitesSiteIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ siteId: z.string(), deploymentId: z.string() }),
  response: DeploymentSchema,
})

export const deleteSitesSiteIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ siteId: z.string(), deploymentId: z.string() }),
})

export const getSitesSiteIdDeploymentsDeploymentIdDownloadHandler = defineHandler({
  param: z.object({ siteId: z.string(), deploymentId: z.string() }),
  query: z.object({ type: z.enum(['source', 'output']).default('source').exactOptional() }),
})

export const patchSitesSiteIdDeploymentsDeploymentIdStatusHandler = defineHandler({
  param: z.object({ siteId: z.string(), deploymentId: z.string() }),
  response: DeploymentSchema,
})

export const getSitesSiteIdLogsHandler = defineHandler({
  param: z.object({ siteId: z.string() }),
  query: z.object({ queries: z.string().exactOptional() }),
  response: ExecutionListSchema,
})

export const getSitesSiteIdLogsLogIdHandler = defineHandler({
  param: z.object({ siteId: z.string(), logId: z.string() }),
  response: ExecutionSchema,
})

export const deleteSitesSiteIdLogsLogIdHandler = defineHandler({
  param: z.object({ siteId: z.string(), logId: z.string() }),
})

export const getSitesSiteIdVariablesHandler = defineHandler({
  param: z.object({ siteId: z.string() }),
  response: VariableListSchema,
})

export const postSitesSiteIdVariablesHandler = defineHandler({
  param: z.object({ siteId: z.string() }),
  json: z.object({
    key: z.string().meta({ description: 'Variable key. Max length: 255 chars.' }),
    value: z.string().meta({ description: 'Variable value. Max length: 8192 chars.' }),
    secret: z
      .boolean()
      .meta({
        description:
          'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
      })
      .exactOptional(),
  }),
  response: VariableSchema,
})

export const getSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: z.object({ siteId: z.string(), variableId: z.string() }),
  response: VariableSchema,
})

export const putSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: z.object({ siteId: z.string(), variableId: z.string() }),
  json: z.object({
    key: z.string().meta({ description: 'Variable key. Max length: 255 chars.' }),
    value: z
      .string()
      .meta({ description: 'Variable value. Max length: 8192 chars.' })
      .exactOptional(),
    secret: z
      .boolean()
      .meta({
        description:
          'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
      })
      .exactOptional(),
  }),
  response: VariableSchema,
})

export const deleteSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: z.object({ siteId: z.string(), variableId: z.string() }),
})

export const getStorageBucketsHandler = defineHandler({
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: BucketListSchema,
})

export const postStorageBucketsHandler = defineHandler({
  json: z.object({
    bucketId: z
      .string()
      .meta({
        description:
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Bucket name' }),
    permissions: z
      .array(z.string())
      .meta({
        description:
          'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      })
      .exactOptional(),
    fileSecurity: z
      .boolean()
      .meta({
        description:
          'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
      })
      .exactOptional(),
    maximumFileSize: z
      .int()
      .meta({ description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.' })
      .exactOptional(),
    allowedFileExtensions: z
      .array(z.string())
      .meta({
        description:
          'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
      })
      .exactOptional(),
    compression: z
      .enum(['none', 'gzip', 'zstd'])
      .meta({
        description:
          "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
      })
      .exactOptional(),
    encryption: z
      .boolean()
      .meta({
        description:
          "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
      })
      .exactOptional(),
    antivirus: z
      .boolean()
      .meta({
        description:
          "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
      })
      .exactOptional(),
  }),
  response: BucketSchema,
})

export const getStorageBucketsBucketIdHandler = defineHandler({
  param: z.object({ bucketId: z.string() }),
  response: BucketSchema,
})

export const putStorageBucketsBucketIdHandler = defineHandler({
  param: z.object({ bucketId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Bucket name' }),
    permissions: z
      .array(z.string())
      .meta({
        description:
          'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      })
      .exactOptional(),
    fileSecurity: z
      .boolean()
      .meta({
        description:
          'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
      })
      .exactOptional(),
    maximumFileSize: z
      .int()
      .meta({ description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.' })
      .exactOptional(),
    allowedFileExtensions: z
      .array(z.string())
      .meta({
        description:
          'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
      })
      .exactOptional(),
    compression: z
      .enum(['none', 'gzip', 'zstd'])
      .meta({
        description:
          "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
      })
      .exactOptional(),
    encryption: z
      .boolean()
      .meta({
        description:
          "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
      })
      .exactOptional(),
    antivirus: z
      .boolean()
      .meta({
        description:
          "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
      })
      .exactOptional(),
  }),
  response: BucketSchema,
})

export const deleteStorageBucketsBucketIdHandler = defineHandler({
  param: z.object({ bucketId: z.string() }),
})

export const getStorageBucketsBucketIdFilesHandler = defineHandler({
  param: z.object({ bucketId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: FileListSchema,
})

export const postStorageBucketsBucketIdFilesHandler = defineHandler({
  param: z.object({ bucketId: z.string() }),
  form: z.object({
    fileId: z
      .string()
      .meta({
        description:
          "File ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    file: z
      .string()
      .meta({
        description:
          'Binary file. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).',
      }),
    permissions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'An array of permission strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      })
      .exactOptional(),
  }),
  response: FileSchema,
})

export const getStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: z.object({ bucketId: z.string(), fileId: z.string() }),
  response: FileSchema,
})

export const putStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: z.object({ bucketId: z.string(), fileId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'Name of the file' }).exactOptional(),
    permissions: z
      .array(z.string())
      .meta({
        description:
          'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      })
      .exactOptional(),
  }),
  response: FileSchema,
})

export const deleteStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: z.object({ bucketId: z.string(), fileId: z.string() }),
})

export const getStorageBucketsBucketIdFilesFileIdDownloadHandler = defineHandler({
  param: z.object({ bucketId: z.string(), fileId: z.string() }),
  query: z.object({ token: z.string().default('').exactOptional() }),
})

export const getStorageBucketsBucketIdFilesFileIdPreviewHandler = defineHandler({
  param: z.object({ bucketId: z.string(), fileId: z.string() }),
  query: z.object({
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    gravity: z
      .enum([
        'center',
        'top-left',
        'top',
        'top-right',
        'left',
        'right',
        'bottom-left',
        'bottom',
        'bottom-right',
      ])
      .default('center')
      .exactOptional(),
    quality: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(-1)
      .exactOptional(),
    borderWidth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    borderColor: z.string().default('').exactOptional(),
    borderRadius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    opacity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .default(1)
      .exactOptional(),
    rotation: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    background: z.string().default('').exactOptional(),
    output: z.enum(['jpg', 'jpeg', 'png', 'webp', 'heic', 'avif', 'gif']).exactOptional(),
    token: z.string().default('').exactOptional(),
  }),
})

export const getStorageBucketsBucketIdFilesFileIdViewHandler = defineHandler({
  param: z.object({ bucketId: z.string(), fileId: z.string() }),
  query: z.object({ token: z.string().default('').exactOptional() }),
})

export const getTeamsHandler = defineHandler({
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: TeamListSchema,
})

export const postTeamsHandler = defineHandler({
  json: z.object({
    teamId: z
      .string()
      .meta({
        description:
          "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    name: z.string().meta({ description: 'Team name. Max length: 128 chars.' }),
    roles: z
      .array(z.string())
      .meta({
        description:
          'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
      })
      .exactOptional(),
  }),
  response: TeamSchema,
})

export const getTeamsTeamIdHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: TeamSchema,
})

export const putTeamsTeamIdHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'New team name. Max length: 128 chars.' }),
  }),
  response: TeamSchema,
})

export const deleteTeamsTeamIdHandler = defineHandler({ param: z.object({ teamId: z.string() }) })

export const getTeamsTeamIdMembershipsHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: MembershipListSchema,
})

export const postTeamsTeamIdMembershipsHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  json: z.object({
    email: z.string().meta({ description: 'Email of the new team member.' }).exactOptional(),
    userId: z
      .string()
      .meta({ description: 'ID of the user to be added to a team.' })
      .exactOptional(),
    phone: z
      .string()
      .meta({
        description:
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      })
      .exactOptional(),
    roles: z
      .array(z.string())
      .meta({
        description:
          'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
      }),
    url: z
      .string()
      .meta({
        description:
          'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the new team member. Max length: 128 chars.' })
      .exactOptional(),
  }),
  response: MembershipSchema,
})

export const getTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: z.object({ teamId: z.string(), membershipId: z.string() }),
  response: MembershipSchema,
})

export const deleteTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: z.object({ teamId: z.string(), membershipId: z.string() }),
})

export const patchTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: z.object({ teamId: z.string(), membershipId: z.string() }),
  json: z.object({
    roles: z
      .array(z.string())
      .meta({
        description:
          "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
      }),
  }),
  response: MembershipSchema,
})

export const patchTeamsTeamIdMembershipsMembershipIdStatusHandler = defineHandler({
  param: z.object({ teamId: z.string(), membershipId: z.string() }),
  json: z.object({
    userId: z.string().meta({ description: 'User ID.' }),
    secret: z.string().meta({ description: 'Secret key.' }),
  }),
  response: MembershipSchema,
})

export const getTeamsTeamIdPrefsHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  response: PreferencesSchema,
})

export const putTeamsTeamIdPrefsHandler = defineHandler({
  param: z.object({ teamId: z.string() }),
  json: z.object({ prefs: z.object({}).meta({ description: 'Prefs key-value JSON object.' }) }),
  response: PreferencesSchema,
})

export const getTokensBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: z.object({ bucketId: z.string(), fileId: z.string() }),
  query: z.object({ queries: z.string().exactOptional() }),
  response: ResourceTokenListSchema,
})

export const postTokensBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: z.object({ bucketId: z.string(), fileId: z.string() }),
  json: z.object({ expire: z.string().meta({ description: 'Token expiry date' }).exactOptional() }),
  response: ResourceTokenSchema,
})

export const getTokensTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string() }),
  response: ResourceTokenSchema,
})

export const deleteTokensTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string() }),
})

export const patchTokensTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string() }),
  json: z.object({
    expire: z.string().meta({ description: 'File token expiry date' }).exactOptional(),
  }),
  response: ResourceTokenSchema,
})

export const getUsersHandler = defineHandler({
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: UserListSchema,
})

export const postUsersHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    email: z.string().meta({ description: 'User email.' }).exactOptional(),
    phone: z
      .string()
      .meta({
        description:
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Plain text user password. Must be at least 8 chars.' })
      .exactOptional(),
    name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
  }),
  response: UserSchema,
})

export const postUsersArgon2Handler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    email: z.string().meta({ description: 'User email.' }),
    password: z.string().meta({ description: 'User password hashed using Argon2.' }),
    name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
  }),
  response: UserSchema,
})

export const postUsersBcryptHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    email: z.string().meta({ description: 'User email.' }),
    password: z.string().meta({ description: 'User password hashed using Bcrypt.' }),
    name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
  }),
  response: UserSchema,
})

export const getUsersIdentitiesHandler = defineHandler({
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: IdentityListSchema,
})

export const deleteUsersIdentitiesIdentityIdHandler = defineHandler({
  param: z.object({ identityId: z.string() }),
})

export const postUsersMd5Handler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    email: z.string().meta({ description: 'User email.' }),
    password: z.string().meta({ description: 'User password hashed using MD5.' }),
    name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
  }),
  response: UserSchema,
})

export const postUsersPhpassHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    email: z.string().meta({ description: 'User email.' }),
    password: z.string().meta({ description: 'User password hashed using PHPass.' }),
    name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
  }),
  response: UserSchema,
})

export const postUsersScryptHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    email: z.string().meta({ description: 'User email.' }),
    password: z.string().meta({ description: 'User password hashed using Scrypt.' }),
    passwordSalt: z.string().meta({ description: 'Optional salt used to hash password.' }),
    passwordCpu: z.int().meta({ description: 'Optional CPU cost used to hash password.' }),
    passwordMemory: z.int().meta({ description: 'Optional memory cost used to hash password.' }),
    passwordParallel: z
      .int()
      .meta({ description: 'Optional parallelization cost used to hash password.' }),
    passwordLength: z.int().meta({ description: 'Optional hash length used to hash password.' }),
    name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
  }),
  response: UserSchema,
})

export const postUsersScryptModifiedHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    email: z.string().meta({ description: 'User email.' }),
    password: z.string().meta({ description: 'User password hashed using Scrypt Modified.' }),
    passwordSalt: z.string().meta({ description: 'Salt used to hash password.' }),
    passwordSaltSeparator: z
      .string()
      .meta({ description: 'Salt separator used to hash password.' }),
    passwordSignerKey: z.string().meta({ description: 'Signer key used to hash password.' }),
    name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
  }),
  response: UserSchema,
})

export const postUsersShaHandler = defineHandler({
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    email: z.string().meta({ description: 'User email.' }),
    password: z.string().meta({ description: 'User password hashed using SHA.' }),
    passwordVersion: z
      .enum([
        'sha1',
        'sha224',
        'sha256',
        'sha384',
        'sha512/224',
        'sha512/256',
        'sha512',
        'sha3-224',
        'sha3-256',
        'sha3-384',
        'sha3-512',
      ])
      .meta({
        description:
          "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
      })
      .exactOptional(),
    name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
  }),
  response: UserSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: UserSchema,
})

export const deleteUsersUserIdHandler = defineHandler({ param: z.object({ userId: z.string() }) })

export const patchUsersUserIdEmailHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({ email: z.string().meta({ description: 'User email.' }) }),
  response: UserSchema,
})

export const postUsersUserIdJwtsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    sessionId: z
      .string()
      .meta({
        description:
          "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
      })
      .exactOptional(),
    duration: z
      .int()
      .meta({
        description:
          'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
      })
      .exactOptional(),
  }),
  response: JwtSchema,
})

export const putUsersUserIdLabelsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    labels: z
      .array(z.string())
      .meta({
        description:
          'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
      }),
  }),
  response: UserSchema,
})

export const getUsersUserIdLogsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: LogListSchema,
})

export const getUsersUserIdMembershipsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
    search: z.string().default('').exactOptional(),
  }),
  response: MembershipListSchema,
})

export const patchUsersUserIdMfaHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({ mfa: z.boolean().meta({ description: 'Enable or disable MFA.' }) }),
  response: UserSchema,
})

export const deleteUsersUserIdMfaAuthenticatorsTypeHandler = defineHandler({
  param: z.object({ userId: z.string(), type: z.literal('totp') }),
})

export const getUsersUserIdMfaFactorsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: MfaFactorsSchema,
})

export const getUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: MfaRecoveryCodesSchema,
})

export const putUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: MfaRecoveryCodesSchema,
})

export const patchUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: MfaRecoveryCodesSchema,
})

export const patchUsersUserIdNameHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({ name: z.string().meta({ description: 'User name. Max length: 128 chars.' }) }),
  response: UserSchema,
})

export const patchUsersUserIdPasswordHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    password: z.string().meta({ description: 'New user password. Must be at least 8 chars.' }),
  }),
  response: UserSchema,
})

export const patchUsersUserIdPhoneHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({ number: z.string().meta({ description: 'User phone number.' }) }),
  response: UserSchema,
})

export const getUsersUserIdPrefsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: PreferencesSchema,
})

export const patchUsersUserIdPrefsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({ prefs: z.object({}).meta({ description: 'Prefs key-value JSON object.' }) }),
  response: PreferencesSchema,
})

export const getUsersUserIdSessionsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: SessionListSchema,
})

export const postUsersUserIdSessionsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: SessionSchema,
})

export const deleteUsersUserIdSessionsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const deleteUsersUserIdSessionsSessionIdHandler = defineHandler({
  param: z.object({ userId: z.string(), sessionId: z.string() }),
})

export const patchUsersUserIdStatusHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    status: z
      .boolean()
      .meta({
        description:
          'User Status. To activate the user pass `true` and to block the user pass `false`.',
      }),
  }),
  response: UserSchema,
})

export const getUsersUserIdTargetsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    queries: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default([])
      .exactOptional(),
  }),
  response: TargetListSchema,
})

export const postUsersUserIdTargetsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    targetId: z
      .string()
      .meta({
        description:
          "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    providerType: z
      .enum(['email', 'sms', 'push'])
      .meta({
        description:
          'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
      }),
    identifier: z
      .string()
      .meta({ description: 'The target identifier (token, email, phone etc.)' }),
    providerId: z
      .string()
      .meta({
        description:
          'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
      })
      .exactOptional(),
  }),
  response: TargetSchema,
})

export const getUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: z.object({ userId: z.string(), targetId: z.string() }),
  response: TargetSchema,
})

export const deleteUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: z.object({ userId: z.string(), targetId: z.string() }),
})

export const patchUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: z.object({ userId: z.string(), targetId: z.string() }),
  json: z.object({
    identifier: z
      .string()
      .meta({ description: 'The target identifier (token, email, phone etc.)' })
      .exactOptional(),
    providerId: z
      .string()
      .meta({
        description:
          'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
      })
      .exactOptional(),
  }),
  response: TargetSchema,
})

export const postUsersUserIdTokensHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    length: z
      .int()
      .meta({ description: 'Token length in characters. The default length is 6 characters' })
      .exactOptional(),
    expire: z
      .int()
      .meta({
        description: 'Token expiration period in seconds. The default expiration is 15 minutes.',
      })
      .exactOptional(),
  }),
  response: TokenSchema,
})

export const patchUsersUserIdVerificationHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    emailVerification: z.boolean().meta({ description: 'User email verification status.' }),
  }),
  response: UserSchema,
})

export const patchUsersUserIdVerificationPhoneHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    phoneVerification: z.boolean().meta({ description: 'User phone verification status.' }),
  }),
  response: UserSchema,
})
