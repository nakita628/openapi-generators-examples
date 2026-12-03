import { Elysia } from 'elysia'
import {
  SuccessResponseSchema,
  TagRemoveRequestSchema,
  TagResponseSchema,
} from '../../components/schemas'
import { TagModel } from './model'

export const tag = new Elysia()
  .model({
    SuccessResponse: SuccessResponseSchema,
    TagRemoveRequest: TagRemoveRequestSchema,
    TagResponse: TagResponseSchema,
  })
  .get('/tag', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagModel.getTagQuery,
    response: { 200: 'TagResponse' },
    detail: {
      tags: ['Tag'],
      summary: 'Get Tag',
      description: 'Get tag information',
      operationId: 'getTag',
    },
  })
  .post('/tag/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagRemoveRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['Tag'],
      summary: 'Remove Tag',
      description: 'Remove a tag',
      operationId: 'postTagRemove',
    },
  })
