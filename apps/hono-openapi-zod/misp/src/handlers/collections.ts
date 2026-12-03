import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.intersection(z.object({ uuid: UUIDSchema.exactOptional() }), BaseCollectionSchema),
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
    validator('param', z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) })),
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
    validator('param', z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) })),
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
    validator('param', z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) })),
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
    validator('param', z.object({ filter: z.enum(['my_collections', 'org_collections']) })),
    validator(
      'json',
      z.object({
        'Collection.uuid': z
          .string()
          .max(36)
          .meta({ examples: ['c99506a6-%'] })
          .exactOptional(),
        'Collection.type': z
          .string()
          .meta({ examples: ['campaign%'] })
          .exactOptional(),
        'Collection.name': z
          .string()
          .max(191)
          .meta({ examples: ['APT Campaign%'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
