import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CampaignRequestSchema,
  ContactRequestSchema,
  SendMessagesRequestSchema,
  TemplateRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts/:accountId/campaigns',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/campaigns',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', CampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    sValidator('param', v.object({ accountId: v.string(), campaignId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    sValidator('param', v.object({ accountId: v.string(), campaignId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    sValidator('param', v.object({ accountId: v.string(), campaignId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          firstName: v.string(),
          lastName: v.string(),
          mobile: v.string(),
          email: v.string(),
          tags: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/contacts',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ mergeStrategy: v.picklist(['append', 'core', 'remove']) })),
    ),
    sValidator('json', ContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts/:contactId',
    sValidator('param', v.object({ accountId: v.string(), contactId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/contacts/:contactId',
    sValidator('param', v.object({ accountId: v.string(), contactId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/contacts/:contactId',
    sValidator('param', v.object({ accountId: v.string(), contactId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/conversations',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/conversations/:conversationId',
    sValidator('param', v.object({ accountId: v.string(), conversationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/conversations/:conversationId/close',
    sValidator('param', v.object({ accountId: v.string(), conversationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          contactId: v.string(),
          conversationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/messages',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', SendMessagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages/:messageId',
    sValidator('param', v.object({ accountId: v.string(), messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/templates',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', TemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates/:templateId',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/templates/:templateId',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/templates/:templateId',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/webhooks',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/webhooks',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.looseObject({
          eventTypes: v.optional(
            v.array(
              v.picklist([
                'contact-created',
                'contact-updated',
                'contact-removed',
                'message-received',
                'message-sent',
                'message-status',
                'conversation-started',
                'contact-opt-out',
                'contact-opt-in',
                'list-opt-out',
                'list-opt-in',
              ]),
            ),
          ),
          url: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.metadata({ examples: ['https://myserver.com/send/callback/here'] }),
            ),
          ),
        }),
        v.check((input) => ['callbackUrl'].every((key) => key in input)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/webhooks/:url',
    sValidator('param', v.object({ accountId: v.string(), url: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tools/sharefile',
    sValidator('form', v.partial(v.object({ media: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
