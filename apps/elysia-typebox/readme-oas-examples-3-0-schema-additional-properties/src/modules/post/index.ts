import { Elysia } from 'elysia'
import { RefSchema, RefWithRefSchema } from '../../components/schemas'
import { PostModel } from './model'

export const post = new Elysia()
  .model({ Ref: RefSchema, RefWithRef: RefWithRefSchema })
  .post('/post', ({ body }) => { throw new Error('Not implemented') }, {
    body: PostModel.postPostBody,
    response: { 200: PostModel.postPostResponse200 },
    detail: {
      tags: [],
      summary: 'Should allow additionalProperties in JSON schema',
      operationId: 'postPost',
    },
  })
