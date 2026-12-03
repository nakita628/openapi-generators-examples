import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IdSchema,
  DataCreateBotSchema,
  InviteBotDestinationSchema,
  DataEditBotSchema,
} from '../components'

export const botsHandler = new Hono()
  .post('/bots/create', sValidator('json', DataCreateBotSchema), (c) => { throw new Error('Not implemented') })
  .get('/bots/:target/invite', sValidator('param', z.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/bots/:target/invite',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator(
      'query',
      z.object({
        permissions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', InviteBotDestinationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bots/:bot_id', sValidator('param', z.object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/bots/:bot_id', sValidator('param', z.object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/bots/:bot_id',
    sValidator('param', z.object({ bot_id: IdSchema })),
    sValidator('json', DataEditBotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bots/@me', (c) => { throw new Error('Not implemented') })
  .get('/bots/:bot_id/discover', sValidator('param', z.object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/bots/:bot_id/discover', sValidator('param', z.object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/bots/:bot_id/discover', sValidator('param', z.object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
