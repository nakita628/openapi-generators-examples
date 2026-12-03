import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { CommentsRemoveReactionModel } from './model'

export const commentsRemoveReaction = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/comments.remove_reaction', ({ body }) => { throw new Error('Not implemented') }, {
    body: CommentsRemoveReactionModel.commentsRemoveReactionBody,
    response: {
      200: CommentsRemoveReactionModel.commentsRemoveReactionResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CommentsRemoveReactionModel.commentsRemoveReactionResponse429,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Remove a reaction from a comment',
      description:
        'Remove an emoji reaction that the authenticated user previously added to a comment.',
      operationId: 'commentsRemoveReaction',
    },
  })
