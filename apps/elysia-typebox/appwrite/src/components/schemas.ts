import { t } from 'elysia'

export const AnySchema = t.Object({}, { example: [], description: 'Any' })

export const ErrorSchema = t.Object(
  {
    message: t.String({ description: 'Error message.' }),
    code: t.String({ description: 'Error code.' }),
    type: t.String({
      description:
        'Error type. You can learn more about all the error types at https://appwrite.io/docs/error-codes#errorTypes',
    }),
    version: t.String({ description: 'Server version number.' }),
  },
  {
    example: { message: 'Not found', code: '404', type: 'not_found', version: '1.0' },
    description: 'Error',
  },
)

export const DocumentSchema = t.Object(
  {
    $id: t.String({ description: 'Document ID.' }),
    $sequence: t.Readonly(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Document automatically incrementing ID.',
        readOnly: true,
      }),
    ),
    $collectionId: t.Readonly(t.String({ description: 'Collection ID.', readOnly: true })),
    $databaseId: t.Readonly(t.String({ description: 'Database ID.', readOnly: true })),
    $createdAt: t.String({ description: 'Document creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Document update date in ISO 8601 format.' }),
    $permissions: t.Array(t.String(), {
      description:
        'Document permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
  },
  {
    example: {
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
    description: 'Document',
  },
)

export const DocumentListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of documents documents that matched your query.',
    }),
    documents: t.Array(DocumentSchema, { description: 'List of documents.' }),
  },
  { example: { total: 5, documents: '' }, description: 'Documents List' },
)

export const AttributeBooleanSchema = t.Object(
  {
    key: t.String({ description: 'Attribute Key.' }),
    type: t.String({ description: 'Attribute type.' }),
    status: t.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: t.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    array: t.Optional(t.Union([t.Boolean({ description: 'Is attribute an array?' }), t.Null()])),
    $createdAt: t.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Attribute update date in ISO 8601 format.' }),
    default: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'AttributeBoolean',
  },
)

export const AttributeIntegerSchema = t.Object(
  {
    key: t.String({ description: 'Attribute Key.' }),
    type: t.String({ description: 'Attribute type.' }),
    status: t.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: t.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    array: t.Optional(t.Union([t.Boolean({ description: 'Is attribute an array?' }), t.Null()])),
    $createdAt: t.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Attribute update date in ISO 8601 format.' }),
    min: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Minimum value to enforce for new documents.',
        }),
        t.Null(),
      ]),
    ),
    max: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Maximum value to enforce for new documents.',
        }),
        t.Null(),
      ]),
    ),
    default: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'AttributeInteger',
  },
)

export const AttributeFloatSchema = t.Object(
  {
    key: t.String({ description: 'Attribute Key.' }),
    type: t.String({ description: 'Attribute type.' }),
    status: t.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: t.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    array: t.Optional(t.Union([t.Boolean({ description: 'Is attribute an array?' }), t.Null()])),
    $createdAt: t.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Attribute update date in ISO 8601 format.' }),
    min: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Minimum value to enforce for new documents.' }),
        t.Null(),
      ]),
    ),
    max: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Maximum value to enforce for new documents.' }),
        t.Null(),
      ]),
    ),
    default: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'AttributeFloat',
  },
)

export const AttributeEmailSchema = t.Object(
  {
    key: t.String({ description: 'Attribute Key.' }),
    type: t.String({ description: 'Attribute type.' }),
    status: t.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: t.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    array: t.Optional(t.Union([t.Boolean({ description: 'Is attribute an array?' }), t.Null()])),
    $createdAt: t.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Attribute update date in ISO 8601 format.' }),
    format: t.String({ description: 'String format.' }),
    default: t.Optional(
      t.Union([
        t.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'AttributeEmail',
  },
)

export const AttributeEnumSchema = t.Object(
  {
    key: t.String({ description: 'Attribute Key.' }),
    type: t.String({ description: 'Attribute type.' }),
    status: t.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: t.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    array: t.Optional(t.Union([t.Boolean({ description: 'Is attribute an array?' }), t.Null()])),
    $createdAt: t.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Attribute update date in ISO 8601 format.' }),
    elements: t.Array(t.String(), { description: 'Array of elements in enumerated type.' }),
    format: t.String({ description: 'String format.' }),
    default: t.Optional(
      t.Union([
        t.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'AttributeEnum',
  },
)

export const AttributeUrlSchema = t.Object(
  {
    key: t.String({ description: 'Attribute Key.' }),
    type: t.String({ description: 'Attribute type.' }),
    status: t.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: t.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    array: t.Optional(t.Union([t.Boolean({ description: 'Is attribute an array?' }), t.Null()])),
    $createdAt: t.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Attribute update date in ISO 8601 format.' }),
    format: t.String({ description: 'String format.' }),
    default: t.Optional(
      t.Union([
        t.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'AttributeURL',
  },
)

export const AttributeIpSchema = t.Object(
  {
    key: t.String({ description: 'Attribute Key.' }),
    type: t.String({ description: 'Attribute type.' }),
    status: t.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: t.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    array: t.Optional(t.Union([t.Boolean({ description: 'Is attribute an array?' }), t.Null()])),
    $createdAt: t.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Attribute update date in ISO 8601 format.' }),
    format: t.String({ description: 'String format.' }),
    default: t.Optional(
      t.Union([
        t.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'AttributeIP',
  },
)

export const AttributeDatetimeSchema = t.Object(
  {
    key: t.String({ description: 'Attribute Key.' }),
    type: t.String({ description: 'Attribute type.' }),
    status: t.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: t.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    array: t.Optional(t.Union([t.Boolean({ description: 'Is attribute an array?' }), t.Null()])),
    $createdAt: t.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Attribute update date in ISO 8601 format.' }),
    format: t.String({ description: 'ISO 8601 format.' }),
    default: t.Optional(
      t.Union([
        t.String({
          description: 'Default value for attribute when not provided. Only null is optional',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'AttributeDatetime',
  },
)

export const AttributeRelationshipSchema = t.Object(
  {
    key: t.String({ description: 'Attribute Key.' }),
    type: t.String({ description: 'Attribute type.' }),
    status: t.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: t.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    array: t.Optional(t.Union([t.Boolean({ description: 'Is attribute an array?' }), t.Null()])),
    $createdAt: t.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Attribute update date in ISO 8601 format.' }),
    relatedCollection: t.String({ description: 'The ID of the related collection.' }),
    relationType: t.String({ description: 'The type of the relationship.' }),
    twoWay: t.Boolean({ description: 'Is the relationship two-way?' }),
    twoWayKey: t.String({ description: 'The key of the two-way relationship.' }),
    onDelete: t.String({
      description: 'How deleting the parent document will propagate to child documents.',
    }),
    side: t.String({ description: 'Whether this is the parent or child side of the relationship' }),
  },
  {
    example: {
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
    description: 'AttributeRelationship',
  },
)

export const AttributeStringSchema = t.Object(
  {
    key: t.String({ description: 'Attribute Key.' }),
    type: t.String({ description: 'Attribute type.' }),
    status: t.String({
      description:
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: t.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    array: t.Optional(t.Union([t.Boolean({ description: 'Is attribute an array?' }), t.Null()])),
    $createdAt: t.String({ description: 'Attribute creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Attribute update date in ISO 8601 format.' }),
    size: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Attribute size.',
    }),
    default: t.Optional(
      t.Union([
        t.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        t.Null(),
      ]),
    ),
    encrypt: t.Optional(
      t.Union([
        t.Boolean({ description: 'Defines whether this attribute is encrypted or not.' }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'AttributeString',
  },
)

export const IndexSchema = t.Object(
  {
    key: t.String({ description: 'Index Key.' }),
    type: t.String({ description: 'Index type.' }),
    status: t.String({
      description:
        'Index status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
    }),
    error: t.String({
      description:
        'Error message. Displays error generated on failure of creating or deleting an index.',
    }),
    attributes: t.Array(t.String(), { description: 'Index attributes.' }),
    lengths: t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description: 'Index attributes length.',
    }),
    orders: t.Optional(t.Union([t.Array(t.String(), { description: 'Index orders.' }), t.Null()])),
    $createdAt: t.String({ description: 'Index creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Index update date in ISO 8601 format.' }),
  },
  {
    example: {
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
    description: 'Index',
  },
)

export const CollectionSchema = t.Object(
  {
    $id: t.String({ description: 'Collection ID.' }),
    $createdAt: t.String({ description: 'Collection creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Collection update date in ISO 8601 format.' }),
    $permissions: t.Array(t.String(), {
      description:
        'Collection permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
    databaseId: t.String({ description: 'Database ID.' }),
    name: t.String({ description: 'Collection name.' }),
    enabled: t.Boolean({
      description:
        "Collection enabled. Can be 'enabled' or 'disabled'. When disabled, the collection is inaccessible to users, but remains accessible to Server SDKs using API keys.",
    }),
    documentSecurity: t.Boolean({
      description:
        'Whether document-level permissions are enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
    attributes: t.Array(
      t.Union([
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
    indexes: t.Array(IndexSchema, { description: 'Collection indexes.' }),
  },
  {
    example: {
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
    description: 'Collection',
  },
)

export const CollectionListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of collections documents that matched your query.',
    }),
    collections: t.Array(CollectionSchema, { description: 'List of collections.' }),
  },
  { example: { total: 5, collections: '' }, description: 'Collections List' },
)

export const DatabaseSchema = t.Object(
  {
    $id: t.String({ description: 'Database ID.' }),
    name: t.String({ description: 'Database name.' }),
    $createdAt: t.String({ description: 'Database creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Database update date in ISO 8601 format.' }),
    enabled: t.Boolean({
      description:
        "If database is enabled. Can be 'enabled' or 'disabled'. When disabled, the database is inaccessible to users, but remains accessible to Server SDKs using API keys.",
    }),
  },
  {
    example: {
      $id: '5e5ea5c16897e',
      name: 'My Database',
      $createdAt: '2020-10-15T06:38:00.000+00:00',
      $updatedAt: '2020-10-15T06:38:00.000+00:00',
      enabled: false,
    },
    description: 'Database',
  },
)

export const DatabaseListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of databases documents that matched your query.',
    }),
    databases: t.Array(DatabaseSchema, { description: 'List of databases.' }),
  },
  { example: { total: 5, databases: '' }, description: 'Databases List' },
)

export const IndexListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of indexes documents that matched your query.',
    }),
    indexes: t.Array(IndexSchema, { description: 'List of indexes.' }),
  },
  { example: { total: 5, indexes: '' }, description: 'Indexes List' },
)

export const AlgoArgon2Schema = t.Object(
  {
    type: t.String({ description: 'Algo type.' }),
    memoryCost: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Memory used to compute hash.',
    }),
    timeCost: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Amount of time consumed to compute hash',
    }),
    threads: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of threads used to compute hash.',
    }),
  },
  {
    example: { type: 'argon2', memoryCost: 65536, timeCost: 4, threads: 3 },
    description: 'AlgoArgon2',
  },
)

export const AlgoScryptSchema = t.Object(
  {
    type: t.String({ description: 'Algo type.' }),
    costCpu: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'CPU complexity of computed hash.',
    }),
    costMemory: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Memory complexity of computed hash.',
    }),
    costParallel: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Parallelization of computed hash.',
    }),
    length: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Length used to compute hash.',
    }),
  },
  {
    example: { type: 'scrypt', costCpu: 8, costMemory: 14, costParallel: 1, length: 64 },
    description: 'AlgoScrypt',
  },
)

export const AlgoScryptModifiedSchema = t.Object(
  {
    type: t.String({ description: 'Algo type.' }),
    salt: t.String({ description: 'Salt used to compute hash.' }),
    saltSeparator: t.String({ description: 'Separator used to compute hash.' }),
    signerKey: t.String({ description: 'Key used to compute hash.' }),
  },
  {
    example: {
      type: 'scryptMod',
      salt: 'UxLMreBr6tYyjQ==',
      saltSeparator: 'Bw==',
      signerKey:
        'XyEKE9RcTDeLEsL/RjwPDBv/RqDl8fb3gpYEOQaPihbxf1ZAtSOHCjuAAa7Q3oHpCYhXSN9tizHgVOwn6krflQ==',
    },
    description: 'AlgoScryptModified',
  },
)

export const AlgoBcryptSchema = t.Object(
  { type: t.String({ description: 'Algo type.' }) },
  { example: { type: 'bcrypt' }, description: 'AlgoBcrypt' },
)

export const AlgoPhpassSchema = t.Object(
  { type: t.String({ description: 'Algo type.' }) },
  { example: { type: 'phpass' }, description: 'AlgoPHPass' },
)

export const AlgoShaSchema = t.Object(
  { type: t.String({ description: 'Algo type.' }) },
  { example: { type: 'sha' }, description: 'AlgoSHA' },
)

export const AlgoMd5Schema = t.Object(
  { type: t.String({ description: 'Algo type.' }) },
  { example: { type: 'md5' }, description: 'AlgoMD5' },
)

export const PreferencesSchema = t.Object(
  {},
  { example: { language: 'en', timezone: 'UTC', darkTheme: true }, description: 'Preferences' },
)

export const TargetSchema = t.Object(
  {
    $id: t.String({ description: 'Target ID.' }),
    $createdAt: t.String({ description: 'Target creation time in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Target update date in ISO 8601 format.' }),
    name: t.String({ description: 'Target Name.' }),
    userId: t.String({ description: 'User ID.' }),
    providerId: t.Optional(t.Union([t.String({ description: 'Provider ID.' }), t.Null()])),
    providerType: t.String({
      description:
        'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
    }),
    identifier: t.String({ description: 'The target identifier.' }),
    expired: t.Boolean({ description: 'Is the target expired.' }),
  },
  {
    example: {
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
    description: 'Target',
  },
)

export const UserSchema = t.Object(
  {
    $id: t.String({ description: 'User ID.' }),
    $createdAt: t.String({ description: 'User creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'User update date in ISO 8601 format.' }),
    name: t.String({ description: 'User name.' }),
    password: t.Optional(t.Union([t.String({ description: 'Hashed user password.' }), t.Null()])),
    hash: t.Optional(t.Union([t.String({ description: 'Password hashing algorithm.' }), t.Null()])),
    hashOptions: t.Optional(
      t.Union([
        t.Object({}, { description: 'Password hashing algorithm configuration.' }),
        t.Null(),
      ]),
    ),
    registration: t.String({ description: 'User registration date in ISO 8601 format.' }),
    status: t.Boolean({
      description: 'User status. Pass `true` for enabled and `false` for disabled.',
    }),
    labels: t.Array(t.String(), { description: 'Labels for the user.' }),
    passwordUpdate: t.String({ description: 'Password update time in ISO 8601 format.' }),
    email: t.String({ description: 'User email address.' }),
    phone: t.String({ description: 'User phone number in E.164 format.' }),
    emailVerification: t.Boolean({ description: 'Email verification status.' }),
    phoneVerification: t.Boolean({ description: 'Phone verification status.' }),
    mfa: t.Boolean({ description: 'Multi factor authentication status.' }),
    prefs: t.Object({}, { description: 'User preferences as a key-value object' }),
    targets: t.Array(TargetSchema, {
      description:
        'A user-owned message receiver. A single user may have multiple e.g. emails, phones, and a browser. Each target is registered with a single provider.',
    }),
    accessedAt: t.String({
      description:
        'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
    }),
  },
  {
    example: {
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
    description: 'User',
  },
)

export const UserListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of users documents that matched your query.',
    }),
    users: t.Array(UserSchema, { description: 'List of users.' }),
  },
  { example: { total: 5, users: '' }, description: 'Users List' },
)

export const SessionSchema = t.Object(
  {
    $id: t.String({ description: 'Session ID.' }),
    $createdAt: t.String({ description: 'Session creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Session update date in ISO 8601 format.' }),
    userId: t.String({ description: 'User ID.' }),
    expire: t.String({ description: 'Session expiration date in ISO 8601 format.' }),
    provider: t.String({ description: 'Session Provider.' }),
    providerUid: t.String({ description: 'Session Provider User ID.' }),
    providerAccessToken: t.String({ description: 'Session Provider Access Token.' }),
    providerAccessTokenExpiry: t.String({
      description: 'The date of when the access token expires in ISO 8601 format.',
    }),
    providerRefreshToken: t.String({ description: 'Session Provider Refresh Token.' }),
    ip: t.String({ description: 'IP in use when the session was created.' }),
    osCode: t.String({
      description:
        'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
    }),
    osName: t.String({ description: 'Operating system name.' }),
    osVersion: t.String({ description: 'Operating system version.' }),
    clientType: t.String({ description: 'Client type.' }),
    clientCode: t.String({
      description:
        'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
    }),
    clientName: t.String({ description: 'Client name.' }),
    clientVersion: t.String({ description: 'Client version.' }),
    clientEngine: t.String({ description: 'Client engine name.' }),
    clientEngineVersion: t.String({ description: 'Client engine name.' }),
    deviceName: t.String({ description: 'Device name.' }),
    deviceBrand: t.String({ description: 'Device brand name.' }),
    deviceModel: t.String({ description: 'Device model name.' }),
    countryCode: t.String({ description: 'Country two-character ISO 3166-1 alpha code.' }),
    countryName: t.String({ description: 'Country name.' }),
    current: t.Boolean({ description: 'Returns true if this the current user session.' }),
    factors: t.Array(t.String(), { description: 'Returns a list of active session factors.' }),
    secret: t.String({
      description:
        'Secret used to authenticate the user. Only included if the request was made with an API key',
    }),
    mfaUpdatedAt: t.String({
      description:
        'Most recent date in ISO 8601 format when the session successfully passed MFA challenge.',
    }),
  },
  {
    example: {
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
    description: 'Session',
  },
)

export const SessionListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of sessions documents that matched your query.',
    }),
    sessions: t.Array(SessionSchema, { description: 'List of sessions.' }),
  },
  { example: { total: 5, sessions: '' }, description: 'Sessions List' },
)

export const IdentitySchema = t.Object(
  {
    $id: t.String({ description: 'Identity ID.' }),
    $createdAt: t.String({ description: 'Identity creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Identity update date in ISO 8601 format.' }),
    userId: t.String({ description: 'User ID.' }),
    provider: t.String({ description: 'Identity Provider.' }),
    providerUid: t.String({ description: 'ID of the User in the Identity Provider.' }),
    providerEmail: t.String({ description: 'Email of the User in the Identity Provider.' }),
    providerAccessToken: t.String({ description: 'Identity Provider Access Token.' }),
    providerAccessTokenExpiry: t.String({
      description: 'The date of when the access token expires in ISO 8601 format.',
    }),
    providerRefreshToken: t.String({ description: 'Identity Provider Refresh Token.' }),
  },
  {
    example: {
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
    description: 'Identity',
  },
)

export const IdentityListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of identities documents that matched your query.',
    }),
    identities: t.Array(IdentitySchema, { description: 'List of identities.' }),
  },
  { example: { total: 5, identities: '' }, description: 'Identities List' },
)

export const LogSchema = t.Object(
  {
    event: t.String({ description: 'Event name.' }),
    userId: t.String({ description: 'User ID.' }),
    userEmail: t.String({ description: 'User Email.' }),
    userName: t.String({ description: 'User Name.' }),
    mode: t.String({ description: 'API mode when event triggered.' }),
    ip: t.String({ description: 'IP session in use when the session was created.' }),
    time: t.String({ description: 'Log creation date in ISO 8601 format.' }),
    osCode: t.String({
      description:
        'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
    }),
    osName: t.String({ description: 'Operating system name.' }),
    osVersion: t.String({ description: 'Operating system version.' }),
    clientType: t.String({ description: 'Client type.' }),
    clientCode: t.String({
      description:
        'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
    }),
    clientName: t.String({ description: 'Client name.' }),
    clientVersion: t.String({ description: 'Client version.' }),
    clientEngine: t.String({ description: 'Client engine name.' }),
    clientEngineVersion: t.String({ description: 'Client engine name.' }),
    deviceName: t.String({ description: 'Device name.' }),
    deviceBrand: t.String({ description: 'Device brand name.' }),
    deviceModel: t.String({ description: 'Device model name.' }),
    countryCode: t.String({ description: 'Country two-character ISO 3166-1 alpha code.' }),
    countryName: t.String({ description: 'Country name.' }),
  },
  {
    example: {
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
    description: 'Log',
  },
)

export const LogListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of logs documents that matched your query.',
    }),
    logs: t.Array(LogSchema, { description: 'List of logs.' }),
  },
  { example: { total: 5, logs: '' }, description: 'Logs List' },
)

export const FileSchema = t.Object(
  {
    $id: t.String({ description: 'File ID.' }),
    bucketId: t.String({ description: 'Bucket ID.' }),
    $createdAt: t.String({ description: 'File creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'File update date in ISO 8601 format.' }),
    $permissions: t.Array(t.String(), {
      description:
        'File permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
    name: t.String({ description: 'File name.' }),
    signature: t.String({ description: 'File MD5 signature.' }),
    mimeType: t.String({ description: 'File mime type.' }),
    sizeOriginal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'File original size in bytes.',
    }),
    chunksTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of chunks available',
    }),
    chunksUploaded: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of chunks uploaded',
    }),
  },
  {
    example: {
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
    description: 'File',
  },
)

export const FileListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of files documents that matched your query.',
    }),
    files: t.Array(FileSchema, { description: 'List of files.' }),
  },
  { example: { total: 5, files: '' }, description: 'Files List' },
)

export const BucketSchema = t.Object(
  {
    $id: t.String({ description: 'Bucket ID.' }),
    $createdAt: t.String({ description: 'Bucket creation time in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Bucket update date in ISO 8601 format.' }),
    $permissions: t.Array(t.String(), {
      description:
        'Bucket permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
    fileSecurity: t.Boolean({
      description:
        'Whether file-level security is enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
    }),
    name: t.String({ description: 'Bucket name.' }),
    enabled: t.Boolean({ description: 'Bucket enabled.' }),
    maximumFileSize: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximum file size supported.',
    }),
    allowedFileExtensions: t.Array(t.String(), { description: 'Allowed file extensions.' }),
    compression: t.String({
      description:
        'Compression algorithm choosen for compression. Will be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd).',
    }),
    encryption: t.Boolean({ description: 'Bucket is encrypted.' }),
    antivirus: t.Boolean({ description: 'Virus scanning is enabled.' }),
  },
  {
    example: {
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
    description: 'Bucket',
  },
)

export const BucketListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of buckets documents that matched your query.',
    }),
    buckets: t.Array(BucketSchema, { description: 'List of buckets.' }),
  },
  { example: { total: 5, buckets: '' }, description: 'Buckets List' },
)

export const ResourceTokenSchema = t.Object(
  {
    $id: t.String({ description: 'Token ID.' }),
    $createdAt: t.String({ description: 'Token creation date in ISO 8601 format.' }),
    resourceId: t.String({ description: 'Resource ID.' }),
    resourceType: t.String({ description: 'Resource type.' }),
    expire: t.String({ description: 'Token expiration date in ISO 8601 format.' }),
    secret: t.String({ description: 'JWT encoded string.' }),
    accessedAt: t.String({
      description:
        'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
    }),
  },
  {
    example: {
      $id: 'bb8ea5c16897e',
      $createdAt: '2020-10-15T06:38:00.000+00:00',
      resourceId: '5e5ea5c168bb8:5e5ea5c168bb8',
      resourceType: 'files',
      expire: '2020-10-15T06:38:00.000+00:00',
      secret:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
      accessedAt: '2020-10-15T06:38:00.000+00:00',
    },
    description: 'ResourceToken',
  },
)

export const ResourceTokenListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of tokens documents that matched your query.',
    }),
    tokens: t.Array(ResourceTokenSchema, { description: 'List of tokens.' }),
  },
  { example: { total: 5, tokens: '' }, description: 'Resource Tokens List' },
)

export const TeamSchema = t.Object(
  {
    $id: t.String({ description: 'Team ID.' }),
    $createdAt: t.String({ description: 'Team creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Team update date in ISO 8601 format.' }),
    name: t.String({ description: 'Team name.' }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of team members.',
    }),
    prefs: t.Object({}, { description: 'Team preferences as a key-value object' }),
  },
  {
    example: {
      $id: '5e5ea5c16897e',
      $createdAt: '2020-10-15T06:38:00.000+00:00',
      $updatedAt: '2020-10-15T06:38:00.000+00:00',
      name: 'VIP',
      total: 7,
      prefs: { theme: 'pink', timezone: 'UTC' },
    },
    description: 'Team',
  },
)

export const TeamListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of teams documents that matched your query.',
    }),
    teams: t.Array(TeamSchema, { description: 'List of teams.' }),
  },
  { example: { total: 5, teams: '' }, description: 'Teams List' },
)

export const MembershipSchema = t.Object(
  {
    $id: t.String({ description: 'Membership ID.' }),
    $createdAt: t.String({ description: 'Membership creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Membership update date in ISO 8601 format.' }),
    userId: t.String({ description: 'User ID.' }),
    userName: t.String({
      description: 'User name. Hide this attribute by toggling membership privacy in the Console.',
    }),
    userEmail: t.String({
      description:
        'User email address. Hide this attribute by toggling membership privacy in the Console.',
    }),
    teamId: t.String({ description: 'Team ID.' }),
    teamName: t.String({ description: 'Team name.' }),
    invited: t.String({
      description: 'Date, the user has been invited to join the team in ISO 8601 format.',
    }),
    joined: t.String({
      description:
        'Date, the user has accepted the invitation to join the team in ISO 8601 format.',
    }),
    confirm: t.Boolean({
      description:
        'User confirmation status, true if the user has joined the team or false otherwise.',
    }),
    mfa: t.Boolean({
      description:
        'Multi factor authentication status, true if the user has MFA enabled or false otherwise. Hide this attribute by toggling membership privacy in the Console.',
    }),
    roles: t.Array(t.String(), { description: 'User list of roles' }),
  },
  {
    example: {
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
    description: 'Membership',
  },
)

export const MembershipListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of memberships documents that matched your query.',
    }),
    memberships: t.Array(MembershipSchema, { description: 'List of memberships.' }),
  },
  { example: { total: 5, memberships: '' }, description: 'Memberships List' },
)

export const VariableSchema = t.Object(
  {
    $id: t.String({ description: 'Variable ID.' }),
    $createdAt: t.String({ description: 'Variable creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Variable creation date in ISO 8601 format.' }),
    key: t.String({ description: 'Variable key.' }),
    value: t.String({ description: 'Variable value.' }),
    secret: t.Boolean({
      description:
        'Variable secret flag. Secret variables can only be updated or deleted, but never read.',
    }),
    resourceType: t.String({
      description:
        'Service to which the variable belongs. Possible values are "project", "function"',
    }),
    resourceId: t.String({
      description:
        'ID of resource to which the variable belongs. If resourceType is "project", it is empty. If resourceType is "function", it is ID of the function.',
    }),
  },
  {
    example: {
      $id: '5e5ea5c16897e',
      $createdAt: '2020-10-15T06:38:00.000+00:00',
      $updatedAt: '2020-10-15T06:38:00.000+00:00',
      key: 'API_KEY',
      value: 'myPa$$word1',
      secret: false,
      resourceType: 'function',
      resourceId: 'myAwesomeFunction',
    },
    description: 'Variable',
  },
)

export const SiteSchema = t.Object(
  {
    $id: t.String({ description: 'Site ID.' }),
    $createdAt: t.String({ description: 'Site creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Site update date in ISO 8601 format.' }),
    name: t.String({ description: 'Site name.' }),
    enabled: t.Boolean({ description: 'Site enabled.' }),
    live: t.Boolean({
      description:
        "Is the site deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the site to update it with the latest configuration.",
    }),
    logging: t.Boolean({
      description:
        'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
    }),
    framework: t.String({ description: 'Site framework.' }),
    deploymentId: t.String({ description: "Site's active deployment ID." }),
    deploymentCreatedAt: t.String({
      description: 'Active deployment creation date in ISO 8601 format.',
    }),
    deploymentScreenshotLight: t.String({
      description: 'Screenshot of active deployment with light theme preference file ID.',
    }),
    deploymentScreenshotDark: t.String({
      description: 'Screenshot of active deployment with dark theme preference file ID.',
    }),
    latestDeploymentId: t.String({ description: "Site's latest deployment ID." }),
    latestDeploymentCreatedAt: t.String({
      description: 'Latest deployment creation date in ISO 8601 format.',
    }),
    latestDeploymentStatus: t.String({
      description:
        'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
    }),
    vars: t.Array(VariableSchema, { description: 'Site variables.' }),
    timeout: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Site request timeout in seconds.',
    }),
    installCommand: t.String({
      description: 'The install command used to install the site dependencies.',
    }),
    buildCommand: t.String({ description: 'The build command used to build the site.' }),
    outputDirectory: t.String({
      description: 'The directory where the site build output is located.',
    }),
    installationId: t.String({ description: 'Site VCS (Version Control System) installation id.' }),
    providerRepositoryId: t.String({ description: 'VCS (Version Control System) Repository ID' }),
    providerBranch: t.String({ description: 'VCS (Version Control System) branch name' }),
    providerRootDirectory: t.String({
      description: 'Path to site in VCS (Version Control System) repository',
    }),
    providerSilentMode: t.Boolean({
      description:
        'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
    }),
    specification: t.String({ description: 'Machine specification for builds and executions.' }),
    buildRuntime: t.String({ description: 'Site build runtime.' }),
    adapter: t.String({ description: 'Site framework adapter.' }),
    fallbackFile: t.String({
      description:
        'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
    }),
  },
  {
    example: {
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
    description: 'Site',
  },
)

export const SiteListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of sites documents that matched your query.',
    }),
    sites: t.Array(SiteSchema, { description: 'List of sites.' }),
  },
  { example: { total: 5, sites: '' }, description: 'Sites List' },
)

export const FunctionSchema = t.Object(
  {
    $id: t.String({ description: 'Function ID.' }),
    $createdAt: t.String({ description: 'Function creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Function update date in ISO 8601 format.' }),
    execute: t.Array(t.String(), { description: 'Execution permissions.' }),
    name: t.String({ description: 'Function name.' }),
    enabled: t.Boolean({ description: 'Function enabled.' }),
    live: t.Boolean({
      description:
        "Is the function deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the function to update it with the latest configuration.",
    }),
    logging: t.Boolean({
      description:
        'When disabled, executions will exclude logs and errors, and will be slightly faster.',
    }),
    runtime: t.String({ description: 'Function execution and build runtime.' }),
    deploymentId: t.String({ description: "Function's active deployment ID." }),
    deploymentCreatedAt: t.String({
      description: 'Active deployment creation date in ISO 8601 format.',
    }),
    latestDeploymentId: t.String({ description: "Function's latest deployment ID." }),
    latestDeploymentCreatedAt: t.String({
      description: 'Latest deployment creation date in ISO 8601 format.',
    }),
    latestDeploymentStatus: t.String({
      description:
        'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
    }),
    scopes: t.Array(t.String(), { description: 'Allowed permission scopes.' }),
    vars: t.Array(VariableSchema, { description: 'Function variables.' }),
    events: t.Array(t.String(), { description: 'Function trigger events.' }),
    schedule: t.String({ description: 'Function execution schedule in CRON format.' }),
    timeout: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Function execution timeout in seconds.',
    }),
    entrypoint: t.String({ description: 'The entrypoint file used to execute the deployment.' }),
    commands: t.String({ description: 'The build command used to build the deployment.' }),
    version: t.String({ description: 'Version of Open Runtimes used for the function.' }),
    installationId: t.String({
      description: 'Function VCS (Version Control System) installation id.',
    }),
    providerRepositoryId: t.String({ description: 'VCS (Version Control System) Repository ID' }),
    providerBranch: t.String({ description: 'VCS (Version Control System) branch name' }),
    providerRootDirectory: t.String({
      description: 'Path to function in VCS (Version Control System) repository',
    }),
    providerSilentMode: t.Boolean({
      description:
        'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
    }),
    specification: t.String({ description: 'Machine specification for builds and executions.' }),
  },
  {
    example: {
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
    description: 'Function',
  },
)

export const FunctionListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of functions documents that matched your query.',
    }),
    functions: t.Array(FunctionSchema, { description: 'List of functions.' }),
  },
  { example: { total: 5, functions: '' }, description: 'Functions List' },
)

export const FrameworkAdapterSchema = t.Object(
  {
    key: t.String({ description: 'Adapter key.' }),
    installCommand: t.String({ description: 'Default command to download dependencies.' }),
    buildCommand: t.String({ description: 'Default command to build site into output directory.' }),
    outputDirectory: t.String({ description: 'Default output directory of build.' }),
    fallbackFile: t.String({
      description:
        'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
    }),
  },
  {
    example: {
      key: 'static',
      installCommand: 'npm install',
      buildCommand: 'npm run build',
      outputDirectory: './dist',
      fallbackFile: 'index.html',
    },
    description: 'Framework Adapter',
  },
)

export const FrameworkSchema = t.Object(
  {
    key: t.String({ description: 'Framework key.' }),
    name: t.String({ description: 'Framework Name.' }),
    buildRuntime: t.String({ description: 'Default runtime version.' }),
    runtimes: t.Array(t.String(), { description: 'List of supported runtime versions.' }),
    adapters: t.Array(FrameworkAdapterSchema, { description: 'List of supported adapters.' }),
  },
  {
    example: {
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
    description: 'Framework',
  },
)

export const FrameworkListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of frameworks documents that matched your query.',
    }),
    frameworks: t.Array(FrameworkSchema, { description: 'List of frameworks.' }),
  },
  { example: { total: 5, frameworks: '' }, description: 'Frameworks List' },
)

export const RuntimeSchema = t.Object(
  {
    $id: t.String({ description: 'Runtime ID.' }),
    key: t.String({ description: 'Parent runtime key.' }),
    name: t.String({ description: 'Runtime Name.' }),
    version: t.String({ description: 'Runtime version.' }),
    base: t.String({ description: 'Base Docker image used to build the runtime.' }),
    image: t.String({ description: 'Image name of Docker Hub.' }),
    logo: t.String({ description: 'Name of the logo image.' }),
    supports: t.Array(t.String(), { description: 'List of supported architectures.' }),
  },
  {
    example: {
      $id: 'python-3.8',
      key: 'python',
      name: 'Python',
      version: '3.8',
      base: 'python:3.8-alpine',
      image: 'appwrite\\/runtime-for-python:3.8',
      logo: 'python.png',
      supports: 'amd64',
    },
    description: 'Runtime',
  },
)

export const RuntimeListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of runtimes documents that matched your query.',
    }),
    runtimes: t.Array(RuntimeSchema, { description: 'List of runtimes.' }),
  },
  { example: { total: 5, runtimes: '' }, description: 'Runtimes List' },
)

export const DeploymentSchema = t.Object(
  {
    $id: t.String({ description: 'Deployment ID.' }),
    $createdAt: t.String({ description: 'Deployment creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Deployment update date in ISO 8601 format.' }),
    type: t.String({ description: 'Type of deployment.' }),
    resourceId: t.String({ description: 'Resource ID.' }),
    resourceType: t.String({ description: 'Resource type.' }),
    entrypoint: t.String({
      description: 'The entrypoint file to use to execute the deployment code.',
    }),
    sourceSize: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The code size in bytes.',
    }),
    buildSize: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The build output size in bytes.',
    }),
    totalSize: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total size in bytes (source and build output).',
    }),
    buildId: t.String({ description: 'The current build ID.' }),
    activate: t.Boolean({
      description: 'Whether the deployment should be automatically activated.',
    }),
    screenshotLight: t.String({ description: 'Screenshot with light theme preference file ID.' }),
    screenshotDark: t.String({ description: 'Screenshot with dark theme preference file ID.' }),
    status: t.String({
      description:
        'The deployment status. Possible values are "waiting", "processing", "building", "ready", and "failed".',
    }),
    buildLogs: t.String({ description: 'The build logs.' }),
    buildDuration: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The current build time in seconds.',
    }),
    providerRepositoryName: t.String({ description: 'The name of the vcs provider repository' }),
    providerRepositoryOwner: t.String({
      description: 'The name of the vcs provider repository owner',
    }),
    providerRepositoryUrl: t.String({ description: 'The url of the vcs provider repository' }),
    providerBranch: t.String({ description: 'The branch of the vcs repository' }),
    providerCommitHash: t.String({ description: 'The commit hash of the vcs commit' }),
    providerCommitAuthorUrl: t.String({ description: 'The url of vcs commit author' }),
    providerCommitAuthor: t.String({ description: 'The name of vcs commit author' }),
    providerCommitMessage: t.String({ description: 'The commit message' }),
    providerCommitUrl: t.String({ description: 'The url of the vcs commit' }),
    providerBranchUrl: t.String({ description: 'The branch of the vcs repository' }),
  },
  {
    example: {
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
    description: 'Deployment',
  },
)

export const DeploymentListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of deployments documents that matched your query.',
    }),
    deployments: t.Array(DeploymentSchema, { description: 'List of deployments.' }),
  },
  { example: { total: 5, deployments: '' }, description: 'Deployments List' },
)

export const HeadersSchema = t.Object(
  {
    name: t.String({ description: 'Header name.' }),
    value: t.String({ description: 'Header value.' }),
  },
  { example: { name: 'Content-Type', value: 'application/json' }, description: 'Headers' },
)

export const ExecutionSchema = t.Object(
  {
    $id: t.String({ description: 'Execution ID.' }),
    $createdAt: t.String({ description: 'Execution creation date in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Execution upate date in ISO 8601 format.' }),
    $permissions: t.Array(t.String(), { description: 'Execution roles.' }),
    functionId: t.String({ description: 'Function ID.' }),
    deploymentId: t.String({
      description: "Function's deployment ID used to create the execution.",
    }),
    trigger: t.String({
      description:
        'The trigger that caused the function to execute. Possible values can be: `http`, `schedule`, or `event`.',
    }),
    status: t.String({
      description:
        'The status of the function execution. Possible values can be: `waiting`, `processing`, `completed`, or `failed`.',
    }),
    requestMethod: t.String({ description: 'HTTP request method type.' }),
    requestPath: t.String({ description: 'HTTP request path and query.' }),
    requestHeaders: t.Array(HeadersSchema, {
      description:
        'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
    }),
    responseStatusCode: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'HTTP response status code.',
    }),
    responseBody: t.String({
      description:
        'HTTP response body. This will return empty unless execution is created as synchronous.',
    }),
    responseHeaders: t.Array(HeadersSchema, {
      description:
        'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
    }),
    logs: t.String({
      description:
        'Function logs. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
    }),
    errors: t.String({
      description:
        'Function errors. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
    }),
    duration: t.Number({
      format: 'double',
      description: 'Resource(function/site) execution duration in seconds.',
    }),
    scheduledAt: t.Optional(
      t.Union([
        t.String({
          description:
            'The scheduled time for execution. If left empty, execution will be queued immediately.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
    description: 'Execution',
  },
)

export const ExecutionListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of executions documents that matched your query.',
    }),
    executions: t.Array(ExecutionSchema, { description: 'List of executions.' }),
  },
  { example: { total: 5, executions: '' }, description: 'Executions List' },
)

export const CountrySchema = t.Object(
  {
    name: t.String({ description: 'Country name.' }),
    code: t.String({ description: 'Country two-character ISO 3166-1 alpha code.' }),
  },
  { example: { name: 'United States', code: 'US' }, description: 'Country' },
)

export const CountryListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of countries documents that matched your query.',
    }),
    countries: t.Array(CountrySchema, { description: 'List of countries.' }),
  },
  { example: { total: 5, countries: '' }, description: 'Countries List' },
)

export const ContinentSchema = t.Object(
  {
    name: t.String({ description: 'Continent name.' }),
    code: t.String({ description: 'Continent two letter code.' }),
  },
  { example: { name: 'Europe', code: 'EU' }, description: 'Continent' },
)

export const ContinentListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of continents documents that matched your query.',
    }),
    continents: t.Array(ContinentSchema, { description: 'List of continents.' }),
  },
  { example: { total: 5, continents: '' }, description: 'Continents List' },
)

export const LanguageSchema = t.Object(
  {
    name: t.String({ description: 'Language name.' }),
    code: t.String({ description: 'Language two-character ISO 639-1 codes.' }),
    nativeName: t.String({ description: 'Language native name.' }),
  },
  { example: { name: 'Italian', code: 'it', nativeName: 'Italiano' }, description: 'Language' },
)

export const LanguageListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of languages documents that matched your query.',
    }),
    languages: t.Array(LanguageSchema, { description: 'List of languages.' }),
  },
  { example: { total: 5, languages: '' }, description: 'Languages List' },
)

export const CurrencySchema = t.Object(
  {
    symbol: t.String({ description: 'Currency symbol.' }),
    name: t.String({ description: 'Currency name.' }),
    symbolNative: t.String({ description: 'Currency native symbol.' }),
    decimalDigits: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of decimal digits.',
    }),
    rounding: t.Number({ format: 'double', description: 'Currency digit rounding.' }),
    code: t.String({
      description:
        'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format.',
    }),
    namePlural: t.String({ description: 'Currency plural name' }),
  },
  {
    example: {
      symbol: '$',
      name: 'US dollar',
      symbolNative: '$',
      decimalDigits: 2,
      rounding: 0,
      code: 'USD',
      namePlural: 'US dollars',
    },
    description: 'Currency',
  },
)

export const CurrencyListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of currencies documents that matched your query.',
    }),
    currencies: t.Array(CurrencySchema, { description: 'List of currencies.' }),
  },
  { example: { total: 5, currencies: '' }, description: 'Currencies List' },
)

export const PhoneSchema = t.Object(
  {
    code: t.String({ description: 'Phone code.' }),
    countryCode: t.String({ description: 'Country two-character ISO 3166-1 alpha code.' }),
    countryName: t.String({ description: 'Country name.' }),
  },
  {
    example: { code: '+1', countryCode: 'US', countryName: 'United States' },
    description: 'Phone',
  },
)

export const PhoneListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of phones documents that matched your query.',
    }),
    phones: t.Array(PhoneSchema, { description: 'List of phones.' }),
  },
  { example: { total: 5, phones: '' }, description: 'Phones List' },
)

export const VariableListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of variables documents that matched your query.',
    }),
    variables: t.Array(VariableSchema, { description: 'List of variables.' }),
  },
  { example: { total: 5, variables: '' }, description: 'Variables List' },
)

export const LocaleCodeSchema = t.Object(
  {
    code: t.String({
      description:
        'Locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)',
    }),
    name: t.String({ description: 'Locale name' }),
  },
  { example: { code: 'en-us', name: 'US' }, description: 'LocaleCode' },
)

export const LocaleCodeListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of localeCodes documents that matched your query.',
    }),
    localeCodes: t.Array(LocaleCodeSchema, { description: 'List of localeCodes.' }),
  },
  { example: { total: 5, localeCodes: '' }, description: 'Locale codes list' },
)

export const ProviderSchema = t.Object(
  {
    $id: t.String({ description: 'Provider ID.' }),
    $createdAt: t.String({ description: 'Provider creation time in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Provider update date in ISO 8601 format.' }),
    name: t.String({ description: 'The name for the provider instance.' }),
    provider: t.String({ description: 'The name of the provider service.' }),
    enabled: t.Boolean({ description: 'Is provider enabled?' }),
    type: t.String({ description: 'Type of provider.' }),
    credentials: t.Object({}, { description: 'Provider credentials.' }),
    options: t.Optional(t.Union([t.Object({}, { description: 'Provider options.' }), t.Null()])),
  },
  {
    example: {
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
    description: 'Provider',
  },
)

export const ProviderListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of providers documents that matched your query.',
    }),
    providers: t.Array(ProviderSchema, { description: 'List of providers.' }),
  },
  { example: { total: 5, providers: '' }, description: 'Provider list' },
)

export const MessageSchema = t.Object(
  {
    $id: t.String({ description: 'Message ID.' }),
    $createdAt: t.String({ description: 'Message creation time in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Message update date in ISO 8601 format.' }),
    providerType: t.String({ description: 'Message provider type.' }),
    topics: t.Array(t.String(), { description: 'Topic IDs set as recipients.' }),
    users: t.Array(t.String(), { description: 'User IDs set as recipients.' }),
    targets: t.Array(t.String(), { description: 'Target IDs set as recipients.' }),
    scheduledAt: t.Optional(
      t.Union([t.String({ description: 'The scheduled time for message.' }), t.Null()]),
    ),
    deliveredAt: t.Optional(
      t.Union([t.String({ description: 'The time when the message was delivered.' }), t.Null()]),
    ),
    deliveryErrors: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Delivery errors if any.' }), t.Null()]),
    ),
    deliveredTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of recipients the message was delivered to.',
    }),
    data: t.Object({}, { description: 'Data of the message.' }),
    status: t.String({ description: 'Status of delivery.' }),
  },
  {
    example: {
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
    description: 'Message',
  },
)

export const MessageListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of messages documents that matched your query.',
    }),
    messages: t.Array(MessageSchema, { description: 'List of messages.' }),
  },
  { example: { total: 5, messages: '' }, description: 'Message list' },
)

export const TopicSchema = t.Object(
  {
    $id: t.String({ description: 'Topic ID.' }),
    $createdAt: t.String({ description: 'Topic creation time in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Topic update date in ISO 8601 format.' }),
    name: t.String({ description: 'The name of the topic.' }),
    emailTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total count of email subscribers subscribed to the topic.',
    }),
    smsTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total count of SMS subscribers subscribed to the topic.',
    }),
    pushTotal: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total count of push subscribers subscribed to the topic.',
    }),
    subscribe: t.Array(t.String(), { description: 'Subscribe permissions.' }),
  },
  {
    example: {
      $id: '259125845563242502',
      $createdAt: '2020-10-15T06:38:00.000+00:00',
      $updatedAt: '2020-10-15T06:38:00.000+00:00',
      name: 'events',
      emailTotal: 100,
      smsTotal: 100,
      pushTotal: 100,
      subscribe: 'users',
    },
    description: 'Topic',
  },
)

export const TopicListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of topics documents that matched your query.',
    }),
    topics: t.Array(TopicSchema, { description: 'List of topics.' }),
  },
  { example: { total: 5, topics: '' }, description: 'Topic list' },
)

export const SubscriberSchema = t.Object(
  {
    $id: t.String({ description: 'Subscriber ID.' }),
    $createdAt: t.String({ description: 'Subscriber creation time in ISO 8601 format.' }),
    $updatedAt: t.String({ description: 'Subscriber update date in ISO 8601 format.' }),
    targetId: t.String({ description: 'Target ID.' }),
    target: t.Object({}, { description: 'Target.' }),
    userId: t.String({ description: 'Topic ID.' }),
    userName: t.String({ description: 'User Name.' }),
    topicId: t.String({ description: 'Topic ID.' }),
    providerType: t.String({
      description:
        'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
    }),
  },
  {
    example: {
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
    description: 'Subscriber',
  },
)

export const SubscriberListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of subscribers documents that matched your query.',
    }),
    subscribers: t.Array(SubscriberSchema, { description: 'List of subscribers.' }),
  },
  { example: { total: 5, subscribers: '' }, description: 'Subscriber list' },
)

export const TargetListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of targets documents that matched your query.',
    }),
    targets: t.Array(TargetSchema, { description: 'List of targets.' }),
  },
  { example: { total: 5, targets: '' }, description: 'Target list' },
)

export const SpecificationSchema = t.Object(
  {
    memory: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Memory size in MB.',
    }),
    cpus: t.Number({ format: 'double', description: 'Number of CPUs.' }),
    enabled: t.Boolean({ description: 'Is size enabled.' }),
    slug: t.String({ description: 'Size slug.' }),
  },
  {
    example: { memory: 512, cpus: 1, enabled: true, slug: 's-1vcpu-512mb' },
    description: 'Specification',
  },
)

export const SpecificationListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of specifications documents that matched your query.',
    }),
    specifications: t.Array(SpecificationSchema, { description: 'List of specifications.' }),
  },
  { example: { total: 5, specifications: '' }, description: 'Specifications List' },
)

export const AttributeListSchema = t.Object(
  {
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of attributes in the given collection.',
    }),
    attributes: t.Array(
      t.Union([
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
  { example: { total: 5, attributes: '' }, description: 'Attributes List' },
)

export const TokenSchema = t.Object(
  {
    $id: t.String({ description: 'Token ID.' }),
    $createdAt: t.String({ description: 'Token creation date in ISO 8601 format.' }),
    userId: t.String({ description: 'User ID.' }),
    secret: t.String({
      description:
        'Token secret key. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
    }),
    expire: t.String({ description: 'Token expiration date in ISO 8601 format.' }),
    phrase: t.String({
      description:
        'Security phrase of a token. Empty if security phrase was not requested when creating a token. It includes randomly generated phrase which is also sent in the external resource such as email.',
    }),
  },
  {
    example: {
      $id: 'bb8ea5c16897e',
      $createdAt: '2020-10-15T06:38:00.000+00:00',
      userId: '5e5ea5c168bb8',
      secret: '',
      expire: '2020-10-15T06:38:00.000+00:00',
      phrase: 'Golden Fox',
    },
    description: 'Token',
  },
)

export const JwtSchema = t.Object(
  { jwt: t.String({ description: 'JWT encoded string.' }) },
  {
    example: {
      jwt: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    },
    description: 'JWT',
  },
)

export const LocaleSchema = t.Object(
  {
    ip: t.String({ description: 'User IP address.' }),
    countryCode: t.String({
      description:
        'Country code in [ISO 3166-1](http://en.wikipedia.org/wiki/ISO_3166-1) two-character format',
    }),
    country: t.String({ description: 'Country name. This field support localization.' }),
    continentCode: t.String({
      description:
        'Continent code. A two character continent code "AF" for Africa, "AN" for Antarctica, "AS" for Asia, "EU" for Europe, "NA" for North America, "OC" for Oceania, and "SA" for South America.',
    }),
    continent: t.String({ description: 'Continent name. This field support localization.' }),
    eu: t.Boolean({ description: 'True if country is part of the European Union.' }),
    currency: t.String({
      description:
        'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format',
    }),
  },
  {
    example: {
      ip: '127.0.0.1',
      countryCode: 'US',
      country: 'United States',
      continentCode: 'NA',
      continent: 'North America',
      eu: false,
      currency: 'USD',
    },
    description: 'Locale',
  },
)

export const HealthAntivirusSchema = t.Object(
  {
    version: t.String({ description: 'Antivirus version.' }),
    status: t.String({
      description: 'Antivirus status. Possible values can are: `disabled`, `offline`, `online`',
    }),
  },
  { example: { version: '1.0.0', status: 'online' }, description: 'Health Antivirus' },
)

export const HealthQueueSchema = t.Object(
  {
    size: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Amount of actions in the queue.',
    }),
  },
  { example: { size: 8 }, description: 'Health Queue' },
)

export const HealthStatusSchema = t.Object(
  {
    name: t.String({ description: 'Name of the service.' }),
    ping: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Duration in milliseconds how long the health check took.',
    }),
    status: t.String({ description: 'Service status. Possible values can are: `pass`, `fail`' }),
  },
  { example: { name: 'database', ping: 128, status: 'pass' }, description: 'Health Status' },
)

export const HealthCertificateSchema = t.Object(
  {
    name: t.String({ description: 'Certificate name' }),
    subjectSN: t.String({ description: 'Subject SN' }),
    issuerOrganisation: t.String({ description: 'Issuer organisation' }),
    validFrom: t.String({ description: 'Valid from' }),
    validTo: t.String({ description: 'Valid to' }),
    signatureTypeSN: t.String({ description: 'Signature type SN' }),
  },
  {
    example: {
      name: '/CN=www.google.com',
      subjectSN: '',
      issuerOrganisation: '',
      validFrom: '1704200998',
      validTo: '1711458597',
      signatureTypeSN: 'RSA-SHA256',
    },
    description: 'Health Certificate',
  },
)

export const HealthTimeSchema = t.Object(
  {
    remoteTime: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Current unix timestamp on trustful remote server.',
    }),
    localTime: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Current unix timestamp of local server where Appwrite runs.',
    }),
    diff: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Difference of unix remote and local timestamps in milliseconds.',
    }),
  },
  {
    example: { remoteTime: 1639490751, localTime: 1639490844, diff: 93 },
    description: 'Health Time',
  },
)

export const MfaChallengeSchema = t.Object(
  {
    $id: t.String({ description: 'Token ID.' }),
    $createdAt: t.String({ description: 'Token creation date in ISO 8601 format.' }),
    userId: t.String({ description: 'User ID.' }),
    expire: t.String({ description: 'Token expiration date in ISO 8601 format.' }),
  },
  {
    example: {
      $id: 'bb8ea5c16897e',
      $createdAt: '2020-10-15T06:38:00.000+00:00',
      userId: '5e5ea5c168bb8',
      expire: '2020-10-15T06:38:00.000+00:00',
    },
    description: 'MFA Challenge',
  },
)

export const MfaRecoveryCodesSchema = t.Object(
  { recoveryCodes: t.Array(t.String(), { description: 'Recovery codes.' }) },
  { example: { recoveryCodes: ['a3kf0-s0cl2', 's0co1-as98s'] }, description: 'MFA Recovery Codes' },
)

export const MfaTypeSchema = t.Object(
  {
    secret: t.String({ description: 'Secret token used for TOTP factor.' }),
    uri: t.String({ description: 'URI for authenticator apps.' }),
  },
  { example: { secret: true, uri: true }, description: 'MFAType' },
)

export const MfaFactorsSchema = t.Object(
  {
    totp: t.Boolean({ description: 'Can TOTP be used for MFA challenge for this account.' }),
    phone: t.Boolean({
      description: 'Can phone (SMS) be used for MFA challenge for this account.',
    }),
    email: t.Boolean({ description: 'Can email be used for MFA challenge for this account.' }),
    recoveryCode: t.Boolean({
      description: 'Can recovery code be used for MFA challenge for this account.',
    }),
  },
  {
    example: { totp: true, phone: true, email: true, recoveryCode: true },
    description: 'MFAFactors',
  },
)
