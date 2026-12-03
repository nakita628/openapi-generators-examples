import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The ID of the integration that you established within Nango.',
          }),
          connection_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
            }),
          ),
          syncs: Schema.Union([
            Schema.Array(
              Schema.String.annotate({
                description: 'Sync name',
                jsonSchemaExamples: ['github-issues'],
              }),
            ).annotate({
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'The name of the sync' }),
                variant: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The variant name' }),
                ),
              }).annotate({
                jsonSchemaExamples: [{ name: 'github-issues', variant: 'custom-variant' }],
              }),
            ).annotate({
              description:
                'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
            }),
          ]),
          opts: Schema.optionalKey(
            Schema.Struct({
              reset: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
                }),
              ),
              emptyCache: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
                }),
              ),
            }).annotate({ description: 'Options for triggering the sync.' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The ID of the integration that you established within Nango.',
          }),
          connection_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
            }),
          ),
          syncs: Schema.Union([
            Schema.Array(
              Schema.String.annotate({
                description: 'Sync name',
                jsonSchemaExamples: ['github-issues'],
              }),
            ).annotate({
              description:
                'A list of sync names that you wish to start. If empty, all syncs are triggered',
            }),
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'The name of the sync' }),
                variant: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The variant name' }),
                ),
              }).annotate({
                jsonSchemaExamples: [{ name: 'github-issues', variant: 'custom-variant' }],
              }),
            ).annotate({
              description:
                'A list of sync object (with a name and variant properties) that you wish to start.',
            }),
          ]),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The ID of the integration that you established within Nango.',
          }),
          connection_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
            }),
          ),
          syncs: Schema.Union([
            Schema.Array(
              Schema.String.annotate({
                description: 'Sync name',
                jsonSchemaExamples: ['github-issues'],
              }),
            ).annotate({
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'The name of the sync' }),
                variant: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The variant name' }),
                ),
              }).annotate({
                jsonSchemaExamples: [{ name: 'github-issues', variant: 'custom-variant' }],
              }),
            ).annotate({
              description:
                'A list of sync object (with a name and variant properties) that you wish to start.',
            }),
          ]),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    syncs: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The unique identifier for the sync.',
                            }),
                          ),
                          connection_id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'The ID of the connection' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'The name of the sync.' }),
                          ),
                          variant: Schema.optionalKey(
                            Schema.String.annotate({ description: 'The variant of the sync.' }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals([
                              'RUNNING',
                              'PAUSED',
                              'STOPPED',
                              'SUCCESS',
                              'ERROR',
                            ]).annotate({ description: 'The current status of the sync.' }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals(['INCREMENTAL', 'INITIAL']).annotate({
                              description: 'The most recent sync type completed',
                              jsonSchemaDeprecated: true,
                            }),
                          ),
                          finishedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'ISO string of the most recently completed sync',
                            }),
                          ),
                          nextScheduledSyncAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'ISO string of the next scheduled sync time',
                            }),
                          ),
                          frequency: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The execution frequency of the sync',
                            }),
                          ),
                          latestResult: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
                            }),
                          ),
                          recordCount: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Total count of records for each model synced by the sync',
                            }),
                          ),
                          checkpoint: Schema.optionalKey(
                            Schema.Union([Schema.Struct({}), Schema.Null]).annotate({
                              description:
                                'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
                            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String,
          syncs: Schema.String,
          connection_id: Schema.optionalKey(Schema.String),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String.annotate({
                      description: 'The unique identifier for the created sync variant',
                    }),
                    name: Schema.String.annotate({ description: 'The name of the sync' }),
                    variant: Schema.String.annotate({ description: 'The name of the variant' }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(
                          Schema.Literals([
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
                        ),
                        message: Schema.optionalKey(Schema.String),
                        errors: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(Schema.Literal('failed_sync_variant_creation')),
                        message: Schema.optionalKey(Schema.String),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, variant: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID used when creating the connection',
          }),
          connection_id: Schema.String.annotate({
            description: 'The ID of the connection to create the sync variant for',
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.Boolean.annotate({
                      description: 'Indicates if the deletion was successful',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(
                          Schema.Literals([
                            'invalid_body',
                            'invalid_uri_params',
                            'invalid_query_params',
                            'invalid_variant',
                            'unknown_connection',
                          ]),
                        ),
                        message: Schema.optionalKey(Schema.String),
                        errors: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({ code: Schema.optionalKey(Schema.Literal('not_found')) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(Schema.Literal('failed_sync_variant_deletion')),
                        message: Schema.optionalKey(Schema.String),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, variant: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID used when creating the connection',
          }),
          connection_id: Schema.String.annotate({
            description: 'The ID of the connection the sync variant belongs to',
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    frequency: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The updated frequency value' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String.annotate({
            description: 'The ID of the integration you established within Nango',
          }),
          connection_id: Schema.String.annotate({ description: 'The ID of the connection' }),
          sync_name: Schema.String.annotate({
            description: 'The name of the sync you want to update',
          }),
          sync_variant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The variant of the sync you want to update' }),
          ),
          frequency: Schema.Union([Schema.String, Schema.Null]).annotate({
            description:
              "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
