import { t, type UnwrapSchema } from 'elysia'

export const MigrateFlowsModel = {
  migrateFlowsParams: t.Object({ Version: t.String(), 'WABA-ID': t.String() }),
  migrateFlowsHeaders: t.Object({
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
  migrateFlowsBody: t.Form({
    source_flow_names: t.Optional(
      t.String({
        example: '["appointment", "leadgen"]',
        description:
          '[Optional] The names of the flows that will be copied from the source WABA. If not specified, all flows in the source WABA will be copied',
      }),
    ),
    source_waba_id: t.Optional(
      t.String({
        example: '<SOURCE_WABA_ID>',
        description: 'The ID of the source WABA from which the flows will be copied',
      }),
    ),
  }),
  migrateFlowsResponse200: t.Object({
    failed_flows: t.Optional(
      t.Array(
        t.Object({
          error_code: t.Optional(t.String({ example: '4233041' })),
          error_message: t.Optional(
            t.String({ example: 'Flows Migration Error: Flow name not found in source WABA.' }),
          ),
          source_name: t.Optional(t.String({ example: 'leadgen' })),
        }),
        {
          example: [
            {
              error_code: '4233041',
              error_message: 'Flows Migration Error: Flow name not found in source WABA.',
              source_name: 'leadgen',
            },
          ],
        },
      ),
    ),
    migrated_flows: t.Optional(
      t.Array(
        t.Object({
          migrated_id: t.Optional(t.String({ example: 'dest-flow-1' })),
          source_id: t.Optional(t.String({ example: 'source-flow-1' })),
          source_name: t.Optional(t.String({ example: 'appointment' })),
        }),
        {
          example: [
            { migrated_id: 'dest-flow-1', source_id: 'source-flow-1', source_name: 'appointment' },
          ],
        },
      ),
    ),
  }),
} as const

export type MigrateFlowsModel = {
  [k in keyof typeof MigrateFlowsModel]: UnwrapSchema<(typeof MigrateFlowsModel)[k]>
}
