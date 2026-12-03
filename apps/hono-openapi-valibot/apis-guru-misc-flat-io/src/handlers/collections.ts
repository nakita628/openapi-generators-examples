import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(CollectionSchema)) } },
          description: 'List of collections',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections', 'collections.readonly'] }],
      summary: 'List the collections',
      tags: ['Collection'],
    }),
    validator(
      'query',
      v.object({
        parent: v.optional(v.string(), 'root'),
        sort: v.optional(v.picklist(['creationDate', 'title'])),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
      }),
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
          content: { 'application/json': { schema: resolver(CollectionSchema) } },
          description: 'Collection created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Bad collection creation request',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'Create a new collection',
      tags: ['Collection'],
    }),
    validator('json', CollectionCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection',
    describeRoute({
      operationId: 'getCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollectionSchema) } },
          description: 'Collection details',
        },
        '403': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Collection not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections', 'collections.readonly'] }],
      summary: 'Get collection details',
      tags: ['Collection'],
    }),
    validator('param', v.object({ collection: v.string() })),
    validator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection',
    describeRoute({
      operationId: 'editCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollectionSchema) } },
          description: 'Collection details',
        },
        '403': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Collection not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: "Update a collection's metadata",
      tags: ['Collection'],
    }),
    validator('param', v.object({ collection: v.string() })),
    validator('json', CollectionModificationSchema),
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
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Collection not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'Delete the collection',
      tags: ['Collection'],
    }),
    validator('param', v.object({ collection: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(ScoreDetailsSchema)) } },
          description: 'List of scores',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'List the scores contained in a collection',
      tags: ['Collection'],
    }),
    validator('param', v.object({ collection: v.string() })),
    validator(
      'query',
      v.object({
        sharingKey: v.optional(v.string()),
        sort: v.optional(v.picklist(['creationDate', 'modificationDate', 'title'])),
        direction: v.optional(v.picklist(['asc', 'desc'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
      }),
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
          content: { 'application/json': { schema: resolver(ScoreDetailsSchema) } },
          description: 'Score details',
        },
        '403': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Not granted to access to this collection or score',
        },
        '404': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Collection or score not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections', 'collections.add_scores'] }],
      summary: 'Add a score to the collection',
      tags: ['Collection'],
    }),
    validator('param', v.object({ collection: v.string(), score: v.string() })),
    validator('query', v.partial(v.object({ sharingKey: v.string() }))),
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
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Not granted to access to this collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Collection not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'Delete a score from the collection',
      tags: ['Collection'],
    }),
    validator('param', v.object({ collection: v.string(), score: v.string() })),
    validator('query', v.partial(v.object({ sharingKey: v.string() }))),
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
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Not granted to manage this score',
        },
        '404': {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Score not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['collections'] }],
      summary: 'Untrash a collection',
      tags: ['Collection'],
    }),
    validator('param', v.object({ collection: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
