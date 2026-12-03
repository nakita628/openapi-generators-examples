import { Elysia } from 'elysia'
import { AbilitySchema, ErrorSchema, PinSchema, PolicySchema } from '../../components/schemas'
import { PinsUpdateModel } from './model'

export const pinsUpdate = new Elysia()
  .model({ Ability: AbilitySchema, Error: ErrorSchema, Pin: PinSchema, Policy: PolicySchema })
  .post('/pins.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: PinsUpdateModel.pinsUpdateBody,
    response: {
      200: PinsUpdateModel.pinsUpdateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: PinsUpdateModel.pinsUpdateResponse429,
    },
    detail: {
      tags: ['Pins'],
      summary: 'Update a pin',
      description: 'Update the position of an existing pin, used to reorder pinned documents.',
      operationId: 'pinsUpdate',
    },
  })
