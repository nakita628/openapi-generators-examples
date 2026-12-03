import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttributeBooleanSchema,
  AttributeDatetimeSchema,
  AttributeEmailSchema,
  AttributeEnumSchema,
  AttributeFloatSchema,
  AttributeIntegerSchema,
  AttributeIpSchema,
  AttributeListSchema,
  AttributeRelationshipSchema,
  AttributeStringSchema,
  AttributeUrlSchema,
  CollectionListSchema,
  CollectionSchema,
  DatabaseListSchema,
  DatabaseSchema,
  DocumentListSchema,
  DocumentSchema,
  IndexListSchema,
  IndexSchema,
} from '../components'

const t = initTRPC.create()

export const databasesRouter = t.router({
  getDatabases: t.procedure
    .input(type({ 'queries?': 'string[]', 'search?': 'string' }))
    .output(DatabaseListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabases: t.procedure
    .input(
      type({
        databaseId: type('string').describe(
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Database name. Max length: 128 chars.'),
        'enabled?': type('boolean').describe(
          "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
        ),
      }),
    )
    .output(DatabaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseId: t.procedure
    .input(type({ databaseId: 'string' }))
    .output(DatabaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseId: t.procedure
    .input(
      type({
        databaseId: 'string',
        name: type('string').describe('Database name. Max length: 128 chars.'),
        'enabled?': type('boolean').describe(
          "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
        ),
      }),
    )
    .output(DatabaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseId: t.procedure.input(type({ databaseId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDatabasesDatabaseIdCollections: t.procedure
    .input(type({ databaseId: 'string', 'queries?': 'string[]', 'search?': 'string' }))
    .output(CollectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollections: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: type('string').describe(
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Collection name. Max length: 128 chars.'),
        'permissions?': type('string[]').describe(
          'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
        'documentSecurity?': type('boolean').describe(
          'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
        'enabled?': type('boolean').describe(
          "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
        ),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(type({ databaseId: 'string', collectionId: 'string' }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        name: type('string').describe('Collection name. Max length: 128 chars.'),
        'permissions?': type('string[]').describe(
          'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
        'documentSecurity?': type('boolean').describe(
          'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
        'enabled?': type('boolean').describe(
          "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
        ),
      }),
    )
    .output(CollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionId: t.procedure
    .input(type({ databaseId: 'string', collectionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdAttributes: t.procedure
    .input(type({ databaseId: 'string', collectionId: 'string', 'queries?': 'string[]' }))
    .output(AttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesBoolean: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('boolean').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    )
    .output(AttributeBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: 'string',
        required: type('boolean').describe('Is attribute required?'),
        default: type('boolean').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    )
    .output(AttributeBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetime: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('string').describe(
          'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    )
    .output(AttributeDatetimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: 'string',
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    )
    .output(AttributeDatetimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmail: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    )
    .output(AttributeEmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: 'string',
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    )
    .output(AttributeEmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnum: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: type('string').describe('Attribute Key.'),
        elements: type('string[]').describe(
          'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
        ),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    )
    .output(AttributeEnumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: 'string',
        elements: type('string[]').describe(
          'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
        ),
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    )
    .output(AttributeEnumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloat: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'min?': type('number').describe('Minimum value to enforce on new documents'),
        'max?': type('number').describe('Maximum value to enforce on new documents'),
        'default?': type('number').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    )
    .output(AttributeFloatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: 'string',
        required: type('boolean').describe('Is attribute required?'),
        'min?': type('number').describe('Minimum value to enforce on new documents'),
        'max?': type('number').describe('Maximum value to enforce on new documents'),
        default: type('number').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    )
    .output(AttributeFloatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesInteger: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'min?': type('number.integer').describe('Minimum value to enforce on new documents'),
        'max?': type('number.integer').describe('Maximum value to enforce on new documents'),
        'default?': type('number.integer').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    )
    .output(AttributeIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: 'string',
        required: type('boolean').describe('Is attribute required?'),
        'min?': type('number.integer').describe('Minimum value to enforce on new documents'),
        'max?': type('number.integer').describe('Maximum value to enforce on new documents'),
        default: type('number.integer').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    )
    .output(AttributeIntegerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesIp: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    )
    .output(AttributeIpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: 'string',
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    )
    .output(AttributeIpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationship: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        relatedCollectionId: type('string').describe(
          'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
        ),
        type: type("'oneToOne' | 'manyToOne' | 'manyToMany' | 'oneToMany'").describe(
          'Relation type',
        ),
        'twoWay?': type('boolean').describe('Is Two Way?'),
        'key?': type('string').describe('Attribute Key.'),
        'twoWayKey?': type('string').describe('Two Way Attribute Key.'),
        'onDelete?': type("'cascade' | 'restrict' | 'setNull'").describe('Constraints option'),
      }),
    )
    .output(AttributeRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesString: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: type('string').describe('Attribute Key.'),
        size: type('number.integer').describe(
          'Attribute size for text attributes, in number of characters.',
        ),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
        'encrypt?': type('boolean').describe(
          'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
        ),
      }),
    )
    .output(AttributeStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: 'string',
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'size?': type('number.integer').describe('Maximum size of the string attribute.'),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    )
    .output(AttributeStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrl: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    )
    .output(AttributeUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: 'string',
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    )
    .output(AttributeUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdAttributesKey: t.procedure
    .input(type({ databaseId: 'string', collectionId: 'string', key: 'string' }))
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(AttributeBooleanSchema).or(AttributeIntegerSchema)).or(
                      AttributeFloatSchema,
                    ),
                  ).or(AttributeEmailSchema),
                ).or(AttributeEnumSchema),
              ).or(AttributeUrlSchema),
            ).or(AttributeIpSchema),
          ).or(AttributeDatetimeSchema),
        ).or(AttributeRelationshipSchema),
      ).or(AttributeStringSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKey: t.procedure
    .input(type({ databaseId: 'string', collectionId: 'string', key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationship: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: 'string',
        'onDelete?': type("'cascade' | 'restrict' | 'setNull'").describe('Constraints option'),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    )
    .output(AttributeRelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(type({ databaseId: 'string', collectionId: 'string', 'queries?': 'string[]' }))
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        documents: type(type({}))
          .array()
          .describe('Array of document data as JSON objects. May contain partial documents.'),
      }),
    )
    .output(DocumentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        'documentId?': type('string').describe(
          "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        'data?': type({}).describe('Document data as JSON object.'),
        'permissions?': type('string[]').describe(
          'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
        'documents?': type(type({})).array().describe('Array of documents data as JSON objects.'),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        'queries?': type('string[]').describe(
          'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
        ),
      }),
    )
    .output(DocumentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocuments: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        'data?': type({}).describe(
          'Document data as JSON object. Include only attribute and value pairs to be updated.',
        ),
        'queries?': type('string[]').describe(
          'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
        ),
      }),
    )
    .output(DocumentListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        documentId: 'string',
        'queries?': 'string[]',
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        documentId: 'string',
        data: type({}).describe(
          'Document data as JSON object. Include all required attributes of the document to be created or updated.',
        ),
        'permissions?': type('string[]').describe(
          'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(type({ databaseId: 'string', collectionId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        documentId: 'string',
        'data?': type({}).describe(
          'Document data as JSON object. Include only attribute and value pairs to be updated.',
        ),
        'permissions?': type('string[]').describe(
          'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrement: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        documentId: 'string',
        attribute: 'string',
        'value?': type('number').describe(
          'Value to decrement the attribute by. The value must be a number.',
        ),
        'min?': type('number').describe(
          'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrement: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        documentId: 'string',
        attribute: 'string',
        'value?': type('number').describe(
          'Value to increment the attribute by. The value must be a number.',
        ),
        'max?': type('number').describe(
          'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdIndexes: t.procedure
    .input(type({ databaseId: 'string', collectionId: 'string', 'queries?': 'string[]' }))
    .output(IndexListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabasesDatabaseIdCollectionsCollectionIdIndexes: t.procedure
    .input(
      type({
        databaseId: 'string',
        collectionId: 'string',
        key: type('string').describe('Index Key.'),
        type: type("'key' | 'fulltext' | 'unique'").describe('Index type.'),
        attributes: type('string[]').describe(
          'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
        ),
        'orders?': type('string[]').describe(
          'Array of index orders. Maximum of 100 orders are allowed.',
        ),
        'lengths?': type('number.integer[]').describe('Length of index. Maximum of 100'),
      }),
    )
    .output(IndexSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasesDatabaseIdCollectionsCollectionIdIndexesKey: t.procedure
    .input(type({ databaseId: 'string', collectionId: 'string', key: 'string' }))
    .output(IndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKey: t.procedure
    .input(type({ databaseId: 'string', collectionId: 'string', key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
