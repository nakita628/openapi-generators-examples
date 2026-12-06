import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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
  query: v.partial(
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
  response: v.object({
    data: v.intersect([
      v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      v.object({
        items: v.array(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['br9CKmk457'] })),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-10-29T07:34:24.202Z'] }),
            ),
            modifiedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-10-30T07:34:24.202Z'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['MyAct'] })),
            username: v.pipe(v.string(), v.metadata({ examples: ['janedoe'] })),
            title: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['Hello World Example'] })),
            ),
            stats: v.optional(
              v.union([
                v.lazy(
                  () =>
                    Paths1v21actorsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStats,
                ),
                v.null(),
              ]),
            ),
          }),
        ),
      }),
    ]),
  }),
})

export const postV2ActorsHandler = defineHandler({
  json: v.partial(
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
              v.description('Maximum cost in USD that a pay-per-event run can charge to the user.'),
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
        v.description('The default settings applied to an Actor run. Can be overridden elsewhere.'),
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
  response: v.pipe(
    v.object({
      data: v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the Actor.'),
          v.metadata({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('The ID of the user who owns the Actor.'),
          v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the Actor.'),
          v.metadata({ examples: ['google-search-extractor'] }),
        ),
        username: v.pipe(
          v.string(),
          v.description('The username of the Actor owner.'),
          v.metadata({ examples: ['compass'] }),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Short description of the Actor, displayed in Apify Store and Console.'),
            v.metadata({ examples: ['Extract data from hundreds of places fast.'] }),
          ),
        ),
        restartOnError: v.optional(
          v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false], deprecated: true })),
        ),
        isPublic: v.pipe(
          v.boolean(),
          v.description('Whether the Actor is available to users in Apify Store.'),
          v.metadata({ examples: [false] }),
        ),
        actorPermissionLevel: v.optional(
          v.lazy(
            () =>
              Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
          ),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time the Actor was created. Follows the ISO 8601 format.'),
          v.metadata({ examples: ['2019-07-08T11:27:57.401Z'] }),
        ),
        modifiedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time the Actor was last modified. Follows the ISO 8601 format.',
          ),
          v.metadata({ examples: ['2019-07-08T14:01:05.546Z'] }),
        ),
        stats: v.pipe(
          v.partial(
            v.object({
              totalBuilds: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The total number of builds of the Actor.'),
                v.metadata({ examples: [9] }),
              ),
              totalRuns: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The total number of runs of the Actor.'),
                v.metadata({ examples: [16] }),
              ),
              totalUsers: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The total number of Actor users, including its owner.'),
                v.metadata({ examples: [6] }),
              ),
              totalUsers7Days: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of active users of the Actor in the last 7 days.'),
                v.metadata({ examples: [2] }),
              ),
              totalUsers30Days: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of active users of the Actor in the last 30 days.'),
                v.metadata({ examples: [6] }),
              ),
              totalUsers90Days: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of active users of the Actor in the last 90 days.'),
                v.metadata({ examples: [6] }),
              ),
              totalMetamorphs: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The total number of times a run of another Actor was [metamorphed](https://docs.apify.com/platform/actors/development/programming-interface/metamorph) into this Actor.',
                ),
                v.metadata({ examples: [2] }),
              ),
              lastRunStartedAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time the most recent run of the Actor started.'),
                v.metadata({ examples: ['2019-07-08T14:01:05.546Z'] }),
              ),
              actorReviewCount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of reviews the Actor has received in Apify Store.'),
                v.metadata({ examples: [69] }),
              ),
              actorReviewRating: v.pipe(
                v.number(),
                v.description('The average rating of the Actor in Apify Store.'),
                v.metadata({ examples: [4.7] }),
              ),
              bookmarkCount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of users who bookmarked the Actor in Apify Store.'),
                v.metadata({ examples: [1269] }),
              ),
              publicActorRunStats30Days: v.pipe(
                v.partial(
                  v.object({
                    ABORTED: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of runs that were aborted.'),
                      v.metadata({ examples: [2542] }),
                    ),
                    FAILED: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of runs that failed.'),
                      v.metadata({ examples: [1234] }),
                    ),
                    SUCCEEDED: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of runs that succeeded.'),
                      v.metadata({ examples: [732805] }),
                    ),
                    'TIMED-OUT': v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of runs that timed out.'),
                      v.metadata({ examples: [12556] }),
                    ),
                    TOTAL: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of runs.'),
                      v.metadata({ examples: [749137] }),
                    ),
                  }),
                ),
                v.description(
                  "Run status counts from the last 30 days. Only for public Actors.\nExcludes runs started by the Actor's owner.\n",
                ),
              ),
            }),
          ),
          v.description('Usage statistics and Apify Store metrics for the Actor.'),
        ),
        versions: v.pipe(
          v.array(
            v.lazy(
              () =>
                Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchemaPropertiesData,
            ),
          ),
          v.description(
            "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
          ),
        ),
        pricingInfos: v.optional(
          v.pipe(
            v.array(
              v.lazy(
                () =>
                  Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItems,
              ),
            ),
            v.description("The Actor's pricing records, including past ones."),
          ),
        ),
        defaultRunOptions: v.lazy(
          () =>
            Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesDefaultRunOptions,
        ),
        exampleRunInput: v.optional(
          v.union([
            v.lazy(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesExampleRunInputAnyOf0,
            ),
            v.null(),
          ]),
        ),
        isDeprecated: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the Actor is deprecated.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        deploymentKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The Actor's public SSH key, used as a deployment key for private Git repositories. Returned only by the get Actor endpoint.",
            ),
            v.metadata({ examples: ['ssh-rsa AAAA ...'] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Human-readable name of the Actor, displayed in Apify Store and Console.',
            ),
            v.metadata({ examples: ['Google Search Extractor'] }),
          ),
        ),
        taggedBuilds: v.optional(
          v.union([
            v.pipe(
              v.record(
                v.string(),
                v.union([
                  v.pipe(
                    v.partial(
                      v.object({
                        buildId: v.pipe(
                          v.string(),
                          v.description('The ID of the build associated with this tag.'),
                          v.metadata({ examples: ['z2EryhbfhgSyqj6Hn'] }),
                        ),
                        buildNumber: v.pipe(
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
                              ),
                            ),
                          ),
                          v.description(
                            'The build number/version string. Can be `null` for legacy builds that lack a valid build number.',
                          ),
                          v.metadata({ examples: ['0.0.2'] }),
                        ),
                        buildNumberInt: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The build number encoded as a single integer.'),
                          v.metadata({ examples: [42] }),
                        ),
                        finishedAt: v.pipe(
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          v.description('The timestamp when the build finished.'),
                          v.metadata({ examples: ['2019-06-10T11:15:49.286Z'] }),
                        ),
                      }),
                    ),
                    v.description('Information about a tagged build.'),
                  ),
                  v.null(),
                ]),
              ),
              v.description(
                'A dictionary mapping build tag names (e.g., "latest", "beta") to their build information.',
              ),
              v.metadata({
                examples: [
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
            ),
            v.null(),
          ]),
        ),
        actorStandby: v.optional(
          v.union([
            v.lazy(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
            ),
            v.null(),
          ]),
        ),
        readmeSummary: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "An AI-generated Markdown summary of the Actor's README, optimized for search and AI agents. Contains an overview and a list of use cases. Generated only for public Actors.",
            ),
          ),
        ),
        seoTitle: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console.",
            ),
            v.metadata({ examples: ['Web Scraper'] }),
          ),
        ),
        seoDescription: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Description of the Actor to display by search engines such as Google.'),
            v.metadata({
              examples: [
                'Crawls websites using Chrome and extracts data from pages using JavaScript.',
              ],
            }),
          ),
        ),
        pictureUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "URL of the Actor's icon, displayed on the Actor's page in Apify Store and Console.",
            ),
            v.metadata({
              examples: ['https://apify-image-uploads-prod.s3.amazonaws.com/.../actor-picture.png'],
            }),
          ),
        ),
        standbyUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "URL for sending requests to the Actor in Standby mode.\n`null` if the Standby mode isn't enabled.\n",
            ),
            v.metadata({ examples: ['https://jane35--my-actor.apify.actor'] }),
          ),
        ),
        notice: v.optional(
          v.pipe(
            v.nullable(v.picklist(['NONE', 'RESIDENTIAL_PROXY_REQUIRED', 'UNDER_MAINTENANCE'])),
            v.description(
              "A warning displayed on the Actor's page in Apify Store and Console. Can be set by the Actor's developer or automatically by Apify's quality checks.",
            ),
            v.metadata({ examples: ['UNDER_MAINTENANCE'] }),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
            ),
            v.metadata({ examples: [['DEVELOPER_TOOLS', 'OPEN_SOURCE']] }),
          ),
        ),
        isCritical: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the Actor is maintained by Apify.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        isGeneric: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the Actor is intended for developers. Set by Apify.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        isSourceCodeHidden: v.pipe(
          v.optional(v.boolean(), true),
          v.description("Whether the Actor's source files are hidden on its detail page."),
          v.metadata({ examples: [true] }),
        ),
        hasNoDataset: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the Actor stores results in a dataset. Set by Apify.'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    }),
    v.description('Response containing Actor data.'),
  ),
})

export const getV2ActorsActorIdHandler = defineHandler({
  param: v.object({
    actorId: v.pipe(v.string(), v.metadata({ examples: ['compass~google-maps-extractor'] })),
  }),
  response: Paths1v21actorsPostResponses201ContentApplication1jsonSchema,
})

export const putV2ActorsActorIdHandler = defineHandler({
  json: v.partial(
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
                            v.description('Human-readable title shown to users in the billing UI.'),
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
  response: Paths1v21actorsPostResponses201ContentApplication1jsonSchema,
})

export const deleteV2ActorsActorIdHandler = defineHandler({
  response: v.pipe(v.object({}), v.metadata({ examples: [{}] })),
})

export const getV2ActorsActorIdVersionsHandler = defineHandler({
  response: v.object({
    data: v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
      items: v.pipe(
        v.array(
          v.lazy(
            () =>
              Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchemaPropertiesData,
          ),
        ),
        v.description(''),
      ),
    }),
  }),
})

export const postV2ActorsActorIdVersionsHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    data: v.object({
      versionNumber: v.pipe(
        v.pipe(v.string(), v.regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/)),
        v.description(
          'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
        ),
        v.metadata({ examples: ['0.0'] }),
      ),
      sourceType: v.pipe(
        v.union([
          v.lazy(
            () =>
              Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesActVersionPropertiesSourceType,
          ),
          v.null(),
        ]),
        v.description('Where the source code of the version lives.'),
      ),
      envVars: v.optional(
        v.pipe(
          v.union([
            v.array(
              v.lazy(
                () =>
                  Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchemaPropertiesData,
              ),
            ),
            v.null(),
          ]),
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
          v.nullable(v.string()),
          v.description(
            'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
          ),
        ),
      ),
      tarballUrl: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'URL to download the source code from as a zip archive. Applies when the `sourceType` is `TARBALL`.',
          ),
        ),
      ),
      gitHubGistUrl: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'URL of the GitHub Gist to clone the source code from. Applies when the `sourceType` is `GITHUB_GIST`.',
          ),
        ),
      ),
      actorPath: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
          v.description(
            "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. When absent or `null`, the upload root is the Actor's directory. On a `TARBALL` version, only users with write access to the Actor get it. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
          ),
          v.metadata({ examples: ['actors/typescript-actor'] }),
        ),
      ),
      githubWebhookId: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'ID of the GitHub webhook that triggers a build on push. Present when build on push is enabled for a GitHub repository.',
          ),
        ),
      ),
      gitlabWebhookId: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'ID of the GitLab webhook that triggers a build on push. Present when build on push is enabled for a GitLab repository.',
          ),
        ),
      ),
      bitbucketWebhookId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'ID of the Bitbucket webhook that triggers a build on push. Present when build on push is enabled for a Bitbucket repository.',
          ),
        ),
      ),
    }),
  }),
})

export const getV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({
  param: v.object({ versionNumber: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })) }),
  response: Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchema,
})

export const putV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({})

export const postV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({})

export const deleteV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({
  response: v.pipe(v.object({}), v.metadata({ examples: [{}] })),
})

export const putV2ActorsActorIdVersionsVersionNumberBuildOnPushHandler = defineHandler({
  json: v.object({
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
})

export const getV2ActorsActorIdVersionsVersionNumberEnvVarsHandler = defineHandler({
  response: v.object({
    data: v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
      items: v.pipe(
        v.array(
          v.lazy(
            () =>
              Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchemaPropertiesData,
          ),
        ),
        v.description(''),
      ),
    }),
  }),
})

export const postV2ActorsActorIdVersionsVersionNumberEnvVarsHandler = defineHandler({
  json: v.object({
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
  response: v.object({
    data: v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the environment variable.'),
        v.metadata({ examples: ['MY_ENV_VAR'] }),
      ),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The value of the environment variable. If `isSecret` is `true`, this value isn't returned by the API.",
          ),
          v.metadata({ examples: ['my-value'] }),
        ),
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
      valueHash: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A short hash of the secret value, to detect value changes. Returned only for secret environment variables, in place of `value`.',
          ),
          v.metadata({ examples: ['a1b2c3'] }),
        ),
      ),
    }),
  }),
})

export const getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({
  param: v.object({ envVarName: v.pipe(v.string(), v.metadata({ examples: ['MY_ENV_VAR'] })) }),
  response:
    Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchema,
})

export const putV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({})

export const postV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({})

export const deleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({
  param: v.object({ envVarName: v.pipe(v.string(), v.metadata({ examples: ['MY_ENV_VAR'] })) }),
  response: v.pipe(v.object({}), v.metadata({ examples: [{}] })),
})

export const getV2ActorsActorIdWebhooksHandler = defineHandler({
  response: v.object({
    data: v.pipe(
      v.intersect([
        v.lazy(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        ),
        v.object({
          items: v.array(
            v.lazy(
              () =>
                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
            ),
          ),
        }),
      ]),
      v.description(
        'Paginated list of webhooks with all their fields, including `payloadTemplate`.',
      ),
    ),
  }),
})

export const getV2ActorsActorIdOauthConnectionsHandler = defineHandler({
  response: v.object({
    data: v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      items: v.array(
        v.pipe(
          v.object({
            _id: v.pipe(v.string(), v.metadata({ examples: ['kD9fm2Xp4cJq7Lw8N'] })),
            actorId: v.pipe(v.string(), v.metadata({ examples: ['zdc3Pyhyz3m8vjDeM'] })),
            oAuthProviderType: v.pipe(
              v.picklist(['CUSTOM', 'GOOGLE']),
              v.metadata({ examples: ['GOOGLE'] }),
            ),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2026-01-28T10:00:00.000Z'] }),
            ),
            modifiedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2026-01-28T10:00:00.000Z'] }),
            ),
            credentials: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    clientId: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1234567890-abc.apps.googleusercontent.com'] }),
                    ),
                    scope: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['https://www.googleapis.com/auth/drive.file'] }),
                    ),
                    label: v.pipe(
                      v.string(),
                      v.description('Display name of a `CUSTOM` provider.'),
                      v.metadata({ examples: ['My OAuth app'] }),
                    ),
                    imageUrl: v.pipe(
                      v.string(),
                      v.description('Logo URL of a `CUSTOM` provider.'),
                      v.metadata({ examples: ['https://example.com/logo.png'] }),
                    ),
                  }),
                ),
                v.description("The public part of the connection's OAuth client configuration."),
              ),
            ),
          }),
          v.description(
            'An OAuth connection configured on an Actor. Secret credentials are never returned.',
          ),
        ),
      ),
    }),
  }),
})

export const getV2ActorsActorIdBuildsHandler = defineHandler({
  response: Paths1v21actorBuildsGetResponses200ContentApplication1jsonSchema,
})

export const postV2ActorsActorIdBuildsHandler = defineHandler({
  query: v.object({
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
  response: v.pipe(
    v.object({
      data: v.pipe(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] })),
          actId: v.pipe(v.string(), v.metadata({ examples: ['janedoe~my-actor'] })),
          userId: v.pipe(v.string(), v.metadata({ examples: ['klmdEpoiojmdEMlk3'] })),
          startedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2019-11-30T07:34:24.202Z'] }),
          ),
          finishedAt: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.metadata({ examples: ['2019-12-12T09:30:12.202Z'] }),
            ),
          ),
          status: v.pipe(
            v.picklist([
              'READY',
              'RUNNING',
              'SUCCEEDED',
              'FAILED',
              'TIMING-OUT',
              'TIMED-OUT',
              'ABORTING',
              'ABORTED',
            ]),
            v.description('Status of an Actor job (run or build).'),
          ),
          meta: v.object({
            origin: Paths1v21actors1ActorId1runs1lastGetParameters2Schema,
            clientIp: v.optional(
              v.pipe(
                v.string(),
                v.description('IP address of the client that started the build.'),
                v.metadata({ examples: ['172.234.12.34'] }),
              ),
            ),
            userAgent: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'User agent of the client that started the build. Returned only to the Actor owner.',
                ),
                v.metadata({ examples: ['Mozilla/5.0 (iPad)'] }),
              ),
            ),
            githubActionsRunUrl: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'URL of the GitHub Actions run that started the build. Present only for builds started from CI.',
                ),
                v.metadata({
                  examples: ['https://github.com/apify/my-actor/actions/runs/123456789'],
                }),
              ),
            ),
            actorRunId: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'ID of the Actor run that started the build. Returned only to the Actor owner.',
                ),
                v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] }),
              ),
            ),
            webhookDispatchId: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'ID of the webhook dispatch that started the build. Returned only to the Actor owner.',
                ),
                v.metadata({ examples: ['Zib4xbZsmvZeK55ua'] }),
              ),
            ),
          }),
          stats: v.optional(
            v.union([
              v.partial(
                v.object({
                  durationMillis: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [1000] }),
                  ),
                  runTimeSecs: v.pipe(v.number(), v.metadata({ examples: [45.718] })),
                  computeUnits: v.pipe(v.number(), v.metadata({ examples: [0.0126994444444444] })),
                  imageSizeBytes: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [975770223] }),
                  ),
                }),
              ),
              v.null(),
            ]),
          ),
          options: v.optional(
            v.union([
              v.partial(
                v.object({
                  useCache: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
                  betaPackages: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
                  memoryMbytes: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [1024] }),
                  ),
                  diskMbytes: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [2048] }),
                  ),
                  tag: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The tag passed when starting the build. Present only when the `tag` parameter was used.',
                    ),
                    v.metadata({ examples: ['latest'] }),
                  ),
                  debug: v.pipe(
                    v.nullable(v.boolean()),
                    v.description('Whether this is a debug build. Present only on debug builds.'),
                  ),
                }),
              ),
              v.null(),
            ]),
          ),
          usage: v.optional(
            v.union([
              v.partial(
                v.object({
                  ACTOR_COMPUTE_UNITS: v.pipe(
                    v.nullable(v.number()),
                    v.metadata({ examples: [0.08] }),
                  ),
                }),
              ),
              v.null(),
            ]),
          ),
          usageTotalUsd: v.optional(
            v.pipe(
              v.nullable(v.number()),
              v.description(
                'Total cost in USD for this build. Requires authentication token to access.',
              ),
              v.metadata({ examples: [0.02] }),
            ),
          ),
          usageUsd: v.optional(
            v.pipe(
              v.union([
                v.lazy(
                  () =>
                    Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesUsageAnyOf0,
                ),
                v.null(),
              ]),
              v.description(
                'Platform usage costs breakdown in USD for this build. Requires authentication token to access.',
              ),
            ),
          ),
          inputSchema: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['{\\n  "title": "Schema for ... }'], deprecated: true }),
            ),
          ),
          readme: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['# Magic Actor\\nThis Actor is magic.'], deprecated: true }),
            ),
          ),
          changelog: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.metadata({
                examples: ['# Changelog\\n## 0.1.1\\n- Initial release'],
                deprecated: true,
              }),
            ),
          ),
          exitCode: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Exit code of the build process. Set when the build finishes.'),
              v.metadata({ examples: [0] }),
            ),
          ),
          gitCommitId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'ID of the Git commit the build was created from. Present only for builds from a Git repository.',
              ),
              v.metadata({ examples: ['5f1d2b3c4a5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a'] }),
            ),
          ),
          gitBranchName: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Name of the Git branch the build was created from. Present only for builds from a Git repository.',
              ),
              v.metadata({ examples: ['main'] }),
            ),
          ),
          createdByOrganizationMemberUserId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'ID of the organization member who started the build. Present only for builds started in an organization account.',
              ),
              v.metadata({ examples: ['klmdEpoiojmdEMlk3'] }),
            ),
          ),
          buildNumber: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/),
            ),
            v.metadata({ examples: ['0.1.1'] }),
          ),
          imageDigest: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Digest of the built Docker image manifest, without the `sha256:` prefix. Compare digests of two builds to find out whether their image contents differ. `null` if the digest is not available.',
              ),
              v.metadata({
                examples: ['1b2f1e8c0d5a4c7f9e3b6a2d8c4e0f7a5b9d3c1e6f8a2b4d0c7e9f1a3b5d7c9e'],
              }),
            ),
          ),
          actVersion: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  sourceType: v.picklist([
                    'SOURCE_FILES',
                    'GIT_REPO',
                    'TARBALL',
                    'GITHUB_GIST',
                    'SOURCE_CODE',
                  ]),
                  buildTag: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The build tag of the Actor version this build was created from. Can be `null` when the version has no build tag, in which case the build is tagged on success only if the `tag` parameter was passed when starting it.',
                    ),
                    v.metadata({ examples: ['experimental'] }),
                  ),
                  versionNumber: v.pipe(
                    v.pipe(v.string(), v.regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/)),
                    v.metadata({ examples: ['0.0'] }),
                  ),
                  gitRepoUrl: v.pipe(
                    v.string(),
                    v.description(
                      'URL of the git repository, present when sourceType is GIT_REPO.',
                    ),
                    v.metadata({
                      examples: [
                        'https://github.com/apifytech/actor-crawler.git#experimental:web-scraper',
                      ],
                    }),
                  ),
                  sourceFiles: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          format: v.optional(
                            v.pipe(
                              v.picklist(['BASE64', 'TEXT']),
                              v.description(
                                "Format of the file's content, `TEXT` for plain text and `BASE64` for encoded content.",
                              ),
                              v.metadata({ examples: ['TEXT'] }),
                            ),
                          ),
                          content: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'The contents of the file. Interpreted based on the value of `format`.',
                              ),
                              v.metadata({
                                examples: ["console.log('This is the main.js file');"],
                              }),
                            ),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              "The path of the file relative to the Actor's root directory.",
                            ),
                            v.metadata({ examples: ['src/main.js'] }),
                          ),
                        }),
                        v.description("Represents a single file in the Actor's source code."),
                      ),
                    ),
                    v.description('Inline source files, present when sourceType is SOURCE_FILES.'),
                  ),
                  gitHubGistUrl: v.pipe(
                    v.string(),
                    v.description(
                      'URL of the GitHub Gist, present when sourceType is GITHUB_GIST.',
                    ),
                    v.metadata({
                      examples: [
                        'https://gist.github.com/jancurn/2dd8fa0dd5bf9ea2b4d5a6e0f6a0e8c5',
                      ],
                    }),
                  ),
                  tarballUrl: v.pipe(
                    v.string(),
                    v.description(
                      'URL of the tarball or ZIP file, present when sourceType is TARBALL. Returned only to the Actor owner.',
                    ),
                    v.metadata({ examples: ['https://example.com/my-actor.zip'] }),
                  ),
                  actorPath: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "The Actor's directory inside the uploaded source, present when the version sets it. Applies when sourceType is SOURCE_FILES or TARBALL. On a TARBALL version, only users with write access to the Actor get it.",
                    ),
                    v.metadata({ examples: ['actors/typescript-actor'] }),
                  ),
                }),
              ),
              v.description('Snapshot of the Actor version that this build was created from.'),
            ),
          ),
          actorDefinition: v.optional(
            v.union([
              v.pipe(
                v.partial(
                  v.object({
                    actorSpecification: v.pipe(
                      v.literal(1),
                      v.description(
                        'The Actor specification version that this Actor follows. This property must be set to 1.',
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('The name of the Actor.')),
                    title: v.pipe(
                      v.string(),
                      v.description(
                        'The human-readable display title of the Actor, shown in Apify Console and Apify Store.',
                      ),
                    ),
                    description: v.pipe(v.string(), v.description('The description of the Actor.')),
                    version: v.pipe(
                      v.pipe(v.string(), v.regex(/^[0-9]+(\.[0-9]+)+$/)),
                      v.description(
                        'The version of the Actor, typically a dot-separated sequence of numbers (e.g., `0.1`, `1.0`, or `0.0.1`).',
                      ),
                    ),
                    buildTag: v.pipe(
                      v.string(),
                      v.description(
                        "The tag name to be applied to a successful build of the Actor. Defaults to 'latest' if not specified.",
                      ),
                    ),
                    meta: v.pipe(
                      v.partial(
                        v.object({
                          templateId: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the template from which the Actor was created.',
                            ),
                          ),
                          generatedBy: v.pipe(
                            v.string(),
                            v.description('The tool or model that generated the Actor.'),
                          ),
                        }),
                      ),
                      v.description('Additional information about the Actor.'),
                    ),
                    environmentVariables: v.pipe(
                      v.record(v.string(), v.string()),
                      v.description(
                        'A map of environment variables to be used during local development and deployment.',
                      ),
                    ),
                    dockerfile: v.pipe(
                      v.string(),
                      v.description(
                        'The path to the Dockerfile used for building the Actor on the platform, relative to the `.actor/` directory.',
                      ),
                    ),
                    dockerContextDir: v.pipe(
                      v.string(),
                      v.description(
                        'The path to the directory used as the Docker context when building the Actor, relative to the `.actor/` directory.',
                      ),
                    ),
                    readme: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The path to the README file for the Actor, relative to the `.actor/` directory.',
                      ),
                    ),
                    input: v.pipe(
                      v.nullable(v.object({})),
                      v.description(
                        'The input schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/input-schema)',
                      ),
                    ),
                    output: v.pipe(
                      v.nullable(v.object({})),
                      v.description(
                        'The output schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/output-schema)',
                      ),
                    ),
                    changelog: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "The path to the CHANGELOG file displayed in the Actor's information tab, relative to the `.actor/` directory.",
                      ),
                    ),
                    storages: v.partial(
                      v.object({
                        dataset: v.pipe(
                          v.object({}),
                          v.description(
                            'Defines the schema of items in your dataset, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/dataset-schema)',
                          ),
                        ),
                        datasets: v.pipe(
                          v.record(v.string(), v.object({})),
                          v.description(
                            "Maps dataset aliases to the schemas of the Actor's datasets, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/dataset-schema/multiple-datasets)",
                          ),
                        ),
                        keyValueStore: v.pipe(
                          v.object({}),
                          v.description(
                            "Defines the schema of the Actor's default key-value store, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/key-value-store-schema)",
                          ),
                        ),
                      }),
                    ),
                    defaultMemoryMbytes: v.pipe(
                      v.union([
                        v.pipe(
                          v.string(),
                          v.metadata({ examples: ['get(input', 'startUrls.length', '1) * 1024'] }),
                        ),
                        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1024] })),
                      ]),
                      v.description(
                        'Specifies the default amount of memory in megabytes to be used when the Actor is started. Can be an integer or a [dynamic memory expression](/actors/development/actor-definition/dynamic-actor-memory).',
                      ),
                    ),
                    minMemoryMbytes: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(128)),
                      v.description(
                        'Specifies the minimum amount of memory in megabytes required by the Actor.',
                      ),
                    ),
                    maxMemoryMbytes: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(128)),
                      v.description(
                        'Specifies the maximum amount of memory in megabytes required by the Actor.',
                      ),
                    ),
                    usesStandbyMode: v.pipe(
                      v.boolean(),
                      v.description('Specifies whether Standby mode is enabled for the Actor.'),
                    ),
                    webServerSchema: v.pipe(
                      v.object({}),
                      v.description(
                        'The OpenAPI v3 specification of the web server running in the Actor, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/web-server-schema)',
                      ),
                    ),
                    webServerMcpPath: v.pipe(
                      v.string(),
                      v.description(
                        "The HTTP path where the Actor's web server exposes its MCP (Model Context Protocol) server, for example `/mcp`.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  'The definition of the Actor, the full specification of this field can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/actor-json)',
                ),
              ),
              v.null(),
            ]),
          ),
        }),
        v.metadata({
          examples: [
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
              options: {
                useCache: false,
                betaPackages: false,
                memoryMbytes: 1024,
                diskMbytes: 2048,
              },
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
      ),
    }),
    v.description('Response containing Actor build data.'),
  ),
})

export const getV2ActorsActorIdBuildsDefaultHandler = defineHandler({
  response: Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const getV2ActorsActorIdBuildsBuildIdOpenapiJsonHandler = defineHandler({
  response: v.pipe(v.object({}), v.description('A standard OpenAPI 3.x JSON document.')),
})

export const getV2ActorsActorIdBuildsBuildIdHandler = defineHandler({
  response: Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const postV2ActorsActorIdBuildsBuildIdAbortHandler = defineHandler({
  response: Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const getV2ActorsActorIdRunsHandler = defineHandler({
  response: v.object({
    data: v.intersect([
      v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      v.object({
        items: v.array(
          v.lazy(
            () =>
              Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
          ),
        ),
      }),
    ]),
  }),
})

export const postV2ActorsActorIdRunsHandler = defineHandler({
  query: v.partial(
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
      webhooks: v.pipe(v.string(), v.metadata({ examples: ['dGhpcyBpcyBqdXN0IGV4YW1wbGUK...'] })),
      forcePermissionLevel: v.pipe(
        v.picklist(['LIMITED_PERMISSIONS', 'FULL_PERMISSIONS']),
        v.metadata({ examples: ['LIMITED_PERMISSIONS'] }),
      ),
    }),
  ),
  json: v.object({}),
  response: Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
})

export const getV2ActorsActorIdRunSyncHandler = defineHandler({
  query: v.partial(
    v.object({ outputRecordKey: v.pipe(v.string(), v.metadata({ examples: ['OUTPUT'] })) }),
  ),
  response: v.object({}),
})

export const postV2ActorsActorIdRunSyncHandler = defineHandler({
  json: v.object({}),
  response: v.object({}),
})

export const getV2ActorsActorIdRunSyncGetDatasetItemsHandler = defineHandler({
  query: v.partial(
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
  response: v.array(v.object({})),
})

export const postV2ActorsActorIdRunSyncGetDatasetItemsHandler = defineHandler({
  json: v.object({}),
  response: v.array(v.object({})),
})

export const postV2ActorsActorIdValidateInputHandler = defineHandler({
  query: v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['0.1.234'] })) })),
  json: v.object({}),
  response: v.object({
    valid: v.pipe(
      v.boolean(),
      v.description(
        'Always `true`. The endpoint responds with `200` only when the input\npasses validation. Invalid input returns a `400` error.\n',
      ),
    ),
  }),
})

export const postV2ActorsActorIdRunsRunIdResurrectHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastHandler = defineHandler({
  query: v.partial(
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
  response: Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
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
  query: v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['beta'] })) })),
})

export const postV2ActorsActorIdRunsLastRebootHandler = defineHandler({})

export const getV2ActorsActorIdRunsRunIdHandler = defineHandler({
  response: Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
})

export const postV2ActorsActorIdRunsRunIdAbortHandler = defineHandler({})

export const postV2ActorsActorIdRunsRunIdMetamorphHandler = defineHandler({
  query: v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['beta'] })) })),
})

export const getV2ActorTasksHandler = defineHandler({
  response: v.object({
    data: v.intersect([
      v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      v.object({
        items: v.array(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['zdc3Pyhyz3m8vjDeM'] })),
            userId: v.pipe(v.string(), v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] })),
            actId: v.pipe(v.string(), v.metadata({ examples: ['asADASadYvn4mBZmm'] })),
            actName: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['my-actor'] })),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['my-task'] })),
            title: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My task'] })),
            ),
            username: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['janedoe'] })),
            ),
            actUsername: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['janedoe'] })),
            ),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2018-10-26T07:23:14.855Z'] }),
            ),
            modifiedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2018-10-26T13:30:49.578Z'] }),
            ),
            stats: v.optional(
              v.union([
                v.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesStatsAnyOf0,
                ),
                v.null(),
              ]),
            ),
            isPublic: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
          }),
        ),
      }),
    ]),
  }),
})

export const postV2ActorTasksHandler = defineHandler({
  json: v.intersect([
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
  response: v.pipe(
    v.object({
      data: v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
      ),
    }),
    v.description('Response containing Actor task data.'),
    v.metadata({
      examples: [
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
  param: v.object({
    actorTaskId: v.pipe(v.string(), v.metadata({ examples: ['janedoe~my-task'] })),
  }),
  response: v.object({
    data: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['zdc3Pyhyz3m8vjDeM'] })),
      userId: v.pipe(v.string(), v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] })),
      actId: v.pipe(v.string(), v.metadata({ examples: ['asADASadYvn4mBZmm'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['my-task'] })),
      nameLowerCase: v.optional(
        v.pipe(
          v.string(),
          v.description('Task name in lowercase.'),
          v.metadata({ examples: ['my-task'] }),
        ),
      ),
      username: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['janedoe'] }))),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2018-10-26T07:23:14.855Z'] }),
      ),
      modifiedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2018-10-26T13:30:49.578Z'] }),
      ),
      removedAt: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      stats: v.optional(
        v.union([
          v.partial(
            v.object({
              totalRuns: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [15] })),
              lastRunStartedAt: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description(
                  "Time when the last run of the task started. In the task list, it's `null` if the task has no runs. In a single task, it's omitted if the task has no runs.",
                ),
                v.metadata({ examples: ['2019-11-30T07:34:24.202Z'] }),
              ),
            }),
          ),
          v.null(),
        ]),
      ),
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
      standbyUrl: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      isPublic: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      publicConfig: v.optional(
        v.union([
          v.pipe(
            v.partial(
              v.object({
                publishedAt: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description(
                    "Time when the task was published, or `null` if the task isn't published.\nThis field is server-controlled. To publish or unpublish a task, use the\n[Update Actor task](/api/v2/actor-task-put) endpoint and set `isPublic`.\n",
                  ),
                  v.metadata({ examples: ['2025-06-16T09:20:45.777Z'], readOnly: true }),
                ),
                seoTitle: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(60))),
                  v.description(
                    'Name of the Actor task to display by search engines such as Google. Defaults to the task\ntitle. At most 60 characters.\n',
                  ),
                  v.metadata({ examples: ['Scrape data from a website'] }),
                ),
                seoDescription: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(160))),
                  v.description(
                    'Description of the Actor task to display by search engines such as Google. Defaults to the\ntask description. At most 160 characters.\n',
                  ),
                ),
                inputSchemaFields: v.pipe(
                  v.nullable(v.array(v.string())),
                  v.description(
                    'Names of the task input fields displayed on the public task page.',
                  ),
                ),
                datasetName: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Name of the dataset from the Actor's dataset schema whose results are displayed. When\n`null`, the Actor's default dataset is used. That is, the only dataset the Actor declares,\nor the one named `default` when it declares several.\n",
                  ),
                ),
                datasetView: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Key of the dataset view from the Actor's dataset schema used to display results. Must be\none of the views declared on the resolved dataset. You can't publish a task without it.\n",
                  ),
                ),
                categorization: v.pipe(
                  v.nullable(v.string()),
                  v.description('ID of the use-case category of the task.'),
                ),
                highlightedFields: v.pipe(
                  v.nullable(v.array(v.string())),
                  v.description('Names of the dataset fields highlighted on the public task page.'),
                ),
                faq: v.pipe(
                  v.nullable(v.array(v.object({ question: v.string(), answer: v.string() }))),
                  v.description('Frequently asked questions displayed on the public task page.'),
                ),
              }),
            ),
            v.description(
              "Public-facing configuration of a published task, used by the task's public landing page.\nThe task's publication state is determined by `publishedAt` - a task is published when\n`publishedAt` is set and unpublished when it is `null`.\n",
            ),
          ),
          v.null(),
        ]),
      ),
    }),
  }),
})

export const putV2ActorTasksActorTaskIdHandler = defineHandler({
  json: v.partial(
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
            examples: [{ startUrls: [{ url: 'https://example.com' }], maxRequestsPerCrawl: 100 }],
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
  response: v.object({
    data: v.lazy(
      () =>
        Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
    ),
  }),
})

export const deleteV2ActorTasksActorTaskIdHandler = defineHandler({ response: v.object({}) })

export const getV2ActorTasksActorTaskIdInputHandler = defineHandler({ response: v.object({}) })

export const putV2ActorTasksActorTaskIdInputHandler = defineHandler({
  json: v.object({}),
  response: v.object({}),
})

export const getV2ActorTasksActorTaskIdWebhooksHandler = defineHandler({
  response: v.object({
    data: v.intersect([
      v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      v.object({
        items: v.array(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['YiKoxjkaS9gjGTqhF'] })),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-12-12T07:34:14.202Z'] }),
            ),
            modifiedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-12-13T08:36:13.202Z'] }),
            ),
            userId: v.pipe(v.string(), v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] })),
            isAdHoc: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
            isEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
            actionType: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Type of action the webhook performs: `HTTP_REQUEST`, `SLACK_MESSAGE`, `GOOGLE_MAIL`, `GOOGLE_DRIVE` or `GITHUB_ISSUE`.',
                ),
                v.metadata({ examples: ['HTTP_REQUEST'] }),
              ),
            ),
            isApifyIntegration: v.optional(
              v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
            ),
            shouldInterpolateStrings: v.optional(
              v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
            ),
            eventTypes: v.pipe(
              v.array(
                v.lazy(
                  () =>
                    Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
                ),
              ),
              v.metadata({ examples: [['ACTOR.RUN.SUCCEEDED']] }),
            ),
            condition: v.lazy(
              () =>
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
            ),
            ignoreSslErrors: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            doNotRetry: v.optional(
              v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
            ),
            requestUrl: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description(
                  'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                ),
                v.metadata({ examples: ['http://example.com/'] }),
              ),
            ),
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
            title: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Notify on failure'] })),
            ),
            description: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['this is webhook description'] }),
              ),
            ),
            slackMessage: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    userIntegrationId: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['kLcd8Z4dzXN1z3QzS'] }),
                    ),
                    channelId: v.pipe(v.string(), v.metadata({ examples: ['C01234ABCDE'] })),
                    messageTemplate: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Actor run {{resource.id}} finished.'] }),
                    ),
                  }),
                ),
                v.description(
                  'Slack message configuration. Present only when `actionType` is `SLACK_MESSAGE`.',
                ),
              ),
            ),
            googleMail: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    userIntegrationId: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['kLcd8Z4dzXN1z3QzS'] }),
                    ),
                    emailTo: v.pipe(
                      v.array(v.string()),
                      v.metadata({ examples: [['bob@example.com']] }),
                    ),
                    subject: v.pipe(v.string(), v.metadata({ examples: ['Actor run finished'] })),
                    body: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Actor run {{resource.id}} finished.'] }),
                    ),
                    attachmentFormat: v.pipe(
                      v.nullable(v.string()),
                      v.metadata({ examples: ['csv'] }),
                    ),
                    attachmentTransformation: v.lazy(
                      () =>
                        Paths1v21webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrivePropertiesTransformation,
                    ),
                  }),
                ),
                v.description(
                  'Gmail email configuration. Present only when `actionType` is `GOOGLE_MAIL`.',
                ),
              ),
            ),
            googleDrive: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    userIntegrationId: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['kLcd8Z4dzXN1z3QzS'] }),
                    ),
                    filename: v.pipe(v.string(), v.metadata({ examples: ['results'] })),
                    format: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['json'] })),
                    transformation: v.pipe(
                      v.partial(
                        v.object({
                          fields: v.pipe(
                            v.array(v.string()),
                            v.metadata({ examples: [['title', 'url']] }),
                          ),
                          omit: v.pipe(v.array(v.string()), v.metadata({ examples: [['html']] })),
                        }),
                      ),
                      v.description(
                        'Selects which dataset item fields are included in the output.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Google Drive upload configuration. Present only when `actionType` is `GOOGLE_DRIVE`.',
                ),
              ),
            ),
            githubIssue: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    userIntegrationId: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['kLcd8Z4dzXN1z3QzS'] }),
                    ),
                    repository: v.pipe(v.string(), v.metadata({ examples: ['apify/apify-docs'] })),
                    title: v.pipe(v.string(), v.metadata({ examples: ['Actor run failed'] })),
                    body: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Actor run {{resource.id}} failed.'] }),
                    ),
                  }),
                ),
                v.description(
                  'GitHub issue configuration. Present only when `actionType` is `GITHUB_ISSUE`.',
                ),
              ),
            ),
            lastDispatch: v.optional(
              v.union([
                v.object({
                  status: v.lazy(
                    () =>
                      Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
                  ),
                  finishedAt: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.metadata({ examples: ['2019-12-13T08:36:13.202Z'] }),
                    ),
                  ),
                  removedAt: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  ),
                }),
                v.null(),
              ]),
            ),
            stats: v.optional(
              v.union([
                v.partial(
                  v.object({
                    totalDispatches: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ examples: [1] }),
                    ),
                  }),
                ),
                v.null(),
              ]),
            ),
          }),
        ),
      }),
    ]),
  }),
})

export const getV2ActorTasksActorTaskIdRunsHandler = defineHandler({
  response: v.object({
    data: v.intersect([
      v.pipe(
        v.object({
          total: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The total number of items available across all pages.'),
            v.metadata({ examples: [1] }),
          ),
          offset: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The starting position for this page of results.'),
            v.metadata({ examples: [0] }),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The maximum number of items returned per page.'),
            v.metadata({ examples: [1000] }),
          ),
          desc: v.pipe(
            v.boolean(),
            v.description('Whether the results are sorted in descending order.'),
            v.metadata({ examples: [false] }),
          ),
          count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The number of items returned in this response.'),
            v.metadata({ examples: [1] }),
          ),
        }),
        v.description('Common pagination fields for list responses.'),
      ),
      v.object({
        items: v.array(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] })),
            actId: v.pipe(v.string(), v.metadata({ examples: ['HDSasDasz78YcAPEB'] })),
            userId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['7sT5jcggjjA9fNcxF'] }))),
            actorTaskId: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['KJHSKHausidyaJKHs'] })),
            ),
            status: v.lazy(
              () =>
                Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
            ),
            startedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-11-30T07:34:24.202Z'] }),
            ),
            finishedAt: v.optional(
              v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.metadata({ examples: ['2019-12-12T09:30:12.202Z'] }),
              ),
            ),
            buildId: v.pipe(v.string(), v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] })),
            buildNumber: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/),
                ),
                v.metadata({ examples: ['0.0.2'] }),
              ),
            ),
            buildNumberInt: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10000] })),
            ),
            meta: v.object({
              origin: Paths1v21actors1ActorId1runs1lastGetParameters2Schema,
              clientIp: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('IP address of the client that started the run.'),
                ),
              ),
              userAgent: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('User agent of the client that started the run.'),
                ),
              ),
              scheduleId: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('ID of the schedule that triggered the run.'),
                ),
              ),
              scheduledAt: v.optional(
                v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('Time when the run was scheduled.'),
                ),
              ),
              actorRunId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'ID of the Actor run that started this run. Present only when the run was started from another run.',
                  ),
                  v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] }),
                ),
              ),
              webhookDispatchId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'ID of the webhook dispatch that started the run. Present only when the run was started by a webhook.',
                  ),
                  v.metadata({ examples: ['asdLZtadYvn4mBZmm'] }),
                ),
              ),
              scheduledAct2Id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'ID of the schedule action that started the Actor. Present only on runs of Actors started by a schedule.',
                  ),
                  v.metadata({ examples: ['c6KfSgoQzFhMk3etc'] }),
                ),
              ),
              scheduledActorTaskId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'ID of the schedule action that started the Actor task. Present only on runs of tasks started by a schedule.',
                  ),
                  v.metadata({ examples: ['c6KfSgoQzFhMk3etc'] }),
                ),
              ),
            }),
            usageTotalUsd: v.pipe(v.number(), v.metadata({ examples: [0.2] })),
            defaultKeyValueStoreId: v.pipe(
              v.string(),
              v.metadata({ examples: ['sfAjeR4QmeJCQzTfe'] }),
            ),
            defaultDatasetId: v.pipe(v.string(), v.metadata({ examples: ['3ZojQDdFTsyE7Moy4'] })),
            defaultRequestQueueId: v.pipe(
              v.string(),
              v.metadata({ examples: ['so93g2shcDzK3pA85'] }),
            ),
            standby: v.optional(
              v.pipe(
                v.union([
                  v.lazy(
                    () =>
                      Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStandbyAnyOf0,
                  ),
                  v.null(),
                ]),
                v.description(
                  'Standby configuration of the run. `null` for runs that are not Actor Standby runs.',
                ),
              ),
            ),
          }),
        ),
      }),
    ]),
  }),
})

export const postV2ActorTasksActorTaskIdRunsHandler = defineHandler({
  json: v.object({}),
  response: v.object({
    data: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Unique identifier of the Actor run.'),
          v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] }),
        ),
        actId: v.pipe(
          v.string(),
          v.description('ID of the Actor that was run.'),
          v.metadata({ examples: ['HDSasDasz78YcAPEB'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('ID of the user who started the run.'),
          v.metadata({ examples: ['7sT5jcggjjA9fNcxF'] }),
        ),
        actorTaskId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('ID of the Actor task, if the run was started from a task.'),
            v.metadata({ examples: ['KJHSKHausidyaJKHs'] }),
          ),
        ),
        startedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time when the Actor run started.'),
          v.metadata({ examples: ['2019-11-30T07:34:24.202Z'] }),
        ),
        finishedAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Time when the Actor run finished.'),
            v.metadata({ examples: ['2019-12-12T09:30:12.202Z'] }),
          ),
        ),
        status: v.pipe(
          v.lazy(
            () =>
              Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
          ),
          v.description('Current status of the Actor run.'),
        ),
        statusMessage: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Detailed message about the run status.'),
            v.metadata({ examples: ['Actor is running'] }),
          ),
        ),
        isStatusMessageTerminal: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the status message is terminal (final).'),
            v.metadata({ examples: [false] }),
          ),
        ),
        meta: v.pipe(
          v.lazy(
            () =>
              Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesMeta,
          ),
          v.description('Metadata about the Actor run.'),
        ),
        pricingInfo: v.optional(
          v.pipe(
            v.lazy(
              () =>
                Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItems,
            ),
            v.description('Pricing information for the Actor.'),
          ),
        ),
        stats: v.pipe(
          v.partial(
            v.object({
              inputBodyLen: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
                v.metadata({ examples: [240] }),
              ),
              migrationCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.metadata({ examples: [0] }),
              ),
              rebootCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.metadata({ examples: [0] }),
              ),
              restartCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.metadata({ examples: [0] }),
              ),
              resurrectCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.metadata({ examples: [2] }),
              ),
              memAvgBytes: v.pipe(v.number(), v.metadata({ examples: [267874071.9] })),
              memMaxBytes: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.metadata({ examples: [404713472] }),
              ),
              memCurrentBytes: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.metadata({ examples: [0] }),
              ),
              cpuAvgUsage: v.pipe(v.number(), v.metadata({ examples: [33.7532101107538] })),
              cpuMaxUsage: v.pipe(v.number(), v.metadata({ examples: [169.650735534941] })),
              cpuCurrentUsage: v.pipe(v.number(), v.metadata({ examples: [0] })),
              netRxBytes: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.metadata({ examples: [103508042] }),
              ),
              netTxBytes: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.metadata({ examples: [4854600] }),
              ),
              durationMillis: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.metadata({ examples: [248472] }),
              ),
              runTimeSecs: v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.metadata({ examples: [248.472] }),
              ),
              metamorph: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.metadata({ examples: [0] }),
              ),
              computeUnits: v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.metadata({ examples: [0.13804] }),
              ),
            }),
          ),
          v.description('Statistics of the Actor run.'),
        ),
        chargedEventCounts: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.number(), v.integer())),
            v.description(
              "A map of charged event types to their counts. The keys are event type identifiers defined by the Actor's pricing model (pay-per-event), and the values are the number of times each event was charged during this run.",
            ),
            v.metadata({
              examples: [{ 'actor-start': 1, 'page-crawled': 150, 'data-extracted': 75 }],
            }),
          ),
        ),
        accountedChargedEventCounts: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.pipe(v.number(), v.integer()))),
            v.description(
              'A map of charged event types to the number of their charges that have already been accounted for billing. Present only for pay-per-event Actors.',
            ),
            v.metadata({ examples: [{ 'actor-start': 1, 'page-crawled': 150 }] }),
          ),
        ),
        eventUsage: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.object({
                  eventTotalUsd: v.pipe(
                    v.number(),
                    v.description('Total cost of all charges of this event in USD.'),
                    v.metadata({ examples: [0.15] }),
                  ),
                  eventTitle: v.pipe(
                    v.string(),
                    v.description('Human-readable title of the event.'),
                    v.metadata({ examples: ['Page crawled'] }),
                  ),
                }),
                v.description('Cost of a single pay-per-event event type charged during the run.'),
              ),
            ),
            v.description(
              "Cost breakdown of the pay-per-event charges in USD, keyed by event type. Present only for pay-per-event runs, and not when the run was started by the Actor's owner.",
            ),
          ),
        ),
        externalChargedTotalUsd: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Total price in USD of the pay-per-event charges made to other users. Present only on multi-tenant Standby runs.',
            ),
            v.metadata({ examples: [0.5] }),
          ),
        ),
        standby: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.object({
                  deployment: v.pipe(
                    v.picklist([
                      'SINGLE_TENANT',
                      'MULTI_TENANT_OWNER_PAID',
                      'MULTI_TENANT_FREE_USERS',
                      'MULTI_TENANT_PAYING_USERS',
                    ]),
                    v.description(
                      "Which pool the Server Actor run serves. `SINGLE_TENANT` is a private instance in the caller's account.\nThe `MULTI_TENANT_*` pools run in the Actor owner's account and serve many callers;\ncharges in them require a `requestId` (see the charge endpoint).\n",
                    ),
                    v.metadata({ examples: ['MULTI_TENANT_PAYING_USERS'] }),
                  ),
                }),
                v.description(
                  'Standby configuration of the run. Present only on Actor Standby runs.',
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Server Actor deployment of this run, `null` for runs not started by a Server Actor request.',
            ),
          ),
        ),
        integrationTracking: v.optional(
          v.pipe(
            v.lazy(
              () =>
                Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesIntegrationTracking,
            ),
            v.description('Present only when the run was started by a third-party integration.'),
          ),
        ),
        createdByOrganizationMemberUserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the organization member who started the run. Present only for runs started on behalf of an organization.',
            ),
            v.metadata({ examples: ['7sT5jcggjjA9fNcxF'] }),
          ),
        ),
        consoleUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL of the run in Apify Console. Returned only by the [Get Actor run](/api/v2/actor-run-get) endpoint.',
            ),
            v.metadata({ examples: ['https://console.apify.com/view/runs/HG7ML7M8z78YcAPEB'] }),
          ),
        ),
        output: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.url())),
            v.description(
              'Output links of the run, generated from the output schema of the Actor build. Present only if the build defines an output schema.',
            ),
            v.metadata({
              examples: [{ results: 'https://api.apify.com/v2/datasets/wmKPijuyDnPZAPRMk/items' }],
            }),
          ),
        ),
        options: v.pipe(
          v.object({
            build: v.pipe(v.string(), v.metadata({ examples: ['latest'] })),
            timeoutSecs: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.metadata({ examples: [300] }),
            ),
            memoryMbytes: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(128), v.maxValue(32768)),
              v.metadata({ examples: [1024] }),
            ),
            diskMbytes: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.metadata({ examples: [2048] }),
            ),
            restartOnError: v.optional(
              v.pipe(
                v.nullable(v.boolean()),
                v.description('Whether to automatically restart the run if it fails.'),
                v.metadata({ examples: [false] }),
              ),
            ),
            maxItems: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
                v.metadata({ examples: [1000] }),
              ),
            ),
            maxTotalChargeUsd: v.optional(
              v.pipe(v.nullable(v.pipe(v.number(), v.minValue(0))), v.metadata({ examples: [5] })),
            ),
            isMaxTotalChargeUsdSetByUser: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the user explicitly set `maxTotalChargeUsd` when starting the run. Not present for pay-per-result Actors.',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
          }),
          v.description('Configuration options for the Actor run.'),
        ),
        buildId: v.pipe(
          v.string(),
          v.description('ID of the Actor build used for this run.'),
          v.metadata({ examples: ['7sT5jcggjjA9fNcxF'] }),
        ),
        exitCode: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Exit code of the Actor run process.'),
            v.metadata({ examples: [0] }),
          ),
        ),
        generalAccess: v.optional(
          v.pipe(
            v.union([
              v.lazy(
                () =>
                  Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
              ),
              v.null(),
            ]),
            v.description('General access level for the Actor run.'),
          ),
        ),
        defaultKeyValueStoreId: v.pipe(
          v.string(),
          v.description('ID of the default key-value store for this run.'),
          v.metadata({ examples: ['eJNzqsbPiopwJcgGQ'] }),
        ),
        defaultDatasetId: v.pipe(
          v.string(),
          v.description('ID of the default dataset for this run.'),
          v.metadata({ examples: ['wmKPijuyDnPZAPRMk'] }),
        ),
        defaultRequestQueueId: v.pipe(
          v.string(),
          v.description('ID of the default request queue for this run.'),
          v.metadata({ examples: ['FL35cSF7jrxr3BY39'] }),
        ),
        storageIds: v.optional(
          v.pipe(
            v.partial(
              v.object({
                datasets: v.pipe(
                  v.pipe(
                    v.partial(
                      v.looseObject({
                        default: v.pipe(
                          v.string(),
                          v.description('ID of the default dataset for this run.'),
                          v.metadata({ examples: ['wmKPijuyDnPZAPRMk'] }),
                        ),
                      }),
                    ),
                    v.check((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['default'].includes(key) || v.safeParse(v.string(), value).success,
                      ),
                    ),
                  ),
                  v.description('Aliased dataset IDs for this run.'),
                ),
                keyValueStores: v.pipe(
                  v.pipe(
                    v.partial(
                      v.looseObject({
                        default: v.pipe(
                          v.string(),
                          v.description('ID of the default key-value store for this run.'),
                          v.metadata({ examples: ['eJNzqsbPiopwJcgGQ'] }),
                        ),
                      }),
                    ),
                    v.check((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['default'].includes(key) || v.safeParse(v.string(), value).success,
                      ),
                    ),
                  ),
                  v.description('Aliased key-value store IDs for this run.'),
                ),
                requestQueues: v.pipe(
                  v.pipe(
                    v.partial(
                      v.looseObject({
                        default: v.pipe(
                          v.string(),
                          v.description('ID of the default request queue for this run.'),
                          v.metadata({ examples: ['FL35cSF7jrxr3BY39'] }),
                        ),
                      }),
                    ),
                    v.check((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['default'].includes(key) || v.safeParse(v.string(), value).success,
                      ),
                    ),
                  ),
                  v.description('Aliased request queue IDs for this run.'),
                ),
              }),
            ),
            v.description(
              'A map of aliased storage IDs associated with this run, grouped by storage type.',
            ),
          ),
        ),
        buildNumber: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/),
              ),
            ),
            v.description('Build number of the Actor build used for this run.'),
            v.metadata({ examples: ['0.0.36'] }),
          ),
        ),
        containerUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of the container running the Actor.'),
            v.metadata({ examples: ['https://g8kd8kbc5ge8.runs.apify.net'] }),
          ),
        ),
        isContainerServerReady: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description("Whether the container's HTTP server is ready to accept requests."),
            v.metadata({ examples: [true] }),
          ),
        ),
        gitBranchName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Name of the git branch used for the Actor build.'),
            v.metadata({ examples: ['master'] }),
          ),
        ),
        usage: v.optional(
          v.pipe(
            v.union([
              v.partial(
                v.object({
                  ACTOR_COMPUTE_UNITS: v.pipe(
                    v.nullable(v.number()),
                    v.metadata({ examples: [3] }),
                  ),
                  DATASET_READS: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [4] }),
                  ),
                  DATASET_WRITES: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [4] }),
                  ),
                  KEY_VALUE_STORE_READS: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [5] }),
                  ),
                  KEY_VALUE_STORE_WRITES: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [3] }),
                  ),
                  KEY_VALUE_STORE_LISTS: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [5] }),
                  ),
                  REQUEST_QUEUE_READS: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [2] }),
                  ),
                  REQUEST_QUEUE_WRITES: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [1] }),
                  ),
                  DATA_TRANSFER_INTERNAL_GBYTES: v.pipe(
                    v.nullable(v.number()),
                    v.metadata({ examples: [1] }),
                  ),
                  DATA_TRANSFER_EXTERNAL_GBYTES: v.pipe(
                    v.nullable(v.number()),
                    v.metadata({ examples: [3] }),
                  ),
                  PROXY_RESIDENTIAL_TRANSFER_GBYTES: v.pipe(
                    v.nullable(v.number()),
                    v.metadata({ examples: [34] }),
                  ),
                  PROXY_SERPS: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.metadata({ examples: [3] }),
                  ),
                  PROXY_UNBLOCKER_UNITS: v.pipe(
                    v.nullable(v.number()),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              v.null(),
            ]),
            v.description('Resource usage statistics for the run.'),
          ),
        ),
        usageTotalUsd: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              "Total cost in USD for this run. Represents what you actually pay. For run owners: includes platform usage (compute units) and/or event costs depending on the Actor's pricing model. For run non-owners: only available for pay-per-event Actors (event costs only). Requires authentication token to access.",
            ),
            v.metadata({ examples: [0.2654] }),
          ),
        ),
        usageUsd: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.partial(
                  v.object({
                    ACTOR_COMPUTE_UNITS: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0.0003] }),
                    ),
                    DATASET_READS: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0.0001] }),
                    ),
                    DATASET_WRITES: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0.0001] }),
                    ),
                    KEY_VALUE_STORE_READS: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0.0001] }),
                    ),
                    KEY_VALUE_STORE_WRITES: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0.00005] }),
                    ),
                    KEY_VALUE_STORE_LISTS: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0.0001] }),
                    ),
                    REQUEST_QUEUE_READS: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0.0001] }),
                    ),
                    REQUEST_QUEUE_WRITES: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0.0001] }),
                    ),
                    DATA_TRANSFER_INTERNAL_GBYTES: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0.001] }),
                    ),
                    DATA_TRANSFER_EXTERNAL_GBYTES: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0.003] }),
                    ),
                    PROXY_RESIDENTIAL_TRANSFER_GBYTES: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0.034] }),
                    ),
                    PROXY_SERPS: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.003] })),
                    PROXY_UNBLOCKER_UNITS: v.pipe(
                      v.nullable(v.number()),
                      v.metadata({ examples: [0] }),
                    ),
                  }),
                ),
                v.description(
                  'Resource usage costs in USD. All values are monetary amounts in US dollars.',
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Platform usage costs breakdown in USD. Only present if you own the run and are paying for platform usage (pay per usage, or pay per event with usage costs, such as runs of single-tenant Server Actors). Not available for standard pay-per-event Actors. Requires authentication token to access.',
            ),
          ),
        ),
        metamorphs: v.optional(
          v.pipe(
            v.union([
              v.array(
                v.pipe(
                  v.object({
                    createdAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time when the metamorph occurred.'),
                      v.metadata({ examples: ['2019-11-30T07:39:24.202Z'] }),
                    ),
                    actorId: v.pipe(
                      v.string(),
                      v.description('ID of the Actor that the run was metamorphed to.'),
                      v.metadata({ examples: ['nspoEjklmnsF2oosD'] }),
                    ),
                    buildId: v.pipe(
                      v.string(),
                      v.description('ID of the build used for the metamorphed Actor.'),
                      v.metadata({ examples: ['ME6oKecqy5kXDS4KQ'] }),
                    ),
                    inputKey: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Key of the input record in the key-value store.'),
                        v.metadata({ examples: ['INPUT-METAMORPH-1'] }),
                      ),
                    ),
                    buildTags: v.optional(
                      v.pipe(
                        v.array(v.string()),
                        v.description('Build tags of the build used for the metamorphed Actor.'),
                        v.metadata({ examples: [['latest']] }),
                      ),
                    ),
                  }),
                  v.description(
                    'Information about a metamorph event that occurred during the run.',
                  ),
                ),
              ),
              v.null(),
            ]),
            v.description('List of metamorph events that occurred during the run.'),
          ),
        ),
        platformUsageBillingModel: v.optional(
          v.pipe(
            v.string(),
            v.description('Indicates which party covers platform usage costs for this run.'),
            v.metadata({ examples: ['USER'] }),
          ),
        ),
      }),
      v.description('Represents an Actor run and its associated data.'),
    ),
  }),
})

export const getV2ActorTasksActorTaskIdRunSyncHandler = defineHandler({ response: v.object({}) })

export const postV2ActorTasksActorTaskIdRunSyncHandler = defineHandler({
  json: v.object({}),
  response: v.object({}),
})

export const getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler = defineHandler({
  response: v.object({}),
})

export const postV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler = defineHandler({
  json: v.object({}),
  response: v.object({}),
})

export const getV2ActorTasksActorTaskIdRunsLastHandler = defineHandler({
  response: v.object({
    data: v.lazy(
      () =>
        Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
    ),
  }),
})

export const getV2ActorTasksActorTaskIdRunsLastLogHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastAbortHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastMetamorphHandler = defineHandler({
  query: v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['beta'] })) })),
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
  query: v.partial(
    v.object({
      status: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string' }, examples: [['SUCCEEDED']] }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.metadata({ type: 'array', items: { type: 'string' }, examples: [['SINGLE_TENANT']] }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['SINGLE_TENANT']] }),
      ),
    }),
  ),
  response: Paths1v21actors1ActorId1runsGetResponses200ContentApplication1jsonSchema,
})

export const getV2ActorRunsRunIdHandler = defineHandler({
  param: v.object({ runId: v.pipe(v.string(), v.metadata({ examples: ['3KH8gEpp4d8uQSe8T'] })) }),
  query: v.partial(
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
  response: Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
})

export const putV2ActorRunsRunIdHandler = defineHandler({
  json: v.intersect([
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
  response: v.object({
    data: v.lazy(
      () =>
        Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
    ),
  }),
})

export const deleteV2ActorRunsRunIdHandler = defineHandler({})

export const postV2ActorRunsRunIdAbortHandler = defineHandler({
  query: v.partial(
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
})

export const postV2ActorRunsRunIdMetamorphHandler = defineHandler({
  query: v.object({
    targetActorId: v.pipe(v.string(), v.metadata({ examples: ['HDSasDasz78YcAPEB'] })),
    build: v.optional(v.pipe(v.string(), v.metadata({ examples: ['beta'] }))),
  }),
})

export const postV2ActorRunsRunIdRebootHandler = defineHandler({})

export const postV2ActorRunsRunIdResurrectHandler = defineHandler({})

export const postV2ActorRunsRunIdChargeHandler = defineHandler({
  header: v.object({ 'idempotency-key': v.string() }),
  json: v.object({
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
  response: v.partial(v.strictObject({})),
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
  response: v.object({
    data: v.intersect([
      v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      v.object({
        items: v.array(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] })),
            actId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['janedoe~my-actor'] }))),
            userId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['klmdEpoiojmdEMlk3'] }))),
            status: v.lazy(
              () =>
                Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
            ),
            startedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-11-30T07:34:24.202Z'] }),
            ),
            finishedAt: v.optional(
              v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.metadata({ examples: ['2019-12-12T09:30:12.202Z'] }),
              ),
            ),
            usageTotalUsd: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Total cost in USD for this build. Requires authentication token to access.',
                ),
                v.metadata({ examples: [0.02] }),
              ),
            ),
            buildNumber: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/),
              ),
              v.metadata({ examples: ['0.1.1'] }),
            ),
            buildNumberInt: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10000] })),
            ),
            meta: v.optional(
              v.lazy(
                () =>
                  Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesMeta,
              ),
            ),
          }),
        ),
      }),
    ]),
  }),
})

export const getV2ActorBuildsBuildIdHandler = defineHandler({
  param: v.object({ buildId: v.pipe(v.string(), v.metadata({ examples: ['soSkq9ekdmfOslopH'] })) }),
  query: v.partial(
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
  response: Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const deleteV2ActorBuildsBuildIdHandler = defineHandler({})

export const postV2ActorBuildsBuildIdAbortHandler = defineHandler({
  response: Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const getV2ActorBuildsBuildIdLogHandler = defineHandler({})

export const getV2ActorBuildsBuildIdOpenapiJsonHandler = defineHandler({
  response: v.pipe(v.object({}), v.description('A standard OpenAPI 3.x JSON document.')),
})

export const getV2ActorOauthAccountsConnectionIdAccountsHandler = defineHandler({
  param: v.object({
    connectionId: v.pipe(v.string(), v.metadata({ examples: ['kD9fm2Xp4cJq7Lw8N'] })),
  }),
  response: v.object({
    data: v.object({
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      items: v.array(
        v.lazy(
          () =>
            Paths1v21actorOauthAccounts1AccountIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
        ),
      ),
    }),
  }),
})

export const getV2ActorOauthAccountsAccountIdHandler = defineHandler({
  param: v.object({
    accountId: v.pipe(v.string(), v.metadata({ examples: ['Rk3mP8xQ2vN5tY7wZ'] })),
  }),
  response: v.object({
    data: v.pipe(
      v.object({
        _id: v.pipe(v.string(), v.metadata({ examples: ['Rk3mP8xQ2vN5tY7wZ'] })),
        userId: v.pipe(v.string(), v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] })),
        connectionId: v.pipe(v.string(), v.metadata({ examples: ['kD9fm2Xp4cJq7Lw8N'] })),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2026-01-28T10:00:00.000Z'] }),
        ),
        modifiedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2026-01-28T10:05:00.000Z'] }),
        ),
        authorizedAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2026-01-28T10:05:00.000Z'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Label of the connected account, usually its email address.'),
            v.metadata({ examples: ['jane.doe@example.com'] }),
          ),
        ),
        data: v.pipe(
          v.looseObject({}),
          v.description(
            'The OAuth tokens of the account, such as `access_token`, `refresh_token`, `scope` and `expiry_date`. The exact\nfields depend on the OAuth provider.\n',
          ),
        ),
      }),
      v.description('An account a user connected through an Actor OAuth connection.'),
    ),
  }),
})

export const getV2KeyValueStoresHandler = defineHandler({
  query: v.partial(v.object({ ownership: Paths1v21datasetsGetParameters4Schema })),
  response: v.object({
    data: v.intersect([
      v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      v.object({
        unnamed: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the listing was filtered to only unnamed key-value stores.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        items: v.array(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })),
            name: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['d7b9MDYsbtX5L7XAj'] })),
            ),
            title: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My Store'] })),
            ),
            userId: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['BPWDBd7Z9c746JAnF'] })),
            ),
            username: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['janedoe'] })),
            ),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-12-12T07:34:14.202Z'] }),
            ),
            modifiedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-12-13T08:36:13.202Z'] }),
            ),
            accessedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-12-14T08:36:13.202Z'] }),
            ),
            actId: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] }))),
            actRunId: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] }))),
            schema: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Optional JSON schema describing the keys stored in the key-value store. Older stores return it as a JSON string.',
                ),
              ),
            ),
            generalAccess: v.optional(
              v.union([
                v.lazy(
                  () =>
                    Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                ),
                v.null(),
              ]),
            ),
            stats: v.optional(
              v.partial(
                v.object({
                  readCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [9] })),
                  writeCount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [3] }),
                  ),
                  deleteCount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [6] }),
                  ),
                  listCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
                  s3StorageBytes: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Storage size in bytes.'),
                    v.metadata({ examples: [18] }),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ]),
  }),
})

export const postV2KeyValueStoresHandler = defineHandler({
  query: v.partial(
    v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['eshop-values'] })) }),
  ),
  response: v.union([
    v.pipe(
      v.object({
        data: v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })),
          name: v.optional(
            v.pipe(v.nullable(v.string()), v.metadata({ examples: ['d7b9MDYsbtX5L7XAj'] })),
          ),
          title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My Store'] }))),
          userId: v.optional(
            v.pipe(v.nullable(v.string()), v.metadata({ examples: ['BPWDBd7Z9c746JAnF'] })),
          ),
          username: v.optional(
            v.pipe(v.nullable(v.string()), v.metadata({ examples: ['janedoe'] })),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2019-12-12T07:34:14.202Z'] }),
          ),
          modifiedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2019-12-13T08:36:13.202Z'] }),
          ),
          accessedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2019-12-14T08:36:13.202Z'] }),
          ),
          actId: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] }))),
          actRunId: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] }))),
          consoleUrl: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.metadata({
                examples: ['https://console.apify.com/storage/key-value-stores/27TmTznX9YPeAYhkC'],
              }),
            ),
          ),
          keysPublicUrl: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('A public link to access keys of the key-value store directly.'),
              v.metadata({
                examples: [
                  'https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/keys?signature=abc123',
                ],
              }),
            ),
          ),
          recordsPublicUrl: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('A public link to access records of the key-value store directly.'),
              v.metadata({
                examples: ['https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/records'],
              }),
            ),
          ),
          schema: v.optional(
            v.pipe(
              v.nullable(v.object({})),
              v.description(
                'Optional JSON schema describing the keys stored in the key-value store.',
              ),
            ),
          ),
          urlSigningSecretKey: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the key-value store.',
              ),
            ),
          ),
          generalAccess: v.optional(
            v.union([
              v.lazy(
                () =>
                  Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
              ),
              v.null(),
            ]),
          ),
          stats: v.optional(
            v.partial(
              v.object({
                readCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [9] })),
                writeCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
                deleteCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [6] })),
                listCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
                s3StorageBytes: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.metadata({ examples: [18] }),
                ),
                storageBytes: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.metadata({ examples: [457225] }),
                ),
              }),
            ),
          ),
        }),
      }),
      v.description('Response containing key-value store data.'),
    ),
    Paths1v21keyValueStoresPostResponses200ContentApplication1jsonSchema,
  ]),
})

export const getV2KeyValueStoresStoreIdHandler = defineHandler({})

export const putV2KeyValueStoresStoreIdHandler = defineHandler({})

export const deleteV2KeyValueStoresStoreIdHandler = defineHandler({})

export const getV2KeyValueStoresStoreIdKeysHandler = defineHandler({
  param: v.object({ storeId: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })) }),
  query: v.object({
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
    signature: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2wTI46Bg8qWQrV7tavlPI'] }))),
  }),
})

export const getV2KeyValueStoresStoreIdRecordsHandler = defineHandler({
  query: v.partial(
    v.object({
      collection: v.pipe(v.string(), v.metadata({ examples: ['my-collection'] })),
      prefix: v.pipe(v.string(), v.metadata({ examples: ['my-prefix/'] })),
    }),
  ),
})

export const getV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({
  param: v.object({ recordKey: v.pipe(v.string(), v.metadata({ examples: ['someKey'] })) }),
  query: v.partial(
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
})

export const putV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const postV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const deleteV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const headV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const getV2DatasetsHandler = defineHandler({
  query: v.partial(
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
  response: v.object({
    data: v.intersect([
      v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      v.object({
        unnamed: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the listing was filtered to only unnamed datasets.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        items: v.array(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })),
            name: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['d7b9MDYsbtX5L7XAj'] })),
            ),
            userId: v.pipe(v.string(), v.metadata({ examples: ['tbXmWu7GCxnyYtSiL'] })),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-12-12T07:34:14.202Z'] }),
            ),
            modifiedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-12-13T08:36:13.202Z'] }),
            ),
            accessedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-12-14T08:36:13.202Z'] }),
            ),
            itemCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [7] })),
            cleanItemCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
            actId: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['zdc3Pyhyz3m8vjDeM'] })),
            ),
            actRunId: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] })),
            ),
            title: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My Dataset'] })),
            ),
            username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['janedoe'] }))),
            generalAccess: v.optional(
              v.union([
                v.lazy(
                  () =>
                    Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                ),
                v.null(),
              ]),
            ),
            stats: v.optional(
              v.lazy(
                () =>
                  Paths1v21datasetsPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesStats,
              ),
            ),
          }),
        ),
      }),
    ]),
  }),
})

export const postV2DatasetsHandler = defineHandler({
  query: v.partial(
    v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['eshop-items'] })) }),
  ),
  response: v.union([
    v.pipe(
      v.object({
        data: v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })),
          name: v.optional(
            v.pipe(v.nullable(v.string()), v.metadata({ examples: ['d7b9MDYsbtX5L7XAj'] })),
          ),
          title: v.optional(
            v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My Dataset'] })),
          ),
          userId: v.pipe(v.string(), v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] })),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2019-12-12T07:34:14.202Z'] }),
          ),
          modifiedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2019-12-13T08:36:13.202Z'] }),
          ),
          accessedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2019-12-14T08:36:13.202Z'] }),
          ),
          itemCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.metadata({ examples: [7] }),
          ),
          cleanItemCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.metadata({ examples: [5] }),
          ),
          actId: v.optional(v.nullable(v.string())),
          actRunId: v.optional(v.nullable(v.string())),
          fields: v.optional(v.pipe(v.nullable(v.array(v.string())), v.description(''))),
          schema: v.optional(
            v.pipe(
              v.nullable(v.object({})),
              v.description(
                'Defines the schema of items in your dataset, the full specification can be found in [Apify docs](/storage/dataset-schema)',
              ),
              v.metadata({
                examples: [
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
          ),
          consoleUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({
              examples: ['https://console.apify.com/storage/datasets/27TmTznX9YPeAYhkC'],
            }),
          ),
          itemsPublicUrl: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('A public link to access the dataset items directly.'),
              v.metadata({
                examples: [
                  'https://api.apify.com/v2/datasets/WkzbQMuFYuamGv3YF/items?signature=abc123',
                ],
              }),
            ),
          ),
          urlSigningSecretKey: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the dataset.',
              ),
            ),
          ),
          generalAccess: v.optional(
            v.union([
              v.lazy(
                () =>
                  Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
              ),
              v.null(),
            ]),
          ),
          stats: v.optional(
            v.partial(
              v.object({
                readCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [22] })),
                writeCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
                storageBytes: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total storage size in bytes.'),
                  v.metadata({ examples: [783] }),
                ),
                inflatedBytes: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Uncompressed size in bytes.'),
                  v.metadata({ examples: [0] }),
                ),
              }),
            ),
          ),
        }),
      }),
      v.description('Response containing dataset metadata.'),
    ),
    Paths1v21datasetsPostResponses200ContentApplication1jsonSchema,
  ]),
})

export const getV2DatasetsDatasetIdHandler = defineHandler({})

export const putV2DatasetsDatasetIdHandler = defineHandler({})

export const deleteV2DatasetsDatasetIdHandler = defineHandler({})

export const getV2DatasetsDatasetIdItemsHandler = defineHandler({})

export const postV2DatasetsDatasetIdItemsHandler = defineHandler({
  param: v.object({
    datasetId: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })),
  }),
  header: v.partial(
    v.object({ 'content-encoding': v.picklist(['br', 'gzip', 'zstd', 'deflate', 'identity']) }),
  ),
})

export const headV2DatasetsDatasetIdItemsHandler = defineHandler({})

export const getV2DatasetsDatasetIdStatisticsHandler = defineHandler({})

export const getV2RequestQueuesHandler = defineHandler({
  query: v.partial(v.object({ ownership: Paths1v21datasetsGetParameters4Schema })),
  response: v.pipe(
    v.object({
      data: v.pipe(
        v.intersect([
          v.lazy(
            () =>
              Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
          ),
          v.object({
            unnamed: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Whether the listing was filtered to only unnamed request queues.'),
                v.metadata({ examples: [false] }),
              ),
            ),
            items: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    id: v.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesId,
                    ),
                    name: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The name of the request queue.'),
                        v.metadata({ examples: ['some-name'] }),
                      ),
                    ),
                    title: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The title of the request queue.'),
                        v.metadata({ examples: ['My Queue'] }),
                      ),
                    ),
                    userId: v.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesUserId,
                    ),
                    username: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The username of the user who owns the request queue.'),
                        v.metadata({ examples: ['janedoe'] }),
                      ),
                    ),
                    createdAt: v.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesCreatedAt,
                    ),
                    modifiedAt: v.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesModifiedAt,
                    ),
                    accessedAt: v.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesAccessedAt,
                    ),
                    expireAt: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The timestamp when the request queue will expire and be deleted.',
                        ),
                        v.metadata({ examples: ['2019-06-02T17:15:06.751Z'] }),
                      ),
                    ),
                    totalRequestCount: v.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesTotalRequestCount,
                    ),
                    handledRequestCount: v.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesHandledRequestCount,
                    ),
                    pendingRequestCount: v.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPendingRequestCount,
                    ),
                    actId: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The ID of the Actor that created this request queue.'),
                      ),
                    ),
                    actRunId: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The ID of the Actor run that created this request queue.'),
                      ),
                    ),
                    hadMultipleClients: v.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesHadMultipleClients,
                    ),
                    generalAccess: v.optional(
                      v.union([
                        v.lazy(
                          () =>
                            Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                        ),
                        v.null(),
                      ]),
                    ),
                    stats: v.optional(
                      v.pipe(
                        v.partial(
                          v.object({
                            deleteCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The number of delete operations performed on the request queue.',
                              ),
                              v.metadata({ examples: [0] }),
                            ),
                            headItemReadCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The number of times requests from the head were read.',
                              ),
                              v.metadata({ examples: [5] }),
                            ),
                            readCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The total number of read operations performed on the request queue.',
                              ),
                              v.metadata({ examples: [100] }),
                            ),
                            writeCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The total number of write operations performed on the request queue.',
                              ),
                              v.metadata({ examples: [10] }),
                            ),
                            s3StorageBytes: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The storage size in bytes of requests stored in S3.'),
                              v.metadata({ examples: [0] }),
                            ),
                            dynamodbStorageBytes: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The storage size in bytes of requests stored in DynamoDB.',
                              ),
                              v.metadata({ examples: [1024] }),
                            ),
                          }),
                        ),
                        v.description(
                          'Statistics about request queue operations and storage, as returned in request queue lists.',
                        ),
                      ),
                    ),
                  }),
                  v.description('A shortened request queue object for list responses.'),
                ),
              ),
              v.description('The array of request queues.'),
            ),
          }),
        ]),
        v.description('A paginated list of request queues.'),
      ),
    }),
    v.description('Response containing a list of request queues.'),
  ),
})

export const postV2RequestQueuesHandler = defineHandler({
  query: v.partial(
    v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['example-com'] })) }),
  ),
  response: v.union([
    v.pipe(
      v.object({
        data: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('A unique identifier assigned to the request queue.'),
              v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] }),
            ),
            name: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The name of the request queue.'),
                v.metadata({ examples: ['some-name'] }),
              ),
            ),
            title: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The title of the request queue.'),
                v.metadata({ examples: ['My Queue'] }),
              ),
            ),
            userId: v.pipe(
              v.string(),
              v.description('The ID of the user who owns the request queue.'),
              v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] }),
            ),
            actId: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The ID of the Actor that created this request queue.'),
              ),
            ),
            actRunId: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The ID of the Actor run that created this request queue.'),
              ),
            ),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The timestamp when the request queue was created.'),
              v.metadata({ examples: ['2019-12-12T07:34:14.202Z'] }),
            ),
            modifiedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp when the request queue was last modified. Modifications include adding, updating, or removing requests, as well as locking or unlocking requests in the request queue.',
              ),
              v.metadata({ examples: ['2019-12-13T08:36:13.202Z'] }),
            ),
            accessedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The timestamp when the request queue was last accessed.'),
              v.metadata({ examples: ['2019-12-14T08:36:13.202Z'] }),
            ),
            totalRequestCount: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('The total number of requests in the request queue.'),
              v.metadata({ examples: [870] }),
            ),
            handledRequestCount: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('The number of requests that have been handled.'),
              v.metadata({ examples: [100] }),
            ),
            pendingRequestCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The number of requests that are pending and have not been handled yet.',
              ),
              v.metadata({ examples: [670] }),
            ),
            hadMultipleClients: v.pipe(
              v.boolean(),
              v.description(
                'Whether the request queue has been accessed by multiple different clients.',
              ),
              v.metadata({ examples: [true] }),
            ),
            consoleUrl: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The URL to view the request queue in the Apify console.'),
              v.metadata({
                examples: ['https://api.apify.com/v2/request-queues/27TmTznX9YPeAYhkC'],
              }),
            ),
            stats: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    deleteCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The number of delete operations performed on the request queue.',
                      ),
                      v.metadata({ examples: [0] }),
                    ),
                    headItemReadCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of times requests from the head were read.'),
                      v.metadata({ examples: [5] }),
                    ),
                    readCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The total number of read operations performed on the request queue.',
                      ),
                      v.metadata({ examples: [100] }),
                    ),
                    storageBytes: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total storage size in bytes used by the request queue.'),
                      v.metadata({ examples: [1024] }),
                    ),
                    writeCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The total number of write operations performed on the request queue.',
                      ),
                      v.metadata({ examples: [10] }),
                    ),
                  }),
                ),
                v.description('Statistics about request queue operations and storage.'),
              ),
            ),
            generalAccess: v.optional(
              v.union([
                v.lazy(
                  () =>
                    Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                ),
                v.null(),
              ]),
            ),
          }),
          v.description('A request queue object containing metadata and statistics.'),
        ),
      }),
      v.description('Response containing request queue data.'),
    ),
    Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchema,
  ]),
})

export const getV2RequestQueuesQueueIdHandler = defineHandler({})

export const putV2RequestQueuesQueueIdHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdHandler = defineHandler({})

export const postV2RequestQueuesQueueIdRequestsBatchHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdRequestsBatchHandler = defineHandler({
  header: v.object({ 'content-type': v.literal('application/json') }),
})

export const postV2RequestQueuesQueueIdRequestsUnlockHandler = defineHandler({})

export const getV2RequestQueuesQueueIdRequestsHandler = defineHandler({
  query: v.partial(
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
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['locked', 'pending'])),
        ),
        v.metadata({ examples: [['locked']] }),
      ),
    }),
  ),
})

export const postV2RequestQueuesQueueIdRequestsHandler = defineHandler({
  query: v.partial(
    v.object({ forefront: v.pipe(v.string(), v.metadata({ examples: ['false'] })) }),
  ),
})

export const getV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({
  param: v.object({
    requestId: v.pipe(v.string(), v.metadata({ examples: ['xpsmkDlspokDSmklS'] })),
  }),
})

export const putV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({})

export const getV2RequestQueuesQueueIdHeadHandler = defineHandler({
  param: v.object({ queueId: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })) }),
  query: v.partial(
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
})

export const postV2RequestQueuesQueueIdHeadLockHandler = defineHandler({
  query: v.object({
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
})

export const putV2RequestQueuesQueueIdRequestsRequestIdLockHandler = defineHandler({
  query: v.partial(
    v.object({ forefront: v.pipe(v.string(), v.metadata({ examples: ['false'] })) }),
  ),
})

export const deleteV2RequestQueuesQueueIdRequestsRequestIdLockHandler = defineHandler({
  query: v.partial(
    v.object({ forefront: v.pipe(v.string(), v.metadata({ examples: ['false'] })) }),
  ),
})

export const getV2WebhooksHandler = defineHandler({
  response: v.object({
    data: v.intersect([
      v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      v.object({
        items: v.array(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['YiKoxjkaS9gjGTqhF'] })),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-12-12T07:34:14.202Z'] }),
            ),
            modifiedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2019-12-13T08:36:13.202Z'] }),
            ),
            userId: v.pipe(v.string(), v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] })),
            isAdHoc: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
            isApifyIntegration: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
            isEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
            actionType: v.optional(v.pipe(v.string(), v.metadata({ examples: ['HTTP_REQUEST'] }))),
            shouldInterpolateStrings: v.optional(
              v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
            ),
            eventTypes: v.pipe(
              v.array(
                v.lazy(
                  () =>
                    Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
                ),
              ),
              v.metadata({ examples: [['ACTOR.RUN.SUCCEEDED']] }),
            ),
            condition: v.lazy(
              () =>
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
            ),
            ignoreSslErrors: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            doNotRetry: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            requestUrl: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description(
                  'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                ),
                v.metadata({ examples: ['http://example.com/'] }),
              ),
            ),
            headersTemplate: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['{\\n "Authorization": "Bearer ..."}'] }),
              ),
            ),
            title: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Notify on failure'] })),
            ),
            description: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['this is webhook description'] }),
              ),
            ),
            slackMessage: v.optional(
              v.lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesSlackMessage,
              ),
            ),
            googleMail: v.optional(
              v.lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleMail,
              ),
            ),
            googleDrive: v.optional(
              v.lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrive,
              ),
            ),
            githubIssue: v.optional(
              v.lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGithubIssue,
              ),
            ),
            lastDispatch: v.optional(
              v.union([
                v.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesLastDispatchAnyOf0,
                ),
                v.null(),
              ]),
            ),
            stats: v.optional(
              v.union([
                v.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesStatsAnyOf0,
                ),
                v.null(),
              ]),
            ),
          }),
        ),
      }),
    ]),
  }),
})

export const postV2WebhooksHandler = defineHandler({
  json: v.object({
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
        actorId: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['hksJZtadYvn4mBuin'] })),
        actorTaskId: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['asdLZtadYvn4mBZmm'] }),
        ),
        actorRunId: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['hgdKZtadYvn4mBpoi'] })),
      }),
    ),
    idempotencyKey: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['fdSJmdP3nfs7sfk3y'] })),
    ),
    ignoreSslErrors: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
    doNotRetry: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
    requestUrl: v.pipe(v.string(), v.metadata({ examples: ['http://example.com/'] })),
    payloadTemplate: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['{\\n "userId": {{userId}}...'] })),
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
  response: v.pipe(
    v.object({
      data: v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
      ),
    }),
    v.description('Response containing webhook data.'),
  ),
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhookId: v.pipe(v.string(), v.metadata({ examples: ['pVJtoTelgYUq4qJOt'] })),
  }),
  response: Paths1v21webhooksPostResponses201ContentApplication1jsonSchema,
})

export const putV2WebhooksWebhookIdHandler = defineHandler({
  json: v.partial(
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
          () => Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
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
      shouldInterpolateStrings: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
    }),
  ),
  response: Paths1v21webhooksPostResponses201ContentApplication1jsonSchema,
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({ response: v.object({}) })

export const postV2WebhooksWebhookIdTestHandler = defineHandler({
  response: v.object({
    data: v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['asdLZtadYvn4mBZmm'] })),
      userId: v.pipe(v.string(), v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] })),
      webhookId: v.pipe(v.string(), v.metadata({ examples: ['asdLZtadYvn4mBZmm'] })),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2019-12-12T07:34:14.202Z'] }),
      ),
      status: v.pipe(
        v.picklist(['ACTIVE', 'SUCCEEDED', 'FAILED']),
        v.description(
          'Status of the webhook dispatch indicating whether the HTTP request was successful.',
        ),
      ),
      eventType: v.lazy(
        () =>
          Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
      ),
      eventData: v.optional(
        v.nullable(
          v.object({
            actorId: v.pipe(v.string(), v.metadata({ examples: ['vvE7iMKuMc5qTHHsR'] })),
            actorRunId: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['JgwXN9BdwxGcu9MMF'] })),
            ),
            actorBuildId: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] })),
            ),
            actorTaskId: v.optional(
              v.pipe(v.nullable(v.string()), v.metadata({ examples: ['zRLp8SDOZz2NyLg7K'] })),
            ),
          }),
        ),
      ),
      webhook: v.optional(
        v.union([
          v.pipe(
            v.partial(
              v.object({
                _id: v.pipe(
                  v.string(),
                  v.description('ID of the webhook. The API returns it under `_id`, not `id`.'),
                  v.metadata({ examples: ['YiKoxjkaS9gjGTqhF'] }),
                ),
                actionType: v.pipe(v.string(), v.metadata({ examples: ['HTTP_REQUEST'] })),
                condition: v.lazy(
                  () =>
                    Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
                ),
                requestUrl: v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.description(
                    'URL of the HTTP request sent by the webhook. It is `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                  ),
                  v.metadata({ examples: ['https://example.com/webhook'] }),
                ),
                isAdHoc: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                isApifyIntegration: v.pipe(
                  v.nullable(v.boolean()),
                  v.metadata({ examples: [false] }),
                ),
                slackMessage: v.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesSlackMessage,
                ),
                googleMail: v.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleMail,
                ),
                googleDrive: v.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrive,
                ),
                githubIssue: v.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGithubIssue,
                ),
              }),
            ),
            v.description('A summary of the webhook that triggered this dispatch.'),
          ),
          v.null(),
        ]),
      ),
      calls: v.optional(
        v.array(
          v.partial(
            v.object({
              startedAt: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.metadata({ examples: ['2019-12-12T07:34:14.202Z'] }),
              ),
              finishedAt: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.metadata({ examples: ['2019-12-12T07:34:14.202Z'] }),
              ),
              errorMessage: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['Cannot send request'] }),
              ),
              responseStatus: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.metadata({ examples: [200] }),
              ),
              responseBody: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['{"foo": "bar"}'] }),
              ),
              debugPostMessage: v.pipe(
                v.looseObject({}),
                v.description(
                  'Response of the Slack `chat.postMessage` call. Present only for successful calls of `SLACK_MESSAGE` webhooks.',
                ),
              ),
            }),
          ),
        ),
      ),
    }),
  }),
})

export const getV2WebhooksWebhookIdDispatchesHandler = defineHandler({
  response: Paths1v21webhookDispatchesGetResponses200ContentApplication1jsonSchema,
})

export const getV2WebhookDispatchesHandler = defineHandler({
  response: v.object({
    data: v.intersect([
      v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      v.object({
        items: v.array(
          v.lazy(
            () =>
              Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchemaPropertiesData,
          ),
        ),
      }),
    ]),
  }),
})

export const getV2WebhookDispatchesDispatchIdHandler = defineHandler({
  param: v.object({
    dispatchId: v.pipe(v.string(), v.metadata({ examples: ['Zib4xbZsmvZeK55ua'] })),
  }),
  response: Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchema,
})

export const getV2SchedulesHandler = defineHandler({
  response: v.object({
    data: v.intersect([
      v.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      v.object({
        items: v.array(
          v.intersect([
            v.lazy(
              () =>
                Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf0,
            ),
            v.object({
              title: v.optional(v.nullable(v.string())),
              notifications: v.optional(
                v.lazy(
                  () =>
                    Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesNotifications,
                ),
              ),
              integrationTracking: v.optional(
                v.pipe(
                  v.lazy(
                    () =>
                      Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesIntegrationTracking,
                  ),
                  v.description(
                    'Present only when the schedule was created by a third-party integration.',
                  ),
                ),
              ),
              actions: v.pipe(
                v.array(
                  v.variant('type', [
                    v.object({
                      id: v.pipe(v.string(), v.metadata({ examples: ['ZReCs7hkdieq8ZUki'] })),
                      type: v.literal('RUN_ACTOR'),
                      actorId: v.pipe(v.string(), v.metadata({ examples: ['HKhKmiCMrDgu9eXeE'] })),
                    }),
                    v.object({
                      id: v.pipe(v.string(), v.metadata({ examples: ['ZReCs7hkdieq8ZUki'] })),
                      type: v.literal('RUN_ACTOR_TASK'),
                      actorTaskId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['HKhKmiCMrDgu9eXeE'] }),
                      ),
                    }),
                  ]),
                ),
                v.description(''),
              ),
            }),
          ]),
        ),
      }),
    ]),
  }),
})

export const postV2SchedulesHandler = defineHandler({
  json: v.partial(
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
                actorTaskId: v.pipe(v.string(), v.metadata({ examples: ['jF8GGEvbEg4Au3NLA'] })),
                input: v.optional(v.union([v.object({}), v.null()])),
              }),
            ]),
          ),
        ),
        v.description(''),
      ),
    }),
  ),
  response: v.object({
    data: v.intersect([
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['asdLZtadYvn4mBZmm'] })),
        userId: v.pipe(v.string(), v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['my-schedule'] })),
        cronExpression: v.pipe(v.string(), v.metadata({ examples: ['* * * * *'] })),
        timezone: v.pipe(v.string(), v.metadata({ examples: ['UTC'] })),
        isEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        isExclusive: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2019-12-12T07:34:14.202Z'] }),
        ),
        modifiedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2019-12-20T06:33:11.202Z'] }),
        ),
        nextRunAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2019-04-12T07:34:10.202Z'] }),
          ),
        ),
        lastRunAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2019-04-12T07:33:10.202Z'] }),
          ),
        ),
      }),
      v.object({
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Schedule of actor ...'] })),
        ),
        title: v.optional(v.nullable(v.string())),
        notifications: v.optional(
          v.lazy(
            () =>
              Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesNotifications,
          ),
        ),
        uiState: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  version: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Version of the editor state format.'),
                    v.metadata({ examples: [1] }),
                  ),
                  data: v.pipe(
                    v.partial(
                      v.looseObject({
                        cronExpression: v.pipe(v.string(), v.metadata({ examples: ['0 8 * * *'] })),
                        timezone: v.pipe(v.string(), v.metadata({ examples: ['UTC'] })),
                      }),
                    ),
                    v.description(
                      'Editor form values, such as the frequency settings the cron expression was built from.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              "State of the schedule editor in Apify Console. It's removed when an API update changes `cronExpression` or `timezone`, after which it is `null`.",
            ),
          ),
        ),
        integrationTracking: v.optional(
          v.pipe(
            v.partial(
              v.object({
                platform: v.pipe(
                  v.nullable(v.string()),
                  v.description('Name of the integration platform.'),
                  v.metadata({ examples: ['zapier'] }),
                ),
                appId: v.pipe(v.nullable(v.string()), v.description('ID of the integration app.')),
                isAiTool: v.pipe(
                  v.boolean(),
                  v.description('Whether the resource was created by an AI tool.'),
                  v.metadata({ examples: [false] }),
                ),
              }),
            ),
            v.description(
              'Present only when the schedule was created by a third-party integration.',
            ),
          ),
        ),
        actions: v.pipe(
          v.array(
            v.variant('type', [
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['c6KfSgoQzFhMk3etc'] })),
                type: v.literal('RUN_ACTOR'),
                actorId: v.pipe(v.string(), v.metadata({ examples: ['jF8GGEvbEg4Au3NLA'] })),
                runInput: v.optional(
                  v.union([
                    v.lazy(
                      () =>
                        Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesActionsItemsOneOf0PropertiesRunInputAnyOf0,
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
                id: v.pipe(v.string(), v.metadata({ examples: ['c6KfSgoQzFhMk3etc'] })),
                type: v.literal('RUN_ACTOR_TASK'),
                actorTaskId: v.pipe(v.string(), v.metadata({ examples: ['jF8GGEvbEg4Au3NLA'] })),
                input: v.optional(v.union([v.object({}), v.null()])),
              }),
            ]),
          ),
          v.description(''),
        ),
      }),
    ]),
  }),
})

export const getV2SchedulesScheduleIdHandler = defineHandler({
  param: v.object({
    scheduleId: v.pipe(v.string(), v.metadata({ examples: ['asdLZtadYvn4mBZmm'] })),
  }),
  response: Paths1v21schedulesPostResponses201ContentApplication1jsonSchema,
})

export const putV2SchedulesScheduleIdHandler = defineHandler({
  json: Paths1v21schedulesPostRequestBodyContentApplication1jsonSchema,
  response: Paths1v21schedulesPostResponses201ContentApplication1jsonSchema,
})

export const deleteV2SchedulesScheduleIdHandler = defineHandler({
  response: v.pipe(v.object({}), v.metadata({ examples: [{}] })),
})

export const postV2SchedulesScheduleIdInvokeHandler = defineHandler({ response: v.object({}) })

export const getV2SchedulesScheduleIdLogHandler = defineHandler({
  response: v.object({
    data: v.pipe(
      v.array(
        v.object({
          message: v.pipe(v.string(), v.metadata({ examples: ['Schedule invoked'] })),
          level: v.pipe(v.string(), v.metadata({ examples: ['INFO'] })),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2019-03-26T12:28:00.370Z'] }),
          ),
        }),
      ),
      v.description(''),
    ),
  }),
})

export const getV2StoreHandler = defineHandler({
  query: v.object({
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
  response: v.pipe(
    v.object({
      data: v.intersect([
        v.lazy(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        ),
        v.object({
          items: v.array(
            v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['zdc3Pyhyz3m8vjDeM'] })),
              title: v.pipe(v.string(), v.metadata({ examples: ['My Public Actor'] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['my-public-actor'] })),
              username: v.pipe(v.string(), v.metadata({ examples: ['jane35'] })),
              userFullName: v.optional(
                v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Jane H. Doe'] })),
              ),
              description: v.optional(
                v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My public actor!'] })),
              ),
              categories: v.optional(
                v.pipe(
                  v.nullable(v.array(v.string())),
                  v.metadata({ examples: [['AI_AND_ML', 'GENERATE_LEADS']] }),
                ),
              ),
              notice: v.optional(
                v.lazy(
                  () =>
                    Paths1v21actorsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesNotice,
                ),
              ),
              pictureUrl: v.optional(
                v.pipe(v.nullable(v.string()), v.metadata({ examples: ['https://...'] })),
              ),
              userPictureUrl: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.metadata({ examples: ['https://...'] }),
                ),
              ),
              url: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.metadata({ examples: ['https://...'] }),
                ),
              ),
              stats: v.pipe(
                v.object({
                  totalUsers: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total number of Actor users, including its owner.'),
                    v.metadata({ examples: [6] }),
                  ),
                  totalRuns: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of runs of the Actor.'),
                      v.metadata({ examples: [16] }),
                    ),
                  ),
                  totalUsers7Days: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of active users of the Actor in the last 7 days.'),
                      v.metadata({ examples: [2] }),
                    ),
                  ),
                  totalUsers30Days: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of active users of the Actor in the last 30 days.'),
                      v.metadata({ examples: [6] }),
                    ),
                  ),
                  totalUsers90Days: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of active users of the Actor in the last 90 days.'),
                      v.metadata({ examples: [6] }),
                    ),
                  ),
                  actorReviewRating: v.pipe(
                    v.number(),
                    v.description('The average rating of the Actor in Apify Store.'),
                    v.metadata({ examples: [4.7] }),
                  ),
                  actorReviewCount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of reviews the Actor has received in Apify Store.'),
                    v.metadata({ examples: [69] }),
                  ),
                }),
                v.description(
                  'Actor usage statistics and Apify Store metrics returned by the Store endpoint.',
                ),
              ),
              currentPricingInfo: v.optional(
                v.object({
                  pricingModel: v.pipe(v.string(), v.metadata({ examples: ['FREE'] })),
                  apifyMarginPercentage: v.optional(
                    v.pipe(
                      v.number(),
                      v.description(
                        "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                      ),
                      v.metadata({ examples: [0.2] }),
                    ),
                  ),
                  createdAt: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.metadata({ examples: ['2023-01-01T00:00:00.000Z'] }),
                    ),
                  ),
                  startedAt: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.metadata({ examples: ['2023-01-01T00:00:00.000Z'] }),
                    ),
                  ),
                  notifiedAboutChangeAt: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  ),
                  notifiedAboutFutureChangeAt: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  ),
                  isPriceChangeNotificationSuppressed: v.optional(
                    v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  ),
                  forceContainsSignificantPriceChange: v.optional(
                    v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  ),
                  isPPEPlatformUsagePaidByUser: v.optional(
                    v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  ),
                  reasonForChange: v.optional(
                    v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
                  ),
                  minimalMaxTotalChargeUsd: v.optional(
                    v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.5] })),
                  ),
                  pricingPerEvent: v.optional(
                    v.pipe(
                      v.nullable(v.looseObject({})),
                      v.description('Per-event pricing configuration for pay-per-event Actors.'),
                    ),
                  ),
                  pricePerUnitUsd: v.optional(
                    v.pipe(
                      v.number(),
                      v.description(
                        'Price per unit in USD. Present only for `FLAT_PRICE_PER_MONTH` and non-tiered `PRICE_PER_DATASET_ITEM` pricing.',
                      ),
                      v.metadata({ examples: [5] }),
                    ),
                  ),
                  trialMinutes: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        'Length of the free trial in minutes. Present only for `FLAT_PRICE_PER_MONTH` pricing.',
                      ),
                      v.metadata({ examples: [1440] }),
                    ),
                  ),
                  unitName: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Name of the charged unit. Present only for `PRICE_PER_DATASET_ITEM` pricing.',
                      ),
                      v.metadata({ examples: ['result'] }),
                    ),
                  ),
                  tieredPricing: v.optional(
                    v.pipe(
                      v.record(
                        v.string(),
                        v.partial(v.object({ tieredPricePerUnitUsd: v.number() })),
                      ),
                      v.description(
                        'Price per unit for each pricing tier. Present only for tiered `PRICE_PER_DATASET_ITEM` pricing.',
                      ),
                      v.metadata({ examples: [{ FREE: { tieredPricePerUnitUsd: 0.005 } }] }),
                    ),
                  ),
                  notifiedAboutRentalToPpePriceChangeAt: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  ),
                }),
              ),
              isVerified: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description("Whether the Actor's developer has a verified identity."),
                  v.metadata({ examples: [false] }),
                ),
              ),
              badge: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] }))),
              readmeSummary: v.optional(
                v.pipe(v.string(), v.description('A brief, LLM-generated readme summary')),
              ),
              inputSchema: v.optional(
                v.pipe(
                  v.object({
                    type: v.pipe(v.string(), v.metadata({ examples: ['object'] })),
                    properties: v.pipe(
                      v.record(
                        v.string(),
                        v.partial(v.object({ type: v.union([v.string(), v.array(v.string())]) })),
                      ),
                      v.metadata({
                        examples: [{ startUrls: { type: 'array' }, maxItems: { type: 'integer' } }],
                      }),
                    ),
                    required: v.optional(
                      v.pipe(v.array(v.string()), v.metadata({ examples: [['startUrls']] })),
                    ),
                  }),
                  v.description(
                    "Compact input schema of the Actor's default build, with only property types and required properties. Returned only when `includeInputSchema=true` and the default build succeeded and defines input properties.",
                  ),
                ),
              ),
            }),
          ),
        }),
      ]),
    }),
    v.metadata({
      examples: [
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
  param: v.object({
    buildOrRunId: v.pipe(v.string(), v.metadata({ examples: ['HG7ML7M8z78YcAPE'] })),
  }),
  query: v.partial(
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
})

export const getV2UsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
  response: v.union([
    v.object({
      data: v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['d7b9MDYsbtX5L7XAj'] })),
        profile: v.optional(
          v.lazy(
            () =>
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesProfile,
          ),
        ),
      }),
    }),
    v.lazy(() => Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0),
    v.lazy(() => Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1),
  ]),
})

export const getV2UsersMeHandler = defineHandler({
  response: v.union([
    v.object({
      data: v.object({
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['YiKoxjkaS9gjGTqhF'] }))),
        username: v.pipe(v.string(), v.metadata({ examples: ['myusername'] })),
        profile: v.optional(
          v.partial(
            v.object({
              bio: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['I started web scraping in 1985 using Altair BASIC.'] }),
              ),
              readme: v.pipe(
                v.nullable(v.string()),
                v.description("Markdown README shown on the user's public profile page."),
                v.metadata({ examples: ['### Hello world 👋🏻\nI build web scrapers.'] }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
              pictureUrl: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.metadata({ examples: ['https://apify.com/img/anonymous_user_picture.png'] }),
              ),
              githubUsername: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['torvalds.'] }),
              ),
              websiteUrl: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.metadata({ examples: ['http://www.example.com'] }),
              ),
              twitterUsername: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['@BillGates'] }),
              ),
            }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description(
              'Primary email of the user. It is `null` when the email is not verified.',
            ),
            v.metadata({ examples: ['bob@example.com'] }),
          ),
        ),
        proxy: v.optional(
          v.pipe(
            v.object({
              password: v.optional(
                v.pipe(v.nullable(v.string()), v.metadata({ examples: ['ad78knd9Jkjd86'] })),
              ),
              groups: v.array(
                v.object({
                  id: v.optional(
                    v.pipe(v.string(), v.metadata({ examples: ['Hsu2Sk8jPqxd3dNsB'] })),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Group1'] })),
                  description: v.pipe(
                    v.nullable(v.string()),
                    v.metadata({ examples: ['Group1 description'] }),
                  ),
                  availableCount: v.optional(
                    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
                  ),
                }),
              ),
            }),
            v.description('Proxy access info. Omitted when the user has no access to Apify Proxy.'),
          ),
        ),
        plan: v.optional(
          v.object({
            id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Personal'] }))),
            description: v.optional(
              v.pipe(
                v.string(),
                v.metadata({
                  examples: ['Cost-effective plan for freelancers, developers and students.'],
                }),
              ),
            ),
            isEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
            monthlyBasePriceUsd: v.optional(v.pipe(v.number(), v.metadata({ examples: [49] }))),
            monthlyUsageCreditsUsd: v.optional(v.pipe(v.number(), v.metadata({ examples: [49] }))),
            usageDiscountPercent: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
            enabledPlatformFeatures: v.optional(
              v.pipe(
                v.array(v.string()),
                v.metadata({
                  examples: [['ACTORS', 'STORAGE', 'PROXY_SERPS', 'SCHEDULER', 'WEBHOOKS']],
                }),
              ),
            ),
            maxMonthlyUsageUsd: v.optional(v.pipe(v.number(), v.metadata({ examples: [9999] }))),
            maxActorMemoryGbytes: v.optional(v.pipe(v.number(), v.metadata({ examples: [32] }))),
            maxMonthlyActorComputeUnits: v.optional(
              v.pipe(v.number(), v.metadata({ examples: [1000] })),
            ),
            maxMonthlyResidentialProxyGbytes: v.optional(
              v.pipe(v.number(), v.metadata({ examples: [10] })),
            ),
            maxMonthlyProxySerps: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [30000] })),
            ),
            maxMonthlyExternalDataTransferGbytes: v.optional(
              v.pipe(v.number(), v.metadata({ examples: [1000] })),
            ),
            maxActorCount: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
            ),
            maxActorTaskCount: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000] })),
            ),
            dataRetentionDays: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [14] })),
            ),
            availableProxyGroups: v.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1PropertiesDataPropertiesPlanPropertiesAvailableProxyGroups,
            ),
            teamAccountSeatCount: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            ),
            supportLevel: v.optional(v.pipe(v.string(), v.metadata({ examples: ['COMMUNITY'] }))),
            availableAddOns: v.optional(
              v.pipe(v.array(v.string()), v.metadata({ examples: [[]] })),
            ),
            tier: v.optional(v.pipe(v.string(), v.metadata({ examples: ['FREE'] }))),
            apiRateLimitBoosts: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
            ),
            maxScheduleCount: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
            ),
            maxConcurrentActorRuns: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
            ),
            planPricing: v.optional(
              v.pipe(v.looseObject({}), v.description('Pricing details for this plan.')),
            ),
            planVersion: v.optional(
              v.pipe(
                v.number(),
                v.description('Version of the plan definition.'),
                v.metadata({ examples: [2] }),
              ),
            ),
            legacyPlanId: v.optional(
              v.pipe(
                v.string(),
                v.description('ID of the legacy plan this plan was migrated from.'),
                v.metadata({ examples: ['STARTER'] }),
              ),
            ),
            planTags: v.optional(v.pipe(v.array(v.string()), v.metadata({ examples: [[]] }))),
            overageThresholdUsd: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Mid-cycle overage threshold above which the user is billed for the current-cycle overage.',
                ),
                v.metadata({ examples: [500] }),
              ),
            ),
            maxMonthlyUnblockerUnits: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000000] })),
            ),
            maxPublicActorTaskCount: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
            ),
            maxPublicActorTaskCountPerActor: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
            ),
            forceBillingInterval: v.optional(
              v.pipe(
                v.string(),
                v.description('If set, the plan can be subscribed only in this billing interval.'),
                v.metadata({ examples: ['ANNUAL'] }),
              ),
            ),
            personalizedSupport: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Hours of personalized support with Apify engineers included in the plan, as `Nh/P`: `N` hours per period\n`P`, where `P` is `M` (monthly), `Q` (quarterly), `B` (every 6 months) or `A` (annually), for example `1h/M`.\n`null` or missing means the plan includes no personalized support.\n',
                ),
                v.metadata({ examples: ['4h/M'] }),
              ),
            ),
            monitoringLevel: v.optional(
              v.pipe(
                v.nullable(v.literal('STANDARD')),
                v.description(
                  'Level of monitoring services included in the plan. `null` or missing means the plan includes no monitoring service.',
                ),
                v.metadata({ examples: ['STANDARD'] }),
              ),
            ),
            isPayingCustomer: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Marks the user as a paying customer even without a subscription.'),
                v.metadata({ examples: [false] }),
              ),
            ),
          }),
        ),
        effectivePlatformFeatures: v.optional(
          v.object({
            ACTORS: v.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            STORAGE: v.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            SCHEDULER: v.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            PROXY: v.object({
              isEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              disabledReason: v.pipe(
                v.nullable(v.string()),
                v.metadata({
                  examples: [
                    'The "Selected public Actors for developers" feature is not enabled for your account. Please upgrade your plan or contact support@apify.com',
                  ],
                }),
              ),
              disabledReasonType: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['DISABLED'] }),
              ),
              isTrial: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              trialExpirationAt: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.metadata({ examples: ['2025-01-01T14:00:00.000Z'] }),
              ),
            }),
            PROXY_EXTERNAL_ACCESS: v.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            PROXY_RESIDENTIAL: v.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            PROXY_SERPS: v.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            WEBHOOKS: v.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            ACTORS_PUBLIC_ALL: v.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            ACTORS_PUBLIC_DEVELOPER: v.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
          }),
        ),
        createdAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-11-29T14:48:29.381Z'] }),
          ),
        ),
        isPaying: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        organizationOwnerUserId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'ID of the user who owns the organization. Present only for organization accounts.',
            ),
            v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] }),
          ),
        ),
      }),
    }),
    v.object({
      data: v.pipe(
        v.object({
          plan: v.object({
            availableProxyGroups: v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of available proxies in this group.'),
                ),
              ),
              v.description(
                'A dictionary mapping proxy group names to the number of available proxies in each group.\nThe keys are proxy group names (e.g., "RESIDENTIAL", "DATACENTER") and values are\nthe count of available proxies.\n',
              ),
              v.metadata({ examples: [{ RESIDENTIAL: 1000, DATACENTER: 500, GOOGLE_SERP: 200 }] }),
            ),
          }),
          effectivePlatformFeatures: v.lazy(
            () =>
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeatures,
          ),
          isPaying: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
        v.description('Reduced user data with only the fields Apify Proxy reads.'),
      ),
    }),
  ]),
})

export const getV2UsersMeUsageMonthlyHandler = defineHandler({
  query: v.partial(
    v.object({ date: v.pipe(v.string(), v.metadata({ examples: ['2020-06-14'] })) }),
  ),
  response: v.object({
    data: v.object({
      usageCycle: v.lazy(
        () =>
          Paths1v21users1me1limitsGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesMonthlyUsageCycle,
      ),
      monthlyServiceUsage: v.pipe(
        v.record(
          v.string(),
          v.object({
            quantity: v.pipe(v.number(), v.metadata({ examples: [2.784475] })),
            baseAmountUsd: v.pipe(v.number(), v.metadata({ examples: [0.69611875] })),
            baseUnitPriceUsd: v.optional(v.pipe(v.number(), v.metadata({ examples: [0.25] }))),
            amountAfterVolumeDiscountUsd: v.optional(
              v.pipe(v.number(), v.metadata({ examples: [0.69611875] })),
            ),
            priceTiers: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    quantityAbove: v.pipe(v.number(), v.metadata({ examples: [0] })),
                    discountPercent: v.pipe(v.number(), v.metadata({ examples: [100] })),
                    tierQuantity: v.pipe(v.number(), v.metadata({ examples: [0.39] })),
                    unitPriceUsd: v.pipe(v.number(), v.metadata({ examples: [0] })),
                    priceUsd: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  }),
                ),
                v.description(''),
              ),
            ),
          }),
        ),
        v.description(
          'A map of usage item names (e.g., ACTOR_COMPUTE_UNITS) to their usage details.',
        ),
      ),
      dailyServiceUsages: v.pipe(
        v.array(
          v.object({
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2022-10-02T00:00:00.000Z'] }),
            ),
            serviceUsage: v.pipe(
              v.record(
                v.string(),
                v.lazy(
                  () =>
                    Paths1v21users1me1usage1monthlyGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesMonthlyServiceUsageAdditionalProperties,
                ),
              ),
              v.description('A map of service usage item names to their usage details.'),
              v.metadata({
                examples: [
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
            ),
            totalUsageCreditsUsd: v.pipe(
              v.number(),
              v.metadata({ examples: [0.0474385791970591] }),
            ),
          }),
        ),
        v.description(''),
      ),
      totalUsageCreditsUsdBeforeVolumeDiscount: v.pipe(
        v.number(),
        v.metadata({ examples: [0.786143673840067] }),
      ),
      totalUsageCreditsUsdAfterVolumeDiscount: v.pipe(
        v.number(),
        v.metadata({ examples: [0.786143673840067] }),
      ),
    }),
  }),
})

export const getV2UsersMeLimitsHandler = defineHandler({
  response: v.object({
    data: v.object({
      monthlyUsageCycle: v.object({
        startAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2022-10-02T00:00:00.000Z'] }),
        ),
        endAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2022-11-01T23:59:59.999Z'] }),
        ),
      }),
      limits: v.object({
        maxMonthlyUsageUsd: v.pipe(v.number(), v.metadata({ examples: [300] })),
        maxMonthlyActorComputeUnits: v.pipe(v.number(), v.metadata({ examples: [1000] })),
        maxMonthlyExternalDataTransferGbytes: v.pipe(v.number(), v.metadata({ examples: [7] })),
        maxMonthlyProxySerps: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.metadata({ examples: [50] }),
        ),
        maxMonthlyResidentialProxyGbytes: v.pipe(v.number(), v.metadata({ examples: [0.5] })),
        maxActorMemoryGbytes: v.pipe(v.number(), v.metadata({ examples: [16] })),
        maxActorCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
        maxActorTaskCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.metadata({ examples: [1000] }),
        ),
        maxConcurrentActorJobs: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.metadata({ examples: [256] }),
        ),
        maxTeamAccountSeatCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.metadata({ examples: [9] }),
        ),
        dataRetentionDays: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [90] })),
        maxScheduleCount: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
        ),
        maxMonthlyUnblockerUnits: v.optional(
          v.pipe(v.number(), v.metadata({ examples: [1000000] })),
        ),
      }),
      current: v.object({
        monthlyUsageUsd: v.pipe(v.number(), v.metadata({ examples: [43] })),
        monthlyActorComputeUnits: v.pipe(v.number(), v.metadata({ examples: [500.784475] })),
        monthlyExternalDataTransferGbytes: v.pipe(
          v.number(),
          v.metadata({ examples: [3.00861903931946] }),
        ),
        monthlyProxySerps: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [34] })),
        monthlyResidentialProxyGbytes: v.pipe(v.number(), v.metadata({ examples: [0.4] })),
        actorMemoryGbytes: v.pipe(v.number(), v.metadata({ examples: [8] })),
        actorCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [31] })),
        actorTaskCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [130] })),
        activeActorJobCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        teamAccountSeatCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.metadata({ examples: [5] }),
        ),
        scheduleCount: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [77] })),
        ),
        monthlyUnblockerUnits: v.optional(v.pipe(v.number(), v.metadata({ examples: [1520] }))),
      }),
    }),
  }),
})

export const putV2UsersMeLimitsHandler = defineHandler({
  json: v.partial(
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
  response: v.object({}),
})

export const getV2UsersUserIdUsageMonthlyHandler = defineHandler({
  param: v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
  query: v.partial(
    v.object({ date: v.pipe(v.string(), v.metadata({ examples: ['2020-06-14'] })) }),
  ),
  response: Paths1v21users1me1usage1monthlyGetResponses200ContentApplication1jsonSchema,
})

export const getV2UsersUserIdLimitsHandler = defineHandler({
  param: v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
  response: Paths1v21users1me1limitsGetResponses200ContentApplication1jsonSchema,
})

export const putV2UsersUserIdLimitsHandler = defineHandler({
  param: v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
  json: Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema,
  response: v.object({}),
})

export const getV2IntegrationsGitHandler = defineHandler({
  response: v.object({
    data: v.array(
      v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'The provider ID to use in the `providerId` path parameter: `github-app` for the GitHub App, or the ID of a\nconnected GitLab or Bitbucket integration.\n',
            ),
            v.metadata({ examples: ['github-app'] }),
          ),
          provider: v.pipe(
            v.picklist(['github', 'gitlab', 'bitbucket']),
            v.metadata({ examples: ['github'] }),
          ),
          workspaces: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'The workspace identifier to pass as `workspace` when creating a repository: the account or organization login\non GitHub, the numeric namespace ID on GitLab, or the workspace slug on Bitbucket.\n',
                    ),
                    v.metadata({ examples: ['janedoe'] }),
                  ),
                  label: v.pipe(v.string(), v.metadata({ examples: ['janedoe'] })),
                }),
                v.description(
                  'A place the user can create a repository in, such as their own account or an organization, group or workspace they can access.',
                ),
              ),
            ),
            v.description(
              'The workspaces the account can create a repository in. Empty if listing them failed.',
            ),
          ),
          addWorkspaceUrl: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'URL where the user can install the GitHub App on another account or organization. Only for the GitHub App.',
              ),
              v.metadata({ examples: ['https://github.com/apps/apify/installations/new'] }),
            ),
          ),
        }),
        v.description('A connected git provider account the user can create repositories through.'),
      ),
    ),
  }),
})

export const postV2IntegrationsGitProviderIdCreateRepoHandler = defineHandler({
  param: v.object({ providerId: v.pipe(v.string(), v.metadata({ examples: ['github-app'] })) }),
  json: v.object({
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
  response: v.object({
    data: v.pipe(
      v.object({
        sshUrl: v.pipe(
          v.string(),
          v.metadata({ examples: ['git@github.com:janedoe/my-actor.git'] }),
        ),
        httpsUrl: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://github.com/janedoe/my-actor.git'] }),
        ),
        htmlUrl: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://github.com/janedoe/my-actor'] }),
        ),
      }),
      v.description('URLs of a newly created repository.'),
    ),
  }),
})

export const postV2IntegrationsGitProviderIdRegisterDeploymentKeyHandler = defineHandler({
  param: v.object({ providerId: v.pipe(v.string(), v.metadata({ examples: ['github-app'] })) }),
  json: v.object({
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
  response: v.object({
    data: v.object({
      repoName: v.pipe(
        v.string(),
        v.description('The normalized URL of the repository the key is registered on.'),
        v.metadata({ examples: ['https://github.com/janedoe/my-actor'] }),
      ),
    }),
  }),
})

export const getV2BrowserInfoHandler = defineHandler({})

export const putV2BrowserInfoHandler = defineHandler({})

export const postV2BrowserInfoHandler = defineHandler({})

export const deleteV2BrowserInfoHandler = defineHandler({})

export const postV2ToolsEncodeAndSignHandler = defineHandler({
  json: v.object({}),
  response: v.object({
    data: v.object({
      encoded: v.pipe(
        v.string(),
        v.metadata({ examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='] }),
      ),
    }),
  }),
})

export const postV2ToolsDecodeAndVerifyHandler = defineHandler({
  json: v.object({
    encoded: v.pipe(
      v.string(),
      v.metadata({ examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='] }),
    ),
  }),
  response: v.object({
    data: v.object({
      decoded: v.pipe(v.any(), v.description('The original object that was encoded.')),
      encodedByUserId: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['wRwJZtadYvn4mBZmm'] }),
      ),
      isVerifiedUser: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    }),
  }),
})
