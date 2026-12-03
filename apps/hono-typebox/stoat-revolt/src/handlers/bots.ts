import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  IdSchema,
  DataCreateBotSchema,
  InviteBotDestinationSchema,
  DataEditBotSchema,
} from '../components'

export const botsHandler = new Hono()
  .post('/bots/create', tbValidator('json', DataCreateBotSchema), (c) => { throw new Error('Not implemented') })
  .get('/bots/:target/invite', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/bots/:target/invite',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        permissions: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', InviteBotDestinationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bots/:bot_id', tbValidator('param', Type.Object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/bots/:bot_id', tbValidator('param', Type.Object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/bots/:bot_id',
    tbValidator('param', Type.Object({ bot_id: IdSchema })),
    tbValidator('json', DataEditBotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bots/@me', (c) => { throw new Error('Not implemented') })
  .get('/bots/:bot_id/discover', tbValidator('param', Type.Object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/bots/:bot_id/discover', tbValidator('param', Type.Object({ bot_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/bots/:bot_id/discover',
    tbValidator('param', Type.Object({ bot_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
