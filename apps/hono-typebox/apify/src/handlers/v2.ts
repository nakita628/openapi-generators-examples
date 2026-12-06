import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v2Handler = new Hono()
  .get(
    '/v2/actors',
    tbValidator(
      'query',
      Type.Object({
        my: Type.Optional(
          Codec(
            Type.String({
              examples: ['true'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['0'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['1000'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortBy: Type.Optional(
          Type.Union([Type.Literal('createdAt'), Type.Literal('stats.lastRunStartedAt')], {
            examples: ['createdAt'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
              examples: ['instagram-scraper'],
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Short description of the Actor, displayed in Apify Store and Console.',
              examples: ['This scraper extracts posts and comments from Instagram.'],
            }),
            Type.Null(),
          ]),
        ),
        title: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
              examples: ['Instagram scraper'],
            }),
            Type.Null(),
          ]),
        ),
        isPublic: Type.Optional(
          Type.Boolean({
            description:
              'Whether the Actor is available to users in Apify Store. A new Actor is always private. To publish it, build it first, then update it with `isPublic` set to `true`.',
            examples: [false],
          }),
        ),
        actorPermissionLevel: Type.Optional(
          Type.Union([Type.Literal('LIMITED_PERMISSIONS'), Type.Literal('FULL_PERMISSIONS')], {
            description:
              'Determines the permission level that the Actor requires to run. For details, see [Actor permissions](https://docs.apify.com/platform/actors/development/permissions).\n',
            examples: ['LIMITED_PERMISSIONS'],
          }),
        ),
        seoTitle: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
              examples: ['Free Instagram scraper'],
            }),
            Type.Null(),
          ]),
        ),
        seoDescription: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
              examples: ['The best scraper for Instagram'],
            }),
            Type.Null(),
          ]),
        ),
        restartOnError: Type.Optional(Type.Boolean({ examples: [false], deprecated: true })),
        versions: Type.Optional(
          Type.Array(Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema, {
            minItems: 1,
            description:
              "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
          }),
        ),
        categories: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
              examples: [['SOCIAL_MEDIA']],
            }),
            Type.Null(),
          ]),
        ),
        defaultRunOptions: Type.Optional(
          Type.Object(
            {
              build: Type.Optional(
                Type.String({
                  description: 'Which build to run. Either a build tag or a version number.',
                  examples: ['latest'],
                }),
              ),
              timeoutSecs: Type.Optional(
                Type.Integer({
                  description: 'Timeout in seconds. 0 if no timeout.',
                  examples: [3600],
                }),
              ),
              memoryMbytes: Type.Optional(
                Type.Integer({
                  description: 'In MB, the amount of memory allocated to the run.',
                  examples: [2048],
                }),
              ),
              restartOnError: Type.Optional(
                Type.Union([
                  Type.Boolean({
                    description: 'Whether to automatically restart the run if it fails.',
                    examples: [false],
                  }),
                  Type.Null(),
                ]),
              ),
              maxItems: Type.Optional(
                Type.Union([
                  Type.Integer({ description: 'Maximum number of items the run might produce.' }),
                  Type.Null(),
                ]),
              ),
              maxTotalChargeUsd: Type.Optional(
                Type.Union([
                  Type.Number({
                    description:
                      'Maximum cost in USD that a pay-per-event run can charge to the user.',
                    examples: [5],
                  }),
                  Type.Null(),
                ]),
              ),
              isMaxTotalChargeUsdSetByUser: Type.Optional(
                Type.Union([
                  Type.Boolean({
                    description: 'Whether `maxTotalChargeUsd` was set explicitly by the user.',
                  }),
                  Type.Null(),
                ]),
              ),
              forcePermissionLevel: Type.Optional(
                Type.Union([
                  Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                'The default settings applied to an Actor run. Can be overridden elsewhere.',
            },
          ),
        ),
        actorStandby: Type.Optional(
          Type.Union(
            [
              Type.Object({
                isEnabled: Type.Optional(
                  Type.Union([
                    Type.Boolean({ description: 'Whether standby mode is enabled for the Actor.' }),
                    Type.Null(),
                  ]),
                ),
                desiredRequestsPerActorRun: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        'Target number of concurrent HTTP requests a single run is configured to handle.',
                    }),
                    Type.Null(),
                  ]),
                ),
                maxRequestsPerActorRun: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        'Maximum number of concurrent HTTP requests that can be routed to a single run.',
                    }),
                    Type.Null(),
                  ]),
                ),
                idleTimeoutSecs: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description:
                        "In seconds, how long a run can stay idle without incoming requests before it's terminated.",
                    }),
                    Type.Null(),
                  ]),
                ),
                build: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Which build to run in standby mode. Either a build tag or a version number.',
                    }),
                    Type.Null(),
                  ]),
                ),
                memoryMbytes: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description: 'In MB, the amount of memory allocated to the run.',
                    }),
                    Type.Null(),
                  ]),
                ),
                disableStandbyFieldsOverride: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description:
                        'If `true`, prevents the standby mode configuration from being overridden elsewhere.',
                    }),
                    Type.Null(),
                  ]),
                ),
                shouldPassActorInput: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description:
                        "Whether to pass the Actor's input to the standby run. If `false`, the standby runs start with no input.",
                    }),
                    Type.Null(),
                  ]),
                ),
                tenancy: Type.Optional(
                  Type.Union([
                    Type.Union([Type.Literal('SINGLE_TENANT'), Type.Literal('MULTI_TENANT')], {
                      description:
                        'Whether each user gets their own standby runs (`SINGLE_TENANT`) or runs are shared across users (`MULTI_TENANT`).',
                      examples: ['SINGLE_TENANT'],
                    }),
                    Type.Null(),
                  ]),
                ),
                isConsoleAuthEnabled: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description:
                        "Whether standby requests can be authenticated with an Apify Console session.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                    }),
                    Type.Null(),
                  ]),
                ),
                isTokenlessEnabled: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description:
                        "Whether standby requests can be made without an API token.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                    }),
                    Type.Null(),
                  ]),
                ),
              }),
              Type.Null(),
            ],
            {
              description:
                "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
            },
          ),
        ),
        exampleRunInput: Type.Optional(
          Type.Union(
            [
              Type.Object({
                body: Type.Optional(
                  Type.String({
                    description: 'Sample input, serialized as a string.',
                    examples: ['{ "helloWorld": 123 }'],
                  }),
                ),
                contentType: Type.Optional(
                  Type.String({
                    description: 'MIME type of `body`.',
                    examples: ['application/json; charset=utf-8'],
                  }),
                ),
              }),
              Type.Null(),
            ],
            {
              description:
                'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
            },
          ),
        ),
        isDeprecated: Type.Optional(
          Type.Union([
            Type.Boolean({ description: 'Whether the Actor is deprecated.' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId',
    tbValidator(
      'param',
      Type.Object({ actorId: Type.String({ examples: ['compass~google-maps-extractor'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
            examples: ['instagram-scraper'],
          }),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Short description of the Actor, displayed in Apify Store and Console.',
              examples: ['This scraper extracts posts and comments from Instagram.'],
            }),
            Type.Null(),
          ]),
        ),
        isPublic: Type.Optional(
          Type.Boolean({
            description:
              'Whether the Actor is available to users in Apify Store. If `false`, the Actor is private and only visible to you.',
            examples: [false],
          }),
        ),
        actorPermissionLevel: Type.Optional(
          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
        ),
        seoTitle: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
              examples: ['Free Instagram scraper'],
            }),
            Type.Null(),
          ]),
        ),
        seoDescription: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
              examples: ['The best scraper for Instagram'],
            }),
            Type.Null(),
          ]),
        ),
        title: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
              examples: ['Instagram scraper'],
            }),
            Type.Null(),
          ]),
        ),
        restartOnError: Type.Optional(Type.Boolean({ examples: [false], deprecated: true })),
        versions: Type.Optional(
          Type.Array(Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema, {
            minItems: 1,
            description:
              "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
          }),
        ),
        pricingInfos: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Intersect([
                Type.Object({
                  apifyMarginPercentage: Type.Number({
                    description:
                      "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                    examples: [0.2],
                  }),
                  createdAt: Type.String({
                    format: 'date-time',
                    description: 'When this pricing info record has been created',
                  }),
                  startedAt: Type.String({
                    format: 'date-time',
                    description:
                      'Since when is this pricing info record effective for a given Actor',
                  }),
                  notifiedAboutFutureChangeAt: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  notifiedAboutChangeAt: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  notifiedAboutRentalToPpePriceChangeAt: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  reasonForChange: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  isPriceChangeNotificationSuppressed: Type.Optional(Type.Boolean()),
                  forceContainsSignificantPriceChange: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  pricingModel: Type.Literal('PAY_PER_EVENT'),
                  pricingPerEvent: Type.Object({
                    actorChargeEvents: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Object(
                          {
                            eventTitle: Type.String({
                              description: 'Human-readable title shown to users in the billing UI.',
                            }),
                            eventDescription: Type.String({
                              description:
                                'Human-readable description of what triggers this event.',
                            }),
                            eventPriceUsd: Type.Optional(
                              Type.Number({
                                description:
                                  'Flat price per event in USD. Present only for non-tiered events. Mutually exclusive with `eventTieredPricingUsd`.\n',
                              }),
                            ),
                            eventTieredPricingUsd: Type.Optional(
                              Type.Record(
                                Type.String(),
                                Type.Object(
                                  {
                                    tieredEventPriceUsd: Type.Number({
                                      description: 'Price per event in USD for this tier.',
                                    }),
                                  },
                                  { description: "A single tier's price-per-event entry." },
                                ),
                                {
                                  description:
                                    "Tiered price-per-event pricing for a single charge event, keyed by subscription tier (e.g. `FREE`, `BRONZE`,\n`SILVER`, `GOLD`, `PLATINUM`, `DIAMOND`). The actual price applied is resolved from the user's tier.\n",
                                },
                              ),
                            ),
                            isPrimaryEvent: Type.Optional(
                              Type.Union([
                                Type.Boolean({
                                  description:
                                    "Whether this event is the Actor's primary chargeable event.",
                                }),
                                Type.Null(),
                              ]),
                            ),
                            isOneTimeEvent: Type.Optional(
                              Type.Union([
                                Type.Boolean({
                                  description:
                                    'Whether this event can only be charged once per Actor run.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Definition of a single chargeable event for a pay-per-event Actor. Each event is either flat-priced\n(`eventPriceUsd` is set) or tier-priced (`eventTieredPricingUsd` is set); the two are mutually exclusive.\n',
                          },
                        ),
                      ),
                    ),
                  }),
                  minimalMaxTotalChargeUsd: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                  isPPEPlatformUsagePaidByUser: Type.Optional(
                    Type.Union([
                      Type.Boolean({
                        description:
                          'If `true`, the platform usage of the run is charged to the user running the Actor, in addition to the event prices.',
                        examples: [false],
                      }),
                      Type.Null(),
                    ]),
                  ),
                }),
              ]),
              Type.Intersect([
                Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                Type.Object({
                  pricingModel: Type.Literal('PRICE_PER_DATASET_ITEM'),
                  unitName: Type.String({ description: 'Name of the unit that is being charged' }),
                  pricePerUnitUsd: Type.Optional(
                    Type.Number({
                      description:
                        'Price per unit in USD. Mutually exclusive with `tieredPricing` - exactly one of the two is present\non a pricing record.\n',
                    }),
                  ),
                  tieredPricing: Type.Optional(
                    Type.Record(
                      Type.String(),
                      Type.Object(
                        {
                          tieredPricePerUnitUsd: Type.Number({
                            description: 'Price per unit in USD for this tier.',
                          }),
                        },
                        { description: "A single tier's price-per-dataset-item entry." },
                      ),
                      {
                        description:
                          "Tiered price-per-dataset-item pricing, keyed by subscription tier (e.g. `FREE`, `BRONZE`, `SILVER`, `GOLD`,\n`PLATINUM`, `DIAMOND`). The actual price applied to a run is resolved from the user's tier.\n",
                      },
                    ),
                  ),
                }),
              ]),
              Type.Intersect(
                [
                  Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                  Type.Object({
                    pricingModel: Type.Literal('FLAT_PRICE_PER_MONTH'),
                    trialMinutes: Type.Integer({
                      description:
                        'Number of minutes a user could run the Actor for free before having to rent it. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                    }),
                    pricePerUnitUsd: Type.Number({
                      description:
                        'Monthly flat price in USD. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                    }),
                  }),
                ],
                {
                  description: 'Rental pricing model, which is no longer supported.',
                  deprecated: true,
                },
              ),
              Type.Intersect([
                Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                Type.Object({ pricingModel: Type.Literal('FREE') }),
              ]),
            ]),
            {
              description:
                "The Actor's pricing records. You can't add the `FLAT_PRICE_PER_MONTH` or `PRICE_PER_DATASET_ITEM` records, because these pricing models are no longer supported.",
            },
          ),
        ),
        categories: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
              examples: [['SOCIAL_MEDIA']],
            }),
            Type.Null(),
          ]),
        ),
        defaultRunOptions: Type.Optional(
          Type.Union(
            [
              Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesDefaultRunOptions,
              Type.Null(),
            ],
            {
              description:
                'The default settings applied to an Actor run. Can be overridden by the user.',
            },
          ),
        ),
        taggedBuilds: Type.Optional(
          Type.Union([
            Type.Record(
              Type.String(),
              Type.Union([
                Type.Object(
                  {
                    buildId: Type.String({
                      description: 'The ID of the build to assign to the tag.',
                    }),
                  },
                  { description: 'The name of the build tag.' },
                ),
                Type.Null(),
              ]),
              {
                description:
                  'A dictionary that maps tag names to specific builds. For details, see [Update build tags](#update-build-tags).',
                examples: [{ latest: { buildId: 'z2EryhbfhgSyqj6Hn' }, beta: null }],
              },
            ),
            Type.Null(),
          ]),
        ),
        actorStandby: Type.Optional(
          Type.Union(
            [
              Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
              Type.Null(),
            ],
            {
              description:
                "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
            },
          ),
        ),
        exampleRunInput: Type.Optional(
          Type.Union(
            [
              Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesExampleRunInputAnyOf0,
              Type.Null(),
            ],
            {
              description:
                'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
            },
          ),
        ),
        isDeprecated: Type.Optional(
          Type.Union([
            Type.Boolean({ description: 'Whether the Actor is deprecated.' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actors/:actorId', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/versions', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/versions',
    tbValidator(
      'json',
      Type.Object({
        versionNumber: Type.String({
          pattern: '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])$',
          description:
            'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
          examples: ['1.6'],
        }),
        sourceType:
          Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceType,
        envVars: Type.Optional(
          Type.Array(
            Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostRequestBodyContentApplication1jsonSchema,
            { description: 'Environment variables for the version.' },
          ),
        ),
        applyEnvVarsToBuild: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Whether to inject the environment variables at build time.',
              examples: [false],
            }),
            Type.Null(),
          ]),
        ),
        buildTag: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The tag name to apply to a successful build of this version. Can be `null` when the version has no build tag.',
              examples: ['latest'],
            }),
            Type.Null(),
          ]),
        ),
        sourceFiles: Type.Optional(
          Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceFiles,
        ),
        gitRepoUrl: Type.Optional(
          Type.String({
            description:
              'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
          }),
        ),
        tarballUrl: Type.Optional(
          Type.String({
            description:
              'URL of the zip archive to download the source code from. Applies when the `sourceType` is `TARBALL`.',
          }),
        ),
        gitHubGistUrl: Type.Optional(
          Type.String({
            description:
              'URL of the GitHub Gist to clone the source code from. Applies when the `sourceType` is `GITHUB_GIST`.',
          }),
        ),
        actorPath: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 1,
              maxLength: 255,
              description:
                "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. The API rejects a path when the `sourceType` is `GIT_REPO` or `GITHUB_GIST`. When omitted or `null`, the upload root is the Actor's directory. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
              examples: ['actors/typescript-actor'],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber',
    tbValidator('param', Type.Object({ versionNumber: Type.String({ examples: ['0.1'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/actors/:actorId/versions/:versionNumber/build-on-push',
    tbValidator(
      'json',
      Type.Object({
        providerId: Type.String({
          description:
            'The connected git account to register the push webhook through: `github-app` for the GitHub App, or the ID\nof a connected GitLab or Bitbucket integration, as returned by the [Get git provider integrations](/api/v2/integrations-git-get) endpoint.\n',
          examples: ['github-app'],
        }),
        enabled: Type.Boolean({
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
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: "The name of the environment variable. Can't contain `=`.",
          examples: ['MY_ENV_VAR'],
        }),
        value: Type.String({
          description: 'The value of the environment variable.',
          examples: ['my-value'],
        }),
        isSecret: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
              examples: [false],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    tbValidator('param', Type.Object({ envVarName: Type.String({ examples: ['MY_ENV_VAR'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    tbValidator('param', Type.Object({ envVarName: Type.String({ examples: ['MY_ENV_VAR'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actors/:actorId/webhooks', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/oauth-connections', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/builds', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/builds',
    tbValidator(
      'query',
      Type.Object({
        version: Type.String({ examples: ['0.0'] }),
        useCache: Type.Optional(
          Codec(
            Type.String({
              examples: ['false'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        betaPackages: Type.Optional(
          Codec(
            Type.String({
              examples: ['true'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tag: Type.Optional(Type.String({ examples: ['latest'] })),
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
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['60'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        memory: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['256'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxItems: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['1000'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxTotalChargeUsd: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['5'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        restartOnError: Type.Optional(
          Codec(
            Type.String({
              examples: ['false'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        build: Type.Optional(Type.String({ examples: ['0.1.234'] })),
        webhooks: Type.Optional(Type.String({ examples: ['dGhpcyBpcyBqdXN0IGV4YW1wbGUK...'] })),
        forcePermissionLevel: Type.Optional(
          Type.Union([Type.Literal('LIMITED_PERMISSIONS'), Type.Literal('FULL_PERMISSIONS')], {
            examples: ['LIMITED_PERMISSIONS'],
          }),
        ),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/run-sync',
    tbValidator(
      'query',
      Type.Object({ outputRecordKey: Type.Optional(Type.String({ examples: ['OUTPUT'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/run-sync', tbValidator('json', Type.Object({})), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.String({ examples: ['json'] })),
        clean: Type.Optional(
          Codec(
            Type.String({
              examples: ['false'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fields: Type.Optional(Type.String({ examples: ['myValue,myOtherValue'] })),
        outputFields: Type.Optional(Type.String({ examples: ['title,link'] })),
        omit: Type.Optional(Type.String({ examples: ['myValue,myOtherValue'] })),
        unwind: Type.Optional(Type.String({ examples: ['myValue,myOtherValue'] })),
        flatten: Type.Optional(Type.String({ examples: ['myValue'] })),
        desc: Type.Optional(
          Codec(
            Type.String({
              examples: ['true'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        attachment: Type.Optional(
          Codec(
            Type.String({
              examples: ['true'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        delimiter: Type.Optional(Type.String({ examples: [';'] })),
        bom: Type.Optional(
          Codec(
            Type.String({
              examples: ['false'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        xmlRoot: Type.Optional(Type.String({ examples: ['items'] })),
        xmlRow: Type.Optional(Type.String({ examples: ['item'] })),
        skipHeaderRow: Type.Optional(
          Codec(
            Type.String({
              examples: ['true'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        skipHidden: Type.Optional(
          Codec(
            Type.String({
              examples: ['false'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        skipEmpty: Type.Optional(
          Codec(
            Type.String({
              examples: ['false'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        simplified: Type.Optional(
          Codec(
            Type.String({
              examples: ['false'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        view: Type.Optional(Type.String({ examples: ['overview'] })),
        skipFailedPages: Type.Optional(
          Codec(
            Type.String({
              examples: ['false'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feedTitle: Type.Optional(Type.String({ examples: ['Latest posts from r/pasta'] })),
        feedDescription: Type.Optional(Type.String({ examples: ['Scraped forum posts'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/validate-input',
    tbValidator(
      'query',
      Type.Object({ build: Type.Optional(Type.String({ examples: ['0.1.234'] })) }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/runs/:runId/resurrect', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/actors/:actorId/runs/last',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String({ examples: ['SUCCEEDED'] })),
        origin: Type.Optional(
          Type.Union([
            Type.Literal('DEVELOPMENT'),
            Type.Literal('WEB'),
            Type.Literal('API'),
            Type.Literal('SCHEDULER'),
            Type.Literal('TEST'),
            Type.Literal('WEBHOOK'),
            Type.Literal('ACTOR'),
            Type.Literal('CLI'),
            Type.Literal('CI'),
            Type.Literal('STANDBY'),
            Type.Literal('MCP'),
            Type.Literal('APIFY_AI'),
          ]),
        ),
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
    tbValidator(
      'query',
      Type.Object({ build: Type.Optional(Type.String({ examples: ['beta'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/runs/last/reboot', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/:runId', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/runs/:runId/abort', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/runs/:runId/metamorph',
    tbValidator(
      'query',
      Type.Object({ build: Type.Optional(Type.String({ examples: ['beta'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks',
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          actId: Type.String({ examples: ['asADASadYvn4mBZmm'] }),
          name: Type.Optional(Type.String({ examples: ['my-task'] })),
          options: Type.Optional(
            Type.Union([
              Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
              Type.Null(),
            ]),
          ),
          input: Type.Optional(
            Type.Union([
              Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
              Type.Array(
                Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
              ),
              Type.Null(),
            ]),
          ),
          title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          actorStandby: Type.Optional(
            Type.Union([
              Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
              Type.Null(),
            ]),
          ),
          publicConfig: Type.Optional(
            Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0,
          ),
        }),
        Type.Any({
          examples: [
            {
              actId: 'asADASadYvn4mBZmm',
              name: 'my-task',
              options: { build: 'latest', timeoutSecs: 300, memoryMbytes: 128 },
              input: { hello: 'world' },
            },
          ],
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId',
    tbValidator(
      'param',
      Type.Object({ actorTaskId: Type.String({ examples: ['janedoe~my-task'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ examples: ['my-task'] })),
        options: Type.Optional(
          Type.Union([
            Type.Object({
              build: Type.Optional(
                Type.Union([Type.String({ examples: ['latest'] }), Type.Null()]),
              ),
              timeoutSecs: Type.Optional(
                Type.Union([Type.Integer({ examples: [300] }), Type.Null()]),
              ),
              memoryMbytes: Type.Optional(
                Type.Union([Type.Integer({ examples: [1024] }), Type.Null()]),
              ),
              maxItems: Type.Optional(
                Type.Union([Type.Integer({ examples: [1000] }), Type.Null()]),
              ),
              maxTotalChargeUsd: Type.Optional(
                Type.Union([Type.Number({ examples: [5] }), Type.Null()]),
              ),
              restartOnError: Type.Optional(
                Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
              ),
              isMaxTotalChargeUsdSetByUser: Type.Optional(
                Type.Union([
                  Type.Boolean({
                    description:
                      'Whether the user explicitly set `maxTotalChargeUsd`. Returned only in schedule action `runOptions`, and only if it was provided.',
                    examples: [true],
                  }),
                  Type.Null(),
                ]),
              ),
              forcePermissionLevel: Type.Optional(
                Type.Union(
                  [
                    Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
                    Type.Null(),
                  ],
                  {
                    description:
                      "Permission level to run the Actor with, overriding the Actor's own setting. Returned only in schedule action `runOptions`, and only if it was provided.",
                  },
                ),
              ),
            }),
            Type.Null(),
          ]),
        ),
        input: Type.Optional(
          Type.Union([
            Type.Any({
              description:
                'The input configuration for the Actor task. This is a user-defined JSON object\nthat will be passed to the Actor when the task is run.\n',
              examples: [{ startUrls: [{ url: 'https://example.com' }], maxRequestsPerCrawl: 100 }],
            }),
            Type.Array(
              Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
            ),
            Type.Null(),
          ]),
        ),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        actorStandby: Type.Optional(
          Type.Union([
            Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
            Type.Null(),
          ]),
        ),
        publicConfig: Type.Optional(
          Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0,
        ),
        isPublic: Type.Optional(
          Type.Boolean({
            description:
              'Set to `true` to publish the task on its public landing page, or `false` to unpublish it.\nSending the value the task already has does nothing.\n',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actor-tasks/:actorTaskId', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/input', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-tasks/:actorTaskId/input', tbValidator('json', Type.Object({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/webhooks', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs', tbValidator('json', Type.Object({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/run-sync', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/run-sync', tbValidator('json', Type.Object({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items',
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks/:actorTaskId/runs/last', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/log', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/abort', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/metamorph',
    tbValidator(
      'query',
      Type.Object({ build: Type.Optional(Type.String({ examples: ['beta'] })) }),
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
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.Array(Type.String(), { examples: [['SUCCEEDED']] })),
        startedAfter: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-09-01T00:00:00.000Z'] }),
        ),
        startedBefore: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-09-17T23:59:59.000Z'] }),
        ),
        deployment: Type.Optional(Type.Array(Type.String(), { examples: [['SINGLE_TENANT']] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId',
    tbValidator('param', Type.Object({ runId: Type.String({ examples: ['3KH8gEpp4d8uQSe8T'] }) })),
    tbValidator(
      'query',
      Type.Object({
        waitForFinish: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['60'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-runs/:runId',
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          runId: Type.Optional(Type.String({ examples: ['3KH8gEpp4d8uQSe8T'] })),
          statusMessage: Type.Optional(Type.String({ examples: ['Actor has finished'] })),
          isStatusMessageTerminal: Type.Optional(Type.Boolean({ examples: [true] })),
          generalAccess: Type.Optional(
            Type.Union(
              [
                Type.Literal('ANYONE_WITH_ID_CAN_READ'),
                Type.Literal('ANYONE_WITH_NAME_CAN_READ'),
                Type.Literal('FOLLOW_USER_SETTING'),
                Type.Literal('RESTRICTED'),
              ],
              {
                description: 'Defines the general access level for the resource.',
                examples: ['RESTRICTED'],
              },
            ),
          ),
        }),
        Type.Any({
          examples: [
            {
              runId: '3KH8gEpp4d8uQSe8T',
              statusMessage: 'Actor has finished',
              isStatusMessageTerminal: true,
            },
          ],
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actor-runs/:runId', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-runs/:runId/abort',
    tbValidator(
      'query',
      Type.Object({
        gracefully: Type.Optional(
          Codec(
            Type.String({
              examples: ['true'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/metamorph',
    tbValidator(
      'query',
      Type.Object({
        targetActorId: Type.String({ examples: ['HDSasDasz78YcAPEB'] }),
        build: Type.Optional(Type.String({ examples: ['beta'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actor-runs/:runId/reboot', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-runs/:runId/resurrect', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-runs/:runId/charge',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        eventName: Type.String({ examples: ['ANALYZE_PAGE'] }),
        count: Type.Integer({ examples: [1] }),
        requestId: Type.Optional(
          Type.String({
            description:
              'ID of the Server Actor request being charged, from the `X-Actor-Request-ID` header of the incoming request. Required for multi-tenant Server Actor runs, where it identifies the request the charge belongs to. Runs of single-tenant Server Actors ignore it.',
            examples: ['7Hs2kQw9LxP4mN1vB'],
          }),
        ),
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
    tbValidator(
      'param',
      Type.Object({ buildId: Type.String({ examples: ['soSkq9ekdmfOslopH'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        waitForFinish: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['60'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
    tbValidator(
      'param',
      Type.Object({ connectionId: Type.String({ examples: ['kD9fm2Xp4cJq7Lw8N'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-oauth-accounts/:accountId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String({ examples: ['Rk3mP8xQ2vN5tY7wZ'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores',
    tbValidator(
      'query',
      Type.Object({ ownership: Type.Optional(Paths1v21datasetsGetParameters4Schema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/key-value-stores',
    tbValidator(
      'query',
      Type.Object({ name: Type.Optional(Type.String({ examples: ['eshop-values'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/key-value-stores/:storeId', (c) => { throw new Error('Not implemented') })
  .put('/v2/key-value-stores/:storeId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/key-value-stores/:storeId', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/key-value-stores/:storeId/keys',
    tbValidator(
      'param',
      Type.Object({ storeId: Type.String({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        exclusiveStartKey: Type.Optional(Type.String({ examples: ['Ihnsp8YrvJ8102Kj'] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    examples: ['100'],
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '1000',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        collection: Type.Optional(Type.String({ examples: ['postImages'] })),
        prefix: Type.Optional(Type.String({ examples: ['post-images-'] })),
        signature: Type.Optional(Type.String({ examples: ['2wTI46Bg8qWQrV7tavlPI'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId/records',
    tbValidator(
      'query',
      Type.Object({
        collection: Type.Optional(Type.String({ examples: ['my-collection'] })),
        prefix: Type.Optional(Type.String({ examples: ['my-prefix/'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    tbValidator('param', Type.Object({ recordKey: Type.String({ examples: ['someKey'] }) })),
    tbValidator(
      'query',
      Type.Object({
        attachment: Type.Optional(
          Codec(
            Type.String({
              examples: ['true'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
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
    tbValidator(
      'query',
      Type.Object({
        unnamed: Type.Optional(
          Codec(
            Type.String({
              examples: ['true'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ownership: Type.Optional(
          Type.Union([Type.Literal('ownedByMe'), Type.Literal('sharedWithMe')], {
            examples: ['ownedByMe'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/datasets',
    tbValidator(
      'query',
      Type.Object({ name: Type.Optional(Type.String({ examples: ['eshop-items'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/datasets/:datasetId', (c) => { throw new Error('Not implemented') })
  .put('/v2/datasets/:datasetId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/datasets/:datasetId', (c) => { throw new Error('Not implemented') })
  .get('/v2/datasets/:datasetId/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/datasets/:datasetId/items',
    tbValidator(
      'param',
      Type.Object({ datasetId: Type.String({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-encoding': Type.Optional(
          Type.Union([
            Type.Literal('br'),
            Type.Literal('gzip'),
            Type.Literal('zstd'),
            Type.Literal('deflate'),
            Type.Literal('identity'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on('HEAD', '/v2/datasets/:datasetId/items', (c) => { throw new Error('Not implemented') })
  .get('/v2/datasets/:datasetId/statistics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues',
    tbValidator(
      'query',
      Type.Object({ ownership: Type.Optional(Paths1v21datasetsGetParameters4Schema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues',
    tbValidator(
      'query',
      Type.Object({ name: Type.Optional(Type.String({ examples: ['example-com'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .put('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .post('/v2/request-queues/:queueId/requests/batch', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/request-queues/:queueId/requests/batch',
    tbValidator('header', Type.Object({ 'content-type': Type.Literal('application/json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/request-queues/:queueId/requests/unlock', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues/:queueId/requests',
    tbValidator(
      'query',
      Type.Object({
        exclusiveStartId: Type.Optional(Type.String({ examples: ['Ihnsp8YrvJ8102Kj'] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['100'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(
          Type.String({ examples: ['eyJyZXF1ZXN0SWQiOiI2OFRqQ2RaTDNvM2hiUU0ifQ'] }),
        ),
        filter: Type.Optional(
          Type.Array(Type.Union([Type.Literal('locked'), Type.Literal('pending')]), {
            examples: [['locked']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues/:queueId/requests',
    tbValidator(
      'query',
      Type.Object({ forefront: Type.Optional(Type.String({ examples: ['false'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/request-queues/:queueId/requests/:requestId',
    tbValidator(
      'param',
      Type.Object({ requestId: Type.String({ examples: ['xpsmkDlspokDSmklS'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/request-queues/:queueId/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/request-queues/:queueId/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues/:queueId/head',
    tbValidator(
      'param',
      Type.Object({ queueId: Type.String({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['100'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        clientKey: Type.Optional(Type.String({ examples: ['client-abc'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues/:queueId/head/lock',
    tbValidator(
      'query',
      Type.Object({
        lockSecs: Codec(
          Type.Refine(
            Type.String({
              examples: ['60'],
              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  examples: ['25'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    tbValidator(
      'query',
      Type.Object({ forefront: Type.Optional(Type.String({ examples: ['false'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    tbValidator(
      'query',
      Type.Object({ forefront: Type.Optional(Type.String({ examples: ['false'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/webhooks',
    tbValidator(
      'json',
      Type.Object({
        isAdHoc: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
        eventTypes: Type.Array(
          Type.Union(
            [
              Type.Literal('ACTOR.BUILD.ABORTED'),
              Type.Literal('ACTOR.BUILD.CREATED'),
              Type.Literal('ACTOR.BUILD.FAILED'),
              Type.Literal('ACTOR.BUILD.SUCCEEDED'),
              Type.Literal('ACTOR.BUILD.TIMED_OUT'),
              Type.Literal('ACTOR.RUN.ABORTED'),
              Type.Literal('ACTOR.RUN.CREATED'),
              Type.Literal('ACTOR.RUN.FAILED'),
              Type.Literal('ACTOR.RUN.RESURRECTED'),
              Type.Literal('ACTOR.RUN.SUCCEEDED'),
              Type.Literal('ACTOR.RUN.TIMED_OUT'),
              Type.Literal('TEST'),
            ],
            { description: 'Type of event that triggers the webhook.' },
          ),
          { examples: [['ACTOR.RUN.SUCCEEDED']] },
        ),
        condition: Type.Object({
          actorId: Type.Optional(
            Type.Union([Type.String({ examples: ['hksJZtadYvn4mBuin'] }), Type.Null()]),
          ),
          actorTaskId: Type.Optional(
            Type.Union([Type.String({ examples: ['asdLZtadYvn4mBZmm'] }), Type.Null()]),
          ),
          actorRunId: Type.Optional(
            Type.Union([Type.String({ examples: ['hgdKZtadYvn4mBpoi'] }), Type.Null()]),
          ),
        }),
        idempotencyKey: Type.Optional(
          Type.Union([Type.String({ examples: ['fdSJmdP3nfs7sfk3y'] }), Type.Null()]),
        ),
        ignoreSslErrors: Type.Optional(
          Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
        ),
        doNotRetry: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
        requestUrl: Type.String({ examples: ['http://example.com/'] }),
        payloadTemplate: Type.Optional(
          Type.Union([Type.String({ examples: ['{\\n "userId": {{userId}}...'] }), Type.Null()]),
        ),
        headersTemplate: Type.Optional(
          Type.Union([
            Type.String({ examples: ['{\\n "Authorization": "Bearer ..."}'] }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([Type.String({ examples: ['this is webhook description'] }), Type.Null()]),
        ),
        shouldInterpolateStrings: Type.Optional(
          Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    tbValidator(
      'param',
      Type.Object({ webhookId: Type.String({ examples: ['pVJtoTelgYUq4qJOt'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/webhooks/:webhookId',
    tbValidator(
      'json',
      Type.Object({
        isAdHoc: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
        eventTypes: Type.Optional(
          Type.Union([
            Type.Array(
              Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
              { description: '', examples: [['ACTOR.RUN.SUCCEEDED']] },
            ),
            Type.Null(),
          ]),
        ),
        condition: Type.Optional(
          Type.Union([
            Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
            Type.Null(),
          ]),
        ),
        ignoreSslErrors: Type.Optional(
          Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
        ),
        doNotRetry: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
        requestUrl: Type.Optional(
          Type.Union([
            Type.String({ format: 'uri', examples: ['http://example.com/'] }),
            Type.Null(),
          ]),
        ),
        payloadTemplate: Type.Optional(
          Type.Union([Type.String({ examples: ['{\\n "userId": {{userId}}...'] }), Type.Null()]),
        ),
        headersTemplate: Type.Optional(
          Type.Union([
            Type.String({ examples: ['{\\n "Authorization": "Bearer ..."}'] }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([Type.String({ examples: ['this is webhook description'] }), Type.Null()]),
        ),
        shouldInterpolateStrings: Type.Optional(
          Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
        ),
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
    tbValidator(
      'param',
      Type.Object({ dispatchId: Type.String({ examples: ['Zib4xbZsmvZeK55ua'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/schedules', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/schedules',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.Union([Type.String({ examples: ['my-schedule'] }), Type.Null()])),
        isEnabled: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
        isExclusive: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
        cronExpression: Type.Optional(
          Type.Union([Type.String({ examples: ['* * * * *'] }), Type.Null()]),
        ),
        timezone: Type.Optional(Type.Union([Type.String({ examples: ['UTC'] }), Type.Null()])),
        description: Type.Optional(
          Type.Union([Type.String({ examples: ['Schedule of actor ...'] }), Type.Null()]),
        ),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        notifications: Type.Optional(
          Type.Object(
            { email: Type.Optional(Type.Boolean({ examples: [true] })) },
            { description: 'Notification settings for this schedule.' },
          ),
        ),
        actions: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Union([
                Type.Object({
                  type: Type.Literal('RUN_ACTOR'),
                  actorId: Type.String({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                  runInput: Type.Optional(
                    Type.Union([
                      Type.Object({
                        body: Type.Optional(
                          Type.Union([
                            Type.String({ examples: ['{\\n   "foo": "actor"\\n}'] }),
                            Type.Null(),
                          ]),
                        ),
                        contentType: Type.Optional(
                          Type.Union([
                            Type.String({ examples: ['application/json; charset=utf-8'] }),
                            Type.Null(),
                          ]),
                        ),
                      }),
                      Type.Null(),
                    ]),
                  ),
                  runOptions: Type.Optional(
                    Type.Union([
                      Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
                      Type.Null(),
                    ]),
                  ),
                }),
                Type.Object({
                  type: Type.Literal('RUN_ACTOR_TASK'),
                  actorTaskId: Type.String({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                  input: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
                }),
              ]),
              { description: '' },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/:scheduleId',
    tbValidator(
      'param',
      Type.Object({ scheduleId: Type.String({ examples: ['asdLZtadYvn4mBZmm'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/schedules/:scheduleId',
    tbValidator('json', Paths1v21schedulesPostRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/schedules/:scheduleId', (c) => { throw new Error('Not implemented') })
  .post('/v2/schedules/:scheduleId/invoke', (c) => { throw new Error('Not implemented') })
  .get('/v2/schedules/:scheduleId/log', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/store',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['100'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                examples: ['0'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String({ examples: ['web scraper'] })),
        sortBy: Type.Optional(Type.String({ examples: ['popularity'] })),
        category: Type.Optional(Type.String({ examples: ['AI_AND_ML'] })),
        username: Type.Optional(Type.String({ examples: ['apify'] })),
        pricingModel: Type.Optional(
          Type.Union(
            [
              Type.Literal('FREE'),
              Type.Literal('PRICE_PER_DATASET_ITEM'),
              Type.Literal('PAY_PER_EVENT'),
            ],
            { examples: ['FREE'] },
          ),
        ),
        responseFormat: Type.Optional(
          Type.Union([Type.Literal('full'), Type.Literal('agent')], {
            examples: ['agent'],
            default: 'full',
          }),
        ),
        includeUnrunnableActors: Type.Optional(
          Codec(
            Type.String({
              examples: ['true'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeInputSchema: Type.Optional(
          Codec(
            Type.String({
              examples: ['true'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/logs/:buildOrRunId',
    tbValidator(
      'param',
      Type.Object({ buildOrRunId: Type.String({ examples: ['HG7ML7M8z78YcAPE'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        stream: Type.Optional(
          Codec(
            Type.String({
              examples: ['false'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        download: Type.Optional(
          Codec(
            Type.String({
              examples: ['false'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        raw: Type.Optional(
          Codec(
            Type.String({
              examples: ['false'],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ examples: ['HGzIk8z78YcAPEB'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/users/me/usage/monthly',
    tbValidator(
      'query',
      Type.Object({ date: Type.Optional(Type.String({ examples: ['2020-06-14'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/me/limits', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/users/me/limits',
    tbValidator(
      'json',
      Type.Object({
        maxMonthlyUsageUsd: Type.Optional(
          Type.Number({
            description:
              'If your platform usage in the billing period exceeds the prepaid usage, you will be charged extra. Setting this property you can update your hard limit on monthly platform usage to prevent accidental overage or to limit the extra charges.\n',
            examples: [300],
          }),
        ),
        dataRetentionDays: Type.Optional(
          Type.Integer({
            description:
              "Apify securely stores your ten most recent Actor runs indefinitely, ensuring they are always accessible. Unnamed storages and other Actor runs are automatically deleted after the retention period. If you're subscribed, you can change it to keep data for longer or to limit your usage. [Lear more](https://docs.apify.com/storage#data-retention).\n",
            examples: [90],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/usage/monthly',
    tbValidator('param', Type.Object({ userId: Type.String({ examples: ['HGzIk8z78YcAPEB'] }) })),
    tbValidator(
      'query',
      Type.Object({ date: Type.Optional(Type.String({ examples: ['2020-06-14'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/limits',
    tbValidator('param', Type.Object({ userId: Type.String({ examples: ['HGzIk8z78YcAPEB'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/users/:userId/limits',
    tbValidator('param', Type.Object({ userId: Type.String({ examples: ['HGzIk8z78YcAPEB'] }) })),
    tbValidator('json', Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/integrations/git', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/integrations/git/:providerId/create-repo',
    tbValidator('param', Type.Object({ providerId: Type.String({ examples: ['github-app'] }) })),
    tbValidator(
      'json',
      Type.Object({
        workspace: Type.String({
          description:
            "Where to create the repository, as the `id` of one of the provider's workspaces. On GitLab, this is the\nnumeric namespace ID.\n",
          examples: ['janedoe'],
        }),
        repoName: Type.String({ examples: ['my-actor'] }),
        isPrivate: Type.Boolean({ examples: [true] }),
        files: Type.Optional(
          Type.Array(
            Type.Object(
              {
                path: Type.String({ examples: ['src/main.js'] }),
                content: Type.String({ examples: ["console.log('Hello');"] }),
                encoding: Type.Union([Type.Literal('utf-8'), Type.Literal('base64')], {
                  examples: ['utf-8'],
                }),
              },
              { description: 'A file to commit into the new repository.' },
            ),
            {
              description:
                "Files to commit as the initial commit. Can't be combined with `templateArchiveUrl`.",
            },
          ),
        ),
        templateArchiveUrl: Type.Optional(
          Type.String({
            description:
              "URL of an Actor template archive whose files are committed as the initial commit. Can't be combined with\n`files`.\n",
            examples: [
              'https://github.com/apify/actor-templates/blob/master/dist/templates/js-start.zip?raw=true',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/git/:providerId/register-deployment-key',
    tbValidator('param', Type.Object({ providerId: Type.String({ examples: ['github-app'] }) })),
    tbValidator(
      'json',
      Type.Object({
        actorId: Type.String({
          description: 'ID or `username~name` of the Actor whose deployment key to register.',
          examples: ['janedoe~my-actor'],
        }),
        repoName: Type.String({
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
  .post('/v2/tools/encode-and-sign', tbValidator('json', Type.Object({})), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/tools/decode-and-verify',
    tbValidator(
      'json',
      Type.Object({
        encoded: Type.String({ examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
