import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ).and(
        type({
          items: type(
            type({
              id: 'string',
              createdAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              modifiedAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              name: 'string',
              username: 'string',
              'title?': 'string',
              'stats?': type(
                Paths1v21actorsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStats,
              ).or('null'),
            }),
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const postV2ActorsHandler = defineHandler({
  json: {
    '~standard': type({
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
        type(Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema).array(),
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({
        id: type('string').describe('The ID of the Actor.'),
        userId: type('string').describe('The ID of the user who owns the Actor.'),
        name: type('string').describe('The name of the Actor.'),
        username: type('string').describe('The username of the Actor owner.'),
        'description?': type('string | null').describe(
          'Short description of the Actor, displayed in Apify Store and Console.',
        ),
        'restartOnError?': 'boolean | null',
        isPublic: type('boolean').describe(
          'Whether the Actor is available to users in Apify Store.',
        ),
        'actorPermissionLevel?':
          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the Actor was created. Follows the ISO 8601 format.'),
        modifiedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the Actor was last modified. Follows the ISO 8601 format.'),
        stats: type({
          'totalBuilds?': type('number.integer').describe(
            'The total number of builds of the Actor.',
          ),
          'totalRuns?': type('number.integer').describe('The total number of runs of the Actor.'),
          'totalUsers?': type('number.integer').describe(
            'The total number of Actor users, including its owner.',
          ),
          'totalUsers7Days?': type('number.integer').describe(
            'The number of active users of the Actor in the last 7 days.',
          ),
          'totalUsers30Days?': type('number.integer').describe(
            'The number of active users of the Actor in the last 30 days.',
          ),
          'totalUsers90Days?': type('number.integer').describe(
            'The number of active users of the Actor in the last 90 days.',
          ),
          'totalMetamorphs?': type('number.integer').describe(
            'The total number of times a run of another Actor was [metamorphed](https://docs.apify.com/platform/actors/development/programming-interface/metamorph) into this Actor.',
          ),
          'lastRunStartedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the most recent run of the Actor started.'),
          'actorReviewCount?': type('number.integer').describe(
            'The number of reviews the Actor has received in Apify Store.',
          ),
          'actorReviewRating?': type('number').describe(
            'The average rating of the Actor in Apify Store.',
          ),
          'bookmarkCount?': type('number.integer').describe(
            'The number of users who bookmarked the Actor in Apify Store.',
          ),
          'publicActorRunStats30Days?': type({
            'ABORTED?': type('number.integer').describe('The number of runs that were aborted.'),
            'FAILED?': type('number.integer').describe('The number of runs that failed.'),
            'SUCCEEDED?': type('number.integer').describe('The number of runs that succeeded.'),
            'TIMED-OUT?': type('number.integer').describe('The number of runs that timed out.'),
            'TOTAL?': type('number.integer').describe('The total number of runs.'),
          }).describe(
            "Run status counts from the last 30 days. Only for public Actors.\nExcludes runs started by the Actor's owner.\n",
          ),
        }).describe('Usage statistics and Apify Store metrics for the Actor.'),
        versions: type(
          Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchemaPropertiesData,
        )
          .array()
          .describe(
            "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
          ),
        'pricingInfos?': type(
          Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItems,
        )
          .array()
          .describe("The Actor's pricing records, including past ones."),
        defaultRunOptions:
          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesDefaultRunOptions,
        'exampleRunInput?': type(
          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesExampleRunInputAnyOf0,
        ).or('null'),
        'isDeprecated?': type('boolean | null').describe('Whether the Actor is deprecated.'),
        'deploymentKey?': type('string').describe(
          "The Actor's public SSH key, used as a deployment key for private Git repositories. Returned only by the get Actor endpoint.",
        ),
        'title?': type('string | null').describe(
          'Human-readable name of the Actor, displayed in Apify Store and Console.',
        ),
        'taggedBuilds?': type(
          type({
            '[string]': type(
              type({
                'buildId?': type('string').describe(
                  'The ID of the build associated with this tag.',
                ),
                'buildNumber?': type(
                  type('string').and(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/),
                )
                  .or('null')
                  .describe(
                    'The build number/version string. Can be `null` for legacy builds that lack a valid build number.',
                  ),
                'buildNumberInt?': type('number.integer').describe(
                  'The build number encoded as a single integer.',
                ),
                'finishedAt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                )
                  .or('null')
                  .describe('The timestamp when the build finished.'),
              }).describe('Information about a tagged build.'),
            ).or('null'),
          }).describe(
            'A dictionary mapping build tag names (e.g., "latest", "beta") to their build information.',
          ),
        ).or('null'),
        'actorStandby?': type(
          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
        ).or('null'),
        'readmeSummary?': type('string').describe(
          "An AI-generated Markdown summary of the Actor's README, optimized for search and AI agents. Contains an overview and a list of use cases. Generated only for public Actors.",
        ),
        'seoTitle?': type('string | null').describe(
          "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console.",
        ),
        'seoDescription?': type('string | null').describe(
          'Description of the Actor to display by search engines such as Google.',
        ),
        'pictureUrl?': type('string | null').describe(
          "URL of the Actor's icon, displayed on the Actor's page in Apify Store and Console.",
        ),
        'standbyUrl?': type('string | null').describe(
          "URL for sending requests to the Actor in Standby mode.\n`null` if the Standby mode isn't enabled.\n",
        ),
        'notice?': type(
          "'NONE' | 'RESIDENTIAL_PROXY_REQUIRED' | 'UNDER_MAINTENANCE' | null",
        ).describe(
          "A warning displayed on the Actor's page in Apify Store and Console. Can be set by the Actor's developer or automatically by Apify's quality checks.",
        ),
        'categories?': type('string[] | null').describe(
          "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
        ),
        'isCritical?': type('boolean').describe('Whether the Actor is maintained by Apify.'),
        'isGeneric?': type('boolean').describe(
          'Whether the Actor is intended for developers. Set by Apify.',
        ),
        'isSourceCodeHidden?': type('boolean').describe(
          "Whether the Actor's source files are hidden on its detail page.",
        ),
        'hasNoDataset?': type('boolean').describe(
          'Whether the Actor stores results in a dataset. Set by Apify.',
        ),
      }),
    }).describe('Response containing Actor data.')['~standard'],
  },
})

export const getV2ActorsActorIdHandler = defineHandler({
  param: { '~standard': type({ actorId: 'string' })['~standard'] },
  response: {
    '~standard': Paths1v21actorsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const putV2ActorsActorIdHandler = defineHandler({
  json: {
    '~standard': type({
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
        type(Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema).array(),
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
                  ).describe('Since when is this pricing info record effective for a given Actor'),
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
            type({ buildId: type('string').describe('The ID of the build to assign to the tag.') }),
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
    })['~standard'],
  },
  response: {
    '~standard': Paths1v21actorsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const deleteV2ActorsActorIdHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getV2ActorsActorIdVersionsHandler = defineHandler({
  response: {
    '~standard': type({
      data: type({
        total: 'number.integer',
        items: type(
          Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchemaPropertiesData,
        )
          .array()
          .describe(''),
      }),
    })['~standard'],
  },
})

export const postV2ActorsActorIdVersionsHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({
        versionNumber: type('string')
          .and(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/)
          .describe(
            'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
          ),
        sourceType: type(
          Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesActVersionPropertiesSourceType,
        )
          .or('null')
          .describe('Where the source code of the version lives.'),
        'envVars?': type(
          type(
            Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchemaPropertiesData,
          ).array(),
        )
          .or('null')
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
        'gitRepoUrl?': type('string | null').describe(
          'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
        ),
        'tarballUrl?': type('string | null').describe(
          'URL to download the source code from as a zip archive. Applies when the `sourceType` is `TARBALL`.',
        ),
        'gitHubGistUrl?': type('string | null').describe(
          'URL of the GitHub Gist to clone the source code from. Applies when the `sourceType` is `GITHUB_GIST`.',
        ),
        'actorPath?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe(
            "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. When absent or `null`, the upload root is the Actor's directory. On a `TARBALL` version, only users with write access to the Actor get it. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
          ),
        'githubWebhookId?': type('number.integer | null').describe(
          'ID of the GitHub webhook that triggers a build on push. Present when build on push is enabled for a GitHub repository.',
        ),
        'gitlabWebhookId?': type('number.integer | null').describe(
          'ID of the GitLab webhook that triggers a build on push. Present when build on push is enabled for a GitLab repository.',
        ),
        'bitbucketWebhookId?': type('string | null').describe(
          'ID of the Bitbucket webhook that triggers a build on push. Present when build on push is enabled for a Bitbucket repository.',
        ),
      }),
    })['~standard'],
  },
})

export const getV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({
  param: { '~standard': type({ versionNumber: 'string' })['~standard'] },
  response: {
    '~standard':
      Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const putV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({})

export const postV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({})

export const deleteV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putV2ActorsActorIdVersionsVersionNumberBuildOnPushHandler = defineHandler({
  json: {
    '~standard': type({
      providerId: type('string').describe(
        'The connected git account to register the push webhook through: `github-app` for the GitHub App, or the ID\nof a connected GitLab or Bitbucket integration, as returned by the [Get git provider integrations](/api/v2/integrations-git-get) endpoint.\n',
      ),
      enabled: type('boolean').describe(
        '`true` registers the push webhook so that pushes to the repository build the version; `false` turns it off.',
      ),
    })['~standard'],
  },
})

export const getV2ActorsActorIdVersionsVersionNumberEnvVarsHandler = defineHandler({
  response: {
    '~standard': type({
      data: type({
        total: 'number.integer',
        items: type(
          Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchemaPropertiesData,
        )
          .array()
          .describe(''),
      }),
    })['~standard'],
  },
})

export const postV2ActorsActorIdVersionsVersionNumberEnvVarsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe("The name of the environment variable. Can't contain `=`."),
      value: type('string').describe('The value of the environment variable.'),
      'isSecret?': type('boolean | null').describe(
        "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({
        name: type('string').describe('The name of the environment variable.'),
        'value?': type('string').describe(
          "The value of the environment variable. If `isSecret` is `true`, this value isn't returned by the API.",
        ),
        'isSecret?': type('boolean | null').describe(
          "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
        ),
        'valueHash?': type('string').describe(
          'A short hash of the secret value, to detect value changes. Returned only for secret environment variables, in place of `value`.',
        ),
      }),
    })['~standard'],
  },
})

export const getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({
  param: { '~standard': type({ envVarName: 'string' })['~standard'] },
  response: {
    '~standard':
      Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const putV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({})

export const postV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({})

export const deleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({
  param: { '~standard': type({ envVarName: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getV2ActorsActorIdWebhooksHandler = defineHandler({
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      )
        .and(
          type({
            items: type(
              Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
            ).array(),
          }),
        )
        .describe('Paginated list of webhooks with all their fields, including `payloadTemplate`.'),
    })['~standard'],
  },
})

export const getV2ActorsActorIdOauthConnectionsHandler = defineHandler({
  response: {
    '~standard': type({
      data: type({
        total: 'number.integer',
        items: type(
          type({
            _id: 'string',
            actorId: 'string',
            oAuthProviderType: "'CUSTOM' | 'GOOGLE'",
            createdAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            modifiedAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'credentials?': type({
              'clientId?': 'string',
              'scope?': 'string',
              'label?': type('string').describe('Display name of a `CUSTOM` provider.'),
              'imageUrl?': type('string').describe('Logo URL of a `CUSTOM` provider.'),
            }).describe("The public part of the connection's OAuth client configuration."),
          }).describe(
            'An OAuth connection configured on an Actor. Secret credentials are never returned.',
          ),
        ).array(),
      }),
    })['~standard'],
  },
})

export const getV2ActorsActorIdBuildsHandler = defineHandler({
  response: {
    '~standard': Paths1v21actorBuildsGetResponses200ContentApplication1jsonSchema['~standard'],
  },
})

export const postV2ActorsActorIdBuildsHandler = defineHandler({
  query: {
    '~standard': type({
      version: 'string',
      'useCache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'betaPackages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tag?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({
        id: 'string',
        actId: 'string',
        userId: 'string',
        startedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'finishedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        status: type(
          "'READY' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'TIMING-OUT' | 'TIMED-OUT' | 'ABORTING' | 'ABORTED'",
        ).describe('Status of an Actor job (run or build).'),
        meta: type({
          origin: Paths1v21actors1ActorId1runs1lastGetParameters2Schema,
          'clientIp?': type('string').describe('IP address of the client that started the build.'),
          'userAgent?': type('string').describe(
            'User agent of the client that started the build. Returned only to the Actor owner.',
          ),
          'githubActionsRunUrl?': type('string').describe(
            'URL of the GitHub Actions run that started the build. Present only for builds started from CI.',
          ),
          'actorRunId?': type('string').describe(
            'ID of the Actor run that started the build. Returned only to the Actor owner.',
          ),
          'webhookDispatchId?': type('string').describe(
            'ID of the webhook dispatch that started the build. Returned only to the Actor owner.',
          ),
        }),
        'stats?': type(
          type({
            'durationMillis?': 'number.integer',
            'runTimeSecs?': 'number',
            'computeUnits?': 'number',
            'imageSizeBytes?': 'number.integer | null',
          }),
        ).or('null'),
        'options?': type(
          type({
            'useCache?': 'boolean | null',
            'betaPackages?': 'boolean | null',
            'memoryMbytes?': 'number.integer | null',
            'diskMbytes?': 'number.integer | null',
            'tag?': type('string | null').describe(
              'The tag passed when starting the build. Present only when the `tag` parameter was used.',
            ),
            'debug?': type('boolean | null').describe(
              'Whether this is a debug build. Present only on debug builds.',
            ),
          }),
        ).or('null'),
        'usage?': type(type({ 'ACTOR_COMPUTE_UNITS?': 'number | null' })).or('null'),
        'usageTotalUsd?': type('number | null').describe(
          'Total cost in USD for this build. Requires authentication token to access.',
        ),
        'usageUsd?': type(
          Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesUsageAnyOf0,
        )
          .or('null')
          .describe(
            'Platform usage costs breakdown in USD for this build. Requires authentication token to access.',
          ),
        'inputSchema?': 'string | null',
        'readme?': 'string | null',
        'changelog?': 'string | null',
        'exitCode?': type('number.integer | null').describe(
          'Exit code of the build process. Set when the build finishes.',
        ),
        'gitCommitId?': type('string').describe(
          'ID of the Git commit the build was created from. Present only for builds from a Git repository.',
        ),
        'gitBranchName?': type('string').describe(
          'Name of the Git branch the build was created from. Present only for builds from a Git repository.',
        ),
        'createdByOrganizationMemberUserId?': type('string').describe(
          'ID of the organization member who started the build. Present only for builds started in an organization account.',
        ),
        buildNumber: type('string').and(
          /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
        ),
        'imageDigest?': type('string | null').describe(
          'Digest of the built Docker image manifest, without the `sha256:` prefix. Compare digests of two builds to find out whether their image contents differ. `null` if the digest is not available.',
        ),
        'actVersion?': type({
          'sourceType?': "'SOURCE_FILES' | 'GIT_REPO' | 'TARBALL' | 'GITHUB_GIST' | 'SOURCE_CODE'",
          'buildTag?': type('string | null').describe(
            'The build tag of the Actor version this build was created from. Can be `null` when the version has no build tag, in which case the build is tagged on success only if the `tag` parameter was passed when starting it.',
          ),
          'versionNumber?': type('string').and(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/),
          'gitRepoUrl?': type('string').describe(
            'URL of the git repository, present when sourceType is GIT_REPO.',
          ),
          'sourceFiles?': type(
            type({
              'format?': type("'BASE64' | 'TEXT'").describe(
                "Format of the file's content, `TEXT` for plain text and `BASE64` for encoded content.",
              ),
              'content?': type('string | null').describe(
                'The contents of the file. Interpreted based on the value of `format`.',
              ),
              name: type('string').describe(
                "The path of the file relative to the Actor's root directory.",
              ),
            }).describe("Represents a single file in the Actor's source code."),
          )
            .array()
            .describe('Inline source files, present when sourceType is SOURCE_FILES.'),
          'gitHubGistUrl?': type('string').describe(
            'URL of the GitHub Gist, present when sourceType is GITHUB_GIST.',
          ),
          'tarballUrl?': type('string').describe(
            'URL of the tarball or ZIP file, present when sourceType is TARBALL. Returned only to the Actor owner.',
          ),
          'actorPath?': type('string | null').describe(
            "The Actor's directory inside the uploaded source, present when the version sets it. Applies when sourceType is SOURCE_FILES or TARBALL. On a TARBALL version, only users with write access to the Actor get it.",
          ),
        }).describe('Snapshot of the Actor version that this build was created from.'),
        'actorDefinition?': type(
          type({
            'actorSpecification?': type('1').describe(
              'The Actor specification version that this Actor follows. This property must be set to 1.',
            ),
            'name?': type('string').describe('The name of the Actor.'),
            'title?': type('string').describe(
              'The human-readable display title of the Actor, shown in Apify Console and Apify Store.',
            ),
            'description?': type('string').describe('The description of the Actor.'),
            'version?': type('string')
              .and(/^[0-9]+(\.[0-9]+)+$/)
              .describe(
                'The version of the Actor, typically a dot-separated sequence of numbers (e.g., `0.1`, `1.0`, or `0.0.1`).',
              ),
            'buildTag?': type('string').describe(
              "The tag name to be applied to a successful build of the Actor. Defaults to 'latest' if not specified.",
            ),
            'meta?': type({
              'templateId?': type('string').describe(
                'The ID of the template from which the Actor was created.',
              ),
              'generatedBy?': type('string').describe(
                'The tool or model that generated the Actor.',
              ),
            }).describe('Additional information about the Actor.'),
            'environmentVariables?': type({ '[string]': 'string' }).describe(
              'A map of environment variables to be used during local development and deployment.',
            ),
            'dockerfile?': type('string').describe(
              'The path to the Dockerfile used for building the Actor on the platform, relative to the `.actor/` directory.',
            ),
            'dockerContextDir?': type('string').describe(
              'The path to the directory used as the Docker context when building the Actor, relative to the `.actor/` directory.',
            ),
            'readme?': type('string | null').describe(
              'The path to the README file for the Actor, relative to the `.actor/` directory.',
            ),
            'input?': type(type({}))
              .or('null')
              .describe(
                'The input schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/input-schema)',
              ),
            'output?': type(type({}))
              .or('null')
              .describe(
                'The output schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/output-schema)',
              ),
            'changelog?': type('string | null').describe(
              "The path to the CHANGELOG file displayed in the Actor's information tab, relative to the `.actor/` directory.",
            ),
            'storages?': type({
              'dataset?': type({}).describe(
                'Defines the schema of items in your dataset, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/dataset-schema)',
              ),
              'datasets?': type({ '[string]': type({}) }).describe(
                "Maps dataset aliases to the schemas of the Actor's datasets, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/dataset-schema/multiple-datasets)",
              ),
              'keyValueStore?': type({}).describe(
                "Defines the schema of the Actor's default key-value store, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/key-value-store-schema)",
              ),
            }),
            'defaultMemoryMbytes?': type('string | number.integer').describe(
              'Specifies the default amount of memory in megabytes to be used when the Actor is started. Can be an integer or a [dynamic memory expression](/actors/development/actor-definition/dynamic-actor-memory).',
            ),
            'minMemoryMbytes?': type('number.integer >= 128').describe(
              'Specifies the minimum amount of memory in megabytes required by the Actor.',
            ),
            'maxMemoryMbytes?': type('number.integer >= 128').describe(
              'Specifies the maximum amount of memory in megabytes required by the Actor.',
            ),
            'usesStandbyMode?': type('boolean').describe(
              'Specifies whether Standby mode is enabled for the Actor.',
            ),
            'webServerSchema?': type({}).describe(
              'The OpenAPI v3 specification of the web server running in the Actor, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/web-server-schema)',
            ),
            'webServerMcpPath?': type('string').describe(
              "The HTTP path where the Actor's web server exposes its MCP (Model Context Protocol) server, for example `/mcp`.",
            ),
          }).describe(
            'The definition of the Actor, the full specification of this field can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/actor-json)',
          ),
        ).or('null'),
      }),
    }).describe('Response containing Actor build data.')['~standard'],
  },
})

export const getV2ActorsActorIdBuildsDefaultHandler = defineHandler({
  response: {
    '~standard':
      Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const getV2ActorsActorIdBuildsBuildIdOpenapiJsonHandler = defineHandler({
  response: {
    '~standard': type({}).describe('A standard OpenAPI 3.x JSON document.')['~standard'],
  },
})

export const getV2ActorsActorIdBuildsBuildIdHandler = defineHandler({
  response: {
    '~standard':
      Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const postV2ActorsActorIdBuildsBuildIdAbortHandler = defineHandler({
  response: {
    '~standard':
      Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const getV2ActorsActorIdRunsHandler = defineHandler({
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ).and(
        type({
          items: type(
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const postV2ActorsActorIdRunsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema['~standard'],
  },
})

export const getV2ActorsActorIdRunSyncHandler = defineHandler({
  query: { '~standard': type({ 'outputRecordKey?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postV2ActorsActorIdRunSyncHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getV2ActorsActorIdRunSyncGetDatasetItemsHandler = defineHandler({
  query: {
    '~standard': type({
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
      'attachment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'skipHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipEmpty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view?': 'string',
      'skipFailedPages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'feedTitle?': 'string',
      'feedDescription?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postV2ActorsActorIdRunSyncGetDatasetItemsHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const postV2ActorsActorIdValidateInputHandler = defineHandler({
  query: { '~standard': type({ 'build?': 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      valid: type('boolean').describe(
        'Always `true`. The endpoint responds with `200` only when the input\npasses validation. Invalid input returns a `400` error.\n',
      ),
    })['~standard'],
  },
})

export const postV2ActorsActorIdRunsRunIdResurrectHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': 'string',
      'origin?':
        "'DEVELOPMENT' | 'WEB' | 'API' | 'SCHEDULER' | 'TEST' | 'WEBHOOK' | 'ACTOR' | 'CLI' | 'CI' | 'STANDBY' | 'MCP' | 'APIFY_AI'",
    })['~standard'],
  },
  response: {
    '~standard': Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema['~standard'],
  },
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
  query: { '~standard': type({ 'build?': 'string' })['~standard'] },
})

export const postV2ActorsActorIdRunsLastRebootHandler = defineHandler({})

export const getV2ActorsActorIdRunsRunIdHandler = defineHandler({
  response: {
    '~standard': Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema['~standard'],
  },
})

export const postV2ActorsActorIdRunsRunIdAbortHandler = defineHandler({})

export const postV2ActorsActorIdRunsRunIdMetamorphHandler = defineHandler({
  query: { '~standard': type({ 'build?': 'string' })['~standard'] },
})

export const getV2ActorTasksHandler = defineHandler({
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ).and(
        type({
          items: type(
            type({
              id: 'string',
              userId: 'string',
              actId: 'string',
              'actName?': 'string | null',
              name: 'string',
              'title?': 'string | null',
              'username?': 'string | null',
              'actUsername?': 'string | null',
              createdAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              modifiedAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'stats?': type(
                Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesStatsAnyOf0,
              ).or('null'),
              'isPublic?': type('boolean').describe(
                'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
              ),
            }),
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const postV2ActorTasksHandler = defineHandler({
  json: {
    '~standard': type(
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
    ).and('unknown')['~standard'],
  },
  response: {
    '~standard': type({
      data: Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
    }).describe('Response containing Actor task data.')['~standard'],
  },
})

export const getV2ActorTasksActorTaskIdHandler = defineHandler({
  param: { '~standard': type({ actorTaskId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      data: type({
        id: 'string',
        userId: 'string',
        actId: 'string',
        name: 'string',
        'nameLowerCase?': type('string').describe('Task name in lowercase.'),
        'username?': 'string | null',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        modifiedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'removedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'stats?': type(
          type({
            'totalRuns?': 'number.integer',
            'lastRunStartedAt?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                "Time when the last run of the task started. In the task list, it's `null` if the task has no runs. In a single task, it's omitted if the task has no runs.",
              ),
          }),
        ).or('null'),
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
        'standbyUrl?': 'string.url | null',
        'isPublic?': type('boolean').describe(
          'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
        ),
        'publicConfig?': type(
          type({
            'publishedAt?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                "Time when the task was published, or `null` if the task isn't published.\nThis field is server-controlled. To publish or unpublish a task, use the\n[Update Actor task](/api/v2/actor-task-put) endpoint and set `isPublic`.\n",
              ),
            'seoTitle?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
              ),
            )
              .or('null')
              .describe(
                'Name of the Actor task to display by search engines such as Google. Defaults to the task\ntitle. At most 60 characters.\n',
              ),
            'seoDescription?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'),
              ),
            )
              .or('null')
              .describe(
                'Description of the Actor task to display by search engines such as Google. Defaults to the\ntask description. At most 160 characters.\n',
              ),
            'inputSchemaFields?': type('string[] | null').describe(
              'Names of the task input fields displayed on the public task page.',
            ),
            'datasetName?': type('string | null').describe(
              "Name of the dataset from the Actor's dataset schema whose results are displayed. When\n`null`, the Actor's default dataset is used. That is, the only dataset the Actor declares,\nor the one named `default` when it declares several.\n",
            ),
            'datasetView?': type('string | null').describe(
              "Key of the dataset view from the Actor's dataset schema used to display results. Must be\none of the views declared on the resolved dataset. You can't publish a task without it.\n",
            ),
            'categorization?': type('string | null').describe(
              'ID of the use-case category of the task.',
            ),
            'highlightedFields?': type('string[] | null').describe(
              'Names of the dataset fields highlighted on the public task page.',
            ),
            'faq?': type(type(type({ question: 'string', answer: 'string' })).array())
              .or('null')
              .describe('Frequently asked questions displayed on the public task page.'),
          }).describe(
            "Public-facing configuration of a published task, used by the task's public landing page.\nThe task's publication state is determined by `publishedAt` - a task is published when\n`publishedAt` is set and unpublished when it is `null`.\n",
          ),
        ).or('null'),
      }),
    })['~standard'],
  },
})

export const putV2ActorTasksActorTaskIdHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
    })['~standard'],
  },
})

export const deleteV2ActorTasksActorTaskIdHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getV2ActorTasksActorTaskIdInputHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const putV2ActorTasksActorTaskIdInputHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getV2ActorTasksActorTaskIdWebhooksHandler = defineHandler({
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ).and(
        type({
          items: type(
            type({
              id: 'string',
              createdAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              modifiedAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              userId: 'string',
              'isAdHoc?': 'boolean | null',
              'isEnabled?': 'boolean',
              'actionType?': type('string').describe(
                'Type of action the webhook performs: `HTTP_REQUEST`, `SLACK_MESSAGE`, `GOOGLE_MAIL`, `GOOGLE_DRIVE` or `GITHUB_ISSUE`.',
              ),
              'isApifyIntegration?': 'boolean | null',
              'shouldInterpolateStrings?': 'boolean | null',
              eventTypes: type(
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
              ).array(),
              condition:
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
              ignoreSslErrors: 'boolean',
              'doNotRetry?': 'boolean | null',
              'requestUrl?': type('string.url | null').describe(
                'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
              ),
              'payloadTemplate?': 'string | null',
              'headersTemplate?': 'string | null',
              'title?': 'string | null',
              'description?': 'string | null',
              'slackMessage?': type({
                'userIntegrationId?': 'string',
                'channelId?': 'string',
                'messageTemplate?': 'string',
              }).describe(
                'Slack message configuration. Present only when `actionType` is `SLACK_MESSAGE`.',
              ),
              'googleMail?': type({
                'userIntegrationId?': 'string',
                'emailTo?': 'string[]',
                'subject?': 'string',
                'body?': 'string',
                'attachmentFormat?': 'string | null',
                'attachmentTransformation?':
                  Paths1v21webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrivePropertiesTransformation,
              }).describe(
                'Gmail email configuration. Present only when `actionType` is `GOOGLE_MAIL`.',
              ),
              'googleDrive?': type({
                'userIntegrationId?': 'string',
                'filename?': 'string',
                'format?': 'string | null',
                'transformation?': type({ 'fields?': 'string[]', 'omit?': 'string[]' }).describe(
                  'Selects which dataset item fields are included in the output.',
                ),
              }).describe(
                'Google Drive upload configuration. Present only when `actionType` is `GOOGLE_DRIVE`.',
              ),
              'githubIssue?': type({
                'userIntegrationId?': 'string',
                'repository?': 'string',
                'title?': 'string',
                'body?': 'string',
              }).describe(
                'GitHub issue configuration. Present only when `actionType` is `GITHUB_ISSUE`.',
              ),
              'lastDispatch?': type(
                type({
                  status:
                    Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
                  'finishedAt?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                  'removedAt?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                }),
              ).or('null'),
              'stats?': type(type({ 'totalDispatches?': 'number.integer' })).or('null'),
            }),
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const getV2ActorTasksActorTaskIdRunsHandler = defineHandler({
  response: {
    '~standard': type({
      data: type(
        type({
          total: type('number.integer >= 0').describe(
            'The total number of items available across all pages.',
          ),
          offset: type('number.integer >= 0').describe(
            'The starting position for this page of results.',
          ),
          limit: type('number.integer >= 1').describe(
            'The maximum number of items returned per page.',
          ),
          desc: type('boolean').describe('Whether the results are sorted in descending order.'),
          count: type('number.integer >= 0').describe(
            'The number of items returned in this response.',
          ),
        }).describe('Common pagination fields for list responses.'),
      ).and(
        type({
          items: type(
            type({
              id: 'string',
              actId: 'string',
              'userId?': 'string',
              'actorTaskId?': 'string | null',
              status:
                Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
              startedAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'finishedAt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              buildId: 'string',
              'buildNumber?': type('string').and(
                /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
              ),
              'buildNumberInt?': 'number.integer',
              meta: type({
                origin: Paths1v21actors1ActorId1runs1lastGetParameters2Schema,
                'clientIp?': type('string | null').describe(
                  'IP address of the client that started the run.',
                ),
                'userAgent?': type('string | null').describe(
                  'User agent of the client that started the run.',
                ),
                'scheduleId?': type('string | null').describe(
                  'ID of the schedule that triggered the run.',
                ),
                'scheduledAt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                )
                  .or('null')
                  .describe('Time when the run was scheduled.'),
                'actorRunId?': type('string').describe(
                  'ID of the Actor run that started this run. Present only when the run was started from another run.',
                ),
                'webhookDispatchId?': type('string').describe(
                  'ID of the webhook dispatch that started the run. Present only when the run was started by a webhook.',
                ),
                'scheduledAct2Id?': type('string').describe(
                  'ID of the schedule action that started the Actor. Present only on runs of Actors started by a schedule.',
                ),
                'scheduledActorTaskId?': type('string').describe(
                  'ID of the schedule action that started the Actor task. Present only on runs of tasks started by a schedule.',
                ),
              }),
              usageTotalUsd: 'number',
              defaultKeyValueStoreId: 'string',
              defaultDatasetId: 'string',
              defaultRequestQueueId: 'string',
              'standby?': type(
                Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStandbyAnyOf0,
              )
                .or('null')
                .describe(
                  'Standby configuration of the run. `null` for runs that are not Actor Standby runs.',
                ),
            }),
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const postV2ActorTasksActorTaskIdRunsHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      data: type({
        id: type('string').describe('Unique identifier of the Actor run.'),
        actId: type('string').describe('ID of the Actor that was run.'),
        userId: type('string').describe('ID of the user who started the run.'),
        'actorTaskId?': type('string | null').describe(
          'ID of the Actor task, if the run was started from a task.',
        ),
        startedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time when the Actor run started.'),
        'finishedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Time when the Actor run finished.'),
        status:
          Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus.describe(
            'Current status of the Actor run.',
          ),
        'statusMessage?': type('string | null').describe('Detailed message about the run status.'),
        'isStatusMessageTerminal?': type('boolean | null').describe(
          'Whether the status message is terminal (final).',
        ),
        meta: Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesMeta.describe(
          'Metadata about the Actor run.',
        ),
        'pricingInfo?':
          Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItems.describe(
            'Pricing information for the Actor.',
          ),
        stats: type({
          'inputBodyLen?': 'number.integer >= 0 | null',
          'migrationCount?': 'number.integer >= 0',
          'rebootCount?': 'number.integer >= 0',
          'restartCount?': 'number.integer >= 0',
          'resurrectCount?': 'number.integer >= 0',
          'memAvgBytes?': 'number',
          'memMaxBytes?': 'number.integer >= 0',
          'memCurrentBytes?': 'number.integer >= 0',
          'cpuAvgUsage?': 'number',
          'cpuMaxUsage?': 'number',
          'cpuCurrentUsage?': 'number',
          'netRxBytes?': 'number.integer >= 0',
          'netTxBytes?': 'number.integer >= 0',
          'durationMillis?': 'number.integer >= 0',
          'runTimeSecs?': 'number >= 0',
          'metamorph?': 'number.integer >= 0',
          'computeUnits?': 'number >= 0',
        }).describe('Statistics of the Actor run.'),
        'chargedEventCounts?': type({ '[string]': 'number.integer' }).describe(
          "A map of charged event types to their counts. The keys are event type identifiers defined by the Actor's pricing model (pay-per-event), and the values are the number of times each event was charged during this run.",
        ),
        'accountedChargedEventCounts?': type(type({ '[string]': 'number.integer' }))
          .or('null')
          .describe(
            'A map of charged event types to the number of their charges that have already been accounted for billing. Present only for pay-per-event Actors.',
          ),
        'eventUsage?': type({
          '[string]': type({
            eventTotalUsd: type('number').describe(
              'Total cost of all charges of this event in USD.',
            ),
            eventTitle: type('string').describe('Human-readable title of the event.'),
          }).describe('Cost of a single pay-per-event event type charged during the run.'),
        }).describe(
          "Cost breakdown of the pay-per-event charges in USD, keyed by event type. Present only for pay-per-event runs, and not when the run was started by the Actor's owner.",
        ),
        'externalChargedTotalUsd?': type('number').describe(
          'Total price in USD of the pay-per-event charges made to other users. Present only on multi-tenant Standby runs.',
        ),
        'standby?': type(
          type({
            deployment: type(
              "'SINGLE_TENANT' | 'MULTI_TENANT_OWNER_PAID' | 'MULTI_TENANT_FREE_USERS' | 'MULTI_TENANT_PAYING_USERS'",
            ).describe(
              "Which pool the Server Actor run serves. `SINGLE_TENANT` is a private instance in the caller's account.\nThe `MULTI_TENANT_*` pools run in the Actor owner's account and serve many callers;\ncharges in them require a `requestId` (see the charge endpoint).\n",
            ),
          }).describe('Standby configuration of the run. Present only on Actor Standby runs.'),
        )
          .or('null')
          .describe(
            'Server Actor deployment of this run, `null` for runs not started by a Server Actor request.',
          ),
        'integrationTracking?':
          Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesIntegrationTracking.describe(
            'Present only when the run was started by a third-party integration.',
          ),
        'createdByOrganizationMemberUserId?': type('string').describe(
          'ID of the organization member who started the run. Present only for runs started on behalf of an organization.',
        ),
        'consoleUrl?': type('string.url').describe(
          'URL of the run in Apify Console. Returned only by the [Get Actor run](/api/v2/actor-run-get) endpoint.',
        ),
        'output?': type({ '[string]': 'string.url' }).describe(
          'Output links of the run, generated from the output schema of the Actor build. Present only if the build defines an output schema.',
        ),
        options: type({
          build: 'string',
          timeoutSecs: 'number.integer >= 0',
          memoryMbytes: 'number.integer >= 128 & number.integer <= 32768',
          diskMbytes: 'number.integer >= 0',
          'restartOnError?': type('boolean | null').describe(
            'Whether to automatically restart the run if it fails.',
          ),
          'maxItems?': 'number.integer >= 0 | null',
          'maxTotalChargeUsd?': 'number >= 0 | null',
          'isMaxTotalChargeUsdSetByUser?': type('boolean').describe(
            'Whether the user explicitly set `maxTotalChargeUsd` when starting the run. Not present for pay-per-result Actors.',
          ),
        }).describe('Configuration options for the Actor run.'),
        buildId: type('string').describe('ID of the Actor build used for this run.'),
        'exitCode?': type('number.integer | null').describe('Exit code of the Actor run process.'),
        'generalAccess?': type(
          Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
        )
          .or('null')
          .describe('General access level for the Actor run.'),
        defaultKeyValueStoreId: type('string').describe(
          'ID of the default key-value store for this run.',
        ),
        defaultDatasetId: type('string').describe('ID of the default dataset for this run.'),
        defaultRequestQueueId: type('string').describe(
          'ID of the default request queue for this run.',
        ),
        'storageIds?': type({
          'datasets?': type({
            'default?': type('string').describe('ID of the default dataset for this run.'),
          })
            .narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['default'].includes(key) || type('string').allows(value),
              ),
            )
            .describe('Aliased dataset IDs for this run.'),
          'keyValueStores?': type({
            'default?': type('string').describe('ID of the default key-value store for this run.'),
          })
            .narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['default'].includes(key) || type('string').allows(value),
              ),
            )
            .describe('Aliased key-value store IDs for this run.'),
          'requestQueues?': type({
            'default?': type('string').describe('ID of the default request queue for this run.'),
          })
            .narrow((data) =>
              Object.entries(data).every(
                ([key, value]) => ['default'].includes(key) || type('string').allows(value),
              ),
            )
            .describe('Aliased request queue IDs for this run.'),
        }).describe(
          'A map of aliased storage IDs associated with this run, grouped by storage type.',
        ),
        'buildNumber?': type(
          type('string').and(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/),
        )
          .or('null')
          .describe('Build number of the Actor build used for this run.'),
        'containerUrl?': type('string.url').describe('URL of the container running the Actor.'),
        'isContainerServerReady?': type('boolean | null').describe(
          "Whether the container's HTTP server is ready to accept requests.",
        ),
        'gitBranchName?': type('string | null').describe(
          'Name of the git branch used for the Actor build.',
        ),
        'usage?': type(
          type({
            'ACTOR_COMPUTE_UNITS?': 'number | null',
            'DATASET_READS?': 'number.integer | null',
            'DATASET_WRITES?': 'number.integer | null',
            'KEY_VALUE_STORE_READS?': 'number.integer | null',
            'KEY_VALUE_STORE_WRITES?': 'number.integer | null',
            'KEY_VALUE_STORE_LISTS?': 'number.integer | null',
            'REQUEST_QUEUE_READS?': 'number.integer | null',
            'REQUEST_QUEUE_WRITES?': 'number.integer | null',
            'DATA_TRANSFER_INTERNAL_GBYTES?': 'number | null',
            'DATA_TRANSFER_EXTERNAL_GBYTES?': 'number | null',
            'PROXY_RESIDENTIAL_TRANSFER_GBYTES?': 'number | null',
            'PROXY_SERPS?': 'number.integer | null',
            'PROXY_UNBLOCKER_UNITS?': 'number | null',
          }),
        )
          .or('null')
          .describe('Resource usage statistics for the run.'),
        'usageTotalUsd?': type('number | null').describe(
          "Total cost in USD for this run. Represents what you actually pay. For run owners: includes platform usage (compute units) and/or event costs depending on the Actor's pricing model. For run non-owners: only available for pay-per-event Actors (event costs only). Requires authentication token to access.",
        ),
        'usageUsd?': type(
          type({
            'ACTOR_COMPUTE_UNITS?': 'number | null',
            'DATASET_READS?': 'number | null',
            'DATASET_WRITES?': 'number | null',
            'KEY_VALUE_STORE_READS?': 'number | null',
            'KEY_VALUE_STORE_WRITES?': 'number | null',
            'KEY_VALUE_STORE_LISTS?': 'number | null',
            'REQUEST_QUEUE_READS?': 'number | null',
            'REQUEST_QUEUE_WRITES?': 'number | null',
            'DATA_TRANSFER_INTERNAL_GBYTES?': 'number | null',
            'DATA_TRANSFER_EXTERNAL_GBYTES?': 'number | null',
            'PROXY_RESIDENTIAL_TRANSFER_GBYTES?': 'number | null',
            'PROXY_SERPS?': 'number | null',
            'PROXY_UNBLOCKER_UNITS?': 'number | null',
          }).describe(
            'Resource usage costs in USD. All values are monetary amounts in US dollars.',
          ),
        )
          .or('null')
          .describe(
            'Platform usage costs breakdown in USD. Only present if you own the run and are paying for platform usage (pay per usage, or pay per event with usage costs, such as runs of single-tenant Server Actors). Not available for standard pay-per-event Actors. Requires authentication token to access.',
          ),
        'metamorphs?': type(
          type(
            type({
              createdAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Time when the metamorph occurred.'),
              actorId: type('string').describe('ID of the Actor that the run was metamorphed to.'),
              buildId: type('string').describe('ID of the build used for the metamorphed Actor.'),
              'inputKey?': type('string | null').describe(
                'Key of the input record in the key-value store.',
              ),
              'buildTags?': type('string[]').describe(
                'Build tags of the build used for the metamorphed Actor.',
              ),
            }).describe('Information about a metamorph event that occurred during the run.'),
          ).array(),
        )
          .or('null')
          .describe('List of metamorph events that occurred during the run.'),
        'platformUsageBillingModel?': type('string').describe(
          'Indicates which party covers platform usage costs for this run.',
        ),
      }).describe('Represents an Actor run and its associated data.'),
    })['~standard'],
  },
})

export const getV2ActorTasksActorTaskIdRunSyncHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postV2ActorTasksActorTaskIdRunSyncHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getV2ActorTasksActorTaskIdRunsLastHandler = defineHandler({
  response: {
    '~standard': type({
      data: Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
    })['~standard'],
  },
})

export const getV2ActorTasksActorTaskIdRunsLastLogHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastAbortHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastMetamorphHandler = defineHandler({
  query: { '~standard': type({ 'build?': 'string' })['~standard'] },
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
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard':
      Paths1v21actors1ActorId1runsGetResponses200ContentApplication1jsonSchema['~standard'],
  },
})

export const getV2ActorRunsRunIdHandler = defineHandler({
  param: { '~standard': type({ runId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'waitForFinish?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema['~standard'],
  },
})

export const putV2ActorRunsRunIdHandler = defineHandler({
  json: {
    '~standard': type(
      type({
        'runId?': 'string',
        'statusMessage?': 'string',
        'isStatusMessageTerminal?': 'boolean',
        'generalAccess?': type(
          "'ANYONE_WITH_ID_CAN_READ' | 'ANYONE_WITH_NAME_CAN_READ' | 'FOLLOW_USER_SETTING' | 'RESTRICTED'",
        ).describe('Defines the general access level for the resource.'),
      }),
    ).and('unknown')['~standard'],
  },
  response: {
    '~standard': type({
      data: Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
    })['~standard'],
  },
})

export const deleteV2ActorRunsRunIdHandler = defineHandler({})

export const postV2ActorRunsRunIdAbortHandler = defineHandler({
  query: {
    '~standard': type({
      'gracefully?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postV2ActorRunsRunIdMetamorphHandler = defineHandler({
  query: { '~standard': type({ targetActorId: 'string', 'build?': 'string' })['~standard'] },
})

export const postV2ActorRunsRunIdRebootHandler = defineHandler({})

export const postV2ActorRunsRunIdResurrectHandler = defineHandler({})

export const postV2ActorRunsRunIdChargeHandler = defineHandler({
  header: { '~standard': type({ 'idempotency-key': 'string' })['~standard'] },
  json: {
    '~standard': type({
      eventName: 'string',
      count: 'number.integer',
      'requestId?': type('string').describe(
        'ID of the Server Actor request being charged, from the `X-Actor-Request-ID` header of the incoming request. Required for multi-tenant Server Actor runs, where it identifies the request the charge belongs to. Runs of single-tenant Server Actors ignore it.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ '+': 'reject' })['~standard'] },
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
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ).and(
        type({
          items: type(
            type({
              id: 'string',
              'actId?': 'string',
              'userId?': 'string',
              status:
                Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
              startedAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'finishedAt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'usageTotalUsd?': type('number').describe(
                'Total cost in USD for this build. Requires authentication token to access.',
              ),
              buildNumber: type('string').and(
                /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
              ),
              'buildNumberInt?': 'number.integer',
              'meta?':
                Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesMeta,
            }),
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const getV2ActorBuildsBuildIdHandler = defineHandler({
  param: { '~standard': type({ buildId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'waitForFinish?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard':
      Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const deleteV2ActorBuildsBuildIdHandler = defineHandler({})

export const postV2ActorBuildsBuildIdAbortHandler = defineHandler({
  response: {
    '~standard':
      Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const getV2ActorBuildsBuildIdLogHandler = defineHandler({})

export const getV2ActorBuildsBuildIdOpenapiJsonHandler = defineHandler({
  response: {
    '~standard': type({}).describe('A standard OpenAPI 3.x JSON document.')['~standard'],
  },
})

export const getV2ActorOauthAccountsConnectionIdAccountsHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      data: type({
        total: 'number.integer',
        items: type(
          Paths1v21actorOauthAccounts1AccountIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
        ).array(),
      }),
    })['~standard'],
  },
})

export const getV2ActorOauthAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      data: type({
        _id: 'string',
        userId: 'string',
        connectionId: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        modifiedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'authorizedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string | null').describe(
          'Label of the connected account, usually its email address.',
        ),
        data: type('unknown').describe(
          'The OAuth tokens of the account, such as `access_token`, `refresh_token`, `scope` and `expiry_date`. The exact\nfields depend on the OAuth provider.\n',
        ),
      }).describe('An account a user connected through an Actor OAuth connection.'),
    })['~standard'],
  },
})

export const getV2KeyValueStoresHandler = defineHandler({
  query: {
    '~standard': type({ 'ownership?': Paths1v21datasetsGetParameters4Schema })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ).and(
        type({
          'unnamed?': type('boolean').describe(
            'Whether the listing was filtered to only unnamed key-value stores.',
          ),
          items: type(
            type({
              id: 'string',
              'name?': 'string | null',
              'title?': 'string | null',
              'userId?': 'string | null',
              'username?': 'string | null',
              createdAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              modifiedAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              accessedAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              'actId?': 'string | null',
              'actRunId?': 'string | null',
              'schema?': type('string | null').describe(
                'Optional JSON schema describing the keys stored in the key-value store. Older stores return it as a JSON string.',
              ),
              'generalAccess?': type(
                Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
              ).or('null'),
              'stats?': type({
                'readCount?': 'number.integer',
                'writeCount?': 'number.integer',
                'deleteCount?': 'number.integer',
                'listCount?': 'number.integer',
                's3StorageBytes?': type('number.integer').describe('Storage size in bytes.'),
              }),
            }),
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const postV2KeyValueStoresHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        data: type({
          id: 'string',
          'name?': 'string | null',
          'title?': 'string | null',
          'userId?': 'string | null',
          'username?': 'string | null',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          modifiedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          accessedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'actId?': 'string | null',
          'actRunId?': 'string | null',
          'consoleUrl?': 'string.url',
          'keysPublicUrl?': type('string.url').describe(
            'A public link to access keys of the key-value store directly.',
          ),
          'recordsPublicUrl?': type('string.url').describe(
            'A public link to access records of the key-value store directly.',
          ),
          'schema?': type(type({}))
            .or('null')
            .describe('Optional JSON schema describing the keys stored in the key-value store.'),
          'urlSigningSecretKey?': type('string | null').describe(
            'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the key-value store.',
          ),
          'generalAccess?': type(
            Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
          ).or('null'),
          'stats?': type({
            'readCount?': 'number.integer',
            'writeCount?': 'number.integer',
            'deleteCount?': 'number.integer',
            'listCount?': 'number.integer',
            's3StorageBytes?': 'number.integer',
            'storageBytes?': 'number.integer',
          }),
        }),
      }).describe('Response containing key-value store data.'),
    ).or(Paths1v21keyValueStoresPostResponses200ContentApplication1jsonSchema)['~standard'],
  },
})

export const getV2KeyValueStoresStoreIdHandler = defineHandler({})

export const putV2KeyValueStoresStoreIdHandler = defineHandler({})

export const deleteV2KeyValueStoresStoreIdHandler = defineHandler({})

export const getV2KeyValueStoresStoreIdKeysHandler = defineHandler({
  param: { '~standard': type({ storeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV2KeyValueStoresStoreIdRecordsHandler = defineHandler({
  query: { '~standard': type({ 'collection?': 'string', 'prefix?': 'string' })['~standard'] },
})

export const getV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({
  param: { '~standard': type({ recordKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'attachment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const putV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const postV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const deleteV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const headV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const getV2DatasetsHandler = defineHandler({
  query: {
    '~standard': type({
      'unnamed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ownership?': "'ownedByMe' | 'sharedWithMe'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ).and(
        type({
          'unnamed?': type('boolean').describe(
            'Whether the listing was filtered to only unnamed datasets.',
          ),
          items: type(
            type({
              id: 'string',
              'name?': 'string | null',
              userId: 'string',
              createdAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              modifiedAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              accessedAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              itemCount: 'number.integer',
              cleanItemCount: 'number.integer',
              'actId?': 'string | null',
              'actRunId?': 'string | null',
              'title?': 'string | null',
              'username?': 'string',
              'generalAccess?': type(
                Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
              ).or('null'),
              'stats?':
                Paths1v21datasetsPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesStats,
            }),
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const postV2DatasetsHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        data: type({
          id: 'string',
          'name?': 'string | null',
          'title?': 'string | null',
          userId: 'string',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          modifiedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          accessedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          itemCount: 'number.integer >= 0',
          cleanItemCount: 'number.integer >= 0',
          'actId?': 'string | null',
          'actRunId?': 'string | null',
          'fields?': type('string[] | null').describe(''),
          'schema?': type(type({}))
            .or('null')
            .describe(
              'Defines the schema of items in your dataset, the full specification can be found in [Apify docs](/storage/dataset-schema)',
            ),
          consoleUrl: 'string.url',
          'itemsPublicUrl?': type('string.url').describe(
            'A public link to access the dataset items directly.',
          ),
          'urlSigningSecretKey?': type('string | null').describe(
            'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the dataset.',
          ),
          'generalAccess?': type(
            Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
          ).or('null'),
          'stats?': type({
            'readCount?': 'number.integer',
            'writeCount?': 'number.integer',
            'storageBytes?': type('number.integer').describe('Total storage size in bytes.'),
            'inflatedBytes?': type('number.integer').describe('Uncompressed size in bytes.'),
          }),
        }),
      }).describe('Response containing dataset metadata.'),
    ).or(Paths1v21datasetsPostResponses200ContentApplication1jsonSchema)['~standard'],
  },
})

export const getV2DatasetsDatasetIdHandler = defineHandler({})

export const putV2DatasetsDatasetIdHandler = defineHandler({})

export const deleteV2DatasetsDatasetIdHandler = defineHandler({})

export const getV2DatasetsDatasetIdItemsHandler = defineHandler({})

export const postV2DatasetsDatasetIdItemsHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'content-encoding?': "'br' | 'gzip' | 'zstd' | 'deflate' | 'identity'" })[
      '~standard'
    ],
  },
})

export const headV2DatasetsDatasetIdItemsHandler = defineHandler({})

export const getV2DatasetsDatasetIdStatisticsHandler = defineHandler({})

export const getV2RequestQueuesHandler = defineHandler({
  query: {
    '~standard': type({ 'ownership?': Paths1v21datasetsGetParameters4Schema })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      )
        .and(
          type({
            'unnamed?': type('boolean').describe(
              'Whether the listing was filtered to only unnamed request queues.',
            ),
            items: type(
              type({
                id: Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesId,
                'name?': type('string | null').describe('The name of the request queue.'),
                'title?': type('string | null').describe('The title of the request queue.'),
                userId:
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesUserId,
                'username?': type('string').describe(
                  'The username of the user who owns the request queue.',
                ),
                createdAt:
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesCreatedAt,
                modifiedAt:
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesModifiedAt,
                accessedAt:
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesAccessedAt,
                'expireAt?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('The timestamp when the request queue will expire and be deleted.'),
                totalRequestCount:
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesTotalRequestCount,
                handledRequestCount:
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesHandledRequestCount,
                pendingRequestCount:
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPendingRequestCount,
                'actId?': type('string | null').describe(
                  'The ID of the Actor that created this request queue.',
                ),
                'actRunId?': type('string | null').describe(
                  'The ID of the Actor run that created this request queue.',
                ),
                hadMultipleClients:
                  Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesHadMultipleClients,
                'generalAccess?': type(
                  Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                ).or('null'),
                'stats?': type({
                  'deleteCount?': type('number.integer').describe(
                    'The number of delete operations performed on the request queue.',
                  ),
                  'headItemReadCount?': type('number.integer').describe(
                    'The number of times requests from the head were read.',
                  ),
                  'readCount?': type('number.integer').describe(
                    'The total number of read operations performed on the request queue.',
                  ),
                  'writeCount?': type('number.integer').describe(
                    'The total number of write operations performed on the request queue.',
                  ),
                  's3StorageBytes?': type('number.integer').describe(
                    'The storage size in bytes of requests stored in S3.',
                  ),
                  'dynamodbStorageBytes?': type('number.integer').describe(
                    'The storage size in bytes of requests stored in DynamoDB.',
                  ),
                }).describe(
                  'Statistics about request queue operations and storage, as returned in request queue lists.',
                ),
              }).describe('A shortened request queue object for list responses.'),
            )
              .array()
              .describe('The array of request queues.'),
          }),
        )
        .describe('A paginated list of request queues.'),
    }).describe('Response containing a list of request queues.')['~standard'],
  },
})

export const postV2RequestQueuesHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        data: type({
          id: type('string').describe('A unique identifier assigned to the request queue.'),
          'name?': type('string | null').describe('The name of the request queue.'),
          'title?': type('string | null').describe('The title of the request queue.'),
          userId: type('string').describe('The ID of the user who owns the request queue.'),
          'actId?': type('string | null').describe(
            'The ID of the Actor that created this request queue.',
          ),
          'actRunId?': type('string | null').describe(
            'The ID of the Actor run that created this request queue.',
          ),
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp when the request queue was created.'),
          modifiedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp when the request queue was last modified. Modifications include adding, updating, or removing requests, as well as locking or unlocking requests in the request queue.',
          ),
          accessedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp when the request queue was last accessed.'),
          totalRequestCount: type('number.integer >= 0').describe(
            'The total number of requests in the request queue.',
          ),
          handledRequestCount: type('number.integer >= 0').describe(
            'The number of requests that have been handled.',
          ),
          pendingRequestCount: type('number.integer').describe(
            'The number of requests that are pending and have not been handled yet.',
          ),
          hadMultipleClients: type('boolean').describe(
            'Whether the request queue has been accessed by multiple different clients.',
          ),
          consoleUrl: type('string.url').describe(
            'The URL to view the request queue in the Apify console.',
          ),
          'stats?': type({
            'deleteCount?': type('number.integer').describe(
              'The number of delete operations performed on the request queue.',
            ),
            'headItemReadCount?': type('number.integer').describe(
              'The number of times requests from the head were read.',
            ),
            'readCount?': type('number.integer').describe(
              'The total number of read operations performed on the request queue.',
            ),
            'storageBytes?': type('number.integer').describe(
              'The total storage size in bytes used by the request queue.',
            ),
            'writeCount?': type('number.integer').describe(
              'The total number of write operations performed on the request queue.',
            ),
          }).describe('Statistics about request queue operations and storage.'),
          'generalAccess?': type(
            Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
          ).or('null'),
        }).describe('A request queue object containing metadata and statistics.'),
      }).describe('Response containing request queue data.'),
    ).or(Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchema)['~standard'],
  },
})

export const getV2RequestQueuesQueueIdHandler = defineHandler({})

export const putV2RequestQueuesQueueIdHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdHandler = defineHandler({})

export const postV2RequestQueuesQueueIdRequestsBatchHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdRequestsBatchHandler = defineHandler({
  header: { '~standard': type({ 'content-type': "'application/json'" })['~standard'] },
})

export const postV2RequestQueuesQueueIdRequestsUnlockHandler = defineHandler({})

export const getV2RequestQueuesQueueIdRequestsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postV2RequestQueuesQueueIdRequestsHandler = defineHandler({
  query: { '~standard': type({ 'forefront?': 'string' })['~standard'] },
})

export const getV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({
  param: { '~standard': type({ requestId: 'string' })['~standard'] },
})

export const putV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({})

export const getV2RequestQueuesQueueIdHeadHandler = defineHandler({
  param: { '~standard': type({ queueId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'clientKey?': 'string',
    })['~standard'],
  },
})

export const postV2RequestQueuesQueueIdHeadLockHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const putV2RequestQueuesQueueIdRequestsRequestIdLockHandler = defineHandler({
  query: { '~standard': type({ 'forefront?': 'string' })['~standard'] },
})

export const deleteV2RequestQueuesQueueIdRequestsRequestIdLockHandler = defineHandler({
  query: { '~standard': type({ 'forefront?': 'string' })['~standard'] },
})

export const getV2WebhooksHandler = defineHandler({
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ).and(
        type({
          items: type(
            type({
              id: 'string',
              createdAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              modifiedAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              userId: 'string',
              'isAdHoc?': 'boolean | null',
              'isApifyIntegration?': 'boolean',
              'isEnabled?': 'boolean',
              'actionType?': 'string',
              'shouldInterpolateStrings?': 'boolean | null',
              eventTypes: type(
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
              ).array(),
              condition:
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
              ignoreSslErrors: 'boolean',
              doNotRetry: 'boolean',
              'requestUrl?': type('string.url | null').describe(
                'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
              ),
              'headersTemplate?': 'string | null',
              'title?': 'string | null',
              'description?': 'string | null',
              'slackMessage?':
                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesSlackMessage,
              'googleMail?':
                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleMail,
              'googleDrive?':
                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrive,
              'githubIssue?':
                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGithubIssue,
              'lastDispatch?': type(
                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesLastDispatchAnyOf0,
              ).or('null'),
              'stats?': type(
                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesStatsAnyOf0,
              ).or('null'),
            }),
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const postV2WebhooksHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
    }).describe('Response containing webhook data.')['~standard'],
  },
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  response: {
    '~standard': Paths1v21webhooksPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const putV2WebhooksWebhookIdHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': Paths1v21webhooksPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postV2WebhooksWebhookIdTestHandler = defineHandler({
  response: {
    '~standard': type({
      data: type({
        id: 'string',
        userId: 'string',
        webhookId: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        status: type("'ACTIVE' | 'SUCCEEDED' | 'FAILED'").describe(
          'Status of the webhook dispatch indicating whether the HTTP request was successful.',
        ),
        eventType:
          Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
        'eventData?': type(
          type({
            actorId: 'string',
            'actorRunId?': 'string',
            'actorBuildId?': 'string',
            'actorTaskId?': 'string | null',
          }),
        ).or('null'),
        'webhook?': type(
          type({
            '_id?': type('string').describe(
              'ID of the webhook. The API returns it under `_id`, not `id`.',
            ),
            'actionType?': 'string',
            'condition?':
              Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
            'requestUrl?': type('string.url | null').describe(
              'URL of the HTTP request sent by the webhook. It is `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
            ),
            'isAdHoc?': 'boolean',
            'isApifyIntegration?': 'boolean | null',
            'slackMessage?':
              Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesSlackMessage,
            'googleMail?':
              Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleMail,
            'googleDrive?':
              Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrive,
            'githubIssue?':
              Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGithubIssue,
          }).describe('A summary of the webhook that triggered this dispatch.'),
        ).or('null'),
        'calls?': type(
          type({
            'startedAt?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'finishedAt?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'errorMessage?': 'string | null',
            'responseStatus?': 'number.integer | null',
            'responseBody?': 'string | null',
            'debugPostMessage?': type('unknown').describe(
              'Response of the Slack `chat.postMessage` call. Present only for successful calls of `SLACK_MESSAGE` webhooks.',
            ),
          }),
        ).array(),
      }),
    })['~standard'],
  },
})

export const getV2WebhooksWebhookIdDispatchesHandler = defineHandler({
  response: {
    '~standard':
      Paths1v21webhookDispatchesGetResponses200ContentApplication1jsonSchema['~standard'],
  },
})

export const getV2WebhookDispatchesHandler = defineHandler({
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ).and(
        type({
          items: type(
            Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchemaPropertiesData,
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const getV2WebhookDispatchesDispatchIdHandler = defineHandler({
  param: { '~standard': type({ dispatchId: 'string' })['~standard'] },
  response: {
    '~standard':
      Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const getV2SchedulesHandler = defineHandler({
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ).and(
        type({
          items: type(
            type(
              Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf0,
            ).and(
              type({
                'title?': 'string | null',
                'notifications?':
                  Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesNotifications,
                'integrationTracking?':
                  Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesIntegrationTracking.describe(
                    'Present only when the schedule was created by a third-party integration.',
                  ),
                actions: type(
                  type(type({ id: 'string', type: "'RUN_ACTOR'", actorId: 'string' })).or(
                    type({ id: 'string', type: "'RUN_ACTOR_TASK'", actorTaskId: 'string' }),
                  ),
                )
                  .array()
                  .describe(''),
              }),
            ),
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const postV2SchedulesHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          id: 'string',
          userId: 'string',
          name: 'string',
          cronExpression: 'string',
          timezone: 'string',
          isEnabled: 'boolean',
          isExclusive: 'boolean',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          modifiedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'nextRunAt?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'lastRunAt?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        }),
      ).and(
        type({
          'description?': 'string | null',
          'title?': 'string | null',
          'notifications?':
            Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesNotifications,
          'uiState?': type(
            type({
              'version?': type('number.integer').describe('Version of the editor state format.'),
              'data?': type({
                'cronExpression?': 'string',
                'timezone?': 'string',
                '+': 'delete',
              }).describe(
                'Editor form values, such as the frequency settings the cron expression was built from.',
              ),
            }),
          )
            .or('null')
            .describe(
              "State of the schedule editor in Apify Console. It's removed when an API update changes `cronExpression` or `timezone`, after which it is `null`.",
            ),
          'integrationTracking?': type({
            'platform?': type('string | null').describe('Name of the integration platform.'),
            'appId?': type('string | null').describe('ID of the integration app.'),
            'isAiTool?': type('boolean').describe(
              'Whether the resource was created by an AI tool.',
            ),
          }).describe('Present only when the schedule was created by a third-party integration.'),
          actions: type(
            type(
              type({
                id: 'string',
                type: "'RUN_ACTOR'",
                actorId: 'string',
                'runInput?': type(
                  Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesActionsItemsOneOf0PropertiesRunInputAnyOf0,
                ).or('null'),
                'runOptions?': type(
                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
                ).or('null'),
              }),
            ).or(
              type({
                id: 'string',
                type: "'RUN_ACTOR_TASK'",
                actorTaskId: 'string',
                'input?': type(type({})).or('null'),
              }),
            ),
          )
            .array()
            .describe(''),
        }),
      ),
    })['~standard'],
  },
})

export const getV2SchedulesScheduleIdHandler = defineHandler({
  param: { '~standard': type({ scheduleId: 'string' })['~standard'] },
  response: {
    '~standard': Paths1v21schedulesPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const putV2SchedulesScheduleIdHandler = defineHandler({
  json: {
    '~standard': Paths1v21schedulesPostRequestBodyContentApplication1jsonSchema['~standard'],
  },
  response: {
    '~standard': Paths1v21schedulesPostResponses201ContentApplication1jsonSchema['~standard'],
  },
})

export const deleteV2SchedulesScheduleIdHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postV2SchedulesScheduleIdInvokeHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getV2SchedulesScheduleIdLogHandler = defineHandler({
  response: {
    '~standard': type({
      data: type(
        type({
          message: 'string',
          level: 'string',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      )
        .array()
        .describe(''),
    })['~standard'],
  },
})

export const getV2StoreHandler = defineHandler({
  query: {
    '~standard': type({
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
      'includeInputSchema?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ).and(
        type({
          items: type(
            type({
              id: 'string',
              title: 'string',
              name: 'string',
              username: 'string',
              'userFullName?': 'string | null',
              'description?': 'string | null',
              'categories?': 'string[] | null',
              'notice?':
                Paths1v21actorsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesNotice,
              'pictureUrl?': 'string | null',
              'userPictureUrl?': 'string.url | null',
              'url?': 'string.url | null',
              stats: type({
                totalUsers: type('number.integer').describe(
                  'The total number of Actor users, including its owner.',
                ),
                'totalRuns?': type('number.integer').describe(
                  'The total number of runs of the Actor.',
                ),
                'totalUsers7Days?': type('number.integer').describe(
                  'The number of active users of the Actor in the last 7 days.',
                ),
                'totalUsers30Days?': type('number.integer').describe(
                  'The number of active users of the Actor in the last 30 days.',
                ),
                'totalUsers90Days?': type('number.integer').describe(
                  'The number of active users of the Actor in the last 90 days.',
                ),
                actorReviewRating: type('number').describe(
                  'The average rating of the Actor in Apify Store.',
                ),
                actorReviewCount: type('number.integer').describe(
                  'The number of reviews the Actor has received in Apify Store.',
                ),
              }).describe(
                'Actor usage statistics and Apify Store metrics returned by the Store endpoint.',
              ),
              'currentPricingInfo?': type({
                pricingModel: 'string',
                'apifyMarginPercentage?': type('number').describe(
                  "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                ),
                'createdAt?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'startedAt?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'notifiedAboutChangeAt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'notifiedAboutFutureChangeAt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'isPriceChangeNotificationSuppressed?': 'boolean',
                'forceContainsSignificantPriceChange?': 'boolean',
                'isPPEPlatformUsagePaidByUser?': 'boolean',
                'reasonForChange?': 'string | null',
                'minimalMaxTotalChargeUsd?': 'number | null',
                'pricingPerEvent?': type('unknown | null').describe(
                  'Per-event pricing configuration for pay-per-event Actors.',
                ),
                'pricePerUnitUsd?': type('number').describe(
                  'Price per unit in USD. Present only for `FLAT_PRICE_PER_MONTH` and non-tiered `PRICE_PER_DATASET_ITEM` pricing.',
                ),
                'trialMinutes?': type('number.integer | null').describe(
                  'Length of the free trial in minutes. Present only for `FLAT_PRICE_PER_MONTH` pricing.',
                ),
                'unitName?': type('string').describe(
                  'Name of the charged unit. Present only for `PRICE_PER_DATASET_ITEM` pricing.',
                ),
                'tieredPricing?': type({
                  '[string]': type({ 'tieredPricePerUnitUsd?': 'number' }),
                }).describe(
                  'Price per unit for each pricing tier. Present only for tiered `PRICE_PER_DATASET_ITEM` pricing.',
                ),
                'notifiedAboutRentalToPpePriceChangeAt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
              }),
              'isVerified?': type('boolean').describe(
                "Whether the Actor's developer has a verified identity.",
              ),
              'badge?': 'string | null',
              'readmeSummary?': type('string').describe('A brief, LLM-generated readme summary'),
              'inputSchema?': type({
                type: 'string',
                properties: type({ '[string]': type({ 'type?': 'string | string[]' }) }),
                'required?': 'string[]',
              }).describe(
                "Compact input schema of the Actor's default build, with only property types and required properties. Returned only when `includeInputSchema=true` and the default build succeeded and defines input properties.",
              ),
            }),
          ).array(),
        }),
      ),
    })['~standard'],
  },
})

export const getV2LogsBuildOrRunIdHandler = defineHandler({
  param: { '~standard': type({ buildOrRunId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'stream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getV2UsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(
        type({
          data: type({
            username: 'string',
            'profile?':
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesProfile,
          }),
        }),
      ).or(Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0),
    ).or(Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1)['~standard'],
  },
})

export const getV2UsersMeHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        data: type({
          'id?': 'string',
          username: 'string',
          'profile?': type({
            'bio?': 'string | null',
            'readme?': type('string | null').describe(
              "Markdown README shown on the user's public profile page.",
            ),
            'name?': 'string',
            'pictureUrl?': 'string.url | null',
            'githubUsername?': 'string | null',
            'websiteUrl?': 'string.url | null',
            'twitterUsername?': 'string | null',
          }),
          'email?': type('string.email | null').describe(
            'Primary email of the user. It is `null` when the email is not verified.',
          ),
          'proxy?': type({
            'password?': 'string | null',
            groups: type(
              type({
                'id?': 'string',
                name: 'string',
                description: 'string | null',
                'availableCount?': 'number.integer',
              }),
            ).array(),
          }).describe('Proxy access info. Omitted when the user has no access to Apify Proxy.'),
          'plan?': type({
            'id?': 'string',
            'description?': 'string',
            'isEnabled?': 'boolean',
            'monthlyBasePriceUsd?': 'number',
            'monthlyUsageCreditsUsd?': 'number',
            'usageDiscountPercent?': 'number',
            'enabledPlatformFeatures?': 'string[]',
            'maxMonthlyUsageUsd?': 'number',
            'maxActorMemoryGbytes?': 'number',
            'maxMonthlyActorComputeUnits?': 'number',
            'maxMonthlyResidentialProxyGbytes?': 'number',
            'maxMonthlyProxySerps?': 'number.integer',
            'maxMonthlyExternalDataTransferGbytes?': 'number',
            'maxActorCount?': 'number.integer',
            'maxActorTaskCount?': 'number.integer',
            'dataRetentionDays?': 'number.integer',
            availableProxyGroups:
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1PropertiesDataPropertiesPlanPropertiesAvailableProxyGroups,
            'teamAccountSeatCount?': 'number.integer',
            'supportLevel?': 'string',
            'availableAddOns?': 'string[]',
            'tier?': 'string',
            'apiRateLimitBoosts?': 'number.integer',
            'maxScheduleCount?': 'number.integer',
            'maxConcurrentActorRuns?': 'number.integer',
            'planPricing?': type('unknown').describe('Pricing details for this plan.'),
            'planVersion?': type('number').describe('Version of the plan definition.'),
            'legacyPlanId?': type('string').describe(
              'ID of the legacy plan this plan was migrated from.',
            ),
            'planTags?': 'string[]',
            'overageThresholdUsd?': type('number').describe(
              'Mid-cycle overage threshold above which the user is billed for the current-cycle overage.',
            ),
            'maxMonthlyUnblockerUnits?': 'number.integer',
            'maxPublicActorTaskCount?': 'number.integer',
            'maxPublicActorTaskCountPerActor?': 'number.integer',
            'forceBillingInterval?': type('string').describe(
              'If set, the plan can be subscribed only in this billing interval.',
            ),
            'personalizedSupport?': type('string | null').describe(
              'Hours of personalized support with Apify engineers included in the plan, as `Nh/P`: `N` hours per period\n`P`, where `P` is `M` (monthly), `Q` (quarterly), `B` (every 6 months) or `A` (annually), for example `1h/M`.\n`null` or missing means the plan includes no personalized support.\n',
            ),
            'monitoringLevel?': type("'STANDARD' | null").describe(
              'Level of monitoring services included in the plan. `null` or missing means the plan includes no monitoring service.',
            ),
            'isPayingCustomer?': type('boolean').describe(
              'Marks the user as a paying customer even without a subscription.',
            ),
          }),
          'effectivePlatformFeatures?': type({
            ACTORS:
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            STORAGE:
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            SCHEDULER:
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            PROXY: type({
              isEnabled: 'boolean',
              disabledReason: 'string | null',
              disabledReasonType: 'string | null',
              isTrial: 'boolean',
              trialExpirationAt: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
            }),
            PROXY_EXTERNAL_ACCESS:
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            PROXY_RESIDENTIAL:
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            PROXY_SERPS:
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            WEBHOOKS:
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ACTORS_PUBLIC_ALL:
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ACTORS_PUBLIC_DEVELOPER:
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
          }),
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'isPaying?': 'boolean',
          'organizationOwnerUserId?': type('string | null').describe(
            'ID of the user who owns the organization. Present only for organization accounts.',
          ),
        }),
      }),
    ).or(
      type({
        data: type({
          plan: type({
            availableProxyGroups: type({
              '[string]': type('number.integer').describe(
                'The number of available proxies in this group.',
              ),
            }).describe(
              'A dictionary mapping proxy group names to the number of available proxies in each group.\nThe keys are proxy group names (e.g., "RESIDENTIAL", "DATACENTER") and values are\nthe count of available proxies.\n',
            ),
          }),
          effectivePlatformFeatures:
            Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeatures,
          isPaying: 'boolean',
        }).describe('Reduced user data with only the fields Apify Proxy reads.'),
      }),
    )['~standard'],
  },
})

export const getV2UsersMeUsageMonthlyHandler = defineHandler({
  query: { '~standard': type({ 'date?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      data: type({
        usageCycle:
          Paths1v21users1me1limitsGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesMonthlyUsageCycle,
        monthlyServiceUsage: type({
          '[string]': type({
            quantity: 'number',
            baseAmountUsd: 'number',
            'baseUnitPriceUsd?': 'number',
            'amountAfterVolumeDiscountUsd?': 'number',
            'priceTiers?': type(
              type({
                quantityAbove: 'number',
                discountPercent: 'number',
                tierQuantity: 'number',
                unitPriceUsd: 'number',
                priceUsd: 'number',
              }),
            )
              .array()
              .describe(''),
          }),
        }).describe(
          'A map of usage item names (e.g., ACTOR_COMPUTE_UNITS) to their usage details.',
        ),
        dailyServiceUsages: type(
          type({
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            serviceUsage: type({
              '[string]':
                Paths1v21users1me1usage1monthlyGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesMonthlyServiceUsageAdditionalProperties,
            }).describe('A map of service usage item names to their usage details.'),
            totalUsageCreditsUsd: 'number',
          }),
        )
          .array()
          .describe(''),
        totalUsageCreditsUsdBeforeVolumeDiscount: 'number',
        totalUsageCreditsUsdAfterVolumeDiscount: 'number',
      }),
    })['~standard'],
  },
})

export const getV2UsersMeLimitsHandler = defineHandler({
  response: {
    '~standard': type({
      data: type({
        monthlyUsageCycle: type({
          startAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          endAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        limits: type({
          maxMonthlyUsageUsd: 'number',
          maxMonthlyActorComputeUnits: 'number',
          maxMonthlyExternalDataTransferGbytes: 'number',
          maxMonthlyProxySerps: 'number.integer',
          maxMonthlyResidentialProxyGbytes: 'number',
          maxActorMemoryGbytes: 'number',
          maxActorCount: 'number.integer',
          maxActorTaskCount: 'number.integer',
          maxConcurrentActorJobs: 'number.integer',
          maxTeamAccountSeatCount: 'number.integer',
          dataRetentionDays: 'number.integer',
          'maxScheduleCount?': 'number.integer',
          'maxMonthlyUnblockerUnits?': 'number',
        }),
        current: type({
          monthlyUsageUsd: 'number',
          monthlyActorComputeUnits: 'number',
          monthlyExternalDataTransferGbytes: 'number',
          monthlyProxySerps: 'number.integer',
          monthlyResidentialProxyGbytes: 'number',
          actorMemoryGbytes: 'number',
          actorCount: 'number.integer',
          actorTaskCount: 'number.integer',
          activeActorJobCount: 'number.integer',
          teamAccountSeatCount: 'number.integer',
          'scheduleCount?': 'number.integer',
          'monthlyUnblockerUnits?': 'number',
        }),
      }),
    })['~standard'],
  },
})

export const putV2UsersMeLimitsHandler = defineHandler({
  json: {
    '~standard': type({
      'maxMonthlyUsageUsd?': type('number').describe(
        'If your platform usage in the billing period exceeds the prepaid usage, you will be charged extra. Setting this property you can update your hard limit on monthly platform usage to prevent accidental overage or to limit the extra charges.\n',
      ),
      'dataRetentionDays?': type('number.integer').describe(
        "Apify securely stores your ten most recent Actor runs indefinitely, ensuring they are always accessible. Unnamed storages and other Actor runs are automatically deleted after the retention period. If you're subscribed, you can change it to keep data for longer or to limit your usage. [Lear more](https://docs.apify.com/storage#data-retention).\n",
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getV2UsersUserIdUsageMonthlyHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'date?': 'string' })['~standard'] },
  response: {
    '~standard':
      Paths1v21users1me1usage1monthlyGetResponses200ContentApplication1jsonSchema['~standard'],
  },
})

export const getV2UsersUserIdLimitsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: {
    '~standard': Paths1v21users1me1limitsGetResponses200ContentApplication1jsonSchema['~standard'],
  },
})

export const putV2UsersUserIdLimitsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getV2IntegrationsGitHandler = defineHandler({
  response: {
    '~standard': type({
      data: type(
        type({
          id: type('string').describe(
            'The provider ID to use in the `providerId` path parameter: `github-app` for the GitHub App, or the ID of a\nconnected GitLab or Bitbucket integration.\n',
          ),
          provider: "'github' | 'gitlab' | 'bitbucket'",
          workspaces: type(
            type({
              id: type('string').describe(
                'The workspace identifier to pass as `workspace` when creating a repository: the account or organization login\non GitHub, the numeric namespace ID on GitLab, or the workspace slug on Bitbucket.\n',
              ),
              label: 'string',
            }).describe(
              'A place the user can create a repository in, such as their own account or an organization, group or workspace they can access.',
            ),
          )
            .array()
            .describe(
              'The workspaces the account can create a repository in. Empty if listing them failed.',
            ),
          'addWorkspaceUrl?': type('string').describe(
            'URL where the user can install the GitHub App on another account or organization. Only for the GitHub App.',
          ),
        }).describe('A connected git provider account the user can create repositories through.'),
      ).array(),
    })['~standard'],
  },
})

export const postV2IntegrationsGitProviderIdCreateRepoHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({ sshUrl: 'string', httpsUrl: 'string', htmlUrl: 'string' }).describe(
        'URLs of a newly created repository.',
      ),
    })['~standard'],
  },
})

export const postV2IntegrationsGitProviderIdRegisterDeploymentKeyHandler = defineHandler({
  param: { '~standard': type({ providerId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      actorId: type('string').describe(
        'ID or `username~name` of the Actor whose deployment key to register.',
      ),
      repoName: type('string').describe(
        'URL of the repository to register the key on. Its host must match the provider.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type({
        repoName: type('string').describe(
          'The normalized URL of the repository the key is registered on.',
        ),
      }),
    })['~standard'],
  },
})

export const getV2BrowserInfoHandler = defineHandler({})

export const putV2BrowserInfoHandler = defineHandler({})

export const postV2BrowserInfoHandler = defineHandler({})

export const deleteV2BrowserInfoHandler = defineHandler({})

export const postV2ToolsEncodeAndSignHandler = defineHandler({
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({ data: type({ encoded: 'string' }) })['~standard'] },
})

export const postV2ToolsDecodeAndVerifyHandler = defineHandler({
  json: { '~standard': type({ encoded: 'string' })['~standard'] },
  response: {
    '~standard': type({
      data: type({
        decoded: type('unknown').describe('The original object that was encoded.'),
        encodedByUserId: 'string | null',
        isVerifiedUser: 'boolean',
      }),
    })['~standard'],
  },
})
