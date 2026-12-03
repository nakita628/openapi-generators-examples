import { Elysia } from 'elysia'
import { AbilitySchema, ErrorSchema, PinSchema, PolicySchema } from '../../components/schemas'
import { PinsCreateModel } from './model'

export const pinsCreate = new Elysia()
  .model({ Ability: AbilitySchema, Error: ErrorSchema, Pin: PinSchema, Policy: PolicySchema })
  .post('/pins.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: PinsCreateModel.pinsCreateBody,
    response: {
      200: PinsCreateModel.pinsCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: PinsCreateModel.pinsCreateResponse429,
    },
    detail: {
      tags: ['Pins'],
      summary: 'Pin a document',
      description:
        'Pin a document to the top of a collection or to the home screen. Pinned documents are visible to all members of the workspace. Provide a `collectionId` to pin within a collection, or omit it to pin to the home screen.',
      operationId: 'pinsCreate',
    },
  })
