import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CampaignRequestSchema,
  ContactRequestSchema,
  SendMessagesRequestSchema,
  TemplateRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts/:accountId/campaigns',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/campaigns',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', CampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    sValidator('param', z.object({ accountId: z.string(), campaignId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    sValidator('param', z.object({ accountId: z.string(), campaignId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    sValidator('param', z.object({ accountId: z.string(), campaignId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        mobile: z.string().exactOptional(),
        email: z.string().exactOptional(),
        tags: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/contacts',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({ mergeStrategy: z.enum(['append', 'core', 'remove']).exactOptional() }),
    ),
    sValidator('json', ContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts/:contactId',
    sValidator('param', z.object({ accountId: z.string(), contactId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/contacts/:contactId',
    sValidator('param', z.object({ accountId: z.string(), contactId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/contacts/:contactId',
    sValidator('param', z.object({ accountId: z.string(), contactId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/conversations',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/conversations/:conversationId',
    sValidator('param', z.object({ accountId: z.string(), conversationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/conversations/:conversationId/close',
    sValidator('param', z.object({ accountId: z.string(), conversationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
        contactId: z.string().exactOptional(),
        conversationId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/messages',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', SendMessagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages/:messageId',
    sValidator('param', z.object({ accountId: z.string(), messageId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/templates',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', TemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates/:templateId',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/templates/:templateId',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/templates/:templateId',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/webhooks',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/webhooks',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'json',
      z
        .looseObject({
          eventTypes: z
            .array(
              z.enum([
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
            )
            .exactOptional(),
          url: z
            .url()
            .meta({ examples: ['https://myserver.com/send/callback/here'] })
            .exactOptional(),
        })
        .refine((val) => ['callbackUrl'].every((key) => key in val)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/webhooks/:url',
    sValidator('param', z.object({ accountId: z.string(), url: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tools/sharefile',
    sValidator('form', z.object({ media: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
