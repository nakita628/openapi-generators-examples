import { t, type UnwrapSchema } from 'elysia'
import { EnumSortOrderSchema } from '../../components/schemas'

export const DbaasServiceLogsModel = {
  getDbaasServiceLogsParams: t.Object({ 'service-name': t.String() }),
  getDbaasServiceLogsBody: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 500,
        description: 'How many log entries to receive at most, up to 500 (default: 100)',
      }),
    ),
    'sort-order': t.Optional(EnumSortOrderSchema),
    offset: t.Optional(t.String({ description: 'Opaque offset identifier' })),
  }),
} as const

export type DbaasServiceLogsModel = {
  [k in keyof typeof DbaasServiceLogsModel]: UnwrapSchema<(typeof DbaasServiceLogsModel)[k]>
}
