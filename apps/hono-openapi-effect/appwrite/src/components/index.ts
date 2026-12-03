import { Schema } from 'effect'

export const AnySchema = Schema.Unknown.annotate({
  description: 'Any',
  jsonSchemaExamples: [[]],
}).annotate({ identifier: 'any' })

export type Any = Schema.Schema.Type<typeof AnySchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Error message.' }),
  code: Schema.String.annotate({ description: 'Error code.' }),
  type: Schema.String.annotate({
    description:
      'Error type. You can learn more about all the error types at https://appwrite.io/docs/error-codes#errorTypes',
  }),
  version: Schema.String.annotate({ description: 'Server version number.' }),
})
  .annotate({
    description: 'Error',
    jsonSchemaExamples: [{ message: 'Not found', code: '404', type: 'not_found', version: '1.0' }],
  })
  .annotate({ identifier: 'error' })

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
})
  .annotate({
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
  .annotate({ identifier: 'document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of documents documents that matched your query.',
  }),
  documents: Schema.Array(DocumentSchema).annotate({ description: 'List of documents.' }),
})
  .annotate({ description: 'Documents List', jsonSchemaExamples: [{ total: 5, documents: '' }] })
  .annotate({ identifier: 'documentList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'attributeBoolean' })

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
})
  .annotate({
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
  .annotate({ identifier: 'attributeInteger' })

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
})
  .annotate({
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
  .annotate({ identifier: 'attributeFloat' })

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
})
  .annotate({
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
  .annotate({ identifier: 'attributeEmail' })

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
})
  .annotate({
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
  .annotate({ identifier: 'attributeEnum' })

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
})
  .annotate({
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
  .annotate({ identifier: 'attributeUrl' })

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
})
  .annotate({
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
  .annotate({ identifier: 'attributeIp' })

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
})
  .annotate({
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
  .annotate({ identifier: 'attributeDatetime' })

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
})
  .annotate({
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
  .annotate({ identifier: 'attributeRelationship' })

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
})
  .annotate({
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
  .annotate({ identifier: 'attributeString' })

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
})
  .annotate({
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
  .annotate({ identifier: 'index' })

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
})
  .annotate({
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
  .annotate({ identifier: 'collection' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of collections documents that matched your query.',
  }),
  collections: Schema.Array(CollectionSchema).annotate({ description: 'List of collections.' }),
})
  .annotate({
    description: 'Collections List',
    jsonSchemaExamples: [{ total: 5, collections: '' }],
  })
  .annotate({ identifier: 'collectionList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'database' })

export type Database = Schema.Schema.Type<typeof DatabaseSchema>

export const DatabaseListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of databases documents that matched your query.',
  }),
  databases: Schema.Array(DatabaseSchema).annotate({ description: 'List of databases.' }),
})
  .annotate({ description: 'Databases List', jsonSchemaExamples: [{ total: 5, databases: '' }] })
  .annotate({ identifier: 'databaseList' })

export type DatabaseList = Schema.Schema.Type<typeof DatabaseListSchema>

export const IndexListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of indexes documents that matched your query.',
  }),
  indexes: Schema.Array(IndexSchema).annotate({ description: 'List of indexes.' }),
})
  .annotate({ description: 'Indexes List', jsonSchemaExamples: [{ total: 5, indexes: '' }] })
  .annotate({ identifier: 'indexList' })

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
})
  .annotate({
    description: 'AlgoArgon2',
    jsonSchemaExamples: [{ type: 'argon2', memoryCost: 65536, timeCost: 4, threads: 3 }],
  })
  .annotate({ identifier: 'algoArgon2' })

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
})
  .annotate({
    description: 'AlgoScrypt',
    jsonSchemaExamples: [
      { type: 'scrypt', costCpu: 8, costMemory: 14, costParallel: 1, length: 64 },
    ],
  })
  .annotate({ identifier: 'algoScrypt' })

export type AlgoScrypt = Schema.Schema.Type<typeof AlgoScryptSchema>

export const AlgoScryptModifiedSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
  salt: Schema.String.annotate({ description: 'Salt used to compute hash.' }),
  saltSeparator: Schema.String.annotate({ description: 'Separator used to compute hash.' }),
  signerKey: Schema.String.annotate({ description: 'Key used to compute hash.' }),
})
  .annotate({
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
  .annotate({ identifier: 'algoScryptModified' })

export type AlgoScryptModified = Schema.Schema.Type<typeof AlgoScryptModifiedSchema>

export const AlgoBcryptSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
})
  .annotate({ description: 'AlgoBcrypt', jsonSchemaExamples: [{ type: 'bcrypt' }] })
  .annotate({ identifier: 'algoBcrypt' })

export type AlgoBcrypt = Schema.Schema.Type<typeof AlgoBcryptSchema>

export const AlgoPhpassSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
})
  .annotate({ description: 'AlgoPHPass', jsonSchemaExamples: [{ type: 'phpass' }] })
  .annotate({ identifier: 'algoPhpass' })

export type AlgoPhpass = Schema.Schema.Type<typeof AlgoPhpassSchema>

export const AlgoShaSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
})
  .annotate({ description: 'AlgoSHA', jsonSchemaExamples: [{ type: 'sha' }] })
  .annotate({ identifier: 'algoSha' })

export type AlgoSha = Schema.Schema.Type<typeof AlgoShaSchema>

export const AlgoMd5Schema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Algo type.' }),
})
  .annotate({ description: 'AlgoMD5', jsonSchemaExamples: [{ type: 'md5' }] })
  .annotate({ identifier: 'algoMd5' })

export type AlgoMd5 = Schema.Schema.Type<typeof AlgoMd5Schema>

export const PreferencesSchema = Schema.Unknown.annotate({
  description: 'Preferences',
  jsonSchemaExamples: [{ language: 'en', timezone: 'UTC', darkTheme: true }],
}).annotate({ identifier: 'preferences' })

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
})
  .annotate({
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
  .annotate({ identifier: 'target' })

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
})
  .annotate({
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
  .annotate({ identifier: 'user' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of users documents that matched your query.',
  }),
  users: Schema.Array(UserSchema).annotate({ description: 'List of users.' }),
})
  .annotate({ description: 'Users List', jsonSchemaExamples: [{ total: 5, users: '' }] })
  .annotate({ identifier: 'userList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'session' })

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const SessionListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of sessions documents that matched your query.',
  }),
  sessions: Schema.Array(SessionSchema).annotate({ description: 'List of sessions.' }),
})
  .annotate({ description: 'Sessions List', jsonSchemaExamples: [{ total: 5, sessions: '' }] })
  .annotate({ identifier: 'sessionList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'identity' })

export type Identity = Schema.Schema.Type<typeof IdentitySchema>

export const IdentityListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of identities documents that matched your query.',
  }),
  identities: Schema.Array(IdentitySchema).annotate({ description: 'List of identities.' }),
})
  .annotate({ description: 'Identities List', jsonSchemaExamples: [{ total: 5, identities: '' }] })
  .annotate({ identifier: 'identityList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'log' })

export type Log = Schema.Schema.Type<typeof LogSchema>

export const LogListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of logs documents that matched your query.',
  }),
  logs: Schema.Array(LogSchema).annotate({ description: 'List of logs.' }),
})
  .annotate({ description: 'Logs List', jsonSchemaExamples: [{ total: 5, logs: '' }] })
  .annotate({ identifier: 'logList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'file' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const FileListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of files documents that matched your query.',
  }),
  files: Schema.Array(FileSchema).annotate({ description: 'List of files.' }),
})
  .annotate({ description: 'Files List', jsonSchemaExamples: [{ total: 5, files: '' }] })
  .annotate({ identifier: 'fileList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'bucket' })

export type Bucket = Schema.Schema.Type<typeof BucketSchema>

export const BucketListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of buckets documents that matched your query.',
  }),
  buckets: Schema.Array(BucketSchema).annotate({ description: 'List of buckets.' }),
})
  .annotate({ description: 'Buckets List', jsonSchemaExamples: [{ total: 5, buckets: '' }] })
  .annotate({ identifier: 'bucketList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'resourceToken' })

export type ResourceToken = Schema.Schema.Type<typeof ResourceTokenSchema>

export const ResourceTokenListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of tokens documents that matched your query.',
  }),
  tokens: Schema.Array(ResourceTokenSchema).annotate({ description: 'List of tokens.' }),
})
  .annotate({ description: 'Resource Tokens List', jsonSchemaExamples: [{ total: 5, tokens: '' }] })
  .annotate({ identifier: 'resourceTokenList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'team' })

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const TeamListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of teams documents that matched your query.',
  }),
  teams: Schema.Array(TeamSchema).annotate({ description: 'List of teams.' }),
})
  .annotate({ description: 'Teams List', jsonSchemaExamples: [{ total: 5, teams: '' }] })
  .annotate({ identifier: 'teamList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'membership' })

export type Membership = Schema.Schema.Type<typeof MembershipSchema>

export const MembershipListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of memberships documents that matched your query.',
  }),
  memberships: Schema.Array(MembershipSchema).annotate({ description: 'List of memberships.' }),
})
  .annotate({
    description: 'Memberships List',
    jsonSchemaExamples: [{ total: 5, memberships: '' }],
  })
  .annotate({ identifier: 'membershipList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'variable' })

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
})
  .annotate({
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
  .annotate({ identifier: 'site' })

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const SiteListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of sites documents that matched your query.',
  }),
  sites: Schema.Array(SiteSchema).annotate({ description: 'List of sites.' }),
})
  .annotate({ description: 'Sites List', jsonSchemaExamples: [{ total: 5, sites: '' }] })
  .annotate({ identifier: 'siteList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'function' })

export type Function = Schema.Schema.Type<typeof FunctionSchema>

export const FunctionListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of functions documents that matched your query.',
  }),
  functions: Schema.Array(FunctionSchema).annotate({ description: 'List of functions.' }),
})
  .annotate({ description: 'Functions List', jsonSchemaExamples: [{ total: 5, functions: '' }] })
  .annotate({ identifier: 'functionList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'frameworkAdapter' })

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
})
  .annotate({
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
  .annotate({ identifier: 'framework' })

export type Framework = Schema.Schema.Type<typeof FrameworkSchema>

export const FrameworkListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of frameworks documents that matched your query.',
  }),
  frameworks: Schema.Array(FrameworkSchema).annotate({ description: 'List of frameworks.' }),
})
  .annotate({ description: 'Frameworks List', jsonSchemaExamples: [{ total: 5, frameworks: '' }] })
  .annotate({ identifier: 'frameworkList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'runtime' })

export type Runtime = Schema.Schema.Type<typeof RuntimeSchema>

export const RuntimeListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of runtimes documents that matched your query.',
  }),
  runtimes: Schema.Array(RuntimeSchema).annotate({ description: 'List of runtimes.' }),
})
  .annotate({ description: 'Runtimes List', jsonSchemaExamples: [{ total: 5, runtimes: '' }] })
  .annotate({ identifier: 'runtimeList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'deployment' })

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const DeploymentListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of deployments documents that matched your query.',
  }),
  deployments: Schema.Array(DeploymentSchema).annotate({ description: 'List of deployments.' }),
})
  .annotate({
    description: 'Deployments List',
    jsonSchemaExamples: [{ total: 5, deployments: '' }],
  })
  .annotate({ identifier: 'deploymentList' })

export type DeploymentList = Schema.Schema.Type<typeof DeploymentListSchema>

export const HeadersSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Header name.' }),
  value: Schema.String.annotate({ description: 'Header value.' }),
})
  .annotate({
    description: 'Headers',
    jsonSchemaExamples: [{ name: 'Content-Type', value: 'application/json' }],
  })
  .annotate({ identifier: 'headers' })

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
})
  .annotate({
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
  .annotate({ identifier: 'execution' })

export type Execution = Schema.Schema.Type<typeof ExecutionSchema>

export const ExecutionListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of executions documents that matched your query.',
  }),
  executions: Schema.Array(ExecutionSchema).annotate({ description: 'List of executions.' }),
})
  .annotate({ description: 'Executions List', jsonSchemaExamples: [{ total: 5, executions: '' }] })
  .annotate({ identifier: 'executionList' })

export type ExecutionList = Schema.Schema.Type<typeof ExecutionListSchema>

export const CountrySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Country name.' }),
  code: Schema.String.annotate({ description: 'Country two-character ISO 3166-1 alpha code.' }),
})
  .annotate({ description: 'Country', jsonSchemaExamples: [{ name: 'United States', code: 'US' }] })
  .annotate({ identifier: 'country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const CountryListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of countries documents that matched your query.',
  }),
  countries: Schema.Array(CountrySchema).annotate({ description: 'List of countries.' }),
})
  .annotate({ description: 'Countries List', jsonSchemaExamples: [{ total: 5, countries: '' }] })
  .annotate({ identifier: 'countryList' })

export type CountryList = Schema.Schema.Type<typeof CountryListSchema>

export const ContinentSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Continent name.' }),
  code: Schema.String.annotate({ description: 'Continent two letter code.' }),
})
  .annotate({ description: 'Continent', jsonSchemaExamples: [{ name: 'Europe', code: 'EU' }] })
  .annotate({ identifier: 'continent' })

export type Continent = Schema.Schema.Type<typeof ContinentSchema>

export const ContinentListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of continents documents that matched your query.',
  }),
  continents: Schema.Array(ContinentSchema).annotate({ description: 'List of continents.' }),
})
  .annotate({ description: 'Continents List', jsonSchemaExamples: [{ total: 5, continents: '' }] })
  .annotate({ identifier: 'continentList' })

export type ContinentList = Schema.Schema.Type<typeof ContinentListSchema>

export const LanguageSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Language name.' }),
  code: Schema.String.annotate({ description: 'Language two-character ISO 639-1 codes.' }),
  nativeName: Schema.String.annotate({ description: 'Language native name.' }),
})
  .annotate({
    description: 'Language',
    jsonSchemaExamples: [{ name: 'Italian', code: 'it', nativeName: 'Italiano' }],
  })
  .annotate({ identifier: 'language' })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const LanguageListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of languages documents that matched your query.',
  }),
  languages: Schema.Array(LanguageSchema).annotate({ description: 'List of languages.' }),
})
  .annotate({ description: 'Languages List', jsonSchemaExamples: [{ total: 5, languages: '' }] })
  .annotate({ identifier: 'languageList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'currency' })

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const CurrencyListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of currencies documents that matched your query.',
  }),
  currencies: Schema.Array(CurrencySchema).annotate({ description: 'List of currencies.' }),
})
  .annotate({ description: 'Currencies List', jsonSchemaExamples: [{ total: 5, currencies: '' }] })
  .annotate({ identifier: 'currencyList' })

export type CurrencyList = Schema.Schema.Type<typeof CurrencyListSchema>

export const PhoneSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Phone code.' }),
  countryCode: Schema.String.annotate({
    description: 'Country two-character ISO 3166-1 alpha code.',
  }),
  countryName: Schema.String.annotate({ description: 'Country name.' }),
})
  .annotate({
    description: 'Phone',
    jsonSchemaExamples: [{ code: '+1', countryCode: 'US', countryName: 'United States' }],
  })
  .annotate({ identifier: 'phone' })

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const PhoneListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of phones documents that matched your query.',
  }),
  phones: Schema.Array(PhoneSchema).annotate({ description: 'List of phones.' }),
})
  .annotate({ description: 'Phones List', jsonSchemaExamples: [{ total: 5, phones: '' }] })
  .annotate({ identifier: 'phoneList' })

export type PhoneList = Schema.Schema.Type<typeof PhoneListSchema>

export const VariableListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of variables documents that matched your query.',
  }),
  variables: Schema.Array(VariableSchema).annotate({ description: 'List of variables.' }),
})
  .annotate({ description: 'Variables List', jsonSchemaExamples: [{ total: 5, variables: '' }] })
  .annotate({ identifier: 'variableList' })

export type VariableList = Schema.Schema.Type<typeof VariableListSchema>

export const LocaleCodeSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)',
  }),
  name: Schema.String.annotate({ description: 'Locale name' }),
})
  .annotate({ description: 'LocaleCode', jsonSchemaExamples: [{ code: 'en-us', name: 'US' }] })
  .annotate({ identifier: 'localeCode' })

export type LocaleCode = Schema.Schema.Type<typeof LocaleCodeSchema>

export const LocaleCodeListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of localeCodes documents that matched your query.',
  }),
  localeCodes: Schema.Array(LocaleCodeSchema).annotate({ description: 'List of localeCodes.' }),
})
  .annotate({
    description: 'Locale codes list',
    jsonSchemaExamples: [{ total: 5, localeCodes: '' }],
  })
  .annotate({ identifier: 'localeCodeList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'provider' })

export type Provider = Schema.Schema.Type<typeof ProviderSchema>

export const ProviderListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of providers documents that matched your query.',
  }),
  providers: Schema.Array(ProviderSchema).annotate({ description: 'List of providers.' }),
})
  .annotate({ description: 'Provider list', jsonSchemaExamples: [{ total: 5, providers: '' }] })
  .annotate({ identifier: 'providerList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const MessageListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of messages documents that matched your query.',
  }),
  messages: Schema.Array(MessageSchema).annotate({ description: 'List of messages.' }),
})
  .annotate({ description: 'Message list', jsonSchemaExamples: [{ total: 5, messages: '' }] })
  .annotate({ identifier: 'messageList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'topic' })

export type Topic = Schema.Schema.Type<typeof TopicSchema>

export const TopicListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of topics documents that matched your query.',
  }),
  topics: Schema.Array(TopicSchema).annotate({ description: 'List of topics.' }),
})
  .annotate({ description: 'Topic list', jsonSchemaExamples: [{ total: 5, topics: '' }] })
  .annotate({ identifier: 'topicList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'subscriber' })

export type Subscriber = Schema.Schema.Type<typeof SubscriberSchema>

export const SubscriberListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of subscribers documents that matched your query.',
  }),
  subscribers: Schema.Array(SubscriberSchema).annotate({ description: 'List of subscribers.' }),
})
  .annotate({ description: 'Subscriber list', jsonSchemaExamples: [{ total: 5, subscribers: '' }] })
  .annotate({ identifier: 'subscriberList' })

export type SubscriberList = Schema.Schema.Type<typeof SubscriberListSchema>

export const TargetListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of targets documents that matched your query.',
  }),
  targets: Schema.Array(TargetSchema).annotate({ description: 'List of targets.' }),
})
  .annotate({ description: 'Target list', jsonSchemaExamples: [{ total: 5, targets: '' }] })
  .annotate({ identifier: 'targetList' })

export type TargetList = Schema.Schema.Type<typeof TargetListSchema>

export const SpecificationSchema = Schema.Struct({
  memory: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Memory size in MB.' }),
  cpus: Schema.Number.annotate({ description: 'Number of CPUs.' }),
  enabled: Schema.Boolean.annotate({ description: 'Is size enabled.' }),
  slug: Schema.String.annotate({ description: 'Size slug.' }),
})
  .annotate({
    description: 'Specification',
    jsonSchemaExamples: [{ memory: 512, cpus: 1, enabled: true, slug: 's-1vcpu-512mb' }],
  })
  .annotate({ identifier: 'specification' })

export type Specification = Schema.Schema.Type<typeof SpecificationSchema>

export const SpecificationListSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Total number of specifications documents that matched your query.',
  }),
  specifications: Schema.Array(SpecificationSchema).annotate({
    description: 'List of specifications.',
  }),
})
  .annotate({
    description: 'Specifications List',
    jsonSchemaExamples: [{ total: 5, specifications: '' }],
  })
  .annotate({ identifier: 'specificationList' })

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
})
  .annotate({ description: 'Attributes List', jsonSchemaExamples: [{ total: 5, attributes: '' }] })
  .annotate({ identifier: 'attributeList' })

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
})
  .annotate({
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
  .annotate({ identifier: 'token' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const JwtSchema = Schema.Struct({
  jwt: Schema.String.annotate({ description: 'JWT encoded string.' }),
})
  .annotate({
    description: 'JWT',
    jsonSchemaExamples: [
      {
        jwt: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
      },
    ],
  })
  .annotate({ identifier: 'jwt' })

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
})
  .annotate({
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
  .annotate({ identifier: 'locale' })

export type Locale = Schema.Schema.Type<typeof LocaleSchema>

export const HealthAntivirusSchema = Schema.Struct({
  version: Schema.String.annotate({ description: 'Antivirus version.' }),
  status: Schema.String.annotate({
    description: 'Antivirus status. Possible values can are: `disabled`, `offline`, `online`',
  }),
})
  .annotate({
    description: 'Health Antivirus',
    jsonSchemaExamples: [{ version: '1.0.0', status: 'online' }],
  })
  .annotate({ identifier: 'healthAntivirus' })

export type HealthAntivirus = Schema.Schema.Type<typeof HealthAntivirusSchema>

export const HealthQueueSchema = Schema.Struct({
  size: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Amount of actions in the queue.',
  }),
})
  .annotate({ description: 'Health Queue', jsonSchemaExamples: [{ size: 8 }] })
  .annotate({ identifier: 'healthQueue' })

export type HealthQueue = Schema.Schema.Type<typeof HealthQueueSchema>

export const HealthStatusSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the service.' }),
  ping: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Duration in milliseconds how long the health check took.',
  }),
  status: Schema.String.annotate({
    description: 'Service status. Possible values can are: `pass`, `fail`',
  }),
})
  .annotate({
    description: 'Health Status',
    jsonSchemaExamples: [{ name: 'database', ping: 128, status: 'pass' }],
  })
  .annotate({ identifier: 'healthStatus' })

export type HealthStatus = Schema.Schema.Type<typeof HealthStatusSchema>

export const HealthCertificateSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Certificate name' }),
  subjectSN: Schema.String.annotate({ description: 'Subject SN' }),
  issuerOrganisation: Schema.String.annotate({ description: 'Issuer organisation' }),
  validFrom: Schema.String.annotate({ description: 'Valid from' }),
  validTo: Schema.String.annotate({ description: 'Valid to' }),
  signatureTypeSN: Schema.String.annotate({ description: 'Signature type SN' }),
})
  .annotate({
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
  .annotate({ identifier: 'healthCertificate' })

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
})
  .annotate({
    description: 'Health Time',
    jsonSchemaExamples: [{ remoteTime: 1639490751, localTime: 1639490844, diff: 93 }],
  })
  .annotate({ identifier: 'healthTime' })

export type HealthTime = Schema.Schema.Type<typeof HealthTimeSchema>

export const MfaChallengeSchema = Schema.Struct({
  $id: Schema.String.annotate({ description: 'Token ID.' }),
  $createdAt: Schema.String.annotate({ description: 'Token creation date in ISO 8601 format.' }),
  userId: Schema.String.annotate({ description: 'User ID.' }),
  expire: Schema.String.annotate({ description: 'Token expiration date in ISO 8601 format.' }),
})
  .annotate({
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
  .annotate({ identifier: 'mfaChallenge' })

export type MfaChallenge = Schema.Schema.Type<typeof MfaChallengeSchema>

export const MfaRecoveryCodesSchema = Schema.Struct({
  recoveryCodes: Schema.Array(Schema.String).annotate({ description: 'Recovery codes.' }),
})
  .annotate({
    description: 'MFA Recovery Codes',
    jsonSchemaExamples: [{ recoveryCodes: ['a3kf0-s0cl2', 's0co1-as98s'] }],
  })
  .annotate({ identifier: 'mfaRecoveryCodes' })

export type MfaRecoveryCodes = Schema.Schema.Type<typeof MfaRecoveryCodesSchema>

export const MfaTypeSchema = Schema.Struct({
  secret: Schema.String.annotate({ description: 'Secret token used for TOTP factor.' }),
  uri: Schema.String.annotate({ description: 'URI for authenticator apps.' }),
})
  .annotate({ description: 'MFAType', jsonSchemaExamples: [{ secret: true, uri: true }] })
  .annotate({ identifier: 'mfaType' })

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
})
  .annotate({
    description: 'MFAFactors',
    jsonSchemaExamples: [{ totp: true, phone: true, email: true, recoveryCode: true }],
  })
  .annotate({ identifier: 'mfaFactors' })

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
