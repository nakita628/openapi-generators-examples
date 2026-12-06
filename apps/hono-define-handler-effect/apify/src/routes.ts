import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const HttpBearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Bearer token provided in the `Authorization` header (e.g., `Authorization: Bearer your_token`—recommended). For details, see the [`Authorization` header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Authorization) on MDN.\n\nUse your API token to authenticate requests. You can create one on the [Integrations page](https://console.apify.com/settings/integrations) in Apify Console. The Console shows the token only once, right after you create or rotate it, so copy it and store it somewhere safe. This method is more secure than query parameters, as headers are not logged in browser history or server logs.\n\n:::danger Security\n\nDo not share your API token (or account password) with untrusted parties.\n\n:::\n\n_When is authentication required?_\n- _Required_ for private Actors, tasks, or resources (e.g., builds of private Actors).\n- _Required_ when using named formats for IDs (e.g., `username~store-name` for stores or `username~queue-name` for queues).\n- _Optional_ for public Actors or resources (e.g., builds of public Actors can be queried without a token).\n\nFor more information, see our [integrations documentation](https://docs.apify.com/platform/integrations).',
}
export const ApiKeySecurityScheme = {
  type: 'apiKey',
  name: 'token',
  in: 'query',
  description:
    'API token provided as a query parameter (e.g., `?token=your_token`—less secure).\n\nUse your API token to authenticate requests. You can create one on the [Integrations page](https://console.apify.com/settings/integrations) in Apify Console. The Console shows the token only once, right after you create or rotate it, so copy it and store it somewhere safe.\n\n:::danger Security\n\nDo not share your API token (or account password) with untrusted parties.\n\n:::\n\n_When is authentication required?_\n- _Required_ for private Actors, tasks, or resources (e.g., builds of private Actors).\n- _Required_ when using named formats for IDs (e.g., `username~store-name` for stores or `username~queue-name` for queues).\n- _Optional_ for public Actors or resources (e.g., builds of public Actors can be queried without a token).\n\nFor more information, see our [integrations documentation](https://docs.apify.com/platform/integrations).',
}

export const getV2ActorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ jsonSchemaExamples: ['br9CKmk457'] }),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-10-29T07:34:24.202Z'] }),
              modifiedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-10-30T07:34:24.202Z'] }),
              name: Schema.String.annotate({ jsonSchemaExamples: ['MyAct'] }),
              username: Schema.String.annotate({ jsonSchemaExamples: ['janedoe'] }),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Hello World Example'] }),
              ),
              stats: Schema.optionalKey(
                Schema.Union([
                  Schema.suspend(
                    () =>
                      Paths1v21actorsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStats,
                  ),
                  Schema.Null,
                ]),
              ),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }),
  ),
})

export const postV2ActorsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema)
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
              description: 'Maximum cost in USD that a pay-per-event run can charge to the user.',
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
          description: 'The default settings applied to an Actor run. Can be overridden elsewhere.',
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
        Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether the Actor is deprecated.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        id: Schema.String.annotate({
          description: 'The ID of the Actor.',
          jsonSchemaExamples: ['zdc3Pyhyz3m8vjDeM'],
        }),
        userId: Schema.String.annotate({
          description: 'The ID of the user who owns the Actor.',
          jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'],
        }),
        name: Schema.String.annotate({
          description: 'The name of the Actor.',
          jsonSchemaExamples: ['google-search-extractor'],
        }),
        username: Schema.String.annotate({
          description: 'The username of the Actor owner.',
          jsonSchemaExamples: ['compass'],
        }),
        description: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Short description of the Actor, displayed in Apify Store and Console.',
            jsonSchemaExamples: ['Extract data from hundreds of places fast.'],
          }),
        ),
        restartOnError: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            jsonSchemaExamples: [false],
            jsonSchemaDeprecated: true,
          }),
        ),
        isPublic: Schema.Boolean.annotate({
          description: 'Whether the Actor is available to users in Apify Store.',
          jsonSchemaExamples: [false],
        }),
        actorPermissionLevel: Schema.optionalKey(
          Schema.suspend(
            () =>
              Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
          ),
        ),
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The date and time the Actor was created. Follows the ISO 8601 format.',
          jsonSchemaExamples: ['2019-07-08T11:27:57.401Z'],
        }),
        modifiedAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time the Actor was last modified. Follows the ISO 8601 format.',
          jsonSchemaExamples: ['2019-07-08T14:01:05.546Z'],
        }),
        stats: Schema.Struct({
          totalBuilds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of builds of the Actor.',
              jsonSchemaExamples: [9],
            }),
          ),
          totalRuns: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of runs of the Actor.',
              jsonSchemaExamples: [16],
            }),
          ),
          totalUsers: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of Actor users, including its owner.',
              jsonSchemaExamples: [6],
            }),
          ),
          totalUsers7Days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of active users of the Actor in the last 7 days.',
              jsonSchemaExamples: [2],
            }),
          ),
          totalUsers30Days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of active users of the Actor in the last 30 days.',
              jsonSchemaExamples: [6],
            }),
          ),
          totalUsers90Days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of active users of the Actor in the last 90 days.',
              jsonSchemaExamples: [6],
            }),
          ),
          totalMetamorphs: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The total number of times a run of another Actor was [metamorphed](https://docs.apify.com/platform/actors/development/programming-interface/metamorph) into this Actor.',
              jsonSchemaExamples: [2],
            }),
          ),
          lastRunStartedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time the most recent run of the Actor started.',
              jsonSchemaExamples: ['2019-07-08T14:01:05.546Z'],
            }),
          ),
          actorReviewCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of reviews the Actor has received in Apify Store.',
              jsonSchemaExamples: [69],
            }),
          ),
          actorReviewRating: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The average rating of the Actor in Apify Store.',
              jsonSchemaExamples: [4.7],
            }),
          ),
          bookmarkCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of users who bookmarked the Actor in Apify Store.',
              jsonSchemaExamples: [1269],
            }),
          ),
          publicActorRunStats30Days: Schema.optionalKey(
            Schema.Struct({
              ABORTED: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of runs that were aborted.',
                  jsonSchemaExamples: [2542],
                }),
              ),
              FAILED: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of runs that failed.',
                  jsonSchemaExamples: [1234],
                }),
              ),
              SUCCEEDED: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of runs that succeeded.',
                  jsonSchemaExamples: [732805],
                }),
              ),
              'TIMED-OUT': Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of runs that timed out.',
                  jsonSchemaExamples: [12556],
                }),
              ),
              TOTAL: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The total number of runs.',
                  jsonSchemaExamples: [749137],
                }),
              ),
            }).annotate({
              description:
                "Run status counts from the last 30 days. Only for public Actors.\nExcludes runs started by the Actor's owner.\n",
            }),
          ),
        }).annotate({ description: 'Usage statistics and Apify Store metrics for the Actor.' }),
        versions: Schema.Array(
          Schema.suspend(
            () =>
              Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchemaPropertiesData,
          ),
        ).annotate({
          description:
            "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
        }),
        pricingInfos: Schema.optionalKey(
          Schema.Array(
            Schema.suspend(
              () =>
                Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItems,
            ),
          ).annotate({ description: "The Actor's pricing records, including past ones." }),
        ),
        defaultRunOptions: Schema.suspend(
          () =>
            Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesDefaultRunOptions,
        ),
        exampleRunInput: Schema.optionalKey(
          Schema.Union([
            Schema.suspend(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesExampleRunInputAnyOf0,
            ),
            Schema.Null,
          ]),
        ),
        isDeprecated: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether the Actor is deprecated.',
            jsonSchemaExamples: [false],
          }),
        ),
        deploymentKey: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The Actor's public SSH key, used as a deployment key for private Git repositories. Returned only by the get Actor endpoint.",
            jsonSchemaExamples: ['ssh-rsa AAAA ...'],
          }),
        ),
        title: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Human-readable name of the Actor, displayed in Apify Store and Console.',
            jsonSchemaExamples: ['Google Search Extractor'],
          }),
        ),
        taggedBuilds: Schema.optionalKey(
          Schema.Union([
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.Struct({
                  buildId: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The ID of the build associated with this tag.',
                      jsonSchemaExamples: ['z2EryhbfhgSyqj6Hn'],
                    }),
                  ),
                  buildNumber: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
                        ),
                      ),
                    ).annotate({
                      description:
                        'The build number/version string. Can be `null` for legacy builds that lack a valid build number.',
                      jsonSchemaExamples: ['0.0.2'],
                    }),
                  ),
                  buildNumberInt: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The build number encoded as a single integer.',
                      jsonSchemaExamples: [42],
                    }),
                  ),
                  finishedAt: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({
                      description: 'The timestamp when the build finished.',
                      jsonSchemaExamples: ['2019-06-10T11:15:49.286Z'],
                    }),
                  ),
                }).annotate({ description: 'Information about a tagged build.' }),
                Schema.Null,
              ]),
            ).annotate({
              description:
                'A dictionary mapping build tag names (e.g., "latest", "beta") to their build information.',
              jsonSchemaExamples: [
                {
                  latest: {
                    buildId: 'z2EryhbfhgSyqj6Hn',
                    buildNumber: '0.0.2',
                    finishedAt: '2019-06-10T11:15:49.286Z',
                  },
                  beta: {
                    buildId: 'abc123def456',
                    buildNumber: '1.0.5',
                    finishedAt: '2019-07-15T14:30:00.000Z',
                  },
                },
              ],
            }),
            Schema.Null,
          ]),
        ),
        actorStandby: Schema.optionalKey(
          Schema.Union([
            Schema.suspend(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
            ),
            Schema.Null,
          ]),
        ),
        readmeSummary: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "An AI-generated Markdown summary of the Actor's README, optimized for search and AI agents. Contains an overview and a list of use cases. Generated only for public Actors.",
          }),
        ),
        seoTitle: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console.",
            jsonSchemaExamples: ['Web Scraper'],
          }),
        ),
        seoDescription: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Description of the Actor to display by search engines such as Google.',
            jsonSchemaExamples: [
              'Crawls websites using Chrome and extracts data from pages using JavaScript.',
            ],
          }),
        ),
        pictureUrl: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "URL of the Actor's icon, displayed on the Actor's page in Apify Store and Console.",
            jsonSchemaExamples: [
              'https://apify-image-uploads-prod.s3.amazonaws.com/.../actor-picture.png',
            ],
          }),
        ),
        standbyUrl: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "URL for sending requests to the Actor in Standby mode.\n`null` if the Standby mode isn't enabled.\n",
            jsonSchemaExamples: ['https://jane35--my-actor.apify.actor'],
          }),
        ),
        notice: Schema.optionalKey(
          Schema.NullOr(
            Schema.Literals(['NONE', 'RESIDENTIAL_PROXY_REQUIRED', 'UNDER_MAINTENANCE']),
          ).annotate({
            description:
              "A warning displayed on the Actor's page in Apify Store and Console. Can be set by the Actor's developer or automatically by Apify's quality checks.",
            jsonSchemaExamples: ['UNDER_MAINTENANCE'],
          }),
        ),
        categories: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description:
              "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
            jsonSchemaExamples: [['DEVELOPER_TOOLS', 'OPEN_SOURCE']],
          }),
        ),
        isCritical: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the Actor is maintained by Apify.',
            jsonSchemaExamples: [false],
          }),
        ),
        isGeneric: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the Actor is intended for developers. Set by Apify.',
            jsonSchemaExamples: [false],
          }),
        ),
        isSourceCodeHidden: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(true)),
        ).annotate({
          description: "Whether the Actor's source files are hidden on its detail page.",
          jsonSchemaExamples: [true],
        }),
        hasNoDataset: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the Actor stores results in a dataset. Set by Apify.',
            jsonSchemaExamples: [false],
          }),
        ),
      }),
    }).annotate({ description: 'Response containing Actor data.' }),
  ),
})

export const getV2ActorsActorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      actorId: Schema.String.annotate({ jsonSchemaExamples: ['compass~google-maps-extractor'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Paths1v21actorsPostResponses201ContentApplication1jsonSchema),
})

export const putV2ActorsActorIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
        Schema.Array(Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema)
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
                  description: 'Since when is this pricing info record effective for a given Actor',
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
                          description: 'Human-readable description of what triggers this event.',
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
                            }).annotate({ description: "A single tier's price-per-event entry." }),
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
                    }).annotate({ description: "A single tier's price-per-dataset-item entry." }),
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
        Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether the Actor is deprecated.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Paths1v21actorsPostResponses201ContentApplication1jsonSchema),
})

export const deleteV2ActorsActorIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
})

export const getV2ActorsActorIdVersionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        total: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
        items: Schema.Array(
          Schema.suspend(
            () =>
              Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchemaPropertiesData,
          ),
        ).annotate({ description: '' }),
      }),
    }),
  ),
})

export const postV2ActorsActorIdVersionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        versionNumber: Schema.String.check(
          Schema.isPattern(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/),
        ).annotate({
          description:
            'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
          jsonSchemaExamples: ['0.0'],
        }),
        sourceType: Schema.Union([
          Schema.suspend(
            () =>
              Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesActVersionPropertiesSourceType,
          ),
          Schema.Null,
        ]).annotate({ description: 'Where the source code of the version lives.' }),
        envVars: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.suspend(
                () =>
                  Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchemaPropertiesData,
              ),
            ),
            Schema.Null,
          ]).annotate({ description: 'Environment variables for the version.' }),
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
          Schema.NullOr(Schema.String).annotate({
            description:
              'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
          }),
        ),
        tarballUrl: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'URL to download the source code from as a zip archive. Applies when the `sourceType` is `TARBALL`.',
          }),
        ),
        gitHubGistUrl: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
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
              "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. When absent or `null`, the upload root is the Actor's directory. On a `TARBALL` version, only users with write access to the Actor get it. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
            jsonSchemaExamples: ['actors/typescript-actor'],
          }),
        ),
        githubWebhookId: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'ID of the GitHub webhook that triggers a build on push. Present when build on push is enabled for a GitHub repository.',
          }),
        ),
        gitlabWebhookId: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'ID of the GitLab webhook that triggers a build on push. Present when build on push is enabled for a GitLab repository.',
          }),
        ),
        bitbucketWebhookId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'ID of the Bitbucket webhook that triggers a build on push. Present when build on push is enabled for a Bitbucket repository.',
          }),
        ),
      }),
    }),
  ),
})

export const getV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ versionNumber: Schema.String.annotate({ jsonSchemaExamples: ['0.1'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const putV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({})

export const postV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({})

export const deleteV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
})

export const putV2ActorsActorIdVersionsVersionNumberBuildOnPushHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
})

export const getV2ActorsActorIdVersionsVersionNumberEnvVarsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        total: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
        items: Schema.Array(
          Schema.suspend(
            () =>
              Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchemaPropertiesData,
          ),
        ).annotate({ description: '' }),
      }),
    }),
  ),
})

export const postV2ActorsActorIdVersionsVersionNumberEnvVarsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        name: Schema.String.annotate({
          description: 'The name of the environment variable.',
          jsonSchemaExamples: ['MY_ENV_VAR'],
        }),
        value: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The value of the environment variable. If `isSecret` is `true`, this value isn't returned by the API.",
            jsonSchemaExamples: ['my-value'],
          }),
        ),
        isSecret: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
            jsonSchemaExamples: [false],
          }),
        ),
        valueHash: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A short hash of the secret value, to detect value changes. Returned only for secret environment variables, in place of `value`.',
            jsonSchemaExamples: ['a1b2c3'],
          }),
        ),
      }),
    }),
  ),
})

export const getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ envVarName: Schema.String.annotate({ jsonSchemaExamples: ['MY_ENV_VAR'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const putV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({})

export const postV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({})

export const deleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ envVarName: Schema.String.annotate({ jsonSchemaExamples: ['MY_ENV_VAR'] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
})

export const getV2ActorsActorIdWebhooksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          items: Schema.Array(
            Schema.suspend(
              () =>
                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
            ),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
        description:
          'Paginated list of webhooks with all their fields, including `payloadTemplate`.',
      }),
    }),
  ),
})

export const getV2ActorsActorIdOauthConnectionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        total: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        items: Schema.Array(
          Schema.Struct({
            _id: Schema.String.annotate({ jsonSchemaExamples: ['kD9fm2Xp4cJq7Lw8N'] }),
            actorId: Schema.String.annotate({ jsonSchemaExamples: ['zdc3Pyhyz3m8vjDeM'] }),
            oAuthProviderType: Schema.Literals(['CUSTOM', 'GOOGLE']).annotate({
              jsonSchemaExamples: ['GOOGLE'],
            }),
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-28T10:00:00.000Z'] }),
            modifiedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-28T10:00:00.000Z'] }),
            credentials: Schema.optionalKey(
              Schema.Struct({
                clientId: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['1234567890-abc.apps.googleusercontent.com'],
                  }),
                ),
                scope: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['https://www.googleapis.com/auth/drive.file'],
                  }),
                ),
                label: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Display name of a `CUSTOM` provider.',
                    jsonSchemaExamples: ['My OAuth app'],
                  }),
                ),
                imageUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Logo URL of a `CUSTOM` provider.',
                    jsonSchemaExamples: ['https://example.com/logo.png'],
                  }),
                ),
              }).annotate({
                description: "The public part of the connection's OAuth client configuration.",
              }),
            ),
          }).annotate({
            description:
              'An OAuth connection configured on an Actor. Secret credentials are never returned.',
          }),
        ),
      }),
    }),
  ),
})

export const getV2ActorsActorIdBuildsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Paths1v21actorBuildsGetResponses200ContentApplication1jsonSchema,
  ),
})

export const postV2ActorsActorIdBuildsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        id: Schema.String.annotate({ jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'] }),
        actId: Schema.String.annotate({ jsonSchemaExamples: ['janedoe~my-actor'] }),
        userId: Schema.String.annotate({ jsonSchemaExamples: ['klmdEpoiojmdEMlk3'] }),
        startedAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2019-11-30T07:34:24.202Z'] }),
        finishedAt: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ jsonSchemaExamples: ['2019-12-12T09:30:12.202Z'] }),
        ),
        status: Schema.Literals([
          'READY',
          'RUNNING',
          'SUCCEEDED',
          'FAILED',
          'TIMING-OUT',
          'TIMED-OUT',
          'ABORTING',
          'ABORTED',
        ]).annotate({ description: 'Status of an Actor job (run or build).' }),
        meta: Schema.Struct({
          origin: Paths1v21actors1ActorId1runs1lastGetParameters2Schema,
          clientIp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'IP address of the client that started the build.',
              jsonSchemaExamples: ['172.234.12.34'],
            }),
          ),
          userAgent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User agent of the client that started the build. Returned only to the Actor owner.',
              jsonSchemaExamples: ['Mozilla/5.0 (iPad)'],
            }),
          ),
          githubActionsRunUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of the GitHub Actions run that started the build. Present only for builds started from CI.',
              jsonSchemaExamples: ['https://github.com/apify/my-actor/actions/runs/123456789'],
            }),
          ),
          actorRunId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the Actor run that started the build. Returned only to the Actor owner.',
              jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'],
            }),
          ),
          webhookDispatchId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the webhook dispatch that started the build. Returned only to the Actor owner.',
              jsonSchemaExamples: ['Zib4xbZsmvZeK55ua'],
            }),
          ),
        }),
        stats: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              durationMillis: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
              ),
              runTimeSecs: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [45.718] }),
              ),
              computeUnits: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [0.0126994444444444] }),
              ),
              imageSizeBytes: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [975770223],
                }),
              ),
            }),
            Schema.Null,
          ]),
        ),
        options: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              useCache: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
              ),
              betaPackages: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
              ),
              memoryMbytes: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [1024],
                }),
              ),
              diskMbytes: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [2048],
                }),
              ),
              tag: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The tag passed when starting the build. Present only when the `tag` parameter was used.',
                  jsonSchemaExamples: ['latest'],
                }),
              ),
              debug: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({
                  description: 'Whether this is a debug build. Present only on debug builds.',
                }),
              ),
            }),
            Schema.Null,
          ]),
        ),
        usage: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              ACTOR_COMPUTE_UNITS: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.08] }),
              ),
            }),
            Schema.Null,
          ]),
        ),
        usageTotalUsd: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description:
              'Total cost in USD for this build. Requires authentication token to access.',
            jsonSchemaExamples: [0.02],
          }),
        ),
        usageUsd: Schema.optionalKey(
          Schema.Union([
            Schema.suspend(
              () =>
                Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesUsageAnyOf0,
            ),
            Schema.Null,
          ]).annotate({
            description:
              'Platform usage costs breakdown in USD for this build. Requires authentication token to access.',
          }),
        ),
        inputSchema: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['{\\n  "title": "Schema for ... }'],
            jsonSchemaDeprecated: true,
          }),
        ),
        readme: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['# Magic Actor\\nThis Actor is magic.'],
            jsonSchemaDeprecated: true,
          }),
        ),
        changelog: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['# Changelog\\n## 0.1.1\\n- Initial release'],
            jsonSchemaDeprecated: true,
          }),
        ),
        exitCode: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Exit code of the build process. Set when the build finishes.',
            jsonSchemaExamples: [0],
          }),
        ),
        gitCommitId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'ID of the Git commit the build was created from. Present only for builds from a Git repository.',
            jsonSchemaExamples: ['5f1d2b3c4a5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a'],
          }),
        ),
        gitBranchName: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Name of the Git branch the build was created from. Present only for builds from a Git repository.',
            jsonSchemaExamples: ['main'],
          }),
        ),
        createdByOrganizationMemberUserId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'ID of the organization member who started the build. Present only for builds started in an organization account.',
            jsonSchemaExamples: ['klmdEpoiojmdEMlk3'],
          }),
        ),
        buildNumber: Schema.String.check(
          Schema.isPattern(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/),
        ).annotate({ jsonSchemaExamples: ['0.1.1'] }),
        imageDigest: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Digest of the built Docker image manifest, without the `sha256:` prefix. Compare digests of two builds to find out whether their image contents differ. `null` if the digest is not available.',
            jsonSchemaExamples: [
              '1b2f1e8c0d5a4c7f9e3b6a2d8c4e0f7a5b9d3c1e6f8a2b4d0c7e9f1a3b5d7c9e',
            ],
          }),
        ),
        actVersion: Schema.optionalKey(
          Schema.Struct({
            sourceType: Schema.optionalKey(
              Schema.Literals([
                'SOURCE_FILES',
                'GIT_REPO',
                'TARBALL',
                'GITHUB_GIST',
                'SOURCE_CODE',
              ]),
            ),
            buildTag: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The build tag of the Actor version this build was created from. Can be `null` when the version has no build tag, in which case the build is tagged on success only if the `tag` parameter was passed when starting it.',
                jsonSchemaExamples: ['experimental'],
              }),
            ),
            versionNumber: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/),
              ).annotate({ jsonSchemaExamples: ['0.0'] }),
            ),
            gitRepoUrl: Schema.optionalKey(
              Schema.String.annotate({
                description: 'URL of the git repository, present when sourceType is GIT_REPO.',
                jsonSchemaExamples: [
                  'https://github.com/apifytech/actor-crawler.git#experimental:web-scraper',
                ],
              }),
            ),
            sourceFiles: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  format: Schema.optionalKey(
                    Schema.Literals(['BASE64', 'TEXT']).annotate({
                      description:
                        "Format of the file's content, `TEXT` for plain text and `BASE64` for encoded content.",
                      jsonSchemaExamples: ['TEXT'],
                    }),
                  ),
                  content: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'The contents of the file. Interpreted based on the value of `format`.',
                      jsonSchemaExamples: ["console.log('This is the main.js file');"],
                    }),
                  ),
                  name: Schema.String.annotate({
                    description: "The path of the file relative to the Actor's root directory.",
                    jsonSchemaExamples: ['src/main.js'],
                  }),
                }).annotate({
                  description: "Represents a single file in the Actor's source code.",
                }),
              ).annotate({
                description: 'Inline source files, present when sourceType is SOURCE_FILES.',
              }),
            ),
            gitHubGistUrl: Schema.optionalKey(
              Schema.String.annotate({
                description: 'URL of the GitHub Gist, present when sourceType is GITHUB_GIST.',
                jsonSchemaExamples: [
                  'https://gist.github.com/jancurn/2dd8fa0dd5bf9ea2b4d5a6e0f6a0e8c5',
                ],
              }),
            ),
            tarballUrl: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'URL of the tarball or ZIP file, present when sourceType is TARBALL. Returned only to the Actor owner.',
                jsonSchemaExamples: ['https://example.com/my-actor.zip'],
              }),
            ),
            actorPath: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  "The Actor's directory inside the uploaded source, present when the version sets it. Applies when sourceType is SOURCE_FILES or TARBALL. On a TARBALL version, only users with write access to the Actor get it.",
                jsonSchemaExamples: ['actors/typescript-actor'],
              }),
            ),
          }).annotate({
            description: 'Snapshot of the Actor version that this build was created from.',
          }),
        ),
        actorDefinition: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              actorSpecification: Schema.optionalKey(
                Schema.Literal(1).annotate({
                  description:
                    'The Actor specification version that this Actor follows. This property must be set to 1.',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the Actor.' }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The human-readable display title of the Actor, shown in Apify Console and Apify Store.',
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'The description of the Actor.' }),
              ),
              version: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^[0-9]+(\.[0-9]+)+$/)).annotate({
                  description:
                    'The version of the Actor, typically a dot-separated sequence of numbers (e.g., `0.1`, `1.0`, or `0.0.1`).',
                }),
              ),
              buildTag: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The tag name to be applied to a successful build of the Actor. Defaults to 'latest' if not specified.",
                }),
              ),
              meta: Schema.optionalKey(
                Schema.Struct({
                  templateId: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The ID of the template from which the Actor was created.',
                    }),
                  ),
                  generatedBy: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The tool or model that generated the Actor.',
                    }),
                  ),
                }).annotate({ description: 'Additional information about the Actor.' }),
              ),
              environmentVariables: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.String).annotate({
                  description:
                    'A map of environment variables to be used during local development and deployment.',
                }),
              ),
              dockerfile: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path to the Dockerfile used for building the Actor on the platform, relative to the `.actor/` directory.',
                }),
              ),
              dockerContextDir: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path to the directory used as the Docker context when building the Actor, relative to the `.actor/` directory.',
                }),
              ),
              readme: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The path to the README file for the Actor, relative to the `.actor/` directory.',
                }),
              ),
              input: Schema.optionalKey(
                Schema.NullOr(Schema.Struct({})).annotate({
                  description:
                    'The input schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/input-schema)',
                }),
              ),
              output: Schema.optionalKey(
                Schema.NullOr(Schema.Struct({})).annotate({
                  description:
                    'The output schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/output-schema)',
                }),
              ),
              changelog: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The path to the CHANGELOG file displayed in the Actor's information tab, relative to the `.actor/` directory.",
                }),
              ),
              storages: Schema.optionalKey(
                Schema.Struct({
                  dataset: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description:
                        'Defines the schema of items in your dataset, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/dataset-schema)',
                    }),
                  ),
                  datasets: Schema.optionalKey(
                    Schema.Record(Schema.String, Schema.Struct({})).annotate({
                      description:
                        "Maps dataset aliases to the schemas of the Actor's datasets, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/dataset-schema/multiple-datasets)",
                    }),
                  ),
                  keyValueStore: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description:
                        "Defines the schema of the Actor's default key-value store, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/key-value-store-schema)",
                    }),
                  ),
                }),
              ),
              defaultMemoryMbytes: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    jsonSchemaExamples: ['get(input', 'startUrls.length', '1) * 1024'],
                  }),
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1024] }),
                ]).annotate({
                  description:
                    'Specifies the default amount of memory in megabytes to be used when the Actor is started. Can be an integer or a [dynamic memory expression](/actors/development/actor-definition/dynamic-actor-memory).',
                }),
              ),
              minMemoryMbytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(128)).annotate({
                  description:
                    'Specifies the minimum amount of memory in megabytes required by the Actor.',
                }),
              ),
              maxMemoryMbytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(128)).annotate({
                  description:
                    'Specifies the maximum amount of memory in megabytes required by the Actor.',
                }),
              ),
              usesStandbyMode: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Specifies whether Standby mode is enabled for the Actor.',
                }),
              ),
              webServerSchema: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'The OpenAPI v3 specification of the web server running in the Actor, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/web-server-schema)',
                }),
              ),
              webServerMcpPath: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The HTTP path where the Actor's web server exposes its MCP (Model Context Protocol) server, for example `/mcp`.",
                }),
              ),
            }).annotate({
              description:
                'The definition of the Actor, the full specification of this field can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/actor-json)',
            }),
            Schema.Null,
          ]),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            id: 'HG7ML7M8z78YcAPEB',
            actId: 'janedoe~my-actor',
            userId: 'klmdEpoiojmdEMlk3',
            startedAt: '2019-11-30T07:34:24.202Z',
            finishedAt: '2019-12-12T09:30:12.202Z',
            status: 'SUCCEEDED',
            meta: { origin: 'WEB', clientIp: '172.234.12.34', userAgent: 'Mozilla/5.0 (iPad)' },
            stats: {
              durationMillis: 1000,
              runTimeSecs: 45.718,
              computeUnits: 0.012699444444444444,
            },
            options: { useCache: false, betaPackages: false, memoryMbytes: 1024, diskMbytes: 2048 },
            usage: { ACTOR_COMPUTE_UNITS: 0.08 },
            usageTotalUsd: 0.02,
            usageUsd: { ACTOR_COMPUTE_UNITS: 0.02 },
            inputSchema: '{\\n  "title": "Schema for ..."}',
            readme: '# Magic Actor\\nThis Actor is magic.',
            buildNumber: '0.1.1',
            imageDigest: '1b2f1e8c0d5a4c7f9e3b6a2d8c4e0f7a5b9d3c1e6f8a2b4d0c7e9f1a3b5d7c9e',
            actorDefinition: {
              actorSpecification: 1,
              name: 'example-actor',
              version: '1.0',
              buildTag: 'latest',
              environmentVariables: { DEBUG_MODE: 'false' },
              input: {
                type: 'object',
                properties: {
                  prompt: {
                    type: 'string',
                    description: 'The text prompt to generate completions for.',
                  },
                  maxTokens: {
                    type: 'integer',
                    description: 'The maximum number of tokens to generate.',
                  },
                },
                required: ['prompt'],
              },
              storages: {
                dataset: {
                  type: 'object',
                  $schema: 'http://json-schema.org/draft-07/schema#',
                  properties: {
                    id: {
                      type: 'string',
                      description: 'Unique identifier for the generated text.',
                    },
                    text: {
                      type: 'string',
                      description: 'The generated text output from the model.',
                    },
                  },
                  required: ['id', 'text'],
                },
              },
              minMemoryMbytes: 512,
              maxMemoryMbytes: 2048,
              usesStandbyMode: false,
            },
          },
        ],
      }),
    }).annotate({ description: 'Response containing Actor build data.' }),
  ),
})

export const getV2ActorsActorIdBuildsDefaultHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const getV2ActorsActorIdBuildsBuildIdOpenapiJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'A standard OpenAPI 3.x JSON document.' }),
  ),
})

export const getV2ActorsActorIdBuildsBuildIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const postV2ActorsActorIdBuildsBuildIdAbortHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const getV2ActorsActorIdRunsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          items: Schema.Array(
            Schema.suspend(
              () =>
                Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
            ),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }),
  ),
})

export const postV2ActorsActorIdRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
  ),
})

export const getV2ActorsActorIdRunSyncHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputRecordKey: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['OUTPUT'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV2ActorsActorIdRunSyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV2ActorsActorIdRunSyncGetDatasetItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postV2ActorsActorIdRunSyncGetDatasetItemsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const postV2ActorsActorIdValidateInputHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.1.234'] })),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      valid: Schema.Boolean.annotate({
        description:
          'Always `true`. The endpoint responds with `200` only when the input\npasses validation. Invalid input returns a `400` error.\n',
      }),
    }),
  ),
})

export const postV2ActorsActorIdRunsRunIdResurrectHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
  ),
})

export const getV2ActorsActorIdRunsLastDatasetHandler = defineHandler({})

export const putV2ActorsActorIdRunsLastDatasetHandler = defineHandler({})

export const deleteV2ActorsActorIdRunsLastDatasetHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastDatasetItemsHandler = defineHandler({})

export const postV2ActorsActorIdRunsLastDatasetItemsHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastDatasetStatisticsHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastKeyValueStoreHandler = defineHandler({})

export const putV2ActorsActorIdRunsLastKeyValueStoreHandler = defineHandler({})

export const deleteV2ActorsActorIdRunsLastKeyValueStoreHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastKeyValueStoreKeysHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastKeyValueStoreRecordsHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler = defineHandler({})

export const putV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler = defineHandler({})

export const postV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler = defineHandler({})

export const deleteV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastRequestQueueHandler = defineHandler({})

export const putV2ActorsActorIdRunsLastRequestQueueHandler = defineHandler({})

export const deleteV2ActorsActorIdRunsLastRequestQueueHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastRequestQueueRequestsHandler = defineHandler({})

export const postV2ActorsActorIdRunsLastRequestQueueRequestsHandler = defineHandler({})

export const postV2ActorsActorIdRunsLastRequestQueueRequestsBatchHandler = defineHandler({})

export const deleteV2ActorsActorIdRunsLastRequestQueueRequestsBatchHandler = defineHandler({})

export const postV2ActorsActorIdRunsLastRequestQueueRequestsUnlockHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdHandler = defineHandler({})

export const putV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdHandler = defineHandler({})

export const deleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdHandler = defineHandler({})

export const putV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockHandler = defineHandler({})

export const deleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockHandler = defineHandler(
  {},
)

export const getV2ActorsActorIdRunsLastRequestQueueHeadHandler = defineHandler({})

export const postV2ActorsActorIdRunsLastRequestQueueHeadLockHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastLogHandler = defineHandler({})

export const postV2ActorsActorIdRunsLastAbortHandler = defineHandler({})

export const postV2ActorsActorIdRunsLastMetamorphHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beta'] })),
    }),
  ),
})

export const postV2ActorsActorIdRunsLastRebootHandler = defineHandler({})

export const getV2ActorsActorIdRunsRunIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
  ),
})

export const postV2ActorsActorIdRunsRunIdAbortHandler = defineHandler({})

export const postV2ActorsActorIdRunsRunIdMetamorphHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beta'] })),
    }),
  ),
})

export const getV2ActorTasksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ jsonSchemaExamples: ['zdc3Pyhyz3m8vjDeM'] }),
              userId: Schema.String.annotate({ jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'] }),
              actId: Schema.String.annotate({ jsonSchemaExamples: ['asADASadYvn4mBZmm'] }),
              actName: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['my-actor'] }),
              ),
              name: Schema.String.annotate({ jsonSchemaExamples: ['my-task'] }),
              title: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['My task'] }),
              ),
              username: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['janedoe'] }),
              ),
              actUsername: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['janedoe'] }),
              ),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2018-10-26T07:23:14.855Z'] }),
              modifiedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2018-10-26T13:30:49.578Z'] }),
              stats: Schema.optionalKey(
                Schema.Union([
                  Schema.suspend(
                    () =>
                      Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesStatsAnyOf0,
                  ),
                  Schema.Null,
                ]),
              ),
              isPublic: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
                  jsonSchemaExamples: [false],
                }),
              ),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }),
  ),
})

export const postV2ActorTasksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.suspend(
        () =>
          Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
      ),
    }).annotate({
      description: 'Response containing Actor task data.',
      jsonSchemaExamples: [
        {
          data: {
            id: 'zdc3Pyhyz3m8vjDeM',
            userId: 'wRsJZtadYvn4mBZmm',
            actId: 'asADASadYvn4mBZmm',
            name: 'my-task',
            username: 'janedoe',
            createdAt: '2018-10-26T07:23:14.855Z',
            modifiedAt: '2018-10-26T13:30:49.578Z',
            removedAt: null,
            stats: { totalRuns: 15 },
            options: { build: 'latest', timeoutSecs: 300, memoryMbytes: 128 },
            input: { hello: 'world' },
          },
        },
      ],
    }),
  ),
})

export const getV2ActorTasksActorTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      actorTaskId: Schema.String.annotate({ jsonSchemaExamples: ['janedoe~my-task'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        id: Schema.String.annotate({ jsonSchemaExamples: ['zdc3Pyhyz3m8vjDeM'] }),
        userId: Schema.String.annotate({ jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'] }),
        actId: Schema.String.annotate({ jsonSchemaExamples: ['asADASadYvn4mBZmm'] }),
        name: Schema.String.annotate({ jsonSchemaExamples: ['my-task'] }),
        nameLowerCase: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Task name in lowercase.',
            jsonSchemaExamples: ['my-task'],
          }),
        ),
        username: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['janedoe'] }),
        ),
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2018-10-26T07:23:14.855Z'] }),
        modifiedAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2018-10-26T13:30:49.578Z'] }),
        removedAt: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        stats: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              totalRuns: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [15] }),
              ),
              lastRunStartedAt: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({
                  description:
                    "Time when the last run of the task started. In the task list, it's `null` if the task has no runs. In a single task, it's omitted if the task has no runs.",
                  jsonSchemaExamples: ['2019-11-30T07:34:24.202Z'],
                }),
              ),
            }),
            Schema.Null,
          ]),
        ),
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
        standbyUrl: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
        ),
        isPublic: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
            jsonSchemaExamples: [false],
          }),
        ),
        publicConfig: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              publishedAt: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({
                  description:
                    "Time when the task was published, or `null` if the task isn't published.\nThis field is server-controlled. To publish or unpublish a task, use the\n[Update Actor task](/api/v2/actor-task-put) endpoint and set `isPublic`.\n",
                  jsonSchemaExamples: ['2025-06-16T09:20:45.777Z'],
                  readOnly: true,
                }),
              ),
              seoTitle: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 60, {
                      expected: 'a string of at most 60 characters',
                    }),
                  ),
                ).annotate({
                  description:
                    'Name of the Actor task to display by search engines such as Google. Defaults to the task\ntitle. At most 60 characters.\n',
                  jsonSchemaExamples: ['Scrape data from a website'],
                }),
              ),
              seoDescription: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 160, {
                      expected: 'a string of at most 160 characters',
                    }),
                  ),
                ).annotate({
                  description:
                    'Description of the Actor task to display by search engines such as Google. Defaults to the\ntask description. At most 160 characters.\n',
                }),
              ),
              inputSchemaFields: Schema.optionalKey(
                Schema.NullOr(Schema.Array(Schema.String)).annotate({
                  description: 'Names of the task input fields displayed on the public task page.',
                }),
              ),
              datasetName: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "Name of the dataset from the Actor's dataset schema whose results are displayed. When\n`null`, the Actor's default dataset is used. That is, the only dataset the Actor declares,\nor the one named `default` when it declares several.\n",
                }),
              ),
              datasetView: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "Key of the dataset view from the Actor's dataset schema used to display results. Must be\none of the views declared on the resolved dataset. You can't publish a task without it.\n",
                }),
              ),
              categorization: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'ID of the use-case category of the task.',
                }),
              ),
              highlightedFields: Schema.optionalKey(
                Schema.NullOr(Schema.Array(Schema.String)).annotate({
                  description: 'Names of the dataset fields highlighted on the public task page.',
                }),
              ),
              faq: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Array(Schema.Struct({ question: Schema.String, answer: Schema.String })),
                ).annotate({
                  description: 'Frequently asked questions displayed on the public task page.',
                }),
              ),
            }).annotate({
              description:
                "Public-facing configuration of a published task, used by the task's public landing page.\nThe task's publication state is determined by `publishedAt` - a task is published when\n`publishedAt` is set and unpublished when it is `null`.\n",
            }),
            Schema.Null,
          ]),
        ),
      }),
    }),
  ),
})

export const putV2ActorTasksActorTaskIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.suspend(
        () =>
          Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
      ),
    }),
  ),
})

export const deleteV2ActorTasksActorTaskIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV2ActorTasksActorTaskIdInputHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putV2ActorTasksActorTaskIdInputHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV2ActorTasksActorTaskIdWebhooksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ jsonSchemaExamples: ['YiKoxjkaS9gjGTqhF'] }),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-12-12T07:34:14.202Z'] }),
              modifiedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-12-13T08:36:13.202Z'] }),
              userId: Schema.String.annotate({ jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'] }),
              isAdHoc: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
              ),
              isEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ),
              actionType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of action the webhook performs: `HTTP_REQUEST`, `SLACK_MESSAGE`, `GOOGLE_MAIL`, `GOOGLE_DRIVE` or `GITHUB_ISSUE`.',
                  jsonSchemaExamples: ['HTTP_REQUEST'],
                }),
              ),
              isApifyIntegration: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
              ),
              shouldInterpolateStrings: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
              ),
              eventTypes: Schema.Array(
                Schema.suspend(
                  () =>
                    Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
                ),
              ).annotate({ jsonSchemaExamples: [['ACTOR.RUN.SUCCEEDED']] }),
              condition: Schema.suspend(
                () =>
                  Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
              ),
              ignoreSslErrors: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              doNotRetry: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
              ),
              requestUrl: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({
                  description:
                    'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                  jsonSchemaExamples: ['http://example.com/'],
                }),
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
              title: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['Notify on failure'],
                }),
              ),
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['this is webhook description'],
                }),
              ),
              slackMessage: Schema.optionalKey(
                Schema.Struct({
                  userIntegrationId: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['kLcd8Z4dzXN1z3QzS'] }),
                  ),
                  channelId: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['C01234ABCDE'] }),
                  ),
                  messageTemplate: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Actor run {{resource.id}} finished.'],
                    }),
                  ),
                }).annotate({
                  description:
                    'Slack message configuration. Present only when `actionType` is `SLACK_MESSAGE`.',
                }),
              ),
              googleMail: Schema.optionalKey(
                Schema.Struct({
                  userIntegrationId: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['kLcd8Z4dzXN1z3QzS'] }),
                  ),
                  emailTo: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      jsonSchemaExamples: [['bob@example.com']],
                    }),
                  ),
                  subject: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Actor run finished'] }),
                  ),
                  body: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Actor run {{resource.id}} finished.'],
                    }),
                  ),
                  attachmentFormat: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['csv'] }),
                  ),
                  attachmentTransformation: Schema.optionalKey(
                    Schema.suspend(
                      () =>
                        Paths1v21webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrivePropertiesTransformation,
                    ),
                  ),
                }).annotate({
                  description:
                    'Gmail email configuration. Present only when `actionType` is `GOOGLE_MAIL`.',
                }),
              ),
              googleDrive: Schema.optionalKey(
                Schema.Struct({
                  userIntegrationId: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['kLcd8Z4dzXN1z3QzS'] }),
                  ),
                  filename: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['results'] }),
                  ),
                  format: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['json'] }),
                  ),
                  transformation: Schema.optionalKey(
                    Schema.Struct({
                      fields: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          jsonSchemaExamples: [['title', 'url']],
                        }),
                      ),
                      omit: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['html']] }),
                      ),
                    }).annotate({
                      description: 'Selects which dataset item fields are included in the output.',
                    }),
                  ),
                }).annotate({
                  description:
                    'Google Drive upload configuration. Present only when `actionType` is `GOOGLE_DRIVE`.',
                }),
              ),
              githubIssue: Schema.optionalKey(
                Schema.Struct({
                  userIntegrationId: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['kLcd8Z4dzXN1z3QzS'] }),
                  ),
                  repository: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['apify/apify-docs'] }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Actor run failed'] }),
                  ),
                  body: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Actor run {{resource.id}} failed.'],
                    }),
                  ),
                }).annotate({
                  description:
                    'GitHub issue configuration. Present only when `actionType` is `GITHUB_ISSUE`.',
                }),
              ),
              lastDispatch: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    status: Schema.suspend(
                      () =>
                        Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
                    ),
                    finishedAt: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({ jsonSchemaExamples: ['2019-12-13T08:36:13.202Z'] }),
                    ),
                    removedAt: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({ jsonSchemaExamples: [null] }),
                    ),
                  }),
                  Schema.Null,
                ]),
              ),
              stats: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    totalDispatches: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
                    ),
                  }),
                  Schema.Null,
                ]),
              ),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }),
  ),
})

export const getV2ActorTasksActorTaskIdRunsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        ...Schema.Struct({
          total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The total number of items available across all pages.',
            jsonSchemaExamples: [1],
          }),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The starting position for this page of results.',
            jsonSchemaExamples: [0],
          }),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'The maximum number of items returned per page.',
            jsonSchemaExamples: [1000],
          }),
          desc: Schema.Boolean.annotate({
            description: 'Whether the results are sorted in descending order.',
            jsonSchemaExamples: [false],
          }),
          count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of items returned in this response.',
            jsonSchemaExamples: [1],
          }),
        }).annotate({ description: 'Common pagination fields for list responses.' }).fields,
        ...Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'] }),
              actId: Schema.String.annotate({ jsonSchemaExamples: ['HDSasDasz78YcAPEB'] }),
              userId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['7sT5jcggjjA9fNcxF'] }),
              ),
              actorTaskId: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['KJHSKHausidyaJKHs'],
                }),
              ),
              status: Schema.suspend(
                () =>
                  Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
              ),
              startedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-11-30T07:34:24.202Z'] }),
              finishedAt: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: ['2019-12-12T09:30:12.202Z'] }),
              ),
              buildId: Schema.String.annotate({ jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'] }),
              buildNumber: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/),
                ).annotate({ jsonSchemaExamples: ['0.0.2'] }),
              ),
              buildNumberInt: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10000] }),
              ),
              meta: Schema.Struct({
                origin: Paths1v21actors1ActorId1runs1lastGetParameters2Schema,
                clientIp: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'IP address of the client that started the run.',
                  }),
                ),
                userAgent: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'User agent of the client that started the run.',
                  }),
                ),
                scheduleId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'ID of the schedule that triggered the run.',
                  }),
                ),
                scheduledAt: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'Time when the run was scheduled.' }),
                ),
                actorRunId: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'ID of the Actor run that started this run. Present only when the run was started from another run.',
                    jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'],
                  }),
                ),
                webhookDispatchId: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'ID of the webhook dispatch that started the run. Present only when the run was started by a webhook.',
                    jsonSchemaExamples: ['asdLZtadYvn4mBZmm'],
                  }),
                ),
                scheduledAct2Id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'ID of the schedule action that started the Actor. Present only on runs of Actors started by a schedule.',
                    jsonSchemaExamples: ['c6KfSgoQzFhMk3etc'],
                  }),
                ),
                scheduledActorTaskId: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'ID of the schedule action that started the Actor task. Present only on runs of tasks started by a schedule.',
                    jsonSchemaExamples: ['c6KfSgoQzFhMk3etc'],
                  }),
                ),
              }),
              usageTotalUsd: Schema.Number.annotate({ jsonSchemaExamples: [0.2] }),
              defaultKeyValueStoreId: Schema.String.annotate({
                jsonSchemaExamples: ['sfAjeR4QmeJCQzTfe'],
              }),
              defaultDatasetId: Schema.String.annotate({
                jsonSchemaExamples: ['3ZojQDdFTsyE7Moy4'],
              }),
              defaultRequestQueueId: Schema.String.annotate({
                jsonSchemaExamples: ['so93g2shcDzK3pA85'],
              }),
              standby: Schema.optionalKey(
                Schema.Union([
                  Schema.suspend(
                    () =>
                      Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStandbyAnyOf0,
                  ),
                  Schema.Null,
                ]).annotate({
                  description:
                    'Standby configuration of the run. `null` for runs that are not Actor Standby runs.',
                }),
              ),
            }),
          ),
        }).fields,
      }),
    }),
  ),
})

export const postV2ActorTasksActorTaskIdRunsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        id: Schema.String.annotate({
          description: 'Unique identifier of the Actor run.',
          jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'],
        }),
        actId: Schema.String.annotate({
          description: 'ID of the Actor that was run.',
          jsonSchemaExamples: ['HDSasDasz78YcAPEB'],
        }),
        userId: Schema.String.annotate({
          description: 'ID of the user who started the run.',
          jsonSchemaExamples: ['7sT5jcggjjA9fNcxF'],
        }),
        actorTaskId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'ID of the Actor task, if the run was started from a task.',
            jsonSchemaExamples: ['KJHSKHausidyaJKHs'],
          }),
        ),
        startedAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'Time when the Actor run started.',
          jsonSchemaExamples: ['2019-11-30T07:34:24.202Z'],
        }),
        finishedAt: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({
            description: 'Time when the Actor run finished.',
            jsonSchemaExamples: ['2019-12-12T09:30:12.202Z'],
          }),
        ),
        status: Schema.suspend(
          () =>
            Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
        ).annotate({ description: 'Current status of the Actor run.' }),
        statusMessage: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Detailed message about the run status.',
            jsonSchemaExamples: ['Actor is running'],
          }),
        ),
        isStatusMessageTerminal: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether the status message is terminal (final).',
            jsonSchemaExamples: [false],
          }),
        ),
        meta: Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesMeta,
        ).annotate({ description: 'Metadata about the Actor run.' }),
        pricingInfo: Schema.optionalKey(
          Schema.suspend(
            () =>
              Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItems,
          ).annotate({ description: 'Pricing information for the Actor.' }),
        ),
        stats: Schema.Struct({
          inputBodyLen: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({ jsonSchemaExamples: [240] }),
          ),
          migrationCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [0],
            }),
          ),
          rebootCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [0],
            }),
          ),
          restartCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [0],
            }),
          ),
          resurrectCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [2],
            }),
          ),
          memAvgBytes: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [267874071.9] }),
          ),
          memMaxBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [404713472],
            }),
          ),
          memCurrentBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [0],
            }),
          ),
          cpuAvgUsage: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [33.7532101107538] }),
          ),
          cpuMaxUsage: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [169.650735534941] }),
          ),
          cpuCurrentUsage: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          netRxBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [103508042],
            }),
          ),
          netTxBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [4854600],
            }),
          ),
          durationMillis: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [248472],
            }),
          ),
          runTimeSecs: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [248.472],
            }),
          ),
          metamorph: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [0],
            }),
          ),
          computeUnits: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [0.13804],
            }),
          ),
        }).annotate({ description: 'Statistics of the Actor run.' }),
        chargedEventCounts: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
            description:
              "A map of charged event types to their counts. The keys are event type identifiers defined by the Actor's pricing model (pay-per-event), and the values are the number of times each event was charged during this run.",
            jsonSchemaExamples: [{ 'actor-start': 1, 'page-crawled': 150, 'data-extracted': 75 }],
          }),
        ),
        accountedChargedEventCounts: Schema.optionalKey(
          Schema.NullOr(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))).annotate(
            {
              description:
                'A map of charged event types to the number of their charges that have already been accounted for billing. Present only for pay-per-event Actors.',
              jsonSchemaExamples: [{ 'actor-start': 1, 'page-crawled': 150 }],
            },
          ),
        ),
        eventUsage: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Struct({
              eventTotalUsd: Schema.Number.annotate({
                description: 'Total cost of all charges of this event in USD.',
                jsonSchemaExamples: [0.15],
              }),
              eventTitle: Schema.String.annotate({
                description: 'Human-readable title of the event.',
                jsonSchemaExamples: ['Page crawled'],
              }),
            }).annotate({
              description: 'Cost of a single pay-per-event event type charged during the run.',
            }),
          ).annotate({
            description:
              "Cost breakdown of the pay-per-event charges in USD, keyed by event type. Present only for pay-per-event runs, and not when the run was started by the Actor's owner.",
          }),
        ),
        externalChargedTotalUsd: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Total price in USD of the pay-per-event charges made to other users. Present only on multi-tenant Standby runs.',
            jsonSchemaExamples: [0.5],
          }),
        ),
        standby: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              deployment: Schema.Literals([
                'SINGLE_TENANT',
                'MULTI_TENANT_OWNER_PAID',
                'MULTI_TENANT_FREE_USERS',
                'MULTI_TENANT_PAYING_USERS',
              ]).annotate({
                description:
                  "Which pool the Server Actor run serves. `SINGLE_TENANT` is a private instance in the caller's account.\nThe `MULTI_TENANT_*` pools run in the Actor owner's account and serve many callers;\ncharges in them require a `requestId` (see the charge endpoint).\n",
                jsonSchemaExamples: ['MULTI_TENANT_PAYING_USERS'],
              }),
            }).annotate({
              description: 'Standby configuration of the run. Present only on Actor Standby runs.',
            }),
            Schema.Null,
          ]).annotate({
            description:
              'Server Actor deployment of this run, `null` for runs not started by a Server Actor request.',
          }),
        ),
        integrationTracking: Schema.optionalKey(
          Schema.suspend(
            () =>
              Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesIntegrationTracking,
          ).annotate({
            description: 'Present only when the run was started by a third-party integration.',
          }),
        ),
        createdByOrganizationMemberUserId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'ID of the organization member who started the run. Present only for runs started on behalf of an organization.',
            jsonSchemaExamples: ['7sT5jcggjjA9fNcxF'],
          }),
        ),
        consoleUrl: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description:
              'URL of the run in Apify Console. Returned only by the [Get Actor run](/api/v2/actor-run-get) endpoint.',
            jsonSchemaExamples: ['https://console.apify.com/view/runs/HG7ML7M8z78YcAPEB'],
          }),
        ),
        output: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({
            description:
              'Output links of the run, generated from the output schema of the Actor build. Present only if the build defines an output schema.',
            jsonSchemaExamples: [
              { results: 'https://api.apify.com/v2/datasets/wmKPijuyDnPZAPRMk/items' },
            ],
          }),
        ),
        options: Schema.Struct({
          build: Schema.String.annotate({ jsonSchemaExamples: ['latest'] }),
          timeoutSecs: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({ jsonSchemaExamples: [300] }),
          memoryMbytes: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(128),
            Schema.isLessThanOrEqualTo(32768),
          ).annotate({ jsonSchemaExamples: [1024] }),
          diskMbytes: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({ jsonSchemaExamples: [2048] }),
          restartOnError: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to automatically restart the run if it fails.',
              jsonSchemaExamples: [false],
            }),
          ),
          maxItems: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({ jsonSchemaExamples: [1000] }),
          ),
          maxTotalChargeUsd: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
              jsonSchemaExamples: [5],
            }),
          ),
          isMaxTotalChargeUsdSetByUser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user explicitly set `maxTotalChargeUsd` when starting the run. Not present for pay-per-result Actors.',
              jsonSchemaExamples: [true],
            }),
          ),
        }).annotate({ description: 'Configuration options for the Actor run.' }),
        buildId: Schema.String.annotate({
          description: 'ID of the Actor build used for this run.',
          jsonSchemaExamples: ['7sT5jcggjjA9fNcxF'],
        }),
        exitCode: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Exit code of the Actor run process.',
            jsonSchemaExamples: [0],
          }),
        ),
        generalAccess: Schema.optionalKey(
          Schema.Union([
            Schema.suspend(
              () =>
                Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
            ),
            Schema.Null,
          ]).annotate({ description: 'General access level for the Actor run.' }),
        ),
        defaultKeyValueStoreId: Schema.String.annotate({
          description: 'ID of the default key-value store for this run.',
          jsonSchemaExamples: ['eJNzqsbPiopwJcgGQ'],
        }),
        defaultDatasetId: Schema.String.annotate({
          description: 'ID of the default dataset for this run.',
          jsonSchemaExamples: ['wmKPijuyDnPZAPRMk'],
        }),
        defaultRequestQueueId: Schema.String.annotate({
          description: 'ID of the default request queue for this run.',
          jsonSchemaExamples: ['FL35cSF7jrxr3BY39'],
        }),
        storageIds: Schema.optionalKey(
          Schema.Struct({
            datasets: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  default: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID of the default dataset for this run.',
                      jsonSchemaExamples: ['wmKPijuyDnPZAPRMk'],
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['default'].includes(key) ||
                        Schema.is(Schema.toEncoded(Schema.String))(value),
                    ),
                  ),
                )
                .annotate({ description: 'Aliased dataset IDs for this run.' }),
            ),
            keyValueStores: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  default: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID of the default key-value store for this run.',
                      jsonSchemaExamples: ['eJNzqsbPiopwJcgGQ'],
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['default'].includes(key) ||
                        Schema.is(Schema.toEncoded(Schema.String))(value),
                    ),
                  ),
                )
                .annotate({ description: 'Aliased key-value store IDs for this run.' }),
            ),
            requestQueues: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  default: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID of the default request queue for this run.',
                      jsonSchemaExamples: ['FL35cSF7jrxr3BY39'],
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['default'].includes(key) ||
                        Schema.is(Schema.toEncoded(Schema.String))(value),
                    ),
                  ),
                )
                .annotate({ description: 'Aliased request queue IDs for this run.' }),
            ),
          }).annotate({
            description:
              'A map of aliased storage IDs associated with this run, grouped by storage type.',
          }),
        ),
        buildNumber: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/),
            ),
          ).annotate({
            description: 'Build number of the Actor build used for this run.',
            jsonSchemaExamples: ['0.0.36'],
          }),
        ),
        containerUrl: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of the container running the Actor.',
            jsonSchemaExamples: ['https://g8kd8kbc5ge8.runs.apify.net'],
          }),
        ),
        isContainerServerReady: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: "Whether the container's HTTP server is ready to accept requests.",
            jsonSchemaExamples: [true],
          }),
        ),
        gitBranchName: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Name of the git branch used for the Actor build.',
            jsonSchemaExamples: ['master'],
          }),
        ),
        usage: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              ACTOR_COMPUTE_UNITS: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [3] }),
              ),
              DATASET_READS: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [4],
                }),
              ),
              DATASET_WRITES: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [4],
                }),
              ),
              KEY_VALUE_STORE_READS: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [5],
                }),
              ),
              KEY_VALUE_STORE_WRITES: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [3],
                }),
              ),
              KEY_VALUE_STORE_LISTS: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [5],
                }),
              ),
              REQUEST_QUEUE_READS: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [2],
                }),
              ),
              REQUEST_QUEUE_WRITES: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [1],
                }),
              ),
              DATA_TRANSFER_INTERNAL_GBYTES: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [1] }),
              ),
              DATA_TRANSFER_EXTERNAL_GBYTES: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [3] }),
              ),
              PROXY_RESIDENTIAL_TRANSFER_GBYTES: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [34] }),
              ),
              PROXY_SERPS: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [3],
                }),
              ),
              PROXY_UNBLOCKER_UNITS: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0] }),
              ),
            }),
            Schema.Null,
          ]).annotate({ description: 'Resource usage statistics for the run.' }),
        ),
        usageTotalUsd: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description:
              "Total cost in USD for this run. Represents what you actually pay. For run owners: includes platform usage (compute units) and/or event costs depending on the Actor's pricing model. For run non-owners: only available for pay-per-event Actors (event costs only). Requires authentication token to access.",
            jsonSchemaExamples: [0.2654],
          }),
        ),
        usageUsd: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              ACTOR_COMPUTE_UNITS: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.0003] }),
              ),
              DATASET_READS: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.0001] }),
              ),
              DATASET_WRITES: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.0001] }),
              ),
              KEY_VALUE_STORE_READS: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.0001] }),
              ),
              KEY_VALUE_STORE_WRITES: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.00005] }),
              ),
              KEY_VALUE_STORE_LISTS: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.0001] }),
              ),
              REQUEST_QUEUE_READS: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.0001] }),
              ),
              REQUEST_QUEUE_WRITES: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.0001] }),
              ),
              DATA_TRANSFER_INTERNAL_GBYTES: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.001] }),
              ),
              DATA_TRANSFER_EXTERNAL_GBYTES: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.003] }),
              ),
              PROXY_RESIDENTIAL_TRANSFER_GBYTES: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.034] }),
              ),
              PROXY_SERPS: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.003] }),
              ),
              PROXY_UNBLOCKER_UNITS: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0] }),
              ),
            }).annotate({
              description:
                'Resource usage costs in USD. All values are monetary amounts in US dollars.',
            }),
            Schema.Null,
          ]).annotate({
            description:
              'Platform usage costs breakdown in USD. Only present if you own the run and are paying for platform usage (pay per usage, or pay per event with usage costs, such as runs of single-tenant Server Actors). Not available for standard pay-per-event Actors. Requires authentication token to access.',
          }),
        ),
        metamorphs: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Struct({
                createdAt: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'Time when the metamorph occurred.',
                  jsonSchemaExamples: ['2019-11-30T07:39:24.202Z'],
                }),
                actorId: Schema.String.annotate({
                  description: 'ID of the Actor that the run was metamorphed to.',
                  jsonSchemaExamples: ['nspoEjklmnsF2oosD'],
                }),
                buildId: Schema.String.annotate({
                  description: 'ID of the build used for the metamorphed Actor.',
                  jsonSchemaExamples: ['ME6oKecqy5kXDS4KQ'],
                }),
                inputKey: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Key of the input record in the key-value store.',
                    jsonSchemaExamples: ['INPUT-METAMORPH-1'],
                  }),
                ),
                buildTags: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Build tags of the build used for the metamorphed Actor.',
                    jsonSchemaExamples: [['latest']],
                  }),
                ),
              }).annotate({
                description: 'Information about a metamorph event that occurred during the run.',
              }),
            ),
            Schema.Null,
          ]).annotate({ description: 'List of metamorph events that occurred during the run.' }),
        ),
        platformUsageBillingModel: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Indicates which party covers platform usage costs for this run.',
            jsonSchemaExamples: ['USER'],
          }),
        ),
      }).annotate({ description: 'Represents an Actor run and its associated data.' }),
    }),
  ),
})

export const getV2ActorTasksActorTaskIdRunSyncHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV2ActorTasksActorTaskIdRunSyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV2ActorTasksActorTaskIdRunsLastHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.suspend(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
      ),
    }),
  ),
})

export const getV2ActorTasksActorTaskIdRunsLastLogHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastAbortHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastMetamorphHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beta'] })),
    }),
  ),
})

export const postV2ActorTasksActorTaskIdRunsLastRebootHandler = defineHandler({})

export const getV2ActorTasksActorTaskIdRunsLastDatasetHandler = defineHandler({})

export const putV2ActorTasksActorTaskIdRunsLastDatasetHandler = defineHandler({})

export const deleteV2ActorTasksActorTaskIdRunsLastDatasetHandler = defineHandler({})

export const getV2ActorTasksActorTaskIdRunsLastDatasetItemsHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastDatasetItemsHandler = defineHandler({})

export const getV2ActorTasksActorTaskIdRunsLastDatasetStatisticsHandler = defineHandler({})

export const getV2ActorTasksActorTaskIdRunsLastKeyValueStoreHandler = defineHandler({})

export const putV2ActorTasksActorTaskIdRunsLastKeyValueStoreHandler = defineHandler({})

export const deleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreHandler = defineHandler({})

export const getV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysHandler = defineHandler({})

export const getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsHandler = defineHandler({})

export const getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler = defineHandler(
  {},
)

export const putV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler = defineHandler(
  {},
)

export const postV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler =
  defineHandler({})

export const deleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyHandler =
  defineHandler({})

export const getV2ActorTasksActorTaskIdRunsLastRequestQueueHandler = defineHandler({})

export const putV2ActorTasksActorTaskIdRunsLastRequestQueueHandler = defineHandler({})

export const deleteV2ActorTasksActorTaskIdRunsLastRequestQueueHandler = defineHandler({})

export const getV2ActorTasksActorTaskIdRunsLastRequestQueueHeadHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastRequestQueueHeadLockHandler = defineHandler({})

export const getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchHandler = defineHandler({})

export const deleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchHandler = defineHandler(
  {},
)

export const postV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsUnlockHandler = defineHandler(
  {},
)

export const getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdHandler = defineHandler(
  {},
)

export const putV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdHandler = defineHandler(
  {},
)

export const deleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdHandler =
  defineHandler({})

export const putV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockHandler =
  defineHandler({})

export const deleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockHandler =
  defineHandler({})

export const getV2ActorRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['SINGLE_TENANT']] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1v21actors1ActorId1runsGetResponses200ContentApplication1jsonSchema,
  ),
})

export const getV2ActorRunsRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ runId: Schema.String.annotate({ jsonSchemaExamples: ['3KH8gEpp4d8uQSe8T'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
  ),
})

export const putV2ActorRunsRunIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.suspend(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
      ),
    }),
  ),
})

export const deleteV2ActorRunsRunIdHandler = defineHandler({})

export const postV2ActorRunsRunIdAbortHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const postV2ActorRunsRunIdMetamorphHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      targetActorId: Schema.String.annotate({ jsonSchemaExamples: ['HDSasDasz78YcAPEB'] }),
      build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beta'] })),
    }),
  ),
})

export const postV2ActorRunsRunIdRebootHandler = defineHandler({})

export const postV2ActorRunsRunIdResurrectHandler = defineHandler({})

export const postV2ActorRunsRunIdChargeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'idempotency-key': Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)]).check(
      Schema.makeFilter((input) => Object.keys(input).length === 0),
    ),
  ),
})

export const getV2ActorRunsRunIdDatasetHandler = defineHandler({})

export const putV2ActorRunsRunIdDatasetHandler = defineHandler({})

export const deleteV2ActorRunsRunIdDatasetHandler = defineHandler({})

export const getV2ActorRunsRunIdDatasetItemsHandler = defineHandler({})

export const postV2ActorRunsRunIdDatasetItemsHandler = defineHandler({})

export const getV2ActorRunsRunIdDatasetStatisticsHandler = defineHandler({})

export const getV2ActorRunsRunIdKeyValueStoreHandler = defineHandler({})

export const putV2ActorRunsRunIdKeyValueStoreHandler = defineHandler({})

export const deleteV2ActorRunsRunIdKeyValueStoreHandler = defineHandler({})

export const getV2ActorRunsRunIdKeyValueStoreKeysHandler = defineHandler({})

export const getV2ActorRunsRunIdKeyValueStoreRecordsHandler = defineHandler({})

export const getV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler = defineHandler({})

export const putV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler = defineHandler({})

export const postV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler = defineHandler({})

export const deleteV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyHandler = defineHandler({})

export const getV2ActorRunsRunIdRequestQueueHandler = defineHandler({})

export const putV2ActorRunsRunIdRequestQueueHandler = defineHandler({})

export const deleteV2ActorRunsRunIdRequestQueueHandler = defineHandler({})

export const getV2ActorRunsRunIdRequestQueueRequestsHandler = defineHandler({})

export const postV2ActorRunsRunIdRequestQueueRequestsHandler = defineHandler({})

export const postV2ActorRunsRunIdRequestQueueRequestsBatchHandler = defineHandler({})

export const deleteV2ActorRunsRunIdRequestQueueRequestsBatchHandler = defineHandler({})

export const postV2ActorRunsRunIdRequestQueueRequestsUnlockHandler = defineHandler({})

export const getV2ActorRunsRunIdRequestQueueRequestsRequestIdHandler = defineHandler({})

export const putV2ActorRunsRunIdRequestQueueRequestsRequestIdHandler = defineHandler({})

export const deleteV2ActorRunsRunIdRequestQueueRequestsRequestIdHandler = defineHandler({})

export const putV2ActorRunsRunIdRequestQueueRequestsRequestIdLockHandler = defineHandler({})

export const deleteV2ActorRunsRunIdRequestQueueRequestsRequestIdLockHandler = defineHandler({})

export const getV2ActorRunsRunIdRequestQueueHeadHandler = defineHandler({})

export const postV2ActorRunsRunIdRequestQueueHeadLockHandler = defineHandler({})

export const getV2ActorRunsRunIdLogHandler = defineHandler({})

export const getV2ActorBuildsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'] }),
              actId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['janedoe~my-actor'] }),
              ),
              userId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['klmdEpoiojmdEMlk3'] }),
              ),
              status: Schema.suspend(
                () =>
                  Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
              ),
              startedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-11-30T07:34:24.202Z'] }),
              finishedAt: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: ['2019-12-12T09:30:12.202Z'] }),
              ),
              usageTotalUsd: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Total cost in USD for this build. Requires authentication token to access.',
                  jsonSchemaExamples: [0.02],
                }),
              ),
              buildNumber: Schema.String.check(
                Schema.isPattern(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/),
              ).annotate({ jsonSchemaExamples: ['0.1.1'] }),
              buildNumberInt: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10000] }),
              ),
              meta: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesMeta,
                ),
              ),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }),
  ),
})

export const getV2ActorBuildsBuildIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      buildId: Schema.String.annotate({ jsonSchemaExamples: ['soSkq9ekdmfOslopH'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const deleteV2ActorBuildsBuildIdHandler = defineHandler({})

export const postV2ActorBuildsBuildIdAbortHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
  ),
})

export const getV2ActorBuildsBuildIdLogHandler = defineHandler({})

export const getV2ActorBuildsBuildIdOpenapiJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'A standard OpenAPI 3.x JSON document.' }),
  ),
})

export const getV2ActorOauthAccountsConnectionIdAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectionId: Schema.String.annotate({ jsonSchemaExamples: ['kD9fm2Xp4cJq7Lw8N'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        total: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        items: Schema.Array(
          Schema.suspend(
            () =>
              Paths1v21actorOauthAccounts1AccountIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
          ),
        ),
      }),
    }),
  ),
})

export const getV2ActorOauthAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountId: Schema.String.annotate({ jsonSchemaExamples: ['Rk3mP8xQ2vN5tY7wZ'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        _id: Schema.String.annotate({ jsonSchemaExamples: ['Rk3mP8xQ2vN5tY7wZ'] }),
        userId: Schema.String.annotate({ jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'] }),
        connectionId: Schema.String.annotate({ jsonSchemaExamples: ['kD9fm2Xp4cJq7Lw8N'] }),
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2026-01-28T10:00:00.000Z'] }),
        modifiedAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2026-01-28T10:05:00.000Z'] }),
        authorizedAt: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ jsonSchemaExamples: ['2026-01-28T10:05:00.000Z'] }),
        ),
        description: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Label of the connected account, usually its email address.',
            jsonSchemaExamples: ['jane.doe@example.com'],
          }),
        ),
        data: Schema.Record(Schema.String, Schema.Unknown).annotate({
          description:
            'The OAuth tokens of the account, such as `access_token`, `refresh_token`, `scope` and `expiry_date`. The exact\nfields depend on the OAuth provider.\n',
        }),
      }).annotate({
        description: 'An account a user connected through an Actor OAuth connection.',
      }),
    }),
  ),
})

export const getV2KeyValueStoresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ ownership: Schema.optionalKey(Paths1v21datasetsGetParameters4Schema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          unnamed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the listing was filtered to only unnamed key-value stores.',
              jsonSchemaExamples: [false],
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['d7b9MDYsbtX5L7XAj'],
                }),
              ),
              title: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['My Store'] }),
              ),
              userId: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['BPWDBd7Z9c746JAnF'],
                }),
              ),
              username: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['janedoe'] }),
              ),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-12-12T07:34:14.202Z'] }),
              modifiedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-12-13T08:36:13.202Z'] }),
              accessedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-12-14T08:36:13.202Z'] }),
              actId: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
              ),
              actRunId: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
              ),
              schema: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Optional JSON schema describing the keys stored in the key-value store. Older stores return it as a JSON string.',
                }),
              ),
              generalAccess: Schema.optionalKey(
                Schema.Union([
                  Schema.suspend(
                    () =>
                      Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                  ),
                  Schema.Null,
                ]),
              ),
              stats: Schema.optionalKey(
                Schema.Struct({
                  readCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [9] }),
                  ),
                  writeCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
                  ),
                  deleteCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [6] }),
                  ),
                  listCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
                  ),
                  s3StorageBytes: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Storage size in bytes.',
                      jsonSchemaExamples: [18],
                    }),
                  ),
                }),
              ),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }),
  ),
})

export const postV2KeyValueStoresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['eshop-values'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        data: Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['d7b9MDYsbtX5L7XAj'] }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['My Store'] }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['BPWDBd7Z9c746JAnF'] }),
          ),
          username: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['janedoe'] }),
          ),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2019-12-12T07:34:14.202Z'] }),
          modifiedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2019-12-13T08:36:13.202Z'] }),
          accessedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2019-12-14T08:36:13.202Z'] }),
          actId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
          ),
          actRunId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
          ),
          consoleUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              jsonSchemaExamples: [
                'https://console.apify.com/storage/key-value-stores/27TmTznX9YPeAYhkC',
              ],
            }),
          ),
          keysPublicUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'A public link to access keys of the key-value store directly.',
              jsonSchemaExamples: [
                'https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/keys?signature=abc123',
              ],
            }),
          ),
          recordsPublicUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'A public link to access records of the key-value store directly.',
              jsonSchemaExamples: [
                'https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/records',
              ],
            }),
          ),
          schema: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Optional JSON schema describing the keys stored in the key-value store.',
            }),
          ),
          urlSigningSecretKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the key-value store.',
            }),
          ),
          generalAccess: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                () =>
                  Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
              ),
              Schema.Null,
            ]),
          ),
          stats: Schema.optionalKey(
            Schema.Struct({
              readCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [9] }),
              ),
              writeCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
              ),
              deleteCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [6] }),
              ),
              listCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
              ),
              s3StorageBytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [18] }),
              ),
              storageBytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [457225] }),
              ),
            }),
          ),
        }),
      }).annotate({ description: 'Response containing key-value store data.' }),
      Paths1v21keyValueStoresPostResponses200ContentApplication1jsonSchema,
    ]),
  ),
})

export const getV2KeyValueStoresStoreIdHandler = defineHandler({})

export const putV2KeyValueStoresStoreIdHandler = defineHandler({})

export const deleteV2KeyValueStoresStoreIdHandler = defineHandler({})

export const getV2KeyValueStoresStoreIdKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeId: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      exclusiveStartKey: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Ihnsp8YrvJ8102Kj'] }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
      prefix: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['post-images-'] })),
      signature: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2wTI46Bg8qWQrV7tavlPI'] }),
      ),
    }),
  ),
})

export const getV2KeyValueStoresStoreIdRecordsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['my-collection'] }),
      ),
      prefix: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my-prefix/'] })),
    }),
  ),
})

export const getV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ recordKey: Schema.String.annotate({ jsonSchemaExamples: ['someKey'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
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
})

export const putV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const postV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const deleteV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const headV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const getV2DatasetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          unnamed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the listing was filtered to only unnamed datasets.',
              jsonSchemaExamples: [false],
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['d7b9MDYsbtX5L7XAj'],
                }),
              ),
              userId: Schema.String.annotate({ jsonSchemaExamples: ['tbXmWu7GCxnyYtSiL'] }),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-12-12T07:34:14.202Z'] }),
              modifiedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-12-13T08:36:13.202Z'] }),
              accessedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-12-14T08:36:13.202Z'] }),
              itemCount: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [7] }),
              cleanItemCount: Schema.Number.check(Schema.isInt()).annotate({
                jsonSchemaExamples: [5],
              }),
              actId: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['zdc3Pyhyz3m8vjDeM'],
                }),
              ),
              actRunId: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'],
                }),
              ),
              title: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['My Dataset'] }),
              ),
              username: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['janedoe'] }),
              ),
              generalAccess: Schema.optionalKey(
                Schema.Union([
                  Schema.suspend(
                    () =>
                      Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                  ),
                  Schema.Null,
                ]),
              ),
              stats: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21datasetsPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesStats,
                ),
              ),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }),
  ),
})

export const postV2DatasetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['eshop-items'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        data: Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['d7b9MDYsbtX5L7XAj'] }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['My Dataset'] }),
          ),
          userId: Schema.String.annotate({ jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'] }),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2019-12-12T07:34:14.202Z'] }),
          modifiedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2019-12-13T08:36:13.202Z'] }),
          accessedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2019-12-14T08:36:13.202Z'] }),
          itemCount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
            { jsonSchemaExamples: [7] },
          ),
          cleanItemCount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({ jsonSchemaExamples: [5] }),
          actId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          actRunId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({ description: '' }),
          ),
          schema: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Defines the schema of items in your dataset, the full specification can be found in [Apify docs](/storage/dataset-schema)',
              jsonSchemaExamples: [
                {
                  actorSpecification: 1,
                  title: 'My dataset',
                  views: {
                    overview: {
                      title: 'Overview',
                      transformation: { fields: ['linkUrl'] },
                      display: {
                        component: 'table',
                        properties: { linkUrl: { label: 'Link URL', format: 'link' } },
                      },
                    },
                  },
                },
              ],
            }),
          ),
          consoleUrl: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({
            jsonSchemaExamples: ['https://console.apify.com/storage/datasets/27TmTznX9YPeAYhkC'],
          }),
          itemsPublicUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'A public link to access the dataset items directly.',
              jsonSchemaExamples: [
                'https://api.apify.com/v2/datasets/WkzbQMuFYuamGv3YF/items?signature=abc123',
              ],
            }),
          ),
          urlSigningSecretKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the dataset.',
            }),
          ),
          generalAccess: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                () =>
                  Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
              ),
              Schema.Null,
            ]),
          ),
          stats: Schema.optionalKey(
            Schema.Struct({
              readCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [22] }),
              ),
              writeCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
              ),
              storageBytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total storage size in bytes.',
                  jsonSchemaExamples: [783],
                }),
              ),
              inflatedBytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Uncompressed size in bytes.',
                  jsonSchemaExamples: [0],
                }),
              ),
            }),
          ),
        }),
      }).annotate({ description: 'Response containing dataset metadata.' }),
      Paths1v21datasetsPostResponses200ContentApplication1jsonSchema,
    ]),
  ),
})

export const getV2DatasetsDatasetIdHandler = defineHandler({})

export const putV2DatasetsDatasetIdHandler = defineHandler({})

export const deleteV2DatasetsDatasetIdHandler = defineHandler({})

export const getV2DatasetsDatasetIdItemsHandler = defineHandler({})

export const postV2DatasetsDatasetIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      datasetId: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-encoding': Schema.optionalKey(
        Schema.Literals(['br', 'gzip', 'zstd', 'deflate', 'identity']),
      ),
    }),
  ),
})

export const headV2DatasetsDatasetIdItemsHandler = defineHandler({})

export const getV2DatasetsDatasetIdStatisticsHandler = defineHandler({})

export const getV2RequestQueuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ ownership: Schema.optionalKey(Paths1v21datasetsGetParameters4Schema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          unnamed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the listing was filtered to only unnamed request queues.',
              jsonSchemaExamples: [false],
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              id: Schema.suspend(
                () =>
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesId,
              ),
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The name of the request queue.',
                  jsonSchemaExamples: ['some-name'],
                }),
              ),
              title: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The title of the request queue.',
                  jsonSchemaExamples: ['My Queue'],
                }),
              ),
              userId: Schema.suspend(
                () =>
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesUserId,
              ),
              username: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The username of the user who owns the request queue.',
                  jsonSchemaExamples: ['janedoe'],
                }),
              ),
              createdAt: Schema.suspend(
                () =>
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesCreatedAt,
              ),
              modifiedAt: Schema.suspend(
                () =>
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesModifiedAt,
              ),
              accessedAt: Schema.suspend(
                () =>
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesAccessedAt,
              ),
              expireAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The timestamp when the request queue will expire and be deleted.',
                  jsonSchemaExamples: ['2019-06-02T17:15:06.751Z'],
                }),
              ),
              totalRequestCount: Schema.suspend(
                () =>
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesTotalRequestCount,
              ),
              handledRequestCount: Schema.suspend(
                () =>
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesHandledRequestCount,
              ),
              pendingRequestCount: Schema.suspend(
                () =>
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPendingRequestCount,
              ),
              actId: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The ID of the Actor that created this request queue.',
                }),
              ),
              actRunId: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The ID of the Actor run that created this request queue.',
                }),
              ),
              hadMultipleClients: Schema.suspend(
                () =>
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesHadMultipleClients,
              ),
              generalAccess: Schema.optionalKey(
                Schema.Union([
                  Schema.suspend(
                    () =>
                      Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                  ),
                  Schema.Null,
                ]),
              ),
              stats: Schema.optionalKey(
                Schema.Struct({
                  deleteCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The number of delete operations performed on the request queue.',
                      jsonSchemaExamples: [0],
                    }),
                  ),
                  headItemReadCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of times requests from the head were read.',
                      jsonSchemaExamples: [5],
                    }),
                  ),
                  readCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The total number of read operations performed on the request queue.',
                      jsonSchemaExamples: [100],
                    }),
                  ),
                  writeCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The total number of write operations performed on the request queue.',
                      jsonSchemaExamples: [10],
                    }),
                  ),
                  s3StorageBytes: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The storage size in bytes of requests stored in S3.',
                      jsonSchemaExamples: [0],
                    }),
                  ),
                  dynamodbStorageBytes: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The storage size in bytes of requests stored in DynamoDB.',
                      jsonSchemaExamples: [1024],
                    }),
                  ),
                }).annotate({
                  description:
                    'Statistics about request queue operations and storage, as returned in request queue lists.',
                }),
              ),
            }).annotate({ description: 'A shortened request queue object for list responses.' }),
          ).annotate({ description: 'The array of request queues.' }),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
      })().annotate({ description: 'A paginated list of request queues.' }),
    }).annotate({ description: 'Response containing a list of request queues.' }),
  ),
})

export const postV2RequestQueuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['example-com'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        data: Schema.Struct({
          id: Schema.String.annotate({
            description: 'A unique identifier assigned to the request queue.',
            jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'],
          }),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the request queue.',
              jsonSchemaExamples: ['some-name'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The title of the request queue.',
              jsonSchemaExamples: ['My Queue'],
            }),
          ),
          userId: Schema.String.annotate({
            description: 'The ID of the user who owns the request queue.',
            jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'],
          }),
          actId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The ID of the Actor that created this request queue.',
            }),
          ),
          actRunId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The ID of the Actor run that created this request queue.',
            }),
          ),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The timestamp when the request queue was created.',
            jsonSchemaExamples: ['2019-12-12T07:34:14.202Z'],
          }),
          modifiedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The timestamp when the request queue was last modified. Modifications include adding, updating, or removing requests, as well as locking or unlocking requests in the request queue.',
            jsonSchemaExamples: ['2019-12-13T08:36:13.202Z'],
          }),
          accessedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The timestamp when the request queue was last accessed.',
            jsonSchemaExamples: ['2019-12-14T08:36:13.202Z'],
          }),
          totalRequestCount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description: 'The total number of requests in the request queue.',
            jsonSchemaExamples: [870],
          }),
          handledRequestCount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description: 'The number of requests that have been handled.',
            jsonSchemaExamples: [100],
          }),
          pendingRequestCount: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of requests that are pending and have not been handled yet.',
            jsonSchemaExamples: [670],
          }),
          hadMultipleClients: Schema.Boolean.annotate({
            description:
              'Whether the request queue has been accessed by multiple different clients.',
            jsonSchemaExamples: [true],
          }),
          consoleUrl: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({
            description: 'The URL to view the request queue in the Apify console.',
            jsonSchemaExamples: ['https://api.apify.com/v2/request-queues/27TmTznX9YPeAYhkC'],
          }),
          stats: Schema.optionalKey(
            Schema.Struct({
              deleteCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of delete operations performed on the request queue.',
                  jsonSchemaExamples: [0],
                }),
              ),
              headItemReadCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of times requests from the head were read.',
                  jsonSchemaExamples: [5],
                }),
              ),
              readCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The total number of read operations performed on the request queue.',
                  jsonSchemaExamples: [100],
                }),
              ),
              storageBytes: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The total storage size in bytes used by the request queue.',
                  jsonSchemaExamples: [1024],
                }),
              ),
              writeCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The total number of write operations performed on the request queue.',
                  jsonSchemaExamples: [10],
                }),
              ),
            }).annotate({ description: 'Statistics about request queue operations and storage.' }),
          ),
          generalAccess: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                () =>
                  Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
              ),
              Schema.Null,
            ]),
          ),
        }).annotate({ description: 'A request queue object containing metadata and statistics.' }),
      }).annotate({ description: 'Response containing request queue data.' }),
      Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchema,
    ]),
  ),
})

export const getV2RequestQueuesQueueIdHandler = defineHandler({})

export const putV2RequestQueuesQueueIdHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdHandler = defineHandler({})

export const postV2RequestQueuesQueueIdRequestsBatchHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdRequestsBatchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'content-type': Schema.Literal('application/json') }),
  ),
})

export const postV2RequestQueuesQueueIdRequestsUnlockHandler = defineHandler({})

export const getV2RequestQueuesQueueIdRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['locked', 'pending']))),
        ).annotate({ jsonSchemaExamples: [['locked']] }),
      ),
    }),
  ),
})

export const postV2RequestQueuesQueueIdRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forefront: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
    }),
  ),
})

export const getV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      requestId: Schema.String.annotate({ jsonSchemaExamples: ['xpsmkDlspokDSmklS'] }),
    }),
  ),
})

export const putV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({})

export const getV2RequestQueuesQueueIdHeadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      queueId: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
      clientKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['client-abc'] })),
    }),
  ),
})

export const postV2RequestQueuesQueueIdHeadLockHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const putV2RequestQueuesQueueIdRequestsRequestIdLockHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forefront: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
    }),
  ),
})

export const deleteV2RequestQueuesQueueIdRequestsRequestIdLockHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forefront: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
    }),
  ),
})

export const getV2WebhooksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ jsonSchemaExamples: ['YiKoxjkaS9gjGTqhF'] }),
              createdAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-12-12T07:34:14.202Z'] }),
              modifiedAt: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-12-13T08:36:13.202Z'] }),
              userId: Schema.String.annotate({ jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'] }),
              isAdHoc: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
              ),
              isApifyIntegration: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
              isEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ),
              actionType: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['HTTP_REQUEST'] }),
              ),
              shouldInterpolateStrings: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
              ),
              eventTypes: Schema.Array(
                Schema.suspend(
                  () =>
                    Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
                ),
              ).annotate({ jsonSchemaExamples: [['ACTOR.RUN.SUCCEEDED']] }),
              condition: Schema.suspend(
                () =>
                  Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
              ),
              ignoreSslErrors: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              doNotRetry: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              requestUrl: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({
                  description:
                    'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                  jsonSchemaExamples: ['http://example.com/'],
                }),
              ),
              headersTemplate: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['{\\n "Authorization": "Bearer ..."}'],
                }),
              ),
              title: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['Notify on failure'],
                }),
              ),
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['this is webhook description'],
                }),
              ),
              slackMessage: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesSlackMessage,
                ),
              ),
              googleMail: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleMail,
                ),
              ),
              googleDrive: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrive,
                ),
              ),
              githubIssue: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGithubIssue,
                ),
              ),
              lastDispatch: Schema.optionalKey(
                Schema.Union([
                  Schema.suspend(
                    () =>
                      Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesLastDispatchAnyOf0,
                  ),
                  Schema.Null,
                ]),
              ),
              stats: Schema.optionalKey(
                Schema.Union([
                  Schema.suspend(
                    () =>
                      Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesStatsAnyOf0,
                  ),
                  Schema.Null,
                ]),
              ),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }),
  ),
})

export const postV2WebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.suspend(
        () =>
          Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
      ),
    }).annotate({ description: 'Response containing webhook data.' }),
  ),
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhookId: Schema.String.annotate({ jsonSchemaExamples: ['pVJtoTelgYUq4qJOt'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1v21webhooksPostResponses201ContentApplication1jsonSchema,
  ),
})

export const putV2WebhooksWebhookIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
            () => Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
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
  response: Schema.toStandardSchemaV1(
    Paths1v21webhooksPostResponses201ContentApplication1jsonSchema,
  ),
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postV2WebhooksWebhookIdTestHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        id: Schema.String.annotate({ jsonSchemaExamples: ['asdLZtadYvn4mBZmm'] }),
        userId: Schema.String.annotate({ jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'] }),
        webhookId: Schema.String.annotate({ jsonSchemaExamples: ['asdLZtadYvn4mBZmm'] }),
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2019-12-12T07:34:14.202Z'] }),
        status: Schema.Literals(['ACTIVE', 'SUCCEEDED', 'FAILED']).annotate({
          description:
            'Status of the webhook dispatch indicating whether the HTTP request was successful.',
        }),
        eventType: Schema.suspend(
          () =>
            Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
        ),
        eventData: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              actorId: Schema.String.annotate({ jsonSchemaExamples: ['vvE7iMKuMc5qTHHsR'] }),
              actorRunId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['JgwXN9BdwxGcu9MMF'] }),
              ),
              actorBuildId: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'] }),
              ),
              actorTaskId: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['zRLp8SDOZz2NyLg7K'],
                }),
              ),
            }),
          ),
        ),
        webhook: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              _id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'ID of the webhook. The API returns it under `_id`, not `id`.',
                  jsonSchemaExamples: ['YiKoxjkaS9gjGTqhF'],
                }),
              ),
              actionType: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['HTTP_REQUEST'] }),
              ),
              condition: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
                ),
              ),
              requestUrl: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({
                  description:
                    'URL of the HTTP request sent by the webhook. It is `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                  jsonSchemaExamples: ['https://example.com/webhook'],
                }),
              ),
              isAdHoc: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
              isApifyIntegration: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
              ),
              slackMessage: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesSlackMessage,
                ),
              ),
              googleMail: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleMail,
                ),
              ),
              googleDrive: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrive,
                ),
              ),
              githubIssue: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGithubIssue,
                ),
              ),
            }).annotate({ description: 'A summary of the webhook that triggered this dispatch.' }),
            Schema.Null,
          ]),
        ),
        calls: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              startedAt: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: ['2019-12-12T07:34:14.202Z'] }),
              ),
              finishedAt: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: ['2019-12-12T07:34:14.202Z'] }),
              ),
              errorMessage: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['Cannot send request'],
                }),
              ),
              responseStatus: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  jsonSchemaExamples: [200],
                }),
              ),
              responseBody: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['{"foo": "bar"}'] }),
              ),
              debugPostMessage: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.Unknown).annotate({
                  description:
                    'Response of the Slack `chat.postMessage` call. Present only for successful calls of `SLACK_MESSAGE` webhooks.',
                }),
              ),
            }),
          ),
        ),
      }),
    }),
  ),
})

export const getV2WebhooksWebhookIdDispatchesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Paths1v21webhookDispatchesGetResponses200ContentApplication1jsonSchema,
  ),
})

export const getV2WebhookDispatchesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          items: Schema.Array(
            Schema.suspend(
              () =>
                Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchemaPropertiesData,
            ),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }),
  ),
})

export const getV2WebhookDispatchesDispatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dispatchId: Schema.String.annotate({ jsonSchemaExamples: ['Zib4xbZsmvZeK55ua'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchema,
  ),
})

export const getV2SchedulesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          items: Schema.Array(
            (() => {
              const M0 = Schema.suspend(
                () =>
                  Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf0,
              )
              const M1 = Schema.Struct({
                title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                notifications: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesNotifications,
                  ),
                ),
                integrationTracking: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesIntegrationTracking,
                  ).annotate({
                    description:
                      'Present only when the schedule was created by a third-party integration.',
                  }),
                ),
                actions: Schema.Array(
                  Schema.Union([
                    Schema.Struct({
                      id: Schema.String.annotate({ jsonSchemaExamples: ['ZReCs7hkdieq8ZUki'] }),
                      type: Schema.Literal('RUN_ACTOR'),
                      actorId: Schema.String.annotate({
                        jsonSchemaExamples: ['HKhKmiCMrDgu9eXeE'],
                      }),
                    }),
                    Schema.Struct({
                      id: Schema.String.annotate({ jsonSchemaExamples: ['ZReCs7hkdieq8ZUki'] }),
                      type: Schema.Literal('RUN_ACTOR_TASK'),
                      actorTaskId: Schema.String.annotate({
                        jsonSchemaExamples: ['HKhKmiCMrDgu9eXeE'],
                      }),
                    }),
                  ]),
                ).annotate({ description: '' }),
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }),
  ),
})

export const postV2SchedulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Schedule of actor ...'] }),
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
                actorTaskId: Schema.String.annotate({ jsonSchemaExamples: ['jF8GGEvbEg4Au3NLA'] }),
                input: Schema.optionalKey(Schema.Union([Schema.Struct({}), Schema.Null])),
              }),
            ]),
          ),
        ).annotate({ description: '' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        ...Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['asdLZtadYvn4mBZmm'] }),
          userId: Schema.String.annotate({ jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['my-schedule'] }),
          cronExpression: Schema.String.annotate({ jsonSchemaExamples: ['* * * * *'] }),
          timezone: Schema.String.annotate({ jsonSchemaExamples: ['UTC'] }),
          isEnabled: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          isExclusive: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2019-12-12T07:34:14.202Z'] }),
          modifiedAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2019-12-20T06:33:11.202Z'] }),
          nextRunAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2019-04-12T07:34:10.202Z'] }),
          ),
          lastRunAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2019-04-12T07:33:10.202Z'] }),
          ),
        }).fields,
        ...Schema.Struct({
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Schedule of actor ...'],
            }),
          ),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          notifications: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesNotifications,
            ),
          ),
          uiState: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                version: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Version of the editor state format.',
                    jsonSchemaExamples: [1],
                  }),
                ),
                data: Schema.optionalKey(
                  Schema.Struct({
                    cronExpression: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['0 8 * * *'] }),
                    ),
                    timezone: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['UTC'] }),
                    ),
                  }).annotate({
                    description:
                      'Editor form values, such as the frequency settings the cron expression was built from.',
                  }),
                ),
              }),
            ).annotate({
              description:
                "State of the schedule editor in Apify Console. It's removed when an API update changes `cronExpression` or `timezone`, after which it is `null`.",
            }),
          ),
          integrationTracking: Schema.optionalKey(
            Schema.Struct({
              platform: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Name of the integration platform.',
                  jsonSchemaExamples: ['zapier'],
                }),
              ),
              appId: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'ID of the integration app.',
                }),
              ),
              isAiTool: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the resource was created by an AI tool.',
                  jsonSchemaExamples: [false],
                }),
              ),
            }).annotate({
              description:
                'Present only when the schedule was created by a third-party integration.',
            }),
          ),
          actions: Schema.Array(
            Schema.Union([
              Schema.Struct({
                id: Schema.String.annotate({ jsonSchemaExamples: ['c6KfSgoQzFhMk3etc'] }),
                type: Schema.Literal('RUN_ACTOR'),
                actorId: Schema.String.annotate({ jsonSchemaExamples: ['jF8GGEvbEg4Au3NLA'] }),
                runInput: Schema.optionalKey(
                  Schema.Union([
                    Schema.suspend(
                      () =>
                        Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesActionsItemsOneOf0PropertiesRunInputAnyOf0,
                    ),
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
                id: Schema.String.annotate({ jsonSchemaExamples: ['c6KfSgoQzFhMk3etc'] }),
                type: Schema.Literal('RUN_ACTOR_TASK'),
                actorTaskId: Schema.String.annotate({ jsonSchemaExamples: ['jF8GGEvbEg4Au3NLA'] }),
                input: Schema.optionalKey(Schema.Union([Schema.Struct({}), Schema.Null])),
              }),
            ]),
          ).annotate({ description: '' }),
        }).fields,
      }),
    }),
  ),
})

export const getV2SchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      scheduleId: Schema.String.annotate({ jsonSchemaExamples: ['asdLZtadYvn4mBZmm'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1v21schedulesPostResponses201ContentApplication1jsonSchema,
  ),
})

export const putV2SchedulesScheduleIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Paths1v21schedulesPostRequestBodyContentApplication1jsonSchema),
  response: Schema.toStandardSchemaV1(
    Paths1v21schedulesPostResponses201ContentApplication1jsonSchema,
  ),
})

export const deleteV2SchedulesScheduleIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
})

export const postV2SchedulesScheduleIdInvokeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV2SchedulesScheduleIdLogHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.Struct({
          message: Schema.String.annotate({ jsonSchemaExamples: ['Schedule invoked'] }),
          level: Schema.String.annotate({ jsonSchemaExamples: ['INFO'] }),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2019-03-26T12:28:00.370Z'] }),
        }),
      ).annotate({ description: '' }),
    }),
  ),
})

export const getV2StoreHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
      search: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['web scraper'] })),
      sortBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['popularity'] })),
      category: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['AI_AND_ML'] })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: (() => {
        const M0 = Schema.suspend(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        )
        const M1 = Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ jsonSchemaExamples: ['zdc3Pyhyz3m8vjDeM'] }),
              title: Schema.String.annotate({ jsonSchemaExamples: ['My Public Actor'] }),
              name: Schema.String.annotate({ jsonSchemaExamples: ['my-public-actor'] }),
              username: Schema.String.annotate({ jsonSchemaExamples: ['jane35'] }),
              userFullName: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Jane H. Doe'] }),
              ),
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['My public actor!'] }),
              ),
              categories: Schema.optionalKey(
                Schema.NullOr(Schema.Array(Schema.String)).annotate({
                  jsonSchemaExamples: [['AI_AND_ML', 'GENERATE_LEADS']],
                }),
              ),
              notice: Schema.optionalKey(
                Schema.suspend(
                  () =>
                    Paths1v21actorsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesNotice,
                ),
              ),
              pictureUrl: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['https://...'] }),
              ),
              userPictureUrl: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({ jsonSchemaExamples: ['https://...'] }),
              ),
              url: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({ jsonSchemaExamples: ['https://...'] }),
              ),
              stats: Schema.Struct({
                totalUsers: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The total number of Actor users, including its owner.',
                  jsonSchemaExamples: [6],
                }),
                totalRuns: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The total number of runs of the Actor.',
                    jsonSchemaExamples: [16],
                  }),
                ),
                totalUsers7Days: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The number of active users of the Actor in the last 7 days.',
                    jsonSchemaExamples: [2],
                  }),
                ),
                totalUsers30Days: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The number of active users of the Actor in the last 30 days.',
                    jsonSchemaExamples: [6],
                  }),
                ),
                totalUsers90Days: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The number of active users of the Actor in the last 90 days.',
                    jsonSchemaExamples: [6],
                  }),
                ),
                actorReviewRating: Schema.Number.annotate({
                  description: 'The average rating of the Actor in Apify Store.',
                  jsonSchemaExamples: [4.7],
                }),
                actorReviewCount: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of reviews the Actor has received in Apify Store.',
                  jsonSchemaExamples: [69],
                }),
              }).annotate({
                description:
                  'Actor usage statistics and Apify Store metrics returned by the Store endpoint.',
              }),
              currentPricingInfo: Schema.optionalKey(
                Schema.Struct({
                  pricingModel: Schema.String.annotate({ jsonSchemaExamples: ['FREE'] }),
                  apifyMarginPercentage: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                      jsonSchemaExamples: [0.2],
                    }),
                  ),
                  createdAt: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ jsonSchemaExamples: ['2023-01-01T00:00:00.000Z'] }),
                  ),
                  startedAt: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ jsonSchemaExamples: ['2023-01-01T00:00:00.000Z'] }),
                  ),
                  notifiedAboutChangeAt: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({ jsonSchemaExamples: [null] }),
                  ),
                  notifiedAboutFutureChangeAt: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({ jsonSchemaExamples: [null] }),
                  ),
                  isPriceChangeNotificationSuppressed: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                  ),
                  forceContainsSignificantPriceChange: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                  ),
                  isPPEPlatformUsagePaidByUser: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                  ),
                  reasonForChange: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
                  ),
                  minimalMaxTotalChargeUsd: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.5] }),
                  ),
                  pricingPerEvent: Schema.optionalKey(
                    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
                      description: 'Per-event pricing configuration for pay-per-event Actors.',
                    }),
                  ),
                  pricePerUnitUsd: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Price per unit in USD. Present only for `FLAT_PRICE_PER_MONTH` and non-tiered `PRICE_PER_DATASET_ITEM` pricing.',
                      jsonSchemaExamples: [5],
                    }),
                  ),
                  trialMinutes: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description:
                        'Length of the free trial in minutes. Present only for `FLAT_PRICE_PER_MONTH` pricing.',
                      jsonSchemaExamples: [1440],
                    }),
                  ),
                  unitName: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Name of the charged unit. Present only for `PRICE_PER_DATASET_ITEM` pricing.',
                      jsonSchemaExamples: ['result'],
                    }),
                  ),
                  tieredPricing: Schema.optionalKey(
                    Schema.Record(
                      Schema.String,
                      Schema.Struct({ tieredPricePerUnitUsd: Schema.optionalKey(Schema.Number) }),
                    ).annotate({
                      description:
                        'Price per unit for each pricing tier. Present only for tiered `PRICE_PER_DATASET_ITEM` pricing.',
                      jsonSchemaExamples: [{ FREE: { tieredPricePerUnitUsd: 0.005 } }],
                    }),
                  ),
                  notifiedAboutRentalToPpePriceChangeAt: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({ jsonSchemaExamples: [null] }),
                  ),
                }),
              ),
              isVerified: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "Whether the Actor's developer has a verified identity.",
                  jsonSchemaExamples: [false],
                }),
              ),
              badge: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
              ),
              readmeSummary: Schema.optionalKey(
                Schema.String.annotate({ description: 'A brief, LLM-generated readme summary' }),
              ),
              inputSchema: Schema.optionalKey(
                Schema.Struct({
                  type: Schema.String.annotate({ jsonSchemaExamples: ['object'] }),
                  properties: Schema.Record(
                    Schema.String,
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.Union([Schema.String, Schema.Array(Schema.String)]),
                      ),
                    }),
                  ).annotate({
                    jsonSchemaExamples: [
                      { startUrls: { type: 'array' }, maxItems: { type: 'integer' } },
                    ],
                  }),
                  required: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['startUrls']] }),
                  ),
                }).annotate({
                  description:
                    "Compact input schema of the Actor's default build, with only property types and required properties. Returned only when `includeInputSchema=true` and the default build succeeded and defines input properties.",
                }),
              ),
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
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
    }).annotate({
      jsonSchemaExamples: [
        {
          data: {
            total: 100,
            offset: 0,
            limit: 1000,
            desc: false,
            count: 1,
            items: [
              {
                id: 'zdc3Pyhyz3m8vjDeM',
                title: 'My Public Actor',
                name: 'my-public-actor',
                username: 'jane35',
                userFullName: 'Jane Doe',
                categories: ['AI_AND_ML', 'GENERATE_LEADS'],
                description: 'My public Actor!',
                pictureUrl: 'https://...',
                userPictureUrl: 'https://...',
                url: 'https://...',
                stats: {
                  totalRuns: 16,
                  totalUsers: 6,
                  totalUsers7Days: 2,
                  totalUsers30Days: 6,
                  totalUsers90Days: 6,
                  actorReviewRating: 4.7,
                  actorReviewCount: 69,
                },
                currentPricingInfo: { pricingModel: 'FREE' },
                isVerified: true,
              },
              {
                id: 'zdc3Pyhyz3m8vjDeM',
                title: 'My Public Actor',
                name: 'my-public-actor',
                username: 'jane35',
                userFullName: 'Jane H. Doe',
                categories: ['ECOMMERCE'],
                description: 'My public Actor!',
                pictureUrl: 'https://...',
                userPictureUrl: 'https://...',
                url: 'https://...',
                stats: {
                  totalRuns: 16,
                  totalUsers: 6,
                  totalUsers7Days: 2,
                  totalUsers30Days: 6,
                  totalUsers90Days: 6,
                  actorReviewRating: 4.7,
                  actorReviewCount: 69,
                },
                currentPricingInfo: { pricingModel: 'FREE' },
                isVerified: false,
              },
            ],
          },
        },
      ],
    }),
  ),
})

export const getV2LogsBuildOrRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      buildOrRunId: Schema.String.annotate({ jsonSchemaExamples: ['HG7ML7M8z78YcAPE'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
})

export const getV2UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: ['HGzIk8z78YcAPEB'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        data: Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['d7b9MDYsbtX5L7XAj'] }),
          profile: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesProfile,
            ),
          ),
        }),
      }),
      Schema.suspend(() => Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0),
      Schema.suspend(() => Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1),
    ]),
  ),
})

export const getV2UsersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        data: Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['YiKoxjkaS9gjGTqhF'] }),
          ),
          username: Schema.String.annotate({ jsonSchemaExamples: ['myusername'] }),
          profile: Schema.optionalKey(
            Schema.Struct({
              bio: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['I started web scraping in 1985 using Altair BASIC.'],
                }),
              ),
              readme: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: "Markdown README shown on the user's public profile page.",
                  jsonSchemaExamples: ['### Hello world 👋🏻\nI build web scrapers.'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Jane Doe'] }),
              ),
              pictureUrl: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({
                  jsonSchemaExamples: ['https://apify.com/img/anonymous_user_picture.png'],
                }),
              ),
              githubUsername: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['torvalds.'] }),
              ),
              websiteUrl: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({ jsonSchemaExamples: ['http://www.example.com'] }),
              ),
              twitterUsername: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['@BillGates'] }),
              ),
            }),
          ),
          email: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description:
                'Primary email of the user. It is `null` when the email is not verified.',
              jsonSchemaExamples: ['bob@example.com'],
            }),
          ),
          proxy: Schema.optionalKey(
            Schema.Struct({
              password: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['ad78knd9Jkjd86'] }),
              ),
              groups: Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Hsu2Sk8jPqxd3dNsB'] }),
                  ),
                  name: Schema.String.annotate({ jsonSchemaExamples: ['Group1'] }),
                  description: Schema.NullOr(Schema.String).annotate({
                    jsonSchemaExamples: ['Group1 description'],
                  }),
                  availableCount: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
                  ),
                }),
              ),
            }).annotate({
              description: 'Proxy access info. Omitted when the user has no access to Apify Proxy.',
            }),
          ),
          plan: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Personal'] })),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Cost-effective plan for freelancers, developers and students.',
                  ],
                }),
              ),
              isEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ),
              monthlyBasePriceUsd: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [49] }),
              ),
              monthlyUsageCreditsUsd: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [49] }),
              ),
              usageDiscountPercent: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [0] }),
              ),
              enabledPlatformFeatures: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  jsonSchemaExamples: [
                    ['ACTORS', 'STORAGE', 'PROXY_SERPS', 'SCHEDULER', 'WEBHOOKS'],
                  ],
                }),
              ),
              maxMonthlyUsageUsd: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [9999] }),
              ),
              maxActorMemoryGbytes: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [32] }),
              ),
              maxMonthlyActorComputeUnits: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [1000] }),
              ),
              maxMonthlyResidentialProxyGbytes: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [10] }),
              ),
              maxMonthlyProxySerps: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [30000] }),
              ),
              maxMonthlyExternalDataTransferGbytes: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [1000] }),
              ),
              maxActorCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
              ),
              maxActorTaskCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
              ),
              dataRetentionDays: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [14] }),
              ),
              availableProxyGroups: Schema.suspend(
                () =>
                  Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1PropertiesDataPropertiesPlanPropertiesAvailableProxyGroups,
              ),
              teamAccountSeatCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
              ),
              supportLevel: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['COMMUNITY'] }),
              ),
              availableAddOns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [[]] }),
              ),
              tier: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FREE'] })),
              apiRateLimitBoosts: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
              ),
              maxScheduleCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
              ),
              maxConcurrentActorRuns: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25] }),
              ),
              planPricing: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.Unknown).annotate({
                  description: 'Pricing details for this plan.',
                }),
              ),
              planVersion: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Version of the plan definition.',
                  jsonSchemaExamples: [2],
                }),
              ),
              legacyPlanId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'ID of the legacy plan this plan was migrated from.',
                  jsonSchemaExamples: ['STARTER'],
                }),
              ),
              planTags: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [[]] }),
              ),
              overageThresholdUsd: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Mid-cycle overage threshold above which the user is billed for the current-cycle overage.',
                  jsonSchemaExamples: [500],
                }),
              ),
              maxMonthlyUnblockerUnits: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000000] }),
              ),
              maxPublicActorTaskCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
              ),
              maxPublicActorTaskCountPerActor: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
              ),
              forceBillingInterval: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'If set, the plan can be subscribed only in this billing interval.',
                  jsonSchemaExamples: ['ANNUAL'],
                }),
              ),
              personalizedSupport: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Hours of personalized support with Apify engineers included in the plan, as `Nh/P`: `N` hours per period\n`P`, where `P` is `M` (monthly), `Q` (quarterly), `B` (every 6 months) or `A` (annually), for example `1h/M`.\n`null` or missing means the plan includes no personalized support.\n',
                  jsonSchemaExamples: ['4h/M'],
                }),
              ),
              monitoringLevel: Schema.optionalKey(
                Schema.NullOr(Schema.Literal('STANDARD')).annotate({
                  description:
                    'Level of monitoring services included in the plan. `null` or missing means the plan includes no monitoring service.',
                  jsonSchemaExamples: ['STANDARD'],
                }),
              ),
              isPayingCustomer: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Marks the user as a paying customer even without a subscription.',
                  jsonSchemaExamples: [false],
                }),
              ),
            }),
          ),
          effectivePlatformFeatures: Schema.optionalKey(
            Schema.Struct({
              ACTORS: Schema.suspend(
                () =>
                  Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
              ),
              STORAGE: Schema.suspend(
                () =>
                  Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
              ),
              SCHEDULER: Schema.suspend(
                () =>
                  Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
              ),
              PROXY: Schema.Struct({
                isEnabled: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                disabledReason: Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: [
                    'The "Selected public Actors for developers" feature is not enabled for your account. Please upgrade your plan or contact support@apify.com',
                  ],
                }),
                disabledReasonType: Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['DISABLED'],
                }),
                isTrial: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                trialExpirationAt: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: ['2025-01-01T14:00:00.000Z'] }),
              }),
              PROXY_EXTERNAL_ACCESS: Schema.suspend(
                () =>
                  Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
              ),
              PROXY_RESIDENTIAL: Schema.suspend(
                () =>
                  Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
              ),
              PROXY_SERPS: Schema.suspend(
                () =>
                  Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
              ),
              WEBHOOKS: Schema.suspend(
                () =>
                  Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
              ),
              ACTORS_PUBLIC_ALL: Schema.suspend(
                () =>
                  Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
              ),
              ACTORS_PUBLIC_DEVELOPER: Schema.suspend(
                () =>
                  Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
              ),
            }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-11-29T14:48:29.381Z'] }),
          ),
          isPaying: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          organizationOwnerUserId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'ID of the user who owns the organization. Present only for organization accounts.',
              jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'],
            }),
          ),
        }),
      }),
      Schema.Struct({
        data: Schema.Struct({
          plan: Schema.Struct({
            availableProxyGroups: Schema.Record(
              Schema.String,
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of available proxies in this group.',
              }),
            ).annotate({
              description:
                'A dictionary mapping proxy group names to the number of available proxies in each group.\nThe keys are proxy group names (e.g., "RESIDENTIAL", "DATACENTER") and values are\nthe count of available proxies.\n',
              jsonSchemaExamples: [{ RESIDENTIAL: 1000, DATACENTER: 500, GOOGLE_SERP: 200 }],
            }),
          }),
          effectivePlatformFeatures: Schema.suspend(
            () =>
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeatures,
          ),
          isPaying: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        }).annotate({ description: 'Reduced user data with only the fields Apify Proxy reads.' }),
      }),
    ]),
  ),
})

export const getV2UsersMeUsageMonthlyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2020-06-14'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        usageCycle: Schema.suspend(
          () =>
            Paths1v21users1me1limitsGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesMonthlyUsageCycle,
        ),
        monthlyServiceUsage: Schema.Record(
          Schema.String,
          Schema.Struct({
            quantity: Schema.Number.annotate({ jsonSchemaExamples: [2.784475] }),
            baseAmountUsd: Schema.Number.annotate({ jsonSchemaExamples: [0.69611875] }),
            baseUnitPriceUsd: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [0.25] }),
            ),
            amountAfterVolumeDiscountUsd: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [0.69611875] }),
            ),
            priceTiers: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  quantityAbove: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                  discountPercent: Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                  tierQuantity: Schema.Number.annotate({ jsonSchemaExamples: [0.39] }),
                  unitPriceUsd: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                  priceUsd: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                }),
              ).annotate({ description: '' }),
            ),
          }),
        ).annotate({
          description:
            'A map of usage item names (e.g., ACTOR_COMPUTE_UNITS) to their usage details.',
        }),
        dailyServiceUsages: Schema.Array(
          Schema.Struct({
            date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-10-02T00:00:00.000Z'] }),
            serviceUsage: Schema.Record(
              Schema.String,
              Schema.suspend(
                () =>
                  Paths1v21users1me1usage1monthlyGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesMonthlyServiceUsageAdditionalProperties,
              ),
            ).annotate({
              description: 'A map of service usage item names to their usage details.',
              jsonSchemaExamples: [
                {
                  ACTOR_COMPUTE_UNITS: {
                    quantity: 60,
                    baseAmountUsd: 0.00030000000000000003,
                    baseUnitPriceUsd: 0.000005,
                    amountAfterVolumeDiscountUsd: 0.00030000000000000003,
                    priceTiers: [],
                  },
                },
              ],
            }),
            totalUsageCreditsUsd: Schema.Number.annotate({
              jsonSchemaExamples: [0.0474385791970591],
            }),
          }),
        ).annotate({ description: '' }),
        totalUsageCreditsUsdBeforeVolumeDiscount: Schema.Number.annotate({
          jsonSchemaExamples: [0.786143673840067],
        }),
        totalUsageCreditsUsdAfterVolumeDiscount: Schema.Number.annotate({
          jsonSchemaExamples: [0.786143673840067],
        }),
      }),
    }),
  ),
})

export const getV2UsersMeLimitsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        monthlyUsageCycle: Schema.Struct({
          startAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2022-10-02T00:00:00.000Z'] }),
          endAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2022-11-01T23:59:59.999Z'] }),
        }),
        limits: Schema.Struct({
          maxMonthlyUsageUsd: Schema.Number.annotate({ jsonSchemaExamples: [300] }),
          maxMonthlyActorComputeUnits: Schema.Number.annotate({ jsonSchemaExamples: [1000] }),
          maxMonthlyExternalDataTransferGbytes: Schema.Number.annotate({ jsonSchemaExamples: [7] }),
          maxMonthlyProxySerps: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [50],
          }),
          maxMonthlyResidentialProxyGbytes: Schema.Number.annotate({ jsonSchemaExamples: [0.5] }),
          maxActorMemoryGbytes: Schema.Number.annotate({ jsonSchemaExamples: [16] }),
          maxActorCount: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [100],
          }),
          maxActorTaskCount: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [1000],
          }),
          maxConcurrentActorJobs: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [256],
          }),
          maxTeamAccountSeatCount: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [9],
          }),
          dataRetentionDays: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [90],
          }),
          maxScheduleCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
          ),
          maxMonthlyUnblockerUnits: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [1000000] }),
          ),
        }),
        current: Schema.Struct({
          monthlyUsageUsd: Schema.Number.annotate({ jsonSchemaExamples: [43] }),
          monthlyActorComputeUnits: Schema.Number.annotate({ jsonSchemaExamples: [500.784475] }),
          monthlyExternalDataTransferGbytes: Schema.Number.annotate({
            jsonSchemaExamples: [3.00861903931946],
          }),
          monthlyProxySerps: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [34],
          }),
          monthlyResidentialProxyGbytes: Schema.Number.annotate({ jsonSchemaExamples: [0.4] }),
          actorMemoryGbytes: Schema.Number.annotate({ jsonSchemaExamples: [8] }),
          actorCount: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [31] }),
          actorTaskCount: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [130],
          }),
          activeActorJobCount: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [0],
          }),
          teamAccountSeatCount: Schema.Number.check(Schema.isInt()).annotate({
            jsonSchemaExamples: [5],
          }),
          scheduleCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [77] }),
          ),
          monthlyUnblockerUnits: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [1520] }),
          ),
        }),
      }),
    }),
  ),
})

export const putV2UsersMeLimitsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV2UsersUserIdUsageMonthlyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: ['HGzIk8z78YcAPEB'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2020-06-14'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1v21users1me1usage1monthlyGetResponses200ContentApplication1jsonSchema,
  ),
})

export const getV2UsersUserIdLimitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: ['HGzIk8z78YcAPEB'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1v21users1me1limitsGetResponses200ContentApplication1jsonSchema,
  ),
})

export const putV2UsersUserIdLimitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: ['HGzIk8z78YcAPEB'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema,
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV2IntegrationsGitHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({
            description:
              'The provider ID to use in the `providerId` path parameter: `github-app` for the GitHub App, or the ID of a\nconnected GitLab or Bitbucket integration.\n',
            jsonSchemaExamples: ['github-app'],
          }),
          provider: Schema.Literals(['github', 'gitlab', 'bitbucket']).annotate({
            jsonSchemaExamples: ['github'],
          }),
          workspaces: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({
                description:
                  'The workspace identifier to pass as `workspace` when creating a repository: the account or organization login\non GitHub, the numeric namespace ID on GitLab, or the workspace slug on Bitbucket.\n',
                jsonSchemaExamples: ['janedoe'],
              }),
              label: Schema.String.annotate({ jsonSchemaExamples: ['janedoe'] }),
            }).annotate({
              description:
                'A place the user can create a repository in, such as their own account or an organization, group or workspace they can access.',
            }),
          ).annotate({
            description:
              'The workspaces the account can create a repository in. Empty if listing them failed.',
          }),
          addWorkspaceUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL where the user can install the GitHub App on another account or organization. Only for the GitHub App.',
              jsonSchemaExamples: ['https://github.com/apps/apify/installations/new'],
            }),
          ),
        }).annotate({
          description: 'A connected git provider account the user can create repositories through.',
        }),
      ),
    }),
  ),
})

export const postV2IntegrationsGitProviderIdCreateRepoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.annotate({ jsonSchemaExamples: ['github-app'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        sshUrl: Schema.String.annotate({
          jsonSchemaExamples: ['git@github.com:janedoe/my-actor.git'],
        }),
        httpsUrl: Schema.String.annotate({
          jsonSchemaExamples: ['https://github.com/janedoe/my-actor.git'],
        }),
        htmlUrl: Schema.String.annotate({
          jsonSchemaExamples: ['https://github.com/janedoe/my-actor'],
        }),
      }).annotate({ description: 'URLs of a newly created repository.' }),
    }),
  ),
})

export const postV2IntegrationsGitProviderIdRegisterDeploymentKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ providerId: Schema.String.annotate({ jsonSchemaExamples: ['github-app'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        repoName: Schema.String.annotate({
          description: 'The normalized URL of the repository the key is registered on.',
          jsonSchemaExamples: ['https://github.com/janedoe/my-actor'],
        }),
      }),
    }),
  ),
})

export const getV2BrowserInfoHandler = defineHandler({})

export const putV2BrowserInfoHandler = defineHandler({})

export const postV2BrowserInfoHandler = defineHandler({})

export const deleteV2BrowserInfoHandler = defineHandler({})

export const postV2ToolsEncodeAndSignHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        encoded: Schema.String.annotate({
          jsonSchemaExamples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='],
        }),
      }),
    }),
  ),
})

export const postV2ToolsDecodeAndVerifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encoded: Schema.String.annotate({
        jsonSchemaExamples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Struct({
        decoded: Schema.Unknown.annotate({ description: 'The original object that was encoded.' }),
        encodedByUserId: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['wRwJZtadYvn4mBZmm'],
        }),
        isVerifiedUser: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
      }),
    }),
  ),
})
