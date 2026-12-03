import * as z from 'zod'

export const AnySchema = z
  .any()
  .meta({ description: 'Any', examples: [[]] })
  .meta({ ref: 'any' })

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
  .meta({ ref: 'error' })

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
  .meta({ ref: 'document' })

export type Document = z.infer<typeof DocumentSchema>

export const DocumentListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of documents documents that matched your query.' }),
    documents: z.array(DocumentSchema).meta({ description: 'List of documents.' }),
  })
  .meta({ description: 'Documents List', examples: [{ total: 5, documents: '' }] })
  .meta({ ref: 'documentList' })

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
  .meta({ ref: 'attributeBoolean' })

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
  .meta({ ref: 'attributeInteger' })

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
  .meta({ ref: 'attributeFloat' })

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
  .meta({ ref: 'attributeEmail' })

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
  .meta({ ref: 'attributeEnum' })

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
  .meta({ ref: 'attributeUrl' })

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
  .meta({ ref: 'attributeIp' })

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
  .meta({ ref: 'attributeDatetime' })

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
  .meta({ ref: 'attributeRelationship' })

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
  .meta({ ref: 'attributeString' })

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
  .meta({ ref: 'index' })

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
  .meta({ ref: 'collection' })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of collections documents that matched your query.' }),
    collections: z.array(CollectionSchema).meta({ description: 'List of collections.' }),
  })
  .meta({ description: 'Collections List', examples: [{ total: 5, collections: '' }] })
  .meta({ ref: 'collectionList' })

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
  .meta({ ref: 'database' })

export type Database = z.infer<typeof DatabaseSchema>

export const DatabaseListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of databases documents that matched your query.' }),
    databases: z.array(DatabaseSchema).meta({ description: 'List of databases.' }),
  })
  .meta({ description: 'Databases List', examples: [{ total: 5, databases: '' }] })
  .meta({ ref: 'databaseList' })

export type DatabaseList = z.infer<typeof DatabaseListSchema>

export const IndexListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of indexes documents that matched your query.' }),
    indexes: z.array(IndexSchema).meta({ description: 'List of indexes.' }),
  })
  .meta({ description: 'Indexes List', examples: [{ total: 5, indexes: '' }] })
  .meta({ ref: 'indexList' })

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
  .meta({ ref: 'algoArgon2' })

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
  .meta({ ref: 'algoScrypt' })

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
  .meta({ ref: 'algoScryptModified' })

export type AlgoScryptModified = z.infer<typeof AlgoScryptModifiedSchema>

export const AlgoBcryptSchema = z
  .object({ type: z.string().meta({ description: 'Algo type.' }) })
  .meta({ description: 'AlgoBcrypt', examples: [{ type: 'bcrypt' }] })
  .meta({ ref: 'algoBcrypt' })

export type AlgoBcrypt = z.infer<typeof AlgoBcryptSchema>

export const AlgoPhpassSchema = z
  .object({ type: z.string().meta({ description: 'Algo type.' }) })
  .meta({ description: 'AlgoPHPass', examples: [{ type: 'phpass' }] })
  .meta({ ref: 'algoPhpass' })

export type AlgoPhpass = z.infer<typeof AlgoPhpassSchema>

export const AlgoShaSchema = z
  .object({ type: z.string().meta({ description: 'Algo type.' }) })
  .meta({ description: 'AlgoSHA', examples: [{ type: 'sha' }] })
  .meta({ ref: 'algoSha' })

export type AlgoSha = z.infer<typeof AlgoShaSchema>

export const AlgoMd5Schema = z
  .object({ type: z.string().meta({ description: 'Algo type.' }) })
  .meta({ description: 'AlgoMD5', examples: [{ type: 'md5' }] })
  .meta({ ref: 'algoMd5' })

export type AlgoMd5 = z.infer<typeof AlgoMd5Schema>

export const PreferencesSchema = z
  .any()
  .meta({
    description: 'Preferences',
    examples: [{ language: 'en', timezone: 'UTC', darkTheme: true }],
  })
  .meta({ ref: 'preferences' })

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
  .meta({ ref: 'target' })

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
  .meta({ ref: 'user' })

export type User = z.infer<typeof UserSchema>

export const UserListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of users documents that matched your query.' }),
    users: z.array(UserSchema).meta({ description: 'List of users.' }),
  })
  .meta({ description: 'Users List', examples: [{ total: 5, users: '' }] })
  .meta({ ref: 'userList' })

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
  .meta({ ref: 'session' })

export type Session = z.infer<typeof SessionSchema>

export const SessionListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of sessions documents that matched your query.' }),
    sessions: z.array(SessionSchema).meta({ description: 'List of sessions.' }),
  })
  .meta({ description: 'Sessions List', examples: [{ total: 5, sessions: '' }] })
  .meta({ ref: 'sessionList' })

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
  .meta({ ref: 'identity' })

export type Identity = z.infer<typeof IdentitySchema>

export const IdentityListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of identities documents that matched your query.' }),
    identities: z.array(IdentitySchema).meta({ description: 'List of identities.' }),
  })
  .meta({ description: 'Identities List', examples: [{ total: 5, identities: '' }] })
  .meta({ ref: 'identityList' })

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
  .meta({ ref: 'log' })

export type Log = z.infer<typeof LogSchema>

export const LogListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of logs documents that matched your query.' }),
    logs: z.array(LogSchema).meta({ description: 'List of logs.' }),
  })
  .meta({ description: 'Logs List', examples: [{ total: 5, logs: '' }] })
  .meta({ ref: 'logList' })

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
  .meta({ ref: 'file' })

export type File = z.infer<typeof FileSchema>

export const FileListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of files documents that matched your query.' }),
    files: z.array(FileSchema).meta({ description: 'List of files.' }),
  })
  .meta({ description: 'Files List', examples: [{ total: 5, files: '' }] })
  .meta({ ref: 'fileList' })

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
  .meta({ ref: 'bucket' })

export type Bucket = z.infer<typeof BucketSchema>

export const BucketListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of buckets documents that matched your query.' }),
    buckets: z.array(BucketSchema).meta({ description: 'List of buckets.' }),
  })
  .meta({ description: 'Buckets List', examples: [{ total: 5, buckets: '' }] })
  .meta({ ref: 'bucketList' })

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
  .meta({ ref: 'resourceToken' })

export type ResourceToken = z.infer<typeof ResourceTokenSchema>

export const ResourceTokenListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of tokens documents that matched your query.' }),
    tokens: z.array(ResourceTokenSchema).meta({ description: 'List of tokens.' }),
  })
  .meta({ description: 'Resource Tokens List', examples: [{ total: 5, tokens: '' }] })
  .meta({ ref: 'resourceTokenList' })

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
  .meta({ ref: 'team' })

export type Team = z.infer<typeof TeamSchema>

export const TeamListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of teams documents that matched your query.' }),
    teams: z.array(TeamSchema).meta({ description: 'List of teams.' }),
  })
  .meta({ description: 'Teams List', examples: [{ total: 5, teams: '' }] })
  .meta({ ref: 'teamList' })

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
  .meta({ ref: 'membership' })

export type Membership = z.infer<typeof MembershipSchema>

export const MembershipListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of memberships documents that matched your query.' }),
    memberships: z.array(MembershipSchema).meta({ description: 'List of memberships.' }),
  })
  .meta({ description: 'Memberships List', examples: [{ total: 5, memberships: '' }] })
  .meta({ ref: 'membershipList' })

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
  .meta({ ref: 'variable' })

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
  .meta({ ref: 'site' })

export type Site = z.infer<typeof SiteSchema>

export const SiteListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of sites documents that matched your query.' }),
    sites: z.array(SiteSchema).meta({ description: 'List of sites.' }),
  })
  .meta({ description: 'Sites List', examples: [{ total: 5, sites: '' }] })
  .meta({ ref: 'siteList' })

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
  .meta({ ref: 'function' })

export type Function = z.infer<typeof FunctionSchema>

export const FunctionListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of functions documents that matched your query.' }),
    functions: z.array(FunctionSchema).meta({ description: 'List of functions.' }),
  })
  .meta({ description: 'Functions List', examples: [{ total: 5, functions: '' }] })
  .meta({ ref: 'functionList' })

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
  .meta({ ref: 'frameworkAdapter' })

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
  .meta({ ref: 'framework' })

export type Framework = z.infer<typeof FrameworkSchema>

export const FrameworkListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of frameworks documents that matched your query.' }),
    frameworks: z.array(FrameworkSchema).meta({ description: 'List of frameworks.' }),
  })
  .meta({ description: 'Frameworks List', examples: [{ total: 5, frameworks: '' }] })
  .meta({ ref: 'frameworkList' })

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
  .meta({ ref: 'runtime' })

export type Runtime = z.infer<typeof RuntimeSchema>

export const RuntimeListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of runtimes documents that matched your query.' }),
    runtimes: z.array(RuntimeSchema).meta({ description: 'List of runtimes.' }),
  })
  .meta({ description: 'Runtimes List', examples: [{ total: 5, runtimes: '' }] })
  .meta({ ref: 'runtimeList' })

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
  .meta({ ref: 'deployment' })

export type Deployment = z.infer<typeof DeploymentSchema>

export const DeploymentListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of deployments documents that matched your query.' }),
    deployments: z.array(DeploymentSchema).meta({ description: 'List of deployments.' }),
  })
  .meta({ description: 'Deployments List', examples: [{ total: 5, deployments: '' }] })
  .meta({ ref: 'deploymentList' })

export type DeploymentList = z.infer<typeof DeploymentListSchema>

export const HeadersSchema = z
  .object({
    name: z.string().meta({ description: 'Header name.' }),
    value: z.string().meta({ description: 'Header value.' }),
  })
  .meta({ description: 'Headers', examples: [{ name: 'Content-Type', value: 'application/json' }] })
  .meta({ ref: 'headers' })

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
  .meta({ ref: 'execution' })

export type Execution = z.infer<typeof ExecutionSchema>

export const ExecutionListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of executions documents that matched your query.' }),
    executions: z.array(ExecutionSchema).meta({ description: 'List of executions.' }),
  })
  .meta({ description: 'Executions List', examples: [{ total: 5, executions: '' }] })
  .meta({ ref: 'executionList' })

export type ExecutionList = z.infer<typeof ExecutionListSchema>

export const CountrySchema = z
  .object({
    name: z.string().meta({ description: 'Country name.' }),
    code: z.string().meta({ description: 'Country two-character ISO 3166-1 alpha code.' }),
  })
  .meta({ description: 'Country', examples: [{ name: 'United States', code: 'US' }] })
  .meta({ ref: 'country' })

export type Country = z.infer<typeof CountrySchema>

export const CountryListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of countries documents that matched your query.' }),
    countries: z.array(CountrySchema).meta({ description: 'List of countries.' }),
  })
  .meta({ description: 'Countries List', examples: [{ total: 5, countries: '' }] })
  .meta({ ref: 'countryList' })

export type CountryList = z.infer<typeof CountryListSchema>

export const ContinentSchema = z
  .object({
    name: z.string().meta({ description: 'Continent name.' }),
    code: z.string().meta({ description: 'Continent two letter code.' }),
  })
  .meta({ description: 'Continent', examples: [{ name: 'Europe', code: 'EU' }] })
  .meta({ ref: 'continent' })

export type Continent = z.infer<typeof ContinentSchema>

export const ContinentListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of continents documents that matched your query.' }),
    continents: z.array(ContinentSchema).meta({ description: 'List of continents.' }),
  })
  .meta({ description: 'Continents List', examples: [{ total: 5, continents: '' }] })
  .meta({ ref: 'continentList' })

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
  .meta({ ref: 'language' })

export type Language = z.infer<typeof LanguageSchema>

export const LanguageListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of languages documents that matched your query.' }),
    languages: z.array(LanguageSchema).meta({ description: 'List of languages.' }),
  })
  .meta({ description: 'Languages List', examples: [{ total: 5, languages: '' }] })
  .meta({ ref: 'languageList' })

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
  .meta({ ref: 'currency' })

export type Currency = z.infer<typeof CurrencySchema>

export const CurrencyListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of currencies documents that matched your query.' }),
    currencies: z.array(CurrencySchema).meta({ description: 'List of currencies.' }),
  })
  .meta({ description: 'Currencies List', examples: [{ total: 5, currencies: '' }] })
  .meta({ ref: 'currencyList' })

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
  .meta({ ref: 'phone' })

export type Phone = z.infer<typeof PhoneSchema>

export const PhoneListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of phones documents that matched your query.' }),
    phones: z.array(PhoneSchema).meta({ description: 'List of phones.' }),
  })
  .meta({ description: 'Phones List', examples: [{ total: 5, phones: '' }] })
  .meta({ ref: 'phoneList' })

export type PhoneList = z.infer<typeof PhoneListSchema>

export const VariableListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of variables documents that matched your query.' }),
    variables: z.array(VariableSchema).meta({ description: 'List of variables.' }),
  })
  .meta({ description: 'Variables List', examples: [{ total: 5, variables: '' }] })
  .meta({ ref: 'variableList' })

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
  .meta({ ref: 'localeCode' })

export type LocaleCode = z.infer<typeof LocaleCodeSchema>

export const LocaleCodeListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of localeCodes documents that matched your query.' }),
    localeCodes: z.array(LocaleCodeSchema).meta({ description: 'List of localeCodes.' }),
  })
  .meta({ description: 'Locale codes list', examples: [{ total: 5, localeCodes: '' }] })
  .meta({ ref: 'localeCodeList' })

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
  .meta({ ref: 'provider' })

export type Provider = z.infer<typeof ProviderSchema>

export const ProviderListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of providers documents that matched your query.' }),
    providers: z.array(ProviderSchema).meta({ description: 'List of providers.' }),
  })
  .meta({ description: 'Provider list', examples: [{ total: 5, providers: '' }] })
  .meta({ ref: 'providerList' })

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
  .meta({ ref: 'message' })

export type Message = z.infer<typeof MessageSchema>

export const MessageListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of messages documents that matched your query.' }),
    messages: z.array(MessageSchema).meta({ description: 'List of messages.' }),
  })
  .meta({ description: 'Message list', examples: [{ total: 5, messages: '' }] })
  .meta({ ref: 'messageList' })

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
  .meta({ ref: 'topic' })

export type Topic = z.infer<typeof TopicSchema>

export const TopicListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of topics documents that matched your query.' }),
    topics: z.array(TopicSchema).meta({ description: 'List of topics.' }),
  })
  .meta({ description: 'Topic list', examples: [{ total: 5, topics: '' }] })
  .meta({ ref: 'topicList' })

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
  .meta({ ref: 'subscriber' })

export type Subscriber = z.infer<typeof SubscriberSchema>

export const SubscriberListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of subscribers documents that matched your query.' }),
    subscribers: z.array(SubscriberSchema).meta({ description: 'List of subscribers.' }),
  })
  .meta({ description: 'Subscriber list', examples: [{ total: 5, subscribers: '' }] })
  .meta({ ref: 'subscriberList' })

export type SubscriberList = z.infer<typeof SubscriberListSchema>

export const TargetListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of targets documents that matched your query.' }),
    targets: z.array(TargetSchema).meta({ description: 'List of targets.' }),
  })
  .meta({ description: 'Target list', examples: [{ total: 5, targets: '' }] })
  .meta({ ref: 'targetList' })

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
  .meta({ ref: 'specification' })

export type Specification = z.infer<typeof SpecificationSchema>

export const SpecificationListSchema = z
  .object({
    total: z
      .int32()
      .meta({ description: 'Total number of specifications documents that matched your query.' }),
    specifications: z.array(SpecificationSchema).meta({ description: 'List of specifications.' }),
  })
  .meta({ description: 'Specifications List', examples: [{ total: 5, specifications: '' }] })
  .meta({ ref: 'specificationList' })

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
  .meta({ ref: 'attributeList' })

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
  .meta({ ref: 'token' })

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
  .meta({ ref: 'jwt' })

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
  .meta({ ref: 'locale' })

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
  .meta({ ref: 'healthAntivirus' })

export type HealthAntivirus = z.infer<typeof HealthAntivirusSchema>

export const HealthQueueSchema = z
  .object({ size: z.int32().meta({ description: 'Amount of actions in the queue.' }) })
  .meta({ description: 'Health Queue', examples: [{ size: 8 }] })
  .meta({ ref: 'healthQueue' })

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
  .meta({ ref: 'healthStatus' })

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
  .meta({ ref: 'healthCertificate' })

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
  .meta({ ref: 'healthTime' })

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
  .meta({ ref: 'mfaChallenge' })

export type MfaChallenge = z.infer<typeof MfaChallengeSchema>

export const MfaRecoveryCodesSchema = z
  .object({ recoveryCodes: z.array(z.string()).meta({ description: 'Recovery codes.' }) })
  .meta({
    description: 'MFA Recovery Codes',
    examples: [{ recoveryCodes: ['a3kf0-s0cl2', 's0co1-as98s'] }],
  })
  .meta({ ref: 'mfaRecoveryCodes' })

export type MfaRecoveryCodes = z.infer<typeof MfaRecoveryCodesSchema>

export const MfaTypeSchema = z
  .object({
    secret: z.string().meta({ description: 'Secret token used for TOTP factor.' }),
    uri: z.string().meta({ description: 'URI for authenticator apps.' }),
  })
  .meta({ description: 'MFAType', examples: [{ secret: true, uri: true }] })
  .meta({ ref: 'mfaType' })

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
  .meta({ ref: 'mfaFactors' })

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
