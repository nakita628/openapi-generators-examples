import { t, type UnwrapSchema } from 'elysia'
import {
  TypesNameSchema,
  NodesTypesHttpSchema,
  NodesTypesIngestSchema,
  NodesTypesScriptingSchema,
  NodesTypesThreadCountSchema,
} from '../../components/schemas'

export const InfoModel = {
  clusterInfoParams: t.Object({
    target: t.Union([
      t.UnionEnum(['_all', 'http', 'ingest', 'thread_pool', 'script'], { default: undefined }),
      t.Array(
        t.UnionEnum(['_all', 'http', 'ingest', 'thread_pool', 'script'], { default: undefined }),
      ),
    ]),
  }),
  clusterInfoResponse200: t.Object({
    cluster_name: TypesNameSchema,
    http: t.Optional(NodesTypesHttpSchema),
    ingest: t.Optional(NodesTypesIngestSchema),
    thread_pool: t.Optional(t.Record(t.String(), NodesTypesThreadCountSchema)),
    script: t.Optional(NodesTypesScriptingSchema),
  }),
} as const

export type InfoModel = { [k in keyof typeof InfoModel]: UnwrapSchema<(typeof InfoModel)[k]> }
