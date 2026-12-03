import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  MessageEventSchema,
  SystemMessageSchema,
  MessageVisibilityUpdateSchema,
  AdminConfigValueSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .post('/integrations/chat/system', sValidator('json', MessageEventSchema), (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat/system', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations/chat/system/client/:clientId',
    sValidator(
      'param',
      v.object({
        clientId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', SystemMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/integrations/chat/system/client/:clientId',
    sValidator(
      'param',
      v.object({
        clientId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/integrations/chat/user', (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat/user', (c) => { throw new Error('Not implemented') })
  .post('/integrations/chat/send', sValidator('json', MessageEventSchema), (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat/send', (c) => { throw new Error('Not implemented') })
  .post('/integrations/chat/action', sValidator('json', MessageEventSchema), (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat/action', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations/chat/messagevisibility',
    sValidator('json', MessageVisibilityUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/integrations/chat/messagevisibility', (c) => { throw new Error('Not implemented') })
  .get('/integrations/status', (c) => { throw new Error('Not implemented') })
  .post('/integrations/streamtitle', sValidator('json', AdminConfigValueSchema), (c) => { throw new Error('Not implemented') })
  .options('/integrations/streamtitle', (c) => { throw new Error('Not implemented') })
  .get('/integrations/chat', (c) => { throw new Error('Not implemented') })
  .options('/integrations/chat', (c) => { throw new Error('Not implemented') })
  .get('/integrations/clients', (c) => { throw new Error('Not implemented') })
  .options('/integrations/clients', (c) => { throw new Error('Not implemented') })
  .get(
    '/integrations/moderation/chat/user/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
