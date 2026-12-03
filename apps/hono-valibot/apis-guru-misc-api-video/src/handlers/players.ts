import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        sortBy: v.optional(v.picklist(['createdAt', 'updatedAt'])),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        currentPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/players', sValidator('json', PlayerCreationPayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/players/:playerId', sValidator('param', v.object({ playerId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/players/:playerId', sValidator('param', v.object({ playerId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/players/:playerId',
    sValidator('param', v.object({ playerId: v.string() })),
    sValidator('json', PlayerUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/players/:playerId/logo',
    sValidator('param', v.object({ playerId: v.string() })),
    sValidator('form', PlayersUploadLogoPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/players/:playerId/logo',
    sValidator('param', v.object({ playerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
