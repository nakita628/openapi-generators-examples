import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  ReactionSchema,
} from '../../components/schemas'
import { ReactionsListModel } from './model'

export const reactionsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Reaction: ReactionSchema,
  })
  .post('/reactions.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: ReactionsListModel.reactionsListBody,
    response: {
      200: ReactionsListModel.reactionsListResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: ReactionsListModel.reactionsListResponse429,
    },
    detail: {
      tags: ['Reactions'],
      summary: 'List reactions',
      description: 'List the emoji reactions that have been added to a comment.',
      operationId: 'reactionsList',
    },
  })
