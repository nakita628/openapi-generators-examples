import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MainSettingsSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MainSettingsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MainSettingsSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MainSettingsSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlexSettingsSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlexSettingsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PlexSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlexLibrarySchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sync: Schema.optionalKey(Schema.NullOr(Schema.String)),
          enable: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    running: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    progress: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                    ),
                    currentLibrary: Schema.optionalKey(PlexLibrarySchema),
                    libraries: Schema.optionalKey(Schema.Array(PlexLibrarySchema)),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    running: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    progress: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                    ),
                    currentLibrary: Schema.optionalKey(PlexLibrarySchema),
                    libraries: Schema.optionalKey(Schema.Array(PlexLibrarySchema)),
                  }),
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
          cancel: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          start: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PlexDeviceSchema))),
            },
          },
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.String),
                      title: Schema.optionalKey(Schema.String),
                      username: Schema.optionalKey(Schema.String),
                      email: Schema.optionalKey(Schema.String),
                      thumb: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TautulliSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TautulliSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TautulliSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RadarrSettingsSchema))),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RadarrSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RadarrSettingsSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    profiles: Schema.optionalKey(Schema.Array(ServiceProfileSchema)),
                  }),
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
          hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
          port: Schema.Number.annotate({ jsonSchemaExamples: [7878] }),
          apiKey: Schema.String.annotate({ jsonSchemaExamples: ['yourapikey'] }),
          useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          baseUrl: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RadarrSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          radarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RadarrSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RadarrSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          radarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ServiceProfileSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          radarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SonarrSettingsSchema))),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SonarrSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SonarrSettingsSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    profiles: Schema.optionalKey(Schema.Array(ServiceProfileSchema)),
                  }),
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
          hostname: Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
          port: Schema.Number.annotate({ jsonSchemaExamples: [8989] }),
          apiKey: Schema.String.annotate({ jsonSchemaExamples: ['yourapikey'] }),
          useSsl: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          baseUrl: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SonarrSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sonarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SonarrSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SonarrSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sonarrId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(JobSchema))),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JobSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['0 */5 * * * *'] }),
          ),
        }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    imageCache: Schema.optionalKey(
                      Schema.Struct({
                        tmdb: Schema.optionalKey(
                          Schema.Struct({
                            size: Schema.optionalKey(
                              Schema.Number.annotate({ jsonSchemaExamples: [123456] }),
                            ),
                            imageCount: Schema.optionalKey(
                              Schema.Number.annotate({ jsonSchemaExamples: [123] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    apiCaches: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['cache-id'] }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['cache name'] }),
                          ),
                          stats: Schema.optionalKey(
                            Schema.Struct({
                              hits: Schema.optionalKey(Schema.Number),
                              misses: Schema.optionalKey(Schema.Number),
                              keys: Schema.optionalKey(Schema.Number),
                              ksize: Schema.optionalKey(Schema.Number),
                              vsize: Schema.optionalKey(Schema.Number),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cacheId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      label: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['server'] }),
                      ),
                      level: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['info'] }),
                      ),
                      message: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['Server ready on port 5055'],
                        }),
                      ),
                      timestamp: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['2020-12-15T16:20:00.069Z'],
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          take: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [25] }),
          ),
          skip: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [0] }),
          ),
          filter: Schema.NullOr(Schema.Literals(['debug', 'info', 'warn', 'error'])).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('debug')),
          ),
          search: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['plex'] }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationEmailSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationEmailSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(NotificationEmailSettingsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(NotificationEmailSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DiscordSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DiscordSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DiscordSettingsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(DiscordSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LunaSeaSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LunaSeaSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LunaSeaSettingsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(LunaSeaSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PushbulletSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PushbulletSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PushbulletSettingsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(PushbulletSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PushoverSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PushoverSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PushoverSettingsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(PushoverSettingsSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GotifySettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GotifySettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GotifySettingsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(GotifySettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SlackSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SlackSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SlackSettingsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(SlackSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TelegramSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TelegramSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TelegramSettingsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(TelegramSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebPushSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebPushSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebPushSettingsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(WebPushSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSettingsSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSettingsSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebhookSettingsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(WebhookSettingsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DiscoverSliderSchema))),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DiscoverSliderSchema))),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(DiscoverSliderSchema))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DiscoverSliderSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sliderId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Slider Title'] }),
          ),
          type: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          data: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DiscoverSliderSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sliderId: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DiscoverSliderSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['New Slider'] })),
          type: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          data: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['1.0.0'] }),
                    ),
                    totalRequests: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                    ),
                    totalMediaItems: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                    ),
                    tz: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Asia/Tokyo'] }),
                    ),
                    appDataPath: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['/app/config'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
