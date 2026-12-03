import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UUIDSchema,
  CollectionIdSchema,
  BaseCollectionSchema,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
  AddCollectionResponseResponse,
  EditCollectionResponseResponse,
  ViewCollectionResponseResponse,
  CollectionListResponseResponse,
  DeleteCollectionResponseResponse,
} from '../components'

export const collectionsHandler = new Hono()
  .post(
    '/collections/add',
    describeRoute({
      summary: 'Add a collection',
      operationId: 'addCollection',
      tags: ['Collections'],
      responses: {
        '200': AddCollectionResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'json',
      v.intersect([v.partial(v.object({ uuid: UUIDSchema })), BaseCollectionSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/edit/:collectionId',
    describeRoute({
      summary: 'Edit a collection',
      operationId: 'editCollection',
      tags: ['Collections'],
      responses: {
        '200': EditCollectionResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) })),
    validator('json', BaseCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/delete/:collectionId',
    describeRoute({
      summary: 'Delete a collection',
      operationId: 'deleteCollection',
      tags: ['Collections'],
      responses: {
        '200': DeleteCollectionResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/view/:collectionId',
    describeRoute({
      summary: 'View a collection by ID',
      operationId: 'getCollectionById',
      tags: ['Collections'],
      responses: {
        '200': ViewCollectionResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/index/:filter',
    describeRoute({
      summary: 'Get a list of collections with optional filtering',
      operationId: 'getCollections',
      tags: ['Collections'],
      responses: {
        '200': CollectionListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ filter: v.picklist(['my_collections', 'org_collections']) })),
    validator(
      'json',
      v.partial(
        v.object({
          'Collection.uuid': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.metadata({ examples: ['c99506a6-%'] }),
          ),
          'Collection.type': v.pipe(v.string(), v.metadata({ examples: ['campaign%'] })),
          'Collection.name': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(191)),
            v.metadata({ examples: ['APT Campaign%'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
