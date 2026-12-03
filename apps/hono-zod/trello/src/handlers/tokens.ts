import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TrelloIDSchema, MemberFieldsSchema, TokenFieldsSchema } from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: TokenFieldsSchema.default('all').exactOptional(),
        webhooks: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('query', z.object({ fields: MemberFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/:token/webhooks', sValidator('param', z.object({ token: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/tokens/:token/webhooks',
    sValidator('param', z.object({ token: z.string() })),
    sValidator(
      'query',
      z.object({
        description: z.string().exactOptional(),
        callbackURL: z.url(),
        idModel: TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', z.object({ token: z.string(), idWebhook: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', z.object({ token: z.string(), idWebhook: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        description: z.string().exactOptional(),
        callbackURL: z.url().exactOptional(),
        idModel: TrelloIDSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', z.object({ token: z.string(), idWebhook: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tokens/:token/', sValidator('param', z.object({ token: z.string() })), (c) => { throw new Error('Not implemented') })
