import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AnySchema = Schema.Unknown.annotate({ description: 'Any', jsonSchemaExamples: [[]] })

export type Any = Schema.Schema.Type<typeof AnySchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Error message.' }),
  code: Schema.String.annotate({ description: 'Error code.' }),
  type: Schema.String.annotate({
    description:
      'Error type. You can learn more about all the error types at https://appwrite.io/docs/error-codes#errorTypes',
  }),
  version: Schema.String.annotate({ description: 'Server version number.' }),
}).annotate({
  description: 'Error',
  jsonSchemaExamples: [{ message: 'Not found', code: '404', type: 'not_found', version: '1.0' }],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const DocumentSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Document ID.' }),
  $sequence: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Document automatically incrementing ID.',
    readOnly: true,
  }),
  $collectionId: Schema.String.annotate({ description: 'Collection ID.', readOnly: true }),
  $databaseId: Schema.String.annotate({ description: 'Database ID.', readOnly: true }),
  $createdAt: Schema.String.annotate({ description: 'Document creation date in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Document update date in ISO 8601 format.' }),
  $permissions: Schema.Array(Schema.String).annotate({
    description:
      'Document permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  }),
}).annotate({
  description: 'Document',
  jsonSchemaExamples: [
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

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of documents documents that matched your query.',
  }),
  documents: Schema.Array(DocumentSchema).annotate({ description: 'List of documents.' }),
}).annotate({ description: 'Documents List', jsonSchemaExamples: [{ total: 5, documents: '' }] })

export type DocumentList = Schema.Schema.Type<typeof DocumentListSchema>

export const AttributeBooleanSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Attribute Key.' }),
  type: Schema.String.annotate({ description: 'Attribute type.' }),
  status: Schema.String.annotate({
    description:
      'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  }),
  error: Schema.String.annotate({
    description:
      'Error message. Displays error generated on failure of creating or deleting an attribute.',
  }),
  required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
  array: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is attribute an array?' }),
  ),
  $createdAt: Schema.String.annotate({
    description: 'Attribute creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Attribute update date in ISO 8601 format.' }),
  default: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
  ),
}).annotate({
  description: 'AttributeBoolean',
  jsonSchemaExamples: [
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

export type AttributeBoolean = Schema.Schema.Type<typeof AttributeBooleanSchema>

export const AttributeIntegerSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Attribute Key.' }),
  type: Schema.String.annotate({ description: 'Attribute type.' }),
  status: Schema.String.annotate({
    description:
      'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  }),
  error: Schema.String.annotate({
    description:
      'Error message. Displays error generated on failure of creating or deleting an attribute.',
  }),
  required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
  array: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is attribute an array?' }),
  ),
  $createdAt: Schema.String.annotate({
    description: 'Attribute creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Attribute update date in ISO 8601 format.' }),
  min: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Minimum value to enforce for new documents.',
    }),
  ),
  max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'Maximum value to enforce for new documents.',
    }),
  ),
  default: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
  ),
}).annotate({
  description: 'AttributeInteger',
  jsonSchemaExamples: [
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

export type AttributeInteger = Schema.Schema.Type<typeof AttributeIntegerSchema>

export const AttributeFloatSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Attribute Key.' }),
  type: Schema.String.annotate({ description: 'Attribute type.' }),
  status: Schema.String.annotate({
    description:
      'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  }),
  error: Schema.String.annotate({
    description:
      'Error message. Displays error generated on failure of creating or deleting an attribute.',
  }),
  required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
  array: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is attribute an array?' }),
  ),
  $createdAt: Schema.String.annotate({
    description: 'Attribute creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Attribute update date in ISO 8601 format.' }),
  min: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Minimum value to enforce for new documents.',
    }),
  ),
  max: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Maximum value to enforce for new documents.',
    }),
  ),
  default: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
  ),
}).annotate({
  description: 'AttributeFloat',
  jsonSchemaExamples: [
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

export type AttributeFloat = Schema.Schema.Type<typeof AttributeFloatSchema>

export const AttributeEmailSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Attribute Key.' }),
  type: Schema.String.annotate({ description: 'Attribute type.' }),
  status: Schema.String.annotate({
    description:
      'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  }),
  error: Schema.String.annotate({
    description:
      'Error message. Displays error generated on failure of creating or deleting an attribute.',
  }),
  required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
  array: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is attribute an array?' }),
  ),
  $createdAt: Schema.String.annotate({
    description: 'Attribute creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Attribute update date in ISO 8601 format.' }),
  format: Schema.String.annotate({ description: 'String format.' }),
  default: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
  ),
}).annotate({
  description: 'AttributeEmail',
  jsonSchemaExamples: [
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

export type AttributeEmail = Schema.Schema.Type<typeof AttributeEmailSchema>

export const AttributeEnumSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Attribute Key.' }),
  type: Schema.String.annotate({ description: 'Attribute type.' }),
  status: Schema.String.annotate({
    description:
      'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  }),
  error: Schema.String.annotate({
    description:
      'Error message. Displays error generated on failure of creating or deleting an attribute.',
  }),
  required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
  array: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is attribute an array?' }),
  ),
  $createdAt: Schema.String.annotate({
    description: 'Attribute creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Attribute update date in ISO 8601 format.' }),
  elements: Schema.Array(Schema.String).annotate({
    description: 'Array of elements in enumerated type.',
  }),
  format: Schema.String.annotate({ description: 'String format.' }),
  default: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
  ),
}).annotate({
  description: 'AttributeEnum',
  jsonSchemaExamples: [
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

export type AttributeEnum = Schema.Schema.Type<typeof AttributeEnumSchema>

export const AttributeUrlSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Attribute Key.' }),
  type: Schema.String.annotate({ description: 'Attribute type.' }),
  status: Schema.String.annotate({
    description:
      'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  }),
  error: Schema.String.annotate({
    description:
      'Error message. Displays error generated on failure of creating or deleting an attribute.',
  }),
  required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
  array: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is attribute an array?' }),
  ),
  $createdAt: Schema.String.annotate({
    description: 'Attribute creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Attribute update date in ISO 8601 format.' }),
  format: Schema.String.annotate({ description: 'String format.' }),
  default: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
  ),
}).annotate({
  description: 'AttributeURL',
  jsonSchemaExamples: [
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

export type AttributeUrl = Schema.Schema.Type<typeof AttributeUrlSchema>

export const AttributeIpSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Attribute Key.' }),
  type: Schema.String.annotate({ description: 'Attribute type.' }),
  status: Schema.String.annotate({
    description:
      'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  }),
  error: Schema.String.annotate({
    description:
      'Error message. Displays error generated on failure of creating or deleting an attribute.',
  }),
  required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
  array: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is attribute an array?' }),
  ),
  $createdAt: Schema.String.annotate({
    description: 'Attribute creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Attribute update date in ISO 8601 format.' }),
  format: Schema.String.annotate({ description: 'String format.' }),
  default: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
  ),
}).annotate({
  description: 'AttributeIP',
  jsonSchemaExamples: [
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

export type AttributeIp = Schema.Schema.Type<typeof AttributeIpSchema>

export const AttributeDatetimeSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Attribute Key.' }),
  type: Schema.String.annotate({ description: 'Attribute type.' }),
  status: Schema.String.annotate({
    description:
      'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  }),
  error: Schema.String.annotate({
    description:
      'Error message. Displays error generated on failure of creating or deleting an attribute.',
  }),
  required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
  array: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is attribute an array?' }),
  ),
  $createdAt: Schema.String.annotate({
    description: 'Attribute creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Attribute update date in ISO 8601 format.' }),
  format: Schema.String.annotate({ description: 'ISO 8601 format.' }),
  default: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Default value for attribute when not provided. Only null is optional',
    }),
  ),
}).annotate({
  description: 'AttributeDatetime',
  jsonSchemaExamples: [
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

export type AttributeDatetime = Schema.Schema.Type<typeof AttributeDatetimeSchema>

export const AttributeRelationshipSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Attribute Key.' }),
  type: Schema.String.annotate({ description: 'Attribute type.' }),
  status: Schema.String.annotate({
    description:
      'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  }),
  error: Schema.String.annotate({
    description:
      'Error message. Displays error generated on failure of creating or deleting an attribute.',
  }),
  required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
  array: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is attribute an array?' }),
  ),
  $createdAt: Schema.String.annotate({
    description: 'Attribute creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Attribute update date in ISO 8601 format.' }),
  relatedCollection: Schema.String.annotate({ description: 'The ID of the related collection.' }),
  relationType: Schema.String.annotate({ description: 'The type of the relationship.' }),
  twoWay: Schema.Boolean.annotate({ description: 'Is the relationship two-way?' }),
  twoWayKey: Schema.String.annotate({ description: 'The key of the two-way relationship.' }),
  onDelete: Schema.String.annotate({
    description: 'How deleting the parent document will propagate to child documents.',
  }),
  side: Schema.String.annotate({
    description: 'Whether this is the parent or child side of the relationship',
  }),
}).annotate({
  description: 'AttributeRelationship',
  jsonSchemaExamples: [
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

export type AttributeRelationship = Schema.Schema.Type<typeof AttributeRelationshipSchema>

export const AttributeStringSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Attribute Key.' }),
  type: Schema.String.annotate({ description: 'Attribute type.' }),
  status: Schema.String.annotate({
    description:
      'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  }),
  error: Schema.String.annotate({
    description:
      'Error message. Displays error generated on failure of creating or deleting an attribute.',
  }),
  required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
  array: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Is attribute an array?' }),
  ),
  $createdAt: Schema.String.annotate({
    description: 'Attribute creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Attribute update date in ISO 8601 format.' }),
  size: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Attribute size.' }),
  default: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
  ),
  encrypt: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Defines whether this attribute is encrypted or not.',
    }),
  ),
}).annotate({
  description: 'AttributeString',
  jsonSchemaExamples: [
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

export type AttributeString = Schema.Schema.Type<typeof AttributeStringSchema>

export const IndexSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Index Key.' }),
  type: Schema.String.annotate({ description: 'Index type.' }),
  status: Schema.String.annotate({
    description:
      'Index status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
  }),
  error: Schema.String.annotate({
    description:
      'Error message. Displays error generated on failure of creating or deleting an index.',
  }),
  attributes: Schema.Array(Schema.String).annotate({ description: 'Index attributes.' }),
  lengths: Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
    description: 'Index attributes length.',
  }),
  orders: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({ description: 'Index orders.' }),
  ),
  $createdAt: Schema.String.annotate({ description: 'Index creation date in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Index update date in ISO 8601 format.' }),
}).annotate({
  description: 'Index',
  jsonSchemaExamples: [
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

export type Index = Schema.Schema.Type<typeof IndexSchema>

export const CollectionSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Collection ID.' }),
  $createdAt: Schema.String.annotate({
    description: 'Collection creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Collection update date in ISO 8601 format.' }),
  $permissions: Schema.Array(Schema.String).annotate({
    description:
      'Collection permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  }),
  databaseId: Schema.String.annotate({ description: 'Database ID.' }),
  name: Schema.String.annotate({ description: 'Collection name.' }),
  enabled: Schema.Boolean.annotate({
    description:
      "Collection enabled. Can be 'enabled' or 'disabled'. When disabled, the collection is inaccessible to users, but remains accessible to Server SDKs using API keys.",
  }),
  documentSecurity: Schema.Boolean.annotate({
    description:
      'Whether document-level permissions are enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  }),
  attributes: Schema.Array(
    Schema.Union([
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
  ).annotate({ description: 'Collection attributes.' }),
  indexes: Schema.Array(IndexSchema).annotate({ description: 'Collection indexes.' }),
}).annotate({
  description: 'Collection',
  jsonSchemaExamples: [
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

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of collections documents that matched your query.',
  }),
  collections: Schema.Array(CollectionSchema).annotate({ description: 'List of collections.' }),
}).annotate({
  description: 'Collections List',
  jsonSchemaExamples: [{ total: 5, collections: '' }],
})

export type CollectionList = Schema.Schema.Type<typeof CollectionListSchema>

export const DatabaseSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Database ID.' }),
  name: Schema.String.annotate({ description: 'Database name.' }),
  $createdAt: Schema.String.annotate({ description: 'Database creation date in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Database update date in ISO 8601 format.' }),
  enabled: Schema.Boolean.annotate({
    description:
      "If database is enabled. Can be 'enabled' or 'disabled'. When disabled, the database is inaccessible to users, but remains accessible to Server SDKs using API keys.",
  }),
}).annotate({
  description: 'Database',
  jsonSchemaExamples: [
    {
      $id: '5e5ea5c16897e',
      name: 'My Database',
      $createdAt: '2020-10-15T06:38:00.000+00:00',
      $updatedAt: '2020-10-15T06:38:00.000+00:00',
      enabled: false,
    },
  ],
})

export type Database = Schema.Schema.Type<typeof DatabaseSchema>

export const DatabaseListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of databases documents that matched your query.',
  }),
  databases: Schema.Array(DatabaseSchema).annotate({ description: 'List of databases.' }),
}).annotate({ description: 'Databases List', jsonSchemaExamples: [{ total: 5, databases: '' }] })

export type DatabaseList = Schema.Schema.Type<typeof DatabaseListSchema>

export const IndexListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of indexes documents that matched your query.',
  }),
  indexes: Schema.Array(IndexSchema).annotate({ description: 'List of indexes.' }),
}).annotate({ description: 'Indexes List', jsonSchemaExamples: [{ total: 5, indexes: '' }] })

export type IndexList = Schema.Schema.Type<typeof IndexListSchema>

export const AlgoArgon2Schema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
  memoryCost: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Memory used to compute hash.',
  }),
  timeCost: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Amount of time consumed to compute hash',
  }),
  threads: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of threads used to compute hash.',
  }),
}).annotate({
  description: 'AlgoArgon2',
  jsonSchemaExamples: [{ type: 'argon2', memoryCost: 65536, timeCost: 4, threads: 3 }],
})

export type AlgoArgon2 = Schema.Schema.Type<typeof AlgoArgon2Schema>

export const AlgoScryptSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
  costCpu: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'CPU complexity of computed hash.',
  }),
  costMemory: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Memory complexity of computed hash.',
  }),
  costParallel: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Parallelization of computed hash.',
  }),
  length: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Length used to compute hash.',
  }),
}).annotate({
  description: 'AlgoScrypt',
  jsonSchemaExamples: [{ type: 'scrypt', costCpu: 8, costMemory: 14, costParallel: 1, length: 64 }],
})

export type AlgoScrypt = Schema.Schema.Type<typeof AlgoScryptSchema>

export const AlgoScryptModifiedSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
  salt: Schema.String.annotate({ description: 'Salt used to compute hash.' }),
  saltSeparator: Schema.String.annotate({ description: 'Separator used to compute hash.' }),
  signerKey: Schema.String.annotate({ description: 'Key used to compute hash.' }),
}).annotate({
  description: 'AlgoScryptModified',
  jsonSchemaExamples: [
    {
      type: 'scryptMod',
      salt: 'UxLMreBr6tYyjQ==',
      saltSeparator: 'Bw==',
      signerKey:
        'XyEKE9RcTDeLEsL/RjwPDBv/RqDl8fb3gpYEOQaPihbxf1ZAtSOHCjuAAa7Q3oHpCYhXSN9tizHgVOwn6krflQ==',
    },
  ],
})

export type AlgoScryptModified = Schema.Schema.Type<typeof AlgoScryptModifiedSchema>

export const AlgoBcryptSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
}).annotate({ description: 'AlgoBcrypt', jsonSchemaExamples: [{ type: 'bcrypt' }] })

export type AlgoBcrypt = Schema.Schema.Type<typeof AlgoBcryptSchema>

export const AlgoPhpassSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
}).annotate({ description: 'AlgoPHPass', jsonSchemaExamples: [{ type: 'phpass' }] })

export type AlgoPhpass = Schema.Schema.Type<typeof AlgoPhpassSchema>

export const AlgoShaSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
}).annotate({ description: 'AlgoSHA', jsonSchemaExamples: [{ type: 'sha' }] })

export type AlgoSha = Schema.Schema.Type<typeof AlgoShaSchema>

export const AlgoMd5Schema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
}).annotate({ description: 'AlgoMD5', jsonSchemaExamples: [{ type: 'md5' }] })

export type AlgoMd5 = Schema.Schema.Type<typeof AlgoMd5Schema>

export const PreferencesSchema = Schema.Unknown.annotate({
  description: 'Preferences',
  jsonSchemaExamples: [{ language: 'en', timezone: 'UTC', darkTheme: true }],
})

export type Preferences = Schema.Schema.Type<typeof PreferencesSchema>

export const TargetSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Target ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Target creation time in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Target update date in ISO 8601 format.' }),
  name: Schema.String.annotate({ description: 'Target Name.' }),
  userId: Schema.String.annotate({ description: 'User ID.' }),
  providerId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Provider ID.' }),
  ),
  providerType: Schema.String.annotate({
    description: 'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
  }),
  identifier: Schema.String.annotate({ description: 'The target identifier.' }),
  expired: Schema.Boolean.annotate({ description: 'Is the target expired.' }),
}).annotate({
  description: 'Target',
  jsonSchemaExamples: [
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

export type Target = Schema.Schema.Type<typeof TargetSchema>

export const UserSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'User ID.' }),
  $createdAt: Schema.String.annotate({ description: 'User creation date in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'User update date in ISO 8601 format.' }),
  name: Schema.String.annotate({ description: 'User name.' }),
  password: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Hashed user password.' }),
  ),
  hash: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Password hashing algorithm.' }),
  ),
  hashOptions: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Password hashing algorithm configuration.',
    }),
  ),
  registration: Schema.String.annotate({
    description: 'User registration date in ISO 8601 format.',
  }),
  status: Schema.Boolean.annotate({
    description: 'User status. Pass `true` for enabled and `false` for disabled.',
  }),
  labels: Schema.Array(Schema.String).annotate({ description: 'Labels for the user.' }),
  passwordUpdate: Schema.String.annotate({
    description: 'Password update time in ISO 8601 format.',
  }),
  email: Schema.String.annotate({ description: 'User email address.' }),
  phone: Schema.String.annotate({ description: 'User phone number in E.164 format.' }),
  emailVerification: Schema.Boolean.annotate({ description: 'Email verification status.' }),
  phoneVerification: Schema.Boolean.annotate({ description: 'Phone verification status.' }),
  mfa: Schema.Boolean.annotate({ description: 'Multi factor authentication status.' }),
  prefs: Schema.Struct({}).annotate({ description: 'User preferences as a key-value object' }),
  targets: Schema.Array(TargetSchema).annotate({
    description:
      'A user-owned message receiver. A single user may have multiple e.g. emails, phones, and a browser. Each target is registered with a single provider.',
  }),
  accessedAt: Schema.String.annotate({
    description:
      'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
  }),
}).annotate({
  description: 'User',
  jsonSchemaExamples: [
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

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of users documents that matched your query.',
  }),
  users: Schema.Array(UserSchema).annotate({ description: 'List of users.' }),
}).annotate({ description: 'Users List', jsonSchemaExamples: [{ total: 5, users: '' }] })

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const SessionSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Session ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Session creation date in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Session update date in ISO 8601 format.' }),
  userId: Schema.String.annotate({ description: 'User ID.' }),
  expire: Schema.String.annotate({ description: 'Session expiration date in ISO 8601 format.' }),
  provider: Schema.String.annotate({ description: 'Session Provider.' }),
  providerUid: Schema.String.annotate({ description: 'Session Provider User ID.' }),
  providerAccessToken: Schema.String.annotate({ description: 'Session Provider Access Token.' }),
  providerAccessTokenExpiry: Schema.String.annotate({
    description: 'The date of when the access token expires in ISO 8601 format.',
  }),
  providerRefreshToken: Schema.String.annotate({ description: 'Session Provider Refresh Token.' }),
  ip: Schema.String.annotate({ description: 'IP in use when the session was created.' }),
  osCode: Schema.String.annotate({
    description:
      'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
  }),
  osName: Schema.String.annotate({ description: 'Operating system name.' }),
  osVersion: Schema.String.annotate({ description: 'Operating system version.' }),
  clientType: Schema.String.annotate({ description: 'Client type.' }),
  clientCode: Schema.String.annotate({
    description:
      'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
  }),
  clientName: Schema.String.annotate({ description: 'Client name.' }),
  clientVersion: Schema.String.annotate({ description: 'Client version.' }),
  clientEngine: Schema.String.annotate({ description: 'Client engine name.' }),
  clientEngineVersion: Schema.String.annotate({ description: 'Client engine name.' }),
  deviceName: Schema.String.annotate({ description: 'Device name.' }),
  deviceBrand: Schema.String.annotate({ description: 'Device brand name.' }),
  deviceModel: Schema.String.annotate({ description: 'Device model name.' }),
  countryCode: Schema.String.annotate({
    description: 'Country two-character ISO 3166-1 alpha code.',
  }),
  countryName: Schema.String.annotate({ description: 'Country name.' }),
  current: Schema.Boolean.annotate({
    description: 'Returns true if this the current user session.',
  }),
  factors: Schema.Array(Schema.String).annotate({
    description: 'Returns a list of active session factors.',
  }),
  secret: Schema.String.annotate({
    description:
      'Secret used to authenticate the user. Only included if the request was made with an API key',
  }),
  mfaUpdatedAt: Schema.String.annotate({
    description:
      'Most recent date in ISO 8601 format when the session successfully passed MFA challenge.',
  }),
}).annotate({
  description: 'Session',
  jsonSchemaExamples: [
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

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const SessionListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of sessions documents that matched your query.',
  }),
  sessions: Schema.Array(SessionSchema).annotate({ description: 'List of sessions.' }),
}).annotate({ description: 'Sessions List', jsonSchemaExamples: [{ total: 5, sessions: '' }] })

export type SessionList = Schema.Schema.Type<typeof SessionListSchema>

export const IdentitySchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Identity ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Identity creation date in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Identity update date in ISO 8601 format.' }),
  userId: Schema.String.annotate({ description: 'User ID.' }),
  provider: Schema.String.annotate({ description: 'Identity Provider.' }),
  providerUid: Schema.String.annotate({ description: 'ID of the User in the Identity Provider.' }),
  providerEmail: Schema.String.annotate({
    description: 'Email of the User in the Identity Provider.',
  }),
  providerAccessToken: Schema.String.annotate({ description: 'Identity Provider Access Token.' }),
  providerAccessTokenExpiry: Schema.String.annotate({
    description: 'The date of when the access token expires in ISO 8601 format.',
  }),
  providerRefreshToken: Schema.String.annotate({ description: 'Identity Provider Refresh Token.' }),
}).annotate({
  description: 'Identity',
  jsonSchemaExamples: [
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

export type Identity = Schema.Schema.Type<typeof IdentitySchema>

export const IdentityListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of identities documents that matched your query.',
  }),
  identities: Schema.Array(IdentitySchema).annotate({ description: 'List of identities.' }),
}).annotate({ description: 'Identities List', jsonSchemaExamples: [{ total: 5, identities: '' }] })

export type IdentityList = Schema.Schema.Type<typeof IdentityListSchema>

export const LogSchema = Schema.Struct({
  event: Schema.String.annotate({ description: 'Event name.' }),
  userId: Schema.String.annotate({ description: 'User ID.' }),
  userEmail: Schema.String.annotate({ description: 'User Email.' }),
  userName: Schema.String.annotate({ description: 'User Name.' }),
  mode: Schema.String.annotate({ description: 'API mode when event triggered.' }),
  ip: Schema.String.annotate({ description: 'IP session in use when the session was created.' }),
  time: Schema.String.annotate({ description: 'Log creation date in ISO 8601 format.' }),
  osCode: Schema.String.annotate({
    description:
      'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
  }),
  osName: Schema.String.annotate({ description: 'Operating system name.' }),
  osVersion: Schema.String.annotate({ description: 'Operating system version.' }),
  clientType: Schema.String.annotate({ description: 'Client type.' }),
  clientCode: Schema.String.annotate({
    description:
      'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
  }),
  clientName: Schema.String.annotate({ description: 'Client name.' }),
  clientVersion: Schema.String.annotate({ description: 'Client version.' }),
  clientEngine: Schema.String.annotate({ description: 'Client engine name.' }),
  clientEngineVersion: Schema.String.annotate({ description: 'Client engine name.' }),
  deviceName: Schema.String.annotate({ description: 'Device name.' }),
  deviceBrand: Schema.String.annotate({ description: 'Device brand name.' }),
  deviceModel: Schema.String.annotate({ description: 'Device model name.' }),
  countryCode: Schema.String.annotate({
    description: 'Country two-character ISO 3166-1 alpha code.',
  }),
  countryName: Schema.String.annotate({ description: 'Country name.' }),
}).annotate({
  description: 'Log',
  jsonSchemaExamples: [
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

export type Log = Schema.Schema.Type<typeof LogSchema>

export const LogListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of logs documents that matched your query.',
  }),
  logs: Schema.Array(LogSchema).annotate({ description: 'List of logs.' }),
}).annotate({ description: 'Logs List', jsonSchemaExamples: [{ total: 5, logs: '' }] })

export type LogList = Schema.Schema.Type<typeof LogListSchema>

export const FileSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'File ID.' }),
  bucketId: Schema.String.annotate({ description: 'Bucket ID.' }),
  $createdAt: Schema.String.annotate({ description: 'File creation date in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'File update date in ISO 8601 format.' }),
  $permissions: Schema.Array(Schema.String).annotate({
    description:
      'File permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  }),
  name: Schema.String.annotate({ description: 'File name.' }),
  signature: Schema.String.annotate({ description: 'File MD5 signature.' }),
  mimeType: Schema.String.annotate({ description: 'File mime type.' }),
  sizeOriginal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'File original size in bytes.',
  }),
  chunksTotal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of chunks available',
  }),
  chunksUploaded: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of chunks uploaded',
  }),
}).annotate({
  description: 'File',
  jsonSchemaExamples: [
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

export type File = Schema.Schema.Type<typeof FileSchema>

export const FileListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of files documents that matched your query.',
  }),
  files: Schema.Array(FileSchema).annotate({ description: 'List of files.' }),
}).annotate({ description: 'Files List', jsonSchemaExamples: [{ total: 5, files: '' }] })

export type FileList = Schema.Schema.Type<typeof FileListSchema>

export const BucketSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Bucket ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Bucket creation time in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Bucket update date in ISO 8601 format.' }),
  $permissions: Schema.Array(Schema.String).annotate({
    description:
      'Bucket permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  }),
  fileSecurity: Schema.Boolean.annotate({
    description:
      'Whether file-level security is enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
  }),
  name: Schema.String.annotate({ description: 'Bucket name.' }),
  enabled: Schema.Boolean.annotate({ description: 'Bucket enabled.' }),
  maximumFileSize: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Maximum file size supported.',
  }),
  allowedFileExtensions: Schema.Array(Schema.String).annotate({
    description: 'Allowed file extensions.',
  }),
  compression: Schema.String.annotate({
    description:
      'Compression algorithm choosen for compression. Will be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd).',
  }),
  encryption: Schema.Boolean.annotate({ description: 'Bucket is encrypted.' }),
  antivirus: Schema.Boolean.annotate({ description: 'Virus scanning is enabled.' }),
}).annotate({
  description: 'Bucket',
  jsonSchemaExamples: [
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

export type Bucket = Schema.Schema.Type<typeof BucketSchema>

export const BucketListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of buckets documents that matched your query.',
  }),
  buckets: Schema.Array(BucketSchema).annotate({ description: 'List of buckets.' }),
}).annotate({ description: 'Buckets List', jsonSchemaExamples: [{ total: 5, buckets: '' }] })

export type BucketList = Schema.Schema.Type<typeof BucketListSchema>

export const ResourceTokenSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Token ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Token creation date in ISO 8601 format.' }),
  resourceId: Schema.String.annotate({ description: 'Resource ID.' }),
  resourceType: Schema.String.annotate({ description: 'Resource type.' }),
  expire: Schema.String.annotate({ description: 'Token expiration date in ISO 8601 format.' }),
  secret: Schema.String.annotate({ description: 'JWT encoded string.' }),
  accessedAt: Schema.String.annotate({
    description:
      'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
  }),
}).annotate({
  description: 'ResourceToken',
  jsonSchemaExamples: [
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

export type ResourceToken = Schema.Schema.Type<typeof ResourceTokenSchema>

export const ResourceTokenListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of tokens documents that matched your query.',
  }),
  tokens: Schema.Array(ResourceTokenSchema).annotate({ description: 'List of tokens.' }),
}).annotate({ description: 'Resource Tokens List', jsonSchemaExamples: [{ total: 5, tokens: '' }] })

export type ResourceTokenList = Schema.Schema.Type<typeof ResourceTokenListSchema>

export const TeamSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Team ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Team creation date in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Team update date in ISO 8601 format.' }),
  name: Schema.String.annotate({ description: 'Team name.' }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of team members.',
  }),
  prefs: Schema.Struct({}).annotate({ description: 'Team preferences as a key-value object' }),
}).annotate({
  description: 'Team',
  jsonSchemaExamples: [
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

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const TeamListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of teams documents that matched your query.',
  }),
  teams: Schema.Array(TeamSchema).annotate({ description: 'List of teams.' }),
}).annotate({ description: 'Teams List', jsonSchemaExamples: [{ total: 5, teams: '' }] })

export type TeamList = Schema.Schema.Type<typeof TeamListSchema>

export const MembershipSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Membership ID.' }),
  $createdAt: Schema.String.annotate({
    description: 'Membership creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Membership update date in ISO 8601 format.' }),
  userId: Schema.String.annotate({ description: 'User ID.' }),
  userName: Schema.String.annotate({
    description: 'User name. Hide this attribute by toggling membership privacy in the Console.',
  }),
  userEmail: Schema.String.annotate({
    description:
      'User email address. Hide this attribute by toggling membership privacy in the Console.',
  }),
  teamId: Schema.String.annotate({ description: 'Team ID.' }),
  teamName: Schema.String.annotate({ description: 'Team name.' }),
  invited: Schema.String.annotate({
    description: 'Date, the user has been invited to join the team in ISO 8601 format.',
  }),
  joined: Schema.String.annotate({
    description: 'Date, the user has accepted the invitation to join the team in ISO 8601 format.',
  }),
  confirm: Schema.Boolean.annotate({
    description:
      'User confirmation status, true if the user has joined the team or false otherwise.',
  }),
  mfa: Schema.Boolean.annotate({
    description:
      'Multi factor authentication status, true if the user has MFA enabled or false otherwise. Hide this attribute by toggling membership privacy in the Console.',
  }),
  roles: Schema.Array(Schema.String).annotate({ description: 'User list of roles' }),
}).annotate({
  description: 'Membership',
  jsonSchemaExamples: [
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

export type Membership = Schema.Schema.Type<typeof MembershipSchema>

export const MembershipListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of memberships documents that matched your query.',
  }),
  memberships: Schema.Array(MembershipSchema).annotate({ description: 'List of memberships.' }),
}).annotate({
  description: 'Memberships List',
  jsonSchemaExamples: [{ total: 5, memberships: '' }],
})

export type MembershipList = Schema.Schema.Type<typeof MembershipListSchema>

export const VariableSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Variable ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Variable creation date in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Variable creation date in ISO 8601 format.' }),
  key: Schema.String.annotate({ description: 'Variable key.' }),
  value: Schema.String.annotate({ description: 'Variable value.' }),
  secret: Schema.Boolean.annotate({
    description:
      'Variable secret flag. Secret variables can only be updated or deleted, but never read.',
  }),
  resourceType: Schema.String.annotate({
    description: 'Service to which the variable belongs. Possible values are "project", "function"',
  }),
  resourceId: Schema.String.annotate({
    description:
      'ID of resource to which the variable belongs. If resourceType is "project", it is empty. If resourceType is "function", it is ID of the function.',
  }),
}).annotate({
  description: 'Variable',
  jsonSchemaExamples: [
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

export type Variable = Schema.Schema.Type<typeof VariableSchema>

export const SiteSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Site ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Site creation date in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Site update date in ISO 8601 format.' }),
  name: Schema.String.annotate({ description: 'Site name.' }),
  enabled: Schema.Boolean.annotate({ description: 'Site enabled.' }),
  live: Schema.Boolean.annotate({
    description:
      "Is the site deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the site to update it with the latest configuration.",
  }),
  logging: Schema.Boolean.annotate({
    description:
      'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
  }),
  framework: Schema.String.annotate({ description: 'Site framework.' }),
  deploymentId: Schema.String.annotate({ description: "Site's active deployment ID." }),
  deploymentCreatedAt: Schema.String.annotate({
    description: 'Active deployment creation date in ISO 8601 format.',
  }),
  deploymentScreenshotLight: Schema.String.annotate({
    description: 'Screenshot of active deployment with light theme preference file ID.',
  }),
  deploymentScreenshotDark: Schema.String.annotate({
    description: 'Screenshot of active deployment with dark theme preference file ID.',
  }),
  latestDeploymentId: Schema.String.annotate({ description: "Site's latest deployment ID." }),
  latestDeploymentCreatedAt: Schema.String.annotate({
    description: 'Latest deployment creation date in ISO 8601 format.',
  }),
  latestDeploymentStatus: Schema.String.annotate({
    description:
      'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
  }),
  vars: Schema.Array(VariableSchema).annotate({ description: 'Site variables.' }),
  timeout: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Site request timeout in seconds.',
  }),
  installCommand: Schema.String.annotate({
    description: 'The install command used to install the site dependencies.',
  }),
  buildCommand: Schema.String.annotate({
    description: 'The build command used to build the site.',
  }),
  outputDirectory: Schema.String.annotate({
    description: 'The directory where the site build output is located.',
  }),
  installationId: Schema.String.annotate({
    description: 'Site VCS (Version Control System) installation id.',
  }),
  providerRepositoryId: Schema.String.annotate({
    description: 'VCS (Version Control System) Repository ID',
  }),
  providerBranch: Schema.String.annotate({
    description: 'VCS (Version Control System) branch name',
  }),
  providerRootDirectory: Schema.String.annotate({
    description: 'Path to site in VCS (Version Control System) repository',
  }),
  providerSilentMode: Schema.Boolean.annotate({
    description:
      'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
  }),
  specification: Schema.String.annotate({
    description: 'Machine specification for builds and executions.',
  }),
  buildRuntime: Schema.String.annotate({ description: 'Site build runtime.' }),
  adapter: Schema.String.annotate({ description: 'Site framework adapter.' }),
  fallbackFile: Schema.String.annotate({
    description:
      'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
  }),
}).annotate({
  description: 'Site',
  jsonSchemaExamples: [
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

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const SiteListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of sites documents that matched your query.',
  }),
  sites: Schema.Array(SiteSchema).annotate({ description: 'List of sites.' }),
}).annotate({ description: 'Sites List', jsonSchemaExamples: [{ total: 5, sites: '' }] })

export type SiteList = Schema.Schema.Type<typeof SiteListSchema>

export const FunctionSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Function ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Function creation date in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Function update date in ISO 8601 format.' }),
  execute: Schema.Array(Schema.String).annotate({ description: 'Execution permissions.' }),
  name: Schema.String.annotate({ description: 'Function name.' }),
  enabled: Schema.Boolean.annotate({ description: 'Function enabled.' }),
  live: Schema.Boolean.annotate({
    description:
      "Is the function deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the function to update it with the latest configuration.",
  }),
  logging: Schema.Boolean.annotate({
    description:
      'When disabled, executions will exclude logs and errors, and will be slightly faster.',
  }),
  runtime: Schema.String.annotate({ description: 'Function execution and build runtime.' }),
  deploymentId: Schema.String.annotate({ description: "Function's active deployment ID." }),
  deploymentCreatedAt: Schema.String.annotate({
    description: 'Active deployment creation date in ISO 8601 format.',
  }),
  latestDeploymentId: Schema.String.annotate({ description: "Function's latest deployment ID." }),
  latestDeploymentCreatedAt: Schema.String.annotate({
    description: 'Latest deployment creation date in ISO 8601 format.',
  }),
  latestDeploymentStatus: Schema.String.annotate({
    description:
      'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
  }),
  scopes: Schema.Array(Schema.String).annotate({ description: 'Allowed permission scopes.' }),
  vars: Schema.Array(VariableSchema).annotate({ description: 'Function variables.' }),
  events: Schema.Array(Schema.String).annotate({ description: 'Function trigger events.' }),
  schedule: Schema.String.annotate({ description: 'Function execution schedule in CRON format.' }),
  timeout: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Function execution timeout in seconds.',
  }),
  entrypoint: Schema.String.annotate({
    description: 'The entrypoint file used to execute the deployment.',
  }),
  commands: Schema.String.annotate({
    description: 'The build command used to build the deployment.',
  }),
  version: Schema.String.annotate({
    description: 'Version of Open Runtimes used for the function.',
  }),
  installationId: Schema.String.annotate({
    description: 'Function VCS (Version Control System) installation id.',
  }),
  providerRepositoryId: Schema.String.annotate({
    description: 'VCS (Version Control System) Repository ID',
  }),
  providerBranch: Schema.String.annotate({
    description: 'VCS (Version Control System) branch name',
  }),
  providerRootDirectory: Schema.String.annotate({
    description: 'Path to function in VCS (Version Control System) repository',
  }),
  providerSilentMode: Schema.Boolean.annotate({
    description:
      'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
  }),
  specification: Schema.String.annotate({
    description: 'Machine specification for builds and executions.',
  }),
}).annotate({
  description: 'Function',
  jsonSchemaExamples: [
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

export type Function = Schema.Schema.Type<typeof FunctionSchema>

export const FunctionListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of functions documents that matched your query.',
  }),
  functions: Schema.Array(FunctionSchema).annotate({ description: 'List of functions.' }),
}).annotate({ description: 'Functions List', jsonSchemaExamples: [{ total: 5, functions: '' }] })

export type FunctionList = Schema.Schema.Type<typeof FunctionListSchema>

export const FrameworkAdapterSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Adapter key.' }),
  installCommand: Schema.String.annotate({
    description: 'Default command to download dependencies.',
  }),
  buildCommand: Schema.String.annotate({
    description: 'Default command to build site into output directory.',
  }),
  outputDirectory: Schema.String.annotate({ description: 'Default output directory of build.' }),
  fallbackFile: Schema.String.annotate({
    description:
      'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
  }),
}).annotate({
  description: 'Framework Adapter',
  jsonSchemaExamples: [
    {
      key: 'static',
      installCommand: 'npm install',
      buildCommand: 'npm run build',
      outputDirectory: './dist',
      fallbackFile: 'index.html',
    },
  ],
})

export type FrameworkAdapter = Schema.Schema.Type<typeof FrameworkAdapterSchema>

export const FrameworkSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Framework key.' }),
  name: Schema.String.annotate({ description: 'Framework Name.' }),
  buildRuntime: Schema.String.annotate({ description: 'Default runtime version.' }),
  runtimes: Schema.Array(Schema.String).annotate({
    description: 'List of supported runtime versions.',
  }),
  adapters: Schema.Array(FrameworkAdapterSchema).annotate({
    description: 'List of supported adapters.',
  }),
}).annotate({
  description: 'Framework',
  jsonSchemaExamples: [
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

export type Framework = Schema.Schema.Type<typeof FrameworkSchema>

export const FrameworkListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of frameworks documents that matched your query.',
  }),
  frameworks: Schema.Array(FrameworkSchema).annotate({ description: 'List of frameworks.' }),
}).annotate({ description: 'Frameworks List', jsonSchemaExamples: [{ total: 5, frameworks: '' }] })

export type FrameworkList = Schema.Schema.Type<typeof FrameworkListSchema>

export const RuntimeSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Runtime ID.' }),
  key: Schema.String.annotate({ description: 'Parent runtime key.' }),
  name: Schema.String.annotate({ description: 'Runtime Name.' }),
  version: Schema.String.annotate({ description: 'Runtime version.' }),
  base: Schema.String.annotate({ description: 'Base Docker image used to build the runtime.' }),
  image: Schema.String.annotate({ description: 'Image name of Docker Hub.' }),
  logo: Schema.String.annotate({ description: 'Name of the logo image.' }),
  supports: Schema.Array(Schema.String).annotate({
    description: 'List of supported architectures.',
  }),
}).annotate({
  description: 'Runtime',
  jsonSchemaExamples: [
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

export type Runtime = Schema.Schema.Type<typeof RuntimeSchema>

export const RuntimeListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of runtimes documents that matched your query.',
  }),
  runtimes: Schema.Array(RuntimeSchema).annotate({ description: 'List of runtimes.' }),
}).annotate({ description: 'Runtimes List', jsonSchemaExamples: [{ total: 5, runtimes: '' }] })

export type RuntimeList = Schema.Schema.Type<typeof RuntimeListSchema>

export const DeploymentSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Deployment ID.' }),
  $createdAt: Schema.String.annotate({
    description: 'Deployment creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Deployment update date in ISO 8601 format.' }),
  type: Schema.String.annotate({ description: 'Type of deployment.' }),
  resourceId: Schema.String.annotate({ description: 'Resource ID.' }),
  resourceType: Schema.String.annotate({ description: 'Resource type.' }),
  entrypoint: Schema.String.annotate({
    description: 'The entrypoint file to use to execute the deployment code.',
  }),
  sourceSize: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The code size in bytes.',
  }),
  buildSize: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The build output size in bytes.',
  }),
  totalSize: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total size in bytes (source and build output).',
  }),
  buildId: Schema.String.annotate({ description: 'The current build ID.' }),
  activate: Schema.Boolean.annotate({
    description: 'Whether the deployment should be automatically activated.',
  }),
  screenshotLight: Schema.String.annotate({
    description: 'Screenshot with light theme preference file ID.',
  }),
  screenshotDark: Schema.String.annotate({
    description: 'Screenshot with dark theme preference file ID.',
  }),
  status: Schema.String.annotate({
    description:
      'The deployment status. Possible values are "waiting", "processing", "building", "ready", and "failed".',
  }),
  buildLogs: Schema.String.annotate({ description: 'The build logs.' }),
  buildDuration: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The current build time in seconds.',
  }),
  providerRepositoryName: Schema.String.annotate({
    description: 'The name of the vcs provider repository',
  }),
  providerRepositoryOwner: Schema.String.annotate({
    description: 'The name of the vcs provider repository owner',
  }),
  providerRepositoryUrl: Schema.String.annotate({
    description: 'The url of the vcs provider repository',
  }),
  providerBranch: Schema.String.annotate({ description: 'The branch of the vcs repository' }),
  providerCommitHash: Schema.String.annotate({ description: 'The commit hash of the vcs commit' }),
  providerCommitAuthorUrl: Schema.String.annotate({ description: 'The url of vcs commit author' }),
  providerCommitAuthor: Schema.String.annotate({ description: 'The name of vcs commit author' }),
  providerCommitMessage: Schema.String.annotate({ description: 'The commit message' }),
  providerCommitUrl: Schema.String.annotate({ description: 'The url of the vcs commit' }),
  providerBranchUrl: Schema.String.annotate({ description: 'The branch of the vcs repository' }),
}).annotate({
  description: 'Deployment',
  jsonSchemaExamples: [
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

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const DeploymentListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of deployments documents that matched your query.',
  }),
  deployments: Schema.Array(DeploymentSchema).annotate({ description: 'List of deployments.' }),
}).annotate({
  description: 'Deployments List',
  jsonSchemaExamples: [{ total: 5, deployments: '' }],
})

export type DeploymentList = Schema.Schema.Type<typeof DeploymentListSchema>

export const HeadersSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Header name.' }),
  value: Schema.String.annotate({ description: 'Header value.' }),
}).annotate({
  description: 'Headers',
  jsonSchemaExamples: [{ name: 'Content-Type', value: 'application/json' }],
})

export type Headers = Schema.Schema.Type<typeof HeadersSchema>

export const ExecutionSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Execution ID.' }),
  $createdAt: Schema.String.annotate({
    description: 'Execution creation date in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Execution upate date in ISO 8601 format.' }),
  $permissions: Schema.Array(Schema.String).annotate({ description: 'Execution roles.' }),
  functionId: Schema.String.annotate({ description: 'Function ID.' }),
  deploymentId: Schema.String.annotate({
    description: "Function's deployment ID used to create the execution.",
  }),
  trigger: Schema.String.annotate({
    description:
      'The trigger that caused the function to execute. Possible values can be: `http`, `schedule`, or `event`.',
  }),
  status: Schema.String.annotate({
    description:
      'The status of the function execution. Possible values can be: `waiting`, `processing`, `completed`, or `failed`.',
  }),
  requestMethod: Schema.String.annotate({ description: 'HTTP request method type.' }),
  requestPath: Schema.String.annotate({ description: 'HTTP request path and query.' }),
  requestHeaders: Schema.Array(HeadersSchema).annotate({
    description:
      'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
  }),
  responseStatusCode: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'HTTP response status code.',
  }),
  responseBody: Schema.String.annotate({
    description:
      'HTTP response body. This will return empty unless execution is created as synchronous.',
  }),
  responseHeaders: Schema.Array(HeadersSchema).annotate({
    description:
      'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
  }),
  logs: Schema.String.annotate({
    description:
      'Function logs. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
  }),
  errors: Schema.String.annotate({
    description:
      'Function errors. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
  }),
  duration: Schema.Number.annotate({
    description: 'Resource(function/site) execution duration in seconds.',
  }),
  scheduledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The scheduled time for execution. If left empty, execution will be queued immediately.',
    }),
  ),
}).annotate({
  description: 'Execution',
  jsonSchemaExamples: [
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

export type Execution = Schema.Schema.Type<typeof ExecutionSchema>

export const ExecutionListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of executions documents that matched your query.',
  }),
  executions: Schema.Array(ExecutionSchema).annotate({ description: 'List of executions.' }),
}).annotate({ description: 'Executions List', jsonSchemaExamples: [{ total: 5, executions: '' }] })

export type ExecutionList = Schema.Schema.Type<typeof ExecutionListSchema>

export const CountrySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Country name.' }),
  code: Schema.String.annotate({ description: 'Country two-character ISO 3166-1 alpha code.' }),
}).annotate({ description: 'Country', jsonSchemaExamples: [{ name: 'United States', code: 'US' }] })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const CountryListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of countries documents that matched your query.',
  }),
  countries: Schema.Array(CountrySchema).annotate({ description: 'List of countries.' }),
}).annotate({ description: 'Countries List', jsonSchemaExamples: [{ total: 5, countries: '' }] })

export type CountryList = Schema.Schema.Type<typeof CountryListSchema>

export const ContinentSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Continent name.' }),
  code: Schema.String.annotate({ description: 'Continent two letter code.' }),
}).annotate({ description: 'Continent', jsonSchemaExamples: [{ name: 'Europe', code: 'EU' }] })

export type Continent = Schema.Schema.Type<typeof ContinentSchema>

export const ContinentListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of continents documents that matched your query.',
  }),
  continents: Schema.Array(ContinentSchema).annotate({ description: 'List of continents.' }),
}).annotate({ description: 'Continents List', jsonSchemaExamples: [{ total: 5, continents: '' }] })

export type ContinentList = Schema.Schema.Type<typeof ContinentListSchema>

export const LanguageSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Language name.' }),
  code: Schema.String.annotate({ description: 'Language two-character ISO 639-1 codes.' }),
  nativeName: Schema.String.annotate({ description: 'Language native name.' }),
}).annotate({
  description: 'Language',
  jsonSchemaExamples: [{ name: 'Italian', code: 'it', nativeName: 'Italiano' }],
})

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const LanguageListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of languages documents that matched your query.',
  }),
  languages: Schema.Array(LanguageSchema).annotate({ description: 'List of languages.' }),
}).annotate({ description: 'Languages List', jsonSchemaExamples: [{ total: 5, languages: '' }] })

export type LanguageList = Schema.Schema.Type<typeof LanguageListSchema>

export const CurrencySchema = Schema.Struct({
  symbol: Schema.String.annotate({ description: 'Currency symbol.' }),
  name: Schema.String.annotate({ description: 'Currency name.' }),
  symbolNative: Schema.String.annotate({ description: 'Currency native symbol.' }),
  decimalDigits: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of decimal digits.',
  }),
  rounding: Schema.Number.annotate({ description: 'Currency digit rounding.' }),
  code: Schema.String.annotate({
    description:
      'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format.',
  }),
  namePlural: Schema.String.annotate({ description: 'Currency plural name' }),
}).annotate({
  description: 'Currency',
  jsonSchemaExamples: [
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

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const CurrencyListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of currencies documents that matched your query.',
  }),
  currencies: Schema.Array(CurrencySchema).annotate({ description: 'List of currencies.' }),
}).annotate({ description: 'Currencies List', jsonSchemaExamples: [{ total: 5, currencies: '' }] })

export type CurrencyList = Schema.Schema.Type<typeof CurrencyListSchema>

export const PhoneSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Phone code.' }),
  countryCode: Schema.String.annotate({
    description: 'Country two-character ISO 3166-1 alpha code.',
  }),
  countryName: Schema.String.annotate({ description: 'Country name.' }),
}).annotate({
  description: 'Phone',
  jsonSchemaExamples: [{ code: '+1', countryCode: 'US', countryName: 'United States' }],
})

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const PhoneListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of phones documents that matched your query.',
  }),
  phones: Schema.Array(PhoneSchema).annotate({ description: 'List of phones.' }),
}).annotate({ description: 'Phones List', jsonSchemaExamples: [{ total: 5, phones: '' }] })

export type PhoneList = Schema.Schema.Type<typeof PhoneListSchema>

export const VariableListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of variables documents that matched your query.',
  }),
  variables: Schema.Array(VariableSchema).annotate({ description: 'List of variables.' }),
}).annotate({ description: 'Variables List', jsonSchemaExamples: [{ total: 5, variables: '' }] })

export type VariableList = Schema.Schema.Type<typeof VariableListSchema>

export const LocaleCodeSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)',
  }),
  name: Schema.String.annotate({ description: 'Locale name' }),
}).annotate({ description: 'LocaleCode', jsonSchemaExamples: [{ code: 'en-us', name: 'US' }] })

export type LocaleCode = Schema.Schema.Type<typeof LocaleCodeSchema>

export const LocaleCodeListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of localeCodes documents that matched your query.',
  }),
  localeCodes: Schema.Array(LocaleCodeSchema).annotate({ description: 'List of localeCodes.' }),
}).annotate({
  description: 'Locale codes list',
  jsonSchemaExamples: [{ total: 5, localeCodes: '' }],
})

export type LocaleCodeList = Schema.Schema.Type<typeof LocaleCodeListSchema>

export const ProviderSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Provider ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Provider creation time in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Provider update date in ISO 8601 format.' }),
  name: Schema.String.annotate({ description: 'The name for the provider instance.' }),
  provider: Schema.String.annotate({ description: 'The name of the provider service.' }),
  enabled: Schema.Boolean.annotate({ description: 'Is provider enabled?' }),
  type: Schema.String.annotate({ description: 'Type of provider.' }),
  credentials: Schema.Struct({}).annotate({ description: 'Provider credentials.' }),
  options: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'Provider options.' }),
  ),
}).annotate({
  description: 'Provider',
  jsonSchemaExamples: [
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

export type Provider = Schema.Schema.Type<typeof ProviderSchema>

export const ProviderListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of providers documents that matched your query.',
  }),
  providers: Schema.Array(ProviderSchema).annotate({ description: 'List of providers.' }),
}).annotate({ description: 'Provider list', jsonSchemaExamples: [{ total: 5, providers: '' }] })

export type ProviderList = Schema.Schema.Type<typeof ProviderListSchema>

export const MessageSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Message ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Message creation time in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Message update date in ISO 8601 format.' }),
  providerType: Schema.String.annotate({ description: 'Message provider type.' }),
  topics: Schema.Array(Schema.String).annotate({ description: 'Topic IDs set as recipients.' }),
  users: Schema.Array(Schema.String).annotate({ description: 'User IDs set as recipients.' }),
  targets: Schema.Array(Schema.String).annotate({ description: 'Target IDs set as recipients.' }),
  scheduledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The scheduled time for message.' }),
  ),
  deliveredAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The time when the message was delivered.',
    }),
  ),
  deliveryErrors: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({ description: 'Delivery errors if any.' }),
  ),
  deliveredTotal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of recipients the message was delivered to.',
  }),
  data: Schema.Struct({}).annotate({ description: 'Data of the message.' }),
  status: Schema.String.annotate({ description: 'Status of delivery.' }),
}).annotate({
  description: 'Message',
  jsonSchemaExamples: [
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

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const MessageListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of messages documents that matched your query.',
  }),
  messages: Schema.Array(MessageSchema).annotate({ description: 'List of messages.' }),
}).annotate({ description: 'Message list', jsonSchemaExamples: [{ total: 5, messages: '' }] })

export type MessageList = Schema.Schema.Type<typeof MessageListSchema>

export const TopicSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Topic ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Topic creation time in ISO 8601 format.' }),
  $updatedAt: Schema.String.annotate({ description: 'Topic update date in ISO 8601 format.' }),
  name: Schema.String.annotate({ description: 'The name of the topic.' }),
  emailTotal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total count of email subscribers subscribed to the topic.',
  }),
  smsTotal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total count of SMS subscribers subscribed to the topic.',
  }),
  pushTotal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total count of push subscribers subscribed to the topic.',
  }),
  subscribe: Schema.Array(Schema.String).annotate({ description: 'Subscribe permissions.' }),
}).annotate({
  description: 'Topic',
  jsonSchemaExamples: [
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

export type Topic = Schema.Schema.Type<typeof TopicSchema>

export const TopicListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of topics documents that matched your query.',
  }),
  topics: Schema.Array(TopicSchema).annotate({ description: 'List of topics.' }),
}).annotate({ description: 'Topic list', jsonSchemaExamples: [{ total: 5, topics: '' }] })

export type TopicList = Schema.Schema.Type<typeof TopicListSchema>

export const SubscriberSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Subscriber ID.' }),
  $createdAt: Schema.String.annotate({
    description: 'Subscriber creation time in ISO 8601 format.',
  }),
  $updatedAt: Schema.String.annotate({ description: 'Subscriber update date in ISO 8601 format.' }),
  targetId: Schema.String.annotate({ description: 'Target ID.' }),
  target: Schema.Struct({}).annotate({ description: 'Target.' }),
  userId: Schema.String.annotate({ description: 'Topic ID.' }),
  userName: Schema.String.annotate({ description: 'User Name.' }),
  topicId: Schema.String.annotate({ description: 'Topic ID.' }),
  providerType: Schema.String.annotate({
    description: 'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
  }),
}).annotate({
  description: 'Subscriber',
  jsonSchemaExamples: [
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

export type Subscriber = Schema.Schema.Type<typeof SubscriberSchema>

export const SubscriberListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of subscribers documents that matched your query.',
  }),
  subscribers: Schema.Array(SubscriberSchema).annotate({ description: 'List of subscribers.' }),
}).annotate({ description: 'Subscriber list', jsonSchemaExamples: [{ total: 5, subscribers: '' }] })

export type SubscriberList = Schema.Schema.Type<typeof SubscriberListSchema>

export const TargetListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of targets documents that matched your query.',
  }),
  targets: Schema.Array(TargetSchema).annotate({ description: 'List of targets.' }),
}).annotate({ description: 'Target list', jsonSchemaExamples: [{ total: 5, targets: '' }] })

export type TargetList = Schema.Schema.Type<typeof TargetListSchema>

export const SpecificationSchema = Schema.Struct({
  memory: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Memory size in MB.' }),
  cpus: Schema.Number.annotate({ description: 'Number of CPUs.' }),
  enabled: Schema.Boolean.annotate({ description: 'Is size enabled.' }),
  slug: Schema.String.annotate({ description: 'Size slug.' }),
}).annotate({
  description: 'Specification',
  jsonSchemaExamples: [{ memory: 512, cpus: 1, enabled: true, slug: 's-1vcpu-512mb' }],
})

export type Specification = Schema.Schema.Type<typeof SpecificationSchema>

export const SpecificationListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of specifications documents that matched your query.',
  }),
  specifications: Schema.Array(SpecificationSchema).annotate({
    description: 'List of specifications.',
  }),
}).annotate({
  description: 'Specifications List',
  jsonSchemaExamples: [{ total: 5, specifications: '' }],
})

export type SpecificationList = Schema.Schema.Type<typeof SpecificationListSchema>

export const AttributeListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of attributes in the given collection.',
  }),
  attributes: Schema.Array(
    Schema.Union([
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
  ).annotate({ description: 'List of attributes.' }),
}).annotate({ description: 'Attributes List', jsonSchemaExamples: [{ total: 5, attributes: '' }] })

export type AttributeList = Schema.Schema.Type<typeof AttributeListSchema>

export const TokenSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Token ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Token creation date in ISO 8601 format.' }),
  userId: Schema.String.annotate({ description: 'User ID.' }),
  secret: Schema.String.annotate({
    description:
      'Token secret key. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
  }),
  expire: Schema.String.annotate({ description: 'Token expiration date in ISO 8601 format.' }),
  phrase: Schema.String.annotate({
    description:
      'Security phrase of a token. Empty if security phrase was not requested when creating a token. It includes randomly generated phrase which is also sent in the external resource such as email.',
  }),
}).annotate({
  description: 'Token',
  jsonSchemaExamples: [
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

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const JwtSchema = Schema.Struct({
  jwt: Schema.String.annotate({ description: 'JWT encoded string.' }),
}).annotate({
  description: 'JWT',
  jsonSchemaExamples: [
    {
      jwt: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    },
  ],
})

export type Jwt = Schema.Schema.Type<typeof JwtSchema>

export const LocaleSchema = Schema.Struct({
  ip: Schema.String.annotate({ description: 'User IP address.' }),
  countryCode: Schema.String.annotate({
    description:
      'Country code in [ISO 3166-1](http://en.wikipedia.org/wiki/ISO_3166-1) two-character format',
  }),
  country: Schema.String.annotate({
    description: 'Country name. This field support localization.',
  }),
  continentCode: Schema.String.annotate({
    description:
      'Continent code. A two character continent code "AF" for Africa, "AN" for Antarctica, "AS" for Asia, "EU" for Europe, "NA" for North America, "OC" for Oceania, and "SA" for South America.',
  }),
  continent: Schema.String.annotate({
    description: 'Continent name. This field support localization.',
  }),
  eu: Schema.Boolean.annotate({ description: 'True if country is part of the European Union.' }),
  currency: Schema.String.annotate({
    description:
      'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format',
  }),
}).annotate({
  description: 'Locale',
  jsonSchemaExamples: [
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

export type Locale = Schema.Schema.Type<typeof LocaleSchema>

export const HealthAntivirusSchema = Schema.Struct({
  version: Schema.String.annotate({ description: 'Antivirus version.' }),
  status: Schema.String.annotate({
    description: 'Antivirus status. Possible values can are: `disabled`, `offline`, `online`',
  }),
}).annotate({
  description: 'Health Antivirus',
  jsonSchemaExamples: [{ version: '1.0.0', status: 'online' }],
})

export type HealthAntivirus = Schema.Schema.Type<typeof HealthAntivirusSchema>

export const HealthQueueSchema = Schema.Struct({
  size: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Amount of actions in the queue.',
  }),
}).annotate({ description: 'Health Queue', jsonSchemaExamples: [{ size: 8 }] })

export type HealthQueue = Schema.Schema.Type<typeof HealthQueueSchema>

export const HealthStatusSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the service.' }),
  ping: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Duration in milliseconds how long the health check took.',
  }),
  status: Schema.String.annotate({
    description: 'Service status. Possible values can are: `pass`, `fail`',
  }),
}).annotate({
  description: 'Health Status',
  jsonSchemaExamples: [{ name: 'database', ping: 128, status: 'pass' }],
})

export type HealthStatus = Schema.Schema.Type<typeof HealthStatusSchema>

export const HealthCertificateSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Certificate name' }),
  subjectSN: Schema.String.annotate({ description: 'Subject SN' }),
  issuerOrganisation: Schema.String.annotate({ description: 'Issuer organisation' }),
  validFrom: Schema.String.annotate({ description: 'Valid from' }),
  validTo: Schema.String.annotate({ description: 'Valid to' }),
  signatureTypeSN: Schema.String.annotate({ description: 'Signature type SN' }),
}).annotate({
  description: 'Health Certificate',
  jsonSchemaExamples: [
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

export type HealthCertificate = Schema.Schema.Type<typeof HealthCertificateSchema>

export const HealthTimeSchema = Schema.Struct({
  remoteTime: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Current unix timestamp on trustful remote server.',
  }),
  localTime: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Current unix timestamp of local server where Appwrite runs.',
  }),
  diff: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Difference of unix remote and local timestamps in milliseconds.',
  }),
}).annotate({
  description: 'Health Time',
  jsonSchemaExamples: [{ remoteTime: 1639490751, localTime: 1639490844, diff: 93 }],
})

export type HealthTime = Schema.Schema.Type<typeof HealthTimeSchema>

export const MfaChallengeSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Token ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Token creation date in ISO 8601 format.' }),
  userId: Schema.String.annotate({ description: 'User ID.' }),
  expire: Schema.String.annotate({ description: 'Token expiration date in ISO 8601 format.' }),
}).annotate({
  description: 'MFA Challenge',
  jsonSchemaExamples: [
    {
      $id: 'bb8ea5c16897e',
      $createdAt: '2020-10-15T06:38:00.000+00:00',
      userId: '5e5ea5c168bb8',
      expire: '2020-10-15T06:38:00.000+00:00',
    },
  ],
})

export type MfaChallenge = Schema.Schema.Type<typeof MfaChallengeSchema>

export const MfaRecoveryCodesSchema = Schema.Struct({
  recoveryCodes: Schema.Array(Schema.String).annotate({ description: 'Recovery codes.' }),
}).annotate({
  description: 'MFA Recovery Codes',
  jsonSchemaExamples: [{ recoveryCodes: ['a3kf0-s0cl2', 's0co1-as98s'] }],
})

export type MfaRecoveryCodes = Schema.Schema.Type<typeof MfaRecoveryCodesSchema>

export const MfaTypeSchema = Schema.Struct({
  secret: Schema.String.annotate({ description: 'Secret token used for TOTP factor.' }),
  uri: Schema.String.annotate({ description: 'URI for authenticator apps.' }),
}).annotate({ description: 'MFAType', jsonSchemaExamples: [{ secret: true, uri: true }] })

export type MfaType = Schema.Schema.Type<typeof MfaTypeSchema>

export const MfaFactorsSchema = Schema.Struct({
  totp: Schema.Boolean.annotate({
    description: 'Can TOTP be used for MFA challenge for this account.',
  }),
  phone: Schema.Boolean.annotate({
    description: 'Can phone (SMS) be used for MFA challenge for this account.',
  }),
  email: Schema.Boolean.annotate({
    description: 'Can email be used for MFA challenge for this account.',
  }),
  recoveryCode: Schema.Boolean.annotate({
    description: 'Can recovery code be used for MFA challenge for this account.',
  }),
}).annotate({
  description: 'MFAFactors',
  jsonSchemaExamples: [{ totp: true, phone: true, email: true, recoveryCode: true }],
})

export type MfaFactors = Schema.Schema.Type<typeof MfaFactorsSchema>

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

export const getAccountHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const postAccountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      email: Schema.String.annotate({ description: 'User email.' }),
      password: Schema.String.annotate({
        description: 'New user password. Must be between 8 and 256 chars.',
      }),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchAccountEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({ description: 'User email.' }),
      password: Schema.String.annotate({ description: 'User password. Must be at least 8 chars.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getAccountIdentitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(IdentityListSchema),
})

export const deleteAccountIdentitiesIdentityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ identityId: Schema.String })),
})

export const postAccountJwtsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(JwtSchema),
})

export const getAccountLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogListSchema),
})

export const patchAccountMfaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ mfa: Schema.Boolean.annotate({ description: 'Enable or disable MFA.' }) }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literal('totp') })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ otp: Schema.String.annotate({ description: 'Valid verification token.' }) }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literal('totp') })),
  response: Schema.toStandardSchemaV1(MfaTypeSchema),
})

export const deleteAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literal('totp') })),
})

export const putAccountMfaChallengeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      challengeId: Schema.String.annotate({ description: 'ID of the challenge.' }),
      otp: Schema.String.annotate({ description: 'Valid verification token.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const postAccountMfaChallengeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      factor: Schema.Literals(['email', 'phone', 'totp', 'recoverycode']).annotate({
        description:
          'Factor used for verification. Must be one of following: `email`, `phone`, `totp`, `recoveryCode`.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MfaChallengeSchema),
})

export const getAccountMfaFactorsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MfaFactorsSchema),
})

export const getAccountMfaRecoveryCodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MfaRecoveryCodesSchema),
})

export const postAccountMfaRecoveryCodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MfaRecoveryCodesSchema),
})

export const patchAccountMfaRecoveryCodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MfaRecoveryCodesSchema),
})

export const patchAccountNameHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchAccountPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.String.annotate({
        description: 'New user password. Must be at least 8 chars.',
      }),
      oldPassword: Schema.optionalKey(
        Schema.String.annotate({ description: 'Current user password. Must be at least 8 chars.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchAccountPhoneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      phone: Schema.String.annotate({
        description:
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      }),
      password: Schema.String.annotate({ description: 'User password. Must be at least 8 chars.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getAccountPrefsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferencesSchema),
})

export const patchAccountPrefsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefs: Schema.Struct({}).annotate({ description: 'Prefs key-value JSON object.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putAccountRecoveryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({ description: 'User ID.' }),
      secret: Schema.String.annotate({ description: 'Valid reset token.' }),
      password: Schema.String.annotate({
        description: 'New user password. Must be between 8 and 256 chars.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const postAccountRecoveryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({ description: 'User email.' }),
      url: Schema.String.annotate({
        description:
          'URL to redirect the user back to your app from the recovery email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const getAccountSessionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SessionListSchema),
})

export const deleteAccountSessionsHandler = defineHandler({})

export const postAccountSessionsAnonymousHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const postAccountSessionsEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({ description: 'User email.' }),
      password: Schema.String.annotate({ description: 'User password. Must be at least 8 chars.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const putAccountSessionsMagicUrlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      secret: Schema.String.annotate({ description: 'Valid verification token.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const putAccountSessionsPhoneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      secret: Schema.String.annotate({ description: 'Valid verification token.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const postAccountSessionsTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      secret: Schema.String.annotate({
        description:
          'Secret of a token generated by login methods. For example, the `createMagicURLToken` or `createPhoneToken` methods.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const getAccountSessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const deleteAccountSessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })),
})

export const patchAccountSessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const patchAccountStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postAccountTokensEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
      }),
      email: Schema.String.annotate({ description: 'User email.' }),
      phrase: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const postAccountTokensMagicUrlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
      }),
      email: Schema.String.annotate({ description: 'User email.' }),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL to redirect the user back to your app from the magic URL login. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        }),
      ),
      phrase: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const getAccountTokensOauth2ProviderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.Literals([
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
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('')),
      ),
      failure: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('')),
      ),
      scopes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
})

export const postAccountTokensPhoneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the phone number has never been used, a new account is created using the provided userId. Otherwise, if the phone number is already attached to an account, the user ID is ignored.",
      }),
      phone: Schema.String.annotate({
        description:
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const putAccountVerificationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({ description: 'User ID.' }),
      secret: Schema.String.annotate({ description: 'Valid verification token.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const postAccountVerificationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.annotate({
        description:
          'URL to redirect the user back to your app from the verification email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const putAccountVerificationPhoneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({ description: 'User ID.' }),
      secret: Schema.String.annotate({ description: 'Valid verification token.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const postAccountVerificationPhoneHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const getAvatarsBrowsersCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.Literals([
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
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      quality: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
    }),
  ),
})

export const getAvatarsCreditCardsCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.Literals([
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
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      quality: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
    }),
  ),
})

export const getAvatarsFaviconHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))) }),
  ),
})

export const getAvatarsFlagsCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.Literals([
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
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      quality: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
    }),
  ),
})

export const getAvatarsImageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(400))),
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(400))),
    }),
  ),
})

export const getAvatarsInitialsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
      background: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
})

export const getAvatarsQrHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String,
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(400))),
      margin: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      download: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getDatabasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatabaseListSchema),
})

export const postDatabasesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      databaseId: Schema.String.annotate({
        description:
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Database name. Max length: 128 chars.' }),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatabaseSchema),
})

export const getDatabasesDatabaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String })),
  response: Schema.toStandardSchemaV1(DatabaseSchema),
})

export const putDatabasesDatabaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Database name. Max length: 128 chars.' }),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatabaseSchema),
})

export const deleteDatabasesDatabaseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String })),
})

export const getDatabasesDatabaseIdCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionListSchema),
})

export const postDatabasesDatabaseIdCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collectionId: Schema.String.annotate({
        description:
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Collection name. Max length: 128 chars.' }),
      permissions: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        }),
      ),
      documentSecurity: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const getDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const putDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Collection name. Max length: 128 chars.' }),
      permissions: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        }),
      ),
      documentSecurity: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
})

export const getDatabasesDatabaseIdCollectionsCollectionIdAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttributeListSchema),
})

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.String.annotate({ description: 'Attribute Key.' }),
        required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
        default: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        ),
        array: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeBooleanSchema),
  },
)

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
        default: Schema.Boolean.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeBooleanSchema),
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.String.annotate({ description: 'Attribute Key.' }),
        required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
        default: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
          }),
        ),
        array: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeDatetimeSchema),
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
        default: Schema.String.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeDatetimeSchema),
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Attribute Key.' }),
      required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
      default: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      ),
      array: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is attribute an array?' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttributeEmailSchema),
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
        default: Schema.String.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeEmailSchema),
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Attribute Key.' }),
      elements: Schema.Array(Schema.String).annotate({
        description:
          'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
      }),
      required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
      default: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      ),
      array: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is attribute an array?' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttributeEnumSchema),
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        elements: Schema.Array(Schema.String).annotate({
          description:
            'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
        }),
        required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
        default: Schema.String.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeEnumSchema),
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Attribute Key.' }),
      required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
      min: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Minimum value to enforce on new documents' }),
      ),
      max: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Maximum value to enforce on new documents' }),
      ),
      default: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      ),
      array: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is attribute an array?' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttributeFloatSchema),
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
        min: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Minimum value to enforce on new documents' }),
        ),
        max: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Maximum value to enforce on new documents' }),
        ),
        default: Schema.Number.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeFloatSchema),
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.String.annotate({ description: 'Attribute Key.' }),
        required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
        min: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Minimum value to enforce on new documents',
          }),
        ),
        max: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum value to enforce on new documents',
          }),
        ),
        default: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        ),
        array: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeIntegerSchema),
  },
)

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
        min: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Minimum value to enforce on new documents',
          }),
        ),
        max: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum value to enforce on new documents',
          }),
        ),
        default: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeIntegerSchema),
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesIpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Attribute Key.' }),
      required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
      default: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      ),
      array: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is attribute an array?' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttributeIpSchema),
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
      default: Schema.String.annotate({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      }),
      newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttributeIpSchema),
})

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        relatedCollectionId: Schema.String.annotate({
          description:
            'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
        }),
        type: Schema.Literals(['oneToOne', 'manyToOne', 'manyToMany', 'oneToMany']).annotate({
          description: 'Relation type',
        }),
        twoWay: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is Two Way?' })),
        key: Schema.optionalKey(Schema.String.annotate({ description: 'Attribute Key.' })),
        twoWayKey: Schema.optionalKey(
          Schema.String.annotate({ description: 'Two Way Attribute Key.' }),
        ),
        onDelete: Schema.optionalKey(
          Schema.Literals(['cascade', 'restrict', 'setNull']).annotate({
            description: 'Constraints option',
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeRelationshipSchema),
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesStringHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Attribute Key.' }),
      size: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Attribute size for text attributes, in number of characters.',
      }),
      required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
      default: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      ),
      array: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is attribute an array?' })),
      encrypt: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttributeStringSchema),
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
        default: Schema.String.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum size of the string attribute.',
          }),
        ),
        newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeStringSchema),
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Attribute Key.' }),
      required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
      default: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
      ),
      array: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is attribute an array?' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttributeUrlSchema),
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
        default: Schema.String.annotate({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeUrlSchema),
  },
)

export const getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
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
  ),
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
  ),
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        onDelete: Schema.optionalKey(
          Schema.Literals(['cascade', 'restrict', 'setNull']).annotate({
            description: 'Constraints option',
          }),
        ),
        newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
      }),
    ),
    response: Schema.toStandardSchemaV1(AttributeRelationshipSchema),
  })

export const getDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentListSchema),
})

export const putDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      documents: Schema.Array(Schema.Struct({})).annotate({
        description: 'Array of document data as JSON objects. May contain partial documents.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentListSchema),
})

export const postDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'Document data as JSON object.' }),
      ),
      permissions: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        }),
      ),
      documents: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description: 'Array of documents data as JSON objects.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentListSchema),
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'Document data as JSON object. Include only attribute and value pairs to be updated.',
        }),
      ),
      queries: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentListSchema),
})

export const getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        databaseId: Schema.String,
        collectionId: Schema.String,
        documentId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        queries: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      }),
    ),
    response: Schema.toStandardSchemaV1(DocumentSchema),
  })

export const putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        databaseId: Schema.String,
        collectionId: Schema.String,
        documentId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        data: Schema.Struct({}).annotate({
          description:
            'Document data as JSON object. Include all required attributes of the document to be created or updated.',
        }),
        permissions: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(DocumentSchema),
  })

export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        databaseId: Schema.String,
        collectionId: Schema.String,
        documentId: Schema.String,
      }),
    ),
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        databaseId: Schema.String,
        collectionId: Schema.String,
        documentId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        data: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Document data as JSON object. Include only attribute and value pairs to be updated.',
          }),
        ),
        permissions: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(DocumentSchema),
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        databaseId: Schema.String,
        collectionId: Schema.String,
        documentId: Schema.String,
        attribute: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        value: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Value to decrement the attribute by. The value must be a number.',
          }),
        ),
        min: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(DocumentSchema),
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        databaseId: Schema.String,
        collectionId: Schema.String,
        documentId: Schema.String,
        attribute: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        value: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Value to increment the attribute by. The value must be a number.',
          }),
        ),
        max: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
          }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(DocumentSchema),
  })

export const getDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(IndexListSchema),
})

export const postDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Index Key.' }),
      type: Schema.Literals(['key', 'fulltext', 'unique']).annotate({ description: 'Index type.' }),
      attributes: Schema.Array(Schema.String).annotate({
        description:
          'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
      }),
      orders: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Array of index orders. Maximum of 100 orders are allowed.',
        }),
      ),
      lengths: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Length of index. Maximum of 100',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IndexSchema),
})

export const getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(IndexSchema),
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String, key: Schema.String }),
  ),
})

export const getFunctionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(FunctionListSchema),
})

export const postFunctionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      functionId: Schema.String.annotate({
        description:
          "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Function name. Max length: 128 chars.' }),
      runtime: Schema.Literals([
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
      ]).annotate({ description: 'Execution runtime.' }),
      execute: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        }),
      ),
      events: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Events list. Maximum of 100 events are allowed.',
        }),
      ),
      schedule: Schema.optionalKey(
        Schema.String.annotate({ description: 'Schedule CRON syntax.' }),
      ),
      timeout: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Function maximum execution time in seconds.',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
        }),
      ),
      logging: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When disabled, executions will exclude logs and errors, and will be slightly faster.',
        }),
      ),
      entrypoint: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
        }),
      ),
      commands: Schema.optionalKey(Schema.String.annotate({ description: 'Build Commands.' })),
      scopes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
        }),
      ),
      installationId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
        }),
      ),
      providerRepositoryId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Repository ID of the repo linked to the function.',
        }),
      ),
      providerBranch: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Production branch for the repo linked to the function.',
        }),
      ),
      providerSilentMode: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
        }),
      ),
      providerRootDirectory: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to function code in the linked repo.' }),
      ),
      specification: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Runtime specification for the function and builds.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FunctionSchema),
})

export const getFunctionsRuntimesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RuntimeListSchema),
})

export const getFunctionsSpecificationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SpecificationListSchema),
})

export const getFunctionsFunctionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  response: Schema.toStandardSchemaV1(FunctionSchema),
})

export const putFunctionsFunctionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Function name. Max length: 128 chars.' }),
      runtime: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Execution runtime.' }),
      ),
      execute: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        }),
      ),
      events: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Events list. Maximum of 100 events are allowed.',
        }),
      ),
      schedule: Schema.optionalKey(
        Schema.String.annotate({ description: 'Schedule CRON syntax.' }),
      ),
      timeout: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum execution time in seconds.',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
        }),
      ),
      logging: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When disabled, executions will exclude logs and errors, and will be slightly faster.',
        }),
      ),
      entrypoint: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
        }),
      ),
      commands: Schema.optionalKey(Schema.String.annotate({ description: 'Build Commands.' })),
      scopes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
        }),
      ),
      installationId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Appwrite Installation ID for VCS (Version Controle System) deployment.',
        }),
      ),
      providerRepositoryId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Repository ID of the repo linked to the function' }),
      ),
      providerBranch: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Production branch for the repo linked to the function',
        }),
      ),
      providerSilentMode: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
        }),
      ),
      providerRootDirectory: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to function code in the linked repo.' }),
      ),
      specification: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Runtime specification for the function and builds.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FunctionSchema),
})

export const deleteFunctionsFunctionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
})

export const patchFunctionsFunctionIdDeploymentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ deploymentId: Schema.String.annotate({ description: 'Deployment ID.' }) }),
  ),
  response: Schema.toStandardSchemaV1(FunctionSchema),
})

export const getFunctionsFunctionIdDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentListSchema),
})

export const postFunctionsFunctionIdDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      entrypoint: Schema.optionalKey(Schema.String.annotate({ description: 'Entrypoint File.' })),
      commands: Schema.optionalKey(Schema.String.annotate({ description: 'Build Commands.' })),
      code: Schema.String.annotate({
        description:
          'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
      }),
      activate: Schema.String.check(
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
        .annotate({
          description: 'Automatically activate the deployment when it is finished building.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const postFunctionsFunctionIdDeploymentsDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      deploymentId: Schema.String.annotate({ description: 'Deployment ID.' }),
      buildId: Schema.optionalKey(Schema.String.annotate({ description: 'Build unique ID.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const postFunctionsFunctionIdDeploymentsTemplateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      repository: Schema.String.annotate({ description: 'Repository name of the template.' }),
      owner: Schema.String.annotate({ description: 'The name of the owner of the template.' }),
      rootDirectory: Schema.String.annotate({
        description: 'Path to function code in the template repo.',
      }),
      version: Schema.String.annotate({
        description: 'Version (tag) for the repo linked to the function template.',
      }),
      activate: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Automatically activate the deployment when it is finished building.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const postFunctionsFunctionIdDeploymentsVcsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['branch', 'commit']).annotate({
        description: 'Type of reference passed. Allowed values are: branch, commit',
      }),
      reference: Schema.String.annotate({
        description:
          'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
      }),
      activate: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Automatically activate the deployment when it is finished building.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const getFunctionsFunctionIdDeploymentsDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const deleteFunctionsFunctionIdDeploymentsDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
  ),
})

export const getFunctionsFunctionIdDeploymentsDeploymentIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['source', 'output']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('source')),
      ),
    }),
  ),
})

export const patchFunctionsFunctionIdDeploymentsDeploymentIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const getFunctionsFunctionIdExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExecutionListSchema),
})

export const postFunctionsFunctionIdExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.optionalKey(
        Schema.String.annotate({
          description: 'HTTP body of execution. Default value is empty string.',
        }),
      ),
      async: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Execute code in the background. Default value is false.',
        }),
      ),
      path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'HTTP path of execution. Path can include query params. Default value is /',
        }),
      ),
      method: Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']).annotate({
          description: 'HTTP method of execution. Default value is GET.',
        }),
      ),
      headers: Schema.optionalKey(
        Schema.String.annotate({ description: 'HTTP headers of execution. Defaults to empty.' }),
      ),
      scheduledAt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.',
        }),
      ),
    }),
  ),
})

export const getFunctionsFunctionIdExecutionsExecutionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionId: Schema.String, executionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ExecutionSchema),
})

export const deleteFunctionsFunctionIdExecutionsExecutionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionId: Schema.String, executionId: Schema.String }),
  ),
})

export const getFunctionsFunctionIdVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  response: Schema.toStandardSchemaV1(VariableListSchema),
})

export const postFunctionsFunctionIdVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Variable key. Max length: 255 chars.' }),
      value: Schema.String.annotate({ description: 'Variable value. Max length: 8192 chars.' }),
      secret: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const getFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionId: Schema.String, variableId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const putFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionId: Schema.String, variableId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Variable key. Max length: 255 chars.' }),
      value: Schema.optionalKey(
        Schema.String.annotate({ description: 'Variable value. Max length: 8192 chars.' }),
      ),
      secret: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const deleteFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ functionId: Schema.String, variableId: Schema.String }),
  ),
})

export const postGraphqlHandler = defineHandler({ response: Schema.toStandardSchemaV1(AnySchema) })

export const postGraphqlMutationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AnySchema),
})

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthStatusSchema),
})

export const getHealthAntiVirusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthAntivirusSchema),
})

export const getHealthCacheHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthStatusSchema),
})

export const getHealthCertificateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(HealthCertificateSchema),
})

export const getHealthDbHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthStatusSchema),
})

export const getHealthPubsubHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthStatusSchema),
})

export const getHealthQueueBuildsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueCertificatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueDatabasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('database_db_main'))),
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueDeletesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueFailedNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.Literals([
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
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueFunctionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueMailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueMessagingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueMigrationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueStatsResourcesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueStatsUsageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthQueueWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      threshold: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HealthQueueSchema),
})

export const getHealthStorageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthStatusSchema),
})

export const getHealthStorageLocalHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthStatusSchema),
})

export const getHealthTimeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthTimeSchema),
})

export const getLocaleHandler = defineHandler({ response: Schema.toStandardSchemaV1(LocaleSchema) })

export const getLocaleCodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LocaleCodeListSchema),
})

export const getLocaleContinentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ContinentListSchema),
})

export const getLocaleCountriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CountryListSchema),
})

export const getLocaleCountriesEuHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CountryListSchema),
})

export const getLocaleCountriesPhonesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PhoneListSchema),
})

export const getLocaleCurrenciesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CurrencyListSchema),
})

export const getLocaleLanguagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LanguageListSchema),
})

export const getMessagingMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageListSchema),
})

export const postMessagingMessagesEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      messageId: Schema.String.annotate({
        description:
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      subject: Schema.String.annotate({ description: 'Email Subject.' }),
      content: Schema.String.annotate({ description: 'Email Content.' }),
      topics: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
      ),
      users: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
      ),
      targets: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
      ),
      cc: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Array of target IDs to be added as CC.',
        }),
      ),
      bcc: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Array of target IDs to be added as BCC.',
        }),
      ),
      attachments: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
        }),
      ),
      draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
      html: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is content of type HTML' })),
      scheduledAt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const patchMessagingMessagesEmailMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      topics: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
      ),
      users: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
      ),
      targets: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
      ),
      subject: Schema.optionalKey(Schema.String.annotate({ description: 'Email Subject.' })),
      content: Schema.optionalKey(Schema.String.annotate({ description: 'Email Content.' })),
      draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
      html: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is content of type HTML' })),
      cc: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Array of target IDs to be added as CC.',
        }),
      ),
      bcc: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Array of target IDs to be added as BCC.',
        }),
      ),
      scheduledAt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        }),
      ),
      attachments: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const postMessagingMessagesPushHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      messageId: Schema.String.annotate({
        description:
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'Title for push notification.' }),
      ),
      body: Schema.optionalKey(
        Schema.String.annotate({ description: 'Body for push notification.' }),
      ),
      topics: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
      ),
      users: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
      ),
      targets: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Additional key-value pair data for push notification.',
        }),
      ),
      action: Schema.optionalKey(
        Schema.String.annotate({ description: 'Action for push notification.' }),
      ),
      image: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
        }),
      ),
      icon: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Icon for push notification. Available only for Android and Web Platform.',
        }),
      ),
      sound: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Sound for push notification. Available only for Android and iOS Platform.',
        }),
      ),
      color: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Color for push notification. Available only for Android Platform.',
        }),
      ),
      tag: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Tag for push notification. Available only for Android Platform.',
        }),
      ),
      badge: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Badge for push notification. Available only for iOS Platform.',
        }),
      ),
      draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
      scheduledAt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        }),
      ),
      contentAvailable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
        }),
      ),
      critical: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
        }),
      ),
      priority: Schema.optionalKey(
        Schema.Literals(['normal', 'high']).annotate({
          description:
            'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const patchMessagingMessagesPushMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      topics: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
      ),
      users: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
      ),
      targets: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'Title for push notification.' }),
      ),
      body: Schema.optionalKey(
        Schema.String.annotate({ description: 'Body for push notification.' }),
      ),
      data: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'Additional Data for push notification.' }),
      ),
      action: Schema.optionalKey(
        Schema.String.annotate({ description: 'Action for push notification.' }),
      ),
      image: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
        }),
      ),
      icon: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Icon for push notification. Available only for Android and Web platforms.',
        }),
      ),
      sound: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Sound for push notification. Available only for Android and iOS platforms.',
        }),
      ),
      color: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Color for push notification. Available only for Android platforms.',
        }),
      ),
      tag: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Tag for push notification. Available only for Android platforms.',
        }),
      ),
      badge: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Badge for push notification. Available only for iOS platforms.',
        }),
      ),
      draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
      scheduledAt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        }),
      ),
      contentAvailable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
        }),
      ),
      critical: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
        }),
      ),
      priority: Schema.optionalKey(
        Schema.Literals(['normal', 'high']).annotate({
          description:
            'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const postMessagingMessagesSmsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      messageId: Schema.String.annotate({
        description:
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      content: Schema.String.annotate({ description: 'SMS Content.' }),
      topics: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
      ),
      users: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
      ),
      targets: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
      ),
      draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
      scheduledAt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const patchMessagingMessagesSmsMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      topics: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
      ),
      users: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
      ),
      targets: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
      ),
      content: Schema.optionalKey(Schema.String.annotate({ description: 'Email Content.' })),
      draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
      scheduledAt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const getMessagingMessagesMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const deleteMessagingMessagesMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })),
})

export const getMessagingMessagesMessageIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogListSchema),
})

export const getMessagingMessagesMessageIdTargetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetListSchema),
})

export const getMessagingProvidersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderListSchema),
})

export const postMessagingProvidersApnsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.annotate({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Provider name.' }),
      authKey: Schema.optionalKey(
        Schema.String.annotate({ description: 'APNS authentication key.' }),
      ),
      authKeyId: Schema.optionalKey(
        Schema.String.annotate({ description: 'APNS authentication key ID.' }),
      ),
      teamId: Schema.optionalKey(Schema.String.annotate({ description: 'APNS team ID.' })),
      bundleId: Schema.optionalKey(Schema.String.annotate({ description: 'APNS bundle ID.' })),
      sandbox: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Use APNS sandbox environment.' }),
      ),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const patchMessagingProvidersApnsProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
      authKey: Schema.optionalKey(
        Schema.String.annotate({ description: 'APNS authentication key.' }),
      ),
      authKeyId: Schema.optionalKey(
        Schema.String.annotate({ description: 'APNS authentication key ID.' }),
      ),
      teamId: Schema.optionalKey(Schema.String.annotate({ description: 'APNS team ID.' })),
      bundleId: Schema.optionalKey(Schema.String.annotate({ description: 'APNS bundle ID.' })),
      sandbox: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Use APNS sandbox environment.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const postMessagingProvidersFcmHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.annotate({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Provider name.' }),
      serviceAccountJSON: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'FCM service account JSON.' }),
      ),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const patchMessagingProvidersFcmProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
      serviceAccountJSON: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'FCM service account JSON.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const postMessagingProvidersMailgunHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.annotate({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Provider name.' }),
      apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Mailgun API Key.' })),
      domain: Schema.optionalKey(Schema.String.annotate({ description: 'Mailgun Domain.' })),
      isEuRegion: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as EU region.' })),
      fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
      fromEmail: Schema.optionalKey(
        Schema.String.annotate({ description: 'Sender email address.' }),
      ),
      replyToName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
        }),
      ),
      replyToEmail: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
        }),
      ),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const patchMessagingProvidersMailgunProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
      apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Mailgun API Key.' })),
      domain: Schema.optionalKey(Schema.String.annotate({ description: 'Mailgun Domain.' })),
      isEuRegion: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as EU region.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
      fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
      fromEmail: Schema.optionalKey(
        Schema.String.annotate({ description: 'Sender email address.' }),
      ),
      replyToName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name set in the reply to field for the mail. Default value is sender name.',
        }),
      ),
      replyToEmail: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Email set in the reply to field for the mail. Default value is sender email.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const postMessagingProvidersMsg91Handler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.annotate({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Provider name.' }),
      templateId: Schema.optionalKey(Schema.String.annotate({ description: 'Msg91 template ID' })),
      senderId: Schema.optionalKey(Schema.String.annotate({ description: 'Msg91 sender ID.' })),
      authKey: Schema.optionalKey(Schema.String.annotate({ description: 'Msg91 auth key.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const patchMessagingProvidersMsg91ProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
      templateId: Schema.optionalKey(Schema.String.annotate({ description: 'Msg91 template ID.' })),
      senderId: Schema.optionalKey(Schema.String.annotate({ description: 'Msg91 sender ID.' })),
      authKey: Schema.optionalKey(Schema.String.annotate({ description: 'Msg91 auth key.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const postMessagingProvidersSendgridHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.annotate({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Provider name.' }),
      apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Sendgrid API key.' })),
      fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
      fromEmail: Schema.optionalKey(
        Schema.String.annotate({ description: 'Sender email address.' }),
      ),
      replyToName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name set in the reply to field for the mail. Default value is sender name.',
        }),
      ),
      replyToEmail: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Email set in the reply to field for the mail. Default value is sender email.',
        }),
      ),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const patchMessagingProvidersSendgridProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
      apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Sendgrid API key.' })),
      fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
      fromEmail: Schema.optionalKey(
        Schema.String.annotate({ description: 'Sender email address.' }),
      ),
      replyToName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name set in the Reply To field for the mail. Default value is Sender Name.',
        }),
      ),
      replyToEmail: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Email set in the Reply To field for the mail. Default value is Sender Email.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const postMessagingProvidersSmtpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.annotate({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Provider name.' }),
      host: Schema.String.annotate({
        description:
          'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
      }),
      port: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The default SMTP server port.',
        }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({ description: 'Authentication username.' }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({ description: 'Authentication password.' }),
      ),
      encryption: Schema.optionalKey(
        Schema.Literals(['none', 'ssl', 'tls']).annotate({
          description: "Encryption type. Can be omitted, 'ssl', or 'tls'",
        }),
      ),
      autoTLS: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable SMTP AutoTLS feature.' }),
      ),
      mailer: Schema.optionalKey(
        Schema.String.annotate({ description: 'The value to use for the X-Mailer header.' }),
      ),
      fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
      fromEmail: Schema.optionalKey(
        Schema.String.annotate({ description: 'Sender email address.' }),
      ),
      replyToName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name set in the reply to field for the mail. Default value is sender name.',
        }),
      ),
      replyToEmail: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Email set in the reply to field for the mail. Default value is sender email.',
        }),
      ),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const patchMessagingProvidersSmtpProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
      host: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
        }),
      ),
      port: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'SMTP port.' }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({ description: 'Authentication username.' }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({ description: 'Authentication password.' }),
      ),
      encryption: Schema.optionalKey(
        Schema.Literals(['none', 'ssl', 'tls']).annotate({
          description: "Encryption type. Can be 'ssl' or 'tls'",
        }),
      ),
      autoTLS: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable SMTP AutoTLS feature.' }),
      ),
      mailer: Schema.optionalKey(
        Schema.String.annotate({ description: 'The value to use for the X-Mailer header.' }),
      ),
      fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
      fromEmail: Schema.optionalKey(
        Schema.String.annotate({ description: 'Sender email address.' }),
      ),
      replyToName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name set in the Reply To field for the mail. Default value is Sender Name.',
        }),
      ),
      replyToEmail: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Email set in the Reply To field for the mail. Default value is Sender Email.',
        }),
      ),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const postMessagingProvidersTelesignHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.annotate({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Provider name.' }),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        }),
      ),
      customerId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Telesign customer ID.' }),
      ),
      apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Telesign API key.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const patchMessagingProvidersTelesignProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
      customerId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Telesign customer ID.' }),
      ),
      apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Telesign API key.' })),
      from: Schema.optionalKey(Schema.String.annotate({ description: 'Sender number.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const postMessagingProvidersTextmagicHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.annotate({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Provider name.' }),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        }),
      ),
      username: Schema.optionalKey(Schema.String.annotate({ description: 'Textmagic username.' })),
      apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Textmagic apiKey.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const patchMessagingProvidersTextmagicProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
      username: Schema.optionalKey(Schema.String.annotate({ description: 'Textmagic username.' })),
      apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Textmagic apiKey.' })),
      from: Schema.optionalKey(Schema.String.annotate({ description: 'Sender number.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const postMessagingProvidersTwilioHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.annotate({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Provider name.' }),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        }),
      ),
      accountSid: Schema.optionalKey(
        Schema.String.annotate({ description: 'Twilio account secret ID.' }),
      ),
      authToken: Schema.optionalKey(
        Schema.String.annotate({ description: 'Twilio authentication token.' }),
      ),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const patchMessagingProvidersTwilioProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
      accountSid: Schema.optionalKey(
        Schema.String.annotate({ description: 'Twilio account secret ID.' }),
      ),
      authToken: Schema.optionalKey(
        Schema.String.annotate({ description: 'Twilio authentication token.' }),
      ),
      from: Schema.optionalKey(Schema.String.annotate({ description: 'Sender number.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const postMessagingProvidersVonageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerId: Schema.String.annotate({
        description:
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Provider name.' }),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        }),
      ),
      apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Vonage API key.' })),
      apiSecret: Schema.optionalKey(Schema.String.annotate({ description: 'Vonage API secret.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const patchMessagingProvidersVonageProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
      apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Vonage API key.' })),
      apiSecret: Schema.optionalKey(Schema.String.annotate({ description: 'Vonage API secret.' })),
      from: Schema.optionalKey(Schema.String.annotate({ description: 'Sender number.' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const getMessagingProvidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const deleteMessagingProvidersProviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
})

export const getMessagingProvidersProviderIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogListSchema),
})

export const getMessagingSubscribersSubscriberIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscriberId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogListSchema),
})

export const getMessagingTopicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TopicListSchema),
})

export const postMessagingTopicsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      topicId: Schema.String.annotate({
        description: 'Topic ID. Choose a custom Topic ID or a new Topic ID.',
      }),
      name: Schema.String.annotate({ description: 'Topic Name.' }),
      subscribe: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TopicSchema),
})

export const getMessagingTopicsTopicIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String })),
  response: Schema.toStandardSchemaV1(TopicSchema),
})

export const deleteMessagingTopicsTopicIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String })),
})

export const patchMessagingTopicsTopicIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Topic Name.' })),
      subscribe: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TopicSchema),
})

export const getMessagingTopicsTopicIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogListSchema),
})

export const getMessagingTopicsTopicIdSubscribersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriberListSchema),
})

export const postMessagingTopicsTopicIdSubscribersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscriberId: Schema.String.annotate({
        description: 'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
      }),
      targetId: Schema.String.annotate({
        description: 'Target ID. The target ID to link to the specified Topic ID.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriberSchema),
})

export const getMessagingTopicsTopicIdSubscribersSubscriberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ topicId: Schema.String, subscriberId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SubscriberSchema),
})

export const deleteMessagingTopicsTopicIdSubscribersSubscriberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ topicId: Schema.String, subscriberId: Schema.String }),
  ),
})

export const getSitesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.optionalKey(Schema.String),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SiteListSchema),
})

export const postSitesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      siteId: Schema.String.annotate({
        description:
          "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Site name. Max length: 128 chars.' }),
      framework: Schema.Literals([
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
      ]).annotate({ description: 'Sites framework.' }),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
        }),
      ),
      logging: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum request time in seconds.',
        }),
      ),
      installCommand: Schema.optionalKey(
        Schema.String.annotate({ description: 'Install Command.' }),
      ),
      buildCommand: Schema.optionalKey(Schema.String.annotate({ description: 'Build Command.' })),
      outputDirectory: Schema.optionalKey(
        Schema.String.annotate({ description: 'Output Directory for site.' }),
      ),
      buildRuntime: Schema.Literals([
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
      ]).annotate({ description: 'Runtime to use during build step.' }),
      adapter: Schema.optionalKey(
        Schema.Literals(['static', 'ssr']).annotate({
          description:
            'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
        }),
      ),
      installationId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
        }),
      ),
      fallbackFile: Schema.optionalKey(
        Schema.String.annotate({ description: 'Fallback file for single page application sites.' }),
      ),
      providerRepositoryId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Repository ID of the repo linked to the site.' }),
      ),
      providerBranch: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Production branch for the repo linked to the site.',
        }),
      ),
      providerSilentMode: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
        }),
      ),
      providerRootDirectory: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to site code in the linked repo.' }),
      ),
      specification: Schema.optionalKey(
        Schema.String.annotate({ description: 'Framework specification for the site and builds.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getSitesFrameworksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FrameworkListSchema),
})

export const getSitesSpecificationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SpecificationListSchema),
})

export const getSitesSiteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const putSitesSiteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Site name. Max length: 128 chars.' }),
      framework: Schema.Literals([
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
      ]).annotate({ description: 'Sites framework.' }),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
        }),
      ),
      logging: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum request time in seconds.',
        }),
      ),
      installCommand: Schema.optionalKey(
        Schema.String.annotate({ description: 'Install Command.' }),
      ),
      buildCommand: Schema.optionalKey(Schema.String.annotate({ description: 'Build Command.' })),
      outputDirectory: Schema.optionalKey(
        Schema.String.annotate({ description: 'Output Directory for site.' }),
      ),
      buildRuntime: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Runtime to use during build step.' }),
      ),
      adapter: Schema.optionalKey(
        Schema.Literals(['static', 'ssr']).annotate({
          description:
            'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
        }),
      ),
      fallbackFile: Schema.optionalKey(
        Schema.String.annotate({ description: 'Fallback file for single page application sites.' }),
      ),
      installationId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
        }),
      ),
      providerRepositoryId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Repository ID of the repo linked to the site.' }),
      ),
      providerBranch: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Production branch for the repo linked to the site.',
        }),
      ),
      providerSilentMode: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
        }),
      ),
      providerRootDirectory: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to site code in the linked repo.' }),
      ),
      specification: Schema.optionalKey(
        Schema.String.annotate({ description: 'Framework specification for the site and builds.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const deleteSitesSiteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
})

export const patchSitesSiteIdDeploymentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ deploymentId: Schema.String.annotate({ description: 'Deployment ID.' }) }),
  ),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getSitesSiteIdDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentListSchema),
})

export const postSitesSiteIdDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      installCommand: Schema.optionalKey(
        Schema.String.annotate({ description: 'Install Commands.' }),
      ),
      buildCommand: Schema.optionalKey(Schema.String.annotate({ description: 'Build Commands.' })),
      outputDirectory: Schema.optionalKey(
        Schema.String.annotate({ description: 'Output Directory.' }),
      ),
      code: Schema.String.annotate({
        description:
          'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
      }),
      activate: Schema.String.check(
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
        .annotate({
          description: 'Automatically activate the deployment when it is finished building.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const postSitesSiteIdDeploymentsDuplicateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ deploymentId: Schema.String.annotate({ description: 'Deployment ID.' }) }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const postSitesSiteIdDeploymentsTemplateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      repository: Schema.String.annotate({ description: 'Repository name of the template.' }),
      owner: Schema.String.annotate({ description: 'The name of the owner of the template.' }),
      rootDirectory: Schema.String.annotate({
        description: 'Path to site code in the template repo.',
      }),
      version: Schema.String.annotate({
        description: 'Version (tag) for the repo linked to the site template.',
      }),
      activate: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Automatically activate the deployment when it is finished building.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const postSitesSiteIdDeploymentsVcsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['branch', 'commit', 'tag']).annotate({
        description: 'Type of reference passed. Allowed values are: branch, commit',
      }),
      reference: Schema.String.annotate({
        description:
          'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
      }),
      activate: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Automatically activate the deployment when it is finished building.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const getSitesSiteIdDeploymentsDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteId: Schema.String, deploymentId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const deleteSitesSiteIdDeploymentsDeploymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteId: Schema.String, deploymentId: Schema.String }),
  ),
})

export const getSitesSiteIdDeploymentsDeploymentIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteId: Schema.String, deploymentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['source', 'output']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('source')),
      ),
    }),
  ),
})

export const patchSitesSiteIdDeploymentsDeploymentIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteId: Schema.String, deploymentId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentSchema),
})

export const getSitesSiteIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ queries: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ExecutionListSchema),
})

export const getSitesSiteIdLogsLogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String, logId: Schema.String })),
  response: Schema.toStandardSchemaV1(ExecutionSchema),
})

export const deleteSitesSiteIdLogsLogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String, logId: Schema.String })),
})

export const getSitesSiteIdVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
  response: Schema.toStandardSchemaV1(VariableListSchema),
})

export const postSitesSiteIdVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Variable key. Max length: 255 chars.' }),
      value: Schema.String.annotate({ description: 'Variable value. Max length: 8192 chars.' }),
      secret: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const getSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteId: Schema.String, variableId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const putSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteId: Schema.String, variableId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ description: 'Variable key. Max length: 255 chars.' }),
      value: Schema.optionalKey(
        Schema.String.annotate({ description: 'Variable value. Max length: 8192 chars.' }),
      ),
      secret: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const deleteSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteId: Schema.String, variableId: Schema.String }),
  ),
})

export const getStorageBucketsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(BucketListSchema),
})

export const postStorageBucketsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bucketId: Schema.String.annotate({
        description:
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Bucket name' }),
      permissions: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        }),
      ),
      fileSecurity: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
        }),
      ),
      maximumFileSize: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
        }),
      ),
      allowedFileExtensions: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
        }),
      ),
      compression: Schema.optionalKey(
        Schema.Literals(['none', 'gzip', 'zstd']).annotate({
          description:
            "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
        }),
      ),
      encryption: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
        }),
      ),
      antivirus: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BucketSchema),
})

export const getStorageBucketsBucketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String })),
  response: Schema.toStandardSchemaV1(BucketSchema),
})

export const putStorageBucketsBucketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Bucket name' }),
      permissions: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        }),
      ),
      fileSecurity: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
        }),
      ),
      maximumFileSize: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
        }),
      ),
      allowedFileExtensions: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
        }),
      ),
      compression: Schema.optionalKey(
        Schema.Literals(['none', 'gzip', 'zstd']).annotate({
          description:
            "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
        }),
      ),
      encryption: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
        }),
      ),
      antivirus: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BucketSchema),
})

export const deleteStorageBucketsBucketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String })),
})

export const getStorageBucketsBucketIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileListSchema),
})

export const postStorageBucketsBucketIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      fileId: Schema.String.annotate({
        description:
          "File ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      file: Schema.String.annotate({
        description:
          'Binary file. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).',
      }),
      permissions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description:
            'An array of permission strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucketId: Schema.String, fileId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const putStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucketId: Schema.String, fileId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
      permissions: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const deleteStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucketId: Schema.String, fileId: Schema.String }),
  ),
})

export const getStorageBucketsBucketIdFilesFileIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucketId: Schema.String, fileId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
})

export const getStorageBucketsBucketIdFilesFileIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucketId: Schema.String, fileId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      gravity: Schema.Literals([
        'center',
        'top-left',
        'top',
        'top-right',
        'left',
        'right',
        'bottom-left',
        'bottom',
        'bottom-right',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('center'))),
      quality: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
      borderWidth: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      borderColor: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      borderRadius: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      opacity: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      rotation: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      background: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      output: Schema.optionalKey(
        Schema.Literals(['jpg', 'jpeg', 'png', 'webp', 'heic', 'avif', 'gif']),
      ),
      token: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
})

export const getStorageBucketsBucketIdFilesFileIdViewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucketId: Schema.String, fileId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
})

export const getTeamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamListSchema),
})

export const postTeamsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({
        description:
          "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      name: Schema.String.annotate({ description: 'Team name. Max length: 128 chars.' }),
      roles: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const getTeamsTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const putTeamsTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'New team name. Max length: 128 chars.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const deleteTeamsTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
})

export const getTeamsTeamIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipListSchema),
})

export const postTeamsTeamIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Email of the new team member.' }),
      ),
      userId: Schema.optionalKey(
        Schema.String.annotate({ description: 'ID of the user to be added to a team.' }),
      ),
      phone: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        }),
      ),
      roles: Schema.Array(Schema.String).annotate({
        description:
          'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
      }),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the new team member. Max length: 128 chars.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipSchema),
})

export const getTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MembershipSchema),
})

export const deleteTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
  ),
})

export const patchTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roles: Schema.Array(Schema.String).annotate({
        description:
          "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipSchema),
})

export const patchTeamsTeamIdMembershipsMembershipIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String, membershipId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({ description: 'User ID.' }),
      secret: Schema.String.annotate({ description: 'Secret key.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipSchema),
})

export const getTeamsTeamIdPrefsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  response: Schema.toStandardSchemaV1(PreferencesSchema),
})

export const putTeamsTeamIdPrefsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefs: Schema.Struct({}).annotate({ description: 'Prefs key-value JSON object.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PreferencesSchema),
})

export const getTokensBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucketId: Schema.String, fileId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ queries: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ResourceTokenListSchema),
})

export const postTokensBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucketId: Schema.String, fileId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      expire: Schema.optionalKey(Schema.String.annotate({ description: 'Token expiry date' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResourceTokenSchema),
})

export const getTokensTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String })),
  response: Schema.toStandardSchemaV1(ResourceTokenSchema),
})

export const deleteTokensTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String })),
})

export const patchTokensTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      expire: Schema.optionalKey(Schema.String.annotate({ description: 'File token expiry date' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResourceTokenSchema),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserListSchema),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
      phone: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Plain text user password. Must be at least 8 chars.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersArgon2Handler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      email: Schema.String.annotate({ description: 'User email.' }),
      password: Schema.String.annotate({ description: 'User password hashed using Argon2.' }),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersBcryptHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      email: Schema.String.annotate({ description: 'User email.' }),
      password: Schema.String.annotate({ description: 'User password hashed using Bcrypt.' }),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersIdentitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(IdentityListSchema),
})

export const deleteUsersIdentitiesIdentityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ identityId: Schema.String })),
})

export const postUsersMd5Handler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      email: Schema.String.annotate({ description: 'User email.' }),
      password: Schema.String.annotate({ description: 'User password hashed using MD5.' }),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersPhpassHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      email: Schema.String.annotate({ description: 'User email.' }),
      password: Schema.String.annotate({ description: 'User password hashed using PHPass.' }),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersScryptHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      email: Schema.String.annotate({ description: 'User email.' }),
      password: Schema.String.annotate({ description: 'User password hashed using Scrypt.' }),
      passwordSalt: Schema.String.annotate({ description: 'Optional salt used to hash password.' }),
      passwordCpu: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Optional CPU cost used to hash password.',
      }),
      passwordMemory: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Optional memory cost used to hash password.',
      }),
      passwordParallel: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Optional parallelization cost used to hash password.',
      }),
      passwordLength: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Optional hash length used to hash password.',
      }),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersScryptModifiedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      email: Schema.String.annotate({ description: 'User email.' }),
      password: Schema.String.annotate({
        description: 'User password hashed using Scrypt Modified.',
      }),
      passwordSalt: Schema.String.annotate({ description: 'Salt used to hash password.' }),
      passwordSaltSeparator: Schema.String.annotate({
        description: 'Salt separator used to hash password.',
      }),
      passwordSignerKey: Schema.String.annotate({
        description: 'Signer key used to hash password.',
      }),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersShaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      email: Schema.String.annotate({ description: 'User email.' }),
      password: Schema.String.annotate({ description: 'User password hashed using SHA.' }),
      passwordVersion: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const patchUsersUserIdEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ email: Schema.String.annotate({ description: 'User email.' }) }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersUserIdJwtsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      sessionId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
        }),
      ),
      duration: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(JwtSchema),
})

export const putUsersUserIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      labels: Schema.Array(Schema.String).annotate({
        description:
          'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersUserIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogListSchema),
})

export const getUsersUserIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipListSchema),
})

export const patchUsersUserIdMfaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ mfa: Schema.Boolean.annotate({ description: 'Enable or disable MFA.' }) }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteUsersUserIdMfaAuthenticatorsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, type: Schema.Literal('totp') }),
  ),
})

export const getUsersUserIdMfaFactorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(MfaFactorsSchema),
})

export const getUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(MfaRecoveryCodesSchema),
})

export const putUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(MfaRecoveryCodesSchema),
})

export const patchUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(MfaRecoveryCodesSchema),
})

export const patchUsersUserIdNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'User name. Max length: 128 chars.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchUsersUserIdPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.String.annotate({
        description: 'New user password. Must be at least 8 chars.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchUsersUserIdPhoneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ number: Schema.String.annotate({ description: 'User phone number.' }) }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersUserIdPrefsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(PreferencesSchema),
})

export const patchUsersUserIdPrefsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      prefs: Schema.Struct({}).annotate({ description: 'Prefs key-value JSON object.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PreferencesSchema),
})

export const getUsersUserIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(SessionListSchema),
})

export const postUsersUserIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const deleteUsersUserIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const deleteUsersUserIdSessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, sessionId: Schema.String }),
  ),
})

export const patchUsersUserIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Boolean.annotate({
        description:
          'User Status. To activate the user pass `true` and to block the user pass `false`.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersUserIdTargetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      queries: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetListSchema),
})

export const postUsersUserIdTargetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      targetId: Schema.String.annotate({
        description:
          "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
      providerType: Schema.Literals(['email', 'sms', 'push']).annotate({
        description:
          'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
      }),
      identifier: Schema.String.annotate({
        description: 'The target identifier (token, email, phone etc.)',
      }),
      providerId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetSchema),
})

export const getUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, targetId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TargetSchema),
})

export const deleteUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, targetId: Schema.String }),
  ),
})

export const patchUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, targetId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      identifier: Schema.optionalKey(
        Schema.String.annotate({ description: 'The target identifier (token, email, phone etc.)' }),
      ),
      providerId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetSchema),
})

export const postUsersUserIdTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Token length in characters. The default length is 6 characters',
        }),
      ),
      expire: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Token expiration period in seconds. The default expiration is 15 minutes.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const patchUsersUserIdVerificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      emailVerification: Schema.Boolean.annotate({
        description: 'User email verification status.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchUsersUserIdVerificationPhoneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      phoneVerification: Schema.Boolean.annotate({
        description: 'User phone verification status.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})
