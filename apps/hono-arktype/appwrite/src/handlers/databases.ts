import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const databasesHandler = new Hono()
  .get(
    '/databases',
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases',
    sValidator(
      'json',
      type({
        databaseId: type('string').describe(
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Database name. Max length: 128 chars.'),
        'enabled?': type('boolean').describe(
          "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/databases/:databaseId', sValidator('param', type({ databaseId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/databases/:databaseId',
    sValidator('param', type({ databaseId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Database name. Max length: 128 chars.'),
        'enabled?': type('boolean').describe(
          "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/databases/:databaseId', sValidator('param', type({ databaseId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/databases/:databaseId/collections',
    sValidator('param', type({ databaseId: 'string' })),
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections',
    sValidator('param', type({ databaseId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('boolean').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    sValidator(
      'json',
      type({
        required: type('boolean').describe('Is attribute required?'),
        default: type('boolean').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('string').describe(
          'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    sValidator(
      'json',
      type({
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/email',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/email/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    sValidator(
      'json',
      type({
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/enum',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/enum/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    sValidator(
      'json',
      type({
        elements: type('string[]').describe(
          'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
        ),
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/float',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'min?': type('number').describe('Minimum value to enforce on new documents'),
        'max?': type('number').describe('Maximum value to enforce on new documents'),
        'default?': type('number').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/float/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    sValidator(
      'json',
      type({
        required: type('boolean').describe('Is attribute required?'),
        'min?': type('number').describe('Minimum value to enforce on new documents'),
        'max?': type('number').describe('Maximum value to enforce on new documents'),
        default: type('number').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/integer',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'min?': type('number.integer').describe('Minimum value to enforce on new documents'),
        'max?': type('number.integer').describe('Maximum value to enforce on new documents'),
        'default?': type('number.integer').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/integer/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    sValidator(
      'json',
      type({
        required: type('boolean').describe('Is attribute required?'),
        'min?': type('number.integer').describe('Minimum value to enforce on new documents'),
        'max?': type('number.integer').describe('Maximum value to enforce on new documents'),
        default: type('number.integer').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/ip',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/ip/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    sValidator(
      'json',
      type({
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/relationship',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/string',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/string/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    sValidator(
      'json',
      type({
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'size?': type('number.integer').describe('Maximum size of the string attribute.'),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/url',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
        key: type('string').describe('Attribute Key.'),
        required: type('boolean').describe('Is attribute required?'),
        'default?': type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'array?': type('boolean').describe('Is attribute an array?'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/url/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    sValidator(
      'json',
      type({
        required: type('boolean').describe('Is attribute required?'),
        default: type('string').describe(
          'Default value for attribute when not provided. Cannot be set when attribute is required.',
        ),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/:key/relationship',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    sValidator(
      'json',
      type({
        'onDelete?': type("'cascade' | 'restrict' | 'setNull'").describe('Constraints option'),
        'newKey?': type('string').describe('New attribute key.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
        documents: type(type({}))
          .array()
          .describe('Array of document data as JSON objects. May contain partial documents.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
        'documentId?': type('string').describe(
          "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        'data?': type({}).describe('Document data as JSON object.'),
        'permissions?': type('string[]').describe(
          'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
        'documents?': type(type({})).array().describe('Array of documents data as JSON objects.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
        'queries?': type('string[]').describe(
          'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
        'data?': type({}).describe(
          'Document data as JSON object. Include only attribute and value pairs to be updated.',
        ),
        'queries?': type('string[]').describe(
          'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      type({ databaseId: 'string', collectionId: 'string', documentId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      type({ databaseId: 'string', collectionId: 'string', documentId: 'string' }),
    ),
    sValidator(
      'json',
      type({
        data: type({}).describe(
          'Document data as JSON object. Include all required attributes of the document to be created or updated.',
        ),
        'permissions?': type('string[]').describe(
          'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      type({ databaseId: 'string', collectionId: 'string', documentId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      type({ databaseId: 'string', collectionId: 'string', documentId: 'string' }),
    ),
    sValidator(
      'json',
      type({
        'data?': type({}).describe(
          'Document data as JSON object. Include only attribute and value pairs to be updated.',
        ),
        'permissions?': type('string[]').describe(
          'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/decrement',
    sValidator(
      'param',
      type({
        databaseId: 'string',
        collectionId: 'string',
        documentId: 'string',
        attribute: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'value?': type('number').describe(
          'Value to decrement the attribute by. The value must be a number.',
        ),
        'min?': type('number').describe(
          'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/increment',
    sValidator(
      'param',
      type({
        databaseId: 'string',
        collectionId: 'string',
        documentId: 'string',
        attribute: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'value?': type('number').describe(
          'Value to increment the attribute by. The value must be a number.',
        ),
        'max?': type('number').describe(
          'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/indexes',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    sValidator('param', type({ databaseId: 'string', collectionId: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
