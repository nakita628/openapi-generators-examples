import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  StorageOptimizerConfigSchema,
  UpdateTableStorageOptimizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateTableStorageOptimizerRouter = t.router({
  postUpdateTableStorageOptimizer: t.procedure
    .input(
      type({
        'CatalogId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The Catalog ID of the table.'),
        DatabaseName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Name of the database where the table is present.'),
        TableName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Name of the table for which to enable the storage optimizer.'),
        StorageOptimizerConfig: type({ '[string]': StorageOptimizerConfigSchema }).describe(
          'Name of the table for which to enable the storage optimizer.',
        ),
      }),
    )
    .output(UpdateTableStorageOptimizerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
