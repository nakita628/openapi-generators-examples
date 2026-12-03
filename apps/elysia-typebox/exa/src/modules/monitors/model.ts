import { t, type UnwrapSchema } from 'elysia'

export const MonitorsModel = {
  listMonitorsQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['active', 'paused', 'disabled'], {
        description: 'Filter monitors by status',
        default: undefined,
      }),
    ),
    cursor: t.Optional(t.String({ description: 'Pagination cursor from a previous response' })),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Number of results per page',
        default: 50,
      }),
    ),
    name: t.Optional(
      t.String({
        maxLength: 250,
        description: 'Filter monitors by name (case-insensitive substring match)',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
      }),
    ),
  }),
  getMonitorParams: t.Object({ id: t.String({ description: 'The monitor ID' }) }),
  deleteMonitorParams: t.Object({ id: t.String({ description: 'The monitor ID' }) }),
  updateMonitorParams: t.Object({ id: t.String({ description: 'The monitor ID' }) }),
  triggerMonitorParams: t.Object({ id: t.String({ description: 'The monitor ID' }) }),
  listRunsParams: t.Object({ id: t.String({ description: 'The monitor ID' }) }),
  listRunsQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Pagination cursor from a previous response' })),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Number of results per page',
        default: 50,
      }),
    ),
  }),
  getRunParams: t.Object({
    id: t.String({ description: 'The monitor ID' }),
    runId: t.String({ description: 'The run ID' }),
  }),
} as const

export type MonitorsModel = {
  [k in keyof typeof MonitorsModel]: UnwrapSchema<(typeof MonitorsModel)[k]>
}
