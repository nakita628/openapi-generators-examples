import { t, type UnwrapSchema } from 'elysia'
import {
  AttributeBooleanSchema,
  AttributeDatetimeSchema,
  AttributeEmailSchema,
  AttributeEnumSchema,
  AttributeFloatSchema,
  AttributeIntegerSchema,
  AttributeIpSchema,
  AttributeRelationshipSchema,
  AttributeStringSchema,
  AttributeUrlSchema,
} from '../../components/schemas'

export const DatabasesModel = {
  databasesListQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  databasesCreateBody: t.Object({
    databaseId: t.String({
      description:
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Database name. Max length: 128 chars.' }),
    enabled: t.Optional(
      t.Boolean({
        description:
          "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
      }),
    ),
  }),
  databasesGetParams: t.Object({ databaseId: t.String() }),
  databasesUpdateParams: t.Object({ databaseId: t.String() }),
  databasesUpdateBody: t.Object({
    name: t.String({ description: 'Database name. Max length: 128 chars.' }),
    enabled: t.Optional(
      t.Boolean({
        description:
          "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
      }),
    ),
  }),
  databasesDeleteParams: t.Object({ databaseId: t.String() }),
  databasesListCollectionsParams: t.Object({ databaseId: t.String() }),
  databasesListCollectionsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  databasesCreateCollectionParams: t.Object({ databaseId: t.String() }),
  databasesCreateCollectionBody: t.Object({
    collectionId: t.String({
      description:
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Collection name. Max length: 128 chars.' }),
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
    documentSecurity: t.Optional(
      t.Boolean({
        description:
          'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
      }),
    ),
  }),
  databasesGetCollectionParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesUpdateCollectionParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesUpdateCollectionBody: t.Object({
    name: t.String({ description: 'Collection name. Max length: 128 chars.' }),
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
    documentSecurity: t.Optional(
      t.Boolean({
        description:
          'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
      }),
    ),
  }),
  databasesDeleteCollectionParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesListAttributesParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesListAttributesQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  databasesCreateBooleanAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
  }),
  databasesCreateBooleanAttributeBody: t.Object({
    key: t.String({ description: 'Attribute Key.' }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.Optional(
      t.Boolean({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      }),
    ),
    array: t.Optional(t.Boolean({ description: 'Is attribute an array?' })),
  }),
  databasesUpdateBooleanAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesUpdateBooleanAttributeBody: t.Object({
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.Boolean({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
    newKey: t.Optional(t.String({ description: 'New attribute key.' })),
  }),
  databasesCreateDatetimeAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
  }),
  databasesCreateDatetimeAttributeBody: t.Object({
    key: t.String({ description: 'Attribute Key.' }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.Optional(
      t.String({
        description:
          'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
      }),
    ),
    array: t.Optional(t.Boolean({ description: 'Is attribute an array?' })),
  }),
  databasesUpdateDatetimeAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesUpdateDatetimeAttributeBody: t.Object({
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.String({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
    newKey: t.Optional(t.String({ description: 'New attribute key.' })),
  }),
  databasesCreateEmailAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
  }),
  databasesCreateEmailAttributeBody: t.Object({
    key: t.String({ description: 'Attribute Key.' }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.Optional(
      t.String({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      }),
    ),
    array: t.Optional(t.Boolean({ description: 'Is attribute an array?' })),
  }),
  databasesUpdateEmailAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesUpdateEmailAttributeBody: t.Object({
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.String({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
    newKey: t.Optional(t.String({ description: 'New attribute key.' })),
  }),
  databasesCreateEnumAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
  }),
  databasesCreateEnumAttributeBody: t.Object({
    key: t.String({ description: 'Attribute Key.' }),
    elements: t.Array(t.String(), {
      description:
        'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.Optional(
      t.String({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      }),
    ),
    array: t.Optional(t.Boolean({ description: 'Is attribute an array?' })),
  }),
  databasesUpdateEnumAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesUpdateEnumAttributeBody: t.Object({
    elements: t.Array(t.String(), {
      description:
        'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.String({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
    newKey: t.Optional(t.String({ description: 'New attribute key.' })),
  }),
  databasesCreateFloatAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
  }),
  databasesCreateFloatAttributeBody: t.Object({
    key: t.String({ description: 'Attribute Key.' }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    min: t.Optional(t.Number({ description: 'Minimum value to enforce on new documents' })),
    max: t.Optional(t.Number({ description: 'Maximum value to enforce on new documents' })),
    default: t.Optional(
      t.Number({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      }),
    ),
    array: t.Optional(t.Boolean({ description: 'Is attribute an array?' })),
  }),
  databasesUpdateFloatAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesUpdateFloatAttributeBody: t.Object({
    required: t.Boolean({ description: 'Is attribute required?' }),
    min: t.Optional(t.Number({ description: 'Minimum value to enforce on new documents' })),
    max: t.Optional(t.Number({ description: 'Maximum value to enforce on new documents' })),
    default: t.Number({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
    newKey: t.Optional(t.String({ description: 'New attribute key.' })),
  }),
  databasesCreateIntegerAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
  }),
  databasesCreateIntegerAttributeBody: t.Object({
    key: t.String({ description: 'Attribute Key.' }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    min: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Minimum value to enforce on new documents',
      }),
    ),
    max: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum value to enforce on new documents',
      }),
    ),
    default: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      }),
    ),
    array: t.Optional(t.Boolean({ description: 'Is attribute an array?' })),
  }),
  databasesUpdateIntegerAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesUpdateIntegerAttributeBody: t.Object({
    required: t.Boolean({ description: 'Is attribute required?' }),
    min: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Minimum value to enforce on new documents',
      }),
    ),
    max: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum value to enforce on new documents',
      }),
    ),
    default: t.Integer({
      maximum: 9007199254740991,
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
    newKey: t.Optional(t.String({ description: 'New attribute key.' })),
  }),
  databasesCreateIpAttributeParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesCreateIpAttributeBody: t.Object({
    key: t.String({ description: 'Attribute Key.' }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.Optional(
      t.String({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      }),
    ),
    array: t.Optional(t.Boolean({ description: 'Is attribute an array?' })),
  }),
  databasesUpdateIpAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesUpdateIpAttributeBody: t.Object({
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.String({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
    newKey: t.Optional(t.String({ description: 'New attribute key.' })),
  }),
  databasesCreateRelationshipAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
  }),
  databasesCreateRelationshipAttributeBody: t.Object({
    relatedCollectionId: t.String({
      description:
        'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
    }),
    type: t.UnionEnum(['oneToOne', 'manyToOne', 'manyToMany', 'oneToMany'], {
      description: 'Relation type',
      default: undefined,
    }),
    twoWay: t.Optional(t.Boolean({ description: 'Is Two Way?' })),
    key: t.Optional(t.String({ description: 'Attribute Key.' })),
    twoWayKey: t.Optional(t.String({ description: 'Two Way Attribute Key.' })),
    onDelete: t.Optional(
      t.UnionEnum(['cascade', 'restrict', 'setNull'], {
        description: 'Constraints option',
        default: undefined,
      }),
    ),
  }),
  databasesCreateStringAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
  }),
  databasesCreateStringAttributeBody: t.Object({
    key: t.String({ description: 'Attribute Key.' }),
    size: t.Integer({
      maximum: 9007199254740991,
      description: 'Attribute size for text attributes, in number of characters.',
    }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.Optional(
      t.String({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      }),
    ),
    array: t.Optional(t.Boolean({ description: 'Is attribute an array?' })),
    encrypt: t.Optional(
      t.Boolean({
        description:
          'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
      }),
    ),
  }),
  databasesUpdateStringAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesUpdateStringAttributeBody: t.Object({
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.String({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum size of the string attribute.',
      }),
    ),
    newKey: t.Optional(t.String({ description: 'New attribute key.' })),
  }),
  databasesCreateUrlAttributeParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesCreateUrlAttributeBody: t.Object({
    key: t.String({ description: 'Attribute Key.' }),
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.Optional(
      t.String({
        description:
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
      }),
    ),
    array: t.Optional(t.Boolean({ description: 'Is attribute an array?' })),
  }),
  databasesUpdateUrlAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesUpdateUrlAttributeBody: t.Object({
    required: t.Boolean({ description: 'Is attribute required?' }),
    default: t.String({
      description:
        'Default value for attribute when not provided. Cannot be set when attribute is required.',
    }),
    newKey: t.Optional(t.String({ description: 'New attribute key.' })),
  }),
  databasesGetAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesGetAttributeResponse200: t.Union([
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
  databasesDeleteAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesUpdateRelationshipAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesUpdateRelationshipAttributeBody: t.Object({
    onDelete: t.Optional(
      t.UnionEnum(['cascade', 'restrict', 'setNull'], {
        description: 'Constraints option',
        default: undefined,
      }),
    ),
    newKey: t.Optional(t.String({ description: 'New attribute key.' })),
  }),
  databasesListDocumentsParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesListDocumentsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  databasesUpsertDocumentsParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesUpsertDocumentsBody: t.Object({
    documents: t.Array(t.Object({}), {
      description: 'Array of document data as JSON objects. May contain partial documents.',
    }),
  }),
  databasesCreateDocumentParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesCreateDocumentBody: t.Object({
    documentId: t.Optional(
      t.String({
        description:
          "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      }),
    ),
    data: t.Optional(t.Object({}, { description: 'Document data as JSON object.' })),
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
    documents: t.Optional(
      t.Array(t.Object({}), { description: 'Array of documents data as JSON objects.' }),
    ),
  }),
  databasesDeleteDocumentsParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesDeleteDocumentsBody: t.Object({
    queries: t.Optional(
      t.Array(t.String(), {
        description:
          'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
      }),
    ),
  }),
  databasesUpdateDocumentsParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesUpdateDocumentsBody: t.Object({
    data: t.Optional(
      t.Object(
        {},
        {
          description:
            'Document data as JSON object. Include only attribute and value pairs to be updated.',
        },
      ),
    ),
    queries: t.Optional(
      t.Array(t.String(), {
        description:
          'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
      }),
    ),
  }),
  databasesGetDocumentParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    documentId: t.String(),
  }),
  databasesGetDocumentQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  databasesUpsertDocumentParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    documentId: t.String(),
  }),
  databasesUpsertDocumentBody: t.Object({
    data: t.Object(
      {},
      {
        description:
          'Document data as JSON object. Include all required attributes of the document to be created or updated.',
      },
    ),
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
  }),
  databasesDeleteDocumentParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    documentId: t.String(),
  }),
  databasesUpdateDocumentParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    documentId: t.String(),
  }),
  databasesUpdateDocumentBody: t.Object({
    data: t.Optional(
      t.Object(
        {},
        {
          description:
            'Document data as JSON object. Include only attribute and value pairs to be updated.',
        },
      ),
    ),
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
  }),
  databasesDecrementDocumentAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    documentId: t.String(),
    attribute: t.String(),
  }),
  databasesDecrementDocumentAttributeBody: t.Object({
    value: t.Optional(
      t.Number({ description: 'Value to decrement the attribute by. The value must be a number.' }),
    ),
    min: t.Optional(
      t.Number({
        description:
          'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
      }),
    ),
  }),
  databasesIncrementDocumentAttributeParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    documentId: t.String(),
    attribute: t.String(),
  }),
  databasesIncrementDocumentAttributeBody: t.Object({
    value: t.Optional(
      t.Number({ description: 'Value to increment the attribute by. The value must be a number.' }),
    ),
    max: t.Optional(
      t.Number({
        description:
          'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
      }),
    ),
  }),
  databasesListIndexesParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesListIndexesQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  databasesCreateIndexParams: t.Object({ databaseId: t.String(), collectionId: t.String() }),
  databasesCreateIndexBody: t.Object({
    key: t.String({ description: 'Index Key.' }),
    type: t.UnionEnum(['key', 'fulltext', 'unique'], {
      description: 'Index type.',
      default: undefined,
    }),
    attributes: t.Array(t.String(), {
      description:
        'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
    }),
    orders: t.Optional(
      t.Array(t.String(), {
        description: 'Array of index orders. Maximum of 100 orders are allowed.',
      }),
    ),
    lengths: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'Length of index. Maximum of 100',
      }),
    ),
  }),
  databasesGetIndexParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
  databasesDeleteIndexParams: t.Object({
    databaseId: t.String(),
    collectionId: t.String(),
    key: t.String(),
  }),
} as const

export type DatabasesModel = {
  [k in keyof typeof DatabasesModel]: UnwrapSchema<(typeof DatabasesModel)[k]>
}
