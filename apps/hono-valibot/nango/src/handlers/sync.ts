import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const syncHandler = new Hono()
  .post(
    '/sync/trigger',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ name: v.string(), variant: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ name: v.string(), variant: v.string() })),
    sValidator(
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
    sValidator(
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
