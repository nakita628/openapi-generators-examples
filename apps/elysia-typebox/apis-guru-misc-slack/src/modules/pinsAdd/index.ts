import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { PinsAddModel } from './model'

export const pinsAdd = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/pins.add', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PinsAddModel.pins_addHeaders,
    body: PinsAddModel.pins_addBody,
    response: {
      200: PinsAddModel.pins_addResponse200,
      default: PinsAddModel.pins_addResponsedefault,
    },
    detail: {
      tags: ['pins'],
      description: 'Pins an item to a channel.',
      operationId: 'pins_add',
      security: [{ slackAuth: ['pins:write'] }],
    },
  })
