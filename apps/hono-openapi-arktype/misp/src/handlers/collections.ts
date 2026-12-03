import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('json', type(type({ 'uuid?': UUIDSchema })).and(BaseCollectionSchema)),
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
    validator('param', type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) })),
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
    validator('param', type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) })),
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
    validator('param', type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) })),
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
    validator('param', type({ filter: "'my_collections' | 'org_collections'" })),
    validator(
      'json',
      type({
        'Collection.uuid?': type('string').narrow(
          (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
        ),
        'Collection.type?': 'string',
        'Collection.name?': type('string').narrow(
          (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
