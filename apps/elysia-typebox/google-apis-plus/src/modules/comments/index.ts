import { Elysia } from 'elysia'
import { CommentSchema } from '../../components/schemas'
import { CommentsModel } from './model'

export const comments = new Elysia()
  .model({ Comment: CommentSchema })
  .get('/comments/:commentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.plusCommentsGetParams,
    query: CommentsModel.plusCommentsGetQuery,
    response: { 200: 'Comment' },
    detail: {
      tags: ['comments'],
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      operationId: 'plus.comments.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.login'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/plus.me'],
          Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
        },
      ],
    },
  })
