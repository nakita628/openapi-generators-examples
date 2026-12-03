import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  PublicContactCreateUpdatePayloadSchema,
  PublicMessageCreatePayloadSchema,
  PublicMessageUpdatePayloadSchema,
  PublicConversationCreatePayloadSchema,
} from '../components'

export const publicHandler = new Hono()
  .get(
    '/public/api/v1/inboxes/:inbox_identifier',
    sValidator('param', v.object({ inbox_identifier: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts',
    sValidator('param', v.object({ inbox_identifier: v.string() })),
    sValidator('json', PublicContactCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    sValidator('param', v.object({ inbox_identifier: v.string(), contact_identifier: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    sValidator('param', v.object({ inbox_identifier: v.string(), contact_identifier: v.string() })),
    sValidator('json', PublicContactCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    sValidator('param', v.object({ inbox_identifier: v.string(), contact_identifier: v.string() })),
    sValidator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    sValidator('param', v.object({ inbox_identifier: v.string(), contact_identifier: v.string() })),
    sValidator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    sValidator('json', PublicConversationCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id',
    sValidator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_status',
    sValidator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_typing',
    sValidator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ identifier_hash: v.optional(v.string()), typing_status: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          typing_status: v.pipe(
            v.picklist(['on', 'off']),
            v.description('The typing status to set'),
            v.metadata({ examples: ['on'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/update_last_seen',
    sValidator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    sValidator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    sValidator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    sValidator('json', PublicMessageCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages/:message_id',
    sValidator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    sValidator('json', PublicMessageUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
