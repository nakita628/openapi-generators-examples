import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BadRequestResponse, UnauthorizedResponse } from '../components'

export const syncHandler = new Hono()
  .post(
    '/sync/trigger',
    describeRoute({
      summary: 'Trigger a sync',
      description:
        'Triggers an additional, one-off execution of specified sync(s) (for a given connection or all applicable connections if no connection is specified).',
      responses: {
        '200': {
          description: 'Successfully triggered the sync',
          content: { 'application/json': { schema: resolver(type({ success: 'boolean' })) } },
        },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Start a sync',
      description:
        'Starts the schedule of specified sync(s) for a given connection or all applicable connections if no connection is specified. Upon starting the schedule, the sync will execute immediately and then continue to run at the specified frequency. If the schedule was already started, this will have no effect.',
      responses: {
        '200': {
          description: 'Successfully started the sync',
          content: { 'application/json': { schema: resolver(type({ success: 'boolean' })) } },
        },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Pause a sync',
      description:
        'Pauses the schedule of specified sync(s) for a given connection or all applicable connections if no connection is specified.',
      responses: {
        '200': {
          description: 'Successfully paused the sync',
          content: { 'application/json': { schema: resolver(type({ success: 'boolean' })) } },
        },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get sync status',
      description:
        'Get the status of specified sync(s) (for a given connection or all applicable connections if no connection is specified)',
      responses: {
        '200': {
          description: 'Successfully returned a list of syncs and their status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'syncs?': type(
                    type({
                      'id?': type('string').describe('The unique identifier for the sync.'),
                      'connection_id?': type('string').describe('The ID of the connection'),
                      'name?': type('string').describe('The name of the sync.'),
                      'variant?': type('string').describe('The variant of the sync.'),
                      'status?': type(
                        "'RUNNING' | 'PAUSED' | 'STOPPED' | 'SUCCESS' | 'ERROR'",
                      ).describe('The current status of the sync.'),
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
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'query',
      type({ provider_config_key: 'string', syncs: 'string', 'connection_id?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/:name/variant/:variant',
    describeRoute({
      summary: 'Create sync variant',
      description: 'Creates a new sync variant for a specific connection',
      responses: {
        '200': {
          description: 'Successfully created the sync variant',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string').describe('The unique identifier for the created sync variant'),
                  name: type('string').describe('The name of the sync'),
                  variant: type('string').describe('The name of the variant'),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type({
                    'code?':
                      "'invalid_body' | 'invalid_uri_params' | 'invalid_query_params' | 'invalid_variant' | 'unknown_connection' | 'unknown_provider_config' | 'unknown_sync' | 'sync_variant_already_exists' | 'resource_capped' | 'feature_disabled'",
                    'message?': 'string',
                    'errors?': type(type({})).array(),
                  }),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type({
                    'code?': "'failed_sync_variant_creation'",
                    'message?': 'string',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ name: 'string', variant: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Delete sync variant',
      description: 'Deletes a sync variant for a specific connection',
      responses: {
        '200': {
          description: 'Successfully deleted the sync variant',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  success: type('boolean').describe('Indicates if the deletion was successful'),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type({
                    'code?':
                      "'invalid_body' | 'invalid_uri_params' | 'invalid_query_params' | 'invalid_variant' | 'unknown_connection'",
                    'message?': 'string',
                    'errors?': type(type({})).array(),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Sync variant not found',
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': type({ 'code?': "'not_found'" }) })),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type({
                    'code?': "'failed_sync_variant_deletion'",
                    'message?': 'string',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ name: 'string', variant: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Update sync frequency',
      description:
        "Override a sync's default frequency for a specific connection, or revert to the default frequency.",
      responses: {
        '200': {
          description: 'Successfully updated the frequency',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'frequency?': type('string').describe('The updated frequency value') }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        },
      },
    }),
    validator(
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
