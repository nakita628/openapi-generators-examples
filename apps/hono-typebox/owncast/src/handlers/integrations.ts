import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  MessageEventSchema,
  SystemMessageSchema,
  MessageVisibilityUpdateSchema,
  AdminConfigValueSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .post('/integrations/chat/system', tbValidator('json', MessageEventSchema), (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat/system', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations/chat/system/client/:clientId',
    tbValidator(
      'param',
      Type.Object({
        clientId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SystemMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/chat/system/client/:clientId',
    tbValidator(
      'param',
      Type.Object({
        clientId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/integrations/chat/user', (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat/user', (c) => { throw new Error('Not implemented') })
  .post('/integrations/chat/send', tbValidator('json', MessageEventSchema), (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat/send', (c) => { throw new Error('Not implemented') })
  .post('/integrations/chat/action', tbValidator('json', MessageEventSchema), (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat/action', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations/chat/messagevisibility',
    tbValidator('json', MessageVisibilityUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/integrations/chat/messagevisibility', (c) => { throw new Error('Not implemented') })
  .get('/integrations/status', (c) => { throw new Error('Not implemented') })
  .post('/integrations/streamtitle', tbValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/integrations/streamtitle', (c) => { throw new Error('Not implemented') })
  .get('/integrations/chat', (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat', (c) => { throw new Error('Not implemented') })
  .get('/integrations/clients', (c) => { throw new Error('Not implemented') })
  .options('/integrations/clients', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/moderation/chat/user/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
