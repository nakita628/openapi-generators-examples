import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const syncHandler = new Hono()
  .post(
    '/sync/trigger',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/start',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/pause',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/status',
    sValidator(
      'query',
      type({ provider_config_key: 'string', syncs: 'string', 'connection_id?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/:name/variant/:variant',
    sValidator('param', type({ name: 'string', variant: 'string' })),
    sValidator(
      'json',
      type({
        provider_config_key: type('string').describe(
          'The integration ID used when creating the connection',
        ),
        connection_id: type('string').describe(
          'The ID of the connection to create the sync variant for',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sync/:name/variant/:variant',
    sValidator('param', type({ name: 'string', variant: 'string' })),
    sValidator(
      'json',
      type({
        provider_config_key: type('string').describe(
          'The integration ID used when creating the connection',
        ),
        connection_id: type('string').describe(
          'The ID of the connection the sync variant belongs to',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sync/update-connection-frequency',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
