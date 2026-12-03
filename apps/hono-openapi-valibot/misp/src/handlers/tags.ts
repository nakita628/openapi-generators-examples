import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagIdSchema,
  TagNoIdSchema,
  TagListResponseResponse,
  TagResponseResponse,
  DeleteTagResponseResponse,
  EditTagResponseResponse,
  SearchTagResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    describeRoute({
      summary: 'Get tags',
      operationId: 'getTags',
      tags: ['Tags'],
      responses: {
        '200': TagListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/view/:tagId',
    describeRoute({
      summary: 'Get tag by ID',
      operationId: 'getTagById',
      tags: ['Tags'],
      responses: {
        '200': TagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ tagId: TagIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/add',
    describeRoute({
      summary: 'Add tag',
      operationId: 'addTag',
      tags: ['Tags'],
      responses: {
        '200': TagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', TagNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/delete/:tagId',
    describeRoute({
      summary: 'Delete tag',
      operationId: 'deleteTag',
      tags: ['Tags'],
      responses: {
        '200': DeleteTagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ tagId: TagIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/edit/:tagId',
    describeRoute({
      summary: 'Edit tag',
      operationId: 'editTag',
      tags: ['Tags'],
      responses: {
        '200': EditTagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ tagId: TagIdSchema })),
    validator('json', TagNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/search/:tagSearchTerm',
    describeRoute({
      summary: 'Search tag',
      operationId: 'searchTag',
      tags: ['Tags'],
      responses: {
        '200': SearchTagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      v.object({ tagSearchTerm: v.pipe(v.string(), v.metadata({ examples: ['%tlp%'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
