import { t, type UnwrapSchema } from 'elysia'

export const FlowsModel = {
  listFlowsParams: t.Object({ Version: t.String(), 'WABA-ID': t.String() }),
  listFlowsHeaders: t.Object({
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
  listFlowsResponse200: t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          categories: t.Optional(
            t.Array(t.String({ example: 'SIGN_UP' }), { example: ['SIGN_UP'] }),
          ),
          id: t.Optional(t.String({ example: 'flow-1' })),
          name: t.Optional(t.String({ example: 'my first flow' })),
          status: t.Optional(t.String({ example: 'DRAFT' })),
          validation_errors: t.Optional(t.Array(t.Unknown(), { example: [] })),
        }),
        {
          example: [
            {
              categories: ['SIGN_UP'],
              id: 'flow-1',
              name: 'my first flow',
              status: 'DRAFT',
              validation_errors: [],
            },
            {
              categories: ['SIGN_UP', 'SIGN_IN'],
              id: 'flow-2',
              name: 'my second flow',
              status: 'DRAFT',
              validation_errors: [
                {
                  column_end: 30,
                  column_start: 17,
                  error: 'INVALID_PROPERTY',
                  error_type: 'JSON_SCHEMA_ERROR',
                  line_end: 46,
                  line_start: 46,
                  message:
                    'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                },
              ],
            },
            {
              categories: ['CONTACT_US'],
              id: 'flow-3',
              name: 'another flow',
              status: 'PUBLISHED',
              validation_errors: [],
            },
          ],
        },
      ),
    ),
    paging: t.Optional(
      t.Object({
        cursors: t.Optional(
          t.Object({
            after: t.Optional(t.String({ example: 'QVFIUnZAWV...' })),
            before: t.Optional(t.String({ example: 'QVFIUnpKT...' })),
          }),
        ),
      }),
    ),
  }),
  createFlowParams: t.Object({ Version: t.String(), 'WABA-ID': t.String() }),
  createFlowHeaders: t.Object({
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
  createFlowBody: t.Form({
    categories: t.Optional(t.String({ example: '["OTHER"]' })),
    clone_flow_id: t.Optional(t.String({ example: '<EXISTING_FLOW_ID>' })),
    endpoint_uri: t.Optional(t.String({ example: 'https://example.com' })),
    name: t.Optional(t.String({ example: '<FLOW_NAME>' })),
  }),
  createFlowResponse200: t.Object({ id: t.Optional(t.String({ example: 'flow-1' })) }),
} as const

export type FlowsModel = { [k in keyof typeof FlowsModel]: UnwrapSchema<(typeof FlowsModel)[k]> }
