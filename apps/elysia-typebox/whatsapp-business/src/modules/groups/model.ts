import { t, type UnwrapSchema } from 'elysia'
import { PagingInfoSchema } from '../../components/schemas'

export const GroupsModel = {
  getActiveGroupsParams: t.Object({ Version: t.String(), 'Phone-Number-ID': t.String() }),
  getActiveGroupsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1024, default: 25 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  getActiveGroupsHeaders: t.Object({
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
  getActiveGroupsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        groups: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ description: 'Group ID' })),
              subject: t.Optional(t.String({ description: 'Group subject' })),
              created_at: t.Optional(t.String({ description: 'Group creation timestamp' })),
            }),
          ),
        ),
      }),
    ),
    paging: t.Optional(PagingInfoSchema),
  }),
  createGroupParams: t.Object({ Version: t.String(), 'Phone-Number-ID': t.String() }),
  createGroupHeaders: t.Object({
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
  createGroupBody: t.Object({
    messaging_product: t.Literal('whatsapp', { description: 'Messaging product' }),
    subject: t.String({
      maxLength: 128,
      example: 'New Purchase Inquiry',
      description: 'Group subject. Maximum 128 characters. Whitespace is trimmed.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 2048,
        example:
          'Jim, an existing client, would like to learn about new car purchase options for current year models.',
        description: 'Group description. Maximum 2048 characters.',
      }),
    ),
    join_approval_mode: t.Optional(
      t.UnionEnum(['approval_required', 'auto_approve'], {
        description:
          'Indicates if WhatsApp users who click the invitation link can join the group with or without being approved first.\n- approval_required: WhatsApp users must be approved via join request before they can access the group\n- auto_approve: WhatsApp users can join the group without approval\n',
        default: 'auto_approve',
      }),
    ),
  }),
  createGroupResponse200: t.Object({
    messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
    request_id: t.Optional(
      t.String({ example: '106540352242922', description: 'Group creation request ID' }),
    ),
  }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
