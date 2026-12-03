import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  IdSchema,
  DataCreateBotSchema,
  InviteBotDestinationSchema,
  DataEditBotSchema,
} from '../components'

export const botsHandler = new Hono()
  .post('/bots/create', sValidator('json', DataCreateBotSchema), (c) => { throw new Error('Not implemented') })
  .get('/bots/:target/invite', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/bots/:target/invite',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          permissions: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', InviteBotDestinationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bots/:bot_id', sValidator('param', v.object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/bots/:bot_id', sValidator('param', v.object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/bots/:bot_id',
    sValidator('param', v.object({ bot_id: IdSchema })),
    sValidator('json', DataEditBotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bots/@me', (c) => { throw new Error('Not implemented') })
  .get('/bots/:bot_id/discover', sValidator('param', v.object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/bots/:bot_id/discover', sValidator('param', v.object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/bots/:bot_id/discover', sValidator('param', v.object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
