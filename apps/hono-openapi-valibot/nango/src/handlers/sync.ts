import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.object({ success: v.boolean() })) } },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
        },
      },
    }),
    validator(
      'json',
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration that you established within Nango.'),
        ),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
            ),
          ),
        ),
        syncs: v.union([
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Sync name'),
                v.metadata({ examples: ['github-issues'] }),
              ),
            ),
            v.description(
              'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            ),
          ),
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the sync')),
                  variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
                }),
                v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
              ),
            ),
            v.description(
              'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
            ),
          ),
        ]),
        opts: v.optional(
          v.pipe(
            v.partial(
              v.object({
                reset: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
                  ),
                ),
                emptyCache: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
                  ),
                ),
              }),
            ),
            v.description('Options for triggering the sync.'),
          ),
        ),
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
          content: { 'application/json': { schema: resolver(v.object({ success: v.boolean() })) } },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
        },
      },
    }),
    validator(
      'json',
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration that you established within Nango.'),
        ),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
            ),
          ),
        ),
        syncs: v.union([
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Sync name'),
                v.metadata({ examples: ['github-issues'] }),
              ),
            ),
            v.description(
              'A list of sync names that you wish to start. If empty, all syncs are triggered',
            ),
          ),
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the sync')),
                  variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
                }),
                v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
              ),
            ),
            v.description(
              'A list of sync object (with a name and variant properties) that you wish to start.',
            ),
          ),
        ]),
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
          content: { 'application/json': { schema: resolver(v.object({ success: v.boolean() })) } },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
        },
      },
    }),
    validator(
      'json',
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration that you established within Nango.'),
        ),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
            ),
          ),
        ),
        syncs: v.union([
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Sync name'),
                v.metadata({ examples: ['github-issues'] }),
              ),
            ),
            v.description(
              'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            ),
          ),
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the sync')),
                  variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
                }),
                v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
              ),
            ),
            v.description(
              'A list of sync object (with a name and variant properties) that you wish to start.',
            ),
          ),
        ]),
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
                v.partial(
                  v.object({
                    syncs: v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The unique identifier for the sync.'),
                          ),
                          connection_id: v.pipe(
                            v.string(),
                            v.description('The ID of the connection'),
                          ),
                          name: v.pipe(v.string(), v.description('The name of the sync.')),
                          variant: v.pipe(v.string(), v.description('The variant of the sync.')),
                          status: v.pipe(
                            v.picklist(['RUNNING', 'PAUSED', 'STOPPED', 'SUCCESS', 'ERROR']),
                            v.description('The current status of the sync.'),
                          ),
                          type: v.pipe(
                            v.picklist(['INCREMENTAL', 'INITIAL']),
                            v.description('The most recent sync type completed'),
                            v.metadata({ deprecated: true }),
                          ),
                          finishedAt: v.pipe(
                            v.string(),
                            v.description('ISO string of the most recently completed sync'),
                          ),
                          nextScheduledSyncAt: v.pipe(
                            v.string(),
                            v.description('ISO string of the next scheduled sync time'),
                          ),
                          frequency: v.pipe(
                            v.string(),
                            v.description('The execution frequency of the sync'),
                          ),
                          latestResult: v.pipe(
                            v.object({}),
                            v.description(
                              'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
                            ),
                          ),
                          recordCount: v.pipe(
                            v.object({}),
                            v.description(
                              'Total count of records for each model synced by the sync',
                            ),
                          ),
                          checkpoint: v.pipe(
                            v.union([v.object({}), v.null()]),
                            v.description(
                              'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
      v.object({
        provider_config_key: v.string(),
        syncs: v.string(),
        connection_id: v.optional(v.string()),
      }),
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
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The unique identifier for the created sync variant'),
                  ),
                  name: v.pipe(v.string(), v.description('The name of the sync')),
                  variant: v.pipe(v.string(), v.description('The name of the variant')),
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
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        code: v.picklist([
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
                        ]),
                        message: v.string(),
                        errors: v.array(v.object({})),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        code: v.literal('failed_sync_variant_creation'),
                        message: v.string(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ name: v.string(), variant: v.string() })),
    validator(
      'json',
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used when creating the connection'),
        ),
        connection_id: v.pipe(
          v.string(),
          v.description('The ID of the connection to create the sync variant for'),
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
                v.object({
                  success: v.pipe(
                    v.boolean(),
                    v.description('Indicates if the deletion was successful'),
                  ),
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
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        code: v.picklist([
                          'invalid_body',
                          'invalid_uri_params',
                          'invalid_query_params',
                          'invalid_variant',
                          'unknown_connection',
                        ]),
                        message: v.string(),
                        errors: v.array(v.object({})),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Sync variant not found',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ error: v.partial(v.object({ code: v.literal('not_found') })) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        code: v.literal('failed_sync_variant_deletion'),
                        message: v.string(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ name: v.string(), variant: v.string() })),
    validator(
      'json',
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used when creating the connection'),
        ),
        connection_id: v.pipe(
          v.string(),
          v.description('The ID of the connection the sync variant belongs to'),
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
                v.partial(
                  v.object({
                    frequency: v.pipe(v.string(), v.description('The updated frequency value')),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
        },
      },
    }),
    validator(
      'json',
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration you established within Nango'),
        ),
        connection_id: v.pipe(v.string(), v.description('The ID of the connection')),
        sync_name: v.pipe(v.string(), v.description('The name of the sync you want to update')),
        sync_variant: v.optional(
          v.pipe(v.string(), v.description('The variant of the sync you want to update')),
        ),
        frequency: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
