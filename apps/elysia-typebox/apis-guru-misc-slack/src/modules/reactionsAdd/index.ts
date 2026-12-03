import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ReactionsAddModel } from './model'

export const reactionsAdd = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/reactions.add', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ReactionsAddModel.reactions_addHeaders,
    body: ReactionsAddModel.reactions_addBody,
    response: {
      200: ReactionsAddModel.reactions_addResponse200,
      default: ReactionsAddModel.reactions_addResponsedefault,
    },
    detail: {
      tags: ['reactions'],
      description: 'Adds a reaction to an item.',
      operationId: 'reactions_add',
      security: [{ slackAuth: ['reactions:write'] }],
    },
  })
