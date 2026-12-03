import { t, type UnwrapSchema } from 'elysia'

export const AssetsModel = {
  listAssetsGetFlowJsonUrlParams: t.Object({ Version: t.String(), 'Flow-ID': t.String() }),
  listAssetsGetFlowJsonUrlHeaders: t.Object({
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
  listAssetsGetFlowJsonUrlBody: t.Form({}),
  listAssetsGetFlowJsonUrlResponse200: t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          asset_type: t.Optional(t.String({ example: 'FLOW_JSON' })),
          download_url: t.Optional(
            t.String({ example: 'https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...' }),
          ),
          name: t.Optional(t.String({ example: 'flow.json' })),
        }),
        {
          example: [
            {
              asset_type: 'FLOW_JSON',
              download_url: 'https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...',
              name: 'flow.json',
            },
          ],
        },
      ),
    ),
    paging: t.Optional(
      t.Object({
        cursors: t.Optional(
          t.Object({
            after: t.Optional(t.String({ example: 'QVFIU...' })),
            before: t.Optional(t.String({ example: 'QVFIU...' })),
          }),
        ),
      }),
    ),
  }),
  updateFlowJsonParams: t.Object({ Version: t.String(), 'Flow-ID': t.String() }),
  updateFlowJsonHeaders: t.Object({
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
  updateFlowJsonBody: t.Form({
    asset_type: t.Optional(t.String({ example: 'FLOW_JSON' })),
    file: t.Optional(t.File()),
    name: t.Optional(t.String({ example: 'flow.json' })),
  }),
  updateFlowJsonResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    validation_errors: t.Optional(
      t.Array(
        t.Object({
          column_end: t.Optional(t.Number({ example: 30 })),
          column_start: t.Optional(t.Number({ example: 17 })),
          error: t.Optional(t.String({ example: 'INVALID_PROPERTY' })),
          error_type: t.Optional(t.String({ example: 'JSON_SCHEMA_ERROR' })),
          line_end: t.Optional(t.Number({ example: 46 })),
          line_start: t.Optional(t.Number({ example: 46 })),
          message: t.Optional(
            t.String({
              example:
                'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
            }),
          ),
        }),
        {
          example: [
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
      ),
    ),
  }),
} as const

export type AssetsModel = { [k in keyof typeof AssetsModel]: UnwrapSchema<(typeof AssetsModel)[k]> }
