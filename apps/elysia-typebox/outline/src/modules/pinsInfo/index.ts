import { Elysia } from 'elysia'
import { AbilitySchema, ErrorSchema, PinSchema, PolicySchema } from '../../components/schemas'
import { PinsInfoModel } from './model'

export const pinsInfo = new Elysia()
  .model({ Ability: AbilitySchema, Error: ErrorSchema, Pin: PinSchema, Policy: PolicySchema })
  .post('/pins.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: PinsInfoModel.pinsInfoBody,
    response: {
      200: PinsInfoModel.pinsInfoResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: PinsInfoModel.pinsInfoResponse429,
    },
    detail: {
      tags: ['Pins'],
      summary: 'Retrieve a pin',
      description:
        'Retrieve the pin for a document, either within a collection or on the home screen.',
      operationId: 'pinsInfo',
    },
  })
