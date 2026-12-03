import { Type, type Static } from 'typebox'

export const AnySchema = Type.Any({ ref: 'any', description: 'Any', examples: [[]] })

export type Any = Static<typeof AnySchema>

export const ErrorSchema = Type.Object(
  {
    message: Type.String({ description: 'Error message.' }),
    code: Type.String({ description: 'Error code.' }),
    type: Type.String({
      description:
        'Error type. You can learn more about all the error types at https://appwrite.io/docs/error-codes#errorTypes',
    }),
    version: Type.String({ description: 'Server version number.' }),
  },
  {
    ref: 'error',
    description: 'Error',
    examples: [{ message: 'Not found', code: '404', type: 'not_found', version: '1.0' }],
  },
)

export type Error = Static<typeof ErrorSchema>

export const DocumentSchema = Type.Object(
  {
    $id: Type.String({ description: 'Document ID.' }),
    $sequence: Type.Integer({
      description: 'Document automatically incrementing ID.',
      readOnly: true,
    }),
    $collectionId: Type.String({ description: 'Collection ID.', readOnly: true }),
    $databaseId: Type.String({ description: 'Database ID.', readOnly: true }),
    $createdAt: Type.String({ description: 'Document creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Document update date in ISO 8601 format.' }),
    $permissions: Type.Array(Type.String(), {
      description:
        'Document permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
  },
  {
    ref: 'document',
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
  },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of documents documents that matched your query.',
    }),
    documents: Type.Array(DocumentSchema, { description: 'List of documents.' }),
  },
  { ref: 'documentList', description: 'Documents List', examples: [{ total: 5, documents: '' }] },
)

export type DocumentList = Static<typeof DocumentListSchema>

export const AttributeBooleanSchema = Type.Object(
  {
    key: Type.String({ description: 'Attribute Key.' }),
    type: Type.String({ description: 'Attribute type.' }),
    status: Type.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: Type.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: Type.Boolean({ description: 'Is attribute required?' }),
    array: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Is attribute an array?' }), Type.Null()]),
    ),
    $createdAt: Type.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Attribute update date in ISO 8601 format.' }),
    default: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'attributeBoolean',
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
  },
)

export type AttributeBoolean = Static<typeof AttributeBooleanSchema>

export const AttributeIntegerSchema = Type.Object(
  {
    key: Type.String({ description: 'Attribute Key.' }),
    type: Type.String({ description: 'Attribute type.' }),
    status: Type.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: Type.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: Type.Boolean({ description: 'Is attribute required?' }),
    array: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Is attribute an array?' }), Type.Null()]),
    ),
    $createdAt: Type.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Attribute update date in ISO 8601 format.' }),
    min: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Minimum value to enforce for new documents.' }),
        Type.Null(),
      ]),
    ),
    max: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Maximum value to enforce for new documents.' }),
        Type.Null(),
      ]),
    ),
    default: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'attributeInteger',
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
  },
)

export type AttributeInteger = Static<typeof AttributeIntegerSchema>

export const AttributeFloatSchema = Type.Object(
  {
    key: Type.String({ description: 'Attribute Key.' }),
    type: Type.String({ description: 'Attribute type.' }),
    status: Type.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: Type.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: Type.Boolean({ description: 'Is attribute required?' }),
    array: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Is attribute an array?' }), Type.Null()]),
    ),
    $createdAt: Type.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Attribute update date in ISO 8601 format.' }),
    min: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Minimum value to enforce for new documents.' }),
        Type.Null(),
      ]),
    ),
    max: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Maximum value to enforce for new documents.' }),
        Type.Null(),
      ]),
    ),
    default: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'attributeFloat',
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
  },
)

export type AttributeFloat = Static<typeof AttributeFloatSchema>

export const AttributeEmailSchema = Type.Object(
  {
    key: Type.String({ description: 'Attribute Key.' }),
    type: Type.String({ description: 'Attribute type.' }),
    status: Type.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: Type.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: Type.Boolean({ description: 'Is attribute required?' }),
    array: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Is attribute an array?' }), Type.Null()]),
    ),
    $createdAt: Type.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Attribute update date in ISO 8601 format.' }),
    format: Type.String({ description: 'String format.' }),
    default: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'attributeEmail',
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
  },
)

export type AttributeEmail = Static<typeof AttributeEmailSchema>

export const AttributeEnumSchema = Type.Object(
  {
    key: Type.String({ description: 'Attribute Key.' }),
    type: Type.String({ description: 'Attribute type.' }),
    status: Type.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: Type.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: Type.Boolean({ description: 'Is attribute required?' }),
    array: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Is attribute an array?' }), Type.Null()]),
    ),
    $createdAt: Type.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Attribute update date in ISO 8601 format.' }),
    elements: Type.Array(Type.String(), { description: 'Array of elements in enumerated type.' }),
    format: Type.String({ description: 'String format.' }),
    default: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'attributeEnum',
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
  },
)

export type AttributeEnum = Static<typeof AttributeEnumSchema>

export const AttributeUrlSchema = Type.Object(
  {
    key: Type.String({ description: 'Attribute Key.' }),
    type: Type.String({ description: 'Attribute type.' }),
    status: Type.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: Type.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: Type.Boolean({ description: 'Is attribute required?' }),
    array: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Is attribute an array?' }), Type.Null()]),
    ),
    $createdAt: Type.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Attribute update date in ISO 8601 format.' }),
    format: Type.String({ description: 'String format.' }),
    default: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'attributeUrl',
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
  },
)

export type AttributeUrl = Static<typeof AttributeUrlSchema>

export const AttributeIpSchema = Type.Object(
  {
    key: Type.String({ description: 'Attribute Key.' }),
    type: Type.String({ description: 'Attribute type.' }),
    status: Type.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: Type.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: Type.Boolean({ description: 'Is attribute required?' }),
    array: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Is attribute an array?' }), Type.Null()]),
    ),
    $createdAt: Type.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Attribute update date in ISO 8601 format.' }),
    format: Type.String({ description: 'String format.' }),
    default: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'attributeIp',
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
  },
)

export type AttributeIp = Static<typeof AttributeIpSchema>

export const AttributeDatetimeSchema = Type.Object(
  {
    key: Type.String({ description: 'Attribute Key.' }),
    type: Type.String({ description: 'Attribute type.' }),
    status: Type.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: Type.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: Type.Boolean({ description: 'Is attribute required?' }),
    array: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Is attribute an array?' }), Type.Null()]),
    ),
    $createdAt: Type.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Attribute update date in ISO 8601 format.' }),
    format: Type.String({ description: 'ISO 8601 format.' }),
    default: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Default value for attribute when not provided. Only null is optional',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'attributeDatetime',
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
  },
)

export type AttributeDatetime = Static<typeof AttributeDatetimeSchema>

export const AttributeRelationshipSchema = Type.Object(
  {
    key: Type.String({ description: 'Attribute Key.' }),
    type: Type.String({ description: 'Attribute type.' }),
    status: Type.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: Type.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: Type.Boolean({ description: 'Is attribute required?' }),
    array: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Is attribute an array?' }), Type.Null()]),
    ),
    $createdAt: Type.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Attribute update date in ISO 8601 format.' }),
    relatedCollection: Type.String({ description: 'The ID of the related collection.' }),
    relationType: Type.String({ description: 'The type of the relationship.' }),
    twoWay: Type.Boolean({ description: 'Is the relationship two-way?' }),
    twoWayKey: Type.String({ description: 'The key of the two-way relationship.' }),
    onDelete: Type.String({
      description: 'How deleting the parent document will propagate to child documents.',
    }),
    side: Type.String({
      description: 'Whether this is the parent or child side of the relationship',
    }),
  },
  {
    ref: 'attributeRelationship',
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
  },
)

export type AttributeRelationship = Static<typeof AttributeRelationshipSchema>

export const AttributeStringSchema = Type.Object(
  {
    key: Type.String({ description: 'Attribute Key.' }),
    type: Type.String({ description: 'Attribute type.' }),
    status: Type.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: Type.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: Type.Boolean({ description: 'Is attribute required?' }),
    array: Type.Optional(
      Type.Union([Type.Boolean({ description: 'Is attribute an array?' }), Type.Null()]),
    ),
    $createdAt: Type.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Attribute update date in ISO 8601 format.' }),
    size: Type.Integer({ description: 'Attribute size.' }),
    default: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        Type.Null(),
      ]),
    ),
    encrypt: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Defines whether this attribute is encrypted or not.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'attributeString',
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
  },
)

export type AttributeString = Static<typeof AttributeStringSchema>

export const IndexSchema = Type.Object(
  {
    key: Type.String({ description: 'Index Key.' }),
    type: Type.String({ description: 'Index type.' }),
    status: Type.String({
      description:
        'Index status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: Type.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an index.',
    }),
    attributes: Type.Array(Type.String(), { description: 'Index attributes.' }),
    lengths: Type.Array(Type.Integer(), { description: 'Index attributes length.' }),
    orders: Type.Optional(
      Type.Union([Type.Array(Type.String(), { description: 'Index orders.' }), Type.Null()]),
    ),
    $createdAt: Type.String({ description: 'Index creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Index update date in ISO 8601 format.' }),
  },
  {
    ref: 'index',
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
  },
)

export type Index = Static<typeof IndexSchema>

export const CollectionSchema = Type.Object(
  {
    $id: Type.String({ description: 'Collection ID.' }),
    $createdAt: Type.String({ description: 'Collection creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Collection update date in ISO 8601 format.' }),
    $permissions: Type.Array(Type.String(), {
      description:
        'Collection permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
    databaseId: Type.String({ description: 'Database ID.' }),
    name: Type.String({ description: 'Collection name.' }),
    enabled: Type.Boolean({
      description:
        "Collection enabled. Can be 'enabled' or 'disabled'. When disabled, the collection is inaccessible to users, but remains accessible to Server SDKs using API keys.",
    }),
    documentSecurity: Type.Boolean({
      description:
        'Whether document-level permissions are enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
    attributes: Type.Array(
      Type.Union([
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
      { description: 'Collection attributes.' },
    ),
    indexes: Type.Array(IndexSchema, { description: 'Collection indexes.' }),
  },
  {
    ref: 'collection',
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
  },
)

export type Collection = Static<typeof CollectionSchema>

export const CollectionListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of collections documents that matched your query.',
    }),
    collections: Type.Array(CollectionSchema, { description: 'List of collections.' }),
  },
  {
    ref: 'collectionList',
    description: 'Collections List',
    examples: [{ total: 5, collections: '' }],
  },
)

export type CollectionList = Static<typeof CollectionListSchema>

export const DatabaseSchema = Type.Object(
  {
    $id: Type.String({ description: 'Database ID.' }),
    name: Type.String({ description: 'Database name.' }),
    $createdAt: Type.String({ description: 'Database creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Database update date in ISO 8601 format.' }),
    enabled: Type.Boolean({
      description:
        "If database is enabled. Can be 'enabled' or 'disabled'. When disabled, the database is inaccessible to users, but remains accessible to Server SDKs using API keys.",
    }),
  },
  {
    ref: 'database',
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
  },
)

export type Database = Static<typeof DatabaseSchema>

export const DatabaseListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of databases documents that matched your query.',
    }),
    databases: Type.Array(DatabaseSchema, { description: 'List of databases.' }),
  },
  { ref: 'databaseList', description: 'Databases List', examples: [{ total: 5, databases: '' }] },
)

export type DatabaseList = Static<typeof DatabaseListSchema>

export const IndexListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of indexes documents that matched your query.',
    }),
    indexes: Type.Array(IndexSchema, { description: 'List of indexes.' }),
  },
  { ref: 'indexList', description: 'Indexes List', examples: [{ total: 5, indexes: '' }] },
)

export type IndexList = Static<typeof IndexListSchema>

export const AlgoArgon2Schema = Type.Object(
  {
    type: Type.String({ description: 'Algo type.' }),
    memoryCost: Type.Integer({ description: 'Memory used to compute hash.' }),
    timeCost: Type.Integer({ description: 'Amount of time consumed to compute hash' }),
    threads: Type.Integer({ description: 'Number of threads used to compute hash.' }),
  },
  {
    ref: 'algoArgon2',
    description: 'AlgoArgon2',
    examples: [{ type: 'argon2', memoryCost: 65536, timeCost: 4, threads: 3 }],
  },
)

export type AlgoArgon2 = Static<typeof AlgoArgon2Schema>

export const AlgoScryptSchema = Type.Object(
  {
    type: Type.String({ description: 'Algo type.' }),
    costCpu: Type.Integer({ description: 'CPU complexity of computed hash.' }),
    costMemory: Type.Integer({ description: 'Memory complexity of computed hash.' }),
    costParallel: Type.Integer({ description: 'Parallelization of computed hash.' }),
    length: Type.Integer({ description: 'Length used to compute hash.' }),
  },
  {
    ref: 'algoScrypt',
    description: 'AlgoScrypt',
    examples: [{ type: 'scrypt', costCpu: 8, costMemory: 14, costParallel: 1, length: 64 }],
  },
)

export type AlgoScrypt = Static<typeof AlgoScryptSchema>

export const AlgoScryptModifiedSchema = Type.Object(
  {
    type: Type.String({ description: 'Algo type.' }),
    salt: Type.String({ description: 'Salt used to compute hash.' }),
    saltSeparator: Type.String({ description: 'Separator used to compute hash.' }),
    signerKey: Type.String({ description: 'Key used to compute hash.' }),
  },
  {
    ref: 'algoScryptModified',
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
  },
)

export type AlgoScryptModified = Static<typeof AlgoScryptModifiedSchema>

export const AlgoBcryptSchema = Type.Object(
  { type: Type.String({ description: 'Algo type.' }) },
  { ref: 'algoBcrypt', description: 'AlgoBcrypt', examples: [{ type: 'bcrypt' }] },
)

export type AlgoBcrypt = Static<typeof AlgoBcryptSchema>

export const AlgoPhpassSchema = Type.Object(
  { type: Type.String({ description: 'Algo type.' }) },
  { ref: 'algoPhpass', description: 'AlgoPHPass', examples: [{ type: 'phpass' }] },
)

export type AlgoPhpass = Static<typeof AlgoPhpassSchema>

export const AlgoShaSchema = Type.Object(
  { type: Type.String({ description: 'Algo type.' }) },
  { ref: 'algoSha', description: 'AlgoSHA', examples: [{ type: 'sha' }] },
)

export type AlgoSha = Static<typeof AlgoShaSchema>

export const AlgoMd5Schema = Type.Object(
  { type: Type.String({ description: 'Algo type.' }) },
  { ref: 'algoMd5', description: 'AlgoMD5', examples: [{ type: 'md5' }] },
)

export type AlgoMd5 = Static<typeof AlgoMd5Schema>

export const PreferencesSchema = Type.Any({
  ref: 'preferences',
  description: 'Preferences',
  examples: [{ language: 'en', timezone: 'UTC', darkTheme: true }],
})

export type Preferences = Static<typeof PreferencesSchema>

export const TargetSchema = Type.Object(
  {
    $id: Type.String({ description: 'Target ID.' }),
    $createdAt: Type.String({ description: 'Target creation time in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Target update date in ISO 8601 format.' }),
    name: Type.String({ description: 'Target Name.' }),
    userId: Type.String({ description: 'User ID.' }),
    providerId: Type.Optional(
      Type.Union([Type.String({ description: 'Provider ID.' }), Type.Null()]),
    ),
    providerType: Type.String({
      description:
        'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
    }),
    identifier: Type.String({ description: 'The target identifier.' }),
    expired: Type.Boolean({ description: 'Is the target expired.' }),
  },
  {
    ref: 'target',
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
  },
)

export type Target = Static<typeof TargetSchema>

export const UserSchema = Type.Object(
  {
    $id: Type.String({ description: 'User ID.' }),
    $createdAt: Type.String({ description: 'User creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'User update date in ISO 8601 format.' }),
    name: Type.String({ description: 'User name.' }),
    password: Type.Optional(
      Type.Union([Type.String({ description: 'Hashed user password.' }), Type.Null()]),
    ),
    hash: Type.Optional(
      Type.Union([Type.String({ description: 'Password hashing algorithm.' }), Type.Null()]),
    ),
    hashOptions: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'Password hashing algorithm configuration.' }),
        Type.Null(),
      ]),
    ),
    registration: Type.String({ description: 'User registration date in ISO 8601 format.' }),
    status: Type.Boolean({
      description: 'User status. Pass `true` for enabled and `false` for disabled.',
    }),
    labels: Type.Array(Type.String(), { description: 'Labels for the user.' }),
    passwordUpdate: Type.String({ description: 'Password update time in ISO 8601 format.' }),
    email: Type.String({ description: 'User email address.' }),
    phone: Type.String({ description: 'User phone number in E.164 format.' }),
    emailVerification: Type.Boolean({ description: 'Email verification status.' }),
    phoneVerification: Type.Boolean({ description: 'Phone verification status.' }),
    mfa: Type.Boolean({ description: 'Multi factor authentication status.' }),
    prefs: Type.Object({}, { description: 'User preferences as a key-value object' }),
    targets: Type.Array(TargetSchema, {
      description:
        'A user-owned message receiver. A single user may have multiple e.g. emails, phones, and a browser. Each target is registered with a single provider.',
    }),
    accessedAt: Type.String({
      description:
        'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
    }),
  },
  {
    ref: 'user',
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
  },
)

export type User = Static<typeof UserSchema>

export const UserListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of users documents that matched your query.',
    }),
    users: Type.Array(UserSchema, { description: 'List of users.' }),
  },
  { ref: 'userList', description: 'Users List', examples: [{ total: 5, users: '' }] },
)

export type UserList = Static<typeof UserListSchema>

export const SessionSchema = Type.Object(
  {
    $id: Type.String({ description: 'Session ID.' }),
    $createdAt: Type.String({ description: 'Session creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Session update date in ISO 8601 format.' }),
    userId: Type.String({ description: 'User ID.' }),
    expire: Type.String({ description: 'Session expiration date in ISO 8601 format.' }),
    provider: Type.String({ description: 'Session Provider.' }),
    providerUid: Type.String({ description: 'Session Provider User ID.' }),
    providerAccessToken: Type.String({ description: 'Session Provider Access Token.' }),
    providerAccessTokenExpiry: Type.String({
      description: 'The date of when the access token expires in ISO 8601 format.',
    }),
    providerRefreshToken: Type.String({ description: 'Session Provider Refresh Token.' }),
    ip: Type.String({ description: 'IP in use when the session was created.' }),
    osCode: Type.String({
      description:
        'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
    }),
    osName: Type.String({ description: 'Operating system name.' }),
    osVersion: Type.String({ description: 'Operating system version.' }),
    clientType: Type.String({ description: 'Client type.' }),
    clientCode: Type.String({
      description:
        'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
    }),
    clientName: Type.String({ description: 'Client name.' }),
    clientVersion: Type.String({ description: 'Client version.' }),
    clientEngine: Type.String({ description: 'Client engine name.' }),
    clientEngineVersion: Type.String({ description: 'Client engine name.' }),
    deviceName: Type.String({ description: 'Device name.' }),
    deviceBrand: Type.String({ description: 'Device brand name.' }),
    deviceModel: Type.String({ description: 'Device model name.' }),
    countryCode: Type.String({ description: 'Country two-character ISO 3166-1 alpha code.' }),
    countryName: Type.String({ description: 'Country name.' }),
    current: Type.Boolean({ description: 'Returns true if this the current user session.' }),
    factors: Type.Array(Type.String(), {
      description: 'Returns a list of active session factors.',
    }),
    secret: Type.String({
      description:
        'Secret used to authenticate the user. Only included if the request was made with an API key',
    }),
    mfaUpdatedAt: Type.String({
      description:
        'Most recent date in ISO 8601 format when the session successfully passed MFA challenge.',
    }),
  },
  {
    ref: 'session',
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
  },
)

export type Session = Static<typeof SessionSchema>

export const SessionListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of sessions documents that matched your query.',
    }),
    sessions: Type.Array(SessionSchema, { description: 'List of sessions.' }),
  },
  { ref: 'sessionList', description: 'Sessions List', examples: [{ total: 5, sessions: '' }] },
)

export type SessionList = Static<typeof SessionListSchema>

export const IdentitySchema = Type.Object(
  {
    $id: Type.String({ description: 'Identity ID.' }),
    $createdAt: Type.String({ description: 'Identity creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Identity update date in ISO 8601 format.' }),
    userId: Type.String({ description: 'User ID.' }),
    provider: Type.String({ description: 'Identity Provider.' }),
    providerUid: Type.String({ description: 'ID of the User in the Identity Provider.' }),
    providerEmail: Type.String({ description: 'Email of the User in the Identity Provider.' }),
    providerAccessToken: Type.String({ description: 'Identity Provider Access Token.' }),
    providerAccessTokenExpiry: Type.String({
      description: 'The date of when the access token expires in ISO 8601 format.',
    }),
    providerRefreshToken: Type.String({ description: 'Identity Provider Refresh Token.' }),
  },
  {
    ref: 'identity',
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
  },
)

export type Identity = Static<typeof IdentitySchema>

export const IdentityListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of identities documents that matched your query.',
    }),
    identities: Type.Array(IdentitySchema, { description: 'List of identities.' }),
  },
  { ref: 'identityList', description: 'Identities List', examples: [{ total: 5, identities: '' }] },
)

export type IdentityList = Static<typeof IdentityListSchema>

export const LogSchema = Type.Object(
  {
    event: Type.String({ description: 'Event name.' }),
    userId: Type.String({ description: 'User ID.' }),
    userEmail: Type.String({ description: 'User Email.' }),
    userName: Type.String({ description: 'User Name.' }),
    mode: Type.String({ description: 'API mode when event triggered.' }),
    ip: Type.String({ description: 'IP session in use when the session was created.' }),
    time: Type.String({ description: 'Log creation date in ISO 8601 format.' }),
    osCode: Type.String({
      description:
        'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
    }),
    osName: Type.String({ description: 'Operating system name.' }),
    osVersion: Type.String({ description: 'Operating system version.' }),
    clientType: Type.String({ description: 'Client type.' }),
    clientCode: Type.String({
      description:
        'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
    }),
    clientName: Type.String({ description: 'Client name.' }),
    clientVersion: Type.String({ description: 'Client version.' }),
    clientEngine: Type.String({ description: 'Client engine name.' }),
    clientEngineVersion: Type.String({ description: 'Client engine name.' }),
    deviceName: Type.String({ description: 'Device name.' }),
    deviceBrand: Type.String({ description: 'Device brand name.' }),
    deviceModel: Type.String({ description: 'Device model name.' }),
    countryCode: Type.String({ description: 'Country two-character ISO 3166-1 alpha code.' }),
    countryName: Type.String({ description: 'Country name.' }),
  },
  {
    ref: 'log',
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
  },
)

export type Log = Static<typeof LogSchema>

export const LogListSchema = Type.Object(
  {
    total: Type.Integer({ description: 'Total number of logs documents that matched your query.' }),
    logs: Type.Array(LogSchema, { description: 'List of logs.' }),
  },
  { ref: 'logList', description: 'Logs List', examples: [{ total: 5, logs: '' }] },
)

export type LogList = Static<typeof LogListSchema>

export const FileSchema = Type.Object(
  {
    $id: Type.String({ description: 'File ID.' }),
    bucketId: Type.String({ description: 'Bucket ID.' }),
    $createdAt: Type.String({ description: 'File creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'File update date in ISO 8601 format.' }),
    $permissions: Type.Array(Type.String(), {
      description:
        'File permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
    name: Type.String({ description: 'File name.' }),
    signature: Type.String({ description: 'File MD5 signature.' }),
    mimeType: Type.String({ description: 'File mime type.' }),
    sizeOriginal: Type.Integer({ description: 'File original size in bytes.' }),
    chunksTotal: Type.Integer({ description: 'Total number of chunks available' }),
    chunksUploaded: Type.Integer({ description: 'Total number of chunks uploaded' }),
  },
  {
    ref: 'file',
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
  },
)

export type File = Static<typeof FileSchema>

export const FileListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of files documents that matched your query.',
    }),
    files: Type.Array(FileSchema, { description: 'List of files.' }),
  },
  { ref: 'fileList', description: 'Files List', examples: [{ total: 5, files: '' }] },
)

export type FileList = Static<typeof FileListSchema>

export const BucketSchema = Type.Object(
  {
    $id: Type.String({ description: 'Bucket ID.' }),
    $createdAt: Type.String({ description: 'Bucket creation time in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Bucket update date in ISO 8601 format.' }),
    $permissions: Type.Array(Type.String(), {
      description:
        'Bucket permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
    fileSecurity: Type.Boolean({
      description:
        'Whether file-level security is enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
    name: Type.String({ description: 'Bucket name.' }),
    enabled: Type.Boolean({ description: 'Bucket enabled.' }),
    maximumFileSize: Type.Integer({ description: 'Maximum file size supported.' }),
    allowedFileExtensions: Type.Array(Type.String(), { description: 'Allowed file extensions.' }),
    compression: Type.String({
      description:
        'Compression algorithm choosen for compression. Will be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd).',
    }),
    encryption: Type.Boolean({ description: 'Bucket is encrypted.' }),
    antivirus: Type.Boolean({ description: 'Virus scanning is enabled.' }),
  },
  {
    ref: 'bucket',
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
  },
)

export type Bucket = Static<typeof BucketSchema>

export const BucketListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of buckets documents that matched your query.',
    }),
    buckets: Type.Array(BucketSchema, { description: 'List of buckets.' }),
  },
  { ref: 'bucketList', description: 'Buckets List', examples: [{ total: 5, buckets: '' }] },
)

export type BucketList = Static<typeof BucketListSchema>

export const ResourceTokenSchema = Type.Object(
  {
    $id: Type.String({ description: 'Token ID.' }),
    $createdAt: Type.String({ description: 'Token creation date in ISO 8601 format.' }),
    resourceId: Type.String({ description: 'Resource ID.' }),
    resourceType: Type.String({ description: 'Resource type.' }),
    expire: Type.String({ description: 'Token expiration date in ISO 8601 format.' }),
    secret: Type.String({ description: 'JWT encoded string.' }),
    accessedAt: Type.String({
      description:
        'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
    }),
  },
  {
    ref: 'resourceToken',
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
  },
)

export type ResourceToken = Static<typeof ResourceTokenSchema>

export const ResourceTokenListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of tokens documents that matched your query.',
    }),
    tokens: Type.Array(ResourceTokenSchema, { description: 'List of tokens.' }),
  },
  {
    ref: 'resourceTokenList',
    description: 'Resource Tokens List',
    examples: [{ total: 5, tokens: '' }],
  },
)

export type ResourceTokenList = Static<typeof ResourceTokenListSchema>

export const TeamSchema = Type.Object(
  {
    $id: Type.String({ description: 'Team ID.' }),
    $createdAt: Type.String({ description: 'Team creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Team update date in ISO 8601 format.' }),
    name: Type.String({ description: 'Team name.' }),
    total: Type.Integer({ description: 'Total number of team members.' }),
    prefs: Type.Object({}, { description: 'Team preferences as a key-value object' }),
  },
  {
    ref: 'team',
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
  },
)

export type Team = Static<typeof TeamSchema>

export const TeamListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of teams documents that matched your query.',
    }),
    teams: Type.Array(TeamSchema, { description: 'List of teams.' }),
  },
  { ref: 'teamList', description: 'Teams List', examples: [{ total: 5, teams: '' }] },
)

export type TeamList = Static<typeof TeamListSchema>

export const MembershipSchema = Type.Object(
  {
    $id: Type.String({ description: 'Membership ID.' }),
    $createdAt: Type.String({ description: 'Membership creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Membership update date in ISO 8601 format.' }),
    userId: Type.String({ description: 'User ID.' }),
    userName: Type.String({
      description: 'User name. Hide this attribute by toggling membership privacy in the Console.',
    }),
    userEmail: Type.String({
      description:
        'User email address. Hide this attribute by toggling membership privacy in the Console.',
    }),
    teamId: Type.String({ description: 'Team ID.' }),
    teamName: Type.String({ description: 'Team name.' }),
    invited: Type.String({
      description: 'Date, the user has been invited to join the team in ISO 8601 format.',
    }),
    joined: Type.String({
      description:
        'Date, the user has accepted the invitation to join the team in ISO 8601 format.',
    }),
    confirm: Type.Boolean({
      description:
        'User confirmation status, true if the user has joined the team or false otherwise.',
    }),
    mfa: Type.Boolean({
      description:
        'Multi factor authentication status, true if the user has MFA enabled or false otherwise. Hide this attribute by toggling membership privacy in the Console.',
    }),
    roles: Type.Array(Type.String(), { description: 'User list of roles' }),
  },
  {
    ref: 'membership',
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
  },
)

export type Membership = Static<typeof MembershipSchema>

export const MembershipListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of memberships documents that matched your query.',
    }),
    memberships: Type.Array(MembershipSchema, { description: 'List of memberships.' }),
  },
  {
    ref: 'membershipList',
    description: 'Memberships List',
    examples: [{ total: 5, memberships: '' }],
  },
)

export type MembershipList = Static<typeof MembershipListSchema>

export const VariableSchema = Type.Object(
  {
    $id: Type.String({ description: 'Variable ID.' }),
    $createdAt: Type.String({ description: 'Variable creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Variable creation date in ISO 8601 format.' }),
    key: Type.String({ description: 'Variable key.' }),
    value: Type.String({ description: 'Variable value.' }),
    secret: Type.Boolean({
      description:
        'Variable secret flag. Secret variables can only be updated or deleted, but never read.',
    }),
    resourceType: Type.String({
      description:
        'Service to which the variable belongs. Possible values are "project", "function"',
    }),
    resourceId: Type.String({
      description:
        'ID of resource to which the variable belongs. If resourceType is "project", it is empty. If resourceType is "function", it is ID of the function.',
    }),
  },
  {
    ref: 'variable',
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
  },
)

export type Variable = Static<typeof VariableSchema>

export const SiteSchema = Type.Object(
  {
    $id: Type.String({ description: 'Site ID.' }),
    $createdAt: Type.String({ description: 'Site creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Site update date in ISO 8601 format.' }),
    name: Type.String({ description: 'Site name.' }),
    enabled: Type.Boolean({ description: 'Site enabled.' }),
    live: Type.Boolean({
      description:
        "Is the site deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the site to update it with the latest configuration.",
    }),
    logging: Type.Boolean({
      description:
        'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
    }),
    framework: Type.String({ description: 'Site framework.' }),
    deploymentId: Type.String({ description: "Site's active deployment ID." }),
    deploymentCreatedAt: Type.String({
      description: 'Active deployment creation date in ISO 8601 format.',
    }),
    deploymentScreenshotLight: Type.String({
      description: 'Screenshot of active deployment with light theme preference file ID.',
    }),
    deploymentScreenshotDark: Type.String({
      description: 'Screenshot of active deployment with dark theme preference file ID.',
    }),
    latestDeploymentId: Type.String({ description: "Site's latest deployment ID." }),
    latestDeploymentCreatedAt: Type.String({
      description: 'Latest deployment creation date in ISO 8601 format.',
    }),
    latestDeploymentStatus: Type.String({
      description:
        'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
    }),
    vars: Type.Array(VariableSchema, { description: 'Site variables.' }),
    timeout: Type.Integer({ description: 'Site request timeout in seconds.' }),
    installCommand: Type.String({
      description: 'The install command used to install the site dependencies.',
    }),
    buildCommand: Type.String({ description: 'The build command used to build the site.' }),
    outputDirectory: Type.String({
      description: 'The directory where the site build output is located.',
    }),
    installationId: Type.String({
      description: 'Site VCS (Version Control System) installation id.',
    }),
    providerRepositoryId: Type.String({
      description: 'VCS (Version Control System) Repository ID',
    }),
    providerBranch: Type.String({ description: 'VCS (Version Control System) branch name' }),
    providerRootDirectory: Type.String({
      description: 'Path to site in VCS (Version Control System) repository',
    }),
    providerSilentMode: Type.Boolean({
      description:
        'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
    }),
    specification: Type.String({ description: 'Machine specification for builds and executions.' }),
    buildRuntime: Type.String({ description: 'Site build runtime.' }),
    adapter: Type.String({ description: 'Site framework adapter.' }),
    fallbackFile: Type.String({
      description:
        'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
    }),
  },
  {
    ref: 'site',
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
  },
)

export type Site = Static<typeof SiteSchema>

export const SiteListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of sites documents that matched your query.',
    }),
    sites: Type.Array(SiteSchema, { description: 'List of sites.' }),
  },
  { ref: 'siteList', description: 'Sites List', examples: [{ total: 5, sites: '' }] },
)

export type SiteList = Static<typeof SiteListSchema>

export const FunctionSchema = Type.Object(
  {
    $id: Type.String({ description: 'Function ID.' }),
    $createdAt: Type.String({ description: 'Function creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Function update date in ISO 8601 format.' }),
    execute: Type.Array(Type.String(), { description: 'Execution permissions.' }),
    name: Type.String({ description: 'Function name.' }),
    enabled: Type.Boolean({ description: 'Function enabled.' }),
    live: Type.Boolean({
      description:
        "Is the function deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the function to update it with the latest configuration.",
    }),
    logging: Type.Boolean({
      description:
        'When disabled, executions will exclude logs and errors, and will be slightly faster.',
    }),
    runtime: Type.String({ description: 'Function execution and build runtime.' }),
    deploymentId: Type.String({ description: "Function's active deployment ID." }),
    deploymentCreatedAt: Type.String({
      description: 'Active deployment creation date in ISO 8601 format.',
    }),
    latestDeploymentId: Type.String({ description: "Function's latest deployment ID." }),
    latestDeploymentCreatedAt: Type.String({
      description: 'Latest deployment creation date in ISO 8601 format.',
    }),
    latestDeploymentStatus: Type.String({
      description:
        'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
    }),
    scopes: Type.Array(Type.String(), { description: 'Allowed permission scopes.' }),
    vars: Type.Array(VariableSchema, { description: 'Function variables.' }),
    events: Type.Array(Type.String(), { description: 'Function trigger events.' }),
    schedule: Type.String({ description: 'Function execution schedule in CRON format.' }),
    timeout: Type.Integer({ description: 'Function execution timeout in seconds.' }),
    entrypoint: Type.String({ description: 'The entrypoint file used to execute the deployment.' }),
    commands: Type.String({ description: 'The build command used to build the deployment.' }),
    version: Type.String({ description: 'Version of Open Runtimes used for the function.' }),
    installationId: Type.String({
      description: 'Function VCS (Version Control System) installation id.',
    }),
    providerRepositoryId: Type.String({
      description: 'VCS (Version Control System) Repository ID',
    }),
    providerBranch: Type.String({ description: 'VCS (Version Control System) branch name' }),
    providerRootDirectory: Type.String({
      description: 'Path to function in VCS (Version Control System) repository',
    }),
    providerSilentMode: Type.Boolean({
      description:
        'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
    }),
    specification: Type.String({ description: 'Machine specification for builds and executions.' }),
  },
  {
    ref: 'function',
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
  },
)

export type Function = Static<typeof FunctionSchema>

export const FunctionListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of functions documents that matched your query.',
    }),
    functions: Type.Array(FunctionSchema, { description: 'List of functions.' }),
  },
  { ref: 'functionList', description: 'Functions List', examples: [{ total: 5, functions: '' }] },
)

export type FunctionList = Static<typeof FunctionListSchema>

export const FrameworkAdapterSchema = Type.Object(
  {
    key: Type.String({ description: 'Adapter key.' }),
    installCommand: Type.String({ description: 'Default command to download dependencies.' }),
    buildCommand: Type.String({
      description: 'Default command to build site into output directory.',
    }),
    outputDirectory: Type.String({ description: 'Default output directory of build.' }),
    fallbackFile: Type.String({
      description:
        'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
    }),
  },
  {
    ref: 'frameworkAdapter',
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
  },
)

export type FrameworkAdapter = Static<typeof FrameworkAdapterSchema>

export const FrameworkSchema = Type.Object(
  {
    key: Type.String({ description: 'Framework key.' }),
    name: Type.String({ description: 'Framework Name.' }),
    buildRuntime: Type.String({ description: 'Default runtime version.' }),
    runtimes: Type.Array(Type.String(), { description: 'List of supported runtime versions.' }),
    adapters: Type.Array(FrameworkAdapterSchema, { description: 'List of supported adapters.' }),
  },
  {
    ref: 'framework',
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
  },
)

export type Framework = Static<typeof FrameworkSchema>

export const FrameworkListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of frameworks documents that matched your query.',
    }),
    frameworks: Type.Array(FrameworkSchema, { description: 'List of frameworks.' }),
  },
  {
    ref: 'frameworkList',
    description: 'Frameworks List',
    examples: [{ total: 5, frameworks: '' }],
  },
)

export type FrameworkList = Static<typeof FrameworkListSchema>

export const RuntimeSchema = Type.Object(
  {
    $id: Type.String({ description: 'Runtime ID.' }),
    key: Type.String({ description: 'Parent runtime key.' }),
    name: Type.String({ description: 'Runtime Name.' }),
    version: Type.String({ description: 'Runtime version.' }),
    base: Type.String({ description: 'Base Docker image used to build the runtime.' }),
    image: Type.String({ description: 'Image name of Docker Hub.' }),
    logo: Type.String({ description: 'Name of the logo image.' }),
    supports: Type.Array(Type.String(), { description: 'List of supported architectures.' }),
  },
  {
    ref: 'runtime',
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
  },
)

export type Runtime = Static<typeof RuntimeSchema>

export const RuntimeListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of runtimes documents that matched your query.',
    }),
    runtimes: Type.Array(RuntimeSchema, { description: 'List of runtimes.' }),
  },
  { ref: 'runtimeList', description: 'Runtimes List', examples: [{ total: 5, runtimes: '' }] },
)

export type RuntimeList = Static<typeof RuntimeListSchema>

export const DeploymentSchema = Type.Object(
  {
    $id: Type.String({ description: 'Deployment ID.' }),
    $createdAt: Type.String({ description: 'Deployment creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Deployment update date in ISO 8601 format.' }),
    type: Type.String({ description: 'Type of deployment.' }),
    resourceId: Type.String({ description: 'Resource ID.' }),
    resourceType: Type.String({ description: 'Resource type.' }),
    entrypoint: Type.String({
      description: 'The entrypoint file to use to execute the deployment code.',
    }),
    sourceSize: Type.Integer({ description: 'The code size in bytes.' }),
    buildSize: Type.Integer({ description: 'The build output size in bytes.' }),
    totalSize: Type.Integer({ description: 'The total size in bytes (source and build output).' }),
    buildId: Type.String({ description: 'The current build ID.' }),
    activate: Type.Boolean({
      description: 'Whether the deployment should be automatically activated.',
    }),
    screenshotLight: Type.String({
      description: 'Screenshot with light theme preference file ID.',
    }),
    screenshotDark: Type.String({ description: 'Screenshot with dark theme preference file ID.' }),
    status: Type.String({
      description:
        'The deployment status. Possible values are "waiting", "processing", "building", "ready", and "failed".',
    }),
    buildLogs: Type.String({ description: 'The build logs.' }),
    buildDuration: Type.Integer({ description: 'The current build time in seconds.' }),
    providerRepositoryName: Type.String({ description: 'The name of the vcs provider repository' }),
    providerRepositoryOwner: Type.String({
      description: 'The name of the vcs provider repository owner',
    }),
    providerRepositoryUrl: Type.String({ description: 'The url of the vcs provider repository' }),
    providerBranch: Type.String({ description: 'The branch of the vcs repository' }),
    providerCommitHash: Type.String({ description: 'The commit hash of the vcs commit' }),
    providerCommitAuthorUrl: Type.String({ description: 'The url of vcs commit author' }),
    providerCommitAuthor: Type.String({ description: 'The name of vcs commit author' }),
    providerCommitMessage: Type.String({ description: 'The commit message' }),
    providerCommitUrl: Type.String({ description: 'The url of the vcs commit' }),
    providerBranchUrl: Type.String({ description: 'The branch of the vcs repository' }),
  },
  {
    ref: 'deployment',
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
  },
)

export type Deployment = Static<typeof DeploymentSchema>

export const DeploymentListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of deployments documents that matched your query.',
    }),
    deployments: Type.Array(DeploymentSchema, { description: 'List of deployments.' }),
  },
  {
    ref: 'deploymentList',
    description: 'Deployments List',
    examples: [{ total: 5, deployments: '' }],
  },
)

export type DeploymentList = Static<typeof DeploymentListSchema>

export const HeadersSchema = Type.Object(
  {
    name: Type.String({ description: 'Header name.' }),
    value: Type.String({ description: 'Header value.' }),
  },
  {
    ref: 'headers',
    description: 'Headers',
    examples: [{ name: 'Content-Type', value: 'application/json' }],
  },
)

export type Headers = Static<typeof HeadersSchema>

export const ExecutionSchema = Type.Object(
  {
    $id: Type.String({ description: 'Execution ID.' }),
    $createdAt: Type.String({ description: 'Execution creation date in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Execution upate date in ISO 8601 format.' }),
    $permissions: Type.Array(Type.String(), { description: 'Execution roles.' }),
    functionId: Type.String({ description: 'Function ID.' }),
    deploymentId: Type.String({
      description: "Function's deployment ID used to create the execution.",
    }),
    trigger: Type.String({
      description:
        'The trigger that caused the function to execute. Possible values can be: `http`, `schedule`, or `event`.',
    }),
    status: Type.String({
      description:
        'The status of the function execution. Possible values can be: `waiting`, `processing`, `completed`, or `failed`.',
    }),
    requestMethod: Type.String({ description: 'HTTP request method type.' }),
    requestPath: Type.String({ description: 'HTTP request path and query.' }),
    requestHeaders: Type.Array(HeadersSchema, {
      description:
        'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
    }),
    responseStatusCode: Type.Integer({ description: 'HTTP response status code.' }),
    responseBody: Type.String({
      description:
        'HTTP response body. This will return empty unless execution is created as synchronous.',
    }),
    responseHeaders: Type.Array(HeadersSchema, {
      description:
        'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
    }),
    logs: Type.String({
      description:
        'Function logs. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
    }),
    errors: Type.String({
      description:
        'Function errors. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
    }),
    duration: Type.Number({
      description: 'Resource(function/site) execution duration in seconds.',
    }),
    scheduledAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The scheduled time for execution. If left empty, execution will be queued immediately.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'execution',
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
  },
)

export type Execution = Static<typeof ExecutionSchema>

export const ExecutionListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of executions documents that matched your query.',
    }),
    executions: Type.Array(ExecutionSchema, { description: 'List of executions.' }),
  },
  {
    ref: 'executionList',
    description: 'Executions List',
    examples: [{ total: 5, executions: '' }],
  },
)

export type ExecutionList = Static<typeof ExecutionListSchema>

export const CountrySchema = Type.Object(
  {
    name: Type.String({ description: 'Country name.' }),
    code: Type.String({ description: 'Country two-character ISO 3166-1 alpha code.' }),
  },
  { ref: 'country', description: 'Country', examples: [{ name: 'United States', code: 'US' }] },
)

export type Country = Static<typeof CountrySchema>

export const CountryListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of countries documents that matched your query.',
    }),
    countries: Type.Array(CountrySchema, { description: 'List of countries.' }),
  },
  { ref: 'countryList', description: 'Countries List', examples: [{ total: 5, countries: '' }] },
)

export type CountryList = Static<typeof CountryListSchema>

export const ContinentSchema = Type.Object(
  {
    name: Type.String({ description: 'Continent name.' }),
    code: Type.String({ description: 'Continent two letter code.' }),
  },
  { ref: 'continent', description: 'Continent', examples: [{ name: 'Europe', code: 'EU' }] },
)

export type Continent = Static<typeof ContinentSchema>

export const ContinentListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of continents documents that matched your query.',
    }),
    continents: Type.Array(ContinentSchema, { description: 'List of continents.' }),
  },
  {
    ref: 'continentList',
    description: 'Continents List',
    examples: [{ total: 5, continents: '' }],
  },
)

export type ContinentList = Static<typeof ContinentListSchema>

export const LanguageSchema = Type.Object(
  {
    name: Type.String({ description: 'Language name.' }),
    code: Type.String({ description: 'Language two-character ISO 639-1 codes.' }),
    nativeName: Type.String({ description: 'Language native name.' }),
  },
  {
    ref: 'language',
    description: 'Language',
    examples: [{ name: 'Italian', code: 'it', nativeName: 'Italiano' }],
  },
)

export type Language = Static<typeof LanguageSchema>

export const LanguageListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of languages documents that matched your query.',
    }),
    languages: Type.Array(LanguageSchema, { description: 'List of languages.' }),
  },
  { ref: 'languageList', description: 'Languages List', examples: [{ total: 5, languages: '' }] },
)

export type LanguageList = Static<typeof LanguageListSchema>

export const CurrencySchema = Type.Object(
  {
    symbol: Type.String({ description: 'Currency symbol.' }),
    name: Type.String({ description: 'Currency name.' }),
    symbolNative: Type.String({ description: 'Currency native symbol.' }),
    decimalDigits: Type.Integer({ description: 'Number of decimal digits.' }),
    rounding: Type.Number({ description: 'Currency digit rounding.' }),
    code: Type.String({
      description:
        'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format.',
    }),
    namePlural: Type.String({ description: 'Currency plural name' }),
  },
  {
    ref: 'currency',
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
  },
)

export type Currency = Static<typeof CurrencySchema>

export const CurrencyListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of currencies documents that matched your query.',
    }),
    currencies: Type.Array(CurrencySchema, { description: 'List of currencies.' }),
  },
  { ref: 'currencyList', description: 'Currencies List', examples: [{ total: 5, currencies: '' }] },
)

export type CurrencyList = Static<typeof CurrencyListSchema>

export const PhoneSchema = Type.Object(
  {
    code: Type.String({ description: 'Phone code.' }),
    countryCode: Type.String({ description: 'Country two-character ISO 3166-1 alpha code.' }),
    countryName: Type.String({ description: 'Country name.' }),
  },
  {
    ref: 'phone',
    description: 'Phone',
    examples: [{ code: '+1', countryCode: 'US', countryName: 'United States' }],
  },
)

export type Phone = Static<typeof PhoneSchema>

export const PhoneListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of phones documents that matched your query.',
    }),
    phones: Type.Array(PhoneSchema, { description: 'List of phones.' }),
  },
  { ref: 'phoneList', description: 'Phones List', examples: [{ total: 5, phones: '' }] },
)

export type PhoneList = Static<typeof PhoneListSchema>

export const VariableListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of variables documents that matched your query.',
    }),
    variables: Type.Array(VariableSchema, { description: 'List of variables.' }),
  },
  { ref: 'variableList', description: 'Variables List', examples: [{ total: 5, variables: '' }] },
)

export type VariableList = Static<typeof VariableListSchema>

export const LocaleCodeSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)',
    }),
    name: Type.String({ description: 'Locale name' }),
  },
  { ref: 'localeCode', description: 'LocaleCode', examples: [{ code: 'en-us', name: 'US' }] },
)

export type LocaleCode = Static<typeof LocaleCodeSchema>

export const LocaleCodeListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of localeCodes documents that matched your query.',
    }),
    localeCodes: Type.Array(LocaleCodeSchema, { description: 'List of localeCodes.' }),
  },
  {
    ref: 'localeCodeList',
    description: 'Locale codes list',
    examples: [{ total: 5, localeCodes: '' }],
  },
)

export type LocaleCodeList = Static<typeof LocaleCodeListSchema>

export const ProviderSchema = Type.Object(
  {
    $id: Type.String({ description: 'Provider ID.' }),
    $createdAt: Type.String({ description: 'Provider creation time in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Provider update date in ISO 8601 format.' }),
    name: Type.String({ description: 'The name for the provider instance.' }),
    provider: Type.String({ description: 'The name of the provider service.' }),
    enabled: Type.Boolean({ description: 'Is provider enabled?' }),
    type: Type.String({ description: 'Type of provider.' }),
    credentials: Type.Object({}, { description: 'Provider credentials.' }),
    options: Type.Optional(
      Type.Union([Type.Object({}, { description: 'Provider options.' }), Type.Null()]),
    ),
  },
  {
    ref: 'provider',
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
  },
)

export type Provider = Static<typeof ProviderSchema>

export const ProviderListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of providers documents that matched your query.',
    }),
    providers: Type.Array(ProviderSchema, { description: 'List of providers.' }),
  },
  { ref: 'providerList', description: 'Provider list', examples: [{ total: 5, providers: '' }] },
)

export type ProviderList = Static<typeof ProviderListSchema>

export const MessageSchema = Type.Object(
  {
    $id: Type.String({ description: 'Message ID.' }),
    $createdAt: Type.String({ description: 'Message creation time in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Message update date in ISO 8601 format.' }),
    providerType: Type.String({ description: 'Message provider type.' }),
    topics: Type.Array(Type.String(), { description: 'Topic IDs set as recipients.' }),
    users: Type.Array(Type.String(), { description: 'User IDs set as recipients.' }),
    targets: Type.Array(Type.String(), { description: 'Target IDs set as recipients.' }),
    scheduledAt: Type.Optional(
      Type.Union([Type.String({ description: 'The scheduled time for message.' }), Type.Null()]),
    ),
    deliveredAt: Type.Optional(
      Type.Union([
        Type.String({ description: 'The time when the message was delivered.' }),
        Type.Null(),
      ]),
    ),
    deliveryErrors: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Delivery errors if any.' }),
        Type.Null(),
      ]),
    ),
    deliveredTotal: Type.Integer({
      description: 'Number of recipients the message was delivered to.',
    }),
    data: Type.Object({}, { description: 'Data of the message.' }),
    status: Type.String({ description: 'Status of delivery.' }),
  },
  {
    ref: 'message',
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
  },
)

export type Message = Static<typeof MessageSchema>

export const MessageListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of messages documents that matched your query.',
    }),
    messages: Type.Array(MessageSchema, { description: 'List of messages.' }),
  },
  { ref: 'messageList', description: 'Message list', examples: [{ total: 5, messages: '' }] },
)

export type MessageList = Static<typeof MessageListSchema>

export const TopicSchema = Type.Object(
  {
    $id: Type.String({ description: 'Topic ID.' }),
    $createdAt: Type.String({ description: 'Topic creation time in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Topic update date in ISO 8601 format.' }),
    name: Type.String({ description: 'The name of the topic.' }),
    emailTotal: Type.Integer({
      description: 'Total count of email subscribers subscribed to the topic.',
    }),
    smsTotal: Type.Integer({
      description: 'Total count of SMS subscribers subscribed to the topic.',
    }),
    pushTotal: Type.Integer({
      description: 'Total count of push subscribers subscribed to the topic.',
    }),
    subscribe: Type.Array(Type.String(), { description: 'Subscribe permissions.' }),
  },
  {
    ref: 'topic',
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
  },
)

export type Topic = Static<typeof TopicSchema>

export const TopicListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of topics documents that matched your query.',
    }),
    topics: Type.Array(TopicSchema, { description: 'List of topics.' }),
  },
  { ref: 'topicList', description: 'Topic list', examples: [{ total: 5, topics: '' }] },
)

export type TopicList = Static<typeof TopicListSchema>

export const SubscriberSchema = Type.Object(
  {
    $id: Type.String({ description: 'Subscriber ID.' }),
    $createdAt: Type.String({ description: 'Subscriber creation time in ISO 8601 format.' }),
    $updatedAt: Type.String({ description: 'Subscriber update date in ISO 8601 format.' }),
    targetId: Type.String({ description: 'Target ID.' }),
    target: Type.Object({}, { description: 'Target.' }),
    userId: Type.String({ description: 'Topic ID.' }),
    userName: Type.String({ description: 'User Name.' }),
    topicId: Type.String({ description: 'Topic ID.' }),
    providerType: Type.String({
      description:
        'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
    }),
  },
  {
    ref: 'subscriber',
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
  },
)

export type Subscriber = Static<typeof SubscriberSchema>

export const SubscriberListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of subscribers documents that matched your query.',
    }),
    subscribers: Type.Array(SubscriberSchema, { description: 'List of subscribers.' }),
  },
  {
    ref: 'subscriberList',
    description: 'Subscriber list',
    examples: [{ total: 5, subscribers: '' }],
  },
)

export type SubscriberList = Static<typeof SubscriberListSchema>

export const TargetListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of targets documents that matched your query.',
    }),
    targets: Type.Array(TargetSchema, { description: 'List of targets.' }),
  },
  { ref: 'targetList', description: 'Target list', examples: [{ total: 5, targets: '' }] },
)

export type TargetList = Static<typeof TargetListSchema>

export const SpecificationSchema = Type.Object(
  {
    memory: Type.Integer({ description: 'Memory size in MB.' }),
    cpus: Type.Number({ description: 'Number of CPUs.' }),
    enabled: Type.Boolean({ description: 'Is size enabled.' }),
    slug: Type.String({ description: 'Size slug.' }),
  },
  {
    ref: 'specification',
    description: 'Specification',
    examples: [{ memory: 512, cpus: 1, enabled: true, slug: 's-1vcpu-512mb' }],
  },
)

export type Specification = Static<typeof SpecificationSchema>

export const SpecificationListSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'Total number of specifications documents that matched your query.',
    }),
    specifications: Type.Array(SpecificationSchema, { description: 'List of specifications.' }),
  },
  {
    ref: 'specificationList',
    description: 'Specifications List',
    examples: [{ total: 5, specifications: '' }],
  },
)

export type SpecificationList = Static<typeof SpecificationListSchema>

export const AttributeListSchema = Type.Object(
  {
    total: Type.Integer({ description: 'Total number of attributes in the given collection.' }),
    attributes: Type.Array(
      Type.Union([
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
      { description: 'List of attributes.' },
    ),
  },
  {
    ref: 'attributeList',
    description: 'Attributes List',
    examples: [{ total: 5, attributes: '' }],
  },
)

export type AttributeList = Static<typeof AttributeListSchema>

export const TokenSchema = Type.Object(
  {
    $id: Type.String({ description: 'Token ID.' }),
    $createdAt: Type.String({ description: 'Token creation date in ISO 8601 format.' }),
    userId: Type.String({ description: 'User ID.' }),
    secret: Type.String({
      description:
        'Token secret key. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
    }),
    expire: Type.String({ description: 'Token expiration date in ISO 8601 format.' }),
    phrase: Type.String({
      description:
        'Security phrase of a token. Empty if security phrase was not requested when creating a token. It includes randomly generated phrase which is also sent in the external resource such as email.',
    }),
  },
  {
    ref: 'token',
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
  },
)

export type Token = Static<typeof TokenSchema>

export const JwtSchema = Type.Object(
  { jwt: Type.String({ description: 'JWT encoded string.' }) },
  {
    ref: 'jwt',
    description: 'JWT',
    examples: [
      {
        jwt: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
      },
    ],
  },
)

export type Jwt = Static<typeof JwtSchema>

export const LocaleSchema = Type.Object(
  {
    ip: Type.String({ description: 'User IP address.' }),
    countryCode: Type.String({
      description:
        'Country code in [ISO 3166-1](http://en.wikipedia.org/wiki/ISO_3166-1) two-character format',
    }),
    country: Type.String({ description: 'Country name. This field support localization.' }),
    continentCode: Type.String({
      description:
        'Continent code. A two character continent code "AF" for Africa, "AN" for Antarctica, "AS" for Asia, "EU" for Europe, "NA" for North America, "OC" for Oceania, and "SA" for South America.',
    }),
    continent: Type.String({ description: 'Continent name. This field support localization.' }),
    eu: Type.Boolean({ description: 'True if country is part of the European Union.' }),
    currency: Type.String({
      description:
        'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format',
    }),
  },
  {
    ref: 'locale',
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
  },
)

export type Locale = Static<typeof LocaleSchema>

export const HealthAntivirusSchema = Type.Object(
  {
    version: Type.String({ description: 'Antivirus version.' }),
    status: Type.String({
      description: 'Antivirus status. Possible values can are: `disabled`, `offline`, `online`',
    }),
  },
  {
    ref: 'healthAntivirus',
    description: 'Health Antivirus',
    examples: [{ version: '1.0.0', status: 'online' }],
  },
)

export type HealthAntivirus = Static<typeof HealthAntivirusSchema>

export const HealthQueueSchema = Type.Object(
  { size: Type.Integer({ description: 'Amount of actions in the queue.' }) },
  { ref: 'healthQueue', description: 'Health Queue', examples: [{ size: 8 }] },
)

export type HealthQueue = Static<typeof HealthQueueSchema>

export const HealthStatusSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the service.' }),
    ping: Type.Integer({ description: 'Duration in milliseconds how long the health check took.' }),
    status: Type.String({ description: 'Service status. Possible values can are: `pass`, `fail`' }),
  },
  {
    ref: 'healthStatus',
    description: 'Health Status',
    examples: [{ name: 'database', ping: 128, status: 'pass' }],
  },
)

export type HealthStatus = Static<typeof HealthStatusSchema>

export const HealthCertificateSchema = Type.Object(
  {
    name: Type.String({ description: 'Certificate name' }),
    subjectSN: Type.String({ description: 'Subject SN' }),
    issuerOrganisation: Type.String({ description: 'Issuer organisation' }),
    validFrom: Type.String({ description: 'Valid from' }),
    validTo: Type.String({ description: 'Valid to' }),
    signatureTypeSN: Type.String({ description: 'Signature type SN' }),
  },
  {
    ref: 'healthCertificate',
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
  },
)

export type HealthCertificate = Static<typeof HealthCertificateSchema>

export const HealthTimeSchema = Type.Object(
  {
    remoteTime: Type.Integer({ description: 'Current unix timestamp on trustful remote server.' }),
    localTime: Type.Integer({
      description: 'Current unix timestamp of local server where Appwrite runs.',
    }),
    diff: Type.Integer({
      description: 'Difference of unix remote and local timestamps in milliseconds.',
    }),
  },
  {
    ref: 'healthTime',
    description: 'Health Time',
    examples: [{ remoteTime: 1639490751, localTime: 1639490844, diff: 93 }],
  },
)

export type HealthTime = Static<typeof HealthTimeSchema>

export const MfaChallengeSchema = Type.Object(
  {
    $id: Type.String({ description: 'Token ID.' }),
    $createdAt: Type.String({ description: 'Token creation date in ISO 8601 format.' }),
    userId: Type.String({ description: 'User ID.' }),
    expire: Type.String({ description: 'Token expiration date in ISO 8601 format.' }),
  },
  {
    ref: 'mfaChallenge',
    description: 'MFA Challenge',
    examples: [
      {
        $id: 'bb8ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        userId: '5e5ea5c168bb8',
        expire: '2020-10-15T06:38:00.000+00:00',
      },
    ],
  },
)

export type MfaChallenge = Static<typeof MfaChallengeSchema>

export const MfaRecoveryCodesSchema = Type.Object(
  { recoveryCodes: Type.Array(Type.String(), { description: 'Recovery codes.' }) },
  {
    ref: 'mfaRecoveryCodes',
    description: 'MFA Recovery Codes',
    examples: [{ recoveryCodes: ['a3kf0-s0cl2', 's0co1-as98s'] }],
  },
)

export type MfaRecoveryCodes = Static<typeof MfaRecoveryCodesSchema>

export const MfaTypeSchema = Type.Object(
  {
    secret: Type.String({ description: 'Secret token used for TOTP factor.' }),
    uri: Type.String({ description: 'URI for authenticator apps.' }),
  },
  { ref: 'mfaType', description: 'MFAType', examples: [{ secret: true, uri: true }] },
)

export type MfaType = Static<typeof MfaTypeSchema>

export const MfaFactorsSchema = Type.Object(
  {
    totp: Type.Boolean({ description: 'Can TOTP be used for MFA challenge for this account.' }),
    phone: Type.Boolean({
      description: 'Can phone (SMS) be used for MFA challenge for this account.',
    }),
    email: Type.Boolean({ description: 'Can email be used for MFA challenge for this account.' }),
    recoveryCode: Type.Boolean({
      description: 'Can recovery code be used for MFA challenge for this account.',
    }),
  },
  {
    ref: 'mfaFactors',
    description: 'MFAFactors',
    examples: [{ totp: true, phone: true, email: true, recoveryCode: true }],
  },
)

export type MfaFactors = Static<typeof MfaFactorsSchema>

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
