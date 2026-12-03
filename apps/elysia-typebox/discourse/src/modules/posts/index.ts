import { Elysia } from 'elysia'
import { PostsModel } from './model'

export const posts = new Elysia()
  .get('/posts/:id/replies.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostsModel.postRepliesParams,
    response: { 200: PostsModel.postRepliesResponse200 },
    detail: { tags: ['Posts'], summary: 'List replies to a post', operationId: 'postReplies' },
  })
  .put('/posts/:id/locked.json', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PostsModel.lockPostParams,
    headers: PostsModel.lockPostHeaders,
    body: PostsModel.lockPostBody,
    response: { 200: PostsModel.lockPostResponse200 },
    detail: { tags: ['Posts'], summary: 'Lock a post from being edited', operationId: 'lockPost' },
  })
