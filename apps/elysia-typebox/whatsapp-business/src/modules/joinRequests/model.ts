import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, PagingInfoSchema } from '../../components/schemas'

export const JoinRequestsModel = {
  getJoinRequestsParams: t.Object({ Version: t.String(), group_id: t.String() }),
  getJoinRequestsHeaders: t.Object({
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
  }),
  getJoinRequestsResponse200: t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          join_request_id: t.Optional(
            t.String({
              example: 'MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw',
              description: 'Join request ID',
            }),
          ),
          wa_id: t.Optional(t.String({ example: '16505551234', description: 'WhatsApp user ID' })),
          creation_timestamp: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1755548877,
              description: 'Unix timestamp indicating when the join request was created',
            }),
          ),
        }),
      ),
    ),
    paging: t.Optional(PagingInfoSchema),
  }),
  approveJoinRequestsParams: t.Object({ Version: t.String(), group_id: t.String() }),
  approveJoinRequestsHeaders: t.Object({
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
  approveJoinRequestsBody: t.Object({
    messaging_product: t.Literal('whatsapp'),
    join_requests: t.Array(
      t.String({
        example: 'MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw',
        description: 'Join request ID',
      }),
      { description: 'Array of join request IDs to approve' },
    ),
  }),
  approveJoinRequestsResponse200: t.Object({
    messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
    approved_join_requests: t.Optional(
      t.Array(t.String({ description: 'ID of approved join request' })),
    ),
    failed_join_requests: t.Optional(
      t.Array(
        t.Object({
          join_request_id: t.Optional(t.String()),
          errors: t.Optional(t.Array(ErrorSchema)),
        }),
      ),
    ),
    errors: t.Optional(t.Array(ErrorSchema)),
  }),
  rejectJoinRequestsParams: t.Object({ Version: t.String(), group_id: t.String() }),
  rejectJoinRequestsHeaders: t.Object({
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
  rejectJoinRequestsBody: t.Object({
    messaging_product: t.Literal('whatsapp'),
    join_requests: t.Array(t.String({ description: 'Join request ID' }), {
      description: 'Array of join request IDs to reject',
    }),
  }),
  rejectJoinRequestsResponse200: t.Object({
    messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
    rejected_join_requests: t.Optional(
      t.Array(t.String({ description: 'ID of rejected join request' })),
    ),
    failed_join_requests: t.Optional(
      t.Array(
        t.Object({
          join_request_id: t.Optional(t.String()),
          errors: t.Optional(t.Array(ErrorSchema)),
        }),
      ),
    ),
    errors: t.Optional(t.Array(ErrorSchema)),
  }),
} as const

export type JoinRequestsModel = {
  [k in keyof typeof JoinRequestsModel]: UnwrapSchema<(typeof JoinRequestsModel)[k]>
}
