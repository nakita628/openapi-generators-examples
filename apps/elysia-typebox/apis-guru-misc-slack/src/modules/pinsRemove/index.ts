import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { PinsRemoveModel } from './model'

export const pinsRemove = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/pins.remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PinsRemoveModel.pins_removeHeaders,
    body: PinsRemoveModel.pins_removeBody,
    response: {
      200: PinsRemoveModel.pins_removeResponse200,
      default: PinsRemoveModel.pins_removeResponsedefault,
    },
    detail: {
      tags: ['pins'],
      description: 'Un-pins an item from a channel.',
      operationId: 'pins_remove',
      security: [{ slackAuth: ['pins:write'] }],
    },
  })
