import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { CommentsAddReactionModel } from './model'

export const commentsAddReaction = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/comments.add_reaction', ({ body }) => { throw new Error('Not implemented') }, {
    body: CommentsAddReactionModel.commentsAddReactionBody,
    response: {
      200: CommentsAddReactionModel.commentsAddReactionResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CommentsAddReactionModel.commentsAddReactionResponse429,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Add a reaction to a comment',
      description: 'Add an emoji reaction to a comment on behalf of the authenticated user.',
      operationId: 'commentsAddReaction',
    },
  })
