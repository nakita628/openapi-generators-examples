import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DatasetCollectionSchema, DatasetEventCollectionSchema, DatasetSchema } from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasets: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer >= 0',
        'order_by?': 'string',
        'uri_pattern?': 'string',
      }),
    )
    .output(DatasetCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsEvents: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer >= 0',
        'order_by?': 'string',
        'dataset_id?': 'number.integer',
        'source_dag_id?': 'string',
        'source_task_id?': 'string',
        'source_run_id?': 'string',
        'source_map_index?': 'number.integer',
      }),
    )
    .output(DatasetEventCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsUri: t.procedure
    .input(type({ uri: 'string' }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
