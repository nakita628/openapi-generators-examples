import { t, type UnwrapSchema } from 'elysia'

export const ParticipantsModel = {
  addGroupParticipantsParams: t.Object({ Version: t.String(), group_id: t.String() }),
  addGroupParticipantsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
    'content-type': t.UnionEnum(
      ['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'],
      { example: 'application/json', default: 'application/json' },
    ),
  }),
  addGroupParticipantsBody: t.Object({
    messaging_product: t.Literal('whatsapp'),
    participants: t.Array(
      t.Object({
        user: t.String({
          example: '+17865347866',
          description: 'WhatsApp user phone number or WhatsApp user ID',
        }),
      }),
      {
        minItems: 1,
        maxItems: 8,
        description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
      },
    ),
  }),
  removeGroupParticipantsParams: t.Object({ Version: t.String(), group_id: t.String() }),
  removeGroupParticipantsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
    'content-type': t.UnionEnum(
      ['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'],
      { example: 'application/json', default: 'application/json' },
    ),
  }),
  removeGroupParticipantsBody: t.Object({
    messaging_product: t.Literal('whatsapp'),
    participants: t.Array(
      t.Object({
        user: t.String({
          example: '+17865347866',
          description: 'WhatsApp user phone number or WhatsApp user ID',
        }),
      }),
      {
        minItems: 1,
        maxItems: 8,
        description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
      },
    ),
  }),
} as const

export type ParticipantsModel = {
  [k in keyof typeof ParticipantsModel]: UnwrapSchema<(typeof ParticipantsModel)[k]>
}
