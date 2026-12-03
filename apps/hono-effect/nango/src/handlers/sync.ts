import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const syncHandler = new Hono()
  .post(
    '/sync/trigger',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, variant: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, variant: Schema.String })),
    ),
    sValidator(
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
    sValidator(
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
