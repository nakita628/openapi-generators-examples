import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  MainSettingsSchema,
  PlexLibrarySchema,
  PlexSettingsSchema,
  PlexDeviceSchema,
  TautulliSettingsSchema,
  RadarrSettingsSchema,
  SonarrSettingsSchema,
  PublicSettingsSchema,
  ServiceProfileSchema,
  DiscordSettingsSchema,
  SlackSettingsSchema,
  WebPushSettingsSchema,
  WebhookSettingsSchema,
  TelegramSettingsSchema,
  PushbulletSettingsSchema,
  PushoverSettingsSchema,
  GotifySettingsSchema,
  LunaSeaSettingsSchema,
  NotificationEmailSettingsSchema,
  JobSchema,
  DiscoverSliderSchema,
} from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/main',
    describeRoute({
      summary: 'Get main settings',
      description: 'Retrieves all main settings in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MainSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/main',
    describeRoute({
      summary: 'Update main settings',
      description: 'Updates main settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were sucessfully updated',
          content: { 'application/json': { schema: resolver(MainSettingsSchema) } },
        },
      },
    }),
    validator('json', MainSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/main/regenerate',
    describeRoute({
      summary: 'Get main settings with newly-generated API key',
      description: 'Returns main settings in a JSON object, using the new API key.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MainSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/plex',
    describeRoute({
      summary: 'Get Plex settings',
      description: 'Retrieves current Plex settings.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PlexSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/plex',
    describeRoute({
      summary: 'Update Plex settings',
      description: 'Updates Plex settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were successfully updated',
          content: { 'application/json': { schema: resolver(PlexSettingsSchema) } },
        },
      },
    }),
    validator('json', PlexSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/plex/library',
    describeRoute({
      summary: 'Get Plex libraries',
      description: 'Returns a list of Plex libraries in a JSON array.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Plex libraries returned',
          content: { 'application/json': { schema: resolver(type(PlexLibrarySchema).array()) } },
        },
      },
    }),
    validator('query', type({ 'sync?': 'string | null', 'enable?': 'string | null' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/plex/sync',
    describeRoute({
      summary: 'Get status of full Plex library scan',
      description: 'Returns scan progress in a JSON array.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Status of Plex scan',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'running?': 'boolean',
                  'progress?': 'number',
                  'total?': 'number',
                  'currentLibrary?': PlexLibrarySchema,
                  'libraries?': type(PlexLibrarySchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/plex/sync',
    describeRoute({
      summary: 'Start full Plex library scan',
      description: 'Runs a full Plex library scan and returns the progress in a JSON array.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Status of Plex scan',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'running?': 'boolean',
                  'progress?': 'number',
                  'total?': 'number',
                  'currentLibrary?': PlexLibrarySchema,
                  'libraries?': type(PlexLibrarySchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', type({ 'cancel?': 'boolean', 'start?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/plex/devices/servers',
    describeRoute({
      summary: "Gets the user's available Plex servers",
      description: 'Returns a list of available Plex servers and their connectivity state',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(PlexDeviceSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/plex/users',
    describeRoute({
      summary: 'Get Plex users',
      description:
        'Returns a list of Plex users in a JSON array.\n\nRequires the `MANAGE_USERS` permission.\n',
      tags: ['settings', 'users'],
      responses: {
        '200': {
          description: 'Plex users',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'id?': 'string',
                    'title?': 'string',
                    'username?': 'string',
                    'email?': 'string',
                    'thumb?': 'string',
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/tautulli',
    describeRoute({
      summary: 'Get Tautulli settings',
      description: 'Retrieves current Tautulli settings.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TautulliSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/tautulli',
    describeRoute({
      summary: 'Update Tautulli settings',
      description: 'Updates Tautulli settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were successfully updated',
          content: { 'application/json': { schema: resolver(TautulliSettingsSchema) } },
        },
      },
    }),
    validator('json', TautulliSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/radarr',
    describeRoute({
      summary: 'Get Radarr settings',
      description: 'Returns all Radarr settings in a JSON array.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were returned',
          content: { 'application/json': { schema: resolver(type(RadarrSettingsSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/radarr',
    describeRoute({
      summary: 'Create Radarr instance',
      description: 'Creates a new Radarr instance from the request body.',
      tags: ['settings'],
      responses: {
        '201': {
          description: 'New Radarr instance created',
          content: { 'application/json': { schema: resolver(RadarrSettingsSchema) } },
        },
      },
    }),
    validator('json', RadarrSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/radarr/test',
    describeRoute({
      summary: 'Test Radarr configuration',
      description:
        'Tests if the Radarr configuration is valid. Returns profiles and root folders on success.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Succesfully connected to Radarr instance',
          content: {
            'application/json': {
              schema: resolver(type({ 'profiles?': type(ServiceProfileSchema).array() })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        hostname: 'string',
        port: 'number',
        apiKey: 'string',
        useSsl: 'boolean',
        'baseUrl?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/radarr/:radarrId',
    describeRoute({
      summary: 'Update Radarr instance',
      description: 'Updates an existing Radarr instance with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Radarr instance updated',
          content: { 'application/json': { schema: resolver(RadarrSettingsSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        radarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', RadarrSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/radarr/:radarrId',
    describeRoute({
      summary: 'Delete Radarr instance',
      description: 'Deletes an existing Radarr instance based on the radarrId parameter.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Radarr instance updated',
          content: { 'application/json': { schema: resolver(RadarrSettingsSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        radarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/radarr/:radarrId/profiles',
    describeRoute({
      summary: 'Get available Radarr profiles',
      description:
        'Returns a list of profiles available on the Radarr server instance in a JSON array.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned list of profiles',
          content: { 'application/json': { schema: resolver(type(ServiceProfileSchema).array()) } },
        },
      },
    }),
    validator(
      'param',
      type({
        radarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/sonarr',
    describeRoute({
      summary: 'Get Sonarr settings',
      description: 'Returns all Sonarr settings in a JSON array.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were returned',
          content: { 'application/json': { schema: resolver(type(SonarrSettingsSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/sonarr',
    describeRoute({
      summary: 'Create Sonarr instance',
      description: 'Creates a new Sonarr instance from the request body.',
      tags: ['settings'],
      responses: {
        '201': {
          description: 'New Sonarr instance created',
          content: { 'application/json': { schema: resolver(SonarrSettingsSchema) } },
        },
      },
    }),
    validator('json', SonarrSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/sonarr/test',
    describeRoute({
      summary: 'Test Sonarr configuration',
      description:
        'Tests if the Sonarr configuration is valid. Returns profiles and root folders on success.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Succesfully connected to Sonarr instance',
          content: {
            'application/json': {
              schema: resolver(type({ 'profiles?': type(ServiceProfileSchema).array() })),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        hostname: 'string',
        port: 'number',
        apiKey: 'string',
        useSsl: 'boolean',
        'baseUrl?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/sonarr/:sonarrId',
    describeRoute({
      summary: 'Update Sonarr instance',
      description: 'Updates an existing Sonarr instance with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Sonarr instance updated',
          content: { 'application/json': { schema: resolver(SonarrSettingsSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        sonarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', SonarrSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/sonarr/:sonarrId',
    describeRoute({
      summary: 'Delete Sonarr instance',
      description: 'Deletes an existing Sonarr instance based on the sonarrId parameter.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Sonarr instance updated',
          content: { 'application/json': { schema: resolver(SonarrSettingsSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        sonarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/public',
    describeRoute({
      summary: 'Get public settings',
      security: [],
      description:
        'Returns settings that are not protected or sensitive. Mainly used to determine if the application has been configured for the first time.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Public settings returned',
          content: { 'application/json': { schema: resolver(PublicSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/initialize',
    describeRoute({
      summary: 'Initialize application',
      description:
        'Sets the app as initialized, allowing the user to navigate to pages other than the setup page.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Public settings returned',
          content: { 'application/json': { schema: resolver(PublicSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/jobs',
    describeRoute({
      summary: 'Get scheduled jobs',
      description:
        'Returns list of all scheduled jobs and details about their next execution time in a JSON array.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Scheduled jobs returned',
          content: { 'application/json': { schema: resolver(type(JobSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/jobs/:jobId/run',
    describeRoute({
      summary: 'Invoke a specific job',
      description: 'Invokes a specific job to run. Will return the new job status in JSON format.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Invoked job returned',
          content: { 'application/json': { schema: resolver(JobSchema) } },
        },
      },
    }),
    validator('param', type({ jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/jobs/:jobId/cancel',
    describeRoute({
      summary: 'Cancel a specific job',
      description: 'Cancels a specific job. Will return the new job status in JSON format.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Canceled job returned',
          content: { 'application/json': { schema: resolver(JobSchema) } },
        },
      },
    }),
    validator('param', type({ jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/jobs/:jobId/schedule',
    describeRoute({
      summary: 'Modify job schedule',
      description:
        'Re-registers the job with the schedule specified. Will return the job in JSON format.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Rescheduled job',
          content: { 'application/json': { schema: resolver(JobSchema) } },
        },
      },
    }),
    validator('param', type({ jobId: 'string' })),
    validator('json', type({ 'schedule?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/cache',
    describeRoute({
      summary: 'Get a list of active caches',
      description: 'Retrieves a list of all active caches and their current stats.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Caches returned',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'imageCache?': type({
                    'tmdb?': type({ 'size?': 'number', 'imageCount?': 'number' }),
                  }),
                  'apiCaches?': type(
                    type({
                      'id?': 'string',
                      'name?': 'string',
                      'stats?': type({
                        'hits?': 'number',
                        'misses?': 'number',
                        'keys?': 'number',
                        'ksize?': 'number',
                        'vsize?': 'number',
                      }),
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/cache/:cacheId/flush',
    describeRoute({
      summary: 'Flush a specific cache',
      description: 'Flushes all data from the cache ID provided',
      tags: ['settings'],
      responses: { '204': { description: 'Flushed cache' } },
    }),
    validator('param', type({ cacheId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/logs',
    describeRoute({
      summary: 'Returns logs',
      description: 'Returns list of all log items and details',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Server log returned',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'label?': 'string',
                    'level?': 'string',
                    'message?': 'string',
                    'timestamp?': 'string',
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'filter?': "'debug' | 'info' | 'warn' | 'error' | null",
        'search?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/email',
    describeRoute({
      summary: 'Get email notification settings',
      description: 'Returns current email notification settings in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned email settings',
          content: { 'application/json': { schema: resolver(NotificationEmailSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/email',
    describeRoute({
      summary: 'Update email notification settings',
      description: 'Updates email notification settings with provided values',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were sucessfully updated',
          content: { 'application/json': { schema: resolver(NotificationEmailSettingsSchema) } },
        },
      },
    }),
    validator('json', NotificationEmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/email/test',
    describeRoute({
      summary: 'Test email settings',
      description: 'Sends a test notification to the email agent.',
      tags: ['settings'],
      responses: { '204': { description: 'Test notification attempted' } },
    }),
    validator('json', NotificationEmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/discord',
    describeRoute({
      summary: 'Get Discord notification settings',
      description: 'Returns current Discord notification settings in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned Discord settings',
          content: { 'application/json': { schema: resolver(DiscordSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/discord',
    describeRoute({
      summary: 'Update Discord notification settings',
      description: 'Updates Discord notification settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were sucessfully updated',
          content: { 'application/json': { schema: resolver(DiscordSettingsSchema) } },
        },
      },
    }),
    validator('json', DiscordSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/discord/test',
    describeRoute({
      summary: 'Test Discord settings',
      description: 'Sends a test notification to the Discord agent.',
      tags: ['settings'],
      responses: { '204': { description: 'Test notification attempted' } },
    }),
    validator('json', DiscordSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/lunasea',
    describeRoute({
      summary: 'Get LunaSea notification settings',
      description: 'Returns current LunaSea notification settings in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned LunaSea settings',
          content: { 'application/json': { schema: resolver(LunaSeaSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/lunasea',
    describeRoute({
      summary: 'Update LunaSea notification settings',
      description: 'Updates LunaSea notification settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were sucessfully updated',
          content: { 'application/json': { schema: resolver(LunaSeaSettingsSchema) } },
        },
      },
    }),
    validator('json', LunaSeaSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/lunasea/test',
    describeRoute({
      summary: 'Test LunaSea settings',
      description: 'Sends a test notification to the LunaSea agent.',
      tags: ['settings'],
      responses: { '204': { description: 'Test notification attempted' } },
    }),
    validator('json', LunaSeaSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/pushbullet',
    describeRoute({
      summary: 'Get Pushbullet notification settings',
      description: 'Returns current Pushbullet notification settings in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned Pushbullet settings',
          content: { 'application/json': { schema: resolver(PushbulletSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/pushbullet',
    describeRoute({
      summary: 'Update Pushbullet notification settings',
      description: 'Update Pushbullet notification settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were sucessfully updated',
          content: { 'application/json': { schema: resolver(PushbulletSettingsSchema) } },
        },
      },
    }),
    validator('json', PushbulletSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/pushbullet/test',
    describeRoute({
      summary: 'Test Pushbullet settings',
      description: 'Sends a test notification to the Pushbullet agent.',
      tags: ['settings'],
      responses: { '204': { description: 'Test notification attempted' } },
    }),
    validator('json', PushbulletSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/pushover',
    describeRoute({
      summary: 'Get Pushover notification settings',
      description: 'Returns current Pushover notification settings in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned Pushover settings',
          content: { 'application/json': { schema: resolver(PushoverSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/pushover',
    describeRoute({
      summary: 'Update Pushover notification settings',
      description: 'Update Pushover notification settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were sucessfully updated',
          content: { 'application/json': { schema: resolver(PushoverSettingsSchema) } },
        },
      },
    }),
    validator('json', PushoverSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/pushover/test',
    describeRoute({
      summary: 'Test Pushover settings',
      description: 'Sends a test notification to the Pushover agent.',
      tags: ['settings'],
      responses: { '204': { description: 'Test notification attempted' } },
    }),
    validator('json', PushoverSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/pushover/sounds',
    describeRoute({
      summary: 'Get Pushover sounds',
      description: 'Returns valid Pushover sound options in a JSON array.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned Pushover settings',
          content: {
            'application/json': {
              schema: resolver(type(type({ 'name?': 'string', 'description?': 'string' })).array()),
            },
          },
        },
      },
    }),
    validator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/gotify',
    describeRoute({
      summary: 'Get Gotify notification settings',
      description: 'Returns current Gotify notification settings in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned Gotify settings',
          content: { 'application/json': { schema: resolver(GotifySettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/gotify',
    describeRoute({
      summary: 'Update Gotify notification settings',
      description: 'Update Gotify notification settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were sucessfully updated',
          content: { 'application/json': { schema: resolver(GotifySettingsSchema) } },
        },
      },
    }),
    validator('json', GotifySettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/gotify/test',
    describeRoute({
      summary: 'Test Gotify settings',
      description: 'Sends a test notification to the Gotify agent.',
      tags: ['settings'],
      responses: { '204': { description: 'Test notification attempted' } },
    }),
    validator('json', GotifySettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/slack',
    describeRoute({
      summary: 'Get Slack notification settings',
      description: 'Returns current Slack notification settings in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned slack settings',
          content: { 'application/json': { schema: resolver(SlackSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/slack',
    describeRoute({
      summary: 'Update Slack notification settings',
      description: 'Updates Slack notification settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were sucessfully updated',
          content: { 'application/json': { schema: resolver(SlackSettingsSchema) } },
        },
      },
    }),
    validator('json', SlackSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/slack/test',
    describeRoute({
      summary: 'Test Slack settings',
      description: 'Sends a test notification to the Slack agent.',
      tags: ['settings'],
      responses: { '204': { description: 'Test notification attempted' } },
    }),
    validator('json', SlackSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/telegram',
    describeRoute({
      summary: 'Get Telegram notification settings',
      description: 'Returns current Telegram notification settings in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned Telegram settings',
          content: { 'application/json': { schema: resolver(TelegramSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/telegram',
    describeRoute({
      summary: 'Update Telegram notification settings',
      description: 'Update Telegram notification settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were sucessfully updated',
          content: { 'application/json': { schema: resolver(TelegramSettingsSchema) } },
        },
      },
    }),
    validator('json', TelegramSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/telegram/test',
    describeRoute({
      summary: 'Test Telegram settings',
      description: 'Sends a test notification to the Telegram agent.',
      tags: ['settings'],
      responses: { '204': { description: 'Test notification attempted' } },
    }),
    validator('json', TelegramSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/webpush',
    describeRoute({
      summary: 'Get Web Push notification settings',
      description: 'Returns current Web Push notification settings in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned web push settings',
          content: { 'application/json': { schema: resolver(WebPushSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/webpush',
    describeRoute({
      summary: 'Update Web Push notification settings',
      description: 'Updates Web Push notification settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were sucessfully updated',
          content: { 'application/json': { schema: resolver(WebPushSettingsSchema) } },
        },
      },
    }),
    validator('json', WebPushSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/webpush/test',
    describeRoute({
      summary: 'Test Web Push settings',
      description: 'Sends a test notification to the Web Push agent.',
      tags: ['settings'],
      responses: { '204': { description: 'Test notification attempted' } },
    }),
    validator('json', WebPushSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/notifications/webhook',
    describeRoute({
      summary: 'Get webhook notification settings',
      description: 'Returns current webhook notification settings in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned webhook settings',
          content: { 'application/json': { schema: resolver(WebhookSettingsSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/webhook',
    describeRoute({
      summary: 'Update webhook notification settings',
      description: 'Updates webhook notification settings with the provided values.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Values were sucessfully updated',
          content: { 'application/json': { schema: resolver(WebhookSettingsSchema) } },
        },
      },
    }),
    validator('json', WebhookSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/notifications/webhook/test',
    describeRoute({
      summary: 'Test webhook settings',
      description: 'Sends a test notification to the webhook agent.',
      tags: ['settings'],
      responses: { '204': { description: 'Test notification attempted' } },
    }),
    validator('json', WebhookSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/discover',
    describeRoute({
      summary: 'Get all discover sliders',
      description: 'Returns all discovery sliders. Built-in and custom made.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned all discovery sliders',
          content: { 'application/json': { schema: resolver(type(DiscoverSliderSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/discover',
    describeRoute({
      summary: 'Batch update all sliders.',
      description:
        'Batch update all sliders at once. Should also be used for creation. Will only update sliders provided\nand will not delete any sliders not present in the request. If a slider is missing a required field,\nit will be ignored. Requires the `ADMIN` permission.\n',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned all newly updated discovery sliders',
          content: { 'application/json': { schema: resolver(type(DiscoverSliderSchema).array()) } },
        },
      },
    }),
    validator('json', type(DiscoverSliderSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/discover/:sliderId',
    describeRoute({
      summary: 'Update a single slider',
      description:
        'Updates a single slider and return the newly updated slider. Requires the `ADMIN` permission.\n',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returns newly added discovery slider',
          content: { 'application/json': { schema: resolver(DiscoverSliderSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        sliderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('json', type({ 'title?': 'string', 'type?': 'number', 'data?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/discover/:sliderId',
    describeRoute({
      summary: 'Delete slider by ID',
      description:
        'Deletes the slider with the provided sliderId. Requires the `ADMIN` permission.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Slider successfully deleted',
          content: { 'application/json': { schema: resolver(DiscoverSliderSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        sliderId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/discover/add',
    describeRoute({
      summary: 'Add a new slider',
      description:
        'Add a single slider and return the newly created slider. Requires the `ADMIN` permission.\n',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returns newly added discovery slider',
          content: { 'application/json': { schema: resolver(DiscoverSliderSchema) } },
        },
      },
    }),
    validator('json', type({ 'title?': 'string', 'type?': 'number', 'data?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/discover/reset',
    describeRoute({
      summary: 'Reset all discover sliders',
      description:
        'Resets all discovery sliders to the default values. Requires the `ADMIN` permission.',
      tags: ['settings'],
      responses: { '204': { description: 'All sliders reset to defaults' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/about',
    describeRoute({
      summary: 'Get server stats',
      description: 'Returns current server stats in a JSON object.',
      tags: ['settings'],
      responses: {
        '200': {
          description: 'Returned about settings',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'version?': 'string',
                  'totalRequests?': 'number',
                  'totalMediaItems?': 'number',
                  'tz?': 'string | null',
                  'appDataPath?': 'string',
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
