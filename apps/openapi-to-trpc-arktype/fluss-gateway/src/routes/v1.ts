import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClustersResponseSchema,
  ColumnBodySchema,
  DatabaseResponseSchema,
  DatabasesResponseSchema,
  DistributionBodySchema,
  PartitionResponseSchema,
  PartitionsResponseSchema,
  TableChangeBodySchema,
  TableResponseSchema,
  TablesResponseSchema,
  ValidateOnlyResponseSchema,
  WriteBodyEntryValueSchema,
  WriteResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Clusters: t.procedure.output(ClustersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ClustersClusterDatabases: t.procedure
    .input(
      type({
        cluster: 'string',
        'max_results?': 'number.integer >= 1 & number.integer <= 1000',
        'page_token?': 'string',
      }),
    )
    .output(DatabasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabases: t.procedure
    .input(type({ cluster: 'string', database: 'string' }))
    .output(DatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabase: t.procedure
    .input(type({ cluster: 'string', database: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTables: t.procedure
    .input(
      type({
        cluster: 'string',
        database: 'string',
        'max_results?': 'number.integer >= 1 & number.integer <= 1000',
        'page_token?': 'string',
      }),
    )
    .output(TablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTables: t.procedure
    .input(
      type({
        cluster: 'string',
        database: 'string',
        columns: type(ColumnBodySchema).array(),
        'comment?': 'string | null',
        'configs?': type({ '[string]': 'string' }).describe(
          'Fluss table properties, validated by the server.',
        ),
        'custom_properties?': type({ '[string]': 'string' }).describe(
          'Custom table metadata; keys must not use the reserved `table.` prefix.',
        ),
        'distribution?': type('null').or(DistributionBodySchema),
        'partitioned_by?': 'string[]',
        'primary_key?': type('string[] | null').describe(
          'Primary-key columns; omit for a log table.',
        ),
        table_name: 'string',
        'validate_only?': type('boolean').describe(
          'Build and validate the definition locally without creating anything.',
        ),
      }),
    )
    .output(ValidateOnlyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
    .input(type({ cluster: 'string', database: 'string', table: 'string' }))
    .output(TableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
    .input(type({ cluster: 'string', database: 'string', table: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ClustersClusterDatabasesDatabaseTablesTable: t.procedure
    .input(
      type({
        cluster: 'string',
        database: 'string',
        table: 'string',
        changes: type(TableChangeBodySchema)
          .array()
          .describe('The server currently rejects mixing schema and config changes.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterDatabasesDatabaseTablesTablePartitions: t.procedure
    .input(
      type({
        cluster: 'string',
        database: 'string',
        table: 'string',
        'max_results?': 'number.integer >= 1 & number.integer <= 1000',
        'page_token?': 'string',
      }),
    )
    .output(PartitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTablesTablePartitions: t.procedure
    .input(
      type({
        cluster: 'string',
        database: 'string',
        table: 'string',
        partition: type({ '[string]': 'string' }),
      }),
    )
    .output(PartitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartition: t.procedure
    .input(type({ cluster: 'string', database: 'string', table: 'string', partition: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterDatabasesDatabaseTablesTableRecords: t.procedure
    .input(
      type({
        cluster: 'string',
        database: 'string',
        table: 'string',
        entries: type(type(WriteBodyEntryValueSchema).array()).and(type('unknown[] >= 1')),
        'partial_update_columns?': type(type('string[]').and(type('unknown[] >= 1')))
          .or('null')
          .describe(
            'Columns targeted by every entry in this batch. KV tables only.\n\nEvery primary-key column must be included, and every non-primary-key,\nnon-auto-increment column in the table must be nullable. Missing or explicit-null nullable\ntargets are written as null; untargeted columns are preserved. Deletes require only\nprimary-key values and clear the targeted non-key columns; the row is removed when all\nnon-key columns become null.',
          ),
      }),
    )
    .output(WriteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OpenapiJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
