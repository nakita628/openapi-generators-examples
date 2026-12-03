import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TrelloIDSchema, MemberFieldsSchema, TokenFieldsSchema } from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(TokenFieldsSchema, 'all'),
        webhooks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('query', v.object({ fields: v.optional(MemberFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tokens/:token/webhooks', sValidator('param', v.object({ token: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/tokens/:token/webhooks',
    sValidator('param', v.object({ token: v.string() })),
    sValidator(
      'query',
      v.object({
        description: v.optional(v.string()),
        callbackURL: v.pipe(v.string(), v.url()),
        idModel: TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', v.object({ token: v.string(), idWebhook: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', v.object({ token: v.string(), idWebhook: TrelloIDSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          description: v.string(),
          callbackURL: v.pipe(v.string(), v.url()),
          idModel: TrelloIDSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    sValidator('param', v.object({ token: v.string(), idWebhook: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tokens/:token/', sValidator('param', v.object({ token: v.string() })), (c) => { throw new Error('Not implemented') })
