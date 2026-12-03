import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BadRequestResponse, UnauthorizedResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(Type.Object({ success: Type.Boolean() }))),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          provider_config_key: Type.String({
            description: 'The ID of the integration that you established within Nango.',
          }),
          connection_id: Type.Optional(
            Type.String({
              description:
                'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
            }),
          ),
          syncs: Type.Union([
            Type.Array(Type.String({ description: 'Sync name', examples: ['github-issues'] }), {
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
            Type.Array(
              Type.Object(
                {
                  name: Type.String({ description: 'The name of the sync' }),
                  variant: Type.Optional(Type.String({ description: 'The variant name' })),
                },
                { examples: [{ name: 'github-issues', variant: 'custom-variant' }] },
              ),
              {
                description:
                  'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
              },
            ),
          ]),
          opts: Type.Optional(
            Type.Object(
              {
                reset: Type.Optional(
                  Type.Boolean({
                    description:
                      'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
                  }),
                ),
                emptyCache: Type.Optional(
                  Type.Boolean({
                    description:
                      'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
                  }),
                ),
              },
              { description: 'Options for triggering the sync.' },
            ),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ success: Type.Boolean() }))),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          provider_config_key: Type.String({
            description: 'The ID of the integration that you established within Nango.',
          }),
          connection_id: Type.Optional(
            Type.String({
              description:
                'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
            }),
          ),
          syncs: Type.Union([
            Type.Array(Type.String({ description: 'Sync name', examples: ['github-issues'] }), {
              description:
                'A list of sync names that you wish to start. If empty, all syncs are triggered',
            }),
            Type.Array(
              Type.Object(
                {
                  name: Type.String({ description: 'The name of the sync' }),
                  variant: Type.Optional(Type.String({ description: 'The variant name' })),
                },
                { examples: [{ name: 'github-issues', variant: 'custom-variant' }] },
              ),
              {
                description:
                  'A list of sync object (with a name and variant properties) that you wish to start.',
              },
            ),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ success: Type.Boolean() }))),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          provider_config_key: Type.String({
            description: 'The ID of the integration that you established within Nango.',
          }),
          connection_id: Type.Optional(
            Type.String({
              description:
                'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
            }),
          ),
          syncs: Type.Union([
            Type.Array(Type.String({ description: 'Sync name', examples: ['github-issues'] }), {
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
            Type.Array(
              Type.Object(
                {
                  name: Type.String({ description: 'The name of the sync' }),
                  variant: Type.Optional(Type.String({ description: 'The variant name' })),
                },
                { examples: [{ name: 'github-issues', variant: 'custom-variant' }] },
              ),
              {
                description:
                  'A list of sync object (with a name and variant properties) that you wish to start.',
              },
            ),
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
                toStandardSchemaV1(
                  Type.Object({
                    syncs: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ description: 'The unique identifier for the sync.' }),
                          ),
                          connection_id: Type.Optional(
                            Type.String({ description: 'The ID of the connection' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'The name of the sync.' }),
                          ),
                          variant: Type.Optional(
                            Type.String({ description: 'The variant of the sync.' }),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('RUNNING'),
                                Type.Literal('PAUSED'),
                                Type.Literal('STOPPED'),
                                Type.Literal('SUCCESS'),
                                Type.Literal('ERROR'),
                              ],
                              { description: 'The current status of the sync.' },
                            ),
                          ),
                          type: Type.Optional(
                            Type.Union([Type.Literal('INCREMENTAL'), Type.Literal('INITIAL')], {
                              description: 'The most recent sync type completed',
                              deprecated: true,
                            }),
                          ),
                          finishedAt: Type.Optional(
                            Type.String({
                              description: 'ISO string of the most recently completed sync',
                            }),
                          ),
                          nextScheduledSyncAt: Type.Optional(
                            Type.String({
                              description: 'ISO string of the next scheduled sync time',
                            }),
                          ),
                          frequency: Type.Optional(
                            Type.String({ description: 'The execution frequency of the sync' }),
                          ),
                          latestResult: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
                              },
                            ),
                          ),
                          recordCount: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Total count of records for each model synced by the sync',
                              },
                            ),
                          ),
                          checkpoint: Type.Optional(
                            Type.Union([Type.Object({}), Type.Null()], {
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
      toStandardSchemaV1(
        Type.Object({
          provider_config_key: Type.String(),
          syncs: Type.String(),
          connection_id: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({
                      description: 'The unique identifier for the created sync variant',
                    }),
                    name: Type.String({ description: 'The name of the sync' }),
                    variant: Type.String({ description: 'The name of the variant' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        code: Type.Optional(
                          Type.Union([
                            Type.Literal('invalid_body'),
                            Type.Literal('invalid_uri_params'),
                            Type.Literal('invalid_query_params'),
                            Type.Literal('invalid_variant'),
                            Type.Literal('unknown_connection'),
                            Type.Literal('unknown_provider_config'),
                            Type.Literal('unknown_sync'),
                            Type.Literal('sync_variant_already_exists'),
                            Type.Literal('resource_capped'),
                            Type.Literal('feature_disabled'),
                          ]),
                        ),
                        message: Type.Optional(Type.String()),
                        errors: Type.Optional(Type.Array(Type.Object({}))),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        code: Type.Optional(Type.Literal('failed_sync_variant_creation')),
                        message: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ name: Type.String(), variant: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          provider_config_key: Type.String({
            description: 'The integration ID used when creating the connection',
          }),
          connection_id: Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Boolean({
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        code: Type.Optional(
                          Type.Union([
                            Type.Literal('invalid_body'),
                            Type.Literal('invalid_uri_params'),
                            Type.Literal('invalid_query_params'),
                            Type.Literal('invalid_variant'),
                            Type.Literal('unknown_connection'),
                          ]),
                        ),
                        message: Type.Optional(Type.String()),
                        errors: Type.Optional(Type.Array(Type.Object({}))),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({ code: Type.Optional(Type.Literal('not_found')) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        code: Type.Optional(Type.Literal('failed_sync_variant_deletion')),
                        message: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ name: Type.String(), variant: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          provider_config_key: Type.String({
            description: 'The integration ID used when creating the connection',
          }),
          connection_id: Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    frequency: Type.Optional(
                      Type.String({ description: 'The updated frequency value' }),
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
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          provider_config_key: Type.String({
            description: 'The ID of the integration you established within Nango',
          }),
          connection_id: Type.String({ description: 'The ID of the connection' }),
          sync_name: Type.String({ description: 'The name of the sync you want to update' }),
          sync_variant: Type.Optional(
            Type.String({ description: 'The variant of the sync you want to update' }),
          ),
          frequency: Type.Union([Type.String(), Type.Null()], {
            description:
              "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
