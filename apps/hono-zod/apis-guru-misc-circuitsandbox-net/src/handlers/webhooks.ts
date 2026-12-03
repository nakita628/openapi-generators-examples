import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhooksHandler = new Hono()
  .get('/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks',
    sValidator(
      'form',
      z.object({
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'CONVERSATION.CREATE',
                'CONVERSATION.UPDATE',
                'CONVERSATION.ADD_ITEM',
                'CONVERSATION.UPDATE_ITEM',
                'USER.INCOMING_CALL',
                'USER.USER_UPDATED',
                'USER.USER_SETTING_UPDATED',
                'USER.SUBMIT_FORM_DATA',
              ]),
            ),
          )
          .meta({
            description:
              'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
          }),
        url: z.string().max(2048).meta({ description: 'WebHook callback URL' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks/incoming/create/:conversationId',
    sValidator('param', z.object({ conversationId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        name: z.string().max(2048).exactOptional(),
        userId: z.string().max(2048).exactOptional(),
        description: z.string().max(2048).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/incoming/user/:userId',
    sValidator('param', z.object({ userId: z.string().max(2048) })),
    sValidator(
      'query',
      z.object({
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        searchpointer: z.string().max(2048).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/incoming/:webhookId',
    sValidator('param', z.object({ webhookId: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        fileURL: z.string().meta({ description: 'missing documentation' }).exactOptional(),
        filename: z.string().meta({ description: 'missing documentation' }).exactOptional(),
        markdown: z.stringbool().meta({ description: 'missing documentation' }).exactOptional(),
        subject: z.string().meta({ description: 'missing documentation' }).exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The text which will occur in the conversation. May contain formats like *bold* or _italic_',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/incoming/:webhookId',
    sValidator('param', z.object({ webhookId: z.string().max(2048) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/presence',
    sValidator(
      'form',
      z.object({
        url: z.string().max(2048).meta({ description: 'WebHook callback URL' }),
        userIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(6500)),
          )
          .meta({ description: 'The IDs of the users to subscribe for their presence' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/presence/:id',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        url: z.string().max(2048).meta({ description: 'WebHook callback URL' }).exactOptional(),
        userIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(6500)),
          )
          .meta({ description: 'The IDs of the users to subscribe for their presence' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhooks/:id', sValidator('param', z.object({ id: z.string().max(2048) })), (c) => { throw new Error('Not implemented') })
  .put(
    '/webhooks/:id',
    sValidator('param', z.object({ id: z.string().max(2048) })),
    sValidator(
      'form',
      z.object({
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'CONVERSATION.CREATE',
                'CONVERSATION.UPDATE',
                'CONVERSATION.ADD_ITEM',
                'CONVERSATION.UPDATE_ITEM',
                'USER.INCOMING_CALL',
                'USER.USER_UPDATED',
                'USER.USER_SETTING_UPDATED',
                'USER.SUBMIT_FORM_DATA',
              ]),
            ),
          )
          .meta({
            description:
              'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
          })
          .exactOptional(),
        url: z.string().max(2048).meta({ description: 'WebHook callback URL' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/webhooks/:id', sValidator('param', z.object({ id: z.string().max(2048) })), (c) => { throw new Error('Not implemented') })
