import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.object({ success: z.boolean() })) } },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration that you established within Nango.' }),
        connection_id: z
          .string()
          .meta({
            description:
              'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
          })
          .exactOptional(),
        syncs: z.xor([
          z
            .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
            .meta({
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
          z
            .array(
              z
                .object({
                  name: z.string().meta({ description: 'The name of the sync' }),
                  variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
                })
                .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
            )
            .meta({
              description:
                'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
            }),
        ]),
        opts: z
          .object({
            reset: z
              .boolean()
              .meta({
                description:
                  'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
              })
              .exactOptional(),
            emptyCache: z
              .boolean()
              .meta({
                description:
                  'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Options for triggering the sync.' })
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.object({ success: z.boolean() })) } },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration that you established within Nango.' }),
        connection_id: z
          .string()
          .meta({
            description:
              'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
          })
          .exactOptional(),
        syncs: z.xor([
          z
            .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
            .meta({
              description:
                'A list of sync names that you wish to start. If empty, all syncs are triggered',
            }),
          z
            .array(
              z
                .object({
                  name: z.string().meta({ description: 'The name of the sync' }),
                  variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
                })
                .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
            )
            .meta({
              description:
                'A list of sync object (with a name and variant properties) that you wish to start.',
            }),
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
          content: { 'application/json': { schema: resolver(z.object({ success: z.boolean() })) } },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration that you established within Nango.' }),
        connection_id: z
          .string()
          .meta({
            description:
              'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
          })
          .exactOptional(),
        syncs: z.xor([
          z
            .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
            .meta({
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
          z
            .array(
              z
                .object({
                  name: z.string().meta({ description: 'The name of the sync' }),
                  variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
                })
                .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
            )
            .meta({
              description:
                'A list of sync object (with a name and variant properties) that you wish to start.',
            }),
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
                z.object({
                  syncs: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'The unique identifier for the sync.' })
                          .exactOptional(),
                        connection_id: z
                          .string()
                          .meta({ description: 'The ID of the connection' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'The name of the sync.' })
                          .exactOptional(),
                        variant: z
                          .string()
                          .meta({ description: 'The variant of the sync.' })
                          .exactOptional(),
                        status: z
                          .enum(['RUNNING', 'PAUSED', 'STOPPED', 'SUCCESS', 'ERROR'])
                          .meta({ description: 'The current status of the sync.' })
                          .exactOptional(),
                        type: z
                          .enum(['INCREMENTAL', 'INITIAL'])
                          .meta({
                            description: 'The most recent sync type completed',
                            deprecated: true,
                          })
                          .exactOptional(),
                        finishedAt: z
                          .string()
                          .meta({ description: 'ISO string of the most recently completed sync' })
                          .exactOptional(),
                        nextScheduledSyncAt: z
                          .string()
                          .meta({ description: 'ISO string of the next scheduled sync time' })
                          .exactOptional(),
                        frequency: z
                          .string()
                          .meta({ description: 'The execution frequency of the sync' })
                          .exactOptional(),
                        latestResult: z
                          .object({})
                          .meta({
                            description:
                              'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
                          })
                          .exactOptional(),
                        recordCount: z
                          .object({})
                          .meta({
                            description: 'Total count of records for each model synced by the sync',
                          })
                          .exactOptional(),
                        checkpoint: z
                          .union([z.object({}), z.null()])
                          .meta({
                            description:
                              'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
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
      z.object({
        provider_config_key: z.string(),
        syncs: z.string(),
        connection_id: z.string().exactOptional(),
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
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'The unique identifier for the created sync variant' }),
                  name: z.string().meta({ description: 'The name of the sync' }),
                  variant: z.string().meta({ description: 'The name of the variant' }),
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
                z.object({
                  error: z
                    .object({
                      code: z
                        .enum([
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
                        ])
                        .exactOptional(),
                      message: z.string().exactOptional(),
                      errors: z.array(z.object({})).exactOptional(),
                    })
                    .exactOptional(),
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
                z.object({
                  error: z
                    .object({
                      code: z.literal('failed_sync_variant_creation').exactOptional(),
                      message: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string(), variant: z.string() })),
    validator(
      'json',
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID used when creating the connection' }),
        connection_id: z
          .string()
          .meta({ description: 'The ID of the connection to create the sync variant for' }),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ description: 'Indicates if the deletion was successful' }),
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
                z.object({
                  error: z
                    .object({
                      code: z
                        .enum([
                          'invalid_body',
                          'invalid_uri_params',
                          'invalid_query_params',
                          'invalid_variant',
                          'unknown_connection',
                        ])
                        .exactOptional(),
                      message: z.string().exactOptional(),
                      errors: z.array(z.object({})).exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Sync variant not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z.object({ code: z.literal('not_found').exactOptional() }).exactOptional(),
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
                z.object({
                  error: z
                    .object({
                      code: z.literal('failed_sync_variant_deletion').exactOptional(),
                      message: z.string().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ name: z.string(), variant: z.string() })),
    validator(
      'json',
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID used when creating the connection' }),
        connection_id: z
          .string()
          .meta({ description: 'The ID of the connection the sync variant belongs to' }),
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
                z.object({
                  frequency: z
                    .string()
                    .meta({ description: 'The updated frequency value' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration you established within Nango' }),
        connection_id: z.string().meta({ description: 'The ID of the connection' }),
        sync_name: z.string().meta({ description: 'The name of the sync you want to update' }),
        sync_variant: z
          .string()
          .meta({ description: 'The variant of the sync you want to update' })
          .exactOptional(),
        frequency: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
