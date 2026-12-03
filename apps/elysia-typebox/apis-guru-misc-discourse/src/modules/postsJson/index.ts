import { Elysia } from 'elysia'
import { PostsJsonModel } from './model'

export const postsJson = new Elysia()
  .get('/posts.json', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PostsJsonModel.listPostsQuery,
    headers: PostsJsonModel.listPostsHeaders,
    response: { 200: PostsJsonModel.listPostsResponse200 },
    detail: {
      tags: ['Posts'],
      summary: 'List latest posts across topics',
      operationId: 'listPosts',
    },
  })
  .post('/posts.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: PostsJsonModel.createTopicPostPMBody,
    response: { 200: PostsJsonModel.createTopicPostPMResponse200 },
    detail: {
      tags: ['Posts', 'Topics', 'Private Messages'],
      summary: 'Creates a new topic, a new post, or a private message',
      operationId: 'createTopicPostPM',
    },
  })
