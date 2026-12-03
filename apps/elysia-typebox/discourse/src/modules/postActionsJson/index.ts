import { Elysia } from 'elysia'
import { PostActionsJsonModel } from './model'

export const postActionsJson = new Elysia().post('/post_actions.json', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: PostActionsJsonModel.performPostActionHeaders,
  body: PostActionsJsonModel.performPostActionBody,
  response: { 200: PostActionsJsonModel.performPostActionResponse200 },
  detail: {
    tags: ['Posts'],
    summary: 'Like a post and other actions',
    operationId: 'performPostAction',
  },
})
