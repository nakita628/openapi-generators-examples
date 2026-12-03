import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShuttleJobCreateRequestSchema,
  ShuttleJobPermissionConflictStrategySchema,
  ShuttleJobSchema,
  ShuttleJobsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleJobsRouter = t.router({
  getShuttleJobs: t.procedure
    .input(
      type({
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(ShuttleJobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobs: t.procedure
    .input(ShuttleJobCreateRequestSchema)
    .output(ShuttleJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleJobsShuttleJobId: t.procedure
    .input(type({ shuttle_job_id: 'string' }))
    .output(ShuttleJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleJobsShuttleJobId: t.procedure
    .input(
      type({
        shuttle_job_id: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The human-readable name of the shuttle job.'),
        'comment?': type('string | null').describe(
          'An optional free-form comment describing the shuttle job.',
        ),
        'tags?': type(type('string').describe('A single tag associated with the shuttle job.'))
          .array()
          .describe('A list of free-form tags associated with the shuttle job.'),
        'account_mapping?': type({
          'is_enabled?': type('boolean').describe(
            'Whether account mapping is enabled for the shuttle job.',
          ),
          'permission_conflict_strategy?': type(ShuttleJobPermissionConflictStrategySchema)
            .or(
              type(type({ '+': 'reject' }))
                .or('null')
                .describe('The definition for a null schema type in OpenAPI `3.0`.'),
            )
            .describe('The strategy used to resolve permission conflicts. `null` when\nunset.'),
          'are_external_shares_mapped?': type('boolean').describe(
            'Whether external shares are mapped during the migration.',
          ),
          'are_permissions_mapped?': type('boolean').describe(
            'Whether permissions are mapped during the migration.',
          ),
        }).describe(
          'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
        ),
        'settings?': type({
          'bandwidth_limit_bytes_per_sec?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe(
              'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
            ),
          'are_deletions_mirrored?': type('boolean').describe(
            'Whether deletions in the source system are mirrored in Box.',
          ),
          'are_file_versions_synced?': type('boolean').describe(
            'Whether prior file versions are synced during the migration.',
          ),
          'max_file_versions?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
          ).describe('The maximum number of file versions to sync. `null` when unlimited.'),
          'is_overwrite_enabled?': type('boolean').describe(
            'Whether existing files in Box are overwritten.',
          ),
          'are_completed_mappings_skipped_on_rerun?': type('boolean').describe(
            'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
          ),
          'is_content_scanning_enabled?': type('boolean').describe(
            'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
          ),
          'include_shared_source_folders?': type('boolean').describe(
            'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
          ),
          'include_shared_destination_folders?': type('boolean').describe(
            'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
          ),
        }).describe('The tunable settings that control how the shuttle job runs.'),
      }),
    )
    .output(ShuttleJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleJobsShuttleJobId: t.procedure
    .input(type({ shuttle_job_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdStart: t.procedure
    .input(
      type({
        shuttle_job_id: 'string',
        'mode?': type("'transfer' | 'simulation' | 'scan' | 'analysis'").describe(
          'The run mode. Defaults to simulation when omitted.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdStop: t.procedure
    .input(type({ shuttle_job_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdPrepareMigration: t.procedure
    .input(type({ shuttle_job_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
