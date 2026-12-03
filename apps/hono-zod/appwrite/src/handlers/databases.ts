import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const databasesHandler = new Hono()
  .get(
    '/databases',
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases',
    sValidator(
      'json',
      z.object({
        databaseId: z
          .string()
          .meta({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Database name. Max length: 128 chars.' }),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is the database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId',
    sValidator('param', z.object({ databaseId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId',
    sValidator('param', z.object({ databaseId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Database name. Max length: 128 chars.' }),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is database enabled? When set to 'disabled', users cannot access the database but Server SDKs with an API key can still read and write to the database. No data is lost when this is toggled.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId',
    sValidator('param', z.object({ databaseId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections',
    sValidator('param', z.object({ databaseId: z.string() })),
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections',
    sValidator('param', z.object({ databaseId: z.string() })),
    sValidator(
      'json',
      z.object({
        collectionId: z
          .string()
          .meta({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Collection name. Max length: 128 chars.' }),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permissions strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        documentSecurity: z
          .boolean()
          .meta({
            description:
              'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Collection name. Max length: 128 chars.' }),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        documentSecurity: z
          .boolean()
          .meta({
            description:
              'Enables configuring permissions for individual documents. A user needs one of document or collection level permissions to access a document. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is collection enabled? When set to 'disabled', users cannot access the collection but Server SDKs with and API key can still read and write to the collection. No data is lost when this is toggled.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .boolean()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .boolean()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for the attribute in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/email',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/email/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/enum',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Attribute Key.' }),
        elements: z
          .array(z.string())
          .meta({
            description:
              'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
          }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/enum/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        elements: z
          .array(z.string())
          .meta({
            description:
              'Array of elements in enumerated type. Uses length of longest element to determine size. Maximum of 100 elements are allowed, each 255 characters long.',
          }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/float',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        min: z
          .number()
          .meta({ description: 'Minimum value to enforce on new documents' })
          .exactOptional(),
        max: z
          .number()
          .meta({ description: 'Maximum value to enforce on new documents' })
          .exactOptional(),
        default: z
          .number()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/float/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        min: z
          .number()
          .meta({ description: 'Minimum value to enforce on new documents' })
          .exactOptional(),
        max: z
          .number()
          .meta({ description: 'Maximum value to enforce on new documents' })
          .exactOptional(),
        default: z
          .number()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/integer',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        min: z
          .int()
          .meta({ description: 'Minimum value to enforce on new documents' })
          .exactOptional(),
        max: z
          .int()
          .meta({ description: 'Maximum value to enforce on new documents' })
          .exactOptional(),
        default: z
          .int()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/integer/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        min: z
          .int()
          .meta({ description: 'Minimum value to enforce on new documents' })
          .exactOptional(),
        max: z
          .int()
          .meta({ description: 'Maximum value to enforce on new documents' })
          .exactOptional(),
        default: z
          .int()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/ip',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/ip/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/relationship',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        relatedCollectionId: z
          .string()
          .meta({
            description:
              'Related Collection ID. You can create a new collection using the Database service [server integration](https://appwrite.io/docs/server/databases#databasesCreateCollection).',
          }),
        type: z
          .enum(['oneToOne', 'manyToOne', 'manyToMany', 'oneToMany'])
          .meta({ description: 'Relation type' }),
        twoWay: z.boolean().meta({ description: 'Is Two Way?' }).exactOptional(),
        key: z.string().meta({ description: 'Attribute Key.' }).exactOptional(),
        twoWayKey: z.string().meta({ description: 'Two Way Attribute Key.' }).exactOptional(),
        onDelete: z
          .enum(['cascade', 'restrict', 'setNull'])
          .meta({ description: 'Constraints option' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/string',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Attribute Key.' }),
        size: z
          .int()
          .meta({ description: 'Attribute size for text attributes, in number of characters.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
        encrypt: z
          .boolean()
          .meta({
            description:
              'Toggle encryption for the attribute. Encryption enhances security by not storing any plain text values in the database. However, encrypted attributes cannot be queried.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/string/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        size: z
          .int()
          .meta({ description: 'Maximum size of the string attribute.' })
          .exactOptional(),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/url',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Attribute Key.' }),
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          })
          .exactOptional(),
        array: z.boolean().meta({ description: 'Is attribute an array?' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/url/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        required: z.boolean().meta({ description: 'Is attribute required?' }),
        default: z
          .string()
          .meta({
            description:
              'Default value for attribute when not provided. Cannot be set when attribute is required.',
          }),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/:key/relationship',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        onDelete: z
          .enum(['cascade', 'restrict', 'setNull'])
          .meta({ description: 'Constraints option' })
          .exactOptional(),
        newKey: z.string().meta({ description: 'New attribute key.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        documents: z
          .array(z.object({}))
          .meta({
            description: 'Array of document data as JSON objects. May contain partial documents.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        documentId: z
          .string()
          .meta({
            description:
              "Document ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          })
          .exactOptional(),
        data: z.object({}).meta({ description: 'Document data as JSON object.' }).exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permissions strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        documents: z
          .array(z.object({}))
          .meta({ description: 'Array of documents data as JSON objects.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        queries: z
          .array(z.string())
          .meta({
            description:
              'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        data: z
          .object({})
          .meta({
            description:
              'Document data as JSON object. Include only attribute and value pairs to be updated.',
          })
          .exactOptional(),
        queries: z
          .array(z.string())
          .meta({
            description:
              'Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), documentId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), documentId: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        data: z
          .object({})
          .meta({
            description:
              'Document data as JSON object. Include all required attributes of the document to be created or updated.',
          }),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), documentId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), documentId: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        data: z
          .object({})
          .meta({
            description:
              'Document data as JSON object. Include only attribute and value pairs to be updated.',
          })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permissions strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/decrement',
    sValidator(
      'param',
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        documentId: z.string(),
        attribute: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        value: z
          .number()
          .meta({ description: 'Value to decrement the attribute by. The value must be a number.' })
          .exactOptional(),
        min: z
          .number()
          .meta({
            description:
              'Minimum value for the attribute. If the current value is lesser than this value, an exception will be thrown.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/increment',
    sValidator(
      'param',
      z.object({
        databaseId: z.string(),
        collectionId: z.string(),
        documentId: z.string(),
        attribute: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        value: z
          .number()
          .meta({ description: 'Value to increment the attribute by. The value must be a number.' })
          .exactOptional(),
        max: z
          .number()
          .meta({
            description:
              'Maximum value for the attribute. If the current value is greater than this value, an error will be thrown.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/indexes',
    sValidator('param', z.object({ databaseId: z.string(), collectionId: z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Index Key.' }),
        type: z.enum(['key', 'fulltext', 'unique']).meta({ description: 'Index type.' }),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of attributes to index. Maximum of 100 attributes are allowed, each 32 characters long.',
          }),
        orders: z
          .array(z.string())
          .meta({ description: 'Array of index orders. Maximum of 100 orders are allowed.' })
          .exactOptional(),
        lengths: z
          .array(z.int())
          .meta({ description: 'Length of index. Maximum of 100' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    sValidator(
      'param',
      z.object({ databaseId: z.string(), collectionId: z.string(), key: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
