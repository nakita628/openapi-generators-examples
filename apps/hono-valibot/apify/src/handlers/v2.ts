import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v2Handler = new Hono()
  .get(
    '/v2/actors',
    sValidator(
      'query',
      v.partial(
        v.object({
          my: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [true] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [true] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [0] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [1000] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1000] }),
          ),
          sortBy: v.pipe(
            v.picklist(['createdAt', 'stats.lastRunStartedAt']),
            v.metadata({ examples: ['createdAt'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors',
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
            ),
            v.metadata({ examples: ['instagram-scraper'] }),
          ),
          description: v.pipe(
            v.nullable(v.string()),
            v.description('Short description of the Actor, displayed in Apify Store and Console.'),
            v.metadata({ examples: ['This scraper extracts posts and comments from Instagram.'] }),
          ),
          title: v.pipe(
            v.nullable(v.string()),
            v.description(
              "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
            ),
            v.metadata({ examples: ['Instagram scraper'] }),
          ),
          isPublic: v.pipe(
            v.boolean(),
            v.description(
              'Whether the Actor is available to users in Apify Store. A new Actor is always private. To publish it, build it first, then update it with `isPublic` set to `true`.',
            ),
            v.metadata({ examples: [false] }),
          ),
          actorPermissionLevel: v.pipe(
            v.picklist(['LIMITED_PERMISSIONS', 'FULL_PERMISSIONS']),
            v.description(
              'Determines the permission level that the Actor requires to run. For details, see [Actor permissions](https://docs.apify.com/platform/actors/development/permissions).\n',
            ),
            v.metadata({ examples: ['LIMITED_PERMISSIONS'] }),
          ),
          seoTitle: v.pipe(
            v.nullable(v.string()),
            v.description(
              "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
            ),
            v.metadata({ examples: ['Free Instagram scraper'] }),
          ),
          seoDescription: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
            ),
            v.metadata({ examples: ['The best scraper for Instagram'] }),
          ),
          restartOnError: v.pipe(v.boolean(), v.metadata({ examples: [false], deprecated: true })),
          versions: v.pipe(
            v.pipe(
              v.array(Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema),
              v.minLength(1),
            ),
            v.description(
              "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
            ),
          ),
          categories: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
            ),
            v.metadata({ examples: [['SOCIAL_MEDIA']] }),
          ),
          defaultRunOptions: v.pipe(
            v.partial(
              v.object({
                build: v.pipe(
                  v.string(),
                  v.description('Which build to run. Either a build tag or a version number.'),
                  v.metadata({ examples: ['latest'] }),
                ),
                timeoutSecs: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Timeout in seconds. 0 if no timeout.'),
                  v.metadata({ examples: [3600] }),
                ),
                memoryMbytes: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('In MB, the amount of memory allocated to the run.'),
                  v.metadata({ examples: [2048] }),
                ),
                restartOnError: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Whether to automatically restart the run if it fails.'),
                  v.metadata({ examples: [false] }),
                ),
                maxItems: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Maximum number of items the run might produce.'),
                ),
                maxTotalChargeUsd: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Maximum cost in USD that a pay-per-event run can charge to the user.',
                  ),
                  v.metadata({ examples: [5] }),
                ),
                isMaxTotalChargeUsdSetByUser: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Whether `maxTotalChargeUsd` was set explicitly by the user.'),
                ),
                forcePermissionLevel: v.union([
                  v.lazy(
                    () =>
                      Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
                  ),
                  v.null(),
                ]),
              }),
            ),
            v.description(
              'The default settings applied to an Actor run. Can be overridden elsewhere.',
            ),
          ),
          actorStandby: v.pipe(
            v.union([
              v.partial(
                v.object({
                  isEnabled: v.pipe(
                    v.nullable(v.boolean()),
                    v.description('Whether standby mode is enabled for the Actor.'),
                  ),
                  desiredRequestsPerActorRun: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      'Target number of concurrent HTTP requests a single run is configured to handle.',
                    ),
                  ),
                  maxRequestsPerActorRun: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      'Maximum number of concurrent HTTP requests that can be routed to a single run.',
                    ),
                  ),
                  idleTimeoutSecs: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description(
                      "In seconds, how long a run can stay idle without incoming requests before it's terminated.",
                    ),
                  ),
                  build: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Which build to run in standby mode. Either a build tag or a version number.',
                    ),
                  ),
                  memoryMbytes: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('In MB, the amount of memory allocated to the run.'),
                  ),
                  disableStandbyFieldsOverride: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'If `true`, prevents the standby mode configuration from being overridden elsewhere.',
                    ),
                  ),
                  shouldPassActorInput: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      "Whether to pass the Actor's input to the standby run. If `false`, the standby runs start with no input.",
                    ),
                  ),
                  tenancy: v.pipe(
                    v.nullable(v.picklist(['SINGLE_TENANT', 'MULTI_TENANT'])),
                    v.description(
                      'Whether each user gets their own standby runs (`SINGLE_TENANT`) or runs are shared across users (`MULTI_TENANT`).',
                    ),
                    v.metadata({ examples: ['SINGLE_TENANT'] }),
                  ),
                  isConsoleAuthEnabled: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      "Whether standby requests can be authenticated with an Apify Console session.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                    ),
                  ),
                  isTokenlessEnabled: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      "Whether standby requests can be made without an API token.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                    ),
                  ),
                }),
              ),
              v.null(),
            ]),
            v.description(
              "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
            ),
          ),
          exampleRunInput: v.pipe(
            v.union([
              v.partial(
                v.object({
                  body: v.pipe(
                    v.string(),
                    v.description('Sample input, serialized as a string.'),
                    v.metadata({ examples: ['{ "helloWorld": 123 }'] }),
                  ),
                  contentType: v.pipe(
                    v.string(),
                    v.description('MIME type of `body`.'),
                    v.metadata({ examples: ['application/json; charset=utf-8'] }),
                  ),
                }),
              ),
              v.null(),
            ]),
            v.description(
              'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
            ),
          ),
          isDeprecated: v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the Actor is deprecated.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId',
    sValidator(
      'param',
      v.object({
        actorId: v.pipe(v.string(), v.metadata({ examples: ['compass~google-maps-extractor'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId',
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
            ),
            v.metadata({ examples: ['instagram-scraper'] }),
          ),
          description: v.pipe(
            v.nullable(v.string()),
            v.description('Short description of the Actor, displayed in Apify Store and Console.'),
            v.metadata({ examples: ['This scraper extracts posts and comments from Instagram.'] }),
          ),
          isPublic: v.pipe(
            v.boolean(),
            v.description(
              'Whether the Actor is available to users in Apify Store. If `false`, the Actor is private and only visible to you.',
            ),
            v.metadata({ examples: [false] }),
          ),
          actorPermissionLevel: v.lazy(
            () =>
              Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
          ),
          seoTitle: v.pipe(
            v.nullable(v.string()),
            v.description(
              "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
            ),
            v.metadata({ examples: ['Free Instagram scraper'] }),
          ),
          seoDescription: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
            ),
            v.metadata({ examples: ['The best scraper for Instagram'] }),
          ),
          title: v.pipe(
            v.nullable(v.string()),
            v.description(
              "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
            ),
            v.metadata({ examples: ['Instagram scraper'] }),
          ),
          restartOnError: v.pipe(v.boolean(), v.metadata({ examples: [false], deprecated: true })),
          versions: v.pipe(
            v.pipe(
              v.array(Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema),
              v.minLength(1),
            ),
            v.description(
              "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
            ),
          ),
          pricingInfos: v.pipe(
            v.array(
              v.union([
                v.intersect([
                  v.object({
                    apifyMarginPercentage: v.pipe(
                      v.number(),
                      v.description(
                        "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                      ),
                      v.metadata({ examples: [0.2] }),
                    ),
                    createdAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When this pricing info record has been created'),
                    ),
                    startedAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Since when is this pricing info record effective for a given Actor',
                      ),
                    ),
                    notifiedAboutFutureChangeAt: v.optional(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    notifiedAboutChangeAt: v.optional(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    notifiedAboutRentalToPpePriceChangeAt: v.optional(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    reasonForChange: v.optional(v.nullable(v.string())),
                    isPriceChangeNotificationSuppressed: v.optional(v.boolean()),
                    forceContainsSignificantPriceChange: v.optional(v.boolean()),
                  }),
                  v.object({
                    pricingModel: v.literal('PAY_PER_EVENT'),
                    pricingPerEvent: v.partial(
                      v.object({
                        actorChargeEvents: v.record(
                          v.string(),
                          v.pipe(
                            v.object({
                              eventTitle: v.pipe(
                                v.string(),
                                v.description(
                                  'Human-readable title shown to users in the billing UI.',
                                ),
                              ),
                              eventDescription: v.pipe(
                                v.string(),
                                v.description(
                                  'Human-readable description of what triggers this event.',
                                ),
                              ),
                              eventPriceUsd: v.optional(
                                v.pipe(
                                  v.number(),
                                  v.description(
                                    'Flat price per event in USD. Present only for non-tiered events. Mutually exclusive with `eventTieredPricingUsd`.\n',
                                  ),
                                ),
                              ),
                              eventTieredPricingUsd: v.optional(
                                v.pipe(
                                  v.record(
                                    v.string(),
                                    v.pipe(
                                      v.object({
                                        tieredEventPriceUsd: v.pipe(
                                          v.number(),
                                          v.description('Price per event in USD for this tier.'),
                                        ),
                                      }),
                                      v.description("A single tier's price-per-event entry."),
                                    ),
                                  ),
                                  v.description(
                                    "Tiered price-per-event pricing for a single charge event, keyed by subscription tier (e.g. `FREE`, `BRONZE`,\n`SILVER`, `GOLD`, `PLATINUM`, `DIAMOND`). The actual price applied is resolved from the user's tier.\n",
                                  ),
                                ),
                              ),
                              isPrimaryEvent: v.optional(
                                v.pipe(
                                  v.nullable(v.boolean()),
                                  v.description(
                                    "Whether this event is the Actor's primary chargeable event.",
                                  ),
                                ),
                              ),
                              isOneTimeEvent: v.optional(
                                v.pipe(
                                  v.nullable(v.boolean()),
                                  v.description(
                                    'Whether this event can only be charged once per Actor run.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Definition of a single chargeable event for a pay-per-event Actor. Each event is either flat-priced\n(`eventPriceUsd` is set) or tier-priced (`eventTieredPricingUsd` is set); the two are mutually exclusive.\n',
                            ),
                          ),
                        ),
                      }),
                    ),
                    minimalMaxTotalChargeUsd: v.optional(v.nullable(v.number())),
                    isPPEPlatformUsagePaidByUser: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description(
                          'If `true`, the platform usage of the run is charged to the user running the Actor, in addition to the event prices.',
                        ),
                        v.metadata({ examples: [false] }),
                      ),
                    ),
                  }),
                ]),
                v.intersect([
                  v.lazy(
                    () =>
                      Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                  ),
                  v.object({
                    pricingModel: v.literal('PRICE_PER_DATASET_ITEM'),
                    unitName: v.pipe(
                      v.string(),
                      v.description('Name of the unit that is being charged'),
                    ),
                    pricePerUnitUsd: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'Price per unit in USD. Mutually exclusive with `tieredPricing` - exactly one of the two is present\non a pricing record.\n',
                        ),
                      ),
                    ),
                    tieredPricing: v.optional(
                      v.pipe(
                        v.record(
                          v.string(),
                          v.pipe(
                            v.object({
                              tieredPricePerUnitUsd: v.pipe(
                                v.number(),
                                v.description('Price per unit in USD for this tier.'),
                              ),
                            }),
                            v.description("A single tier's price-per-dataset-item entry."),
                          ),
                        ),
                        v.description(
                          "Tiered price-per-dataset-item pricing, keyed by subscription tier (e.g. `FREE`, `BRONZE`, `SILVER`, `GOLD`,\n`PLATINUM`, `DIAMOND`). The actual price applied to a run is resolved from the user's tier.\n",
                        ),
                      ),
                    ),
                  }),
                ]),
                v.pipe(
                  v.intersect([
                    v.lazy(
                      () =>
                        Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                    ),
                    v.object({
                      pricingModel: v.literal('FLAT_PRICE_PER_MONTH'),
                      trialMinutes: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Number of minutes a user could run the Actor for free before having to rent it. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                        ),
                      ),
                      pricePerUnitUsd: v.pipe(
                        v.number(),
                        v.description(
                          'Monthly flat price in USD. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                        ),
                      ),
                    }),
                  ]),
                  v.description('Rental pricing model, which is no longer supported.'),
                  v.metadata({ deprecated: true }),
                ),
                v.intersect([
                  v.lazy(
                    () =>
                      Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                  ),
                  v.object({ pricingModel: v.literal('FREE') }),
                ]),
              ]),
            ),
            v.description(
              "The Actor's pricing records. You can't add the `FLAT_PRICE_PER_MONTH` or `PRICE_PER_DATASET_ITEM` records, because these pricing models are no longer supported.",
            ),
          ),
          categories: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
            ),
            v.metadata({ examples: [['SOCIAL_MEDIA']] }),
          ),
          defaultRunOptions: v.pipe(
            v.union([
              v.lazy(
                () =>
                  Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesDefaultRunOptions,
              ),
              v.null(),
            ]),
            v.description(
              'The default settings applied to an Actor run. Can be overridden by the user.',
            ),
          ),
          taggedBuilds: v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.pipe(
                  v.nullable(
                    v.object({
                      buildId: v.pipe(
                        v.string(),
                        v.description('The ID of the build to assign to the tag.'),
                      ),
                    }),
                  ),
                  v.description('The name of the build tag.'),
                ),
              ),
            ),
            v.description(
              'A dictionary that maps tag names to specific builds. For details, see [Update build tags](#update-build-tags).',
            ),
            v.metadata({ examples: [{ latest: { buildId: 'z2EryhbfhgSyqj6Hn' }, beta: null }] }),
          ),
          actorStandby: v.pipe(
            v.union([
              v.lazy(
                () =>
                  Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
              ),
              v.null(),
            ]),
            v.description(
              "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
            ),
          ),
          exampleRunInput: v.pipe(
            v.union([
              v.lazy(
                () =>
                  Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesExampleRunInputAnyOf0,
              ),
              v.null(),
            ]),
            v.description(
              'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
            ),
          ),
          isDeprecated: v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the Actor is deprecated.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actors/:actorId', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/versions', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/versions',
    sValidator(
      'json',
      v.object({
        versionNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/)),
          v.description(
            'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
          ),
          v.metadata({ examples: ['1.6'] }),
        ),
        sourceType: v.pipe(
          v.lazy(
            () =>
              Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceType,
          ),
          v.description('Where the source code of the version lives.'),
        ),
        envVars: v.optional(
          v.pipe(
            v.array(
              Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostRequestBodyContentApplication1jsonSchema,
            ),
            v.description('Environment variables for the version.'),
          ),
        ),
        applyEnvVarsToBuild: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to inject the environment variables at build time.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        buildTag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The tag name to apply to a successful build of this version. Can be `null` when the version has no build tag.',
            ),
            v.metadata({ examples: ['latest'] }),
          ),
        ),
        sourceFiles: v.optional(
          v.pipe(
            v.lazy(
              () =>
                Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceFiles,
            ),
            v.description(
              "Applies when the `sourceType` is `SOURCE_FILES`. Represents the Actor's file structure as an array of files and folders.",
            ),
          ),
        ),
        gitRepoUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
            ),
          ),
        ),
        tarballUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL of the zip archive to download the source code from. Applies when the `sourceType` is `TARBALL`.',
            ),
          ),
        ),
        gitHubGistUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL of the GitHub Gist to clone the source code from. Applies when the `sourceType` is `GITHUB_GIST`.',
            ),
          ),
        ),
        actorPath: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
            v.description(
              "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. The API rejects a path when the `sourceType` is `GIT_REPO` or `GITHUB_GIST`. When omitted or `null`, the upload root is the Actor's directory. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
            ),
            v.metadata({ examples: ['actors/typescript-actor'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber',
    sValidator(
      'param',
      v.object({ versionNumber: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .delete('/v2/actors/:actorId/versions/:versionNumber', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/actors/:actorId/versions/:versionNumber/build-on-push',
    sValidator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            'The connected git account to register the push webhook through: `github-app` for the GitHub App, or the ID\nof a connected GitLab or Bitbucket integration, as returned by the [Get git provider integrations](/api/v2/integrations-git-get) endpoint.\n',
          ),
          v.metadata({ examples: ['github-app'] }),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description(
            '`true` registers the push webhook so that pushes to the repository build the version; `false` turns it off.',
          ),
          v.metadata({ examples: [true] }),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description("The name of the environment variable. Can't contain `=`."),
          v.metadata({ examples: ['MY_ENV_VAR'] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('The value of the environment variable.'),
          v.metadata({ examples: ['my-value'] }),
        ),
        isSecret: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    sValidator(
      'param',
      v.object({ envVarName: v.pipe(v.string(), v.metadata({ examples: ['MY_ENV_VAR'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    sValidator(
      'param',
      v.object({ envVarName: v.pipe(v.string(), v.metadata({ examples: ['MY_ENV_VAR'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actors/:actorId/webhooks', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/oauth-connections', (c) => { throw new Error('Not implemented') })
  .get('/v2/actors/:actorId/builds', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/builds',
    sValidator(
      'query',
      v.object({
        version: v.pipe(v.string(), v.metadata({ examples: ['0.0'] })),
        useCache: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [false] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ examples: [false], default: true }),
        ),
        betaPackages: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [true] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        tag: v.optional(v.pipe(v.string(), v.metadata({ examples: ['latest'] }))),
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
      v.partial(
        v.object({
          timeout: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [60] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [60] }),
          ),
          memory: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [256] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [256] }),
          ),
          maxItems: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [1000] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1000] }),
          ),
          maxTotalChargeUsd: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [5] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [5] }),
          ),
          restartOnError: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [false] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [false] }),
          ),
          build: v.pipe(v.string(), v.metadata({ examples: ['0.1.234'] })),
          webhooks: v.pipe(
            v.string(),
            v.metadata({ examples: ['dGhpcyBpcyBqdXN0IGV4YW1wbGUK...'] }),
          ),
          forcePermissionLevel: v.pipe(
            v.picklist(['LIMITED_PERMISSIONS', 'FULL_PERMISSIONS']),
            v.metadata({ examples: ['LIMITED_PERMISSIONS'] }),
          ),
        }),
      ),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/run-sync',
    sValidator(
      'query',
      v.partial(
        v.object({ outputRecordKey: v.pipe(v.string(), v.metadata({ examples: ['OUTPUT'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/run-sync', sValidator('json', v.object({})), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    sValidator(
      'query',
      v.partial(
        v.object({
          format: v.pipe(v.string(), v.metadata({ examples: ['json'] })),
          clean: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [false] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [false] }),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', format: 'double' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          fields: v.pipe(v.string(), v.metadata({ examples: ['myValue,myOtherValue'] })),
          outputFields: v.pipe(v.string(), v.metadata({ examples: ['title,link'] })),
          omit: v.pipe(v.string(), v.metadata({ examples: ['myValue,myOtherValue'] })),
          unwind: v.pipe(v.string(), v.metadata({ examples: ['myValue,myOtherValue'] })),
          flatten: v.pipe(v.string(), v.metadata({ examples: ['myValue'] })),
          desc: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [true] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [true] }),
          ),
          attachment: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [true] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [true] }),
          ),
          delimiter: v.pipe(v.string(), v.metadata({ examples: [';'] })),
          bom: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [false] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [false] }),
          ),
          xmlRoot: v.pipe(v.string(), v.metadata({ examples: ['items'] })),
          xmlRow: v.pipe(v.string(), v.metadata({ examples: ['item'] })),
          skipHeaderRow: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [true] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [true] }),
          ),
          skipHidden: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [false] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [false] }),
          ),
          skipEmpty: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [false] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [false] }),
          ),
          simplified: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [false] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [false] }),
          ),
          view: v.pipe(v.string(), v.metadata({ examples: ['overview'] })),
          skipFailedPages: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [false] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [false] }),
          ),
          feedTitle: v.pipe(v.string(), v.metadata({ examples: ['Latest posts from r/pasta'] })),
          feedDescription: v.pipe(v.string(), v.metadata({ examples: ['Scraped forum posts'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/validate-input',
    sValidator(
      'query',
      v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['0.1.234'] })) })),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/runs/:runId/resurrect', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/actors/:actorId/runs/last',
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.metadata({ examples: ['SUCCEEDED'] })),
          origin: v.picklist([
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
          ]),
        }),
      ),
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
      v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['beta'] })) })),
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
      v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['beta'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks',
    sValidator(
      'json',
      v.intersect([
        v.object({
          actId: v.pipe(v.string(), v.metadata({ examples: ['asADASadYvn4mBZmm'] })),
          name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my-task'] }))),
          options: v.optional(
            v.union([
              v.lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
              ),
              v.null(),
            ]),
          ),
          input: v.optional(
            v.union([
              v.lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
              ),
              v.array(
                v.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
                ),
              ),
              v.null(),
            ]),
          ),
          title: v.optional(v.nullable(v.string())),
          description: v.optional(v.nullable(v.string())),
          actorStandby: v.optional(
            v.union([
              v.lazy(
                () =>
                  Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
              ),
              v.null(),
            ]),
          ),
          publicConfig: v.optional(
            v.pipe(
              v.lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0,
              ),
              v.description(
                'Configuration that controls how the published task appears on its public landing page.\nEditing this object requires write permission to the Actor that the task belongs to.\n',
              ),
            ),
          ),
        }),
        v.pipe(
          v.any(),
          v.metadata({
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
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId',
    sValidator(
      'param',
      v.object({ actorTaskId: v.pipe(v.string(), v.metadata({ examples: ['janedoe~my-task'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId',
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['my-task'] })),
          options: v.union([
            v.partial(
              v.object({
                build: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['latest'] })),
                timeoutSecs: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [300] }),
                ),
                memoryMbytes: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [1024] }),
                ),
                maxItems: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [1000] }),
                ),
                maxTotalChargeUsd: v.pipe(v.nullable(v.number()), v.metadata({ examples: [5] })),
                restartOnError: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
                isMaxTotalChargeUsdSetByUser: v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'Whether the user explicitly set `maxTotalChargeUsd`. Returned only in schedule action `runOptions`, and only if it was provided.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                forcePermissionLevel: v.pipe(
                  v.union([
                    v.lazy(
                      () =>
                        Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
                    ),
                    v.null(),
                  ]),
                  v.description(
                    "Permission level to run the Actor with, overriding the Actor's own setting. Returned only in schedule action `runOptions`, and only if it was provided.",
                  ),
                ),
              }),
            ),
            v.null(),
          ]),
          input: v.union([
            v.pipe(
              v.looseObject({}),
              v.description(
                'The input configuration for the Actor task. This is a user-defined JSON object\nthat will be passed to the Actor when the task is run.\n',
              ),
              v.metadata({
                examples: [
                  { startUrls: [{ url: 'https://example.com' }], maxRequestsPerCrawl: 100 },
                ],
              }),
            ),
            v.array(
              v.lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
              ),
            ),
            v.null(),
          ]),
          title: v.nullable(v.string()),
          description: v.nullable(v.string()),
          actorStandby: v.union([
            v.lazy(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
            ),
            v.null(),
          ]),
          publicConfig: v.pipe(
            v.lazy(
              () =>
                Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0,
            ),
            v.description(
              "Configuration that controls how the published task appears on its public landing page.\nEditing this object requires write permission to the Actor that the task belongs to.\n\nThe fields you send are merged into the stored configuration, so you only need to include\nthe ones you're changing. To clear a field, set it to `null`. Sending `publicConfig: null`\nis rejected, so the object as a whole can't be cleared.\n",
            ),
          ),
          isPublic: v.pipe(
            v.boolean(),
            v.description(
              'Set to `true` to publish the task on its public landing page, or `false` to unpublish it.\nSending the value the task already has does nothing.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actor-tasks/:actorTaskId', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/input', (c) => { throw new Error('Not implemented') })
  .put('/v2/actor-tasks/:actorTaskId/input', sValidator('json', v.object({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/webhooks', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs', sValidator('json', v.object({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/run-sync', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/run-sync', sValidator('json', v.object({})), (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items',
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks/:actorTaskId/runs/last', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/log', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/abort', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/metamorph',
    sValidator(
      'query',
      v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['beta'] })) })),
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
      v.partial(
        v.object({
          status: v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({ type: 'array', items: { type: 'string' }, examples: [['SUCCEEDED']] }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['SUCCEEDED']] }),
          ),
          startedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-09-01T00:00:00.000Z'] }),
          ),
          startedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-09-17T23:59:59.000Z'] }),
          ),
          deployment: v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string' },
                examples: [['SINGLE_TENANT']],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['SINGLE_TENANT']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId',
    sValidator(
      'param',
      v.object({ runId: v.pipe(v.string(), v.metadata({ examples: ['3KH8gEpp4d8uQSe8T'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          waitForFinish: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [60] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [60] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-runs/:runId',
    sValidator(
      'json',
      v.intersect([
        v.partial(
          v.object({
            runId: v.pipe(v.string(), v.metadata({ examples: ['3KH8gEpp4d8uQSe8T'] })),
            statusMessage: v.pipe(v.string(), v.metadata({ examples: ['Actor has finished'] })),
            isStatusMessageTerminal: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            generalAccess: v.pipe(
              v.picklist([
                'ANYONE_WITH_ID_CAN_READ',
                'ANYONE_WITH_NAME_CAN_READ',
                'FOLLOW_USER_SETTING',
                'RESTRICTED',
              ]),
              v.description('Defines the general access level for the resource.'),
              v.metadata({ examples: ['RESTRICTED'] }),
            ),
          }),
        ),
        v.pipe(
          v.any(),
          v.metadata({
            examples: [
              {
                runId: '3KH8gEpp4d8uQSe8T',
                statusMessage: 'Actor has finished',
                isStatusMessageTerminal: true,
              },
            ],
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actor-runs/:runId', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-runs/:runId/abort',
    sValidator(
      'query',
      v.partial(
        v.object({
          gracefully: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [true] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/metamorph',
    sValidator(
      'query',
      v.object({
        targetActorId: v.pipe(v.string(), v.metadata({ examples: ['HDSasDasz78YcAPEB'] })),
        build: v.optional(v.pipe(v.string(), v.metadata({ examples: ['beta'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actor-runs/:runId/reboot', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-runs/:runId/resurrect', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-runs/:runId/charge',
    sValidator('header', v.object({ 'idempotency-key': v.string() })),
    sValidator(
      'json',
      v.object({
        eventName: v.pipe(v.string(), v.metadata({ examples: ['ANALYZE_PAGE'] })),
        count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the Server Actor request being charged, from the `X-Actor-Request-ID` header of the incoming request. Required for multi-tenant Server Actor runs, where it identifies the request the charge belongs to. Runs of single-tenant Server Actors ignore it.',
            ),
            v.metadata({ examples: ['7Hs2kQw9LxP4mN1vB'] }),
          ),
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
    sValidator(
      'param',
      v.object({ buildId: v.pipe(v.string(), v.metadata({ examples: ['soSkq9ekdmfOslopH'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          waitForFinish: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [60] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [60] }),
          ),
        }),
      ),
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
      v.object({
        connectionId: v.pipe(v.string(), v.metadata({ examples: ['kD9fm2Xp4cJq7Lw8N'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-oauth-accounts/:accountId',
    sValidator(
      'param',
      v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['Rk3mP8xQ2vN5tY7wZ'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores',
    sValidator('query', v.partial(v.object({ ownership: Paths1v21datasetsGetParameters4Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/key-value-stores',
    sValidator(
      'query',
      v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['eshop-values'] })) })),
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
      v.object({ storeId: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        exclusiveStartKey: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Ihnsp8YrvJ8102Kj'] })),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                format: 'int32',
                minimum: 1,
                maximum: 1000,
                examples: [100],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ examples: [100], default: 1000 }),
        ),
        collection: v.optional(v.pipe(v.string(), v.metadata({ examples: ['postImages'] }))),
        prefix: v.optional(v.pipe(v.string(), v.metadata({ examples: ['post-images-'] }))),
        signature: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2wTI46Bg8qWQrV7tavlPI'] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId/records',
    sValidator(
      'query',
      v.partial(
        v.object({
          collection: v.pipe(v.string(), v.metadata({ examples: ['my-collection'] })),
          prefix: v.pipe(v.string(), v.metadata({ examples: ['my-prefix/'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    sValidator(
      'param',
      v.object({ recordKey: v.pipe(v.string(), v.metadata({ examples: ['someKey'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          attachment: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [true] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          unnamed: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [true] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [true] }),
          ),
          ownership: v.pipe(
            v.picklist(['ownedByMe', 'sharedWithMe']),
            v.metadata({ examples: ['ownedByMe'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/datasets',
    sValidator(
      'query',
      v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['eshop-items'] })) })),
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
      v.object({ datasetId: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ 'content-encoding': v.picklist(['br', 'gzip', 'zstd', 'deflate', 'identity']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on('HEAD', '/v2/datasets/:datasetId/items', (c) => { throw new Error('Not implemented') })
  .get('/v2/datasets/:datasetId/statistics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues',
    sValidator('query', v.partial(v.object({ ownership: Paths1v21datasetsGetParameters4Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues',
    sValidator(
      'query',
      v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['example-com'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .put('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .post('/v2/request-queues/:queueId/requests/batch', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/request-queues/:queueId/requests/batch',
    sValidator('header', v.object({ 'content-type': v.literal('application/json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/request-queues/:queueId/requests/unlock', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues/:queueId/requests',
    sValidator(
      'query',
      v.partial(
        v.object({
          exclusiveStartId: v.pipe(v.string(), v.metadata({ examples: ['Ihnsp8YrvJ8102Kj'] })),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [100] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
          cursor: v.pipe(
            v.string(),
            v.metadata({ examples: ['eyJyZXF1ZXN0SWQiOiI2OFRqQ2RaTDNvM2hiUU0ifQ'] }),
          ),
          filter: v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', enum: ['locked', 'pending'] },
                examples: [['locked']],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['locked', 'pending'])),
            ),
            v.metadata({ examples: [['locked']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues/:queueId/requests',
    sValidator(
      'query',
      v.partial(v.object({ forefront: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/request-queues/:queueId/requests/:requestId',
    sValidator(
      'param',
      v.object({ requestId: v.pipe(v.string(), v.metadata({ examples: ['xpsmkDlspokDSmklS'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/request-queues/:queueId/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/request-queues/:queueId/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues/:queueId/head',
    sValidator(
      'param',
      v.object({ queueId: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [100] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
          clientKey: v.pipe(v.string(), v.metadata({ examples: ['client-abc'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues/:queueId/head/lock',
    sValidator(
      'query',
      v.object({
        lockSecs: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', format: 'double', examples: [60] }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [60] }),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', maximum: 25, examples: [25] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.maxValue(25),
            ),
            v.metadata({ examples: [25] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    sValidator(
      'query',
      v.partial(v.object({ forefront: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    sValidator(
      'query',
      v.partial(v.object({ forefront: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/webhooks',
    sValidator(
      'json',
      v.object({
        isAdHoc: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
        eventTypes: v.pipe(
          v.array(
            v.pipe(
              v.picklist([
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
              ]),
              v.description('Type of event that triggers the webhook.'),
            ),
          ),
          v.metadata({ examples: [['ACTOR.RUN.SUCCEEDED']] }),
        ),
        condition: v.partial(
          v.object({
            actorId: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['hksJZtadYvn4mBuin'] }),
            ),
            actorTaskId: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['asdLZtadYvn4mBZmm'] }),
            ),
            actorRunId: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['hgdKZtadYvn4mBpoi'] }),
            ),
          }),
        ),
        idempotencyKey: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['fdSJmdP3nfs7sfk3y'] })),
        ),
        ignoreSslErrors: v.optional(
          v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
        ),
        doNotRetry: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
        requestUrl: v.pipe(v.string(), v.metadata({ examples: ['http://example.com/'] })),
        payloadTemplate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['{\\n "userId": {{userId}}...'] }),
          ),
        ),
        headersTemplate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['{\\n "Authorization": "Bearer ..."}'] }),
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['this is webhook description'] })),
        ),
        shouldInterpolateStrings: v.optional(
          v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    sValidator(
      'param',
      v.object({ webhookId: v.pipe(v.string(), v.metadata({ examples: ['pVJtoTelgYUq4qJOt'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/webhooks/:webhookId',
    sValidator(
      'json',
      v.partial(
        v.object({
          isAdHoc: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
          eventTypes: v.pipe(
            v.nullable(
              v.array(
                v.lazy(
                  () =>
                    Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
                ),
              ),
            ),
            v.description(''),
            v.metadata({ examples: [['ACTOR.RUN.SUCCEEDED']] }),
          ),
          condition: v.union([
            v.lazy(
              () =>
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
            ),
            v.null(),
          ]),
          ignoreSslErrors: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
          doNotRetry: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
          requestUrl: v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.metadata({ examples: ['http://example.com/'] }),
          ),
          payloadTemplate: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['{\\n "userId": {{userId}}...'] }),
          ),
          headersTemplate: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['{\\n "Authorization": "Bearer ..."}'] }),
          ),
          description: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['this is webhook description'] }),
          ),
          shouldInterpolateStrings: v.pipe(
            v.nullable(v.boolean()),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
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
      v.object({ dispatchId: v.pipe(v.string(), v.metadata({ examples: ['Zib4xbZsmvZeK55ua'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/schedules', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/schedules',
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['my-schedule'] })),
          isEnabled: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
          isExclusive: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
          cronExpression: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['* * * * *'] })),
          timezone: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['UTC'] })),
          description: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Schedule of actor ...'] }),
          ),
          title: v.nullable(v.string()),
          notifications: v.pipe(
            v.partial(v.object({ email: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
            v.description('Notification settings for this schedule.'),
          ),
          actions: v.pipe(
            v.nullable(
              v.array(
                v.variant('type', [
                  v.object({
                    type: v.literal('RUN_ACTOR'),
                    actorId: v.pipe(v.string(), v.metadata({ examples: ['jF8GGEvbEg4Au3NLA'] })),
                    runInput: v.optional(
                      v.union([
                        v.partial(
                          v.object({
                            body: v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['{\\n   "foo": "actor"\\n}'] }),
                            ),
                            contentType: v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['application/json; charset=utf-8'] }),
                            ),
                          }),
                        ),
                        v.null(),
                      ]),
                    ),
                    runOptions: v.optional(
                      v.union([
                        v.lazy(
                          () =>
                            Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
                        ),
                        v.null(),
                      ]),
                    ),
                  }),
                  v.object({
                    type: v.literal('RUN_ACTOR_TASK'),
                    actorTaskId: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                    ),
                    input: v.optional(v.union([v.object({}), v.null()])),
                  }),
                ]),
              ),
            ),
            v.description(''),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/:scheduleId',
    sValidator(
      'param',
      v.object({ scheduleId: v.pipe(v.string(), v.metadata({ examples: ['asdLZtadYvn4mBZmm'] })) }),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [100] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double', examples: [0] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        search: v.optional(v.pipe(v.string(), v.metadata({ examples: ['web scraper'] }))),
        sortBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['popularity'] }))),
        category: v.optional(v.pipe(v.string(), v.metadata({ examples: ['AI_AND_ML'] }))),
        username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['apify'] }))),
        pricingModel: v.optional(
          v.pipe(
            v.picklist(['FREE', 'PRICE_PER_DATASET_ITEM', 'PAY_PER_EVENT']),
            v.metadata({ examples: ['FREE'] }),
          ),
        ),
        responseFormat: v.pipe(
          v.optional(v.picklist(['full', 'agent']), 'full'),
          v.metadata({ examples: ['agent'] }),
        ),
        includeUnrunnableActors: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [true] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ examples: [true], default: false }),
        ),
        includeInputSchema: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [true] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ examples: [true], default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/logs/:buildOrRunId',
    sValidator(
      'param',
      v.object({
        buildOrRunId: v.pipe(v.string(), v.metadata({ examples: ['HG7ML7M8z78YcAPE'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          stream: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [false] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [false] }),
          ),
          download: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [false] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [false] }),
          ),
          raw: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [false] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId',
    sValidator(
      'param',
      v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/users/me/usage/monthly',
    sValidator(
      'query',
      v.partial(v.object({ date: v.pipe(v.string(), v.metadata({ examples: ['2020-06-14'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/me/limits', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/users/me/limits',
    sValidator(
      'json',
      v.partial(
        v.object({
          maxMonthlyUsageUsd: v.pipe(
            v.number(),
            v.description(
              'If your platform usage in the billing period exceeds the prepaid usage, you will be charged extra. Setting this property you can update your hard limit on monthly platform usage to prevent accidental overage or to limit the extra charges.\n',
            ),
            v.metadata({ examples: [300] }),
          ),
          dataRetentionDays: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Apify securely stores your ten most recent Actor runs indefinitely, ensuring they are always accessible. Unnamed storages and other Actor runs are automatically deleted after the retention period. If you're subscribed, you can change it to keep data for longer or to limit your usage. [Lear more](https://docs.apify.com/storage#data-retention).\n",
            ),
            v.metadata({ examples: [90] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/usage/monthly',
    sValidator(
      'param',
      v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ date: v.pipe(v.string(), v.metadata({ examples: ['2020-06-14'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/limits',
    sValidator(
      'param',
      v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/users/:userId/limits',
    sValidator(
      'param',
      v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
    ),
    sValidator('json', Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/integrations/git', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/integrations/git/:providerId/create-repo',
    sValidator(
      'param',
      v.object({ providerId: v.pipe(v.string(), v.metadata({ examples: ['github-app'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        workspace: v.pipe(
          v.string(),
          v.description(
            "Where to create the repository, as the `id` of one of the provider's workspaces. On GitLab, this is the\nnumeric namespace ID.\n",
          ),
          v.metadata({ examples: ['janedoe'] }),
        ),
        repoName: v.pipe(v.string(), v.metadata({ examples: ['my-actor'] })),
        isPrivate: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        files: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  path: v.pipe(v.string(), v.metadata({ examples: ['src/main.js'] })),
                  content: v.pipe(v.string(), v.metadata({ examples: ["console.log('Hello');"] })),
                  encoding: v.pipe(
                    v.picklist(['utf-8', 'base64']),
                    v.metadata({ examples: ['utf-8'] }),
                  ),
                }),
                v.description('A file to commit into the new repository.'),
              ),
            ),
            v.description(
              "Files to commit as the initial commit. Can't be combined with `templateArchiveUrl`.",
            ),
          ),
        ),
        templateArchiveUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "URL of an Actor template archive whose files are committed as the initial commit. Can't be combined with\n`files`.\n",
            ),
            v.metadata({
              examples: [
                'https://github.com/apify/actor-templates/blob/master/dist/templates/js-start.zip?raw=true',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/git/:providerId/register-deployment-key',
    sValidator(
      'param',
      v.object({ providerId: v.pipe(v.string(), v.metadata({ examples: ['github-app'] })) }),
    ),
    sValidator(
      'json',
      v.object({
        actorId: v.pipe(
          v.string(),
          v.description('ID or `username~name` of the Actor whose deployment key to register.'),
          v.metadata({ examples: ['janedoe~my-actor'] }),
        ),
        repoName: v.pipe(
          v.string(),
          v.description(
            'URL of the repository to register the key on. Its host must match the provider.',
          ),
          v.metadata({ examples: ['https://github.com/janedoe/my-actor'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .put('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .post('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .delete('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .post('/v2/tools/encode-and-sign', sValidator('json', v.object({})), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/tools/decode-and-verify',
    sValidator(
      'json',
      v.object({
        encoded: v.pipe(
          v.string(),
          v.metadata({ examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
