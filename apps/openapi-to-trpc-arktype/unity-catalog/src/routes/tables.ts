import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateTableSchema, ListTablesResponseSchema, TableInfoSchema } from '../components'

const t = initTRPC.create()

export const tablesRouter = t.router({
  getTables: t.procedure
    .input(
      type({
        catalog_name: 'string',
        schema_name: 'string',
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50',
        'page_token?': 'string',
        'include_browse?': 'boolean',
      }),
    )
    .output(ListTablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTables: t.procedure
    .input(CreateTableSchema)
    .output(TableInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesFullName: t.procedure
    .input(
      type({
        full_name: 'string',
        'read_streaming_table_as_managed?': 'boolean',
        'read_materialized_view_as_managed?': 'boolean',
        'include_browse?': 'boolean',
      }),
    )
    .output(TableInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesFullName: t.procedure
    .input(type({ full_name: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTablesFullName: t.procedure
    .input(
      type({
        full_name: 'string',
        owner: type('string').describe(
          'Username of the new owner. Only a metastore admin can transfer a view to another user.',
        ),
      }),
    )
    .output(TableInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
