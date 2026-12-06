import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v2Handler = new Hono()
  .get(
    '/v2/actors',
    sValidator(
      'query',
      z.object({
        my: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1000] })
          .exactOptional(),
        sortBy: z
          .enum(['createdAt', 'stats.lastRunStartedAt'])
          .meta({ examples: ['createdAt'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({
            description:
              "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
            examples: ['instagram-scraper'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'Short description of the Actor, displayed in Apify Store and Console.',
            examples: ['This scraper extracts posts and comments from Instagram.'],
          })
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({
            description:
              "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
            examples: ['Instagram scraper'],
          })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({
            description:
              'Whether the Actor is available to users in Apify Store. A new Actor is always private. To publish it, build it first, then update it with `isPublic` set to `true`.',
            examples: [false],
          })
          .exactOptional(),
        actorPermissionLevel: z
          .enum(['LIMITED_PERMISSIONS', 'FULL_PERMISSIONS'])
          .meta({
            description:
              'Determines the permission level that the Actor requires to run. For details, see [Actor permissions](https://docs.apify.com/platform/actors/development/permissions).\n',
            examples: ['LIMITED_PERMISSIONS'],
          })
          .exactOptional(),
        seoTitle: z
          .string()
          .nullable()
          .meta({
            description:
              "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
            examples: ['Free Instagram scraper'],
          })
          .exactOptional(),
        seoDescription: z
          .string()
          .nullable()
          .meta({
            description:
              'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
            examples: ['The best scraper for Instagram'],
          })
          .exactOptional(),
        restartOnError: z
          .boolean()
          .meta({ examples: [false], deprecated: true })
          .exactOptional(),
        versions: z
          .array(Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema)
          .min(1)
          .meta({
            description:
              "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
          })
          .exactOptional(),
        categories: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
            examples: [['SOCIAL_MEDIA']],
          })
          .exactOptional(),
        defaultRunOptions: z
          .object({
            build: z
              .string()
              .meta({
                description: 'Which build to run. Either a build tag or a version number.',
                examples: ['latest'],
              })
              .exactOptional(),
            timeoutSecs: z
              .int()
              .meta({ description: 'Timeout in seconds. 0 if no timeout.', examples: [3600] })
              .exactOptional(),
            memoryMbytes: z
              .int()
              .meta({
                description: 'In MB, the amount of memory allocated to the run.',
                examples: [2048],
              })
              .exactOptional(),
            restartOnError: z
              .boolean()
              .nullable()
              .meta({
                description: 'Whether to automatically restart the run if it fails.',
                examples: [false],
              })
              .exactOptional(),
            maxItems: z
              .int()
              .nullable()
              .meta({ description: 'Maximum number of items the run might produce.' })
              .exactOptional(),
            maxTotalChargeUsd: z
              .number()
              .nullable()
              .meta({
                description: 'Maximum cost in USD that a pay-per-event run can charge to the user.',
                examples: [5],
              })
              .exactOptional(),
            isMaxTotalChargeUsdSetByUser: z
              .boolean()
              .nullable()
              .meta({ description: 'Whether `maxTotalChargeUsd` was set explicitly by the user.' })
              .exactOptional(),
            forcePermissionLevel: z
              .union([
                z.lazy(
                  () =>
                    Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
                ),
                z.null(),
              ])
              .exactOptional(),
          })
          .meta({
            description:
              'The default settings applied to an Actor run. Can be overridden elsewhere.',
          })
          .exactOptional(),
        actorStandby: z
          .union([
            z.object({
              isEnabled: z
                .boolean()
                .nullable()
                .meta({ description: 'Whether standby mode is enabled for the Actor.' })
                .exactOptional(),
              desiredRequestsPerActorRun: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Target number of concurrent HTTP requests a single run is configured to handle.',
                })
                .exactOptional(),
              maxRequestsPerActorRun: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Maximum number of concurrent HTTP requests that can be routed to a single run.',
                })
                .exactOptional(),
              idleTimeoutSecs: z
                .int()
                .nullable()
                .meta({
                  description:
                    "In seconds, how long a run can stay idle without incoming requests before it's terminated.",
                })
                .exactOptional(),
              build: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Which build to run in standby mode. Either a build tag or a version number.',
                })
                .exactOptional(),
              memoryMbytes: z
                .int()
                .nullable()
                .meta({ description: 'In MB, the amount of memory allocated to the run.' })
                .exactOptional(),
              disableStandbyFieldsOverride: z
                .boolean()
                .nullable()
                .meta({
                  description:
                    'If `true`, prevents the standby mode configuration from being overridden elsewhere.',
                })
                .exactOptional(),
              shouldPassActorInput: z
                .boolean()
                .nullable()
                .meta({
                  description:
                    "Whether to pass the Actor's input to the standby run. If `false`, the standby runs start with no input.",
                })
                .exactOptional(),
              tenancy: z
                .enum(['SINGLE_TENANT', 'MULTI_TENANT'])
                .nullable()
                .meta({
                  description:
                    'Whether each user gets their own standby runs (`SINGLE_TENANT`) or runs are shared across users (`MULTI_TENANT`).',
                  examples: ['SINGLE_TENANT'],
                })
                .exactOptional(),
              isConsoleAuthEnabled: z
                .boolean()
                .nullable()
                .meta({
                  description:
                    "Whether standby requests can be authenticated with an Apify Console session.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                })
                .exactOptional(),
              isTokenlessEnabled: z
                .boolean()
                .nullable()
                .meta({
                  description:
                    "Whether standby requests can be made without an API token.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                })
                .exactOptional(),
            }),
            z.null(),
          ])
          .meta({
            description:
              "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
          })
          .exactOptional(),
        exampleRunInput: z
          .union([
            z.object({
              body: z
                .string()
                .meta({
                  description: 'Sample input, serialized as a string.',
                  examples: ['{ "helloWorld": 123 }'],
                })
                .exactOptional(),
              contentType: z
                .string()
                .meta({
                  description: 'MIME type of `body`.',
                  examples: ['application/json; charset=utf-8'],
                })
                .exactOptional(),
            }),
            z.null(),
          ])
          .meta({
            description:
              'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
          })
          .exactOptional(),
        isDeprecated: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the Actor is deprecated.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId',
    sValidator(
      'param',
      z.object({ actorId: z.string().meta({ examples: ['compass~google-maps-extractor'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
            examples: ['instagram-scraper'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'Short description of the Actor, displayed in Apify Store and Console.',
            examples: ['This scraper extracts posts and comments from Instagram.'],
          })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({
            description:
              'Whether the Actor is available to users in Apify Store. If `false`, the Actor is private and only visible to you.',
            examples: [false],
          })
          .exactOptional(),
        actorPermissionLevel: z
          .lazy(
            () =>
              Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
          )
          .exactOptional(),
        seoTitle: z
          .string()
          .nullable()
          .meta({
            description:
              "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
            examples: ['Free Instagram scraper'],
          })
          .exactOptional(),
        seoDescription: z
          .string()
          .nullable()
          .meta({
            description:
              'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
            examples: ['The best scraper for Instagram'],
          })
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({
            description:
              "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
            examples: ['Instagram scraper'],
          })
          .exactOptional(),
        restartOnError: z
          .boolean()
          .meta({ examples: [false], deprecated: true })
          .exactOptional(),
        versions: z
          .array(Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema)
          .min(1)
          .meta({
            description:
              "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
          })
          .exactOptional(),
        pricingInfos: z
          .array(
            z.xor([
              z.intersection(
                z.object({
                  apifyMarginPercentage: z
                    .number()
                    .meta({
                      description:
                        "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                      examples: [0.2],
                    }),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When this pricing info record has been created' }),
                  startedAt: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Since when is this pricing info record effective for a given Actor',
                    }),
                  notifiedAboutFutureChangeAt: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .exactOptional(),
                  notifiedAboutChangeAt: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .exactOptional(),
                  notifiedAboutRentalToPpePriceChangeAt: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .exactOptional(),
                  reasonForChange: z.string().nullable().exactOptional(),
                  isPriceChangeNotificationSuppressed: z.boolean().exactOptional(),
                  forceContainsSignificantPriceChange: z.boolean().exactOptional(),
                }),
                z.object({
                  pricingModel: z.literal('PAY_PER_EVENT'),
                  pricingPerEvent: z.object({
                    actorChargeEvents: z
                      .record(
                        z.string(),
                        z
                          .object({
                            eventTitle: z
                              .string()
                              .meta({
                                description:
                                  'Human-readable title shown to users in the billing UI.',
                              }),
                            eventDescription: z
                              .string()
                              .meta({
                                description:
                                  'Human-readable description of what triggers this event.',
                              }),
                            eventPriceUsd: z
                              .number()
                              .meta({
                                description:
                                  'Flat price per event in USD. Present only for non-tiered events. Mutually exclusive with `eventTieredPricingUsd`.\n',
                              })
                              .exactOptional(),
                            eventTieredPricingUsd: z
                              .record(
                                z.string(),
                                z
                                  .object({
                                    tieredEventPriceUsd: z
                                      .number()
                                      .meta({
                                        description: 'Price per event in USD for this tier.',
                                      }),
                                  })
                                  .meta({ description: "A single tier's price-per-event entry." }),
                              )
                              .meta({
                                description:
                                  "Tiered price-per-event pricing for a single charge event, keyed by subscription tier (e.g. `FREE`, `BRONZE`,\n`SILVER`, `GOLD`, `PLATINUM`, `DIAMOND`). The actual price applied is resolved from the user's tier.\n",
                              })
                              .exactOptional(),
                            isPrimaryEvent: z
                              .boolean()
                              .nullable()
                              .meta({
                                description:
                                  "Whether this event is the Actor's primary chargeable event.",
                              })
                              .exactOptional(),
                            isOneTimeEvent: z
                              .boolean()
                              .nullable()
                              .meta({
                                description:
                                  'Whether this event can only be charged once per Actor run.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Definition of a single chargeable event for a pay-per-event Actor. Each event is either flat-priced\n(`eventPriceUsd` is set) or tier-priced (`eventTieredPricingUsd` is set); the two are mutually exclusive.\n',
                          }),
                      )
                      .exactOptional(),
                  }),
                  minimalMaxTotalChargeUsd: z.number().nullable().exactOptional(),
                  isPPEPlatformUsagePaidByUser: z
                    .boolean()
                    .nullable()
                    .meta({
                      description:
                        'If `true`, the platform usage of the run is charged to the user running the Actor, in addition to the event prices.',
                      examples: [false],
                    })
                    .exactOptional(),
                }),
              ),
              z.intersection(
                z.lazy(
                  () =>
                    Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                ),
                z.object({
                  pricingModel: z.literal('PRICE_PER_DATASET_ITEM'),
                  unitName: z
                    .string()
                    .meta({ description: 'Name of the unit that is being charged' }),
                  pricePerUnitUsd: z
                    .number()
                    .meta({
                      description:
                        'Price per unit in USD. Mutually exclusive with `tieredPricing` - exactly one of the two is present\non a pricing record.\n',
                    })
                    .exactOptional(),
                  tieredPricing: z
                    .record(
                      z.string(),
                      z
                        .object({
                          tieredPricePerUnitUsd: z
                            .number()
                            .meta({ description: 'Price per unit in USD for this tier.' }),
                        })
                        .meta({ description: "A single tier's price-per-dataset-item entry." }),
                    )
                    .meta({
                      description:
                        "Tiered price-per-dataset-item pricing, keyed by subscription tier (e.g. `FREE`, `BRONZE`, `SILVER`, `GOLD`,\n`PLATINUM`, `DIAMOND`). The actual price applied to a run is resolved from the user's tier.\n",
                    })
                    .exactOptional(),
                }),
              ),
              z
                .intersection(
                  z.lazy(
                    () =>
                      Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                  ),
                  z.object({
                    pricingModel: z.literal('FLAT_PRICE_PER_MONTH'),
                    trialMinutes: z
                      .int()
                      .meta({
                        description:
                          'Number of minutes a user could run the Actor for free before having to rent it. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                      }),
                    pricePerUnitUsd: z
                      .number()
                      .meta({
                        description:
                          'Monthly flat price in USD. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                      }),
                  }),
                )
                .meta({
                  description: 'Rental pricing model, which is no longer supported.',
                  deprecated: true,
                }),
              z.intersection(
                z.lazy(
                  () =>
                    Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                ),
                z.object({ pricingModel: z.literal('FREE') }),
              ),
            ]),
          )
          .meta({
            description:
              "The Actor's pricing records. You can't add the `FLAT_PRICE_PER_MONTH` or `PRICE_PER_DATASET_ITEM` records, because these pricing models are no longer supported.",
          })
          .exactOptional(),
        categories: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
            examples: [['SOCIAL_MEDIA']],
          })
          .exactOptional(),
        defaultRunOptions: z
          .union([
            z.lazy(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesDefaultRunOptions,
            ),
            z.null(),
          ])
          .meta({
            description:
              'The default settings applied to an Actor run. Can be overridden by the user.',
          })
          .exactOptional(),
        taggedBuilds: z
          .record(
            z.string(),
            z
              .object({
                buildId: z
                  .string()
                  .meta({ description: 'The ID of the build to assign to the tag.' }),
              })
              .nullable()
              .meta({ description: 'The name of the build tag.' }),
          )
          .nullable()
          .meta({
            description:
              'A dictionary that maps tag names to specific builds. For details, see [Update build tags](#update-build-tags).',
            examples: [{ latest: { buildId: 'z2EryhbfhgSyqj6Hn' }, beta: null }],
          })
          .exactOptional(),
        actorStandby: z
          .union([
            z.lazy(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
            ),
            z.null(),
          ])
          .meta({
            description:
              "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
          })
          .exactOptional(),
        exampleRunInput: z
          .union([
            z.lazy(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesExampleRunInputAnyOf0,
            ),
            z.null(),
          ])
          .meta({
            description:
              'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
          })
          .exactOptional(),
        isDeprecated: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the Actor is deprecated.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actors/:actorId', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/versions', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/versions',
    sValidator(
      'json',
      z.object({
        versionNumber: z
          .string()
          .regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/)
          .meta({
            description:
              'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
            examples: ['1.6'],
          }),
        sourceType: z
          .lazy(
            () =>
              Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceType,
          )
          .meta({ description: 'Where the source code of the version lives.' }),
        envVars: z
          .array(
            Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostRequestBodyContentApplication1jsonSchema,
          )
          .meta({ description: 'Environment variables for the version.' })
          .exactOptional(),
        applyEnvVarsToBuild: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether to inject the environment variables at build time.',
            examples: [false],
          })
          .exactOptional(),
        buildTag: z
          .string()
          .nullable()
          .meta({
            description:
              'The tag name to apply to a successful build of this version. Can be `null` when the version has no build tag.',
            examples: ['latest'],
          })
          .exactOptional(),
        sourceFiles: z
          .lazy(
            () =>
              Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceFiles,
          )
          .meta({
            description:
              "Applies when the `sourceType` is `SOURCE_FILES`. Represents the Actor's file structure as an array of files and folders.",
          })
          .exactOptional(),
        gitRepoUrl: z
          .string()
          .meta({
            description:
              'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
          })
          .exactOptional(),
        tarballUrl: z
          .string()
          .meta({
            description:
              'URL of the zip archive to download the source code from. Applies when the `sourceType` is `TARBALL`.',
          })
          .exactOptional(),
        gitHubGistUrl: z
          .string()
          .meta({
            description:
              'URL of the GitHub Gist to clone the source code from. Applies when the `sourceType` is `GITHUB_GIST`.',
          })
          .exactOptional(),
        actorPath: z
          .string()
          .min(1)
          .max(255)
          .nullable()
          .meta({
            description:
              "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. The API rejects a path when the `sourceType` is `GIT_REPO` or `GITHUB_GIST`. When omitted or `null`, the upload root is the Actor's directory. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
            examples: ['actors/typescript-actor'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber',
    sValidator('param', z.object({ versionNumber: z.string().meta({ examples: ['0.1'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/actors/:actorId/versions/:versionNumber/build-on-push',
    sValidator(
      'json',
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              'The connected git account to register the push webhook through: `github-app` for the GitHub App, or the ID\nof a connected GitLab or Bitbucket integration, as returned by the [Get git provider integrations](/api/v2/integrations-git-get) endpoint.\n',
            examples: ['github-app'],
          }),
        enabled: z
          .boolean()
          .meta({
            description:
              '`true` registers the push webhook so that pushes to the repository build the version; `false` turns it off.',
            examples: [true],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actors/:actorId/versions/:versionNumber/env-vars', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description: "The name of the environment variable. Can't contain `=`.",
            examples: ['MY_ENV_VAR'],
          }),
        value: z
          .string()
          .meta({ description: 'The value of the environment variable.', examples: ['my-value'] }),
        isSecret: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
            examples: [false],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    sValidator('param', z.object({ envVarName: z.string().meta({ examples: ['MY_ENV_VAR'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    sValidator('param', z.object({ envVarName: z.string().meta({ examples: ['MY_ENV_VAR'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actors/:actorId/webhooks', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/oauth-connections', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/builds', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/builds',
    sValidator(
      'query',
      z.object({
        version: z.string().meta({ examples: ['0.0'] }),
        useCache: z
          .stringbool()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        betaPackages: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        tag: z
          .string()
          .meta({ examples: ['latest'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actors/:actorId/builds/default', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/builds/:buildId/openapi.json', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/builds/:buildId', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/builds/:buildId/abort', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/runs',
    sValidator(
      'query',
      z.object({
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [60] })
          .exactOptional(),
        memory: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [256] })
          .exactOptional(),
        maxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1000] })
          .exactOptional(),
        maxTotalChargeUsd: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
        restartOnError: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        build: z
          .string()
          .meta({ examples: ['0.1.234'] })
          .exactOptional(),
        webhooks: z
          .string()
          .meta({ examples: ['dGhpcyBpcyBqdXN0IGV4YW1wbGUK...'] })
          .exactOptional(),
        forcePermissionLevel: z
          .enum(['LIMITED_PERMISSIONS', 'FULL_PERMISSIONS'])
          .meta({ examples: ['LIMITED_PERMISSIONS'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/run-sync',
    sValidator(
      'query',
      z.object({
        outputRecordKey: z
          .string()
          .meta({ examples: ['OUTPUT'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/run-sync', sValidator('json', z.object({})), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    sValidator(
      'query',
      z.object({
        format: z
          .string()
          .meta({ examples: ['json'] })
          .exactOptional(),
        clean: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        fields: z
          .string()
          .meta({ examples: ['myValue,myOtherValue'] })
          .exactOptional(),
        outputFields: z
          .string()
          .meta({ examples: ['title,link'] })
          .exactOptional(),
        omit: z
          .string()
          .meta({ examples: ['myValue,myOtherValue'] })
          .exactOptional(),
        unwind: z
          .string()
          .meta({ examples: ['myValue,myOtherValue'] })
          .exactOptional(),
        flatten: z
          .string()
          .meta({ examples: ['myValue'] })
          .exactOptional(),
        desc: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        attachment: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        delimiter: z
          .string()
          .meta({ examples: [';'] })
          .exactOptional(),
        bom: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        xmlRoot: z
          .string()
          .meta({ examples: ['items'] })
          .exactOptional(),
        xmlRow: z
          .string()
          .meta({ examples: ['item'] })
          .exactOptional(),
        skipHeaderRow: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        skipHidden: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        skipEmpty: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        simplified: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        view: z
          .string()
          .meta({ examples: ['overview'] })
          .exactOptional(),
        skipFailedPages: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        feedTitle: z
          .string()
          .meta({ examples: ['Latest posts from r/pasta'] })
          .exactOptional(),
        feedDescription: z
          .string()
          .meta({ examples: ['Scraped forum posts'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/validate-input',
    sValidator(
      'query',
      z.object({
        build: z
          .string()
          .meta({ examples: ['0.1.234'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/runs/:runId/resurrect', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/actors/:actorId/runs/last',
    sValidator(
      'query',
      z.object({
        status: z
          .string()
          .meta({ examples: ['SUCCEEDED'] })
          .exactOptional(),
        origin: z
          .enum([
            'DEVELOPMENT',
            'WEB',
            'API',
            'SCHEDULER',
            'TEST',
            'WEBHOOK',
            'ACTOR',
            'CLI',
            'CI',
            'STANDBY',
            'MCP',
            'APIFY_AI',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actors/:actorId/runs/last/dataset', (c) => { throw new Error('Not implemented') })
  .put('/v2/actors/:actorId/runs/last/dataset', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actors/:actorId/runs/last/dataset', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/last/dataset/items', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/runs/last/dataset/items', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/last/dataset/statistics', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/last/key-value-store', (c) => { throw new Error('Not implemented') })
  .put('/v2/actors/:actorId/runs/last/key-value-store', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actors/:actorId/runs/last/key-value-store', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/last/key-value-store/keys', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/last/key-value-store/records', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .put('/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/last/request-queue', (c) => { throw new Error('Not implemented') })
  .put('/v2/actors/:actorId/runs/last/request-queue', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actors/:actorId/runs/last/request-queue', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/last/request-queue/requests', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/runs/last/request-queue/requests', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/runs/last/request-queue/requests/batch', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actors/:actorId/runs/last/request-queue/requests/batch', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/runs/last/request-queue/requests/unlock', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/last/request-queue/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .put('/v2/actors/:actorId/runs/last/request-queue/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actors/:actorId/runs/last/request-queue/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .put('/v2/actors/:actorId/runs/last/request-queue/requests/:requestId/lock', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actors/:actorId/runs/last/request-queue/requests/:requestId/lock', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/last/request-queue/head', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/runs/last/request-queue/head/lock', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/last/log', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/runs/last/abort', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/runs/last/metamorph',
    sValidator(
      'query',
      z.object({
        build: z
          .string()
          .meta({ examples: ['beta'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/runs/last/reboot', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/:runId', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/runs/:runId/abort', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/runs/:runId/metamorph',
    sValidator(
      'query',
      z.object({
        build: z
          .string()
          .meta({ examples: ['beta'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks',
    sValidator(
      'json',
      z.intersection(
        z.object({
          actId: z.string().meta({ examples: ['asADASadYvn4mBZmm'] }),
          name: z
            .string()
            .meta({ examples: ['my-task'] })
            .exactOptional(),
          options: z
            .union([
              z.lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
              ),
              z.null(),
            ])
            .exactOptional(),
          input: z
            .union([
              z.lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
              ),
              z.array(
                z.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
                ),
              ),
              z.null(),
            ])
            .exactOptional(),
          title: z.string().nullable().exactOptional(),
          description: z.string().nullable().exactOptional(),
          actorStandby: z
            .union([
              z.lazy(
                () =>
                  Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
              ),
              z.null(),
            ])
            .exactOptional(),
          publicConfig: z
            .lazy(
              () =>
                Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0,
            )
            .meta({
              description:
                'Configuration that controls how the published task appears on its public landing page.\nEditing this object requires write permission to the Actor that the task belongs to.\n',
            })
            .exactOptional(),
        }),
        z
          .any()
          .meta({
            examples: [
              {
                actId: 'asADASadYvn4mBZmm',
                name: 'my-task',
                options: { build: 'latest', timeoutSecs: 300, memoryMbytes: 128 },
                input: { hello: 'world' },
              },
            ],
          }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId',
    sValidator(
      'param',
      z.object({ actorTaskId: z.string().meta({ examples: ['janedoe~my-task'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ examples: ['my-task'] })
          .exactOptional(),
        options: z
          .union([
            z.object({
              build: z
                .string()
                .nullable()
                .meta({ examples: ['latest'] })
                .exactOptional(),
              timeoutSecs: z
                .int()
                .nullable()
                .meta({ examples: [300] })
                .exactOptional(),
              memoryMbytes: z
                .int()
                .nullable()
                .meta({ examples: [1024] })
                .exactOptional(),
              maxItems: z
                .int()
                .nullable()
                .meta({ examples: [1000] })
                .exactOptional(),
              maxTotalChargeUsd: z
                .number()
                .nullable()
                .meta({ examples: [5] })
                .exactOptional(),
              restartOnError: z
                .boolean()
                .nullable()
                .meta({ examples: [false] })
                .exactOptional(),
              isMaxTotalChargeUsdSetByUser: z
                .boolean()
                .nullable()
                .meta({
                  description:
                    'Whether the user explicitly set `maxTotalChargeUsd`. Returned only in schedule action `runOptions`, and only if it was provided.',
                  examples: [true],
                })
                .exactOptional(),
              forcePermissionLevel: z
                .union([
                  z.lazy(
                    () =>
                      Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
                  ),
                  z.null(),
                ])
                .meta({
                  description:
                    "Permission level to run the Actor with, overriding the Actor's own setting. Returned only in schedule action `runOptions`, and only if it was provided.",
                })
                .exactOptional(),
            }),
            z.null(),
          ])
          .exactOptional(),
        input: z
          .union([
            z
              .looseObject({})
              .meta({
                description:
                  'The input configuration for the Actor task. This is a user-defined JSON object\nthat will be passed to the Actor when the task is run.\n',
                examples: [
                  { startUrls: [{ url: 'https://example.com' }], maxRequestsPerCrawl: 100 },
                ],
              }),
            z.array(
              z.lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
              ),
            ),
            z.null(),
          ])
          .exactOptional(),
        title: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        actorStandby: z
          .union([
            z.lazy(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
            ),
            z.null(),
          ])
          .exactOptional(),
        publicConfig: z
          .lazy(
            () =>
              Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0,
          )
          .meta({
            description:
              "Configuration that controls how the published task appears on its public landing page.\nEditing this object requires write permission to the Actor that the task belongs to.\n\nThe fields you send are merged into the stored configuration, so you only need to include\nthe ones you're changing. To clear a field, set it to `null`. Sending `publicConfig: null`\nis rejected, so the object as a whole can't be cleared.\n",
          })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({
            description:
              'Set to `true` to publish the task on its public landing page, or `false` to unpublish it.\nSending the value the task already has does nothing.\n',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actor-tasks/:actorTaskId', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/input', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-tasks/:actorTaskId/input', sValidator('json', z.object({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/webhooks', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs', sValidator('json', z.object({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/run-sync', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/run-sync', sValidator('json', z.object({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items',
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks/:actorTaskId/runs/last', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/log', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/abort', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/metamorph',
    sValidator(
      'query',
      z.object({
        build: z
          .string()
          .meta({ examples: ['beta'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actor-tasks/:actorTaskId/runs/last/reboot', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/dataset', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/dataset', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/dataset', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/dataset/items', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/dataset/items', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/dataset/statistics', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/keys', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/request-queue', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/request-queue', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/request-queue', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/head', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/head/lock', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/batch', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/batch', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/unlock', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId/lock', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId/lock',
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs',
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['SUCCEEDED']] })
          .exactOptional(),
        startedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-09-01T00:00:00.000Z'] })
          .exactOptional(),
        startedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-09-17T23:59:59.000Z'] })
          .exactOptional(),
        deployment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['SINGLE_TENANT']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId',
    sValidator('param', z.object({ runId: z.string().meta({ examples: ['3KH8gEpp4d8uQSe8T'] }) })),
    sValidator(
      'query',
      z.object({
        waitForFinish: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [60] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-runs/:runId',
    sValidator(
      'json',
      z.intersection(
        z.object({
          runId: z
            .string()
            .meta({ examples: ['3KH8gEpp4d8uQSe8T'] })
            .exactOptional(),
          statusMessage: z
            .string()
            .meta({ examples: ['Actor has finished'] })
            .exactOptional(),
          isStatusMessageTerminal: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          generalAccess: z
            .enum([
              'ANYONE_WITH_ID_CAN_READ',
              'ANYONE_WITH_NAME_CAN_READ',
              'FOLLOW_USER_SETTING',
              'RESTRICTED',
            ])
            .meta({
              description: 'Defines the general access level for the resource.',
              examples: ['RESTRICTED'],
            })
            .exactOptional(),
        }),
        z
          .any()
          .meta({
            examples: [
              {
                runId: '3KH8gEpp4d8uQSe8T',
                statusMessage: 'Actor has finished',
                isStatusMessageTerminal: true,
              },
            ],
          }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actor-runs/:runId', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-runs/:runId/abort',
    sValidator(
      'query',
      z.object({
        gracefully: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/metamorph',
    sValidator(
      'query',
      z.object({
        targetActorId: z.string().meta({ examples: ['HDSasDasz78YcAPEB'] }),
        build: z
          .string()
          .meta({ examples: ['beta'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actor-runs/:runId/reboot', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-runs/:runId/resurrect', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-runs/:runId/charge',
    sValidator('header', z.object({ 'idempotency-key': z.string() })),
    sValidator(
      'json',
      z.object({
        eventName: z.string().meta({ examples: ['ANALYZE_PAGE'] }),
        count: z.int().meta({ examples: [1] }),
        requestId: z
          .string()
          .meta({
            description:
              'ID of the Server Actor request being charged, from the `X-Actor-Request-ID` header of the incoming request. Required for multi-tenant Server Actor runs, where it identifies the request the charge belongs to. Runs of single-tenant Server Actors ignore it.',
            examples: ['7Hs2kQw9LxP4mN1vB'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-runs/:runId/dataset', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-runs/:runId/dataset', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-runs/:runId/dataset', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-runs/:runId/dataset/items', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-runs/:runId/dataset/items', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-runs/:runId/dataset/statistics', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-runs/:runId/key-value-store', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-runs/:runId/key-value-store', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-runs/:runId/key-value-store', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-runs/:runId/key-value-store/keys', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-runs/:runId/key-value-store/records', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-runs/:runId/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-runs/:runId/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-runs/:runId/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-runs/:runId/key-value-store/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-runs/:runId/request-queue', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-runs/:runId/request-queue', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-runs/:runId/request-queue', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-runs/:runId/request-queue/requests', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-runs/:runId/request-queue/requests', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-runs/:runId/request-queue/requests/batch', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-runs/:runId/request-queue/requests/batch', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-runs/:runId/request-queue/requests/unlock', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-runs/:runId/request-queue/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-runs/:runId/request-queue/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-runs/:runId/request-queue/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-runs/:runId/request-queue/requests/:requestId/lock', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actor-runs/:runId/request-queue/requests/:requestId/lock', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-runs/:runId/request-queue/head', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-runs/:runId/request-queue/head/lock', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-runs/:runId/log', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-builds', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/actor-builds/:buildId',
    sValidator(
      'param',
      z.object({ buildId: z.string().meta({ examples: ['soSkq9ekdmfOslopH'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        waitForFinish: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [60] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actor-builds/:buildId', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-builds/:buildId/abort', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-builds/:buildId/log', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-builds/:buildId/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/actor-oauth-accounts/:connectionId/accounts',
    sValidator(
      'param',
      z.object({ connectionId: z.string().meta({ examples: ['kD9fm2Xp4cJq7Lw8N'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-oauth-accounts/:accountId',
    sValidator(
      'param',
      z.object({ accountId: z.string().meta({ examples: ['Rk3mP8xQ2vN5tY7wZ'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores',
    sValidator(
      'query',
      z.object({ ownership: Paths1v21datasetsGetParameters4Schema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/key-value-stores',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .meta({ examples: ['eshop-values'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/key-value-stores/:storeId', (c) => { throw new Error('Not implemented') })
  .put('/v2/key-value-stores/:storeId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/key-value-stores/:storeId', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/key-value-stores/:storeId/keys',
    sValidator(
      'param',
      z.object({ storeId: z.string().meta({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        exclusiveStartKey: z
          .string()
          .meta({ examples: ['Ihnsp8YrvJ8102Kj'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(1000)
          .meta({ examples: [100] })
          .exactOptional(),
        collection: z
          .string()
          .meta({ examples: ['postImages'] })
          .exactOptional(),
        prefix: z
          .string()
          .meta({ examples: ['post-images-'] })
          .exactOptional(),
        signature: z
          .string()
          .meta({ examples: ['2wTI46Bg8qWQrV7tavlPI'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId/records',
    sValidator(
      'query',
      z.object({
        collection: z
          .string()
          .meta({ examples: ['my-collection'] })
          .exactOptional(),
        prefix: z
          .string()
          .meta({ examples: ['my-prefix/'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    sValidator('param', z.object({ recordKey: z.string().meta({ examples: ['someKey'] }) })),
    sValidator(
      'query',
      z.object({
        attachment: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/key-value-stores/:storeId/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .post('/v2/key-value-stores/:storeId/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .delete('/v2/key-value-stores/:storeId/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/v2/key-value-stores/:storeId/records/:recordKey', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/datasets',
    sValidator(
      'query',
      z.object({
        unnamed: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        ownership: z
          .enum(['ownedByMe', 'sharedWithMe'])
          .meta({ examples: ['ownedByMe'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/datasets',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .meta({ examples: ['eshop-items'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/datasets/:datasetId', (c) => { throw new Error('Not implemented') })
  .put('/v2/datasets/:datasetId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/datasets/:datasetId', (c) => { throw new Error('Not implemented') })
  .get('/v2/datasets/:datasetId/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/datasets/:datasetId/items',
    sValidator(
      'param',
      z.object({ datasetId: z.string().meta({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        'content-encoding': z.enum(['br', 'gzip', 'zstd', 'deflate', 'identity']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on('HEAD', '/v2/datasets/:datasetId/items', (c) => { throw new Error('Not implemented') })
  .get('/v2/datasets/:datasetId/statistics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues',
    sValidator(
      'query',
      z.object({ ownership: Paths1v21datasetsGetParameters4Schema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .meta({ examples: ['example-com'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .put('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .post('/v2/request-queues/:queueId/requests/batch', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/request-queues/:queueId/requests/batch',
    sValidator('header', z.object({ 'content-type': z.literal('application/json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/request-queues/:queueId/requests/unlock', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues/:queueId/requests',
    sValidator(
      'query',
      z.object({
        exclusiveStartId: z
          .string()
          .meta({ examples: ['Ihnsp8YrvJ8102Kj'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ examples: ['eyJyZXF1ZXN0SWQiOiI2OFRqQ2RaTDNvM2hiUU0ifQ'] })
          .exactOptional(),
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['locked', 'pending'])),
          )
          .meta({ examples: [['locked']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues/:queueId/requests',
    sValidator(
      'query',
      z.object({
        forefront: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/request-queues/:queueId/requests/:requestId',
    sValidator(
      'param',
      z.object({ requestId: z.string().meta({ examples: ['xpsmkDlspokDSmklS'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/request-queues/:queueId/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/request-queues/:queueId/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues/:queueId/head',
    sValidator(
      'param',
      z.object({ queueId: z.string().meta({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        clientKey: z
          .string()
          .meta({ examples: ['client-abc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues/:queueId/head/lock',
    sValidator(
      'query',
      z.object({
        lockSecs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [60] }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().max(25),
          )
          .meta({ examples: [25] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    sValidator(
      'query',
      z.object({
        forefront: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    sValidator(
      'query',
      z.object({
        forefront: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/webhooks',
    sValidator(
      'json',
      z.object({
        isAdHoc: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
        eventTypes: z
          .array(
            z
              .enum([
                'ACTOR.BUILD.ABORTED',
                'ACTOR.BUILD.CREATED',
                'ACTOR.BUILD.FAILED',
                'ACTOR.BUILD.SUCCEEDED',
                'ACTOR.BUILD.TIMED_OUT',
                'ACTOR.RUN.ABORTED',
                'ACTOR.RUN.CREATED',
                'ACTOR.RUN.FAILED',
                'ACTOR.RUN.RESURRECTED',
                'ACTOR.RUN.SUCCEEDED',
                'ACTOR.RUN.TIMED_OUT',
                'TEST',
              ])
              .meta({ description: 'Type of event that triggers the webhook.' }),
          )
          .meta({ examples: [['ACTOR.RUN.SUCCEEDED']] }),
        condition: z.object({
          actorId: z
            .string()
            .nullable()
            .meta({ examples: ['hksJZtadYvn4mBuin'] })
            .exactOptional(),
          actorTaskId: z
            .string()
            .nullable()
            .meta({ examples: ['asdLZtadYvn4mBZmm'] })
            .exactOptional(),
          actorRunId: z
            .string()
            .nullable()
            .meta({ examples: ['hgdKZtadYvn4mBpoi'] })
            .exactOptional(),
        }),
        idempotencyKey: z
          .string()
          .nullable()
          .meta({ examples: ['fdSJmdP3nfs7sfk3y'] })
          .exactOptional(),
        ignoreSslErrors: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
        doNotRetry: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
        requestUrl: z.string().meta({ examples: ['http://example.com/'] }),
        payloadTemplate: z
          .string()
          .nullable()
          .meta({ examples: ['{\\n "userId": {{userId}}...'] })
          .exactOptional(),
        headersTemplate: z
          .string()
          .nullable()
          .meta({ examples: ['{\\n "Authorization": "Bearer ..."}'] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['this is webhook description'] })
          .exactOptional(),
        shouldInterpolateStrings: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    sValidator(
      'param',
      z.object({ webhookId: z.string().meta({ examples: ['pVJtoTelgYUq4qJOt'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/webhooks/:webhookId',
    sValidator(
      'json',
      z.object({
        isAdHoc: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
        eventTypes: z
          .array(
            z.lazy(
              () =>
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
            ),
          )
          .nullable()
          .meta({ description: '', examples: [['ACTOR.RUN.SUCCEEDED']] })
          .exactOptional(),
        condition: z
          .union([
            z.lazy(
              () =>
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
            ),
            z.null(),
          ])
          .exactOptional(),
        ignoreSslErrors: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
        doNotRetry: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
        requestUrl: z
          .url()
          .nullable()
          .meta({ examples: ['http://example.com/'] })
          .exactOptional(),
        payloadTemplate: z
          .string()
          .nullable()
          .meta({ examples: ['{\\n "userId": {{userId}}...'] })
          .exactOptional(),
        headersTemplate: z
          .string()
          .nullable()
          .meta({ examples: ['{\\n "Authorization": "Bearer ..."}'] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['this is webhook description'] })
          .exactOptional(),
        shouldInterpolateStrings: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/webhooks/:webhookId', (c) => { throw new Error('Not implemented') })
  .post('/v2/webhooks/:webhookId/test', (c) => { throw new Error('Not implemented') })
  .get('/v2/webhooks/:webhookId/dispatches', (c) => { throw new Error('Not implemented') })
  .get('/v2/webhook-dispatches', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/webhook-dispatches/:dispatchId',
    sValidator(
      'param',
      z.object({ dispatchId: z.string().meta({ examples: ['Zib4xbZsmvZeK55ua'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/schedules', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/schedules',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ examples: ['my-schedule'] })
          .exactOptional(),
        isEnabled: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        isExclusive: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        cronExpression: z
          .string()
          .nullable()
          .meta({ examples: ['* * * * *'] })
          .exactOptional(),
        timezone: z
          .string()
          .nullable()
          .meta({ examples: ['UTC'] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['Schedule of actor ...'] })
          .exactOptional(),
        title: z.string().nullable().exactOptional(),
        notifications: z
          .object({
            email: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          })
          .meta({ description: 'Notification settings for this schedule.' })
          .exactOptional(),
        actions: z
          .array(
            z.discriminatedUnion('type', [
              z.object({
                type: z.literal('RUN_ACTOR'),
                actorId: z.string().meta({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                runInput: z
                  .union([
                    z.object({
                      body: z
                        .string()
                        .nullable()
                        .meta({ examples: ['{\\n   "foo": "actor"\\n}'] })
                        .exactOptional(),
                      contentType: z
                        .string()
                        .nullable()
                        .meta({ examples: ['application/json; charset=utf-8'] })
                        .exactOptional(),
                    }),
                    z.null(),
                  ])
                  .exactOptional(),
                runOptions: z
                  .union([
                    z.lazy(
                      () =>
                        Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
                    ),
                    z.null(),
                  ])
                  .exactOptional(),
              }),
              z.object({
                type: z.literal('RUN_ACTOR_TASK'),
                actorTaskId: z.string().meta({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                input: z.union([z.object({}), z.null()]).exactOptional(),
              }),
            ]),
          )
          .nullable()
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/:scheduleId',
    sValidator(
      'param',
      z.object({ scheduleId: z.string().meta({ examples: ['asdLZtadYvn4mBZmm'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/schedules/:scheduleId',
    sValidator('json', Paths1v21schedulesPostRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/schedules/:scheduleId', (c) => { throw new Error('Not implemented') })
  .post('/v2/schedules/:scheduleId/invoke', (c) => { throw new Error('Not implemented') })
  .get('/v2/schedules/:scheduleId/log', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/store',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] })
          .exactOptional(),
        search: z
          .string()
          .meta({ examples: ['web scraper'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['popularity'] })
          .exactOptional(),
        category: z
          .string()
          .meta({ examples: ['AI_AND_ML'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['apify'] })
          .exactOptional(),
        pricingModel: z
          .enum(['FREE', 'PRICE_PER_DATASET_ITEM', 'PAY_PER_EVENT'])
          .meta({ examples: ['FREE'] })
          .exactOptional(),
        responseFormat: z
          .enum(['full', 'agent'])
          .default('full')
          .meta({ examples: ['agent'] })
          .exactOptional(),
        includeUnrunnableActors: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
        includeInputSchema: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/logs/:buildOrRunId',
    sValidator(
      'param',
      z.object({ buildOrRunId: z.string().meta({ examples: ['HG7ML7M8z78YcAPE'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        stream: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        download: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        raw: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId',
    sValidator('param', z.object({ userId: z.string().meta({ examples: ['HGzIk8z78YcAPEB'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/users/me/usage/monthly',
    sValidator(
      'query',
      z.object({
        date: z
          .string()
          .meta({ examples: ['2020-06-14'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/me/limits', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/users/me/limits',
    sValidator(
      'json',
      z.object({
        maxMonthlyUsageUsd: z
          .number()
          .meta({
            description:
              'If your platform usage in the billing period exceeds the prepaid usage, you will be charged extra. Setting this property you can update your hard limit on monthly platform usage to prevent accidental overage or to limit the extra charges.\n',
            examples: [300],
          })
          .exactOptional(),
        dataRetentionDays: z
          .int()
          .meta({
            description:
              "Apify securely stores your ten most recent Actor runs indefinitely, ensuring they are always accessible. Unnamed storages and other Actor runs are automatically deleted after the retention period. If you're subscribed, you can change it to keep data for longer or to limit your usage. [Lear more](https://docs.apify.com/storage#data-retention).\n",
            examples: [90],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/usage/monthly',
    sValidator('param', z.object({ userId: z.string().meta({ examples: ['HGzIk8z78YcAPEB'] }) })),
    sValidator(
      'query',
      z.object({
        date: z
          .string()
          .meta({ examples: ['2020-06-14'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/limits',
    sValidator('param', z.object({ userId: z.string().meta({ examples: ['HGzIk8z78YcAPEB'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/users/:userId/limits',
    sValidator('param', z.object({ userId: z.string().meta({ examples: ['HGzIk8z78YcAPEB'] }) })),
    sValidator('json', Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/integrations/git', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/integrations/git/:providerId/create-repo',
    sValidator('param', z.object({ providerId: z.string().meta({ examples: ['github-app'] }) })),
    sValidator(
      'json',
      z.object({
        workspace: z
          .string()
          .meta({
            description:
              "Where to create the repository, as the `id` of one of the provider's workspaces. On GitLab, this is the\nnumeric namespace ID.\n",
            examples: ['janedoe'],
          }),
        repoName: z.string().meta({ examples: ['my-actor'] }),
        isPrivate: z.boolean().meta({ examples: [true] }),
        files: z
          .array(
            z
              .object({
                path: z.string().meta({ examples: ['src/main.js'] }),
                content: z.string().meta({ examples: ["console.log('Hello');"] }),
                encoding: z.enum(['utf-8', 'base64']).meta({ examples: ['utf-8'] }),
              })
              .meta({ description: 'A file to commit into the new repository.' }),
          )
          .meta({
            description:
              "Files to commit as the initial commit. Can't be combined with `templateArchiveUrl`.",
          })
          .exactOptional(),
        templateArchiveUrl: z
          .string()
          .meta({
            description:
              "URL of an Actor template archive whose files are committed as the initial commit. Can't be combined with\n`files`.\n",
            examples: [
              'https://github.com/apify/actor-templates/blob/master/dist/templates/js-start.zip?raw=true',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/git/:providerId/register-deployment-key',
    sValidator('param', z.object({ providerId: z.string().meta({ examples: ['github-app'] }) })),
    sValidator(
      'json',
      z.object({
        actorId: z
          .string()
          .meta({
            description: 'ID or `username~name` of the Actor whose deployment key to register.',
            examples: ['janedoe~my-actor'],
          }),
        repoName: z
          .string()
          .meta({
            description:
              'URL of the repository to register the key on. Its host must match the provider.',
            examples: ['https://github.com/janedoe/my-actor'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .put('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .post('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .delete('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .post('/v2/tools/encode-and-sign', sValidator('json', z.object({})), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/tools/decode-and-verify',
    sValidator(
      'json',
      z.object({
        encoded: z
          .string()
          .meta({ examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
