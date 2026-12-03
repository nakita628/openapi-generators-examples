import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PlayerCreationPayloadSchema,
  PlayerUpdatePayloadSchema,
  PlayersUploadLogoPayloadSchema,
} from '../components'

export const playersHandler = new Hono()
  .get(
    '/players',
    sValidator(
      'query',
      type({
        'sortBy?': "'createdAt' | 'updatedAt'",
        'sortOrder?': "'asc' | 'desc'",
        'currentPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/players', sValidator('json', PlayerCreationPayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/players/:playerId', sValidator('param', type({ playerId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/players/:playerId', sValidator('param', type({ playerId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/players/:playerId',
    sValidator('param', type({ playerId: 'string' })),
    sValidator('json', PlayerUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/players/:playerId/logo',
    sValidator('param', type({ playerId: 'string' })),
    sValidator('form', PlayersUploadLogoPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/players/:playerId/logo', sValidator('param', type({ playerId: 'string' })), (c) => { throw new Error('Not implemented') })
