import * as v from 'valibot'

export const AnySchema = v.pipe(
  v.pipe(v.any(), v.description('Any'), v.metadata({ examples: [[]] })),
  v.metadata({ ref: 'any' }),
)

export type Any = v.InferOutput<typeof AnySchema>

export const ErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const DocumentSchema = v.pipe(
  v.pipe(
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
      $databaseId: v.pipe(
        v.string(),
        v.description('Database ID.'),
        v.metadata({ readOnly: true }),
      ),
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
  ),
  v.metadata({ ref: 'document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of documents documents that matched your query.'),
      ),
      documents: v.pipe(v.array(DocumentSchema), v.description('List of documents.')),
    }),
    v.description('Documents List'),
    v.metadata({ examples: [{ total: 5, documents: '' }] }),
  ),
  v.metadata({ ref: 'documentList' }),
)

export type DocumentList = v.InferOutput<typeof DocumentListSchema>

export const AttributeBooleanSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'attributeBoolean' }),
)

export type AttributeBoolean = v.InferOutput<typeof AttributeBooleanSchema>

export const AttributeIntegerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'attributeInteger' }),
)

export type AttributeInteger = v.InferOutput<typeof AttributeIntegerSchema>

export const AttributeFloatSchema = v.pipe(
  v.pipe(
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
          v.nullable(v.number()),
          v.description('Minimum value to enforce for new documents.'),
        ),
      ),
      max: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('Maximum value to enforce for new documents.'),
        ),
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
  ),
  v.metadata({ ref: 'attributeFloat' }),
)

export type AttributeFloat = v.InferOutput<typeof AttributeFloatSchema>

export const AttributeEmailSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'attributeEmail' }),
)

export type AttributeEmail = v.InferOutput<typeof AttributeEmailSchema>

export const AttributeEnumSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'attributeEnum' }),
)

export type AttributeEnum = v.InferOutput<typeof AttributeEnumSchema>

export const AttributeUrlSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'attributeUrl' }),
)

export type AttributeUrl = v.InferOutput<typeof AttributeUrlSchema>

export const AttributeIpSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'attributeIp' }),
)

export type AttributeIp = v.InferOutput<typeof AttributeIpSchema>

export const AttributeDatetimeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'attributeDatetime' }),
)

export type AttributeDatetime = v.InferOutput<typeof AttributeDatetimeSchema>

export const AttributeRelationshipSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'attributeRelationship' }),
)

export type AttributeRelationship = v.InferOutput<typeof AttributeRelationshipSchema>

export const AttributeStringSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'attributeString' }),
)

export type AttributeString = v.InferOutput<typeof AttributeStringSchema>

export const IndexSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'index' }),
)

export type Index = v.InferOutput<typeof IndexSchema>

export const CollectionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'collection' }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of collections documents that matched your query.'),
      ),
      collections: v.pipe(v.array(CollectionSchema), v.description('List of collections.')),
    }),
    v.description('Collections List'),
    v.metadata({ examples: [{ total: 5, collections: '' }] }),
  ),
  v.metadata({ ref: 'collectionList' }),
)

export type CollectionList = v.InferOutput<typeof CollectionListSchema>

export const DatabaseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'database' }),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const DatabaseListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of databases documents that matched your query.'),
      ),
      databases: v.pipe(v.array(DatabaseSchema), v.description('List of databases.')),
    }),
    v.description('Databases List'),
    v.metadata({ examples: [{ total: 5, databases: '' }] }),
  ),
  v.metadata({ ref: 'databaseList' }),
)

export type DatabaseList = v.InferOutput<typeof DatabaseListSchema>

export const IndexListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of indexes documents that matched your query.'),
      ),
      indexes: v.pipe(v.array(IndexSchema), v.description('List of indexes.')),
    }),
    v.description('Indexes List'),
    v.metadata({ examples: [{ total: 5, indexes: '' }] }),
  ),
  v.metadata({ ref: 'indexList' }),
)

export type IndexList = v.InferOutput<typeof IndexListSchema>

export const AlgoArgon2Schema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'algoArgon2' }),
)

export type AlgoArgon2 = v.InferOutput<typeof AlgoArgon2Schema>

export const AlgoScryptSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'algoScrypt' }),
)

export type AlgoScrypt = v.InferOutput<typeof AlgoScryptSchema>

export const AlgoScryptModifiedSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'algoScryptModified' }),
)

export type AlgoScryptModified = v.InferOutput<typeof AlgoScryptModifiedSchema>

export const AlgoBcryptSchema = v.pipe(
  v.pipe(
    v.object({ type: v.pipe(v.string(), v.description('Algo type.')) }),
    v.description('AlgoBcrypt'),
    v.metadata({ examples: [{ type: 'bcrypt' }] }),
  ),
  v.metadata({ ref: 'algoBcrypt' }),
)

export type AlgoBcrypt = v.InferOutput<typeof AlgoBcryptSchema>

export const AlgoPhpassSchema = v.pipe(
  v.pipe(
    v.object({ type: v.pipe(v.string(), v.description('Algo type.')) }),
    v.description('AlgoPHPass'),
    v.metadata({ examples: [{ type: 'phpass' }] }),
  ),
  v.metadata({ ref: 'algoPhpass' }),
)

export type AlgoPhpass = v.InferOutput<typeof AlgoPhpassSchema>

export const AlgoShaSchema = v.pipe(
  v.pipe(
    v.object({ type: v.pipe(v.string(), v.description('Algo type.')) }),
    v.description('AlgoSHA'),
    v.metadata({ examples: [{ type: 'sha' }] }),
  ),
  v.metadata({ ref: 'algoSha' }),
)

export type AlgoSha = v.InferOutput<typeof AlgoShaSchema>

export const AlgoMd5Schema = v.pipe(
  v.pipe(
    v.object({ type: v.pipe(v.string(), v.description('Algo type.')) }),
    v.description('AlgoMD5'),
    v.metadata({ examples: [{ type: 'md5' }] }),
  ),
  v.metadata({ ref: 'algoMd5' }),
)

export type AlgoMd5 = v.InferOutput<typeof AlgoMd5Schema>

export const PreferencesSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description('Preferences'),
    v.metadata({ examples: [{ language: 'en', timezone: 'UTC', darkTheme: true }] }),
  ),
  v.metadata({ ref: 'preferences' }),
)

export type Preferences = v.InferOutput<typeof PreferencesSchema>

export const TargetSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'target' }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.object({
      $id: v.pipe(v.string(), v.description('User ID.')),
      $createdAt: v.pipe(v.string(), v.description('User creation date in ISO 8601 format.')),
      $updatedAt: v.pipe(v.string(), v.description('User update date in ISO 8601 format.')),
      name: v.pipe(v.string(), v.description('User name.')),
      password: v.optional(v.pipe(v.nullable(v.string()), v.description('Hashed user password.'))),
      hash: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Password hashing algorithm.')),
      ),
      hashOptions: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description('Password hashing algorithm configuration.'),
        ),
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
  ),
  v.metadata({ ref: 'user' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of users documents that matched your query.'),
      ),
      users: v.pipe(v.array(UserSchema), v.description('List of users.')),
    }),
    v.description('Users List'),
    v.metadata({ examples: [{ total: 5, users: '' }] }),
  ),
  v.metadata({ ref: 'userList' }),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const SessionSchema = v.pipe(
  v.pipe(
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
      countryCode: v.pipe(
        v.string(),
        v.description('Country two-character ISO 3166-1 alpha code.'),
      ),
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
  ),
  v.metadata({ ref: 'session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const SessionListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of sessions documents that matched your query.'),
      ),
      sessions: v.pipe(v.array(SessionSchema), v.description('List of sessions.')),
    }),
    v.description('Sessions List'),
    v.metadata({ examples: [{ total: 5, sessions: '' }] }),
  ),
  v.metadata({ ref: 'sessionList' }),
)

export type SessionList = v.InferOutput<typeof SessionListSchema>

export const IdentitySchema = v.pipe(
  v.pipe(
    v.object({
      $id: v.pipe(v.string(), v.description('Identity ID.')),
      $createdAt: v.pipe(v.string(), v.description('Identity creation date in ISO 8601 format.')),
      $updatedAt: v.pipe(v.string(), v.description('Identity update date in ISO 8601 format.')),
      userId: v.pipe(v.string(), v.description('User ID.')),
      provider: v.pipe(v.string(), v.description('Identity Provider.')),
      providerUid: v.pipe(v.string(), v.description('ID of the User in the Identity Provider.')),
      providerEmail: v.pipe(
        v.string(),
        v.description('Email of the User in the Identity Provider.'),
      ),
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
  ),
  v.metadata({ ref: 'identity' }),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const IdentityListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of identities documents that matched your query.'),
      ),
      identities: v.pipe(v.array(IdentitySchema), v.description('List of identities.')),
    }),
    v.description('Identities List'),
    v.metadata({ examples: [{ total: 5, identities: '' }] }),
  ),
  v.metadata({ ref: 'identityList' }),
)

export type IdentityList = v.InferOutput<typeof IdentityListSchema>

export const LogSchema = v.pipe(
  v.pipe(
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
      countryCode: v.pipe(
        v.string(),
        v.description('Country two-character ISO 3166-1 alpha code.'),
      ),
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
  ),
  v.metadata({ ref: 'log' }),
)

export type Log = v.InferOutput<typeof LogSchema>

export const LogListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of logs documents that matched your query.'),
      ),
      logs: v.pipe(v.array(LogSchema), v.description('List of logs.')),
    }),
    v.description('Logs List'),
    v.metadata({ examples: [{ total: 5, logs: '' }] }),
  ),
  v.metadata({ ref: 'logList' }),
)

export type LogList = v.InferOutput<typeof LogListSchema>

export const FileSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'file' }),
)

export type File = v.InferOutput<typeof FileSchema>

export const FileListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of files documents that matched your query.'),
      ),
      files: v.pipe(v.array(FileSchema), v.description('List of files.')),
    }),
    v.description('Files List'),
    v.metadata({ examples: [{ total: 5, files: '' }] }),
  ),
  v.metadata({ ref: 'fileList' }),
)

export type FileList = v.InferOutput<typeof FileListSchema>

export const BucketSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'bucket' }),
)

export type Bucket = v.InferOutput<typeof BucketSchema>

export const BucketListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of buckets documents that matched your query.'),
      ),
      buckets: v.pipe(v.array(BucketSchema), v.description('List of buckets.')),
    }),
    v.description('Buckets List'),
    v.metadata({ examples: [{ total: 5, buckets: '' }] }),
  ),
  v.metadata({ ref: 'bucketList' }),
)

export type BucketList = v.InferOutput<typeof BucketListSchema>

export const ResourceTokenSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'resourceToken' }),
)

export type ResourceToken = v.InferOutput<typeof ResourceTokenSchema>

export const ResourceTokenListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of tokens documents that matched your query.'),
      ),
      tokens: v.pipe(v.array(ResourceTokenSchema), v.description('List of tokens.')),
    }),
    v.description('Resource Tokens List'),
    v.metadata({ examples: [{ total: 5, tokens: '' }] }),
  ),
  v.metadata({ ref: 'resourceTokenList' }),
)

export type ResourceTokenList = v.InferOutput<typeof ResourceTokenListSchema>

export const TeamSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'team' }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const TeamListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of teams documents that matched your query.'),
      ),
      teams: v.pipe(v.array(TeamSchema), v.description('List of teams.')),
    }),
    v.description('Teams List'),
    v.metadata({ examples: [{ total: 5, teams: '' }] }),
  ),
  v.metadata({ ref: 'teamList' }),
)

export type TeamList = v.InferOutput<typeof TeamListSchema>

export const MembershipSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'membership' }),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const MembershipListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of memberships documents that matched your query.'),
      ),
      memberships: v.pipe(v.array(MembershipSchema), v.description('List of memberships.')),
    }),
    v.description('Memberships List'),
    v.metadata({ examples: [{ total: 5, memberships: '' }] }),
  ),
  v.metadata({ ref: 'membershipList' }),
)

export type MembershipList = v.InferOutput<typeof MembershipListSchema>

export const VariableSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'variable' }),
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const SiteSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'site' }),
)

export type Site = v.InferOutput<typeof SiteSchema>

export const SiteListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of sites documents that matched your query.'),
      ),
      sites: v.pipe(v.array(SiteSchema), v.description('List of sites.')),
    }),
    v.description('Sites List'),
    v.metadata({ examples: [{ total: 5, sites: '' }] }),
  ),
  v.metadata({ ref: 'siteList' }),
)

export type SiteList = v.InferOutput<typeof SiteListSchema>

export const FunctionSchema = v.pipe(
  v.pipe(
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
      commands: v.pipe(
        v.string(),
        v.description('The build command used to build the deployment.'),
      ),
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
  ),
  v.metadata({ ref: 'function' }),
)

export type Function = v.InferOutput<typeof FunctionSchema>

export const FunctionListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of functions documents that matched your query.'),
      ),
      functions: v.pipe(v.array(FunctionSchema), v.description('List of functions.')),
    }),
    v.description('Functions List'),
    v.metadata({ examples: [{ total: 5, functions: '' }] }),
  ),
  v.metadata({ ref: 'functionList' }),
)

export type FunctionList = v.InferOutput<typeof FunctionListSchema>

export const FrameworkAdapterSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(v.string(), v.description('Adapter key.')),
      installCommand: v.pipe(
        v.string(),
        v.description('Default command to download dependencies.'),
      ),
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
  ),
  v.metadata({ ref: 'frameworkAdapter' }),
)

export type FrameworkAdapter = v.InferOutput<typeof FrameworkAdapterSchema>

export const FrameworkSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(v.string(), v.description('Framework key.')),
      name: v.pipe(v.string(), v.description('Framework Name.')),
      buildRuntime: v.pipe(v.string(), v.description('Default runtime version.')),
      runtimes: v.pipe(v.array(v.string()), v.description('List of supported runtime versions.')),
      adapters: v.pipe(
        v.array(FrameworkAdapterSchema),
        v.description('List of supported adapters.'),
      ),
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
  ),
  v.metadata({ ref: 'framework' }),
)

export type Framework = v.InferOutput<typeof FrameworkSchema>

export const FrameworkListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of frameworks documents that matched your query.'),
      ),
      frameworks: v.pipe(v.array(FrameworkSchema), v.description('List of frameworks.')),
    }),
    v.description('Frameworks List'),
    v.metadata({ examples: [{ total: 5, frameworks: '' }] }),
  ),
  v.metadata({ ref: 'frameworkList' }),
)

export type FrameworkList = v.InferOutput<typeof FrameworkListSchema>

export const RuntimeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'runtime' }),
)

export type Runtime = v.InferOutput<typeof RuntimeSchema>

export const RuntimeListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of runtimes documents that matched your query.'),
      ),
      runtimes: v.pipe(v.array(RuntimeSchema), v.description('List of runtimes.')),
    }),
    v.description('Runtimes List'),
    v.metadata({ examples: [{ total: 5, runtimes: '' }] }),
  ),
  v.metadata({ ref: 'runtimeList' }),
)

export type RuntimeList = v.InferOutput<typeof RuntimeListSchema>

export const DeploymentSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'deployment' }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DeploymentListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of deployments documents that matched your query.'),
      ),
      deployments: v.pipe(v.array(DeploymentSchema), v.description('List of deployments.')),
    }),
    v.description('Deployments List'),
    v.metadata({ examples: [{ total: 5, deployments: '' }] }),
  ),
  v.metadata({ ref: 'deploymentList' }),
)

export type DeploymentList = v.InferOutput<typeof DeploymentListSchema>

export const HeadersSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Header name.')),
      value: v.pipe(v.string(), v.description('Header value.')),
    }),
    v.description('Headers'),
    v.metadata({ examples: [{ name: 'Content-Type', value: 'application/json' }] }),
  ),
  v.metadata({ ref: 'headers' }),
)

export type Headers = v.InferOutput<typeof HeadersSchema>

export const ExecutionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'execution' }),
)

export type Execution = v.InferOutput<typeof ExecutionSchema>

export const ExecutionListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of executions documents that matched your query.'),
      ),
      executions: v.pipe(v.array(ExecutionSchema), v.description('List of executions.')),
    }),
    v.description('Executions List'),
    v.metadata({ examples: [{ total: 5, executions: '' }] }),
  ),
  v.metadata({ ref: 'executionList' }),
)

export type ExecutionList = v.InferOutput<typeof ExecutionListSchema>

export const CountrySchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Country name.')),
      code: v.pipe(v.string(), v.description('Country two-character ISO 3166-1 alpha code.')),
    }),
    v.description('Country'),
    v.metadata({ examples: [{ name: 'United States', code: 'US' }] }),
  ),
  v.metadata({ ref: 'country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CountryListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of countries documents that matched your query.'),
      ),
      countries: v.pipe(v.array(CountrySchema), v.description('List of countries.')),
    }),
    v.description('Countries List'),
    v.metadata({ examples: [{ total: 5, countries: '' }] }),
  ),
  v.metadata({ ref: 'countryList' }),
)

export type CountryList = v.InferOutput<typeof CountryListSchema>

export const ContinentSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Continent name.')),
      code: v.pipe(v.string(), v.description('Continent two letter code.')),
    }),
    v.description('Continent'),
    v.metadata({ examples: [{ name: 'Europe', code: 'EU' }] }),
  ),
  v.metadata({ ref: 'continent' }),
)

export type Continent = v.InferOutput<typeof ContinentSchema>

export const ContinentListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of continents documents that matched your query.'),
      ),
      continents: v.pipe(v.array(ContinentSchema), v.description('List of continents.')),
    }),
    v.description('Continents List'),
    v.metadata({ examples: [{ total: 5, continents: '' }] }),
  ),
  v.metadata({ ref: 'continentList' }),
)

export type ContinentList = v.InferOutput<typeof ContinentListSchema>

export const LanguageSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Language name.')),
      code: v.pipe(v.string(), v.description('Language two-character ISO 639-1 codes.')),
      nativeName: v.pipe(v.string(), v.description('Language native name.')),
    }),
    v.description('Language'),
    v.metadata({ examples: [{ name: 'Italian', code: 'it', nativeName: 'Italiano' }] }),
  ),
  v.metadata({ ref: 'language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LanguageListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of languages documents that matched your query.'),
      ),
      languages: v.pipe(v.array(LanguageSchema), v.description('List of languages.')),
    }),
    v.description('Languages List'),
    v.metadata({ examples: [{ total: 5, languages: '' }] }),
  ),
  v.metadata({ ref: 'languageList' }),
)

export type LanguageList = v.InferOutput<typeof LanguageListSchema>

export const CurrencySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'currency' }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const CurrencyListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of currencies documents that matched your query.'),
      ),
      currencies: v.pipe(v.array(CurrencySchema), v.description('List of currencies.')),
    }),
    v.description('Currencies List'),
    v.metadata({ examples: [{ total: 5, currencies: '' }] }),
  ),
  v.metadata({ ref: 'currencyList' }),
)

export type CurrencyList = v.InferOutput<typeof CurrencyListSchema>

export const PhoneSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(v.string(), v.description('Phone code.')),
      countryCode: v.pipe(
        v.string(),
        v.description('Country two-character ISO 3166-1 alpha code.'),
      ),
      countryName: v.pipe(v.string(), v.description('Country name.')),
    }),
    v.description('Phone'),
    v.metadata({ examples: [{ code: '+1', countryCode: 'US', countryName: 'United States' }] }),
  ),
  v.metadata({ ref: 'phone' }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const PhoneListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of phones documents that matched your query.'),
      ),
      phones: v.pipe(v.array(PhoneSchema), v.description('List of phones.')),
    }),
    v.description('Phones List'),
    v.metadata({ examples: [{ total: 5, phones: '' }] }),
  ),
  v.metadata({ ref: 'phoneList' }),
)

export type PhoneList = v.InferOutput<typeof PhoneListSchema>

export const VariableListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of variables documents that matched your query.'),
      ),
      variables: v.pipe(v.array(VariableSchema), v.description('List of variables.')),
    }),
    v.description('Variables List'),
    v.metadata({ examples: [{ total: 5, variables: '' }] }),
  ),
  v.metadata({ ref: 'variableList' }),
)

export type VariableList = v.InferOutput<typeof VariableListSchema>

export const LocaleCodeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'localeCode' }),
)

export type LocaleCode = v.InferOutput<typeof LocaleCodeSchema>

export const LocaleCodeListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of localeCodes documents that matched your query.'),
      ),
      localeCodes: v.pipe(v.array(LocaleCodeSchema), v.description('List of localeCodes.')),
    }),
    v.description('Locale codes list'),
    v.metadata({ examples: [{ total: 5, localeCodes: '' }] }),
  ),
  v.metadata({ ref: 'localeCodeList' }),
)

export type LocaleCodeList = v.InferOutput<typeof LocaleCodeListSchema>

export const ProviderSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'provider' }),
)

export type Provider = v.InferOutput<typeof ProviderSchema>

export const ProviderListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of providers documents that matched your query.'),
      ),
      providers: v.pipe(v.array(ProviderSchema), v.description('List of providers.')),
    }),
    v.description('Provider list'),
    v.metadata({ examples: [{ total: 5, providers: '' }] }),
  ),
  v.metadata({ ref: 'providerList' }),
)

export type ProviderList = v.InferOutput<typeof ProviderListSchema>

export const MessageSchema = v.pipe(
  v.pipe(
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
          deliveryErrors: [
            'Failed to send message to target 5e5ea5c16897e: Credentials not valid.',
          ],
          deliveredTotal: 1,
          data: {
            subject: 'Welcome to Appwrite',
            content: 'Hi there, welcome to Appwrite family.',
          },
          status:
            'Message status can be one of the following: draft, processing, scheduled, sent, or failed.',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MessageListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of messages documents that matched your query.'),
      ),
      messages: v.pipe(v.array(MessageSchema), v.description('List of messages.')),
    }),
    v.description('Message list'),
    v.metadata({ examples: [{ total: 5, messages: '' }] }),
  ),
  v.metadata({ ref: 'messageList' }),
)

export type MessageList = v.InferOutput<typeof MessageListSchema>

export const TopicSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'topic' }),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const TopicListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of topics documents that matched your query.'),
      ),
      topics: v.pipe(v.array(TopicSchema), v.description('List of topics.')),
    }),
    v.description('Topic list'),
    v.metadata({ examples: [{ total: 5, topics: '' }] }),
  ),
  v.metadata({ ref: 'topicList' }),
)

export type TopicList = v.InferOutput<typeof TopicListSchema>

export const SubscriberSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'subscriber' }),
)

export type Subscriber = v.InferOutput<typeof SubscriberSchema>

export const SubscriberListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of subscribers documents that matched your query.'),
      ),
      subscribers: v.pipe(v.array(SubscriberSchema), v.description('List of subscribers.')),
    }),
    v.description('Subscriber list'),
    v.metadata({ examples: [{ total: 5, subscribers: '' }] }),
  ),
  v.metadata({ ref: 'subscriberList' }),
)

export type SubscriberList = v.InferOutput<typeof SubscriberListSchema>

export const TargetListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of targets documents that matched your query.'),
      ),
      targets: v.pipe(v.array(TargetSchema), v.description('List of targets.')),
    }),
    v.description('Target list'),
    v.metadata({ examples: [{ total: 5, targets: '' }] }),
  ),
  v.metadata({ ref: 'targetList' }),
)

export type TargetList = v.InferOutput<typeof TargetListSchema>

export const SpecificationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'specification' }),
)

export type Specification = v.InferOutput<typeof SpecificationSchema>

export const SpecificationListSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of specifications documents that matched your query.'),
      ),
      specifications: v.pipe(
        v.array(SpecificationSchema),
        v.description('List of specifications.'),
      ),
    }),
    v.description('Specifications List'),
    v.metadata({ examples: [{ total: 5, specifications: '' }] }),
  ),
  v.metadata({ ref: 'specificationList' }),
)

export type SpecificationList = v.InferOutput<typeof SpecificationListSchema>

export const AttributeListSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'attributeList' }),
)

export type AttributeList = v.InferOutput<typeof AttributeListSchema>

export const TokenSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const JwtSchema = v.pipe(
  v.pipe(
    v.object({ jwt: v.pipe(v.string(), v.description('JWT encoded string.')) }),
    v.description('JWT'),
    v.metadata({
      examples: [
        {
          jwt: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'jwt' }),
)

export type Jwt = v.InferOutput<typeof JwtSchema>

export const LocaleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'locale' }),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const HealthAntivirusSchema = v.pipe(
  v.pipe(
    v.object({
      version: v.pipe(v.string(), v.description('Antivirus version.')),
      status: v.pipe(
        v.string(),
        v.description('Antivirus status. Possible values can are: `disabled`, `offline`, `online`'),
      ),
    }),
    v.description('Health Antivirus'),
    v.metadata({ examples: [{ version: '1.0.0', status: 'online' }] }),
  ),
  v.metadata({ ref: 'healthAntivirus' }),
)

export type HealthAntivirus = v.InferOutput<typeof HealthAntivirusSchema>

export const HealthQueueSchema = v.pipe(
  v.pipe(
    v.object({
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Amount of actions in the queue.'),
      ),
    }),
    v.description('Health Queue'),
    v.metadata({ examples: [{ size: 8 }] }),
  ),
  v.metadata({ ref: 'healthQueue' }),
)

export type HealthQueue = v.InferOutput<typeof HealthQueueSchema>

export const HealthStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'healthStatus' }),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const HealthCertificateSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'healthCertificate' }),
)

export type HealthCertificate = v.InferOutput<typeof HealthCertificateSchema>

export const HealthTimeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'healthTime' }),
)

export type HealthTime = v.InferOutput<typeof HealthTimeSchema>

export const MfaChallengeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'mfaChallenge' }),
)

export type MfaChallenge = v.InferOutput<typeof MfaChallengeSchema>

export const MfaRecoveryCodesSchema = v.pipe(
  v.pipe(
    v.object({ recoveryCodes: v.pipe(v.array(v.string()), v.description('Recovery codes.')) }),
    v.description('MFA Recovery Codes'),
    v.metadata({ examples: [{ recoveryCodes: ['a3kf0-s0cl2', 's0co1-as98s'] }] }),
  ),
  v.metadata({ ref: 'mfaRecoveryCodes' }),
)

export type MfaRecoveryCodes = v.InferOutput<typeof MfaRecoveryCodesSchema>

export const MfaTypeSchema = v.pipe(
  v.pipe(
    v.object({
      secret: v.pipe(v.string(), v.description('Secret token used for TOTP factor.')),
      uri: v.pipe(v.string(), v.description('URI for authenticator apps.')),
    }),
    v.description('MFAType'),
    v.metadata({ examples: [{ secret: true, uri: true }] }),
  ),
  v.metadata({ ref: 'mfaType' }),
)

export type MfaType = v.InferOutput<typeof MfaTypeSchema>

export const MfaFactorsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'mfaFactors' }),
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
