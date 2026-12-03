import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        sortBy: z.enum(['createdAt', 'updatedAt']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        currentPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/players', sValidator('json', PlayerCreationPayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/players/:playerId', sValidator('param', z.object({ playerId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/players/:playerId', sValidator('param', z.object({ playerId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/players/:playerId',
    sValidator('param', z.object({ playerId: z.string() })),
    sValidator('json', PlayerUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/players/:playerId/logo',
    sValidator('param', z.object({ playerId: z.string() })),
    sValidator('form', PlayersUploadLogoPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/players/:playerId/logo',
    sValidator('param', z.object({ playerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
