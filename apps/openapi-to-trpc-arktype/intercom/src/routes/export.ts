import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDataExportsRequestSchema,
  DataExportSchema,
  WorkflowExportSchema,
} from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  postExportReportingDataEnqueue: t.procedure
    .input(
      type({
        dataset_id: 'string',
        attribute_ids: type('string[]').describe(
          'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
        ),
        start_time: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
          ),
        end_time: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
          ),
      }),
    )
    .output(
      type({
        'job_identifier?': 'string',
        'status?': type('string').describe(
          'The status of the job. A newly enqueued job is `pending`.',
        ),
        'download_url?': type('string').describe('Empty until the job is complete.'),
        'download_expires_at?': type('string').describe('Empty until the job is complete.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportReportingDataJobIdentifier: t.procedure
    .input(type({ job_identifier: 'string' }))
    .output(
      type({
        'job_identifier?': type('string').describe('Unique identifier of the job.'),
        'status?': type("'pending' | 'complete' | 'failed'").describe('The status of the job.'),
        'download_url?': type('string').describe(
          'The URL to download the export from. Empty until the job is complete.',
        ),
        'download_expires_at?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or(
            type('string').narrow(
              (data, ctx) => [...data].length <= 0 || ctx.mustBe('at most 0 characters'),
            ),
          )
          .describe(
            'The time after which the export can no longer be downloaded, as a Unix timestamp in seconds. Empty string until the job is complete.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportReportingDataGetDatasets: t.procedure
    .output(
      type({
        'type?': 'string',
        'data?': type(
          type({
            'id?': 'string',
            'name?': 'string',
            'description?': 'string',
            'default_time_attribute_id?': 'string',
            'attributes?': type(
              type({
                'id?': type('string').describe(
                  'The simple attribute identifier. Note that this may be ambiguous if the same name exists across different attribute types. Use qualified_id when calling the enqueue endpoint.',
                ),
                'qualified_id?': type('string').describe(
                  'A namespaced identifier that uniquely identifies the attribute across all types. Format is "prefix.name" (e.g., "people.Brand", "conversation.Brand"). Required when calling the enqueue endpoint.',
                ),
                'name?': 'string',
              }),
            ).array(),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportContentData: t.procedure
    .input(CreateDataExportsRequestSchema)
    .output(DataExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportContentDataJobIdentifier: t.procedure
    .input(type({ job_identifier: 'string' }))
    .output(DataExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportCancelJobIdentifier: t.procedure
    .input(type({ job_identifier: 'string' }))
    .output(DataExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportWorkflowsId: t.procedure
    .input(type({ id: 'string' }))
    .output(WorkflowExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
