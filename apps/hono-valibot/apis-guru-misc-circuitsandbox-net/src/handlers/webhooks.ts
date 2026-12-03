import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhooksHandler = new Hono()
  .get('/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks',
    sValidator(
      'form',
      v.object({
        filter: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          v.description(
            'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('WebHook callback URL'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks/incoming/create/:conversationId',
    sValidator('param', v.object({ conversationId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.maxCodePoints(2048)),
          userId: v.pipe(v.string(), v.maxCodePoints(2048)),
          description: v.pipe(v.string(), v.maxCodePoints(2048)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/incoming/user/:userId',
    sValidator('param', v.object({ userId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'query',
      v.object({
        pagesize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        searchpointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/incoming/:webhookId',
    sValidator('param', v.object({ webhookId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.partial(
        v.object({
          fileURL: v.pipe(v.string(), v.description('missing documentation')),
          filename: v.pipe(v.string(), v.description('missing documentation')),
          markdown: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('missing documentation'),
          ),
          subject: v.pipe(v.string(), v.description('missing documentation')),
          text: v.pipe(
            v.string(),
            v.description(
              'The text which will occur in the conversation. May contain formats like *bold* or _italic_',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/incoming/:webhookId',
    sValidator('param', v.object({ webhookId: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/presence',
    sValidator(
      'form',
      v.object({
        url: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('WebHook callback URL'),
        ),
        userIds: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
          ),
          v.description('The IDs of the users to subscribe for their presence'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/presence/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.partial(
        v.object({
          url: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('WebHook callback URL'),
          ),
          userIds: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
            ),
            v.description('The IDs of the users to subscribe for their presence'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    sValidator(
      'form',
      v.partial(
        v.object({
          filter: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
            ),
            v.description(
              'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
            ),
          ),
          url: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('WebHook callback URL'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) })),
    (c) => { throw new Error('Not implemented') },
  )
