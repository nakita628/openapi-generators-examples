import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const syncHandler = new Hono()
  .post(
    '/sync/trigger',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ name: z.string(), variant: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ name: z.string(), variant: z.string() })),
    sValidator(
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
    sValidator(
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
