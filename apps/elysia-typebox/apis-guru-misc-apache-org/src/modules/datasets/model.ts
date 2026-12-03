import { t, type UnwrapSchema } from 'elysia'

export const DatasetsModel = {
  get_datasetsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    order_by: t.Optional(t.String()),
    uri_pattern: t.Optional(t.String()),
  }),
  get_dataset_eventsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    order_by: t.Optional(t.String()),
    dataset_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    source_dag_id: t.Optional(t.String()),
    source_task_id: t.Optional(t.String()),
    source_run_id: t.Optional(t.String()),
    source_map_index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_datasetParams: t.Object({ uri: t.String() }),
} as const

export type DatasetsModel = {
  [k in keyof typeof DatasetsModel]: UnwrapSchema<(typeof DatasetsModel)[k]>
}
