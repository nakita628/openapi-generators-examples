import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CollectionSchema,
  CollectionCreationSchema,
  CollectionModificationSchema,
  FlatErrorResponseSchema,
  ScoreDetailsSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CollectionSchema))),
            },
          },
          description: 'List of collections',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('root'))),
          sort: Schema.optionalKey(Schema.Literals(['creationDate', 'title'])),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          next: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CollectionSchema)) },
          },
          description: 'Collection created',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Bad collection creation request',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'Create a new collection',
      tags: ['Collection'],
    }),
    validator('json', Schema.toStandardSchemaV1(CollectionCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection',
    describeRoute({
      operationId: 'getCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CollectionSchema)) },
          },
          description: 'Collection details',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Collection not found',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections', 'collections.readonly'] }],
      summary: 'Get collection details',
      tags: ['Collection'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CollectionSchema)) },
          },
          description: 'Collection details',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Collection not found',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: "Update a collection's metadata",
      tags: ['Collection'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CollectionModificationSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Collection not found',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'Delete the collection',
      tags: ['Collection'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ScoreDetailsSchema))),
            },
          },
          description: 'List of scores',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'List the scores contained in a collection',
      tags: ['Collection'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingKey: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['creationDate', 'modificationDate', 'title'])),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          next: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScoreDetailsSchema)) },
          },
          description: 'Score details',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Not granted to access to this collection or score',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Collection or score not found',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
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
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, score: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Collection not found',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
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
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, score: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Not granted to manage this score',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'Untrash a collection',
      tags: ['Collection'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
