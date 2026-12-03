import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndexDefinitionSchema,
  IndexNameSchema,
  IndexSchema,
  IndexesListSchema,
  PodTypeSchema,
} from '../components'

const t = initTRPC.create()

export const indexesRouter = t.router({
  getIndexes: t.procedure.output(IndexesListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexes: t.procedure.input(IndexDefinitionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesIndexName: t.procedure
    .input(type({ indexName: IndexNameSchema }))
    .output(IndexSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexName: t.procedure.input(type({ indexName: IndexNameSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesIndexName: t.procedure
    .input(
      type({
        indexName: IndexNameSchema,
        'pod_type?': PodTypeSchema,
        'replicas?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        ).describe('The desired number of replicas for the index.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
