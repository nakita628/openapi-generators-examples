import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { StarsAddModel } from './model'

export const starsAdd = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/stars.add', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StarsAddModel.stars_addHeaders,
    body: StarsAddModel.stars_addBody,
    response: {
      200: StarsAddModel.stars_addResponse200,
      default: StarsAddModel.stars_addResponsedefault,
    },
    detail: {
      tags: ['stars'],
      description: 'Adds a star to an item.',
      operationId: 'stars_add',
      security: [{ slackAuth: ['stars:write'] }],
    },
  })
