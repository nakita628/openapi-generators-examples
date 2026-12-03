import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  IdSchema,
  DataCreateBotSchema,
  InviteBotDestinationSchema,
  DataEditBotSchema,
} from '../components'

export const botsHandler = new Hono()
  .post('/bots/create', sValidator('json', DataCreateBotSchema), (c) => { throw new Error('Not implemented') })
  .get('/bots/:target/invite', sValidator('param', type({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/bots/:target/invite',
    sValidator('param', type({ target: IdSchema })),
    sValidator(
      'query',
      type({
        'permissions?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
      }),
    ),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', InviteBotDestinationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bots/:bot_id', sValidator('param', type({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/bots/:bot_id', sValidator('param', type({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/bots/:bot_id',
    sValidator('param', type({ bot_id: IdSchema })),
    sValidator('json', DataEditBotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bots/@me', (c) => { throw new Error('Not implemented') })
  .get('/bots/:bot_id/discover', sValidator('param', type({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/bots/:bot_id/discover', sValidator('param', type({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/bots/:bot_id/discover', sValidator('param', type({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
