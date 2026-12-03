import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncTrigger: t.procedure
    .input(
      type({
        provider_config_key: type('string').describe(
          'The ID of the integration that you established within Nango.',
        ),
        'connection_id?': type('string').describe(
          'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
        ),
        syncs: type(
          type(type('string').describe('Sync name'))
            .array()
            .describe(
              'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            ),
        ).or(
          type(
            type({
              name: type('string').describe('The name of the sync'),
              'variant?': type('string').describe('The variant name'),
            }),
          )
            .array()
            .describe(
              'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
            ),
        ),
        'opts?': type({
          'reset?': type('boolean').describe(
            'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
          ),
          'emptyCache?': type('boolean').describe(
            'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
          ),
        }).describe('Options for triggering the sync.'),
      }),
    )
    .output(type({ success: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncStart: t.procedure
    .input(
      type({
        provider_config_key: type('string').describe(
          'The ID of the integration that you established within Nango.',
        ),
        'connection_id?': type('string').describe(
          'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
        ),
        syncs: type(
          type(type('string').describe('Sync name'))
            .array()
            .describe(
              'A list of sync names that you wish to start. If empty, all syncs are triggered',
            ),
        ).or(
          type(
            type({
              name: type('string').describe('The name of the sync'),
              'variant?': type('string').describe('The variant name'),
            }),
          )
            .array()
            .describe(
              'A list of sync object (with a name and variant properties) that you wish to start.',
            ),
        ),
      }),
    )
    .output(type({ success: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPause: t.procedure
    .input(
      type({
        provider_config_key: type('string').describe(
          'The ID of the integration that you established within Nango.',
        ),
        'connection_id?': type('string').describe(
          'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
        ),
        syncs: type(
          type(type('string').describe('Sync name'))
            .array()
            .describe(
              'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            ),
        ).or(
          type(
            type({
              name: type('string').describe('The name of the sync'),
              'variant?': type('string').describe('The variant name'),
            }),
          )
            .array()
            .describe(
              'A list of sync object (with a name and variant properties) that you wish to start.',
            ),
        ),
      }),
    )
    .output(type({ success: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncStatus: t.procedure
    .input(type({ provider_config_key: 'string', syncs: 'string', 'connection_id?': 'string' }))
    .output(
      type({
        'syncs?': type(
          type({
            'id?': type('string').describe('The unique identifier for the sync.'),
            'connection_id?': type('string').describe('The ID of the connection'),
            'name?': type('string').describe('The name of the sync.'),
            'variant?': type('string').describe('The variant of the sync.'),
            'status?': type("'RUNNING' | 'PAUSED' | 'STOPPED' | 'SUCCESS' | 'ERROR'").describe(
              'The current status of the sync.',
            ),
            'type?': type("'INCREMENTAL' | 'INITIAL'").describe(
              'The most recent sync type completed',
            ),
            'finishedAt?': type('string').describe(
              'ISO string of the most recently completed sync',
            ),
            'nextScheduledSyncAt?': type('string').describe(
              'ISO string of the next scheduled sync time',
            ),
            'frequency?': type('string').describe('The execution frequency of the sync'),
            'latestResult?': type({}).describe(
              'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
            ),
            'recordCount?': type({}).describe(
              'Total count of records for each model synced by the sync',
            ),
            'checkpoint?': type(type({}))
              .or('null')
              .describe(
                'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
              ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncNameVariantVariant: t.procedure
    .input(
      type({
        name: 'string',
        variant: 'string',
        provider_config_key: type('string').describe(
          'The integration ID used when creating the connection',
        ),
        connection_id: type('string').describe(
          'The ID of the connection to create the sync variant for',
        ),
      }),
    )
    .output(
      type({
        id: type('string').describe('The unique identifier for the created sync variant'),
        name: type('string').describe('The name of the sync'),
        variant: type('string').describe('The name of the variant'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSyncNameVariantVariant: t.procedure
    .input(
      type({
        name: 'string',
        variant: 'string',
        provider_config_key: type('string').describe(
          'The integration ID used when creating the connection',
        ),
        connection_id: type('string').describe(
          'The ID of the connection the sync variant belongs to',
        ),
      }),
    )
    .output(type({ success: type('boolean').describe('Indicates if the deletion was successful') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSyncUpdateConnectionFrequency: t.procedure
    .input(
      type({
        provider_config_key: type('string').describe(
          'The ID of the integration you established within Nango',
        ),
        connection_id: type('string').describe('The ID of the connection'),
        sync_name: type('string').describe('The name of the sync you want to update'),
        'sync_variant?': type('string').describe('The variant of the sync you want to update'),
        frequency: type('string | null').describe(
          "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
        ),
      }),
    )
    .output(type({ 'frequency?': type('string').describe('The updated frequency value') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
