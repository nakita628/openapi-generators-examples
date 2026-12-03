import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocumentListSchema,
  CollectionListSchema,
  DatabaseListSchema,
  IndexListSchema,
  DatabaseSchema,
  CollectionSchema,
  AttributeListSchema,
  AttributeStringSchema,
  AttributeIntegerSchema,
  AttributeFloatSchema,
  AttributeBooleanSchema,
  AttributeEmailSchema,
  AttributeEnumSchema,
  AttributeIpSchema,
  AttributeUrlSchema,
  AttributeDatetimeSchema,
  AttributeRelationshipSchema,
  IndexSchema,
  DocumentSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const databasesHandler = new Hono()
  .get(
    '/databases',
    describeRoute({
      summary: 'List databases',
      operationId: 'databasesList',
      tags: ['databases'],
      description:
        'Get a list of all databases from the current Appwrite project. You can use the search parameter to filter your results.',
      responses: {
        '200': {
          description: 'Databases List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DatabaseListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
          search: Type.Optional(Type.String({ default: '' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases',
    describeRoute({
      summary: 'Create database',
      operationId: 'databasesCreate',
      tags: ['databases'],
      description: 'Create a new Database.\n',
      responses: {
        '201': {
          description: 'Database',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatabaseSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId',
    describeRoute({
      summary: 'Get database',
      operationId: 'databasesGet',
      tags: ['databases'],
      description:
        'Get a database by its unique ID. This endpoint response returns a JSON object with the database metadata.',
      responses: {
        '200': {
          description: 'Database',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatabaseSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ databaseId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId',
    describeRoute({
      summary: 'Update database',
      operationId: 'databasesUpdate',
      tags: ['databases'],
      description: 'Update a database by its unique ID.',
      responses: {
        '200': {
          description: 'Database',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatabaseSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ databaseId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId',
    describeRoute({
      summary: 'Delete database',
      operationId: 'databasesDelete',
      tags: ['databases'],
      description:
        'Delete a database by its unique ID. Only API keys with with databases.write scope can delete a database.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ databaseId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections',
    describeRoute({
      summary: 'List collections',
      operationId: 'databasesListCollections',
      tags: ['databases'],
      description:
        'Get a list of all collections that belong to the provided databaseId. You can use the search parameter to filter your results.',
      responses: {
        '200': {
          description: 'Collections List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ databaseId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
          search: Type.Optional(Type.String({ default: '' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections',
    describeRoute({
      summary: 'Create collection',
      operationId: 'databasesCreateCollection',
      tags: ['databases'],
      description:
        'Create a new Collection. Before using this route, you should create a new database resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
      responses: {
        '201': {
          description: 'Collection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ databaseId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId',
    describeRoute({
      summary: 'Get collection',
      operationId: 'databasesGetCollection',
      tags: ['databases'],
      description:
        'Get a collection by its unique ID. This endpoint response returns a JSON object with the collection metadata.',
      responses: {
        '200': {
          description: 'Collection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId',
    describeRoute({
      summary: 'Update collection',
      operationId: 'databasesUpdateCollection',
      tags: ['databases'],
      description: 'Update a collection by its unique ID.',
      responses: {
        '200': {
          description: 'Collection',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId',
    describeRoute({
      summary: 'Delete collection',
      operationId: 'databasesDeleteCollection',
      tags: ['databases'],
      description:
        'Delete a collection by its unique ID. Only users with write permissions have access to delete this resource.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes',
    describeRoute({
      summary: 'List attributes',
      operationId: 'databasesListAttributes',
      tags: ['databases'],
      description: 'List attributes in the collection.',
      responses: {
        '200': {
          description: 'Attributes List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean',
    describeRoute({
      summary: 'Create boolean attribute',
      operationId: 'databasesCreateBooleanAttribute',
      tags: ['databases'],
      description: 'Create a boolean attribute.\n',
      responses: {
        '202': {
          description: 'AttributeBoolean',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeBooleanSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean/:key',
    describeRoute({
      summary: 'Update boolean attribute',
      operationId: 'databasesUpdateBooleanAttribute',
      tags: ['databases'],
      description:
        'Update a boolean attribute. Changing the `default` value will not update already existing documents.',
      responses: {
        '200': {
          description: 'AttributeBoolean',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeBooleanSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          required: Type.Boolean({ description: 'Is attribute required?' }),
          default: Type.Boolean({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime',
    describeRoute({
      summary: 'Create datetime attribute',
      operationId: 'databasesCreateDatetimeAttribute',
      tags: ['databases'],
      description: 'Create a date time attribute according to the ISO 8601 standard.',
      responses: {
        '202': {
          description: 'AttributeDatetime',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeDatetimeSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime/:key',
    describeRoute({
      summary: 'Update dateTime attribute',
      operationId: 'databasesUpdateDatetimeAttribute',
      tags: ['databases'],
      description:
        'Update a date time attribute. Changing the `default` value will not update already existing documents.',
      responses: {
        '200': {
          description: 'AttributeDatetime',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeDatetimeSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          required: Type.Boolean({ description: 'Is attribute required?' }),
          default: Type.String({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/email',
    describeRoute({
      summary: 'Create email attribute',
      operationId: 'databasesCreateEmailAttribute',
      tags: ['databases'],
      description: 'Create an email attribute.\n',
      responses: {
        '202': {
          description: 'AttributeEmail',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeEmailSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/email/:key',
    describeRoute({
      summary: 'Update email attribute',
      operationId: 'databasesUpdateEmailAttribute',
      tags: ['databases'],
      description:
        'Update an email attribute. Changing the `default` value will not update already existing documents.\n',
      responses: {
        '200': {
          description: 'AttributeEmail',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeEmailSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          required: Type.Boolean({ description: 'Is attribute required?' }),
          default: Type.String({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/enum',
    describeRoute({
      summary: 'Create enum attribute',
      operationId: 'databasesCreateEnumAttribute',
      tags: ['databases'],
      description:
        'Create an enumeration attribute. The `elements` param acts as a white-list of accepted values for this attribute. \n',
      responses: {
        '202': {
          description: 'AttributeEnum',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeEnumSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/enum/:key',
    describeRoute({
      summary: 'Update enum attribute',
      operationId: 'databasesUpdateEnumAttribute',
      tags: ['databases'],
      description:
        'Update an enum attribute. Changing the `default` value will not update already existing documents.\n',
      responses: {
        '200': {
          description: 'AttributeEnum',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeEnumSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/float',
    describeRoute({
      summary: 'Create float attribute',
      operationId: 'databasesCreateFloatAttribute',
      tags: ['databases'],
      description:
        'Create a float attribute. Optionally, minimum and maximum values can be provided.\n',
      responses: {
        '202': {
          description: 'AttributeFloat',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeFloatSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/float/:key',
    describeRoute({
      summary: 'Update float attribute',
      operationId: 'databasesUpdateFloatAttribute',
      tags: ['databases'],
      description:
        'Update a float attribute. Changing the `default` value will not update already existing documents.\n',
      responses: {
        '200': {
          description: 'AttributeFloat',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeFloatSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/integer',
    describeRoute({
      summary: 'Create integer attribute',
      operationId: 'databasesCreateIntegerAttribute',
      tags: ['databases'],
      description:
        'Create an integer attribute. Optionally, minimum and maximum values can be provided.\n',
      responses: {
        '202': {
          description: 'AttributeInteger',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeIntegerSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/integer/:key',
    describeRoute({
      summary: 'Update integer attribute',
      operationId: 'databasesUpdateIntegerAttribute',
      tags: ['databases'],
      description:
        'Update an integer attribute. Changing the `default` value will not update already existing documents.\n',
      responses: {
        '200': {
          description: 'AttributeInteger',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeIntegerSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/ip',
    describeRoute({
      summary: 'Create IP address attribute',
      operationId: 'databasesCreateIpAttribute',
      tags: ['databases'],
      description: 'Create IP address attribute.\n',
      responses: {
        '202': {
          description: 'AttributeIP',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeIpSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/ip/:key',
    describeRoute({
      summary: 'Update IP address attribute',
      operationId: 'databasesUpdateIpAttribute',
      tags: ['databases'],
      description:
        'Update an ip attribute. Changing the `default` value will not update already existing documents.\n',
      responses: {
        '200': {
          description: 'AttributeIP',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeIpSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          required: Type.Boolean({ description: 'Is attribute required?' }),
          default: Type.String({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/relationship',
    describeRoute({
      summary: 'Create relationship attribute',
      operationId: 'databasesCreateRelationshipAttribute',
      tags: ['databases'],
      description:
        'Create relationship attribute. [Learn more about relationship attributes](https://appwrite.io/docs/databases-relationships#relationship-attributes).\n',
      responses: {
        '202': {
          description: 'AttributeRelationship',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttributeRelationshipSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
            Type.Union(
              [Type.Literal('cascade'), Type.Literal('restrict'), Type.Literal('setNull')],
              { description: 'Constraints option' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/string',
    describeRoute({
      summary: 'Create string attribute',
      operationId: 'databasesCreateStringAttribute',
      tags: ['databases'],
      description: 'Create a string attribute.\n',
      responses: {
        '202': {
          description: 'AttributeString',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeStringSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/string/:key',
    describeRoute({
      summary: 'Update string attribute',
      operationId: 'databasesUpdateStringAttribute',
      tags: ['databases'],
      description:
        'Update a string attribute. Changing the `default` value will not update already existing documents.\n',
      responses: {
        '200': {
          description: 'AttributeString',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeStringSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          required: Type.Boolean({ description: 'Is attribute required?' }),
          default: Type.String({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          size: Type.Optional(
            Type.Integer({ description: 'Maximum size of the string attribute.' }),
          ),
          newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/url',
    describeRoute({
      summary: 'Create URL attribute',
      operationId: 'databasesCreateUrlAttribute',
      tags: ['databases'],
      description: 'Create a URL attribute.\n',
      responses: {
        '202': {
          description: 'AttributeURL',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeUrlSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/url/:key',
    describeRoute({
      summary: 'Update URL attribute',
      operationId: 'databasesUpdateUrlAttribute',
      tags: ['databases'],
      description:
        'Update an url attribute. Changing the `default` value will not update already existing documents.\n',
      responses: {
        '200': {
          description: 'AttributeURL',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttributeUrlSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          required: Type.Boolean({ description: 'Is attribute required?' }),
          default: Type.String({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
          newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    describeRoute({
      summary: 'Get attribute',
      operationId: 'databasesGetAttribute',
      tags: ['databases'],
      description: 'Get attribute by ID.',
      responses: {
        '200': {
          description:
            'AttributeBoolean, or AttributeInteger, or AttributeFloat, or AttributeEmail, or AttributeEnum, or AttributeURL, or AttributeIP, or AttributeDatetime, or AttributeRelationship, or AttributeString',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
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
              ),
            },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    describeRoute({
      summary: 'Delete attribute',
      operationId: 'databasesDeleteAttribute',
      tags: ['databases'],
      description: 'Deletes an attribute.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/:key/relationship',
    describeRoute({
      summary: 'Update relationship attribute',
      operationId: 'databasesUpdateRelationshipAttribute',
      tags: ['databases'],
      description:
        'Update relationship attribute. [Learn more about relationship attributes](https://appwrite.io/docs/databases-relationships#relationship-attributes).\n',
      responses: {
        '200': {
          description: 'AttributeRelationship',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttributeRelationshipSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          onDelete: Type.Optional(
            Type.Union(
              [Type.Literal('cascade'), Type.Literal('restrict'), Type.Literal('setNull')],
              { description: 'Constraints option' },
            ),
          ),
          newKey: Type.Optional(Type.String({ description: 'New attribute key.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents',
    describeRoute({
      summary: 'List documents',
      operationId: 'databasesListDocuments',
      tags: ['databases'],
      description:
        "Get a list of all the user's documents in a given collection. You can use the query params to filter your results.",
      responses: {
        '200': {
          description: 'Documents List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents',
    describeRoute({
      summary: 'Upsert documents',
      operationId: 'databasesUpsertDocuments',
      tags: ['databases'],
      description:
        'Create or update Documents. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.\n',
      responses: {
        '200': {
          description: 'Documents List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          documents: Type.Array(Type.Object({}), {
            description: 'Array of document data as JSON objects. May contain partial documents.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/documents',
    describeRoute({
      summary: 'Create document',
      operationId: 'databasesCreateDocument',
      tags: ['databases'],
      description:
        'Create a new Document. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
      responses: {
        '201': {
          description: 'Document',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
            Type.Array(Type.Object({}), {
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
    describeRoute({
      summary: 'Delete documents',
      operationId: 'databasesDeleteDocuments',
      tags: ['databases'],
      description:
        'Bulk delete documents using queries, if no queries are passed then all documents are deleted.',
      responses: {
        '200': {
          description: 'Documents List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          queries: Type.Optional(
            Type.Array(Type.String(), {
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
    describeRoute({
      summary: 'Update documents',
      operationId: 'databasesUpdateDocuments',
      tags: ['databases'],
      description:
        'Update all documents that match your queries, if no queries are submitted then all documents are updated. You can pass only specific fields to be updated.',
      responses: {
        '200': {
          description: 'Documents List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    describeRoute({
      summary: 'Get document',
      operationId: 'databasesGetDocument',
      tags: ['databases'],
      description:
        'Get a document by its unique ID. This endpoint response returns a JSON object with the document data.',
      responses: {
        '200': {
          description: 'Document',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          databaseId: Type.String(),
          collectionId: Type.String(),
          documentId: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    describeRoute({
      summary: 'Upsert document',
      operationId: 'databasesUpsertDocument',
      tags: ['databases'],
      description:
        'Create or update a Document. Before using this route, you should create a new collection resource using either a [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection) API or directly from your database console.',
      responses: {
        '200': {
          description: 'Document',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          databaseId: Type.String(),
          collectionId: Type.String(),
          documentId: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    describeRoute({
      summary: 'Delete document',
      operationId: 'databasesDeleteDocument',
      tags: ['databases'],
      description: 'Delete a document by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          databaseId: Type.String(),
          collectionId: Type.String(),
          documentId: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    describeRoute({
      summary: 'Update document',
      operationId: 'databasesUpdateDocument',
      tags: ['databases'],
      description:
        'Update a document by its unique ID. Using the patch method you can pass only specific fields that will get updated.',
      responses: {
        '200': {
          description: 'Document',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          databaseId: Type.String(),
          collectionId: Type.String(),
          documentId: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/decrement',
    describeRoute({
      summary: 'Decrement document attribute',
      operationId: 'databasesDecrementDocumentAttribute',
      tags: ['databases'],
      description: 'Decrement a specific attribute of a document by a given value.',
      responses: {
        '200': {
          description: 'Document',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) } },
        },
      },
      security: [{ Project: [], Key: [], Session: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          databaseId: Type.String(),
          collectionId: Type.String(),
          documentId: Type.String(),
          attribute: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/increment',
    describeRoute({
      summary: 'Increment document attribute',
      operationId: 'databasesIncrementDocumentAttribute',
      tags: ['databases'],
      description: 'Increment a specific attribute of a document by a given value.',
      responses: {
        '200': {
          description: 'Document',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) } },
        },
      },
      security: [{ Project: [], Key: [], Session: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          databaseId: Type.String(),
          collectionId: Type.String(),
          documentId: Type.String(),
          attribute: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes',
    describeRoute({
      summary: 'List indexes',
      operationId: 'databasesListIndexes',
      tags: ['databases'],
      description: 'List indexes in the collection.',
      responses: {
        '200': {
          description: 'Indexes List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IndexListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/indexes',
    describeRoute({
      summary: 'Create index',
      operationId: 'databasesCreateIndex',
      tags: ['databases'],
      description:
        'Creates an index on the attributes listed. Your index should include all the attributes you will query in a single request.\nAttributes can be `key`, `fulltext`, and `unique`.',
      responses: {
        '202': {
          description: 'Index',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IndexSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ databaseId: Type.String(), collectionId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          key: Type.String({ description: 'Index Key.' }),
          type: Type.Union(
            [Type.Literal('key'), Type.Literal('fulltext'), Type.Literal('unique')],
            { description: 'Index type.' },
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    describeRoute({
      summary: 'Get index',
      operationId: 'databasesGetIndex',
      tags: ['databases'],
      description: 'Get index by ID.',
      responses: {
        '200': {
          description: 'Index',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IndexSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    describeRoute({
      summary: 'Delete index',
      operationId: 'databasesDeleteIndex',
      tags: ['databases'],
      description: 'Delete an index.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ databaseId: Type.String(), collectionId: Type.String(), key: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
