import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const databasesHandler = new Hono()
  .get(
    '/databases',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ databaseId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.Boolean.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.String.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default value for attribute when not provided. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/email/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.String.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/enum',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/enum/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/float',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/float/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/integer',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/integer/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/ip',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default value for attribute when not provided. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/ip/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.String.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/relationship',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/string',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
          encrypt: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/string/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/url',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({ description: 'Attribute Key.' }),
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default value for attribute when not provided. Cannot be set when attribute is required.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is attribute an array?' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/url/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          required: Schema.Boolean.annotate({ description: 'Is attribute required?' }),
          default: Schema.String.annotate({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/:key/relationship',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          onDelete: Schema.optionalKey(
            Schema.Literals(['cascade', 'restrict', 'setNull']).annotate({
              description: 'Constraints option',
            }),
          ),
          newKey: Schema.optionalKey(Schema.String.annotate({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documents: Schema.Array(Schema.Struct({})).annotate({
            description: 'Array of document data as JSON objects. May contain partial documents.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/decrement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
          attribute: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/increment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          documentId: Schema.String,
          attribute: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/indexes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ databaseId: Schema.String, collectionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({ description: 'Index Key.' }),
          type: Schema.Literals(['key', 'fulltext', 'unique']).annotate({
            description: 'Index type.',
          }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databaseId: Schema.String,
          collectionId: Schema.String,
          key: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
