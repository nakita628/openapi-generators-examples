import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PublicContactCreateUpdatePayloadSchema,
  PublicMessageCreatePayloadSchema,
  PublicMessageUpdatePayloadSchema,
  PublicConversationCreatePayloadSchema,
} from '../components'

export const publicHandler = new Hono()
  .get(
    '/public/api/v1/inboxes/:inbox_identifier',
    sValidator('param', z.object({ inbox_identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts',
    sValidator('param', z.object({ inbox_identifier: z.string() })),
    sValidator('json', PublicContactCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    sValidator('param', z.object({ inbox_identifier: z.string(), contact_identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    sValidator('param', z.object({ inbox_identifier: z.string(), contact_identifier: z.string() })),
    sValidator('json', PublicContactCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    sValidator('param', z.object({ inbox_identifier: z.string(), contact_identifier: z.string() })),
    sValidator('query', z.object({ identifier_hash: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    sValidator('param', z.object({ inbox_identifier: z.string(), contact_identifier: z.string() })),
    sValidator('query', z.object({ identifier_hash: z.string().exactOptional() })),
    sValidator('json', PublicConversationCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id',
    sValidator(
      'param',
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ identifier_hash: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_status',
    sValidator(
      'param',
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ identifier_hash: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_typing',
    sValidator(
      'param',
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({ identifier_hash: z.string().exactOptional(), typing_status: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        typing_status: z
          .enum(['on', 'off'])
          .meta({ description: 'The typing status to set', examples: ['on'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/update_last_seen',
    sValidator(
      'param',
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ identifier_hash: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    sValidator(
      'param',
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ identifier_hash: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    sValidator(
      'param',
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ identifier_hash: z.string().exactOptional() })),
    sValidator('json', PublicMessageCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages/:message_id',
    sValidator(
      'param',
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ identifier_hash: z.string().exactOptional() })),
    sValidator('json', PublicMessageUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
