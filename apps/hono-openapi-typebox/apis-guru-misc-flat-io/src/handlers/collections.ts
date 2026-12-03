import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CollectionSchema,
  CollectionCreationSchema,
  CollectionModificationSchema,
  FlatErrorResponseSchema,
  ScoreDetailsSchema,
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

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    describeRoute({
      description:
        "Use this method to list the user's collections contained in `parent` (by default in the `root` collection).\nIf no sort option is provided, the collections are sorted by `creationDate` `desc`.\n\nNote that this method will not include the `parent` collection in the listing.\nFor example, if you need the details of the `root` collection, you can use `GET /v2/collections/root`.\n",
      operationId: 'listCollections',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CollectionSchema))),
            },
          },
          description: 'List of collections',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections', 'collections.readonly'] }],
      summary: 'List the collections',
      tags: ['Collection'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parent: Type.Optional(Type.String({ default: 'root' })),
          sort: Type.Optional(Type.Union([Type.Literal('creationDate'), Type.Literal('title')])),
          direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next: Type.Optional(Type.String()),
          previous: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections',
    describeRoute({
      description:
        'This method will create a new collection and add it to your `root` collection.\n',
      operationId: 'createCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionSchema)) },
          },
          description: 'Collection created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Bad collection creation request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'Create a new collection',
      tags: ['Collection'],
    }),
    validator('json', toStandardSchemaV1(CollectionCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection',
    describeRoute({
      operationId: 'getCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionSchema)) },
          },
          description: 'Collection details',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Collection not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections', 'collections.readonly'] }],
      summary: 'Get collection details',
      tags: ['Collection'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection',
    describeRoute({
      operationId: 'editCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionSchema)) },
          },
          description: 'Collection details',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Collection not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: "Update a collection's metadata",
      tags: ['Collection'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection: Type.String() }))),
    validator('json', toStandardSchemaV1(CollectionModificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection',
    describeRoute({
      description:
        'This method will schedule the deletion of the collection. Until deleted, the collection will be available in the `trash`.\n',
      operationId: 'deleteCollection',
      responses: {
        '204': { description: 'Collection deleted' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Collection not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'Delete the collection',
      tags: ['Collection'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection/scores',
    describeRoute({
      description:
        'Use this method to list the scores contained in a collection.\nIf no sort option is provided, the scores are sorted by `modificationDate` `desc`.\n',
      operationId: 'listCollectionScores',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScoreDetailsSchema))),
            },
          },
          description: 'List of scores',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'List the scores contained in a collection',
      tags: ['Collection'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sharingKey: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('creationDate'),
              Type.Literal('modificationDate'),
              Type.Literal('title'),
            ]),
          ),
          direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next: Type.Optional(Type.String()),
          previous: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection/scores/:score',
    describeRoute({
      description:
        'This operation will add a score to a collection. The default behavior will make the score available across multiple collections.\nYou must have the capability `canAddScores` on the provided `collection` to perform the action.\n',
      operationId: 'addScoreToCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreDetailsSchema)) },
          },
          description: 'Score details',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this collection or score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Collection or score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections', 'collections.add_scores'] }],
      summary: 'Add a score to the collection',
      tags: ['Collection'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ collection: Type.String(), score: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection/scores/:score',
    describeRoute({
      description:
        'This method will delete a score from the collection. Unlike [`DELETE /scores/{score}`](#operation/deleteScore), this score will not remove the score from your account, but only from the collection.\nThis can be used to *move* a score from one collection to another, or simply remove a score from one collection when this one is contained in multiple collections.\n',
      operationId: 'deleteScoreFromCollection',
      responses: {
        '204': { description: 'Score removed from the collection' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Collection not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'Delete a score from the collection',
      tags: ['Collection'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ collection: Type.String(), score: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection/untrash',
    describeRoute({
      description:
        'This method will restore the collection by removing it from the `trash` and add it back to the `root` collection.\n',
      operationId: 'untrashCollection',
      responses: {
        '204': { description: 'The score has been untrashed' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to manage this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'Untrash a collection',
      tags: ['Collection'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
