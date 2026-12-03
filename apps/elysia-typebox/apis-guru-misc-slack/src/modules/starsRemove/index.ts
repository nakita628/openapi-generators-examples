import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { StarsRemoveModel } from './model'

export const starsRemove = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/stars.remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StarsRemoveModel.stars_removeHeaders,
    body: StarsRemoveModel.stars_removeBody,
    response: {
      200: StarsRemoveModel.stars_removeResponse200,
      default: StarsRemoveModel.stars_removeResponsedefault,
    },
    detail: {
      tags: ['stars'],
      description: 'Removes a star from an item.',
      operationId: 'stars_remove',
      security: [{ slackAuth: ['stars:write'] }],
    },
  })
