import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalBulkOperationContainerSchema,
  GlobalBulkResponseItemSchema,
  GlobalBulkUpdateActionSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  TypesDurationSchema,
  TypesFieldsSchema,
  TypesRefreshSchema,
  TypesRoutingSchema,
  TypesWaitForActiveShardsSchema,
} from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  putBulk: t.procedure
    .input(
      type({
        'include_source_on_error?': 'boolean',
        'list_executed_pipelines?': 'boolean',
        'pipeline?': 'string',
        'refresh?': TypesRefreshSchema,
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'require_alias?': 'boolean',
        'require_data_stream?': 'boolean',
        body: type(
          type(type(GlobalBulkOperationContainerSchema).or(GlobalBulkUpdateActionSchema)).or(
            type({}),
          ),
        ).array(),
      }),
    )
    .output(
      type({
        errors: type('boolean').describe(
          'If `true`, one or more of the operations in the bulk request did not complete successfully.',
        ),
        items: type(type({ '[string]': GlobalBulkResponseItemSchema }))
          .array()
          .describe(
            'The result of each operation in the bulk request, in the order they were submitted.',
          ),
        took: type('number').describe(
          'The length of time, in milliseconds, it took to process the bulk request.',
        ),
        'ingest_took?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulk: t.procedure
    .input(
      type({
        'include_source_on_error?': 'boolean',
        'list_executed_pipelines?': 'boolean',
        'pipeline?': 'string',
        'refresh?': TypesRefreshSchema,
        'routing?': TypesRoutingSchema,
        '_source?': GlobalSearchTypesSourceConfigParamSchema,
        '_source_excludes?': TypesFieldsSchema,
        '_source_includes?': TypesFieldsSchema,
        'timeout?': TypesDurationSchema,
        'wait_for_active_shards?': TypesWaitForActiveShardsSchema,
        'require_alias?': 'boolean',
        'require_data_stream?': 'boolean',
        body: type(
          type(type(GlobalBulkOperationContainerSchema).or(GlobalBulkUpdateActionSchema)).or(
            type({}),
          ),
        ).array(),
      }),
    )
    .output(
      type({
        errors: type('boolean').describe(
          'If `true`, one or more of the operations in the bulk request did not complete successfully.',
        ),
        items: type(type({ '[string]': GlobalBulkResponseItemSchema }))
          .array()
          .describe(
            'The result of each operation in the bulk request, in the order they were submitted.',
          ),
        took: type('number').describe(
          'The length of time, in milliseconds, it took to process the bulk request.',
        ),
        'ingest_took?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
