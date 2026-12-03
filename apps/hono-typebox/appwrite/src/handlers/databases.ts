import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const databasesHandler = new Hono()
  .get(
    '/databases',
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases',
    tbValidator(
      'json',
      Type.Object({
        databaseId: Type.String({
          description:
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Database name. Max length: 128 chars.' }),
        enabled: Type.Optional(
          Type.Boolean({
            description:
              "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId',
    tbValidator('param', Type.Object({ databaseId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId',
    tbValidator('param', Type.Object({ databaseId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Database name. Max length: 128 chars.' }),
        enabled: Type.Optional(
          Type.Boolean({
            description:
              "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId',
    tbValidator('param', Type.Object({ databaseId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections',
    tbValidator('param', Type.Object({ databaseId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections',
    tbValidator('param', Type.Object({ databaseId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        collectionId: Type.String({
          description:
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Collection name. Max length: 128 chars.' }),
        permissions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
        documentSecurity: Type.Optional(
          Type.Boolean({
            description:
              'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
        enabled: Type.Optional(
          Type.Boolean({
            description:
              "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Collection name. Max length: 128 chars.' }),
        permissions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
        documentSecurity: Type.Optional(
          Type.Boolean({
            description:
              'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
        enabled: Type.Optional(
          Type.Boolean({
            description:
              "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Attribute Key.' }),
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.Optional(
          Type.Boolean({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        ),
        array: Type.Optional(Type.Boolean({ description: 'Is attribute an array?' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.Boolean({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Attribute Key.' }),
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.Optional(
          Type.String({
            description:
              'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
          }),
        ),
        array: Type.Optional(Type.Boolean({ description: 'Is attribute an array?' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/email',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Attribute Key.' }),
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.Optional(
          Type.String({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        ),
        array: Type.Optional(Type.Boolean({ description: 'Is attribute an array?' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/email/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/enum',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Attribute Key.' }),
        elements: Type.Array(Type.String(), {
          description:
            'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
        }),
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.Optional(
          Type.String({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        ),
        array: Type.Optional(Type.Boolean({ description: 'Is attribute an array?' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/enum/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        elements: Type.Array(Type.String(), {
          description:
            'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
        }),
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/float',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Attribute Key.' }),
        required: Type.Boolean({ description: 'Is attribute required?' }),
        min: Type.Optional(
          Type.Number({ description: 'Minimum value to enforce on new documents' }),
        ),
        max: Type.Optional(
          Type.Number({ description: 'Maximum value to enforce on new documents' }),
        ),
        default: Type.Optional(
          Type.Number({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        ),
        array: Type.Optional(Type.Boolean({ description: 'Is attribute an array?' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/float/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        required: Type.Boolean({ description: 'Is attribute required?' }),
        min: Type.Optional(
          Type.Number({ description: 'Minimum value to enforce on new documents' }),
        ),
        max: Type.Optional(
          Type.Number({ description: 'Maximum value to enforce on new documents' }),
        ),
        default: Type.Number({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/integer',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Attribute Key.' }),
        required: Type.Boolean({ description: 'Is attribute required?' }),
        min: Type.Optional(
          Type.Integer({ description: 'Minimum value to enforce on new documents' }),
        ),
        max: Type.Optional(
          Type.Integer({ description: 'Maximum value to enforce on new documents' }),
        ),
        default: Type.Optional(
          Type.Integer({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        ),
        array: Type.Optional(Type.Boolean({ description: 'Is attribute an array?' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/integer/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        required: Type.Boolean({ description: 'Is attribute required?' }),
        min: Type.Optional(
          Type.Integer({ description: 'Minimum value to enforce on new documents' }),
        ),
        max: Type.Optional(
          Type.Integer({ description: 'Maximum value to enforce on new documents' }),
        ),
        default: Type.Integer({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/ip',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Attribute Key.' }),
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.Optional(
          Type.String({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        ),
        array: Type.Optional(Type.Boolean({ description: 'Is attribute an array?' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/ip/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/relationship',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        relatedCollectionId: Type.String({
          description:
            'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
        }),
        type: Type.Union(
          [
            Type.Literal('oneToOne'),
            Type.Literal('manyToOne'),
            Type.Literal('manyToMany'),
            Type.Literal('oneToMany'),
          ],
          { description: 'Relation type' },
        ),
        twoWay: Type.Optional(Type.Boolean({ description: 'Is Two Way?' })),
        key: Type.Optional(Type.String({ description: 'Attribute Key.' })),
        twoWayKey: Type.Optional(Type.String({ description: 'Two Way Attribute Key.' })),
        onDelete: Type.Optional(
          Type.Union([Type.Literal('cascade'), Type.Literal('restrict'), Type.Literal('setNull')], {
            description: 'Constraints option',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/string',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Attribute Key.' }),
        size: Type.Integer({
          description: 'Attribute size for text attributes, in number of characters.',
        }),
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.Optional(
          Type.String({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        ),
        array: Type.Optional(Type.Boolean({ description: 'Is attribute an array?' })),
        encrypt: Type.Optional(
          Type.Boolean({
            description:
              'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/string/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        size: Type.Optional(Type.Integer({ description: 'Maximum size of the string attribute.' })),
        newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/url',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Attribute Key.' }),
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.Optional(
          Type.String({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        ),
        array: Type.Optional(Type.Boolean({ description: 'Is attribute an array?' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/url/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        required: Type.Boolean({ description: 'Is attribute required?' }),
        default: Type.String({
          description:
            'Default value for attribute when not provided. Cannot be set when attribute is required.',
        }),
        newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/:key/relationship',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        onDelete: Type.Optional(
          Type.Union([Type.Literal('cascade'), Type.Literal('restrict'), Type.Literal('setNull')], {
            description: 'Constraints option',
          }),
        ),
        newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        documents: Type.Array(Type.Object({}), {
          description: 'Array of document data as JSON objects. May contain partial documents.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/documents',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        documentId: Type.Optional(
          Type.String({
            description:
              "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        ),
        data: Type.Optional(Type.Object({}, { description: 'Document data as JSON object.' })),
        permissions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
        documents: Type.Optional(
          Type.Array(Type.Object({}), { description: 'Array of documents data as JSON objects.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        queries: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        data: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Document data as JSON object. Include only attribute and value pairs to be updated.',
            },
          ),
        ),
        queries: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        databaseId: Type.String(),
        collectionId: Type.String(),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        databaseId: Type.String(),
        collectionId: Type.String(),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        data: Type.Object(
          {},
          {
            description:
              'Document data as JSON object. Include all required attributes of the document to be created or updated.',
          },
        ),
        permissions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        databaseId: Type.String(),
        collectionId: Type.String(),
        documentId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        databaseId: Type.String(),
        collectionId: Type.String(),
        documentId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        data: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Document data as JSON object. Include only attribute and value pairs to be updated.',
            },
          ),
        ),
        permissions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/decrement',
    tbValidator(
      'param',
      Type.Object({
        databaseId: Type.String(),
        collectionId: Type.String(),
        documentId: Type.String(),
        attribute: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        value: Type.Optional(
          Type.Number({
            description: 'Value to decrement the attribute by. The value must be a number.',
          }),
        ),
        min: Type.Optional(
          Type.Number({
            description:
              'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/increment',
    tbValidator(
      'param',
      Type.Object({
        databaseId: Type.String(),
        collectionId: Type.String(),
        documentId: Type.String(),
        attribute: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        value: Type.Optional(
          Type.Number({
            description: 'Value to increment the attribute by. The value must be a number.',
          }),
        ),
        max: Type.Optional(
          Type.Number({
            description:
              'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/indexes',
    tbValidator('param', Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Index Key.' }),
        type: Type.Union([Type.Literal('key'), Type.Literal('fulltext'), Type.Literal('unique')], {
          description: 'Index type.',
        }),
        attributes: Type.Array(Type.String(), {
          description:
            'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
        }),
        orders: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Array of index orders. Maximum of 100 orders are allowed.',
          }),
        ),
        lengths: Type.Optional(
          Type.Array(Type.Integer(), { description: 'Length of index. Maximum of 100' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    tbValidator(
      'param',
      Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
