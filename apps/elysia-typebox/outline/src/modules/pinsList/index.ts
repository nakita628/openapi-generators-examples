import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PaginationSchema,
  PinSchema,
  PolicySchema,
} from '../../components/schemas'
import { PinsListModel } from './model'

export const pinsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Pin: PinSchema,
    Policy: PolicySchema,
  })
  .post('/pins.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: PinsListModel.pinsListBody,
    response: {
      200: PinsListModel.pinsListResponse200,
      401: 'Error',
      403: 'Error',
      429: PinsListModel.pinsListResponse429,
    },
    detail: {
      tags: ['Pins'],
      summary: 'List pins',
      description:
        'List the pinned documents for a collection, or for the home screen when no `collectionId` is provided.',
      operationId: 'pinsList',
    },
  })
