import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const v2Handler = new Hono()
  .get(
    '/v2/actors',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          my: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1000] }),
          ),
          sortBy: Schema.optionalKey(
            Schema.Literals(['createdAt', 'stats.lastRunStartedAt']).annotate({
              jsonSchemaExamples: ['createdAt'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
              jsonSchemaExamples: ['instagram-scraper'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Short description of the Actor, displayed in Apify Store and Console.',
              jsonSchemaExamples: ['This scraper extracts posts and comments from Instagram.'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
              jsonSchemaExamples: ['Instagram scraper'],
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the Actor is available to users in Apify Store. A new Actor is always private. To publish it, build it first, then update it with `isPublic` set to `true`.',
              jsonSchemaExamples: [false],
            }),
          ),
          actorPermissionLevel: Schema.optionalKey(
            Schema.Literals(['LIMITED_PERMISSIONS', 'FULL_PERMISSIONS']).annotate({
              description:
                'Determines the permission level that the Actor requires to run. For details, see [Actor permissions](https://docs.apify.com/platform/actors/development/permissions).\n',
              jsonSchemaExamples: ['LIMITED_PERMISSIONS'],
            }),
          ),
          seoTitle: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
              jsonSchemaExamples: ['Free Instagram scraper'],
            }),
          ),
          seoDescription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
              jsonSchemaExamples: ['The best scraper for Instagram'],
            }),
          ),
          restartOnError: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false], jsonSchemaDeprecated: true }),
          ),
          versions: Schema.optionalKey(
            Schema.Array(
              Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema,
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
              }),
          ),
          categories: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
              jsonSchemaExamples: [['SOCIAL_MEDIA']],
            }),
          ),
          defaultRunOptions: Schema.optionalKey(
            Schema.Struct({
              build: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Which build to run. Either a build tag or a version number.',
                  jsonSchemaExamples: ['latest'],
                }),
              ),
              timeoutSecs: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Timeout in seconds. 0 if no timeout.',
                  jsonSchemaExamples: [3600],
                }),
              ),
              memoryMbytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'In MB, the amount of memory allocated to the run.',
                  jsonSchemaExamples: [2048],
                }),
              ),
              restartOnError: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({
                  description: 'Whether to automatically restart the run if it fails.',
                  jsonSchemaExamples: [false],
                }),
              ),
              maxItems: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Maximum number of items the run might produce.',
                }),
              ),
              maxTotalChargeUsd: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({
                  description:
                    'Maximum cost in USD that a pay-per-event run can charge to the user.',
                  jsonSchemaExamples: [5],
                }),
              ),
              isMaxTotalChargeUsdSetByUser: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({
                  description: 'Whether `maxTotalChargeUsd` was set explicitly by the user.',
                }),
              ),
              forcePermissionLevel: Schema.optionalKey(
                Schema.Union([
                  Schema.suspend(
                    () =>
                      Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
                  ),
                  Schema.Null,
                ]),
              ),
            }).annotate({
              description:
                'The default settings applied to an Actor run. Can be overridden elsewhere.',
            }),
          ),
          actorStandby: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                isEnabled: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Whether standby mode is enabled for the Actor.',
                  }),
                ),
                desiredRequestsPerActorRun: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'Target number of concurrent HTTP requests a single run is configured to handle.',
                  }),
                ),
                maxRequestsPerActorRun: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'Maximum number of concurrent HTTP requests that can be routed to a single run.',
                  }),
                ),
                idleTimeoutSecs: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      "In seconds, how long a run can stay idle without incoming requests before it's terminated.",
                  }),
                ),
                build: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Which build to run in standby mode. Either a build tag or a version number.',
                  }),
                ),
                memoryMbytes: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'In MB, the amount of memory allocated to the run.',
                  }),
                ),
                disableStandbyFieldsOverride: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'If `true`, prevents the standby mode configuration from being overridden elsewhere.',
                  }),
                ),
                shouldPassActorInput: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      "Whether to pass the Actor's input to the standby run. If `false`, the standby runs start with no input.",
                  }),
                ),
                tenancy: Schema.optionalKey(
                  Schema.NullOr(Schema.Literals(['SINGLE_TENANT', 'MULTI_TENANT'])).annotate({
                    description:
                      'Whether each user gets their own standby runs (`SINGLE_TENANT`) or runs are shared across users (`MULTI_TENANT`).',
                    jsonSchemaExamples: ['SINGLE_TENANT'],
                  }),
                ),
                isConsoleAuthEnabled: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      "Whether standby requests can be authenticated with an Apify Console session.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                  }),
                ),
                isTokenlessEnabled: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      "Whether standby requests can be made without an API token.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                  }),
                ),
              }),
              Schema.Null,
            ]).annotate({
              description:
                "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
            }),
          ),
          exampleRunInput: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                body: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Sample input, serialized as a string.',
                    jsonSchemaExamples: ['{ "helloWorld": 123 }'],
                  }),
                ),
                contentType: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'MIME type of `body`.',
                    jsonSchemaExamples: ['application/json; charset=utf-8'],
                  }),
                ),
              }),
              Schema.Null,
            ]).annotate({
              description:
                'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
            }),
          ),
          isDeprecated: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the Actor is deprecated.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actorId: Schema.String.annotate({
            jsonSchemaExamples: ['compass~google-maps-extractor'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
              jsonSchemaExamples: ['instagram-scraper'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Short description of the Actor, displayed in Apify Store and Console.',
              jsonSchemaExamples: ['This scraper extracts posts and comments from Instagram.'],
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the Actor is available to users in Apify Store. If `false`, the Actor is private and only visible to you.',
              jsonSchemaExamples: [false],
            }),
          ),
          actorPermissionLevel: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
            ),
          ),
          seoTitle: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
              jsonSchemaExamples: ['Free Instagram scraper'],
            }),
          ),
          seoDescription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
              jsonSchemaExamples: ['The best scraper for Instagram'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
              jsonSchemaExamples: ['Instagram scraper'],
            }),
          ),
          restartOnError: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false], jsonSchemaDeprecated: true }),
          ),
          versions: Schema.optionalKey(
            Schema.Array(
              Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema,
            )
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
              }),
          ),
          pricingInfos: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Struct({
                  ...Schema.Struct({
                    apifyMarginPercentage: Schema.Number.annotate({
                      description:
                        "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                      jsonSchemaExamples: [0.2],
                    }),
                    createdAt: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'When this pricing info record has been created' }),
                    startedAt: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'Since when is this pricing info record effective for a given Actor',
                    }),
                    notifiedAboutFutureChangeAt: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    notifiedAboutChangeAt: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    notifiedAboutRentalToPpePriceChangeAt: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    reasonForChange: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    isPriceChangeNotificationSuppressed: Schema.optionalKey(Schema.Boolean),
                    forceContainsSignificantPriceChange: Schema.optionalKey(Schema.Boolean),
                  }).fields,
                  ...Schema.Struct({
                    pricingModel: Schema.Literal('PAY_PER_EVENT'),
                    pricingPerEvent: Schema.Struct({
                      actorChargeEvents: Schema.optionalKey(
                        Schema.Record(
                          Schema.String,
                          Schema.Struct({
                            eventTitle: Schema.String.annotate({
                              description: 'Human-readable title shown to users in the billing UI.',
                            }),
                            eventDescription: Schema.String.annotate({
                              description:
                                'Human-readable description of what triggers this event.',
                            }),
                            eventPriceUsd: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'Flat price per event in USD. Present only for non-tiered events. Mutually exclusive with `eventTieredPricingUsd`.\n',
                              }),
                            ),
                            eventTieredPricingUsd: Schema.optionalKey(
                              Schema.Record(
                                Schema.String,
                                Schema.Struct({
                                  tieredEventPriceUsd: Schema.Number.annotate({
                                    description: 'Price per event in USD for this tier.',
                                  }),
                                }).annotate({
                                  description: "A single tier's price-per-event entry.",
                                }),
                              ).annotate({
                                description:
                                  "Tiered price-per-event pricing for a single charge event, keyed by subscription tier (e.g. `FREE`, `BRONZE`,\n`SILVER`, `GOLD`, `PLATINUM`, `DIAMOND`). The actual price applied is resolved from the user's tier.\n",
                              }),
                            ),
                            isPrimaryEvent: Schema.optionalKey(
                              Schema.NullOr(Schema.Boolean).annotate({
                                description:
                                  "Whether this event is the Actor's primary chargeable event.",
                              }),
                            ),
                            isOneTimeEvent: Schema.optionalKey(
                              Schema.NullOr(Schema.Boolean).annotate({
                                description:
                                  'Whether this event can only be charged once per Actor run.',
                              }),
                            ),
                          }).annotate({
                            description:
                              'Definition of a single chargeable event for a pay-per-event Actor. Each event is either flat-priced\n(`eventPriceUsd` is set) or tier-priced (`eventTieredPricingUsd` is set); the two are mutually exclusive.\n',
                          }),
                        ),
                      ),
                    }),
                    minimalMaxTotalChargeUsd: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                    isPPEPlatformUsagePaidByUser: Schema.optionalKey(
                      Schema.NullOr(Schema.Boolean).annotate({
                        description:
                          'If `true`, the platform usage of the run is charged to the user running the Actor, in addition to the event prices.',
                        jsonSchemaExamples: [false],
                      }),
                    ),
                  }).fields,
                }),
                (() => {
                  const M0 = Schema.suspend(
                    () =>
                      Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                  )
                  const M1 = Schema.Struct({
                    pricingModel: Schema.Literal('PRICE_PER_DATASET_ITEM'),
                    unitName: Schema.String.annotate({
                      description: 'Name of the unit that is being charged',
                    }),
                    pricePerUnitUsd: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Price per unit in USD. Mutually exclusive with `tieredPricing` - exactly one of the two is present\non a pricing record.\n',
                      }),
                    ),
                    tieredPricing: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          tieredPricePerUnitUsd: Schema.Number.annotate({
                            description: 'Price per unit in USD for this tier.',
                          }),
                        }).annotate({
                          description: "A single tier's price-per-dataset-item entry.",
                        }),
                      ).annotate({
                        description:
                          "Tiered price-per-dataset-item pricing, keyed by subscription tier (e.g. `FREE`, `BRONZE`, `SILVER`, `GOLD`,\n`PLATINUM`, `DIAMOND`). The actual price applied to a run is resolved from the user's tier.\n",
                      }),
                    ),
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
                (() => {
                  const M0 = Schema.suspend(
                    () =>
                      Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                  )
                  const M1 = Schema.Struct({
                    pricingModel: Schema.Literal('FLAT_PRICE_PER_MONTH'),
                    trialMinutes: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Number of minutes a user could run the Actor for free before having to rent it. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                    }),
                    pricePerUnitUsd: Schema.Number.annotate({
                      description:
                        'Monthly flat price in USD. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                    }),
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })().annotate({
                  description: 'Rental pricing model, which is no longer supported.',
                  jsonSchemaDeprecated: true,
                }),
                (() => {
                  const M0 = Schema.suspend(
                    () =>
                      Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                  )
                  const M1 = Schema.Struct({ pricingModel: Schema.Literal('FREE') })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ]),
            ).annotate({
              description:
                "The Actor's pricing records. You can't add the `FLAT_PRICE_PER_MONTH` or `PRICE_PER_DATASET_ITEM` records, because these pricing models are no longer supported.",
            }),
          ),
          categories: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
              jsonSchemaExamples: [['SOCIAL_MEDIA']],
            }),
          ),
          defaultRunOptions: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                () =>
                  Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesDefaultRunOptions,
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The default settings applied to an Actor run. Can be overridden by the user.',
            }),
          ),
          taggedBuilds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.NullOr(
                  Schema.Struct({
                    buildId: Schema.String.annotate({
                      description: 'The ID of the build to assign to the tag.',
                    }),
                  }),
                ).annotate({ description: 'The name of the build tag.' }),
              ),
            ).annotate({
              description:
                'A dictionary that maps tag names to specific builds. For details, see [Update build tags](#update-build-tags).',
              jsonSchemaExamples: [{ latest: { buildId: 'z2EryhbfhgSyqj6Hn' }, beta: null }],
            }),
          ),
          actorStandby: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                () =>
                  Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
              ),
              Schema.Null,
            ]).annotate({
              description:
                "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
            }),
          ),
          exampleRunInput: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                () =>
                  Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesExampleRunInputAnyOf0,
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
            }),
          ),
          isDeprecated: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the Actor is deprecated.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.String.check(
            Schema.isPattern(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/),
          ).annotate({
            description:
              'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
            jsonSchemaExamples: ['1.6'],
          }),
          sourceType: Schema.suspend(
            () =>
              Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceType,
          ).annotate({ description: 'Where the source code of the version lives.' }),
          envVars: Schema.optionalKey(
            Schema.Array(
              Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostRequestBodyContentApplication1jsonSchema,
            ).annotate({ description: 'Environment variables for the version.' }),
          ),
          applyEnvVarsToBuild: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to inject the environment variables at build time.',
              jsonSchemaExamples: [false],
            }),
          ),
          buildTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The tag name to apply to a successful build of this version. Can be `null` when the version has no build tag.',
              jsonSchemaExamples: ['latest'],
            }),
          ),
          sourceFiles: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceFiles,
            ).annotate({
              description:
                "Applies when the `sourceType` is `SOURCE_FILES`. Represents the Actor's file structure as an array of files and folders.",
            }),
          ),
          gitRepoUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
            }),
          ),
          tarballUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of the zip archive to download the source code from. Applies when the `sourceType` is `TARBALL`.',
            }),
          ),
          gitHubGistUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of the GitHub Gist to clone the source code from. Applies when the `sourceType` is `GITHUB_GIST`.',
            }),
          ),
          actorPath: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description:
                "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. The API rejects a path when the `sourceType` is `GIT_REPO` or `GITHUB_GIST`. When omitted or `null`, the upload root is the Actor's directory. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
              jsonSchemaExamples: ['actors/typescript-actor'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ versionNumber: Schema.String.annotate({ jsonSchemaExamples: ['0.1'] }) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({
            description:
              'The connected git account to register the push webhook through: `github-app` for the GitHub App, or the ID\nof a connected GitLab or Bitbucket integration, as returned by the [Get git provider integrations](/api/v2/integrations-git-get) endpoint.\n',
            jsonSchemaExamples: ['github-app'],
          }),
          enabled: Schema.Boolean.annotate({
            description:
              '`true` registers the push webhook so that pushes to the repository build the version; `false` turns it off.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actors/:actorId/versions/:versionNumber/env-vars', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: "The name of the environment variable. Can't contain `=`.",
            jsonSchemaExamples: ['MY_ENV_VAR'],
          }),
          value: Schema.String.annotate({
            description: 'The value of the environment variable.',
            jsonSchemaExamples: ['my-value'],
          }),
          isSecret: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          envVarName: Schema.String.annotate({ jsonSchemaExamples: ['MY_ENV_VAR'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', (c) => { throw new Error('Not implemented') })
  .post('/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          envVarName: Schema.String.annotate({ jsonSchemaExamples: ['MY_ENV_VAR'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.String.annotate({ jsonSchemaExamples: ['0.0'] }),
          useCache: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ jsonSchemaExamples: [false] }),
          betaPackages: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['latest'] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [60] }),
          ),
          memory: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [256] }),
          ),
          maxItems: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1000] }),
          ),
          maxTotalChargeUsd: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [5] }),
          ),
          restartOnError: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.1.234'] })),
          webhooks: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['dGhpcyBpcyBqdXN0IGV4YW1wbGUK...'] }),
          ),
          forcePermissionLevel: Schema.optionalKey(
            Schema.Literals(['LIMITED_PERMISSIONS', 'FULL_PERMISSIONS']).annotate({
              jsonSchemaExamples: ['LIMITED_PERMISSIONS'],
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/run-sync',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputRecordKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['OUTPUT'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/run-sync',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['json'] })),
          clean: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          limit: Schema.optionalKey(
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
          fields: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['myValue,myOtherValue'] }),
          ),
          outputFields: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['title,link'] }),
          ),
          omit: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['myValue,myOtherValue'] }),
          ),
          unwind: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['myValue,myOtherValue'] }),
          ),
          flatten: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['myValue'] })),
          desc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          attachment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          delimiter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [';'] })),
          bom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          xmlRoot: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['items'] })),
          xmlRow: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['item'] })),
          skipHeaderRow: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          skipHidden: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          skipEmpty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          simplified: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          view: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['overview'] })),
          skipFailedPages: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          feedTitle: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Latest posts from r/pasta'] }),
          ),
          feedDescription: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Scraped forum posts'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/validate-input',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.1.234'] })),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actors/:actorId/runs/:runId/resurrect', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/actors/:actorId/runs/last',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SUCCEEDED'] })),
          origin: Schema.optionalKey(
            Schema.Literals([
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
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beta'] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beta'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actId: Schema.String.annotate({ jsonSchemaExamples: ['asADASadYvn4mBZmm'] }),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my-task'] })),
          options: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                () =>
                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
              ),
              Schema.Null,
            ]),
          ),
          input: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                () =>
                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
              ),
              Schema.Array(
                Schema.suspend(
                  () =>
                    Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
                ),
              ),
              Schema.Null,
            ]),
          ),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          actorStandby: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                () =>
                  Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
              ),
              Schema.Null,
            ]),
          ),
          publicConfig: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0,
            ).annotate({
              description:
                'Configuration that controls how the published task appears on its public landing page.\nEditing this object requires write permission to the Actor that the task belongs to.\n',
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                jsonSchemaExamples: [
                  {
                    actId: 'asADASadYvn4mBZmm',
                    name: 'my-task',
                    options: { build: 'latest', timeoutSecs: 300, memoryMbytes: 128 },
                    input: { hello: 'world' },
                  },
                ],
              }),
            )(input),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actorTaskId: Schema.String.annotate({ jsonSchemaExamples: ['janedoe~my-task'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my-task'] })),
          options: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                build: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['latest'] }),
                ),
                timeoutSecs: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [300],
                  }),
                ),
                memoryMbytes: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [1024],
                  }),
                ),
                maxItems: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    jsonSchemaExamples: [1000],
                  }),
                ),
                maxTotalChargeUsd: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [5] }),
                ),
                restartOnError: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
                ),
                isMaxTotalChargeUsdSetByUser: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'Whether the user explicitly set `maxTotalChargeUsd`. Returned only in schedule action `runOptions`, and only if it was provided.',
                    jsonSchemaExamples: [true],
                  }),
                ),
                forcePermissionLevel: Schema.optionalKey(
                  Schema.Union([
                    Schema.suspend(
                      () =>
                        Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
                    ),
                    Schema.Null,
                  ]).annotate({
                    description:
                      "Permission level to run the Actor with, overriding the Actor's own setting. Returned only in schedule action `runOptions`, and only if it was provided.",
                  }),
                ),
              }),
              Schema.Null,
            ]),
          ),
          input: Schema.optionalKey(
            Schema.Union([
              Schema.Record(Schema.String, Schema.Unknown).annotate({
                description:
                  'The input configuration for the Actor task. This is a user-defined JSON object\nthat will be passed to the Actor when the task is run.\n',
                jsonSchemaExamples: [
                  { startUrls: [{ url: 'https://example.com' }], maxRequestsPerCrawl: 100 },
                ],
              }),
              Schema.Array(
                Schema.suspend(
                  () =>
                    Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
                ),
              ),
              Schema.Null,
            ]),
          ),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          actorStandby: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                () =>
                  Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
              ),
              Schema.Null,
            ]),
          ),
          publicConfig: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0,
            ).annotate({
              description:
                "Configuration that controls how the published task appears on its public landing page.\nEditing this object requires write permission to the Actor that the task belongs to.\n\nThe fields you send are merged into the stored configuration, so you only need to include\nthe ones you're changing. To clear a field, set it to `null`. Sending `publicConfig: null`\nis rejected, so the object as a whole can't be cleared.\n",
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to `true` to publish the task on its public landing page, or `false` to unpublish it.\nSending the value the task already has does nothing.\n',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actor-tasks/:actorTaskId', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/input', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/actor-tasks/:actorTaskId/input',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks/:actorTaskId/webhooks', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/runs',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks/:actorTaskId/run-sync', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/run-sync',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actor-tasks/:actorTaskId/runs/last', (c) => { throw new Error('Not implemented') })
  .get('/v2/actor-tasks/:actorTaskId/runs/last/log', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-tasks/:actorTaskId/runs/last/abort', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/metamorph',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beta'] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['SUCCEEDED']] }),
          ),
          startedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-09-01T00:00:00.000Z'] }),
          ),
          startedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-09-17T23:59:59.000Z'] }),
          ),
          deployment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ jsonSchemaExamples: [['SINGLE_TENANT']] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runId: Schema.String.annotate({ jsonSchemaExamples: ['3KH8gEpp4d8uQSe8T'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          waitForFinish: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [60] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3KH8gEpp4d8uQSe8T'] }),
          ),
          statusMessage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Actor has finished'] }),
          ),
          isStatusMessageTerminal: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          generalAccess: Schema.optionalKey(
            Schema.Literals([
              'ANYONE_WITH_ID_CAN_READ',
              'ANYONE_WITH_NAME_CAN_READ',
              'FOLLOW_USER_SETTING',
              'RESTRICTED',
            ]).annotate({
              description: 'Defines the general access level for the resource.',
              jsonSchemaExamples: ['RESTRICTED'],
            }),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Unknown.annotate({
                jsonSchemaExamples: [
                  {
                    runId: '3KH8gEpp4d8uQSe8T',
                    statusMessage: 'Actor has finished',
                    isStatusMessageTerminal: true,
                  },
                ],
              }),
            )(input),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/actor-runs/:runId', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-runs/:runId/abort',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gracefully: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          targetActorId: Schema.String.annotate({ jsonSchemaExamples: ['HDSasDasz78YcAPEB'] }),
          build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beta'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/actor-runs/:runId/reboot', (c) => { throw new Error('Not implemented') })
  .post('/v2/actor-runs/:runId/resurrect', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/actor-runs/:runId/charge',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'idempotency-key': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventName: Schema.String.annotate({ jsonSchemaExamples: ['ANALYZE_PAGE'] }),
          count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the Server Actor request being charged, from the `X-Actor-Request-ID` header of the incoming request. Required for multi-tenant Server Actor runs, where it identifies the request the charge belongs to. Runs of single-tenant Server Actors ignore it.',
              jsonSchemaExamples: ['7Hs2kQw9LxP4mN1vB'],
            }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildId: Schema.String.annotate({ jsonSchemaExamples: ['soSkq9ekdmfOslopH'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          waitForFinish: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [60] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String.annotate({ jsonSchemaExamples: ['kD9fm2Xp4cJq7Lw8N'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-oauth-accounts/:accountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ jsonSchemaExamples: ['Rk3mP8xQ2vN5tY7wZ'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownership: Schema.optionalKey(Paths1v21datasetsGetParameters4Schema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/key-value-stores',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eshop-values'] }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exclusiveStartKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Ihnsp8YrvJ8102Kj'] }),
          ),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000)))
            .annotate({ jsonSchemaExamples: [100] }),
          collection: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['postImages'] }),
          ),
          prefix: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['post-images-'] }),
          ),
          signature: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2wTI46Bg8qWQrV7tavlPI'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId/records',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my-collection'] }),
          ),
          prefix: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my-prefix/'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ recordKey: Schema.String.annotate({ jsonSchemaExamples: ['someKey'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unnamed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          ownership: Schema.optionalKey(
            Schema.Literals(['ownedByMe', 'sharedWithMe']).annotate({
              jsonSchemaExamples: ['ownedByMe'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['eshop-items'] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-encoding': Schema.optionalKey(
            Schema.Literals(['br', 'gzip', 'zstd', 'deflate', 'identity']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on('HEAD', '/v2/datasets/:datasetId/items', (c) => { throw new Error('Not implemented') })
  .get('/v2/datasets/:datasetId/statistics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownership: Schema.optionalKey(Paths1v21datasetsGetParameters4Schema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['example-com'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .put('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/request-queues/:queueId', (c) => { throw new Error('Not implemented') })
  .post('/v2/request-queues/:queueId/requests/batch', (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/request-queues/:queueId/requests/batch',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'content-type': Schema.Literal('application/json') }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/request-queues/:queueId/requests/unlock', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues/:queueId/requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exclusiveStartId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Ihnsp8YrvJ8102Kj'] }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [100] }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['eyJyZXF1ZXN0SWQiOiI2OFRqQ2RaTDNvM2hiUU0ifQ'],
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['locked', 'pending']))),
            ).annotate({ jsonSchemaExamples: [['locked']] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forefront: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/request-queues/:queueId/requests/:requestId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String.annotate({ jsonSchemaExamples: ['xpsmkDlspokDSmklS'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2/request-queues/:queueId/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .delete('/v2/request-queues/:queueId/requests/:requestId', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/request-queues/:queueId/head',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueId: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [100] }),
          ),
          clientKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client-abc'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues/:queueId/head/lock',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lockSecs: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [60] }),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isLessThanOrEqualTo(25))
              .annotate({ jsonSchemaExamples: [25] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forefront: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forefront: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/webhooks',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isAdHoc: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
          ),
          eventTypes: Schema.Array(
            Schema.Literals([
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
            ]).annotate({ description: 'Type of event that triggers the webhook.' }),
          ).annotate({ jsonSchemaExamples: [['ACTOR.RUN.SUCCEEDED']] }),
          condition: Schema.Struct({
            actorId: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['hksJZtadYvn4mBuin'] }),
            ),
            actorTaskId: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['asdLZtadYvn4mBZmm'] }),
            ),
            actorRunId: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['hgdKZtadYvn4mBpoi'] }),
            ),
          }),
          idempotencyKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['fdSJmdP3nfs7sfk3y'] }),
          ),
          ignoreSslErrors: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
          ),
          doNotRetry: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
          ),
          requestUrl: Schema.String.annotate({ jsonSchemaExamples: ['http://example.com/'] }),
          payloadTemplate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['{\\n "userId": {{userId}}...'],
            }),
          ),
          headersTemplate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['{\\n "Authorization": "Bearer ..."}'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['this is webhook description'],
            }),
          ),
          shouldInterpolateStrings: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String.annotate({ jsonSchemaExamples: ['pVJtoTelgYUq4qJOt'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/webhooks/:webhookId',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isAdHoc: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
          ),
          eventTypes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.suspend(
                  () =>
                    Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
                ),
              ),
            ).annotate({ description: '', jsonSchemaExamples: [['ACTOR.RUN.SUCCEEDED']] }),
          ),
          condition: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                () =>
                  Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
              ),
              Schema.Null,
            ]),
          ),
          ignoreSslErrors: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
          ),
          doNotRetry: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
          ),
          requestUrl: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ jsonSchemaExamples: ['http://example.com/'] }),
          ),
          payloadTemplate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['{\\n "userId": {{userId}}...'],
            }),
          ),
          headersTemplate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['{\\n "Authorization": "Bearer ..."}'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['this is webhook description'],
            }),
          ),
          shouldInterpolateStrings: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dispatchId: Schema.String.annotate({ jsonSchemaExamples: ['Zib4xbZsmvZeK55ua'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/schedules', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/schedules',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['my-schedule'] }),
          ),
          isEnabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          isExclusive: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          cronExpression: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['* * * * *'] }),
          ),
          timezone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['UTC'] }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Schedule of actor ...'],
            }),
          ),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          notifications: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            }).annotate({ description: 'Notification settings for this schedule.' }),
          ),
          actions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    type: Schema.Literal('RUN_ACTOR'),
                    actorId: Schema.String.annotate({ jsonSchemaExamples: ['jF8GGEvbEg4Au3NLA'] }),
                    runInput: Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          body: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              jsonSchemaExamples: ['{\\n   "foo": "actor"\\n}'],
                            }),
                          ),
                          contentType: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              jsonSchemaExamples: ['application/json; charset=utf-8'],
                            }),
                          ),
                        }),
                        Schema.Null,
                      ]),
                    ),
                    runOptions: Schema.optionalKey(
                      Schema.Union([
                        Schema.suspend(
                          () =>
                            Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
                        ),
                        Schema.Null,
                      ]),
                    ),
                  }),
                  Schema.Struct({
                    type: Schema.Literal('RUN_ACTOR_TASK'),
                    actorTaskId: Schema.String.annotate({
                      jsonSchemaExamples: ['jF8GGEvbEg4Au3NLA'],
                    }),
                    input: Schema.optionalKey(Schema.Union([Schema.Struct({}), Schema.Null])),
                  }),
                ]),
              ),
            ).annotate({ description: '' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scheduleId: Schema.String.annotate({ jsonSchemaExamples: ['asdLZtadYvn4mBZmm'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/schedules/:scheduleId',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Paths1v21schedulesPostRequestBodyContentApplication1jsonSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/schedules/:scheduleId', (c) => { throw new Error('Not implemented') })
  .post('/v2/schedules/:scheduleId/invoke', (c) => { throw new Error('Not implemented') })
  .get('/v2/schedules/:scheduleId/log', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/store',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [100] }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [0] }),
          ),
          search: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['web scraper'] }),
          ),
          sortBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['popularity'] }),
          ),
          category: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['AI_AND_ML'] }),
          ),
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['apify'] })),
          pricingModel: Schema.optionalKey(
            Schema.Literals(['FREE', 'PRICE_PER_DATASET_ITEM', 'PAY_PER_EVENT']).annotate({
              jsonSchemaExamples: ['FREE'],
            }),
          ),
          responseFormat: Schema.Literals(['full', 'agent'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('full')))
            .annotate({ jsonSchemaExamples: ['agent'] }),
          includeUnrunnableActors: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [true] }),
          includeInputSchema: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/logs/:buildOrRunId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildOrRunId: Schema.String.annotate({ jsonSchemaExamples: ['HG7ML7M8z78YcAPE'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stream: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          download: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          raw: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: ['HGzIk8z78YcAPEB'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/users/me/usage/monthly',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2020-06-14'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/me/limits', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/users/me/limits',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxMonthlyUsageUsd: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'If your platform usage in the billing period exceeds the prepaid usage, you will be charged extra. Setting this property you can update your hard limit on monthly platform usage to prevent accidental overage or to limit the extra charges.\n',
              jsonSchemaExamples: [300],
            }),
          ),
          dataRetentionDays: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Apify securely stores your ten most recent Actor runs indefinitely, ensuring they are always accessible. Unnamed storages and other Actor runs are automatically deleted after the retention period. If you're subscribed, you can change it to keep data for longer or to limit your usage. [Lear more](https://docs.apify.com/storage#data-retention).\n",
              jsonSchemaExamples: [90],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: ['HGzIk8z78YcAPEB'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2020-06-14'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/limits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: ['HGzIk8z78YcAPEB'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/users/:userId/limits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: ['HGzIk8z78YcAPEB'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/integrations/git', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/integrations/git/:providerId/create-repo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({ jsonSchemaExamples: ['github-app'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String.annotate({
            description:
              "Where to create the repository, as the `id` of one of the provider's workspaces. On GitLab, this is the\nnumeric namespace ID.\n",
            jsonSchemaExamples: ['janedoe'],
          }),
          repoName: Schema.String.annotate({ jsonSchemaExamples: ['my-actor'] }),
          isPrivate: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          files: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                path: Schema.String.annotate({ jsonSchemaExamples: ['src/main.js'] }),
                content: Schema.String.annotate({ jsonSchemaExamples: ["console.log('Hello');"] }),
                encoding: Schema.Literals(['utf-8', 'base64']).annotate({
                  jsonSchemaExamples: ['utf-8'],
                }),
              }).annotate({ description: 'A file to commit into the new repository.' }),
            ).annotate({
              description:
                "Files to commit as the initial commit. Can't be combined with `templateArchiveUrl`.",
            }),
          ),
          templateArchiveUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "URL of an Actor template archive whose files are committed as the initial commit. Can't be combined with\n`files`.\n",
              jsonSchemaExamples: [
                'https://github.com/apify/actor-templates/blob/master/dist/templates/js-start.zip?raw=true',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/git/:providerId/register-deployment-key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({ jsonSchemaExamples: ['github-app'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actorId: Schema.String.annotate({
            description: 'ID or `username~name` of the Actor whose deployment key to register.',
            jsonSchemaExamples: ['janedoe~my-actor'],
          }),
          repoName: Schema.String.annotate({
            description:
              'URL of the repository to register the key on. Its host must match the provider.',
            jsonSchemaExamples: ['https://github.com/janedoe/my-actor'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .put('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .post('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .delete('/v2/browser-info', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/tools/encode-and-sign',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tools/decode-and-verify',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded: Schema.String.annotate({
            jsonSchemaExamples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
