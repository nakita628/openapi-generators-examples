import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PublicContactCreateUpdatePayloadSchema,
  PublicMessageCreatePayloadSchema,
  PublicMessageUpdatePayloadSchema,
  PublicConversationCreatePayloadSchema,
} from '../components'

export const publicHandler = new Hono()
  .get(
    '/public/api/v1/inboxes/:inbox_identifier',
    tbValidator('param', Type.Object({ inbox_identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts',
    tbValidator('param', Type.Object({ inbox_identifier: Type.String() })),
    tbValidator('json', PublicContactCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    tbValidator(
      'param',
      Type.Object({ inbox_identifier: Type.String(), contact_identifier: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    tbValidator(
      'param',
      Type.Object({ inbox_identifier: Type.String(), contact_identifier: Type.String() }),
    ),
    tbValidator('json', PublicContactCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    tbValidator(
      'param',
      Type.Object({ inbox_identifier: Type.String(), contact_identifier: Type.String() }),
    ),
    tbValidator('query', Type.Object({ identifier_hash: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    tbValidator(
      'param',
      Type.Object({ inbox_identifier: Type.String(), contact_identifier: Type.String() }),
    ),
    tbValidator('query', Type.Object({ identifier_hash: Type.Optional(Type.String()) })),
    tbValidator('json', PublicConversationCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id',
    tbValidator(
      'param',
      Type.Object({
        inbox_identifier: Type.String(),
        contact_identifier: Type.String(),
        conversation_id: Codec(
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
    tbValidator('query', Type.Object({ identifier_hash: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_status',
    tbValidator(
      'param',
      Type.Object({
        inbox_identifier: Type.String(),
        contact_identifier: Type.String(),
        conversation_id: Codec(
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
    tbValidator('query', Type.Object({ identifier_hash: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_typing',
    tbValidator(
      'param',
      Type.Object({
        inbox_identifier: Type.String(),
        contact_identifier: Type.String(),
        conversation_id: Codec(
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
    tbValidator(
      'query',
      Type.Object({ identifier_hash: Type.Optional(Type.String()), typing_status: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        typing_status: Type.Optional(
          Type.Union([Type.Literal('on'), Type.Literal('off')], {
            description: 'The typing status to set',
            examples: ['on'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/update_last_seen',
    tbValidator(
      'param',
      Type.Object({
        inbox_identifier: Type.String(),
        contact_identifier: Type.String(),
        conversation_id: Codec(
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
    tbValidator('query', Type.Object({ identifier_hash: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    tbValidator(
      'param',
      Type.Object({
        inbox_identifier: Type.String(),
        contact_identifier: Type.String(),
        conversation_id: Codec(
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
    tbValidator('query', Type.Object({ identifier_hash: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    tbValidator(
      'param',
      Type.Object({
        inbox_identifier: Type.String(),
        contact_identifier: Type.String(),
        conversation_id: Codec(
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
    tbValidator('query', Type.Object({ identifier_hash: Type.Optional(Type.String()) })),
    tbValidator('json', PublicMessageCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages/:message_id',
    tbValidator(
      'param',
      Type.Object({
        inbox_identifier: Type.String(),
        contact_identifier: Type.String(),
        conversation_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        message_id: Codec(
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
    tbValidator('query', Type.Object({ identifier_hash: Type.Optional(Type.String()) })),
    tbValidator('json', PublicMessageUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
