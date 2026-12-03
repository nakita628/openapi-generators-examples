import { t, type UnwrapSchema } from 'elysia'

export const SyncModel = {
  postSyncTriggerBody: t.Object({
    provider_config_key: t.String({
      description: 'The ID of the integration that you established within Nango.',
    }),
    connection_id: t.Optional(
      t.String({
        description:
          'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
      }),
    ),
    syncs: t.Union([
      t.Array(t.String({ example: 'github-issues', description: 'Sync name' }), {
        description:
          'A list of sync names that you wish to pause. If empty, all syncs are triggered',
      }),
      t.Array(
        t.Object(
          {
            name: t.String({ description: 'The name of the sync' }),
            variant: t.Optional(t.String({ description: 'The variant name' })),
          },
          { example: { name: 'github-issues', variant: 'custom-variant' } },
        ),
        {
          description:
            'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
        },
      ),
    ]),
    opts: t.Optional(
      t.Object(
        {
          reset: t.Optional(
            t.Boolean({
              description:
                'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
            }),
          ),
          emptyCache: t.Optional(
            t.Boolean({
              description:
                'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
            }),
          ),
        },
        { description: 'Options for triggering the sync.' },
      ),
    ),
  }),
  postSyncTriggerResponse200: t.Object({ success: t.Boolean() }),
  postSyncTriggerResponse400: t.Object({ message: t.Optional(t.String()) }),
  postSyncStartBody: t.Object({
    provider_config_key: t.String({
      description: 'The ID of the integration that you established within Nango.',
    }),
    connection_id: t.Optional(
      t.String({
        description:
          'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
      }),
    ),
    syncs: t.Union([
      t.Array(t.String({ example: 'github-issues', description: 'Sync name' }), {
        description:
          'A list of sync names that you wish to start. If empty, all syncs are triggered',
      }),
      t.Array(
        t.Object(
          {
            name: t.String({ description: 'The name of the sync' }),
            variant: t.Optional(t.String({ description: 'The variant name' })),
          },
          { example: { name: 'github-issues', variant: 'custom-variant' } },
        ),
        {
          description:
            'A list of sync object (with a name and variant properties) that you wish to start.',
        },
      ),
    ]),
  }),
  postSyncStartResponse200: t.Object({ success: t.Boolean() }),
  postSyncStartResponse400: t.Object({ message: t.Optional(t.String()) }),
  postSyncPauseBody: t.Object({
    provider_config_key: t.String({
      description: 'The ID of the integration that you established within Nango.',
    }),
    connection_id: t.Optional(
      t.String({
        description:
          'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
      }),
    ),
    syncs: t.Union([
      t.Array(t.String({ example: 'github-issues', description: 'Sync name' }), {
        description:
          'A list of sync names that you wish to pause. If empty, all syncs are triggered',
      }),
      t.Array(
        t.Object(
          {
            name: t.String({ description: 'The name of the sync' }),
            variant: t.Optional(t.String({ description: 'The variant name' })),
          },
          { example: { name: 'github-issues', variant: 'custom-variant' } },
        ),
        {
          description:
            'A list of sync object (with a name and variant properties) that you wish to start.',
        },
      ),
    ]),
  }),
  postSyncPauseResponse200: t.Object({ success: t.Boolean() }),
  postSyncPauseResponse400: t.Object({ message: t.Optional(t.String()) }),
  getSyncStatusQuery: t.Object({
    provider_config_key: t.String(),
    syncs: t.String(),
    connection_id: t.Optional(t.String()),
  }),
  getSyncStatusResponse200: t.Object({
    syncs: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'The unique identifier for the sync.' })),
          connection_id: t.Optional(t.String({ description: 'The ID of the connection' })),
          name: t.Optional(t.String({ description: 'The name of the sync.' })),
          variant: t.Optional(t.String({ description: 'The variant of the sync.' })),
          status: t.Optional(
            t.UnionEnum(['RUNNING', 'PAUSED', 'STOPPED', 'SUCCESS', 'ERROR'], {
              description: 'The current status of the sync.',
              default: undefined,
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['INCREMENTAL', 'INITIAL'], {
              description: 'The most recent sync type completed',
              deprecated: true,
              default: undefined,
            }),
          ),
          finishedAt: t.Optional(
            t.String({ description: 'ISO string of the most recently completed sync' }),
          ),
          nextScheduledSyncAt: t.Optional(
            t.String({ description: 'ISO string of the next scheduled sync time' }),
          ),
          frequency: t.Optional(t.String({ description: 'The execution frequency of the sync' })),
          latestResult: t.Optional(
            t.Object(
              {},
              {
                description:
                  'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
              },
            ),
          ),
          recordCount: t.Optional(
            t.Object(
              {},
              { description: 'Total count of records for each model synced by the sync' },
            ),
          ),
          checkpoint: t.Optional(
            t.Union([t.Object({}), t.Null()], {
              description:
                'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
            }),
          ),
        }),
      ),
    ),
  }),
  postSyncByNameVariantByVariantParams: t.Object({ name: t.String(), variant: t.String() }),
  postSyncByNameVariantByVariantBody: t.Object({
    provider_config_key: t.String({
      description: 'The integration ID used when creating the connection',
    }),
    connection_id: t.String({
      description: 'The ID of the connection to create the sync variant for',
    }),
  }),
  postSyncByNameVariantByVariantResponse200: t.Object({
    id: t.String({ description: 'The unique identifier for the created sync variant' }),
    name: t.String({ description: 'The name of the sync' }),
    variant: t.String({ description: 'The name of the variant' }),
  }),
  postSyncByNameVariantByVariantResponse400: t.Object({
    error: t.Optional(
      t.Object({
        code: t.Optional(
          t.UnionEnum(
            [
              'invalid_body',
              'invalid_uri_params',
              'invalid_query_params',
              'invalid_variant',
              'unknown_connection',
              'unknown_provider_config',
              'unknown_sync',
              'sync_variant_already_exists',
              'resource_capped',
              'feature_disabled',
            ],
            { default: undefined },
          ),
        ),
        message: t.Optional(t.String()),
        errors: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  postSyncByNameVariantByVariantResponse500: t.Object({
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Literal('failed_sync_variant_creation')),
        message: t.Optional(t.String()),
      }),
    ),
  }),
  deleteSyncByNameVariantByVariantParams: t.Object({ name: t.String(), variant: t.String() }),
  deleteSyncByNameVariantByVariantBody: t.Object({
    provider_config_key: t.String({
      description: 'The integration ID used when creating the connection',
    }),
    connection_id: t.String({
      description: 'The ID of the connection the sync variant belongs to',
    }),
  }),
  deleteSyncByNameVariantByVariantResponse200: t.Object({
    success: t.Boolean({ description: 'Indicates if the deletion was successful' }),
  }),
  deleteSyncByNameVariantByVariantResponse400: t.Object({
    error: t.Optional(
      t.Object({
        code: t.Optional(
          t.UnionEnum(
            [
              'invalid_body',
              'invalid_uri_params',
              'invalid_query_params',
              'invalid_variant',
              'unknown_connection',
            ],
            { default: undefined },
          ),
        ),
        message: t.Optional(t.String()),
        errors: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  deleteSyncByNameVariantByVariantResponse404: t.Object({
    error: t.Optional(t.Object({ code: t.Optional(t.Literal('not_found')) })),
  }),
  deleteSyncByNameVariantByVariantResponse500: t.Object({
    error: t.Optional(
      t.Object({
        code: t.Optional(t.Literal('failed_sync_variant_deletion')),
        message: t.Optional(t.String()),
      }),
    ),
  }),
  putSyncUpdateConnectionFrequencyBody: t.Object({
    provider_config_key: t.String({
      description: 'The ID of the integration you established within Nango',
    }),
    connection_id: t.String({ description: 'The ID of the connection' }),
    sync_name: t.String({ description: 'The name of the sync you want to update' }),
    sync_variant: t.Optional(
      t.String({ description: 'The variant of the sync you want to update' }),
    ),
    frequency: t.Union([t.String(), t.Null()], {
      description:
        "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
    }),
  }),
  putSyncUpdateConnectionFrequencyResponse200: t.Object({
    frequency: t.Optional(t.String({ description: 'The updated frequency value' })),
  }),
  putSyncUpdateConnectionFrequencyResponse400: t.Object({ message: t.Optional(t.String()) }),
} as const

export type SyncModel = { [k in keyof typeof SyncModel]: UnwrapSchema<(typeof SyncModel)[k]> }
