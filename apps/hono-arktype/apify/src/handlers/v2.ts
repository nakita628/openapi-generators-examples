import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v2Handler = new Hono()
  .get(
    '/v2/actors',
    sValidator(
      'query',
      type({
        'my?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sortBy?': "'createdAt' | 'stats.lastRunStartedAt'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors',
    sValidator(
      'json',
      type({
        'name?': type('string | null').describe(
          "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
        ),
        'description?': type('string | null').describe(
          'Short description of the Actor, displayed in Apify Store and Console.',
        ),
        'title?': type('string | null').describe(
          "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
        ),
        'isPublic?': type('boolean').describe(
          'Whether the Actor is available to users in Apify Store. A new Actor is always private. To publish it, build it first, then update it with `isPublic` set to `true`.',
        ),
        'actorPermissionLevel?': type("'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'").describe(
          'Determines the permission level that the Actor requires to run. For details, see [Actor permissions](https://docs.apify.com/platform/actors/development/permissions).\n',
        ),
        'seoTitle?': type('string | null').describe(
          "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
        ),
        'seoDescription?': type('string | null').describe(
          'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
        ),
        'restartOnError?': 'boolean',
        'versions?': type(
          type(
            Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema,
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe(
            "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
          ),
        'categories?': type('string[] | null').describe(
          "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
        ),
        'defaultRunOptions?': type({
          'build?': type('string').describe(
            'Which build to run. Either a build tag or a version number.',
          ),
          'timeoutSecs?': type('number.integer').describe('Timeout in seconds. 0 if no timeout.'),
          'memoryMbytes?': type('number.integer').describe(
            'In MB, the amount of memory allocated to the run.',
          ),
          'restartOnError?': type('boolean | null').describe(
            'Whether to automatically restart the run if it fails.',
          ),
          'maxItems?': type('number.integer | null').describe(
            'Maximum number of items the run might produce.',
          ),
          'maxTotalChargeUsd?': type('number | null').describe(
            'Maximum cost in USD that a pay-per-event run can charge to the user.',
          ),
          'isMaxTotalChargeUsdSetByUser?': type('boolean | null').describe(
            'Whether `maxTotalChargeUsd` was set explicitly by the user.',
          ),
          'forcePermissionLevel?': type(
            Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
          ).or('null'),
        }).describe('The default settings applied to an Actor run. Can be overridden elsewhere.'),
        'actorStandby?': type(
          type({
            'isEnabled?': type('boolean | null').describe(
              'Whether standby mode is enabled for the Actor.',
            ),
            'desiredRequestsPerActorRun?': type('number.integer | null').describe(
              'Target number of concurrent HTTP requests a single run is configured to handle.',
            ),
            'maxRequestsPerActorRun?': type('number.integer | null').describe(
              'Maximum number of concurrent HTTP requests that can be routed to a single run.',
            ),
            'idleTimeoutSecs?': type('number.integer | null').describe(
              "In seconds, how long a run can stay idle without incoming requests before it's terminated.",
            ),
            'build?': type('string | null').describe(
              'Which build to run in standby mode. Either a build tag or a version number.',
            ),
            'memoryMbytes?': type('number.integer | null').describe(
              'In MB, the amount of memory allocated to the run.',
            ),
            'disableStandbyFieldsOverride?': type('boolean | null').describe(
              'If `true`, prevents the standby mode configuration from being overridden elsewhere.',
            ),
            'shouldPassActorInput?': type('boolean | null').describe(
              "Whether to pass the Actor's input to the standby run. If `false`, the standby runs start with no input.",
            ),
            'tenancy?': type("'SINGLE_TENANT' | 'MULTI_TENANT' | null").describe(
              'Whether each user gets their own standby runs (`SINGLE_TENANT`) or runs are shared across users (`MULTI_TENANT`).',
            ),
            'isConsoleAuthEnabled?': type('boolean | null').describe(
              "Whether standby requests can be authenticated with an Apify Console session.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
            ),
            'isTokenlessEnabled?': type('boolean | null').describe(
              "Whether standby requests can be made without an API token.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
            ),
          }),
        )
          .or('null')
          .describe(
            "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
          ),
        'exampleRunInput?': type(
          type({
            'body?': type('string').describe('Sample input, serialized as a string.'),
            'contentType?': type('string').describe('MIME type of `body`.'),
          }),
        )
          .or('null')
          .describe(
            'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
          ),
        'isDeprecated?': type('boolean | null').describe('Whether the Actor is deprecated.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actors/:actorId', sValidator('param', type({ actorId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/actors/:actorId',
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
        ),
        'description?': type('string | null').describe(
          'Short description of the Actor, displayed in Apify Store and Console.',
        ),
        'isPublic?': type('boolean').describe(
          'Whether the Actor is available to users in Apify Store. If `false`, the Actor is private and only visible to you.',
        ),
        'actorPermissionLevel?':
          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
        'seoTitle?': type('string | null').describe(
          "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
        ),
        'seoDescription?': type('string | null').describe(
          'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
        ),
        'title?': type('string | null').describe(
          "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
        ),
        'restartOnError?': 'boolean',
        'versions?': type(
          type(
            Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema,
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe(
            "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
          ),
        'pricingInfos?': type(
          type(
            type(
              type(
                type(
                  type({
                    apifyMarginPercentage: type('number').describe(
                      "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                    ),
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When this pricing info record has been created'),
                    startedAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'Since when is this pricing info record effective for a given Actor',
                    ),
                    'notifiedAboutFutureChangeAt?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    'notifiedAboutChangeAt?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    'notifiedAboutRentalToPpePriceChangeAt?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                    'reasonForChange?': 'string | null',
                    'isPriceChangeNotificationSuppressed?': 'boolean',
                    'forceContainsSignificantPriceChange?': 'boolean',
                  }),
                ).and(
                  type({
                    pricingModel: "'PAY_PER_EVENT'",
                    pricingPerEvent: type({
                      'actorChargeEvents?': type({
                        '[string]': type({
                          eventTitle: type('string').describe(
                            'Human-readable title shown to users in the billing UI.',
                          ),
                          eventDescription: type('string').describe(
                            'Human-readable description of what triggers this event.',
                          ),
                          'eventPriceUsd?': type('number').describe(
                            'Flat price per event in USD. Present only for non-tiered events. Mutually exclusive with `eventTieredPricingUsd`.\n',
                          ),
                          'eventTieredPricingUsd?': type({
                            '[string]': type({
                              tieredEventPriceUsd: type('number').describe(
                                'Price per event in USD for this tier.',
                              ),
                            }).describe("A single tier's price-per-event entry."),
                          }).describe(
                            "Tiered price-per-event pricing for a single charge event, keyed by subscription tier (e.g. `FREE`, `BRONZE`,\n`SILVER`, `GOLD`, `PLATINUM`, `DIAMOND`). The actual price applied is resolved from the user's tier.\n",
                          ),
                          'isPrimaryEvent?': type('boolean | null').describe(
                            "Whether this event is the Actor's primary chargeable event.",
                          ),
                          'isOneTimeEvent?': type('boolean | null').describe(
                            'Whether this event can only be charged once per Actor run.',
                          ),
                        }).describe(
                          'Definition of a single chargeable event for a pay-per-event Actor. Each event is either flat-priced\n(`eventPriceUsd` is set) or tier-priced (`eventTieredPricingUsd` is set); the two are mutually exclusive.\n',
                        ),
                      }),
                    }),
                    'minimalMaxTotalChargeUsd?': 'number | null',
                    'isPPEPlatformUsagePaidByUser?': type('boolean | null').describe(
                      'If `true`, the platform usage of the run is charged to the user running the Actor, in addition to the event prices.',
                    ),
                  }),
                ),
              ).or(
                type(
                  Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                ).and(
                  type({
                    pricingModel: "'PRICE_PER_DATASET_ITEM'",
                    unitName: type('string').describe('Name of the unit that is being charged'),
                    'pricePerUnitUsd?': type('number').describe(
                      'Price per unit in USD. Mutually exclusive with `tieredPricing` - exactly one of the two is present\non a pricing record.\n',
                    ),
                    'tieredPricing?': type({
                      '[string]': type({
                        tieredPricePerUnitUsd: type('number').describe(
                          'Price per unit in USD for this tier.',
                        ),
                      }).describe("A single tier's price-per-dataset-item entry."),
                    }).describe(
                      "Tiered price-per-dataset-item pricing, keyed by subscription tier (e.g. `FREE`, `BRONZE`, `SILVER`, `GOLD`,\n`PLATINUM`, `DIAMOND`). The actual price applied to a run is resolved from the user's tier.\n",
                    ),
                  }),
                ),
              ),
            ).or(
              type(
                Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
              )
                .and(
                  type({
                    pricingModel: "'FLAT_PRICE_PER_MONTH'",
                    trialMinutes: type('number.integer').describe(
                      'Number of minutes a user could run the Actor for free before having to rent it. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                    ),
                    pricePerUnitUsd: type('number').describe(
                      'Monthly flat price in USD. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                    ),
                  }),
                )
                .describe('Rental pricing model, which is no longer supported.'),
            ),
          ).or(
            type(
              Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
            ).and(type({ pricingModel: "'FREE'" })),
          ),
        )
          .array()
          .describe(
            "The Actor's pricing records. You can't add the `FLAT_PRICE_PER_MONTH` or `PRICE_PER_DATASET_ITEM` records, because these pricing models are no longer supported.",
          ),
        'categories?': type('string[] | null').describe(
          "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
        ),
        'defaultRunOptions?': type(
          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesDefaultRunOptions,
        )
          .or('null')
          .describe('The default settings applied to an Actor run. Can be overridden by the user.'),
        'taggedBuilds?': type(
          type({
            '[string]': type(
              type({
                buildId: type('string').describe('The ID of the build to assign to the tag.'),
              }),
            )
              .or('null')
              .describe('The name of the build tag.'),
          }),
        )
          .or('null')
          .describe(
            'A dictionary that maps tag names to specific builds. For details, see [Update build tags](#update-build-tags).',
          ),
        'actorStandby?': type(
          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
        )
          .or('null')
          .describe(
            "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
          ),
        'exampleRunInput?': type(
          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesExampleRunInputAnyOf0,
        )
          .or('null')
          .describe(
            'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
          ),
        'isDeprecated?': type('boolean | null').describe('Whether the Actor is deprecated.'),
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
      type({
        versionNumber: type('string')
          .and(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/)
          .describe(
            'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
          ),
        sourceType:
          Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceType.describe(
            'Where the source code of the version lives.',
          ),
        'envVars?': type(
          Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostRequestBodyContentApplication1jsonSchema,
        )
          .array()
          .describe('Environment variables for the version.'),
        'applyEnvVarsToBuild?': type('boolean | null').describe(
          'Whether to inject the environment variables at build time.',
        ),
        'buildTag?': type('string | null').describe(
          'The tag name to apply to a successful build of this version. Can be `null` when the version has no build tag.',
        ),
        'sourceFiles?':
          Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceFiles.describe(
            "Applies when the `sourceType` is `SOURCE_FILES`. Represents the Actor's file structure as an array of files and folders.",
          ),
        'gitRepoUrl?': type('string').describe(
          'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
        ),
        'tarballUrl?': type('string').describe(
          'URL of the zip archive to download the source code from. Applies when the `sourceType` is `TARBALL`.',
        ),
        'gitHubGistUrl?': type('string').describe(
          'URL of the GitHub Gist to clone the source code from. Applies when the `sourceType` is `GITHUB_GIST`.',
        ),
        'actorPath?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe(
            "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. The API rejects a path when the `sourceType` is `GIT_REPO` or `GITHUB_GIST`. When omitted or `null`, the upload root is the Actor's directory. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber',
    sValidator('param', type({ versionNumber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/actors/:actorId/versions/:versionNumber/build-on-push',
    sValidator(
      'json',
      type({
        providerId: type('string').describe(
          'The connected git account to register the push webhook through: `github-app` for the GitHub App, or the ID\nof a connected GitLab or Bitbucket integration, as returned by the [Get git provider integrations](/api/v2/integrations-git-get) endpoint.\n',
        ),
        enabled: type('boolean').describe(
          '`true` registers the push webhook so that pushes to the repository build the version; `false` turns it off.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actors/:actorId/versions/:versionNumber/env-vars', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars',
    sValidator(
      'json',
      type({
        name: type('string').describe("The name of the environment variable. Can't contain `=`."),
        value: type('string').describe('The value of the environment variable.'),
        'isSecret?': type('boolean | null').describe(
          "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    sValidator('param', type({ envVarName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    sValidator('param', type({ envVarName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actors/:actorId/webhooks', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/oauth-connections', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/builds', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/builds',
    sValidator(
      'query',
      type({
        version: 'string',
        'useCache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'betaPackages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': 'string',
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
      type({
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'memory?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxItems?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxTotalChargeUsd?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'restartOnError?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'build?': 'string',
        'webhooks?': 'string',
        'forcePermissionLevel?': "'LIMITED_PERMISSIONS' | 'FULL_PERMISSIONS'",
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/run-sync',
    sValidator('query', type({ 'outputRecordKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/run-sync', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    sValidator(
      'query',
      type({
        'format?': 'string',
        'clean?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'fields?': 'string',
        'outputFields?': 'string',
        'omit?': 'string',
        'unwind?': 'string',
        'flatten?': 'string',
        'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'attachment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'delimiter?': 'string',
        'bom?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'xmlRoot?': 'string',
        'xmlRow?': 'string',
        'skipHeaderRow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skipHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skipEmpty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'simplified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'view?': 'string',
        'skipFailedPages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'feedTitle?': 'string',
        'feedDescription?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/run-sync-get-dataset-items', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/validate-input',
    sValidator('query', type({ 'build?': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/runs/:runId/resurrect', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/actors/:actorId/runs/last',
    sValidator(
      'query',
      type({
        'status?': 'string',
        'origin?':
          "'DEVELOPMENT' | 'WEB' | 'API' | 'SCHEDULER' | 'TEST' | 'WEBHOOK' | 'ACTOR' | 'CLI' | 'CI' | 'STANDBY' | 'MCP' | 'APIFY_AI'",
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
    sValidator('query', type({ 'build?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/runs/last/reboot', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/runs/:runId', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/runs/:runId/abort', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/runs/:runId/metamorph',
    sValidator('query', type({ 'build?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks',
    sValidator(
      'json',
      type(
        type({
          actId: 'string',
          'name?': 'string',
          'options?': type(
            Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
          ).or('null'),
          'input?': type(
            type(
              Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
            ).or(
              type(
                Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
              ).array(),
            ),
          ).or('null'),
          'title?': 'string | null',
          'description?': 'string | null',
          'actorStandby?': type(
            Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
          ).or('null'),
          'publicConfig?':
            Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0.describe(
              'Configuration that controls how the published task appears on its public landing page.\nEditing this object requires write permission to the Actor that the task belongs to.\n',
            ),
        }),
      ).and('unknown'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId',
    sValidator('param', type({ actorTaskId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId',
    sValidator(
      'json',
      type({
        'name?': 'string',
        'options?': type(
          type({
            'build?': 'string | null',
            'timeoutSecs?': 'number.integer | null',
            'memoryMbytes?': 'number.integer | null',
            'maxItems?': 'number.integer | null',
            'maxTotalChargeUsd?': 'number | null',
            'restartOnError?': 'boolean | null',
            'isMaxTotalChargeUsdSetByUser?': type('boolean | null').describe(
              'Whether the user explicitly set `maxTotalChargeUsd`. Returned only in schedule action `runOptions`, and only if it was provided.',
            ),
            'forcePermissionLevel?': type(
              Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
            )
              .or('null')
              .describe(
                "Permission level to run the Actor with, overriding the Actor's own setting. Returned only in schedule action `runOptions`, and only if it was provided.",
              ),
          }),
        ).or('null'),
        'input?': type(
          type(
            type('unknown').describe(
              'The input configuration for the Actor task. This is a user-defined JSON object\nthat will be passed to the Actor when the task is run.\n',
            ),
          ).or(
            type(
              Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
            ).array(),
          ),
        ).or('null'),
        'title?': 'string | null',
        'description?': 'string | null',
        'actorStandby?': type(
          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
        ).or('null'),
        'publicConfig?':
          Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0.describe(
            "Configuration that controls how the published task appears on its public landing page.\nEditing this object requires write permission to the Actor that the task belongs to.\n\nThe fields you send are merged into the stored configuration, so you only need to include\nthe ones you're changing. To clear a field, set it to `null`. Sending `publicConfig: null`\nis rejected, so the object as a whole can't be cleared.\n",
          ),
        'isPublic?': type('boolean').describe(
          'Set to `true` to publish the task on its public landing page, or `false` to unpublish it.\nSending the value the task already has does nothing.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actor-tasks/:actorTaskId', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/input', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-tasks/:actorTaskId/input', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/webhooks', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/run-sync', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/run-sync', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items',
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks/:actorTaskId/runs/last', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/log', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/abort', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/metamorph',
    sValidator('query', type({ 'build?': 'string' })),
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
      type({
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'startedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'startedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'deployment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId',
    sValidator('param', type({ runId: 'string' })),
    sValidator(
      'query',
      type({
        'waitForFinish?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-runs/:runId',
    sValidator(
      'json',
      type(
        type({
          'runId?': 'string',
          'statusMessage?': 'string',
          'isStatusMessageTerminal?': 'boolean',
          'generalAccess?': type(
            "'ANYONE_WITH_ID_CAN_READ' | 'ANYONE_WITH_NAME_CAN_READ' | 'FOLLOW_USER_SETTING' | 'RESTRICTED'",
          ).describe('Defines the general access level for the resource.'),
        }),
      ).and('unknown'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actor-runs/:runId', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-runs/:runId/abort',
    sValidator(
      'query',
      type({
        'gracefully?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/metamorph',
    sValidator('query', type({ targetActorId: 'string', 'build?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actor-runs/:runId/reboot', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-runs/:runId/resurrect', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-runs/:runId/charge',
    sValidator('header', type({ 'idempotency-key': 'string' })),
    sValidator(
      'json',
      type({
        eventName: 'string',
        count: 'number.integer',
        'requestId?': type('string').describe(
          'ID of the Server Actor request being charged, from the `X-Actor-Request-ID` header of the incoming request. Required for multi-tenant Server Actor runs, where it identifies the request the charge belongs to. Runs of single-tenant Server Actors ignore it.',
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
    sValidator('param', type({ buildId: 'string' })),
    sValidator(
      'query',
      type({
        'waitForFinish?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
    sValidator('param', type({ connectionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-oauth-accounts/:accountId',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores',
    sValidator('query', type({ 'ownership?': Paths1v21datasetsGetParameters4Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/key-value-stores', sValidator('query', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v2/key-value-stores/:storeId', (c) => { throw new Error('Not implemented') })
  .put('/v2/key-value-stores/:storeId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/key-value-stores/:storeId', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/key-value-stores/:storeId/keys',
    sValidator('param', type({ storeId: 'string' })),
    sValidator(
      'query',
      type({
        'exclusiveStartKey?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
        'collection?': 'string',
        'prefix?': 'string',
        'signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId/records',
    sValidator('query', type({ 'collection?': 'string', 'prefix?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    sValidator('param', type({ recordKey: 'string' })),
    sValidator(
      'query',
      type({
        'attachment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    sValidator(
      'query',
      type({
        'unnamed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ownership?': "'ownedByMe' | 'sharedWithMe'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/datasets', sValidator('query', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v2/datasets/:datasetId', (c) => { throw new Error('Not implemented') })
  .put('/v2/datasets/:datasetId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/datasets/:datasetId', (c) => { throw new Error('Not implemented') })
  .get('/v2/datasets/:datasetId/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/datasets/:datasetId/items',
    sValidator('param', type({ datasetId: 'string' })),
    sValidator(
      'header',
      type({ 'content-encoding?': "'br' | 'gzip' | 'zstd' | 'deflate' | 'identity'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on('HEAD', '/v2/datasets/:datasetId/items', (c) => { throw new Error('Not implemented') })
  .get('/v2/datasets/:datasetId/statistics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues',
    sValidator('query', type({ 'ownership?': Paths1v21datasetsGetParameters4Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/request-queues', sValidator('query', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .put('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .post('/v2/request-queues/:queueId/requests/batch', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/request-queues/:queueId/requests/batch',
    sValidator('header', type({ 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/request-queues/:queueId/requests/unlock', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues/:queueId/requests',
    sValidator(
      'query',
      type({
        'exclusiveStartId?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cursor?': 'string',
        'filter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'locked' | 'pending'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues/:queueId/requests',
    sValidator('query', type({ 'forefront?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/request-queues/:queueId/requests/:requestId',
    sValidator('param', type({ requestId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/request-queues/:queueId/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/request-queues/:queueId/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues/:queueId/head',
    sValidator('param', type({ queueId: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'clientKey?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues/:queueId/head/lock',
    sValidator(
      'query',
      type({
        lockSecs: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number <= 25'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    sValidator('query', type({ 'forefront?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    sValidator('query', type({ 'forefront?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/webhooks',
    sValidator(
      'json',
      type({
        'isAdHoc?': 'boolean | null',
        eventTypes: type(
          type(
            "'ACTOR.BUILD.ABORTED' | 'ACTOR.BUILD.CREATED' | 'ACTOR.BUILD.FAILED' | 'ACTOR.BUILD.SUCCEEDED' | 'ACTOR.BUILD.TIMED_OUT' | 'ACTOR.RUN.ABORTED' | 'ACTOR.RUN.CREATED' | 'ACTOR.RUN.FAILED' | 'ACTOR.RUN.RESURRECTED' | 'ACTOR.RUN.SUCCEEDED' | 'ACTOR.RUN.TIMED_OUT' | 'TEST'",
          ).describe('Type of event that triggers the webhook.'),
        ).array(),
        condition: type({
          'actorId?': 'string | null',
          'actorTaskId?': 'string | null',
          'actorRunId?': 'string | null',
        }),
        'idempotencyKey?': 'string | null',
        'ignoreSslErrors?': 'boolean | null',
        'doNotRetry?': 'boolean | null',
        requestUrl: 'string',
        'payloadTemplate?': 'string | null',
        'headersTemplate?': 'string | null',
        'description?': 'string | null',
        'shouldInterpolateStrings?': 'boolean | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/webhooks/:webhookId', sValidator('param', type({ webhookId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/webhooks/:webhookId',
    sValidator(
      'json',
      type({
        'isAdHoc?': 'boolean | null',
        'eventTypes?': type(
          type(
            Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
          ).array(),
        )
          .or('null')
          .describe(''),
        'condition?': type(
          Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
        ).or('null'),
        'ignoreSslErrors?': 'boolean | null',
        'doNotRetry?': 'boolean | null',
        'requestUrl?': 'string.url | null',
        'payloadTemplate?': 'string | null',
        'headersTemplate?': 'string | null',
        'description?': 'string | null',
        'shouldInterpolateStrings?': 'boolean | null',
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
    sValidator('param', type({ dispatchId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/schedules', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/schedules',
    sValidator(
      'json',
      type({
        'name?': 'string | null',
        'isEnabled?': 'boolean | null',
        'isExclusive?': 'boolean | null',
        'cronExpression?': 'string | null',
        'timezone?': 'string | null',
        'description?': 'string | null',
        'title?': 'string | null',
        'notifications?': type({ 'email?': 'boolean' }).describe(
          'Notification settings for this schedule.',
        ),
        'actions?': type(
          type(
            type(
              type({
                type: "'RUN_ACTOR'",
                actorId: 'string',
                'runInput?': type(
                  type({ 'body?': 'string | null', 'contentType?': 'string | null' }),
                ).or('null'),
                'runOptions?': type(
                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
                ).or('null'),
              }),
            ).or(
              type({
                type: "'RUN_ACTOR_TASK'",
                actorTaskId: 'string',
                'input?': type(type({})).or('null'),
              }),
            ),
          ).array(),
        )
          .or('null')
          .describe(''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/schedules/:scheduleId', sValidator('param', type({ scheduleId: 'string' })), (c) => { throw new Error('Not implemented') })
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'search?': 'string',
        'sortBy?': 'string',
        'category?': 'string',
        'username?': 'string',
        'pricingModel?': "'FREE' | 'PRICE_PER_DATASET_ITEM' | 'PAY_PER_EVENT'",
        'responseFormat?': "'full' | 'agent'",
        'includeUnrunnableActors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeInputSchema?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/logs/:buildOrRunId',
    sValidator('param', type({ buildOrRunId: 'string' })),
    sValidator(
      'query',
      type({
        'stream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v2/users/me', (c) => { throw new Error('Not implemented') })
  .get('/v2/users/me/usage/monthly', sValidator('query', type({ 'date?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v2/users/me/limits', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/users/me/limits',
    sValidator(
      'json',
      type({
        'maxMonthlyUsageUsd?': type('number').describe(
          'If your platform usage in the billing period exceeds the prepaid usage, you will be charged extra. Setting this property you can update your hard limit on monthly platform usage to prevent accidental overage or to limit the extra charges.\n',
        ),
        'dataRetentionDays?': type('number.integer').describe(
          "Apify securely stores your ten most recent Actor runs indefinitely, ensuring they are always accessible. Unnamed storages and other Actor runs are automatically deleted after the retention period. If you're subscribed, you can change it to keep data for longer or to limit your usage. [Lear more](https://docs.apify.com/storage#data-retention).\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/usage/monthly',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'date?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/:userId/limits', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/users/:userId/limits',
    sValidator('param', type({ userId: 'string' })),
    sValidator('json', Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/integrations/git', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/integrations/git/:providerId/create-repo',
    sValidator('param', type({ providerId: 'string' })),
    sValidator(
      'json',
      type({
        workspace: type('string').describe(
          "Where to create the repository, as the `id` of one of the provider's workspaces. On GitLab, this is the\nnumeric namespace ID.\n",
        ),
        repoName: 'string',
        isPrivate: 'boolean',
        'files?': type(
          type({ path: 'string', content: 'string', encoding: "'utf-8' | 'base64'" }).describe(
            'A file to commit into the new repository.',
          ),
        )
          .array()
          .describe(
            "Files to commit as the initial commit. Can't be combined with `templateArchiveUrl`.",
          ),
        'templateArchiveUrl?': type('string').describe(
          "URL of an Actor template archive whose files are committed as the initial commit. Can't be combined with\n`files`.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/git/:providerId/register-deployment-key',
    sValidator('param', type({ providerId: 'string' })),
    sValidator(
      'json',
      type({
        actorId: type('string').describe(
          'ID or `username~name` of the Actor whose deployment key to register.',
        ),
        repoName: type('string').describe(
          'URL of the repository to register the key on. Its host must match the provider.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .put('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .post('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .delete('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .post('/v2/tools/encode-and-sign', sValidator('json', type({})), (c) => { throw new Error('Not implemented') })
  .post('/v2/tools/decode-and-verify', sValidator('json', type({ encoded: 'string' })), (c) => { throw new Error('Not implemented') })
