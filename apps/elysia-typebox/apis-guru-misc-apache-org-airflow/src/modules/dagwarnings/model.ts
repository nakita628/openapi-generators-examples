import { t, type UnwrapSchema } from 'elysia'

export const DagwarningsModel = {
  get_dag_warningsQuery: t.Object({
    dag_id: t.Optional(t.String()),
    warning_type: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    order_by: t.Optional(t.String()),
  }),
} as const

export type DagwarningsModel = {
  [k in keyof typeof DagwarningsModel]: UnwrapSchema<(typeof DagwarningsModel)[k]>
}
