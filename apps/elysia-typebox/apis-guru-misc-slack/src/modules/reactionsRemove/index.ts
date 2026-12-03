import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ReactionsRemoveModel } from './model'

export const reactionsRemove = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/reactions.remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ReactionsRemoveModel.reactions_removeHeaders,
    body: ReactionsRemoveModel.reactions_removeBody,
    response: {
      200: ReactionsRemoveModel.reactions_removeResponse200,
      default: ReactionsRemoveModel.reactions_removeResponsedefault,
    },
    detail: {
      tags: ['reactions'],
      description: 'Removes a reaction from an item.',
      operationId: 'reactions_remove',
      security: [{ slackAuth: ['reactions:write'] }],
    },
  })
