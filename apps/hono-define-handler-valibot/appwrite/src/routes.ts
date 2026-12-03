import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AnySchema = v.pipe(v.any(), v.description('Any'), v.metadata({ examples: [[]] }))

export type Any = v.InferOutput<typeof AnySchema>

export const ErrorSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description('Error message.')),
    code: v.pipe(v.string(), v.description('Error code.')),
    type: v.pipe(
      v.string(),
      v.description(
        'Error type. You can learn more about all the error types at https://appwrite.io/docs/error-codes#errorTypes',
      ),
    ),
    version: v.pipe(v.string(), v.description('Server version number.')),
  }),
  v.description('Error'),
  v.metadata({
    examples: [{ message: 'Not found', code: '404', type: 'not_found', version: '1.0' }],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const DocumentSchema = v.pipe(
  v.looseObject({
    $id: v.pipe(v.string(), v.description('Document ID.')),
    $sequence: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Document automatically incrementing ID.'),
      v.metadata({ readOnly: true }),
    ),
    $collectionId: v.pipe(
      v.string(),
      v.description('Collection ID.'),
      v.metadata({ readOnly: true }),
    ),
    $databaseId: v.pipe(v.string(), v.description('Database ID.'), v.metadata({ readOnly: true })),
    $createdAt: v.pipe(v.string(), v.description('Document creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Document update date in ISO 8601 format.')),
    $permissions: v.pipe(
      v.array(v.string()),
      v.description(
        'Document permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
    ),
  }),
  v.description('Document'),
  v.metadata({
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
  }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of documents documents that matched your query.'),
    ),
    documents: v.pipe(v.array(DocumentSchema), v.description('List of documents.')),
  }),
  v.description('Documents List'),
  v.metadata({ examples: [{ total: 5, documents: '' }] }),
)

export type DocumentList = v.InferOutput<typeof DocumentListSchema>

export const AttributeBooleanSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    type: v.pipe(v.string(), v.description('Attribute type.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    array: v.optional(v.pipe(v.nullable(v.boolean()), v.description('Is attribute an array?'))),
    $createdAt: v.pipe(v.string(), v.description('Attribute creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Attribute update date in ISO 8601 format.')),
    default: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
  }),
  v.description('AttributeBoolean'),
  v.metadata({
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
  }),
)

export type AttributeBoolean = v.InferOutput<typeof AttributeBooleanSchema>

export const AttributeIntegerSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    type: v.pipe(v.string(), v.description('Attribute type.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    array: v.optional(v.pipe(v.nullable(v.boolean()), v.description('Is attribute an array?'))),
    $createdAt: v.pipe(v.string(), v.description('Attribute creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Attribute update date in ISO 8601 format.')),
    min: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Minimum value to enforce for new documents.'),
      ),
    ),
    max: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Maximum value to enforce for new documents.'),
      ),
    ),
    default: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
  }),
  v.description('AttributeInteger'),
  v.metadata({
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
  }),
)

export type AttributeInteger = v.InferOutput<typeof AttributeIntegerSchema>

export const AttributeFloatSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    type: v.pipe(v.string(), v.description('Attribute type.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    array: v.optional(v.pipe(v.nullable(v.boolean()), v.description('Is attribute an array?'))),
    $createdAt: v.pipe(v.string(), v.description('Attribute creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Attribute update date in ISO 8601 format.')),
    min: v.optional(
      v.pipe(v.nullable(v.number()), v.description('Minimum value to enforce for new documents.')),
    ),
    max: v.optional(
      v.pipe(v.nullable(v.number()), v.description('Maximum value to enforce for new documents.')),
    ),
    default: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
  }),
  v.description('AttributeFloat'),
  v.metadata({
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
  }),
)

export type AttributeFloat = v.InferOutput<typeof AttributeFloatSchema>

export const AttributeEmailSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    type: v.pipe(v.string(), v.description('Attribute type.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    array: v.optional(v.pipe(v.nullable(v.boolean()), v.description('Is attribute an array?'))),
    $createdAt: v.pipe(v.string(), v.description('Attribute creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Attribute update date in ISO 8601 format.')),
    format: v.pipe(v.string(), v.description('String format.')),
    default: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
  }),
  v.description('AttributeEmail'),
  v.metadata({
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
  }),
)

export type AttributeEmail = v.InferOutput<typeof AttributeEmailSchema>

export const AttributeEnumSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    type: v.pipe(v.string(), v.description('Attribute type.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    array: v.optional(v.pipe(v.nullable(v.boolean()), v.description('Is attribute an array?'))),
    $createdAt: v.pipe(v.string(), v.description('Attribute creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Attribute update date in ISO 8601 format.')),
    elements: v.pipe(v.array(v.string()), v.description('Array of elements in enumerated type.')),
    format: v.pipe(v.string(), v.description('String format.')),
    default: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
  }),
  v.description('AttributeEnum'),
  v.metadata({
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
  }),
)

export type AttributeEnum = v.InferOutput<typeof AttributeEnumSchema>

export const AttributeUrlSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    type: v.pipe(v.string(), v.description('Attribute type.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    array: v.optional(v.pipe(v.nullable(v.boolean()), v.description('Is attribute an array?'))),
    $createdAt: v.pipe(v.string(), v.description('Attribute creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Attribute update date in ISO 8601 format.')),
    format: v.pipe(v.string(), v.description('String format.')),
    default: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
  }),
  v.description('AttributeURL'),
  v.metadata({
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
  }),
)

export type AttributeUrl = v.InferOutput<typeof AttributeUrlSchema>

export const AttributeIpSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    type: v.pipe(v.string(), v.description('Attribute type.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    array: v.optional(v.pipe(v.nullable(v.boolean()), v.description('Is attribute an array?'))),
    $createdAt: v.pipe(v.string(), v.description('Attribute creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Attribute update date in ISO 8601 format.')),
    format: v.pipe(v.string(), v.description('String format.')),
    default: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
  }),
  v.description('AttributeIP'),
  v.metadata({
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
  }),
)

export type AttributeIp = v.InferOutput<typeof AttributeIpSchema>

export const AttributeDatetimeSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    type: v.pipe(v.string(), v.description('Attribute type.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    array: v.optional(v.pipe(v.nullable(v.boolean()), v.description('Is attribute an array?'))),
    $createdAt: v.pipe(v.string(), v.description('Attribute creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Attribute update date in ISO 8601 format.')),
    format: v.pipe(v.string(), v.description('ISO 8601 format.')),
    default: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Default value for attribute when not provided. Only null is optional'),
      ),
    ),
  }),
  v.description('AttributeDatetime'),
  v.metadata({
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
  }),
)

export type AttributeDatetime = v.InferOutput<typeof AttributeDatetimeSchema>

export const AttributeRelationshipSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    type: v.pipe(v.string(), v.description('Attribute type.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    array: v.optional(v.pipe(v.nullable(v.boolean()), v.description('Is attribute an array?'))),
    $createdAt: v.pipe(v.string(), v.description('Attribute creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Attribute update date in ISO 8601 format.')),
    relatedCollection: v.pipe(v.string(), v.description('The ID of the related collection.')),
    relationType: v.pipe(v.string(), v.description('The type of the relationship.')),
    twoWay: v.pipe(v.boolean(), v.description('Is the relationship two-way?')),
    twoWayKey: v.pipe(v.string(), v.description('The key of the two-way relationship.')),
    onDelete: v.pipe(
      v.string(),
      v.description('How deleting the parent document will propagate to child documents.'),
    ),
    side: v.pipe(
      v.string(),
      v.description('Whether this is the parent or child side of the relationship'),
    ),
  }),
  v.description('AttributeRelationship'),
  v.metadata({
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
  }),
)

export type AttributeRelationship = v.InferOutput<typeof AttributeRelationshipSchema>

export const AttributeStringSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    type: v.pipe(v.string(), v.description('Attribute type.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error message. Displays error generated on failure of creating or deleting an attribute.',
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    array: v.optional(v.pipe(v.nullable(v.boolean()), v.description('Is attribute an array?'))),
    $createdAt: v.pipe(v.string(), v.description('Attribute creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Attribute update date in ISO 8601 format.')),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Attribute size.'),
    ),
    default: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
    encrypt: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Defines whether this attribute is encrypted or not.'),
      ),
    ),
  }),
  v.description('AttributeString'),
  v.metadata({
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
  }),
)

export type AttributeString = v.InferOutput<typeof AttributeStringSchema>

export const IndexSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Index Key.')),
    type: v.pipe(v.string(), v.description('Index type.')),
    status: v.pipe(
      v.string(),
      v.description(
        'Index status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Error message. Displays error generated on failure of creating or deleting an index.',
      ),
    ),
    attributes: v.pipe(v.array(v.string()), v.description('Index attributes.')),
    lengths: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Index attributes length.'),
    ),
    orders: v.optional(v.pipe(v.nullable(v.array(v.string())), v.description('Index orders.'))),
    $createdAt: v.pipe(v.string(), v.description('Index creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Index update date in ISO 8601 format.')),
  }),
  v.description('Index'),
  v.metadata({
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
  }),
)

export type Index = v.InferOutput<typeof IndexSchema>

export const CollectionSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Collection ID.')),
    $createdAt: v.pipe(v.string(), v.description('Collection creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Collection update date in ISO 8601 format.')),
    $permissions: v.pipe(
      v.array(v.string()),
      v.description(
        'Collection permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
    ),
    databaseId: v.pipe(v.string(), v.description('Database ID.')),
    name: v.pipe(v.string(), v.description('Collection name.')),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        "Collection enabled. Can be 'enabled' or 'disabled'. When disabled, the collection is inaccessible to users, but remains accessible to Server SDKs using API keys.",
      ),
    ),
    documentSecurity: v.pipe(
      v.boolean(),
      v.description(
        'Whether document-level permissions are enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
    ),
    attributes: v.pipe(
      v.array(
        v.union([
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
      v.description('Collection attributes.'),
    ),
    indexes: v.pipe(v.array(IndexSchema), v.description('Collection indexes.')),
  }),
  v.description('Collection'),
  v.metadata({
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
  }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of collections documents that matched your query.'),
    ),
    collections: v.pipe(v.array(CollectionSchema), v.description('List of collections.')),
  }),
  v.description('Collections List'),
  v.metadata({ examples: [{ total: 5, collections: '' }] }),
)

export type CollectionList = v.InferOutput<typeof CollectionListSchema>

export const DatabaseSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Database ID.')),
    name: v.pipe(v.string(), v.description('Database name.')),
    $createdAt: v.pipe(v.string(), v.description('Database creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Database update date in ISO 8601 format.')),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        "If database is enabled. Can be 'enabled' or 'disabled'. When disabled, the database is inaccessible to users, but remains accessible to Server SDKs using API keys.",
      ),
    ),
  }),
  v.description('Database'),
  v.metadata({
    examples: [
      {
        $id: '5e5ea5c16897e',
        name: 'My Database',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        $updatedAt: '2020-10-15T06:38:00.000+00:00',
        enabled: false,
      },
    ],
  }),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const DatabaseListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of databases documents that matched your query.'),
    ),
    databases: v.pipe(v.array(DatabaseSchema), v.description('List of databases.')),
  }),
  v.description('Databases List'),
  v.metadata({ examples: [{ total: 5, databases: '' }] }),
)

export type DatabaseList = v.InferOutput<typeof DatabaseListSchema>

export const IndexListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of indexes documents that matched your query.'),
    ),
    indexes: v.pipe(v.array(IndexSchema), v.description('List of indexes.')),
  }),
  v.description('Indexes List'),
  v.metadata({ examples: [{ total: 5, indexes: '' }] }),
)

export type IndexList = v.InferOutput<typeof IndexListSchema>

export const AlgoArgon2Schema = v.pipe(
  v.object({
    type: v.pipe(v.string(), v.description('Algo type.')),
    memoryCost: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Memory used to compute hash.'),
    ),
    timeCost: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Amount of time consumed to compute hash'),
    ),
    threads: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of threads used to compute hash.'),
    ),
  }),
  v.description('AlgoArgon2'),
  v.metadata({ examples: [{ type: 'argon2', memoryCost: 65536, timeCost: 4, threads: 3 }] }),
)

export type AlgoArgon2 = v.InferOutput<typeof AlgoArgon2Schema>

export const AlgoScryptSchema = v.pipe(
  v.object({
    type: v.pipe(v.string(), v.description('Algo type.')),
    costCpu: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('CPU complexity of computed hash.'),
    ),
    costMemory: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Memory complexity of computed hash.'),
    ),
    costParallel: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Parallelization of computed hash.'),
    ),
    length: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Length used to compute hash.'),
    ),
  }),
  v.description('AlgoScrypt'),
  v.metadata({
    examples: [{ type: 'scrypt', costCpu: 8, costMemory: 14, costParallel: 1, length: 64 }],
  }),
)

export type AlgoScrypt = v.InferOutput<typeof AlgoScryptSchema>

export const AlgoScryptModifiedSchema = v.pipe(
  v.object({
    type: v.pipe(v.string(), v.description('Algo type.')),
    salt: v.pipe(v.string(), v.description('Salt used to compute hash.')),
    saltSeparator: v.pipe(v.string(), v.description('Separator used to compute hash.')),
    signerKey: v.pipe(v.string(), v.description('Key used to compute hash.')),
  }),
  v.description('AlgoScryptModified'),
  v.metadata({
    examples: [
      {
        type: 'scryptMod',
        salt: 'UxLMreBr6tYyjQ==',
        saltSeparator: 'Bw==',
        signerKey:
          'XyEKE9RcTDeLEsL/RjwPDBv/RqDl8fb3gpYEOQaPihbxf1ZAtSOHCjuAAa7Q3oHpCYhXSN9tizHgVOwn6krflQ==',
      },
    ],
  }),
)

export type AlgoScryptModified = v.InferOutput<typeof AlgoScryptModifiedSchema>

export const AlgoBcryptSchema = v.pipe(
  v.object({ type: v.pipe(v.string(), v.description('Algo type.')) }),
  v.description('AlgoBcrypt'),
  v.metadata({ examples: [{ type: 'bcrypt' }] }),
)

export type AlgoBcrypt = v.InferOutput<typeof AlgoBcryptSchema>

export const AlgoPhpassSchema = v.pipe(
  v.object({ type: v.pipe(v.string(), v.description('Algo type.')) }),
  v.description('AlgoPHPass'),
  v.metadata({ examples: [{ type: 'phpass' }] }),
)

export type AlgoPhpass = v.InferOutput<typeof AlgoPhpassSchema>

export const AlgoShaSchema = v.pipe(
  v.object({ type: v.pipe(v.string(), v.description('Algo type.')) }),
  v.description('AlgoSHA'),
  v.metadata({ examples: [{ type: 'sha' }] }),
)

export type AlgoSha = v.InferOutput<typeof AlgoShaSchema>

export const AlgoMd5Schema = v.pipe(
  v.object({ type: v.pipe(v.string(), v.description('Algo type.')) }),
  v.description('AlgoMD5'),
  v.metadata({ examples: [{ type: 'md5' }] }),
)

export type AlgoMd5 = v.InferOutput<typeof AlgoMd5Schema>

export const PreferencesSchema = v.pipe(
  v.any(),
  v.description('Preferences'),
  v.metadata({ examples: [{ language: 'en', timezone: 'UTC', darkTheme: true }] }),
)

export type Preferences = v.InferOutput<typeof PreferencesSchema>

export const TargetSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Target ID.')),
    $createdAt: v.pipe(v.string(), v.description('Target creation time in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Target update date in ISO 8601 format.')),
    name: v.pipe(v.string(), v.description('Target Name.')),
    userId: v.pipe(v.string(), v.description('User ID.')),
    providerId: v.optional(v.pipe(v.nullable(v.string()), v.description('Provider ID.'))),
    providerType: v.pipe(
      v.string(),
      v.description(
        'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
      ),
    ),
    identifier: v.pipe(v.string(), v.description('The target identifier.')),
    expired: v.pipe(v.boolean(), v.description('Is the target expired.')),
  }),
  v.description('Target'),
  v.metadata({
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
  }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const UserSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('User ID.')),
    $createdAt: v.pipe(v.string(), v.description('User creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('User update date in ISO 8601 format.')),
    name: v.pipe(v.string(), v.description('User name.')),
    password: v.optional(v.pipe(v.nullable(v.string()), v.description('Hashed user password.'))),
    hash: v.optional(v.pipe(v.nullable(v.string()), v.description('Password hashing algorithm.'))),
    hashOptions: v.optional(
      v.pipe(v.nullable(v.object({})), v.description('Password hashing algorithm configuration.')),
    ),
    registration: v.pipe(v.string(), v.description('User registration date in ISO 8601 format.')),
    status: v.pipe(
      v.boolean(),
      v.description('User status. Pass `true` for enabled and `false` for disabled.'),
    ),
    labels: v.pipe(v.array(v.string()), v.description('Labels for the user.')),
    passwordUpdate: v.pipe(v.string(), v.description('Password update time in ISO 8601 format.')),
    email: v.pipe(v.string(), v.description('User email address.')),
    phone: v.pipe(v.string(), v.description('User phone number in E.164 format.')),
    emailVerification: v.pipe(v.boolean(), v.description('Email verification status.')),
    phoneVerification: v.pipe(v.boolean(), v.description('Phone verification status.')),
    mfa: v.pipe(v.boolean(), v.description('Multi factor authentication status.')),
    prefs: v.pipe(v.object({}), v.description('User preferences as a key-value object')),
    targets: v.pipe(
      v.array(TargetSchema),
      v.description(
        'A user-owned message receiver. A single user may have multiple e.g. emails, phones, and a browser. Each target is registered with a single provider.',
      ),
    ),
    accessedAt: v.pipe(
      v.string(),
      v.description(
        'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
      ),
    ),
  }),
  v.description('User'),
  v.metadata({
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
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of users documents that matched your query.'),
    ),
    users: v.pipe(v.array(UserSchema), v.description('List of users.')),
  }),
  v.description('Users List'),
  v.metadata({ examples: [{ total: 5, users: '' }] }),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const SessionSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Session ID.')),
    $createdAt: v.pipe(v.string(), v.description('Session creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Session update date in ISO 8601 format.')),
    userId: v.pipe(v.string(), v.description('User ID.')),
    expire: v.pipe(v.string(), v.description('Session expiration date in ISO 8601 format.')),
    provider: v.pipe(v.string(), v.description('Session Provider.')),
    providerUid: v.pipe(v.string(), v.description('Session Provider User ID.')),
    providerAccessToken: v.pipe(v.string(), v.description('Session Provider Access Token.')),
    providerAccessTokenExpiry: v.pipe(
      v.string(),
      v.description('The date of when the access token expires in ISO 8601 format.'),
    ),
    providerRefreshToken: v.pipe(v.string(), v.description('Session Provider Refresh Token.')),
    ip: v.pipe(v.string(), v.description('IP in use when the session was created.')),
    osCode: v.pipe(
      v.string(),
      v.description(
        'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
      ),
    ),
    osName: v.pipe(v.string(), v.description('Operating system name.')),
    osVersion: v.pipe(v.string(), v.description('Operating system version.')),
    clientType: v.pipe(v.string(), v.description('Client type.')),
    clientCode: v.pipe(
      v.string(),
      v.description(
        'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
      ),
    ),
    clientName: v.pipe(v.string(), v.description('Client name.')),
    clientVersion: v.pipe(v.string(), v.description('Client version.')),
    clientEngine: v.pipe(v.string(), v.description('Client engine name.')),
    clientEngineVersion: v.pipe(v.string(), v.description('Client engine name.')),
    deviceName: v.pipe(v.string(), v.description('Device name.')),
    deviceBrand: v.pipe(v.string(), v.description('Device brand name.')),
    deviceModel: v.pipe(v.string(), v.description('Device model name.')),
    countryCode: v.pipe(v.string(), v.description('Country two-character ISO 3166-1 alpha code.')),
    countryName: v.pipe(v.string(), v.description('Country name.')),
    current: v.pipe(v.boolean(), v.description('Returns true if this the current user session.')),
    factors: v.pipe(
      v.array(v.string()),
      v.description('Returns a list of active session factors.'),
    ),
    secret: v.pipe(
      v.string(),
      v.description(
        'Secret used to authenticate the user. Only included if the request was made with an API key',
      ),
    ),
    mfaUpdatedAt: v.pipe(
      v.string(),
      v.description(
        'Most recent date in ISO 8601 format when the session successfully passed MFA challenge.',
      ),
    ),
  }),
  v.description('Session'),
  v.metadata({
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
  }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const SessionListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of sessions documents that matched your query.'),
    ),
    sessions: v.pipe(v.array(SessionSchema), v.description('List of sessions.')),
  }),
  v.description('Sessions List'),
  v.metadata({ examples: [{ total: 5, sessions: '' }] }),
)

export type SessionList = v.InferOutput<typeof SessionListSchema>

export const IdentitySchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Identity ID.')),
    $createdAt: v.pipe(v.string(), v.description('Identity creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Identity update date in ISO 8601 format.')),
    userId: v.pipe(v.string(), v.description('User ID.')),
    provider: v.pipe(v.string(), v.description('Identity Provider.')),
    providerUid: v.pipe(v.string(), v.description('ID of the User in the Identity Provider.')),
    providerEmail: v.pipe(v.string(), v.description('Email of the User in the Identity Provider.')),
    providerAccessToken: v.pipe(v.string(), v.description('Identity Provider Access Token.')),
    providerAccessTokenExpiry: v.pipe(
      v.string(),
      v.description('The date of when the access token expires in ISO 8601 format.'),
    ),
    providerRefreshToken: v.pipe(v.string(), v.description('Identity Provider Refresh Token.')),
  }),
  v.description('Identity'),
  v.metadata({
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
  }),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const IdentityListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of identities documents that matched your query.'),
    ),
    identities: v.pipe(v.array(IdentitySchema), v.description('List of identities.')),
  }),
  v.description('Identities List'),
  v.metadata({ examples: [{ total: 5, identities: '' }] }),
)

export type IdentityList = v.InferOutput<typeof IdentityListSchema>

export const LogSchema = v.pipe(
  v.object({
    event: v.pipe(v.string(), v.description('Event name.')),
    userId: v.pipe(v.string(), v.description('User ID.')),
    userEmail: v.pipe(v.string(), v.description('User Email.')),
    userName: v.pipe(v.string(), v.description('User Name.')),
    mode: v.pipe(v.string(), v.description('API mode when event triggered.')),
    ip: v.pipe(v.string(), v.description('IP session in use when the session was created.')),
    time: v.pipe(v.string(), v.description('Log creation date in ISO 8601 format.')),
    osCode: v.pipe(
      v.string(),
      v.description(
        'Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).',
      ),
    ),
    osName: v.pipe(v.string(), v.description('Operating system name.')),
    osVersion: v.pipe(v.string(), v.description('Operating system version.')),
    clientType: v.pipe(v.string(), v.description('Client type.')),
    clientCode: v.pipe(
      v.string(),
      v.description(
        'Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).',
      ),
    ),
    clientName: v.pipe(v.string(), v.description('Client name.')),
    clientVersion: v.pipe(v.string(), v.description('Client version.')),
    clientEngine: v.pipe(v.string(), v.description('Client engine name.')),
    clientEngineVersion: v.pipe(v.string(), v.description('Client engine name.')),
    deviceName: v.pipe(v.string(), v.description('Device name.')),
    deviceBrand: v.pipe(v.string(), v.description('Device brand name.')),
    deviceModel: v.pipe(v.string(), v.description('Device model name.')),
    countryCode: v.pipe(v.string(), v.description('Country two-character ISO 3166-1 alpha code.')),
    countryName: v.pipe(v.string(), v.description('Country name.')),
  }),
  v.description('Log'),
  v.metadata({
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
  }),
)

export type Log = v.InferOutput<typeof LogSchema>

export const LogListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of logs documents that matched your query.'),
    ),
    logs: v.pipe(v.array(LogSchema), v.description('List of logs.')),
  }),
  v.description('Logs List'),
  v.metadata({ examples: [{ total: 5, logs: '' }] }),
)

export type LogList = v.InferOutput<typeof LogListSchema>

export const FileSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('File ID.')),
    bucketId: v.pipe(v.string(), v.description('Bucket ID.')),
    $createdAt: v.pipe(v.string(), v.description('File creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('File update date in ISO 8601 format.')),
    $permissions: v.pipe(
      v.array(v.string()),
      v.description(
        'File permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
    ),
    name: v.pipe(v.string(), v.description('File name.')),
    signature: v.pipe(v.string(), v.description('File MD5 signature.')),
    mimeType: v.pipe(v.string(), v.description('File mime type.')),
    sizeOriginal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('File original size in bytes.'),
    ),
    chunksTotal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of chunks available'),
    ),
    chunksUploaded: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of chunks uploaded'),
    ),
  }),
  v.description('File'),
  v.metadata({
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
  }),
)

export type File = v.InferOutput<typeof FileSchema>

export const FileListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of files documents that matched your query.'),
    ),
    files: v.pipe(v.array(FileSchema), v.description('List of files.')),
  }),
  v.description('Files List'),
  v.metadata({ examples: [{ total: 5, files: '' }] }),
)

export type FileList = v.InferOutput<typeof FileListSchema>

export const BucketSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Bucket ID.')),
    $createdAt: v.pipe(v.string(), v.description('Bucket creation time in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Bucket update date in ISO 8601 format.')),
    $permissions: v.pipe(
      v.array(v.string()),
      v.description(
        'Bucket permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
    ),
    fileSecurity: v.pipe(
      v.boolean(),
      v.description(
        'Whether file-level security is enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
    ),
    name: v.pipe(v.string(), v.description('Bucket name.')),
    enabled: v.pipe(v.boolean(), v.description('Bucket enabled.')),
    maximumFileSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum file size supported.'),
    ),
    allowedFileExtensions: v.pipe(v.array(v.string()), v.description('Allowed file extensions.')),
    compression: v.pipe(
      v.string(),
      v.description(
        'Compression algorithm choosen for compression. Will be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd).',
      ),
    ),
    encryption: v.pipe(v.boolean(), v.description('Bucket is encrypted.')),
    antivirus: v.pipe(v.boolean(), v.description('Virus scanning is enabled.')),
  }),
  v.description('Bucket'),
  v.metadata({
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
  }),
)

export type Bucket = v.InferOutput<typeof BucketSchema>

export const BucketListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of buckets documents that matched your query.'),
    ),
    buckets: v.pipe(v.array(BucketSchema), v.description('List of buckets.')),
  }),
  v.description('Buckets List'),
  v.metadata({ examples: [{ total: 5, buckets: '' }] }),
)

export type BucketList = v.InferOutput<typeof BucketListSchema>

export const ResourceTokenSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Token ID.')),
    $createdAt: v.pipe(v.string(), v.description('Token creation date in ISO 8601 format.')),
    resourceId: v.pipe(v.string(), v.description('Resource ID.')),
    resourceType: v.pipe(v.string(), v.description('Resource type.')),
    expire: v.pipe(v.string(), v.description('Token expiration date in ISO 8601 format.')),
    secret: v.pipe(v.string(), v.description('JWT encoded string.')),
    accessedAt: v.pipe(
      v.string(),
      v.description(
        'Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.',
      ),
    ),
  }),
  v.description('ResourceToken'),
  v.metadata({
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
  }),
)

export type ResourceToken = v.InferOutput<typeof ResourceTokenSchema>

export const ResourceTokenListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of tokens documents that matched your query.'),
    ),
    tokens: v.pipe(v.array(ResourceTokenSchema), v.description('List of tokens.')),
  }),
  v.description('Resource Tokens List'),
  v.metadata({ examples: [{ total: 5, tokens: '' }] }),
)

export type ResourceTokenList = v.InferOutput<typeof ResourceTokenListSchema>

export const TeamSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Team ID.')),
    $createdAt: v.pipe(v.string(), v.description('Team creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Team update date in ISO 8601 format.')),
    name: v.pipe(v.string(), v.description('Team name.')),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of team members.'),
    ),
    prefs: v.pipe(v.object({}), v.description('Team preferences as a key-value object')),
  }),
  v.description('Team'),
  v.metadata({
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
  }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const TeamListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of teams documents that matched your query.'),
    ),
    teams: v.pipe(v.array(TeamSchema), v.description('List of teams.')),
  }),
  v.description('Teams List'),
  v.metadata({ examples: [{ total: 5, teams: '' }] }),
)

export type TeamList = v.InferOutput<typeof TeamListSchema>

export const MembershipSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Membership ID.')),
    $createdAt: v.pipe(v.string(), v.description('Membership creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Membership update date in ISO 8601 format.')),
    userId: v.pipe(v.string(), v.description('User ID.')),
    userName: v.pipe(
      v.string(),
      v.description(
        'User name. Hide this attribute by toggling membership privacy in the Console.',
      ),
    ),
    userEmail: v.pipe(
      v.string(),
      v.description(
        'User email address. Hide this attribute by toggling membership privacy in the Console.',
      ),
    ),
    teamId: v.pipe(v.string(), v.description('Team ID.')),
    teamName: v.pipe(v.string(), v.description('Team name.')),
    invited: v.pipe(
      v.string(),
      v.description('Date, the user has been invited to join the team in ISO 8601 format.'),
    ),
    joined: v.pipe(
      v.string(),
      v.description(
        'Date, the user has accepted the invitation to join the team in ISO 8601 format.',
      ),
    ),
    confirm: v.pipe(
      v.boolean(),
      v.description(
        'User confirmation status, true if the user has joined the team or false otherwise.',
      ),
    ),
    mfa: v.pipe(
      v.boolean(),
      v.description(
        'Multi factor authentication status, true if the user has MFA enabled or false otherwise. Hide this attribute by toggling membership privacy in the Console.',
      ),
    ),
    roles: v.pipe(v.array(v.string()), v.description('User list of roles')),
  }),
  v.description('Membership'),
  v.metadata({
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
  }),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const MembershipListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of memberships documents that matched your query.'),
    ),
    memberships: v.pipe(v.array(MembershipSchema), v.description('List of memberships.')),
  }),
  v.description('Memberships List'),
  v.metadata({ examples: [{ total: 5, memberships: '' }] }),
)

export type MembershipList = v.InferOutput<typeof MembershipListSchema>

export const VariableSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Variable ID.')),
    $createdAt: v.pipe(v.string(), v.description('Variable creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Variable creation date in ISO 8601 format.')),
    key: v.pipe(v.string(), v.description('Variable key.')),
    value: v.pipe(v.string(), v.description('Variable value.')),
    secret: v.pipe(
      v.boolean(),
      v.description(
        'Variable secret flag. Secret variables can only be updated or deleted, but never read.',
      ),
    ),
    resourceType: v.pipe(
      v.string(),
      v.description(
        'Service to which the variable belongs. Possible values are "project", "function"',
      ),
    ),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'ID of resource to which the variable belongs. If resourceType is "project", it is empty. If resourceType is "function", it is ID of the function.',
      ),
    ),
  }),
  v.description('Variable'),
  v.metadata({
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
  }),
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const SiteSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Site ID.')),
    $createdAt: v.pipe(v.string(), v.description('Site creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Site update date in ISO 8601 format.')),
    name: v.pipe(v.string(), v.description('Site name.')),
    enabled: v.pipe(v.boolean(), v.description('Site enabled.')),
    live: v.pipe(
      v.boolean(),
      v.description(
        "Is the site deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the site to update it with the latest configuration.",
      ),
    ),
    logging: v.pipe(
      v.boolean(),
      v.description(
        'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
      ),
    ),
    framework: v.pipe(v.string(), v.description('Site framework.')),
    deploymentId: v.pipe(v.string(), v.description("Site's active deployment ID.")),
    deploymentCreatedAt: v.pipe(
      v.string(),
      v.description('Active deployment creation date in ISO 8601 format.'),
    ),
    deploymentScreenshotLight: v.pipe(
      v.string(),
      v.description('Screenshot of active deployment with light theme preference file ID.'),
    ),
    deploymentScreenshotDark: v.pipe(
      v.string(),
      v.description('Screenshot of active deployment with dark theme preference file ID.'),
    ),
    latestDeploymentId: v.pipe(v.string(), v.description("Site's latest deployment ID.")),
    latestDeploymentCreatedAt: v.pipe(
      v.string(),
      v.description('Latest deployment creation date in ISO 8601 format.'),
    ),
    latestDeploymentStatus: v.pipe(
      v.string(),
      v.description(
        'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
      ),
    ),
    vars: v.pipe(v.array(VariableSchema), v.description('Site variables.')),
    timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Site request timeout in seconds.'),
    ),
    installCommand: v.pipe(
      v.string(),
      v.description('The install command used to install the site dependencies.'),
    ),
    buildCommand: v.pipe(v.string(), v.description('The build command used to build the site.')),
    outputDirectory: v.pipe(
      v.string(),
      v.description('The directory where the site build output is located.'),
    ),
    installationId: v.pipe(
      v.string(),
      v.description('Site VCS (Version Control System) installation id.'),
    ),
    providerRepositoryId: v.pipe(
      v.string(),
      v.description('VCS (Version Control System) Repository ID'),
    ),
    providerBranch: v.pipe(v.string(), v.description('VCS (Version Control System) branch name')),
    providerRootDirectory: v.pipe(
      v.string(),
      v.description('Path to site in VCS (Version Control System) repository'),
    ),
    providerSilentMode: v.pipe(
      v.boolean(),
      v.description(
        'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
      ),
    ),
    specification: v.pipe(
      v.string(),
      v.description('Machine specification for builds and executions.'),
    ),
    buildRuntime: v.pipe(v.string(), v.description('Site build runtime.')),
    adapter: v.pipe(v.string(), v.description('Site framework adapter.')),
    fallbackFile: v.pipe(
      v.string(),
      v.description(
        'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
      ),
    ),
  }),
  v.description('Site'),
  v.metadata({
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
  }),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const SiteListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of sites documents that matched your query.'),
    ),
    sites: v.pipe(v.array(SiteSchema), v.description('List of sites.')),
  }),
  v.description('Sites List'),
  v.metadata({ examples: [{ total: 5, sites: '' }] }),
)

export type SiteList = v.InferOutput<typeof SiteListSchema>

export const FunctionSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Function ID.')),
    $createdAt: v.pipe(v.string(), v.description('Function creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Function update date in ISO 8601 format.')),
    execute: v.pipe(v.array(v.string()), v.description('Execution permissions.')),
    name: v.pipe(v.string(), v.description('Function name.')),
    enabled: v.pipe(v.boolean(), v.description('Function enabled.')),
    live: v.pipe(
      v.boolean(),
      v.description(
        "Is the function deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the function to update it with the latest configuration.",
      ),
    ),
    logging: v.pipe(
      v.boolean(),
      v.description(
        'When disabled, executions will exclude logs and errors, and will be slightly faster.',
      ),
    ),
    runtime: v.pipe(v.string(), v.description('Function execution and build runtime.')),
    deploymentId: v.pipe(v.string(), v.description("Function's active deployment ID.")),
    deploymentCreatedAt: v.pipe(
      v.string(),
      v.description('Active deployment creation date in ISO 8601 format.'),
    ),
    latestDeploymentId: v.pipe(v.string(), v.description("Function's latest deployment ID.")),
    latestDeploymentCreatedAt: v.pipe(
      v.string(),
      v.description('Latest deployment creation date in ISO 8601 format.'),
    ),
    latestDeploymentStatus: v.pipe(
      v.string(),
      v.description(
        'Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".',
      ),
    ),
    scopes: v.pipe(v.array(v.string()), v.description('Allowed permission scopes.')),
    vars: v.pipe(v.array(VariableSchema), v.description('Function variables.')),
    events: v.pipe(v.array(v.string()), v.description('Function trigger events.')),
    schedule: v.pipe(v.string(), v.description('Function execution schedule in CRON format.')),
    timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Function execution timeout in seconds.'),
    ),
    entrypoint: v.pipe(
      v.string(),
      v.description('The entrypoint file used to execute the deployment.'),
    ),
    commands: v.pipe(v.string(), v.description('The build command used to build the deployment.')),
    version: v.pipe(v.string(), v.description('Version of Open Runtimes used for the function.')),
    installationId: v.pipe(
      v.string(),
      v.description('Function VCS (Version Control System) installation id.'),
    ),
    providerRepositoryId: v.pipe(
      v.string(),
      v.description('VCS (Version Control System) Repository ID'),
    ),
    providerBranch: v.pipe(v.string(), v.description('VCS (Version Control System) branch name')),
    providerRootDirectory: v.pipe(
      v.string(),
      v.description('Path to function in VCS (Version Control System) repository'),
    ),
    providerSilentMode: v.pipe(
      v.boolean(),
      v.description(
        'Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests',
      ),
    ),
    specification: v.pipe(
      v.string(),
      v.description('Machine specification for builds and executions.'),
    ),
  }),
  v.description('Function'),
  v.metadata({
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
  }),
)

export type Function = v.InferOutput<typeof FunctionSchema>

export const FunctionListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of functions documents that matched your query.'),
    ),
    functions: v.pipe(v.array(FunctionSchema), v.description('List of functions.')),
  }),
  v.description('Functions List'),
  v.metadata({ examples: [{ total: 5, functions: '' }] }),
)

export type FunctionList = v.InferOutput<typeof FunctionListSchema>

export const FrameworkAdapterSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Adapter key.')),
    installCommand: v.pipe(v.string(), v.description('Default command to download dependencies.')),
    buildCommand: v.pipe(
      v.string(),
      v.description('Default command to build site into output directory.'),
    ),
    outputDirectory: v.pipe(v.string(), v.description('Default output directory of build.')),
    fallbackFile: v.pipe(
      v.string(),
      v.description(
        'Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.',
      ),
    ),
  }),
  v.description('Framework Adapter'),
  v.metadata({
    examples: [
      {
        key: 'static',
        installCommand: 'npm install',
        buildCommand: 'npm run build',
        outputDirectory: './dist',
        fallbackFile: 'index.html',
      },
    ],
  }),
)

export type FrameworkAdapter = v.InferOutput<typeof FrameworkAdapterSchema>

export const FrameworkSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Framework key.')),
    name: v.pipe(v.string(), v.description('Framework Name.')),
    buildRuntime: v.pipe(v.string(), v.description('Default runtime version.')),
    runtimes: v.pipe(v.array(v.string()), v.description('List of supported runtime versions.')),
    adapters: v.pipe(v.array(FrameworkAdapterSchema), v.description('List of supported adapters.')),
  }),
  v.description('Framework'),
  v.metadata({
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
  }),
)

export type Framework = v.InferOutput<typeof FrameworkSchema>

export const FrameworkListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of frameworks documents that matched your query.'),
    ),
    frameworks: v.pipe(v.array(FrameworkSchema), v.description('List of frameworks.')),
  }),
  v.description('Frameworks List'),
  v.metadata({ examples: [{ total: 5, frameworks: '' }] }),
)

export type FrameworkList = v.InferOutput<typeof FrameworkListSchema>

export const RuntimeSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Runtime ID.')),
    key: v.pipe(v.string(), v.description('Parent runtime key.')),
    name: v.pipe(v.string(), v.description('Runtime Name.')),
    version: v.pipe(v.string(), v.description('Runtime version.')),
    base: v.pipe(v.string(), v.description('Base Docker image used to build the runtime.')),
    image: v.pipe(v.string(), v.description('Image name of Docker Hub.')),
    logo: v.pipe(v.string(), v.description('Name of the logo image.')),
    supports: v.pipe(v.array(v.string()), v.description('List of supported architectures.')),
  }),
  v.description('Runtime'),
  v.metadata({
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
  }),
)

export type Runtime = v.InferOutput<typeof RuntimeSchema>

export const RuntimeListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of runtimes documents that matched your query.'),
    ),
    runtimes: v.pipe(v.array(RuntimeSchema), v.description('List of runtimes.')),
  }),
  v.description('Runtimes List'),
  v.metadata({ examples: [{ total: 5, runtimes: '' }] }),
)

export type RuntimeList = v.InferOutput<typeof RuntimeListSchema>

export const DeploymentSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Deployment ID.')),
    $createdAt: v.pipe(v.string(), v.description('Deployment creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Deployment update date in ISO 8601 format.')),
    type: v.pipe(v.string(), v.description('Type of deployment.')),
    resourceId: v.pipe(v.string(), v.description('Resource ID.')),
    resourceType: v.pipe(v.string(), v.description('Resource type.')),
    entrypoint: v.pipe(
      v.string(),
      v.description('The entrypoint file to use to execute the deployment code.'),
    ),
    sourceSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The code size in bytes.'),
    ),
    buildSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The build output size in bytes.'),
    ),
    totalSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total size in bytes (source and build output).'),
    ),
    buildId: v.pipe(v.string(), v.description('The current build ID.')),
    activate: v.pipe(
      v.boolean(),
      v.description('Whether the deployment should be automatically activated.'),
    ),
    screenshotLight: v.pipe(
      v.string(),
      v.description('Screenshot with light theme preference file ID.'),
    ),
    screenshotDark: v.pipe(
      v.string(),
      v.description('Screenshot with dark theme preference file ID.'),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The deployment status. Possible values are "waiting", "processing", "building", "ready", and "failed".',
      ),
    ),
    buildLogs: v.pipe(v.string(), v.description('The build logs.')),
    buildDuration: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The current build time in seconds.'),
    ),
    providerRepositoryName: v.pipe(
      v.string(),
      v.description('The name of the vcs provider repository'),
    ),
    providerRepositoryOwner: v.pipe(
      v.string(),
      v.description('The name of the vcs provider repository owner'),
    ),
    providerRepositoryUrl: v.pipe(
      v.string(),
      v.description('The url of the vcs provider repository'),
    ),
    providerBranch: v.pipe(v.string(), v.description('The branch of the vcs repository')),
    providerCommitHash: v.pipe(v.string(), v.description('The commit hash of the vcs commit')),
    providerCommitAuthorUrl: v.pipe(v.string(), v.description('The url of vcs commit author')),
    providerCommitAuthor: v.pipe(v.string(), v.description('The name of vcs commit author')),
    providerCommitMessage: v.pipe(v.string(), v.description('The commit message')),
    providerCommitUrl: v.pipe(v.string(), v.description('The url of the vcs commit')),
    providerBranchUrl: v.pipe(v.string(), v.description('The branch of the vcs repository')),
  }),
  v.description('Deployment'),
  v.metadata({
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
  }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DeploymentListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of deployments documents that matched your query.'),
    ),
    deployments: v.pipe(v.array(DeploymentSchema), v.description('List of deployments.')),
  }),
  v.description('Deployments List'),
  v.metadata({ examples: [{ total: 5, deployments: '' }] }),
)

export type DeploymentList = v.InferOutput<typeof DeploymentListSchema>

export const HeadersSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Header name.')),
    value: v.pipe(v.string(), v.description('Header value.')),
  }),
  v.description('Headers'),
  v.metadata({ examples: [{ name: 'Content-Type', value: 'application/json' }] }),
)

export type Headers = v.InferOutput<typeof HeadersSchema>

export const ExecutionSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Execution ID.')),
    $createdAt: v.pipe(v.string(), v.description('Execution creation date in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Execution upate date in ISO 8601 format.')),
    $permissions: v.pipe(v.array(v.string()), v.description('Execution roles.')),
    functionId: v.pipe(v.string(), v.description('Function ID.')),
    deploymentId: v.pipe(
      v.string(),
      v.description("Function's deployment ID used to create the execution."),
    ),
    trigger: v.pipe(
      v.string(),
      v.description(
        'The trigger that caused the function to execute. Possible values can be: `http`, `schedule`, or `event`.',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the function execution. Possible values can be: `waiting`, `processing`, `completed`, or `failed`.',
      ),
    ),
    requestMethod: v.pipe(v.string(), v.description('HTTP request method type.')),
    requestPath: v.pipe(v.string(), v.description('HTTP request path and query.')),
    requestHeaders: v.pipe(
      v.array(HeadersSchema),
      v.description(
        'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
      ),
    ),
    responseStatusCode: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('HTTP response status code.'),
    ),
    responseBody: v.pipe(
      v.string(),
      v.description(
        'HTTP response body. This will return empty unless execution is created as synchronous.',
      ),
    ),
    responseHeaders: v.pipe(
      v.array(HeadersSchema),
      v.description(
        'HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.',
      ),
    ),
    logs: v.pipe(
      v.string(),
      v.description(
        'Function logs. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
      ),
    ),
    errors: v.pipe(
      v.string(),
      v.description(
        'Function errors. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
      ),
    ),
    duration: v.pipe(
      v.number(),
      v.description('Resource(function/site) execution duration in seconds.'),
    ),
    scheduledAt: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The scheduled time for execution. If left empty, execution will be queued immediately.',
        ),
      ),
    ),
  }),
  v.description('Execution'),
  v.metadata({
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
  }),
)

export type Execution = v.InferOutput<typeof ExecutionSchema>

export const ExecutionListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of executions documents that matched your query.'),
    ),
    executions: v.pipe(v.array(ExecutionSchema), v.description('List of executions.')),
  }),
  v.description('Executions List'),
  v.metadata({ examples: [{ total: 5, executions: '' }] }),
)

export type ExecutionList = v.InferOutput<typeof ExecutionListSchema>

export const CountrySchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Country name.')),
    code: v.pipe(v.string(), v.description('Country two-character ISO 3166-1 alpha code.')),
  }),
  v.description('Country'),
  v.metadata({ examples: [{ name: 'United States', code: 'US' }] }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CountryListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of countries documents that matched your query.'),
    ),
    countries: v.pipe(v.array(CountrySchema), v.description('List of countries.')),
  }),
  v.description('Countries List'),
  v.metadata({ examples: [{ total: 5, countries: '' }] }),
)

export type CountryList = v.InferOutput<typeof CountryListSchema>

export const ContinentSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Continent name.')),
    code: v.pipe(v.string(), v.description('Continent two letter code.')),
  }),
  v.description('Continent'),
  v.metadata({ examples: [{ name: 'Europe', code: 'EU' }] }),
)

export type Continent = v.InferOutput<typeof ContinentSchema>

export const ContinentListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of continents documents that matched your query.'),
    ),
    continents: v.pipe(v.array(ContinentSchema), v.description('List of continents.')),
  }),
  v.description('Continents List'),
  v.metadata({ examples: [{ total: 5, continents: '' }] }),
)

export type ContinentList = v.InferOutput<typeof ContinentListSchema>

export const LanguageSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Language name.')),
    code: v.pipe(v.string(), v.description('Language two-character ISO 639-1 codes.')),
    nativeName: v.pipe(v.string(), v.description('Language native name.')),
  }),
  v.description('Language'),
  v.metadata({ examples: [{ name: 'Italian', code: 'it', nativeName: 'Italiano' }] }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LanguageListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of languages documents that matched your query.'),
    ),
    languages: v.pipe(v.array(LanguageSchema), v.description('List of languages.')),
  }),
  v.description('Languages List'),
  v.metadata({ examples: [{ total: 5, languages: '' }] }),
)

export type LanguageList = v.InferOutput<typeof LanguageListSchema>

export const CurrencySchema = v.pipe(
  v.object({
    symbol: v.pipe(v.string(), v.description('Currency symbol.')),
    name: v.pipe(v.string(), v.description('Currency name.')),
    symbolNative: v.pipe(v.string(), v.description('Currency native symbol.')),
    decimalDigits: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of decimal digits.'),
    ),
    rounding: v.pipe(v.number(), v.description('Currency digit rounding.')),
    code: v.pipe(
      v.string(),
      v.description(
        'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format.',
      ),
    ),
    namePlural: v.pipe(v.string(), v.description('Currency plural name')),
  }),
  v.description('Currency'),
  v.metadata({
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
  }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const CurrencyListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of currencies documents that matched your query.'),
    ),
    currencies: v.pipe(v.array(CurrencySchema), v.description('List of currencies.')),
  }),
  v.description('Currencies List'),
  v.metadata({ examples: [{ total: 5, currencies: '' }] }),
)

export type CurrencyList = v.InferOutput<typeof CurrencyListSchema>

export const PhoneSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Phone code.')),
    countryCode: v.pipe(v.string(), v.description('Country two-character ISO 3166-1 alpha code.')),
    countryName: v.pipe(v.string(), v.description('Country name.')),
  }),
  v.description('Phone'),
  v.metadata({ examples: [{ code: '+1', countryCode: 'US', countryName: 'United States' }] }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const PhoneListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of phones documents that matched your query.'),
    ),
    phones: v.pipe(v.array(PhoneSchema), v.description('List of phones.')),
  }),
  v.description('Phones List'),
  v.metadata({ examples: [{ total: 5, phones: '' }] }),
)

export type PhoneList = v.InferOutput<typeof PhoneListSchema>

export const VariableListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of variables documents that matched your query.'),
    ),
    variables: v.pipe(v.array(VariableSchema), v.description('List of variables.')),
  }),
  v.description('Variables List'),
  v.metadata({ examples: [{ total: 5, variables: '' }] }),
)

export type VariableList = v.InferOutput<typeof VariableListSchema>

export const LocaleCodeSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)',
      ),
    ),
    name: v.pipe(v.string(), v.description('Locale name')),
  }),
  v.description('LocaleCode'),
  v.metadata({ examples: [{ code: 'en-us', name: 'US' }] }),
)

export type LocaleCode = v.InferOutput<typeof LocaleCodeSchema>

export const LocaleCodeListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of localeCodes documents that matched your query.'),
    ),
    localeCodes: v.pipe(v.array(LocaleCodeSchema), v.description('List of localeCodes.')),
  }),
  v.description('Locale codes list'),
  v.metadata({ examples: [{ total: 5, localeCodes: '' }] }),
)

export type LocaleCodeList = v.InferOutput<typeof LocaleCodeListSchema>

export const ProviderSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Provider ID.')),
    $createdAt: v.pipe(v.string(), v.description('Provider creation time in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Provider update date in ISO 8601 format.')),
    name: v.pipe(v.string(), v.description('The name for the provider instance.')),
    provider: v.pipe(v.string(), v.description('The name of the provider service.')),
    enabled: v.pipe(v.boolean(), v.description('Is provider enabled?')),
    type: v.pipe(v.string(), v.description('Type of provider.')),
    credentials: v.pipe(v.object({}), v.description('Provider credentials.')),
    options: v.optional(v.pipe(v.nullable(v.object({})), v.description('Provider options.'))),
  }),
  v.description('Provider'),
  v.metadata({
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
  }),
)

export type Provider = v.InferOutput<typeof ProviderSchema>

export const ProviderListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of providers documents that matched your query.'),
    ),
    providers: v.pipe(v.array(ProviderSchema), v.description('List of providers.')),
  }),
  v.description('Provider list'),
  v.metadata({ examples: [{ total: 5, providers: '' }] }),
)

export type ProviderList = v.InferOutput<typeof ProviderListSchema>

export const MessageSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Message ID.')),
    $createdAt: v.pipe(v.string(), v.description('Message creation time in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Message update date in ISO 8601 format.')),
    providerType: v.pipe(v.string(), v.description('Message provider type.')),
    topics: v.pipe(v.array(v.string()), v.description('Topic IDs set as recipients.')),
    users: v.pipe(v.array(v.string()), v.description('User IDs set as recipients.')),
    targets: v.pipe(v.array(v.string()), v.description('Target IDs set as recipients.')),
    scheduledAt: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The scheduled time for message.')),
    ),
    deliveredAt: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The time when the message was delivered.')),
    ),
    deliveryErrors: v.optional(
      v.pipe(v.nullable(v.array(v.string())), v.description('Delivery errors if any.')),
    ),
    deliveredTotal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of recipients the message was delivered to.'),
    ),
    data: v.pipe(v.object({}), v.description('Data of the message.')),
    status: v.pipe(v.string(), v.description('Status of delivery.')),
  }),
  v.description('Message'),
  v.metadata({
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
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MessageListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of messages documents that matched your query.'),
    ),
    messages: v.pipe(v.array(MessageSchema), v.description('List of messages.')),
  }),
  v.description('Message list'),
  v.metadata({ examples: [{ total: 5, messages: '' }] }),
)

export type MessageList = v.InferOutput<typeof MessageListSchema>

export const TopicSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Topic ID.')),
    $createdAt: v.pipe(v.string(), v.description('Topic creation time in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Topic update date in ISO 8601 format.')),
    name: v.pipe(v.string(), v.description('The name of the topic.')),
    emailTotal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total count of email subscribers subscribed to the topic.'),
    ),
    smsTotal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total count of SMS subscribers subscribed to the topic.'),
    ),
    pushTotal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total count of push subscribers subscribed to the topic.'),
    ),
    subscribe: v.pipe(v.array(v.string()), v.description('Subscribe permissions.')),
  }),
  v.description('Topic'),
  v.metadata({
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
  }),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const TopicListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of topics documents that matched your query.'),
    ),
    topics: v.pipe(v.array(TopicSchema), v.description('List of topics.')),
  }),
  v.description('Topic list'),
  v.metadata({ examples: [{ total: 5, topics: '' }] }),
)

export type TopicList = v.InferOutput<typeof TopicListSchema>

export const SubscriberSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Subscriber ID.')),
    $createdAt: v.pipe(v.string(), v.description('Subscriber creation time in ISO 8601 format.')),
    $updatedAt: v.pipe(v.string(), v.description('Subscriber update date in ISO 8601 format.')),
    targetId: v.pipe(v.string(), v.description('Target ID.')),
    target: v.pipe(v.object({}), v.description('Target.')),
    userId: v.pipe(v.string(), v.description('Topic ID.')),
    userName: v.pipe(v.string(), v.description('User Name.')),
    topicId: v.pipe(v.string(), v.description('Topic ID.')),
    providerType: v.pipe(
      v.string(),
      v.description(
        'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
      ),
    ),
  }),
  v.description('Subscriber'),
  v.metadata({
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
  }),
)

export type Subscriber = v.InferOutput<typeof SubscriberSchema>

export const SubscriberListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of subscribers documents that matched your query.'),
    ),
    subscribers: v.pipe(v.array(SubscriberSchema), v.description('List of subscribers.')),
  }),
  v.description('Subscriber list'),
  v.metadata({ examples: [{ total: 5, subscribers: '' }] }),
)

export type SubscriberList = v.InferOutput<typeof SubscriberListSchema>

export const TargetListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of targets documents that matched your query.'),
    ),
    targets: v.pipe(v.array(TargetSchema), v.description('List of targets.')),
  }),
  v.description('Target list'),
  v.metadata({ examples: [{ total: 5, targets: '' }] }),
)

export type TargetList = v.InferOutput<typeof TargetListSchema>

export const SpecificationSchema = v.pipe(
  v.object({
    memory: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Memory size in MB.'),
    ),
    cpus: v.pipe(v.number(), v.description('Number of CPUs.')),
    enabled: v.pipe(v.boolean(), v.description('Is size enabled.')),
    slug: v.pipe(v.string(), v.description('Size slug.')),
  }),
  v.description('Specification'),
  v.metadata({ examples: [{ memory: 512, cpus: 1, enabled: true, slug: 's-1vcpu-512mb' }] }),
)

export type Specification = v.InferOutput<typeof SpecificationSchema>

export const SpecificationListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of specifications documents that matched your query.'),
    ),
    specifications: v.pipe(v.array(SpecificationSchema), v.description('List of specifications.')),
  }),
  v.description('Specifications List'),
  v.metadata({ examples: [{ total: 5, specifications: '' }] }),
)

export type SpecificationList = v.InferOutput<typeof SpecificationListSchema>

export const AttributeListSchema = v.pipe(
  v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of attributes in the given collection.'),
    ),
    attributes: v.pipe(
      v.array(
        v.union([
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
      v.description('List of attributes.'),
    ),
  }),
  v.description('Attributes List'),
  v.metadata({ examples: [{ total: 5, attributes: '' }] }),
)

export type AttributeList = v.InferOutput<typeof AttributeListSchema>

export const TokenSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Token ID.')),
    $createdAt: v.pipe(v.string(), v.description('Token creation date in ISO 8601 format.')),
    userId: v.pipe(v.string(), v.description('User ID.')),
    secret: v.pipe(
      v.string(),
      v.description(
        'Token secret key. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.',
      ),
    ),
    expire: v.pipe(v.string(), v.description('Token expiration date in ISO 8601 format.')),
    phrase: v.pipe(
      v.string(),
      v.description(
        'Security phrase of a token. Empty if security phrase was not requested when creating a token. It includes randomly generated phrase which is also sent in the external resource such as email.',
      ),
    ),
  }),
  v.description('Token'),
  v.metadata({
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
  }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const JwtSchema = v.pipe(
  v.object({ jwt: v.pipe(v.string(), v.description('JWT encoded string.')) }),
  v.description('JWT'),
  v.metadata({
    examples: [
      {
        jwt: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
      },
    ],
  }),
)

export type Jwt = v.InferOutput<typeof JwtSchema>

export const LocaleSchema = v.pipe(
  v.object({
    ip: v.pipe(v.string(), v.description('User IP address.')),
    countryCode: v.pipe(
      v.string(),
      v.description(
        'Country code in [ISO 3166-1](http://en.wikipedia.org/wiki/ISO_3166-1) two-character format',
      ),
    ),
    country: v.pipe(v.string(), v.description('Country name. This field support localization.')),
    continentCode: v.pipe(
      v.string(),
      v.description(
        'Continent code. A two character continent code "AF" for Africa, "AN" for Antarctica, "AS" for Asia, "EU" for Europe, "NA" for North America, "OC" for Oceania, and "SA" for South America.',
      ),
    ),
    continent: v.pipe(
      v.string(),
      v.description('Continent name. This field support localization.'),
    ),
    eu: v.pipe(v.boolean(), v.description('True if country is part of the European Union.')),
    currency: v.pipe(
      v.string(),
      v.description(
        'Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format',
      ),
    ),
  }),
  v.description('Locale'),
  v.metadata({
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
  }),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const HealthAntivirusSchema = v.pipe(
  v.object({
    version: v.pipe(v.string(), v.description('Antivirus version.')),
    status: v.pipe(
      v.string(),
      v.description('Antivirus status. Possible values can are: `disabled`, `offline`, `online`'),
    ),
  }),
  v.description('Health Antivirus'),
  v.metadata({ examples: [{ version: '1.0.0', status: 'online' }] }),
)

export type HealthAntivirus = v.InferOutput<typeof HealthAntivirusSchema>

export const HealthQueueSchema = v.pipe(
  v.object({
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Amount of actions in the queue.'),
    ),
  }),
  v.description('Health Queue'),
  v.metadata({ examples: [{ size: 8 }] }),
)

export type HealthQueue = v.InferOutput<typeof HealthQueueSchema>

export const HealthStatusSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the service.')),
    ping: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Duration in milliseconds how long the health check took.'),
    ),
    status: v.pipe(
      v.string(),
      v.description('Service status. Possible values can are: `pass`, `fail`'),
    ),
  }),
  v.description('Health Status'),
  v.metadata({ examples: [{ name: 'database', ping: 128, status: 'pass' }] }),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const HealthCertificateSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Certificate name')),
    subjectSN: v.pipe(v.string(), v.description('Subject SN')),
    issuerOrganisation: v.pipe(v.string(), v.description('Issuer organisation')),
    validFrom: v.pipe(v.string(), v.description('Valid from')),
    validTo: v.pipe(v.string(), v.description('Valid to')),
    signatureTypeSN: v.pipe(v.string(), v.description('Signature type SN')),
  }),
  v.description('Health Certificate'),
  v.metadata({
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
  }),
)

export type HealthCertificate = v.InferOutput<typeof HealthCertificateSchema>

export const HealthTimeSchema = v.pipe(
  v.object({
    remoteTime: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Current unix timestamp on trustful remote server.'),
    ),
    localTime: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Current unix timestamp of local server where Appwrite runs.'),
    ),
    diff: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Difference of unix remote and local timestamps in milliseconds.'),
    ),
  }),
  v.description('Health Time'),
  v.metadata({ examples: [{ remoteTime: 1639490751, localTime: 1639490844, diff: 93 }] }),
)

export type HealthTime = v.InferOutput<typeof HealthTimeSchema>

export const MfaChallengeSchema = v.pipe(
  v.object({
    $id: v.pipe(v.string(), v.description('Token ID.')),
    $createdAt: v.pipe(v.string(), v.description('Token creation date in ISO 8601 format.')),
    userId: v.pipe(v.string(), v.description('User ID.')),
    expire: v.pipe(v.string(), v.description('Token expiration date in ISO 8601 format.')),
  }),
  v.description('MFA Challenge'),
  v.metadata({
    examples: [
      {
        $id: 'bb8ea5c16897e',
        $createdAt: '2020-10-15T06:38:00.000+00:00',
        userId: '5e5ea5c168bb8',
        expire: '2020-10-15T06:38:00.000+00:00',
      },
    ],
  }),
)

export type MfaChallenge = v.InferOutput<typeof MfaChallengeSchema>

export const MfaRecoveryCodesSchema = v.pipe(
  v.object({ recoveryCodes: v.pipe(v.array(v.string()), v.description('Recovery codes.')) }),
  v.description('MFA Recovery Codes'),
  v.metadata({ examples: [{ recoveryCodes: ['a3kf0-s0cl2', 's0co1-as98s'] }] }),
)

export type MfaRecoveryCodes = v.InferOutput<typeof MfaRecoveryCodesSchema>

export const MfaTypeSchema = v.pipe(
  v.object({
    secret: v.pipe(v.string(), v.description('Secret token used for TOTP factor.')),
    uri: v.pipe(v.string(), v.description('URI for authenticator apps.')),
  }),
  v.description('MFAType'),
  v.metadata({ examples: [{ secret: true, uri: true }] }),
)

export type MfaType = v.InferOutput<typeof MfaTypeSchema>

export const MfaFactorsSchema = v.pipe(
  v.object({
    totp: v.pipe(
      v.boolean(),
      v.description('Can TOTP be used for MFA challenge for this account.'),
    ),
    phone: v.pipe(
      v.boolean(),
      v.description('Can phone (SMS) be used for MFA challenge for this account.'),
    ),
    email: v.pipe(
      v.boolean(),
      v.description('Can email be used for MFA challenge for this account.'),
    ),
    recoveryCode: v.pipe(
      v.boolean(),
      v.description('Can recovery code be used for MFA challenge for this account.'),
    ),
  }),
  v.description('MFAFactors'),
  v.metadata({ examples: [{ totp: true, phone: true, email: true, recoveryCode: true }] }),
)

export type MfaFactors = v.InferOutput<typeof MfaFactorsSchema>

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
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    email: v.pipe(v.string(), v.description('User email.')),
    password: v.pipe(
      v.string(),
      v.description('New user password. Must be between 8 and 256 chars.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
  }),
  response: UserSchema,
})

export const patchAccountEmailHandler = defineHandler({
  json: v.object({
    email: v.pipe(v.string(), v.description('User email.')),
    password: v.pipe(v.string(), v.description('User password. Must be at least 8 chars.')),
  }),
  response: UserSchema,
})

export const getAccountIdentitiesHandler = defineHandler({
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: IdentityListSchema,
})

export const deleteAccountIdentitiesIdentityIdHandler = defineHandler({
  param: v.object({ identityId: v.string() }),
})

export const postAccountJwtsHandler = defineHandler({ response: JwtSchema })

export const getAccountLogsHandler = defineHandler({
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: LogListSchema,
})

export const patchAccountMfaHandler = defineHandler({
  json: v.object({ mfa: v.pipe(v.boolean(), v.description('Enable or disable MFA.')) }),
  response: UserSchema,
})

export const putAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: v.object({ type: v.literal('totp') }),
  json: v.object({ otp: v.pipe(v.string(), v.description('Valid verification token.')) }),
  response: UserSchema,
})

export const postAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: v.object({ type: v.literal('totp') }),
  response: MfaTypeSchema,
})

export const deleteAccountMfaAuthenticatorsTypeHandler = defineHandler({
  param: v.object({ type: v.literal('totp') }),
})

export const putAccountMfaChallengeHandler = defineHandler({
  json: v.object({
    challengeId: v.pipe(v.string(), v.description('ID of the challenge.')),
    otp: v.pipe(v.string(), v.description('Valid verification token.')),
  }),
  response: SessionSchema,
})

export const postAccountMfaChallengeHandler = defineHandler({
  json: v.object({
    factor: v.pipe(
      v.picklist(['email', 'phone', 'totp', 'recoverycode']),
      v.description(
        'Factor used for verification. Must be one of following: `email`, `phone`, `totp`, `recoveryCode`.',
      ),
    ),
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
  json: v.object({ name: v.pipe(v.string(), v.description('User name. Max length: 128 chars.')) }),
  response: UserSchema,
})

export const patchAccountPasswordHandler = defineHandler({
  json: v.object({
    password: v.pipe(v.string(), v.description('New user password. Must be at least 8 chars.')),
    oldPassword: v.optional(
      v.pipe(v.string(), v.description('Current user password. Must be at least 8 chars.')),
    ),
  }),
  response: UserSchema,
})

export const patchAccountPhoneHandler = defineHandler({
  json: v.object({
    phone: v.pipe(
      v.string(),
      v.description(
        "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
    ),
    password: v.pipe(v.string(), v.description('User password. Must be at least 8 chars.')),
  }),
  response: UserSchema,
})

export const getAccountPrefsHandler = defineHandler({ response: PreferencesSchema })

export const patchAccountPrefsHandler = defineHandler({
  json: v.object({ prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')) }),
  response: UserSchema,
})

export const putAccountRecoveryHandler = defineHandler({
  json: v.object({
    userId: v.pipe(v.string(), v.description('User ID.')),
    secret: v.pipe(v.string(), v.description('Valid reset token.')),
    password: v.pipe(
      v.string(),
      v.description('New user password. Must be between 8 and 256 chars.'),
    ),
  }),
  response: TokenSchema,
})

export const postAccountRecoveryHandler = defineHandler({
  json: v.object({
    email: v.pipe(v.string(), v.description('User email.')),
    url: v.pipe(
      v.string(),
      v.description(
        'URL to redirect the user back to your app from the recovery email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      ),
    ),
  }),
  response: TokenSchema,
})

export const getAccountSessionsHandler = defineHandler({ response: SessionListSchema })

export const deleteAccountSessionsHandler = defineHandler({})

export const postAccountSessionsAnonymousHandler = defineHandler({ response: SessionSchema })

export const postAccountSessionsEmailHandler = defineHandler({
  json: v.object({
    email: v.pipe(v.string(), v.description('User email.')),
    password: v.pipe(v.string(), v.description('User password. Must be at least 8 chars.')),
  }),
  response: SessionSchema,
})

export const putAccountSessionsMagicUrlHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    secret: v.pipe(v.string(), v.description('Valid verification token.')),
  }),
  response: SessionSchema,
})

export const putAccountSessionsPhoneHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    secret: v.pipe(v.string(), v.description('Valid verification token.')),
  }),
  response: SessionSchema,
})

export const postAccountSessionsTokenHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    secret: v.pipe(
      v.string(),
      v.description(
        'Secret of a token generated by login methods. For example, the `createMagicURLToken` or `createPhoneToken` methods.',
      ),
    ),
  }),
  response: SessionSchema,
})

export const getAccountSessionsSessionIdHandler = defineHandler({
  param: v.object({ sessionId: v.string() }),
  response: SessionSchema,
})

export const deleteAccountSessionsSessionIdHandler = defineHandler({
  param: v.object({ sessionId: v.string() }),
})

export const patchAccountSessionsSessionIdHandler = defineHandler({
  param: v.object({ sessionId: v.string() }),
  response: SessionSchema,
})

export const patchAccountStatusHandler = defineHandler({ response: UserSchema })

export const postAccountTokensEmailHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
      ),
    ),
    email: v.pipe(v.string(), v.description('User email.')),
    phrase: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
        ),
      ),
    ),
  }),
  response: TokenSchema,
})

export const postAccountTokensMagicUrlHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the email address has never been used, a new account is created using the provided userId. Otherwise, if the email address is already attached to an account, the user ID is ignored.",
      ),
    ),
    email: v.pipe(v.string(), v.description('User email.')),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to redirect the user back to your app from the magic URL login. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        ),
      ),
    ),
    phrase: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Toggle for security phrase. If enabled, email will be send with a randomly generated phrase and the phrase will also be included in the response. Confirming phrases match increases the security of your authentication flow.',
        ),
      ),
    ),
  }),
  response: TokenSchema,
})

export const getAccountTokensOauth2ProviderHandler = defineHandler({
  param: v.object({
    provider: v.picklist([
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
  query: v.object({
    success: v.optional(v.pipe(v.string(), v.url()), ''),
    failure: v.optional(v.pipe(v.string(), v.url()), ''),
    scopes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
})

export const postAccountTokensPhoneHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars. If the phone number has never been used, a new account is created using the provided userId. Otherwise, if the phone number is already attached to an account, the user ID is ignored.",
      ),
    ),
    phone: v.pipe(
      v.string(),
      v.description(
        "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      ),
    ),
  }),
  response: TokenSchema,
})

export const putAccountVerificationHandler = defineHandler({
  json: v.object({
    userId: v.pipe(v.string(), v.description('User ID.')),
    secret: v.pipe(v.string(), v.description('Valid verification token.')),
  }),
  response: TokenSchema,
})

export const postAccountVerificationHandler = defineHandler({
  json: v.object({
    url: v.pipe(
      v.string(),
      v.description(
        'URL to redirect the user back to your app from the verification email. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      ),
    ),
  }),
  response: TokenSchema,
})

export const putAccountVerificationPhoneHandler = defineHandler({
  json: v.object({
    userId: v.pipe(v.string(), v.description('User ID.')),
    secret: v.pipe(v.string(), v.description('Valid verification token.')),
  }),
  response: TokenSchema,
})

export const postAccountVerificationPhoneHandler = defineHandler({ response: TokenSchema })

export const getAvatarsBrowsersCodeHandler = defineHandler({
  param: v.object({
    code: v.picklist([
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
  query: v.object({
    width: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    height: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    quality: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
  }),
})

export const getAvatarsCreditCardsCodeHandler = defineHandler({
  param: v.object({
    code: v.picklist([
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
  query: v.object({
    width: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    height: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    quality: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
  }),
})

export const getAvatarsFaviconHandler = defineHandler({
  query: v.object({ url: v.pipe(v.string(), v.url()) }),
})

export const getAvatarsFlagsCodeHandler = defineHandler({
  param: v.object({
    code: v.picklist([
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
  query: v.object({
    width: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    height: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    quality: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
  }),
})

export const getAvatarsImageHandler = defineHandler({
  query: v.object({
    url: v.pipe(v.string(), v.url()),
    width: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '400',
      ),
      v.metadata({ default: 400 }),
    ),
    height: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '400',
      ),
      v.metadata({ default: 400 }),
    ),
  }),
})

export const getAvatarsInitialsHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string(), ''),
    width: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    height: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    background: v.optional(v.string(), ''),
  }),
})

export const getAvatarsQrHandler = defineHandler({
  query: v.object({
    text: v.string(),
    size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '400',
      ),
      v.metadata({ default: 400 }),
    ),
    margin: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    download: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getDatabasesHandler = defineHandler({
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: DatabaseListSchema,
})

export const postDatabasesHandler = defineHandler({
  json: v.object({
    databaseId: v.pipe(
      v.string(),
      v.description(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Database name. Max length: 128 chars.')),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
        ),
      ),
    ),
  }),
  response: DatabaseSchema,
})

export const getDatabasesDatabaseIdHandler = defineHandler({
  param: v.object({ databaseId: v.string() }),
  response: DatabaseSchema,
})

export const putDatabasesDatabaseIdHandler = defineHandler({
  param: v.object({ databaseId: v.string() }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Database name. Max length: 128 chars.')),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
        ),
      ),
    ),
  }),
  response: DatabaseSchema,
})

export const deleteDatabasesDatabaseIdHandler = defineHandler({
  param: v.object({ databaseId: v.string() }),
})

export const getDatabasesDatabaseIdCollectionsHandler = defineHandler({
  param: v.object({ databaseId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: CollectionListSchema,
})

export const postDatabasesDatabaseIdCollectionsHandler = defineHandler({
  param: v.object({ databaseId: v.string() }),
  json: v.object({
    collectionId: v.pipe(
      v.string(),
      v.description(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Collection name. Max length: 128 chars.')),
    permissions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      ),
    ),
    documentSecurity: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      ),
    ),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
        ),
      ),
    ),
  }),
  response: CollectionSchema,
})

export const getDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  response: CollectionSchema,
})

export const putDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Collection name. Max length: 128 chars.')),
    permissions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      ),
    ),
    documentSecurity: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      ),
    ),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
        ),
      ),
    ),
  }),
  response: CollectionSchema,
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
})

export const getDatabasesDatabaseIdCollectionsCollectionIdAttributesHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: AttributeListSchema,
})

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanHandler = defineHandler(
  {
    param: v.object({ databaseId: v.string(), collectionId: v.string() }),
    json: v.object({
      key: v.pipe(v.string(), v.description('Attribute Key.')),
      required: v.pipe(v.boolean(), v.description('Is attribute required?')),
      default: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
      ),
      array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
    }),
    response: AttributeBooleanSchema,
  },
)

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    json: v.object({
      required: v.pipe(v.boolean(), v.description('Is attribute required?')),
      default: v.pipe(
        v.boolean(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
      newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
    }),
    response: AttributeBooleanSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string() }),
    json: v.object({
      key: v.pipe(v.string(), v.description('Attribute Key.')),
      required: v.pipe(v.boolean(), v.description('Is attribute required?')),
      default: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
          ),
        ),
      ),
      array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
    }),
    response: AttributeDatetimeSchema,
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    json: v.object({
      required: v.pipe(v.boolean(), v.description('Is attribute required?')),
      default: v.pipe(
        v.string(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
      newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
    }),
    response: AttributeDatetimeSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    default: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
    array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
  }),
  response: AttributeEmailSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    json: v.object({
      required: v.pipe(v.boolean(), v.description('Is attribute required?')),
      default: v.pipe(
        v.string(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
      newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
    }),
    response: AttributeEmailSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    elements: v.pipe(
      v.array(v.string()),
      v.description(
        'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    default: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
    array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
  }),
  response: AttributeEnumSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    json: v.object({
      elements: v.pipe(
        v.array(v.string()),
        v.description(
          'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
        ),
      ),
      required: v.pipe(v.boolean(), v.description('Is attribute required?')),
      default: v.pipe(
        v.string(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
      newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
    }),
    response: AttributeEnumSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    min: v.optional(v.pipe(v.number(), v.description('Minimum value to enforce on new documents'))),
    max: v.optional(v.pipe(v.number(), v.description('Maximum value to enforce on new documents'))),
    default: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
    array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
  }),
  response: AttributeFloatSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    json: v.object({
      required: v.pipe(v.boolean(), v.description('Is attribute required?')),
      min: v.optional(
        v.pipe(v.number(), v.description('Minimum value to enforce on new documents')),
      ),
      max: v.optional(
        v.pipe(v.number(), v.description('Maximum value to enforce on new documents')),
      ),
      default: v.pipe(
        v.number(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
      newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
    }),
    response: AttributeFloatSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerHandler = defineHandler(
  {
    param: v.object({ databaseId: v.string(), collectionId: v.string() }),
    json: v.object({
      key: v.pipe(v.string(), v.description('Attribute Key.')),
      required: v.pipe(v.boolean(), v.description('Is attribute required?')),
      min: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Minimum value to enforce on new documents'),
        ),
      ),
      max: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum value to enforce on new documents'),
        ),
      ),
      default: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
      ),
      array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
    }),
    response: AttributeIntegerSchema,
  },
)

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    json: v.object({
      required: v.pipe(v.boolean(), v.description('Is attribute required?')),
      min: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Minimum value to enforce on new documents'),
        ),
      ),
      max: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum value to enforce on new documents'),
        ),
      ),
      default: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
      newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
    }),
    response: AttributeIntegerSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesIpHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    default: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
    array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
  }),
  response: AttributeIpSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
  json: v.object({
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    default: v.pipe(
      v.string(),
      v.description(
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
      ),
    ),
    newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
  }),
  response: AttributeIpSchema,
})

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string() }),
    json: v.object({
      relatedCollectionId: v.pipe(
        v.string(),
        v.description(
          'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
        ),
      ),
      type: v.pipe(
        v.picklist(['oneToOne', 'manyToOne', 'manyToMany', 'oneToMany']),
        v.description('Relation type'),
      ),
      twoWay: v.optional(v.pipe(v.boolean(), v.description('Is Two Way?'))),
      key: v.optional(v.pipe(v.string(), v.description('Attribute Key.'))),
      twoWayKey: v.optional(v.pipe(v.string(), v.description('Two Way Attribute Key.'))),
      onDelete: v.optional(
        v.pipe(v.picklist(['cascade', 'restrict', 'setNull']), v.description('Constraints option')),
      ),
    }),
    response: AttributeRelationshipSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesStringHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Attribute size for text attributes, in number of characters.'),
    ),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    default: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
    array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
    encrypt: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
        ),
      ),
    ),
  }),
  response: AttributeStringSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    json: v.object({
      required: v.pipe(v.boolean(), v.description('Is attribute required?')),
      default: v.pipe(
        v.string(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
      size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum size of the string attribute.'),
        ),
      ),
      newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
    }),
    response: AttributeStringSchema,
  })

export const postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Attribute Key.')),
    required: v.pipe(v.boolean(), v.description('Is attribute required?')),
    default: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
    ),
    array: v.optional(v.pipe(v.boolean(), v.description('Is attribute an array?'))),
  }),
  response: AttributeUrlSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyHandler = defineHandler(
  {
    param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    json: v.object({
      required: v.pipe(v.boolean(), v.description('Is attribute required?')),
      default: v.pipe(
        v.string(),
        v.description(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
      ),
      newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
    }),
    response: AttributeUrlSchema,
  },
)

export const getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
  response: v.union([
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
  param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    json: v.partial(
      v.object({
        onDelete: v.pipe(
          v.picklist(['cascade', 'restrict', 'setNull']),
          v.description('Constraints option'),
        ),
        newKey: v.pipe(v.string(), v.description('New attribute key.')),
      }),
    ),
    response: AttributeRelationshipSchema,
  })

export const getDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: DocumentListSchema,
})

export const putDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.object({
    documents: v.pipe(
      v.array(v.object({})),
      v.description('Array of document data as JSON objects. May contain partial documents.'),
    ),
  }),
  response: DocumentListSchema,
})

export const postDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.partial(
    v.object({
      documentId: v.pipe(
        v.string(),
        v.description(
          "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      data: v.pipe(v.object({}), v.description('Document data as JSON object.')),
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      ),
      documents: v.pipe(
        v.array(v.object({})),
        v.description('Array of documents data as JSON objects.'),
      ),
    }),
  ),
  response: DocumentSchema,
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.partial(
    v.object({
      queries: v.pipe(
        v.array(v.string()),
        v.description(
          'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
        ),
      ),
    }),
  ),
  response: DocumentListSchema,
})

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.partial(
    v.object({
      data: v.pipe(
        v.object({}),
        v.description(
          'Document data as JSON object. Include only attribute and value pairs to be updated.',
        ),
      ),
      queries: v.pipe(
        v.array(v.string()),
        v.description(
          'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
        ),
      ),
    }),
  ),
  response: DocumentListSchema,
})

export const getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), documentId: v.string() }),
    query: v.object({
      queries: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        [],
      ),
    }),
    response: DocumentSchema,
  })

export const putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), documentId: v.string() }),
    json: v.object({
      data: v.pipe(
        v.object({}),
        v.description(
          'Document data as JSON object. Include all required attributes of the document to be created or updated.',
        ),
      ),
      permissions: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          ),
        ),
      ),
    }),
    response: DocumentSchema,
  })

export const deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), documentId: v.string() }),
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler =
  defineHandler({
    param: v.object({ databaseId: v.string(), collectionId: v.string(), documentId: v.string() }),
    json: v.partial(
      v.object({
        data: v.pipe(
          v.object({}),
          v.description(
            'Document data as JSON object. Include only attribute and value pairs to be updated.',
          ),
        ),
        permissions: v.pipe(
          v.array(v.string()),
          v.description(
            'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          ),
        ),
      }),
    ),
    response: DocumentSchema,
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementHandler =
  defineHandler({
    param: v.object({
      databaseId: v.string(),
      collectionId: v.string(),
      documentId: v.string(),
      attribute: v.string(),
    }),
    json: v.partial(
      v.object({
        value: v.pipe(
          v.number(),
          v.description('Value to decrement the attribute by. The value must be a number.'),
        ),
        min: v.pipe(
          v.number(),
          v.description(
            'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
          ),
        ),
      }),
    ),
    response: DocumentSchema,
  })

export const patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementHandler =
  defineHandler({
    param: v.object({
      databaseId: v.string(),
      collectionId: v.string(),
      documentId: v.string(),
      attribute: v.string(),
    }),
    json: v.partial(
      v.object({
        value: v.pipe(
          v.number(),
          v.description('Value to increment the attribute by. The value must be a number.'),
        ),
        max: v.pipe(
          v.number(),
          v.description(
            'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
          ),
        ),
      }),
    ),
    response: DocumentSchema,
  })

export const getDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: IndexListSchema,
})

export const postDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string() }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Index Key.')),
    type: v.pipe(v.picklist(['key', 'fulltext', 'unique']), v.description('Index type.')),
    attributes: v.pipe(
      v.array(v.string()),
      v.description(
        'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
      ),
    ),
    orders: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Array of index orders. Maximum of 100 orders are allowed.'),
      ),
    ),
    lengths: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Length of index. Maximum of 100'),
      ),
    ),
  }),
  response: IndexSchema,
})

export const getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
  response: IndexSchema,
})

export const deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler = defineHandler({
  param: v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
})

export const getFunctionsHandler = defineHandler({
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: FunctionListSchema,
})

export const postFunctionsHandler = defineHandler({
  json: v.object({
    functionId: v.pipe(
      v.string(),
      v.description(
        "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Function name. Max length: 128 chars.')),
    runtime: v.pipe(
      v.picklist([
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
      ]),
      v.description('Execution runtime.'),
    ),
    execute: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        ),
      ),
    ),
    events: v.optional(
      v.pipe(v.array(v.string()), v.description('Events list. Maximum of 100 events are allowed.')),
    ),
    schedule: v.optional(v.pipe(v.string(), v.description('Schedule CRON syntax.'))),
    timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Function maximum execution time in seconds.'),
      ),
    ),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
        ),
      ),
    ),
    logging: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When disabled, executions will exclude logs and errors, and will be slightly faster.',
        ),
      ),
    ),
    entrypoint: v.optional(
      v.pipe(
        v.string(),
        v.description('Entrypoint File. This path is relative to the "providerRootDirectory".'),
      ),
    ),
    commands: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
    scopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
        ),
      ),
    ),
    installationId: v.optional(
      v.pipe(
        v.string(),
        v.description('Appwrite Installation ID for VCS (Version Control System) deployment.'),
      ),
    ),
    providerRepositoryId: v.optional(
      v.pipe(v.string(), v.description('Repository ID of the repo linked to the function.')),
    ),
    providerBranch: v.optional(
      v.pipe(v.string(), v.description('Production branch for the repo linked to the function.')),
    ),
    providerSilentMode: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
        ),
      ),
    ),
    providerRootDirectory: v.optional(
      v.pipe(v.string(), v.description('Path to function code in the linked repo.')),
    ),
    specification: v.optional(
      v.pipe(v.string(), v.description('Runtime specification for the function and builds.')),
    ),
  }),
  response: FunctionSchema,
})

export const getFunctionsRuntimesHandler = defineHandler({ response: RuntimeListSchema })

export const getFunctionsSpecificationsHandler = defineHandler({
  response: SpecificationListSchema,
})

export const getFunctionsFunctionIdHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  response: FunctionSchema,
})

export const putFunctionsFunctionIdHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Function name. Max length: 128 chars.')),
    runtime: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('Execution runtime.'),
      ),
    ),
    execute: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        ),
      ),
    ),
    events: v.optional(
      v.pipe(v.array(v.string()), v.description('Events list. Maximum of 100 events are allowed.')),
    ),
    schedule: v.optional(v.pipe(v.string(), v.description('Schedule CRON syntax.'))),
    timeout: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Maximum execution time in seconds.')),
    ),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
        ),
      ),
    ),
    logging: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When disabled, executions will exclude logs and errors, and will be slightly faster.',
        ),
      ),
    ),
    entrypoint: v.optional(
      v.pipe(
        v.string(),
        v.description('Entrypoint File. This path is relative to the "providerRootDirectory".'),
      ),
    ),
    commands: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
    scopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
        ),
      ),
    ),
    installationId: v.optional(
      v.pipe(
        v.string(),
        v.description('Appwrite Installation ID for VCS (Version Controle System) deployment.'),
      ),
    ),
    providerRepositoryId: v.optional(
      v.pipe(v.string(), v.description('Repository ID of the repo linked to the function')),
    ),
    providerBranch: v.optional(
      v.pipe(v.string(), v.description('Production branch for the repo linked to the function')),
    ),
    providerSilentMode: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
        ),
      ),
    ),
    providerRootDirectory: v.optional(
      v.pipe(v.string(), v.description('Path to function code in the linked repo.')),
    ),
    specification: v.optional(
      v.pipe(v.string(), v.description('Runtime specification for the function and builds.')),
    ),
  }),
  response: FunctionSchema,
})

export const deleteFunctionsFunctionIdHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
})

export const patchFunctionsFunctionIdDeploymentHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  json: v.object({ deploymentId: v.pipe(v.string(), v.description('Deployment ID.')) }),
  response: FunctionSchema,
})

export const getFunctionsFunctionIdDeploymentsHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: DeploymentListSchema,
})

export const postFunctionsFunctionIdDeploymentsHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  form: v.object({
    entrypoint: v.optional(v.pipe(v.string(), v.description('Entrypoint File.'))),
    commands: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
    code: v.pipe(
      v.string(),
      v.description(
        'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
      ),
    ),
    activate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description('Automatically activate the deployment when it is finished building.'),
    ),
  }),
  response: DeploymentSchema,
})

export const postFunctionsFunctionIdDeploymentsDuplicateHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  json: v.object({
    deploymentId: v.pipe(v.string(), v.description('Deployment ID.')),
    buildId: v.optional(v.pipe(v.string(), v.description('Build unique ID.'))),
  }),
  response: DeploymentSchema,
})

export const postFunctionsFunctionIdDeploymentsTemplateHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  json: v.object({
    repository: v.pipe(v.string(), v.description('Repository name of the template.')),
    owner: v.pipe(v.string(), v.description('The name of the owner of the template.')),
    rootDirectory: v.pipe(v.string(), v.description('Path to function code in the template repo.')),
    version: v.pipe(
      v.string(),
      v.description('Version (tag) for the repo linked to the function template.'),
    ),
    activate: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Automatically activate the deployment when it is finished building.'),
      ),
    ),
  }),
  response: DeploymentSchema,
})

export const postFunctionsFunctionIdDeploymentsVcsHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  json: v.object({
    type: v.pipe(
      v.picklist(['branch', 'commit']),
      v.description('Type of reference passed. Allowed values are: branch, commit'),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
      ),
    ),
    activate: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Automatically activate the deployment when it is finished building.'),
      ),
    ),
  }),
  response: DeploymentSchema,
})

export const getFunctionsFunctionIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ functionId: v.string(), deploymentId: v.string() }),
  response: DeploymentSchema,
})

export const deleteFunctionsFunctionIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ functionId: v.string(), deploymentId: v.string() }),
})

export const getFunctionsFunctionIdDeploymentsDeploymentIdDownloadHandler = defineHandler({
  param: v.object({ functionId: v.string(), deploymentId: v.string() }),
  query: v.object({ type: v.optional(v.picklist(['source', 'output']), 'source') }),
})

export const patchFunctionsFunctionIdDeploymentsDeploymentIdStatusHandler = defineHandler({
  param: v.object({ functionId: v.string(), deploymentId: v.string() }),
  response: DeploymentSchema,
})

export const getFunctionsFunctionIdExecutionsHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: ExecutionListSchema,
})

export const postFunctionsFunctionIdExecutionsHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  json: v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('HTTP body of execution. Default value is empty string.'),
      ),
      async: v.pipe(
        v.boolean(),
        v.description('Execute code in the background. Default value is false.'),
      ),
      path: v.pipe(
        v.string(),
        v.description('HTTP path of execution. Path can include query params. Default value is /'),
      ),
      method: v.pipe(
        v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']),
        v.description('HTTP method of execution. Default value is GET.'),
      ),
      headers: v.pipe(v.string(), v.description('HTTP headers of execution. Defaults to empty.')),
      scheduledAt: v.pipe(
        v.string(),
        v.description(
          'Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.',
        ),
      ),
    }),
  ),
})

export const getFunctionsFunctionIdExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ functionId: v.string(), executionId: v.string() }),
  response: ExecutionSchema,
})

export const deleteFunctionsFunctionIdExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ functionId: v.string(), executionId: v.string() }),
})

export const getFunctionsFunctionIdVariablesHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  response: VariableListSchema,
})

export const postFunctionsFunctionIdVariablesHandler = defineHandler({
  param: v.object({ functionId: v.string() }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
    value: v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
    secret: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
        ),
      ),
    ),
  }),
  response: VariableSchema,
})

export const getFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: v.object({ functionId: v.string(), variableId: v.string() }),
  response: VariableSchema,
})

export const putFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: v.object({ functionId: v.string(), variableId: v.string() }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
    value: v.optional(v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.'))),
    secret: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
        ),
      ),
    ),
  }),
  response: VariableSchema,
})

export const deleteFunctionsFunctionIdVariablesVariableIdHandler = defineHandler({
  param: v.object({ functionId: v.string(), variableId: v.string() }),
})

export const postGraphqlHandler = defineHandler({ response: AnySchema })

export const postGraphqlMutationHandler = defineHandler({ response: AnySchema })

export const getHealthHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthAntiVirusHandler = defineHandler({ response: HealthAntivirusSchema })

export const getHealthCacheHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthCertificateHandler = defineHandler({
  query: v.partial(v.object({ domain: v.string() })),
  response: HealthCertificateSchema,
})

export const getHealthDbHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthPubsubHandler = defineHandler({ response: HealthStatusSchema })

export const getHealthQueueBuildsHandler = defineHandler({
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueCertificatesHandler = defineHandler({
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueDatabasesHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string(), 'database_db_main'),
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueDeletesHandler = defineHandler({
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueFailedNameHandler = defineHandler({
  param: v.object({
    name: v.picklist([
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
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueFunctionsHandler = defineHandler({
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueLogsHandler = defineHandler({
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueMailsHandler = defineHandler({
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueMessagingHandler = defineHandler({
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueMigrationsHandler = defineHandler({
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueStatsResourcesHandler = defineHandler({
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueStatsUsageHandler = defineHandler({
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
  }),
  response: HealthQueueSchema,
})

export const getHealthQueueWebhooksHandler = defineHandler({
  query: v.object({
    threshold: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '5000',
      ),
      v.metadata({ default: 5000 }),
    ),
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
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: MessageListSchema,
})

export const postMessagingMessagesEmailHandler = defineHandler({
  json: v.object({
    messageId: v.pipe(
      v.string(),
      v.description(
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    subject: v.pipe(v.string(), v.description('Email Subject.')),
    content: v.pipe(v.string(), v.description('Email Content.')),
    topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
    users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
    targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
    cc: v.optional(
      v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as CC.')),
    ),
    bcc: v.optional(
      v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as BCC.')),
    ),
    attachments: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
      ),
    ),
    draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
    html: v.optional(v.pipe(v.boolean(), v.description('Is content of type HTML'))),
    scheduledAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
      ),
    ),
  }),
  response: MessageSchema,
})

export const patchMessagingMessagesEmailMessageIdHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
  json: v.partial(
    v.object({
      topics: v.pipe(v.array(v.string()), v.description('List of Topic IDs.')),
      users: v.pipe(v.array(v.string()), v.description('List of User IDs.')),
      targets: v.pipe(v.array(v.string()), v.description('List of Targets IDs.')),
      subject: v.pipe(v.string(), v.description('Email Subject.')),
      content: v.pipe(v.string(), v.description('Email Content.')),
      draft: v.pipe(v.boolean(), v.description('Is message a draft')),
      html: v.pipe(v.boolean(), v.description('Is content of type HTML')),
      cc: v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as CC.')),
      bcc: v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as BCC.')),
      scheduledAt: v.pipe(
        v.string(),
        v.description(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
      ),
      attachments: v.pipe(
        v.array(v.string()),
        v.description(
          'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
      ),
    }),
  ),
  response: MessageSchema,
})

export const postMessagingMessagesPushHandler = defineHandler({
  json: v.object({
    messageId: v.pipe(
      v.string(),
      v.description(
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    title: v.optional(v.pipe(v.string(), v.description('Title for push notification.'))),
    body: v.optional(v.pipe(v.string(), v.description('Body for push notification.'))),
    topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
    users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
    targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
    data: v.optional(
      v.pipe(v.object({}), v.description('Additional key-value pair data for push notification.')),
    ),
    action: v.optional(v.pipe(v.string(), v.description('Action for push notification.'))),
    image: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
      ),
    ),
    icon: v.optional(
      v.pipe(
        v.string(),
        v.description('Icon for push notification. Available only for Android and Web Platform.'),
      ),
    ),
    sound: v.optional(
      v.pipe(
        v.string(),
        v.description('Sound for push notification. Available only for Android and iOS Platform.'),
      ),
    ),
    color: v.optional(
      v.pipe(
        v.string(),
        v.description('Color for push notification. Available only for Android Platform.'),
      ),
    ),
    tag: v.optional(
      v.pipe(
        v.string(),
        v.description('Tag for push notification. Available only for Android Platform.'),
      ),
    ),
    badge: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Badge for push notification. Available only for iOS Platform.'),
      ),
    ),
    draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
    scheduledAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
      ),
    ),
    contentAvailable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
        ),
      ),
    ),
    critical: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
        ),
      ),
    ),
    priority: v.optional(
      v.pipe(
        v.picklist(['normal', 'high']),
        v.description(
          'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
        ),
      ),
    ),
  }),
  response: MessageSchema,
})

export const patchMessagingMessagesPushMessageIdHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
  json: v.partial(
    v.object({
      topics: v.pipe(v.array(v.string()), v.description('List of Topic IDs.')),
      users: v.pipe(v.array(v.string()), v.description('List of User IDs.')),
      targets: v.pipe(v.array(v.string()), v.description('List of Targets IDs.')),
      title: v.pipe(v.string(), v.description('Title for push notification.')),
      body: v.pipe(v.string(), v.description('Body for push notification.')),
      data: v.pipe(v.object({}), v.description('Additional Data for push notification.')),
      action: v.pipe(v.string(), v.description('Action for push notification.')),
      image: v.pipe(
        v.string(),
        v.description(
          'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
      ),
      icon: v.pipe(
        v.string(),
        v.description('Icon for push notification. Available only for Android and Web platforms.'),
      ),
      sound: v.pipe(
        v.string(),
        v.description('Sound for push notification. Available only for Android and iOS platforms.'),
      ),
      color: v.pipe(
        v.string(),
        v.description('Color for push notification. Available only for Android platforms.'),
      ),
      tag: v.pipe(
        v.string(),
        v.description('Tag for push notification. Available only for Android platforms.'),
      ),
      badge: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Badge for push notification. Available only for iOS platforms.'),
      ),
      draft: v.pipe(v.boolean(), v.description('Is message a draft')),
      scheduledAt: v.pipe(
        v.string(),
        v.description(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
      ),
      contentAvailable: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
        ),
      ),
      critical: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
        ),
      ),
      priority: v.pipe(
        v.picklist(['normal', 'high']),
        v.description(
          'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
        ),
      ),
    }),
  ),
  response: MessageSchema,
})

export const postMessagingMessagesSmsHandler = defineHandler({
  json: v.object({
    messageId: v.pipe(
      v.string(),
      v.description(
        "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    content: v.pipe(v.string(), v.description('SMS Content.')),
    topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
    users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
    targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
    draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
    scheduledAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
      ),
    ),
  }),
  response: MessageSchema,
})

export const patchMessagingMessagesSmsMessageIdHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
  json: v.partial(
    v.object({
      topics: v.pipe(v.array(v.string()), v.description('List of Topic IDs.')),
      users: v.pipe(v.array(v.string()), v.description('List of User IDs.')),
      targets: v.pipe(v.array(v.string()), v.description('List of Targets IDs.')),
      content: v.pipe(v.string(), v.description('Email Content.')),
      draft: v.pipe(v.boolean(), v.description('Is message a draft')),
      scheduledAt: v.pipe(
        v.string(),
        v.description(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
      ),
    }),
  ),
  response: MessageSchema,
})

export const getMessagingMessagesMessageIdHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
  response: MessageSchema,
})

export const deleteMessagingMessagesMessageIdHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
})

export const getMessagingMessagesMessageIdLogsHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: LogListSchema,
})

export const getMessagingMessagesMessageIdTargetsHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: TargetListSchema,
})

export const getMessagingProvidersHandler = defineHandler({
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: ProviderListSchema,
})

export const postMessagingProvidersApnsHandler = defineHandler({
  json: v.object({
    providerId: v.pipe(
      v.string(),
      v.description(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Provider name.')),
    authKey: v.optional(v.pipe(v.string(), v.description('APNS authentication key.'))),
    authKeyId: v.optional(v.pipe(v.string(), v.description('APNS authentication key ID.'))),
    teamId: v.optional(v.pipe(v.string(), v.description('APNS team ID.'))),
    bundleId: v.optional(v.pipe(v.string(), v.description('APNS bundle ID.'))),
    sandbox: v.optional(v.pipe(v.boolean(), v.description('Use APNS sandbox environment.'))),
    enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersApnsProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Provider name.')),
      enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
      authKey: v.pipe(v.string(), v.description('APNS authentication key.')),
      authKeyId: v.pipe(v.string(), v.description('APNS authentication key ID.')),
      teamId: v.pipe(v.string(), v.description('APNS team ID.')),
      bundleId: v.pipe(v.string(), v.description('APNS bundle ID.')),
      sandbox: v.pipe(v.boolean(), v.description('Use APNS sandbox environment.')),
    }),
  ),
  response: ProviderSchema,
})

export const postMessagingProvidersFcmHandler = defineHandler({
  json: v.object({
    providerId: v.pipe(
      v.string(),
      v.description(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Provider name.')),
    serviceAccountJSON: v.optional(
      v.pipe(v.object({}), v.description('FCM service account JSON.')),
    ),
    enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersFcmProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Provider name.')),
      enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
      serviceAccountJSON: v.pipe(v.object({}), v.description('FCM service account JSON.')),
    }),
  ),
  response: ProviderSchema,
})

export const postMessagingProvidersMailgunHandler = defineHandler({
  json: v.object({
    providerId: v.pipe(
      v.string(),
      v.description(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Provider name.')),
    apiKey: v.optional(v.pipe(v.string(), v.description('Mailgun API Key.'))),
    domain: v.optional(v.pipe(v.string(), v.description('Mailgun Domain.'))),
    isEuRegion: v.optional(v.pipe(v.boolean(), v.description('Set as EU region.'))),
    fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
    fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
    replyToName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
        ),
      ),
    ),
    replyToEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
        ),
      ),
    ),
    enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersMailgunProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Provider name.')),
      apiKey: v.pipe(v.string(), v.description('Mailgun API Key.')),
      domain: v.pipe(v.string(), v.description('Mailgun Domain.')),
      isEuRegion: v.pipe(v.boolean(), v.description('Set as EU region.')),
      enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
      fromName: v.pipe(v.string(), v.description('Sender Name.')),
      fromEmail: v.pipe(v.string(), v.description('Sender email address.')),
      replyToName: v.pipe(
        v.string(),
        v.description('Name set in the reply to field for the mail. Default value is sender name.'),
      ),
      replyToEmail: v.pipe(
        v.string(),
        v.description(
          'Email set in the reply to field for the mail. Default value is sender email.',
        ),
      ),
    }),
  ),
  response: ProviderSchema,
})

export const postMessagingProvidersMsg91Handler = defineHandler({
  json: v.object({
    providerId: v.pipe(
      v.string(),
      v.description(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Provider name.')),
    templateId: v.optional(v.pipe(v.string(), v.description('Msg91 template ID'))),
    senderId: v.optional(v.pipe(v.string(), v.description('Msg91 sender ID.'))),
    authKey: v.optional(v.pipe(v.string(), v.description('Msg91 auth key.'))),
    enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersMsg91ProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Provider name.')),
      enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
      templateId: v.pipe(v.string(), v.description('Msg91 template ID.')),
      senderId: v.pipe(v.string(), v.description('Msg91 sender ID.')),
      authKey: v.pipe(v.string(), v.description('Msg91 auth key.')),
    }),
  ),
  response: ProviderSchema,
})

export const postMessagingProvidersSendgridHandler = defineHandler({
  json: v.object({
    providerId: v.pipe(
      v.string(),
      v.description(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Provider name.')),
    apiKey: v.optional(v.pipe(v.string(), v.description('Sendgrid API key.'))),
    fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
    fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
    replyToName: v.optional(
      v.pipe(
        v.string(),
        v.description('Name set in the reply to field for the mail. Default value is sender name.'),
      ),
    ),
    replyToEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Email set in the reply to field for the mail. Default value is sender email.',
        ),
      ),
    ),
    enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersSendgridProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Provider name.')),
      enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
      apiKey: v.pipe(v.string(), v.description('Sendgrid API key.')),
      fromName: v.pipe(v.string(), v.description('Sender Name.')),
      fromEmail: v.pipe(v.string(), v.description('Sender email address.')),
      replyToName: v.pipe(
        v.string(),
        v.description('Name set in the Reply To field for the mail. Default value is Sender Name.'),
      ),
      replyToEmail: v.pipe(
        v.string(),
        v.description(
          'Email set in the Reply To field for the mail. Default value is Sender Email.',
        ),
      ),
    }),
  ),
  response: ProviderSchema,
})

export const postMessagingProvidersSmtpHandler = defineHandler({
  json: v.object({
    providerId: v.pipe(
      v.string(),
      v.description(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Provider name.')),
    host: v.pipe(
      v.string(),
      v.description(
        'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
      ),
    ),
    port: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('The default SMTP server port.')),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Authentication username.'))),
    password: v.optional(v.pipe(v.string(), v.description('Authentication password.'))),
    encryption: v.optional(
      v.pipe(
        v.picklist(['none', 'ssl', 'tls']),
        v.description("Encryption type. Can be omitted, 'ssl', or 'tls'"),
      ),
    ),
    autoTLS: v.optional(v.pipe(v.boolean(), v.description('Enable SMTP AutoTLS feature.'))),
    mailer: v.optional(
      v.pipe(v.string(), v.description('The value to use for the X-Mailer header.')),
    ),
    fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
    fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
    replyToName: v.optional(
      v.pipe(
        v.string(),
        v.description('Name set in the reply to field for the mail. Default value is sender name.'),
      ),
    ),
    replyToEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Email set in the reply to field for the mail. Default value is sender email.',
        ),
      ),
    ),
    enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersSmtpProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Provider name.')),
      host: v.pipe(
        v.string(),
        v.description(
          'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
        ),
      ),
      port: v.pipe(v.pipe(v.number(), v.integer()), v.description('SMTP port.')),
      username: v.pipe(v.string(), v.description('Authentication username.')),
      password: v.pipe(v.string(), v.description('Authentication password.')),
      encryption: v.pipe(
        v.picklist(['none', 'ssl', 'tls']),
        v.description("Encryption type. Can be 'ssl' or 'tls'"),
      ),
      autoTLS: v.pipe(v.boolean(), v.description('Enable SMTP AutoTLS feature.')),
      mailer: v.pipe(v.string(), v.description('The value to use for the X-Mailer header.')),
      fromName: v.pipe(v.string(), v.description('Sender Name.')),
      fromEmail: v.pipe(v.string(), v.description('Sender email address.')),
      replyToName: v.pipe(
        v.string(),
        v.description('Name set in the Reply To field for the mail. Default value is Sender Name.'),
      ),
      replyToEmail: v.pipe(
        v.string(),
        v.description(
          'Email set in the Reply To field for the mail. Default value is Sender Email.',
        ),
      ),
      enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
    }),
  ),
  response: ProviderSchema,
})

export const postMessagingProvidersTelesignHandler = defineHandler({
  json: v.object({
    providerId: v.pipe(
      v.string(),
      v.description(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Provider name.')),
    from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
      ),
    ),
    customerId: v.optional(v.pipe(v.string(), v.description('Telesign customer ID.'))),
    apiKey: v.optional(v.pipe(v.string(), v.description('Telesign API key.'))),
    enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersTelesignProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Provider name.')),
      enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
      customerId: v.pipe(v.string(), v.description('Telesign customer ID.')),
      apiKey: v.pipe(v.string(), v.description('Telesign API key.')),
      from: v.pipe(v.string(), v.description('Sender number.')),
    }),
  ),
  response: ProviderSchema,
})

export const postMessagingProvidersTextmagicHandler = defineHandler({
  json: v.object({
    providerId: v.pipe(
      v.string(),
      v.description(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Provider name.')),
    from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Textmagic username.'))),
    apiKey: v.optional(v.pipe(v.string(), v.description('Textmagic apiKey.'))),
    enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersTextmagicProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Provider name.')),
      enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
      username: v.pipe(v.string(), v.description('Textmagic username.')),
      apiKey: v.pipe(v.string(), v.description('Textmagic apiKey.')),
      from: v.pipe(v.string(), v.description('Sender number.')),
    }),
  ),
  response: ProviderSchema,
})

export const postMessagingProvidersTwilioHandler = defineHandler({
  json: v.object({
    providerId: v.pipe(
      v.string(),
      v.description(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Provider name.')),
    from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
      ),
    ),
    accountSid: v.optional(v.pipe(v.string(), v.description('Twilio account secret ID.'))),
    authToken: v.optional(v.pipe(v.string(), v.description('Twilio authentication token.'))),
    enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersTwilioProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Provider name.')),
      enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
      accountSid: v.pipe(v.string(), v.description('Twilio account secret ID.')),
      authToken: v.pipe(v.string(), v.description('Twilio authentication token.')),
      from: v.pipe(v.string(), v.description('Sender number.')),
    }),
  ),
  response: ProviderSchema,
})

export const postMessagingProvidersVonageHandler = defineHandler({
  json: v.object({
    providerId: v.pipe(
      v.string(),
      v.description(
        "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Provider name.')),
    from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
      ),
    ),
    apiKey: v.optional(v.pipe(v.string(), v.description('Vonage API key.'))),
    apiSecret: v.optional(v.pipe(v.string(), v.description('Vonage API secret.'))),
    enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
  }),
  response: ProviderSchema,
})

export const patchMessagingProvidersVonageProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Provider name.')),
      enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
      apiKey: v.pipe(v.string(), v.description('Vonage API key.')),
      apiSecret: v.pipe(v.string(), v.description('Vonage API secret.')),
      from: v.pipe(v.string(), v.description('Sender number.')),
    }),
  ),
  response: ProviderSchema,
})

export const getMessagingProvidersProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  response: ProviderSchema,
})

export const deleteMessagingProvidersProviderIdHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
})

export const getMessagingProvidersProviderIdLogsHandler = defineHandler({
  param: v.object({ providerId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: LogListSchema,
})

export const getMessagingSubscribersSubscriberIdLogsHandler = defineHandler({
  param: v.object({ subscriberId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: LogListSchema,
})

export const getMessagingTopicsHandler = defineHandler({
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: TopicListSchema,
})

export const postMessagingTopicsHandler = defineHandler({
  json: v.object({
    topicId: v.pipe(
      v.string(),
      v.description('Topic ID. Choose a custom Topic ID or a new Topic ID.'),
    ),
    name: v.pipe(v.string(), v.description('Topic Name.')),
    subscribe: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        ),
      ),
    ),
  }),
  response: TopicSchema,
})

export const getMessagingTopicsTopicIdHandler = defineHandler({
  param: v.object({ topicId: v.string() }),
  response: TopicSchema,
})

export const deleteMessagingTopicsTopicIdHandler = defineHandler({
  param: v.object({ topicId: v.string() }),
})

export const patchMessagingTopicsTopicIdHandler = defineHandler({
  param: v.object({ topicId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Topic Name.')),
      subscribe: v.pipe(
        v.array(v.string()),
        v.description(
          'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        ),
      ),
    }),
  ),
  response: TopicSchema,
})

export const getMessagingTopicsTopicIdLogsHandler = defineHandler({
  param: v.object({ topicId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: LogListSchema,
})

export const getMessagingTopicsTopicIdSubscribersHandler = defineHandler({
  param: v.object({ topicId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: SubscriberListSchema,
})

export const postMessagingTopicsTopicIdSubscribersHandler = defineHandler({
  param: v.object({ topicId: v.string() }),
  json: v.object({
    subscriberId: v.pipe(
      v.string(),
      v.description('Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.'),
    ),
    targetId: v.pipe(
      v.string(),
      v.description('Target ID. The target ID to link to the specified Topic ID.'),
    ),
  }),
  response: SubscriberSchema,
})

export const getMessagingTopicsTopicIdSubscribersSubscriberIdHandler = defineHandler({
  param: v.object({ topicId: v.string(), subscriberId: v.string() }),
  response: SubscriberSchema,
})

export const deleteMessagingTopicsTopicIdSubscribersSubscriberIdHandler = defineHandler({
  param: v.object({ topicId: v.string(), subscriberId: v.string() }),
})

export const getSitesHandler = defineHandler({
  query: v.object({ queries: v.optional(v.string()), search: v.optional(v.string(), '') }),
  response: SiteListSchema,
})

export const postSitesHandler = defineHandler({
  json: v.object({
    siteId: v.pipe(
      v.string(),
      v.description(
        "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Site name. Max length: 128 chars.')),
    framework: v.pipe(
      v.picklist([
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
      ]),
      v.description('Sites framework.'),
    ),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
        ),
      ),
    ),
    logging: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
        ),
      ),
    ),
    timeout: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Maximum request time in seconds.')),
    ),
    installCommand: v.optional(v.pipe(v.string(), v.description('Install Command.'))),
    buildCommand: v.optional(v.pipe(v.string(), v.description('Build Command.'))),
    outputDirectory: v.optional(v.pipe(v.string(), v.description('Output Directory for site.'))),
    buildRuntime: v.pipe(
      v.picklist([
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
      ]),
      v.description('Runtime to use during build step.'),
    ),
    adapter: v.optional(
      v.pipe(
        v.picklist(['static', 'ssr']),
        v.description(
          'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
        ),
      ),
    ),
    installationId: v.optional(
      v.pipe(
        v.string(),
        v.description('Appwrite Installation ID for VCS (Version Control System) deployment.'),
      ),
    ),
    fallbackFile: v.optional(
      v.pipe(v.string(), v.description('Fallback file for single page application sites.')),
    ),
    providerRepositoryId: v.optional(
      v.pipe(v.string(), v.description('Repository ID of the repo linked to the site.')),
    ),
    providerBranch: v.optional(
      v.pipe(v.string(), v.description('Production branch for the repo linked to the site.')),
    ),
    providerSilentMode: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
        ),
      ),
    ),
    providerRootDirectory: v.optional(
      v.pipe(v.string(), v.description('Path to site code in the linked repo.')),
    ),
    specification: v.optional(
      v.pipe(v.string(), v.description('Framework specification for the site and builds.')),
    ),
  }),
  response: SiteSchema,
})

export const getSitesFrameworksHandler = defineHandler({ response: FrameworkListSchema })

export const getSitesSpecificationsHandler = defineHandler({ response: SpecificationListSchema })

export const getSitesSiteIdHandler = defineHandler({
  param: v.object({ siteId: v.string() }),
  response: SiteSchema,
})

export const putSitesSiteIdHandler = defineHandler({
  param: v.object({ siteId: v.string() }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Site name. Max length: 128 chars.')),
    framework: v.pipe(
      v.picklist([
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
      ]),
      v.description('Sites framework.'),
    ),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
        ),
      ),
    ),
    logging: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
        ),
      ),
    ),
    timeout: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Maximum request time in seconds.')),
    ),
    installCommand: v.optional(v.pipe(v.string(), v.description('Install Command.'))),
    buildCommand: v.optional(v.pipe(v.string(), v.description('Build Command.'))),
    outputDirectory: v.optional(v.pipe(v.string(), v.description('Output Directory for site.'))),
    buildRuntime: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('Runtime to use during build step.'),
      ),
    ),
    adapter: v.optional(
      v.pipe(
        v.picklist(['static', 'ssr']),
        v.description(
          'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
        ),
      ),
    ),
    fallbackFile: v.optional(
      v.pipe(v.string(), v.description('Fallback file for single page application sites.')),
    ),
    installationId: v.optional(
      v.pipe(
        v.string(),
        v.description('Appwrite Installation ID for VCS (Version Control System) deployment.'),
      ),
    ),
    providerRepositoryId: v.optional(
      v.pipe(v.string(), v.description('Repository ID of the repo linked to the site.')),
    ),
    providerBranch: v.optional(
      v.pipe(v.string(), v.description('Production branch for the repo linked to the site.')),
    ),
    providerSilentMode: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
        ),
      ),
    ),
    providerRootDirectory: v.optional(
      v.pipe(v.string(), v.description('Path to site code in the linked repo.')),
    ),
    specification: v.optional(
      v.pipe(v.string(), v.description('Framework specification for the site and builds.')),
    ),
  }),
  response: SiteSchema,
})

export const deleteSitesSiteIdHandler = defineHandler({ param: v.object({ siteId: v.string() }) })

export const patchSitesSiteIdDeploymentHandler = defineHandler({
  param: v.object({ siteId: v.string() }),
  json: v.object({ deploymentId: v.pipe(v.string(), v.description('Deployment ID.')) }),
  response: SiteSchema,
})

export const getSitesSiteIdDeploymentsHandler = defineHandler({
  param: v.object({ siteId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: DeploymentListSchema,
})

export const postSitesSiteIdDeploymentsHandler = defineHandler({
  param: v.object({ siteId: v.string() }),
  form: v.object({
    installCommand: v.optional(v.pipe(v.string(), v.description('Install Commands.'))),
    buildCommand: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
    outputDirectory: v.optional(v.pipe(v.string(), v.description('Output Directory.'))),
    code: v.pipe(
      v.string(),
      v.description(
        'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
      ),
    ),
    activate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description('Automatically activate the deployment when it is finished building.'),
    ),
  }),
  response: DeploymentSchema,
})

export const postSitesSiteIdDeploymentsDuplicateHandler = defineHandler({
  param: v.object({ siteId: v.string() }),
  json: v.object({ deploymentId: v.pipe(v.string(), v.description('Deployment ID.')) }),
  response: DeploymentSchema,
})

export const postSitesSiteIdDeploymentsTemplateHandler = defineHandler({
  param: v.object({ siteId: v.string() }),
  json: v.object({
    repository: v.pipe(v.string(), v.description('Repository name of the template.')),
    owner: v.pipe(v.string(), v.description('The name of the owner of the template.')),
    rootDirectory: v.pipe(v.string(), v.description('Path to site code in the template repo.')),
    version: v.pipe(
      v.string(),
      v.description('Version (tag) for the repo linked to the site template.'),
    ),
    activate: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Automatically activate the deployment when it is finished building.'),
      ),
    ),
  }),
  response: DeploymentSchema,
})

export const postSitesSiteIdDeploymentsVcsHandler = defineHandler({
  param: v.object({ siteId: v.string() }),
  json: v.object({
    type: v.pipe(
      v.picklist(['branch', 'commit', 'tag']),
      v.description('Type of reference passed. Allowed values are: branch, commit'),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
      ),
    ),
    activate: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Automatically activate the deployment when it is finished building.'),
      ),
    ),
  }),
  response: DeploymentSchema,
})

export const getSitesSiteIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ siteId: v.string(), deploymentId: v.string() }),
  response: DeploymentSchema,
})

export const deleteSitesSiteIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ siteId: v.string(), deploymentId: v.string() }),
})

export const getSitesSiteIdDeploymentsDeploymentIdDownloadHandler = defineHandler({
  param: v.object({ siteId: v.string(), deploymentId: v.string() }),
  query: v.object({ type: v.optional(v.picklist(['source', 'output']), 'source') }),
})

export const patchSitesSiteIdDeploymentsDeploymentIdStatusHandler = defineHandler({
  param: v.object({ siteId: v.string(), deploymentId: v.string() }),
  response: DeploymentSchema,
})

export const getSitesSiteIdLogsHandler = defineHandler({
  param: v.object({ siteId: v.string() }),
  query: v.partial(v.object({ queries: v.string() })),
  response: ExecutionListSchema,
})

export const getSitesSiteIdLogsLogIdHandler = defineHandler({
  param: v.object({ siteId: v.string(), logId: v.string() }),
  response: ExecutionSchema,
})

export const deleteSitesSiteIdLogsLogIdHandler = defineHandler({
  param: v.object({ siteId: v.string(), logId: v.string() }),
})

export const getSitesSiteIdVariablesHandler = defineHandler({
  param: v.object({ siteId: v.string() }),
  response: VariableListSchema,
})

export const postSitesSiteIdVariablesHandler = defineHandler({
  param: v.object({ siteId: v.string() }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
    value: v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
    secret: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
        ),
      ),
    ),
  }),
  response: VariableSchema,
})

export const getSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: v.object({ siteId: v.string(), variableId: v.string() }),
  response: VariableSchema,
})

export const putSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: v.object({ siteId: v.string(), variableId: v.string() }),
  json: v.object({
    key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
    value: v.optional(v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.'))),
    secret: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
        ),
      ),
    ),
  }),
  response: VariableSchema,
})

export const deleteSitesSiteIdVariablesVariableIdHandler = defineHandler({
  param: v.object({ siteId: v.string(), variableId: v.string() }),
})

export const getStorageBucketsHandler = defineHandler({
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: BucketListSchema,
})

export const postStorageBucketsHandler = defineHandler({
  json: v.object({
    bucketId: v.pipe(
      v.string(),
      v.description(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Bucket name')),
    permissions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      ),
    ),
    fileSecurity: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      ),
    ),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
        ),
      ),
    ),
    maximumFileSize: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum file size allowed in bytes. Maximum allowed value is 30MB.'),
      ),
    ),
    allowedFileExtensions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
        ),
      ),
    ),
    compression: v.optional(
      v.pipe(
        v.picklist(['none', 'gzip', 'zstd']),
        v.description(
          "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
        ),
      ),
    ),
    encryption: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
        ),
      ),
    ),
    antivirus: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
        ),
      ),
    ),
  }),
  response: BucketSchema,
})

export const getStorageBucketsBucketIdHandler = defineHandler({
  param: v.object({ bucketId: v.string() }),
  response: BucketSchema,
})

export const putStorageBucketsBucketIdHandler = defineHandler({
  param: v.object({ bucketId: v.string() }),
  json: v.object({
    name: v.pipe(v.string(), v.description('Bucket name')),
    permissions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      ),
    ),
    fileSecurity: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      ),
    ),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
        ),
      ),
    ),
    maximumFileSize: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum file size allowed in bytes. Maximum allowed value is 30MB.'),
      ),
    ),
    allowedFileExtensions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
        ),
      ),
    ),
    compression: v.optional(
      v.pipe(
        v.picklist(['none', 'gzip', 'zstd']),
        v.description(
          "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
        ),
      ),
    ),
    encryption: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
        ),
      ),
    ),
    antivirus: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
        ),
      ),
    ),
  }),
  response: BucketSchema,
})

export const deleteStorageBucketsBucketIdHandler = defineHandler({
  param: v.object({ bucketId: v.string() }),
})

export const getStorageBucketsBucketIdFilesHandler = defineHandler({
  param: v.object({ bucketId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: FileListSchema,
})

export const postStorageBucketsBucketIdFilesHandler = defineHandler({
  param: v.object({ bucketId: v.string() }),
  form: v.object({
    fileId: v.pipe(
      v.string(),
      v.description(
        "File ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    file: v.pipe(
      v.string(),
      v.description(
        'Binary file. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).',
      ),
    ),
    permissions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'An array of permission strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      ),
    ),
  }),
  response: FileSchema,
})

export const getStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: v.object({ bucketId: v.string(), fileId: v.string() }),
  response: FileSchema,
})

export const putStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: v.object({ bucketId: v.string(), fileId: v.string() }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the file')),
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      ),
    }),
  ),
  response: FileSchema,
})

export const deleteStorageBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: v.object({ bucketId: v.string(), fileId: v.string() }),
})

export const getStorageBucketsBucketIdFilesFileIdDownloadHandler = defineHandler({
  param: v.object({ bucketId: v.string(), fileId: v.string() }),
  query: v.object({ token: v.optional(v.string(), '') }),
})

export const getStorageBucketsBucketIdFilesFileIdPreviewHandler = defineHandler({
  param: v.object({ bucketId: v.string(), fileId: v.string() }),
  query: v.object({
    width: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    height: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    gravity: v.optional(
      v.picklist([
        'center',
        'top-left',
        'top',
        'top-right',
        'left',
        'right',
        'bottom-left',
        'bottom',
        'bottom-right',
      ]),
      'center',
    ),
    quality: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    borderWidth: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    borderColor: v.optional(v.string(), ''),
    borderRadius: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    opacity: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    rotation: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    background: v.optional(v.string(), ''),
    output: v.optional(v.picklist(['jpg', 'jpeg', 'png', 'webp', 'heic', 'avif', 'gif'])),
    token: v.optional(v.string(), ''),
  }),
})

export const getStorageBucketsBucketIdFilesFileIdViewHandler = defineHandler({
  param: v.object({ bucketId: v.string(), fileId: v.string() }),
  query: v.object({ token: v.optional(v.string(), '') }),
})

export const getTeamsHandler = defineHandler({
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: TeamListSchema,
})

export const postTeamsHandler = defineHandler({
  json: v.object({
    teamId: v.pipe(
      v.string(),
      v.description(
        "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    name: v.pipe(v.string(), v.description('Team name. Max length: 128 chars.')),
    roles: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
        ),
      ),
    ),
  }),
  response: TeamSchema,
})

export const getTeamsTeamIdHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: TeamSchema,
})

export const putTeamsTeamIdHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: v.object({
    name: v.pipe(v.string(), v.description('New team name. Max length: 128 chars.')),
  }),
  response: TeamSchema,
})

export const deleteTeamsTeamIdHandler = defineHandler({ param: v.object({ teamId: v.string() }) })

export const getTeamsTeamIdMembershipsHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: MembershipListSchema,
})

export const postTeamsTeamIdMembershipsHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: v.object({
    email: v.optional(v.pipe(v.string(), v.description('Email of the new team member.'))),
    userId: v.optional(v.pipe(v.string(), v.description('ID of the user to be added to a team.'))),
    phone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
      ),
    ),
    roles: v.pipe(
      v.array(v.string()),
      v.description(
        'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('Name of the new team member. Max length: 128 chars.')),
    ),
  }),
  response: MembershipSchema,
})

export const getTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: v.object({ teamId: v.string(), membershipId: v.string() }),
  response: MembershipSchema,
})

export const deleteTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: v.object({ teamId: v.string(), membershipId: v.string() }),
})

export const patchTeamsTeamIdMembershipsMembershipIdHandler = defineHandler({
  param: v.object({ teamId: v.string(), membershipId: v.string() }),
  json: v.object({
    roles: v.pipe(
      v.array(v.string()),
      v.description(
        "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
      ),
    ),
  }),
  response: MembershipSchema,
})

export const patchTeamsTeamIdMembershipsMembershipIdStatusHandler = defineHandler({
  param: v.object({ teamId: v.string(), membershipId: v.string() }),
  json: v.object({
    userId: v.pipe(v.string(), v.description('User ID.')),
    secret: v.pipe(v.string(), v.description('Secret key.')),
  }),
  response: MembershipSchema,
})

export const getTeamsTeamIdPrefsHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  response: PreferencesSchema,
})

export const putTeamsTeamIdPrefsHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: v.object({ prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')) }),
  response: PreferencesSchema,
})

export const getTokensBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: v.object({ bucketId: v.string(), fileId: v.string() }),
  query: v.partial(v.object({ queries: v.string() })),
  response: ResourceTokenListSchema,
})

export const postTokensBucketsBucketIdFilesFileIdHandler = defineHandler({
  param: v.object({ bucketId: v.string(), fileId: v.string() }),
  json: v.partial(v.object({ expire: v.pipe(v.string(), v.description('Token expiry date')) })),
  response: ResourceTokenSchema,
})

export const getTokensTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.string() }),
  response: ResourceTokenSchema,
})

export const deleteTokensTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.string() }),
})

export const patchTokensTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.string() }),
  json: v.partial(
    v.object({ expire: v.pipe(v.string(), v.description('File token expiry date')) }),
  ),
  response: ResourceTokenSchema,
})

export const getUsersHandler = defineHandler({
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: UserListSchema,
})

export const postUsersHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    email: v.optional(v.pipe(v.string(), v.description('User email.'))),
    phone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
      ),
    ),
    password: v.optional(
      v.pipe(v.string(), v.description('Plain text user password. Must be at least 8 chars.')),
    ),
    name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
  }),
  response: UserSchema,
})

export const postUsersArgon2Handler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    email: v.pipe(v.string(), v.description('User email.')),
    password: v.pipe(v.string(), v.description('User password hashed using Argon2.')),
    name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
  }),
  response: UserSchema,
})

export const postUsersBcryptHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    email: v.pipe(v.string(), v.description('User email.')),
    password: v.pipe(v.string(), v.description('User password hashed using Bcrypt.')),
    name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
  }),
  response: UserSchema,
})

export const getUsersIdentitiesHandler = defineHandler({
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: IdentityListSchema,
})

export const deleteUsersIdentitiesIdentityIdHandler = defineHandler({
  param: v.object({ identityId: v.string() }),
})

export const postUsersMd5Handler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    email: v.pipe(v.string(), v.description('User email.')),
    password: v.pipe(v.string(), v.description('User password hashed using MD5.')),
    name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
  }),
  response: UserSchema,
})

export const postUsersPhpassHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    email: v.pipe(v.string(), v.description('User email.')),
    password: v.pipe(v.string(), v.description('User password hashed using PHPass.')),
    name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
  }),
  response: UserSchema,
})

export const postUsersScryptHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    email: v.pipe(v.string(), v.description('User email.')),
    password: v.pipe(v.string(), v.description('User password hashed using Scrypt.')),
    passwordSalt: v.pipe(v.string(), v.description('Optional salt used to hash password.')),
    passwordCpu: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Optional CPU cost used to hash password.'),
    ),
    passwordMemory: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Optional memory cost used to hash password.'),
    ),
    passwordParallel: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Optional parallelization cost used to hash password.'),
    ),
    passwordLength: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Optional hash length used to hash password.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
  }),
  response: UserSchema,
})

export const postUsersScryptModifiedHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    email: v.pipe(v.string(), v.description('User email.')),
    password: v.pipe(v.string(), v.description('User password hashed using Scrypt Modified.')),
    passwordSalt: v.pipe(v.string(), v.description('Salt used to hash password.')),
    passwordSaltSeparator: v.pipe(
      v.string(),
      v.description('Salt separator used to hash password.'),
    ),
    passwordSignerKey: v.pipe(v.string(), v.description('Signer key used to hash password.')),
    name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
  }),
  response: UserSchema,
})

export const postUsersShaHandler = defineHandler({
  json: v.object({
    userId: v.pipe(
      v.string(),
      v.description(
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    email: v.pipe(v.string(), v.description('User email.')),
    password: v.pipe(v.string(), v.description('User password hashed using SHA.')),
    passwordVersion: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
        ),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
  }),
  response: UserSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: UserSchema,
})

export const deleteUsersUserIdHandler = defineHandler({ param: v.object({ userId: v.string() }) })

export const patchUsersUserIdEmailHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.object({ email: v.pipe(v.string(), v.description('User email.')) }),
  response: UserSchema,
})

export const postUsersUserIdJwtsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.partial(
    v.object({
      sessionId: v.pipe(
        v.string(),
        v.description(
          "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
        ),
      ),
      duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
        ),
      ),
    }),
  ),
  response: JwtSchema,
})

export const putUsersUserIdLabelsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.object({
    labels: v.pipe(
      v.array(v.string()),
      v.description(
        'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
      ),
    ),
  }),
  response: UserSchema,
})

export const getUsersUserIdLogsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: LogListSchema,
})

export const getUsersUserIdMembershipsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
    search: v.optional(v.string(), ''),
  }),
  response: MembershipListSchema,
})

export const patchUsersUserIdMfaHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.object({ mfa: v.pipe(v.boolean(), v.description('Enable or disable MFA.')) }),
  response: UserSchema,
})

export const deleteUsersUserIdMfaAuthenticatorsTypeHandler = defineHandler({
  param: v.object({ userId: v.string(), type: v.literal('totp') }),
})

export const getUsersUserIdMfaFactorsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: MfaFactorsSchema,
})

export const getUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: MfaRecoveryCodesSchema,
})

export const putUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: MfaRecoveryCodesSchema,
})

export const patchUsersUserIdMfaRecoveryCodesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: MfaRecoveryCodesSchema,
})

export const patchUsersUserIdNameHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.object({ name: v.pipe(v.string(), v.description('User name. Max length: 128 chars.')) }),
  response: UserSchema,
})

export const patchUsersUserIdPasswordHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.object({
    password: v.pipe(v.string(), v.description('New user password. Must be at least 8 chars.')),
  }),
  response: UserSchema,
})

export const patchUsersUserIdPhoneHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.object({ number: v.pipe(v.string(), v.description('User phone number.')) }),
  response: UserSchema,
})

export const getUsersUserIdPrefsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: PreferencesSchema,
})

export const patchUsersUserIdPrefsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.object({ prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')) }),
  response: PreferencesSchema,
})

export const getUsersUserIdSessionsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: SessionListSchema,
})

export const postUsersUserIdSessionsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: SessionSchema,
})

export const deleteUsersUserIdSessionsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const deleteUsersUserIdSessionsSessionIdHandler = defineHandler({
  param: v.object({ userId: v.string(), sessionId: v.string() }),
})

export const patchUsersUserIdStatusHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.object({
    status: v.pipe(
      v.boolean(),
      v.description(
        'User Status. To activate the user pass `true` and to block the user pass `false`.',
      ),
    ),
  }),
  response: UserSchema,
})

export const getUsersUserIdTargetsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({
    queries: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      [],
    ),
  }),
  response: TargetListSchema,
})

export const postUsersUserIdTargetsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.object({
    targetId: v.pipe(
      v.string(),
      v.description(
        "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
    ),
    providerType: v.pipe(
      v.picklist(['email', 'sms', 'push']),
      v.description(
        'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
      ),
    ),
    identifier: v.pipe(
      v.string(),
      v.description('The target identifier (token, email, phone etc.)'),
    ),
    providerId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
        ),
      ),
    ),
  }),
  response: TargetSchema,
})

export const getUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: v.object({ userId: v.string(), targetId: v.string() }),
  response: TargetSchema,
})

export const deleteUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: v.object({ userId: v.string(), targetId: v.string() }),
})

export const patchUsersUserIdTargetsTargetIdHandler = defineHandler({
  param: v.object({ userId: v.string(), targetId: v.string() }),
  json: v.partial(
    v.object({
      identifier: v.pipe(
        v.string(),
        v.description('The target identifier (token, email, phone etc.)'),
      ),
      providerId: v.pipe(
        v.string(),
        v.description(
          'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
        ),
      ),
    }),
  ),
  response: TargetSchema,
})

export const postUsersUserIdTokensHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.partial(
    v.object({
      length: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Token length in characters. The default length is 6 characters'),
      ),
      expire: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Token expiration period in seconds. The default expiration is 15 minutes.'),
      ),
    }),
  ),
  response: TokenSchema,
})

export const patchUsersUserIdVerificationHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.object({
    emailVerification: v.pipe(v.boolean(), v.description('User email verification status.')),
  }),
  response: UserSchema,
})

export const patchUsersUserIdVerificationPhoneHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.object({
    phoneVerification: v.pipe(v.boolean(), v.description('User phone verification status.')),
  }),
  response: UserSchema,
})
