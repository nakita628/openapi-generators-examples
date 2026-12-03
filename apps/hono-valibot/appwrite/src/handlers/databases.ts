import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const databasesHandler = new Hono()
  .get(
    '/databases',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId',
    sValidator('param', v.object({ databaseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId',
    sValidator('param', v.object({ databaseId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId',
    sValidator('param', v.object({ databaseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections',
    sValidator('param', v.object({ databaseId: v.string() })),
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections',
    sValidator('param', v.object({ databaseId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.boolean(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/email',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/email/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/enum',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/enum/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/float',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
        key: v.pipe(v.string(), v.description('Attribute Key.')),
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        min: v.optional(
          v.pipe(v.number(), v.description('Minimum value to enforce on new documents')),
        ),
        max: v.optional(
          v.pipe(v.number(), v.description('Maximum value to enforce on new documents')),
        ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/float/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/integer',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/integer/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/ip',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/ip/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/relationship',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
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
          v.pipe(
            v.picklist(['cascade', 'restrict', 'setNull']),
            v.description('Constraints option'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/string',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/string/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/url',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/url/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
        required: v.pipe(v.boolean(), v.description('Is attribute required?')),
        default: v.pipe(
          v.string(),
          v.description(
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
          ),
        ),
        newKey: v.optional(v.pipe(v.string(), v.description('New attribute key.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/:key/relationship',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          onDelete: v.pipe(
            v.picklist(['cascade', 'restrict', 'setNull']),
            v.description('Constraints option'),
          ),
          newKey: v.pipe(v.string(), v.description('New attribute key.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
        documents: v.pipe(
          v.array(v.object({})),
          v.description('Array of document data as JSON objects. May contain partial documents.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          queries: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), documentId: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), documentId: v.string() }),
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), documentId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), documentId: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/decrement',
    sValidator(
      'param',
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        attribute: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/increment',
    sValidator(
      'param',
      v.object({
        databaseId: v.string(),
        collectionId: v.string(),
        documentId: v.string(),
        attribute: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/indexes',
    sValidator('param', v.object({ databaseId: v.string(), collectionId: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    sValidator(
      'param',
      v.object({ databaseId: v.string(), collectionId: v.string(), key: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
