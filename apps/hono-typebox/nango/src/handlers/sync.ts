import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const syncHandler = new Hono()
  .post(
    '/sync/trigger',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/start',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/pause',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/status',
    tbValidator(
      'query',
      Type.Object({
        provider_config_key: Type.String(),
        syncs: Type.String(),
        connection_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/:name/variant/:variant',
    tbValidator('param', Type.Object({ name: Type.String(), variant: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        provider_config_key: Type.String({
          description: 'The integration ID used when creating the connection',
        }),
        connection_id: Type.String({
          description: 'The ID of the connection to create the sync variant for',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sync/:name/variant/:variant',
    tbValidator('param', Type.Object({ name: Type.String(), variant: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        provider_config_key: Type.String({
          description: 'The integration ID used when creating the connection',
        }),
        connection_id: Type.String({
          description: 'The ID of the connection the sync variant belongs to',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sync/update-connection-frequency',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
