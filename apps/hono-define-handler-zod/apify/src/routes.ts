import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
  query: z.object({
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
  response: z.object({
    data: z.intersection(
      z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      z.object({
        items: z.array(
          z.object({
            id: z.string().meta({ examples: ['br9CKmk457'] }),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-10-29T07:34:24.202Z'] }),
            modifiedAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-10-30T07:34:24.202Z'] }),
            name: z.string().meta({ examples: ['MyAct'] }),
            username: z.string().meta({ examples: ['janedoe'] }),
            title: z
              .string()
              .meta({ examples: ['Hello World Example'] })
              .exactOptional(),
            stats: z
              .union([
                z.lazy(
                  () =>
                    Paths1v21actorsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStats,
                ),
                z.null(),
              ])
              .exactOptional(),
          }),
        ),
      }),
    ),
  }),
})

export const postV2ActorsHandler = defineHandler({
  json: z.object({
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
        description: 'The default settings applied to an Actor run. Can be overridden elsewhere.',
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
  response: z
    .object({
      data: z.object({
        id: z
          .string()
          .meta({ description: 'The ID of the Actor.', examples: ['zdc3Pyhyz3m8vjDeM'] }),
        userId: z
          .string()
          .meta({
            description: 'The ID of the user who owns the Actor.',
            examples: ['wRsJZtadYvn4mBZmm'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the Actor.', examples: ['google-search-extractor'] }),
        username: z
          .string()
          .meta({ description: 'The username of the Actor owner.', examples: ['compass'] }),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'Short description of the Actor, displayed in Apify Store and Console.',
            examples: ['Extract data from hundreds of places fast.'],
          })
          .exactOptional(),
        restartOnError: z
          .boolean()
          .nullable()
          .meta({ examples: [false], deprecated: true })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({
            description: 'Whether the Actor is available to users in Apify Store.',
            examples: [false],
          }),
        actorPermissionLevel: z
          .lazy(
            () =>
              Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
          )
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time the Actor was created. Follows the ISO 8601 format.',
            examples: ['2019-07-08T11:27:57.401Z'],
          }),
        modifiedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the Actor was last modified. Follows the ISO 8601 format.',
            examples: ['2019-07-08T14:01:05.546Z'],
          }),
        stats: z
          .object({
            totalBuilds: z
              .int()
              .meta({ description: 'The total number of builds of the Actor.', examples: [9] })
              .exactOptional(),
            totalRuns: z
              .int()
              .meta({ description: 'The total number of runs of the Actor.', examples: [16] })
              .exactOptional(),
            totalUsers: z
              .int()
              .meta({
                description: 'The total number of Actor users, including its owner.',
                examples: [6],
              })
              .exactOptional(),
            totalUsers7Days: z
              .int()
              .meta({
                description: 'The number of active users of the Actor in the last 7 days.',
                examples: [2],
              })
              .exactOptional(),
            totalUsers30Days: z
              .int()
              .meta({
                description: 'The number of active users of the Actor in the last 30 days.',
                examples: [6],
              })
              .exactOptional(),
            totalUsers90Days: z
              .int()
              .meta({
                description: 'The number of active users of the Actor in the last 90 days.',
                examples: [6],
              })
              .exactOptional(),
            totalMetamorphs: z
              .int()
              .meta({
                description:
                  'The total number of times a run of another Actor was [metamorphed](https://docs.apify.com/platform/actors/development/programming-interface/metamorph) into this Actor.',
                examples: [2],
              })
              .exactOptional(),
            lastRunStartedAt: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The date and time the most recent run of the Actor started.',
                examples: ['2019-07-08T14:01:05.546Z'],
              })
              .exactOptional(),
            actorReviewCount: z
              .int()
              .meta({
                description: 'The number of reviews the Actor has received in Apify Store.',
                examples: [69],
              })
              .exactOptional(),
            actorReviewRating: z
              .number()
              .meta({
                description: 'The average rating of the Actor in Apify Store.',
                examples: [4.7],
              })
              .exactOptional(),
            bookmarkCount: z
              .int()
              .meta({
                description: 'The number of users who bookmarked the Actor in Apify Store.',
                examples: [1269],
              })
              .exactOptional(),
            publicActorRunStats30Days: z
              .object({
                ABORTED: z
                  .int()
                  .meta({ description: 'The number of runs that were aborted.', examples: [2542] })
                  .exactOptional(),
                FAILED: z
                  .int()
                  .meta({ description: 'The number of runs that failed.', examples: [1234] })
                  .exactOptional(),
                SUCCEEDED: z
                  .int()
                  .meta({ description: 'The number of runs that succeeded.', examples: [732805] })
                  .exactOptional(),
                'TIMED-OUT': z
                  .int()
                  .meta({ description: 'The number of runs that timed out.', examples: [12556] })
                  .exactOptional(),
                TOTAL: z
                  .int()
                  .meta({ description: 'The total number of runs.', examples: [749137] })
                  .exactOptional(),
              })
              .meta({
                description:
                  "Run status counts from the last 30 days. Only for public Actors.\nExcludes runs started by the Actor's owner.\n",
              })
              .exactOptional(),
          })
          .meta({ description: 'Usage statistics and Apify Store metrics for the Actor.' }),
        versions: z
          .array(
            z.lazy(
              () =>
                Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchemaPropertiesData,
            ),
          )
          .meta({
            description:
              "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
          }),
        pricingInfos: z
          .array(
            z.lazy(
              () =>
                Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItems,
            ),
          )
          .meta({ description: "The Actor's pricing records, including past ones." })
          .exactOptional(),
        defaultRunOptions: z.lazy(
          () =>
            Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesDefaultRunOptions,
        ),
        exampleRunInput: z
          .union([
            z.lazy(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesExampleRunInputAnyOf0,
            ),
            z.null(),
          ])
          .exactOptional(),
        isDeprecated: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the Actor is deprecated.', examples: [false] })
          .exactOptional(),
        deploymentKey: z
          .string()
          .meta({
            description:
              "The Actor's public SSH key, used as a deployment key for private Git repositories. Returned only by the get Actor endpoint.",
            examples: ['ssh-rsa AAAA ...'],
          })
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({
            description: 'Human-readable name of the Actor, displayed in Apify Store and Console.',
            examples: ['Google Search Extractor'],
          })
          .exactOptional(),
        taggedBuilds: z
          .union([
            z
              .record(
                z.string(),
                z.union([
                  z
                    .object({
                      buildId: z
                        .string()
                        .meta({
                          description: 'The ID of the build associated with this tag.',
                          examples: ['z2EryhbfhgSyqj6Hn'],
                        })
                        .exactOptional(),
                      buildNumber: z
                        .string()
                        .regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/)
                        .nullable()
                        .meta({
                          description:
                            'The build number/version string. Can be `null` for legacy builds that lack a valid build number.',
                          examples: ['0.0.2'],
                        })
                        .exactOptional(),
                      buildNumberInt: z
                        .int()
                        .meta({
                          description: 'The build number encoded as a single integer.',
                          examples: [42],
                        })
                        .exactOptional(),
                      finishedAt: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({
                          description: 'The timestamp when the build finished.',
                          examples: ['2019-06-10T11:15:49.286Z'],
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information about a tagged build.' }),
                  z.null(),
                ]),
              )
              .meta({
                description:
                  'A dictionary mapping build tag names (e.g., "latest", "beta") to their build information.',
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
            z.null(),
          ])
          .exactOptional(),
        actorStandby: z
          .union([
            z.lazy(
              () =>
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
            ),
            z.null(),
          ])
          .exactOptional(),
        readmeSummary: z
          .string()
          .meta({
            description:
              "An AI-generated Markdown summary of the Actor's README, optimized for search and AI agents. Contains an overview and a list of use cases. Generated only for public Actors.",
          })
          .exactOptional(),
        seoTitle: z
          .string()
          .nullable()
          .meta({
            description:
              "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console.",
            examples: ['Web Scraper'],
          })
          .exactOptional(),
        seoDescription: z
          .string()
          .nullable()
          .meta({
            description: 'Description of the Actor to display by search engines such as Google.',
            examples: [
              'Crawls websites using Chrome and extracts data from pages using JavaScript.',
            ],
          })
          .exactOptional(),
        pictureUrl: z
          .string()
          .nullable()
          .meta({
            description:
              "URL of the Actor's icon, displayed on the Actor's page in Apify Store and Console.",
            examples: ['https://apify-image-uploads-prod.s3.amazonaws.com/.../actor-picture.png'],
          })
          .exactOptional(),
        standbyUrl: z
          .string()
          .nullable()
          .meta({
            description:
              "URL for sending requests to the Actor in Standby mode.\n`null` if the Standby mode isn't enabled.\n",
            examples: ['https://jane35--my-actor.apify.actor'],
          })
          .exactOptional(),
        notice: z
          .enum(['NONE', 'RESIDENTIAL_PROXY_REQUIRED', 'UNDER_MAINTENANCE'])
          .nullable()
          .meta({
            description:
              "A warning displayed on the Actor's page in Apify Store and Console. Can be set by the Actor's developer or automatically by Apify's quality checks.",
            examples: ['UNDER_MAINTENANCE'],
          })
          .exactOptional(),
        categories: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
            examples: [['DEVELOPER_TOOLS', 'OPEN_SOURCE']],
          })
          .exactOptional(),
        isCritical: z
          .boolean()
          .meta({ description: 'Whether the Actor is maintained by Apify.', examples: [false] })
          .exactOptional(),
        isGeneric: z
          .boolean()
          .meta({
            description: 'Whether the Actor is intended for developers. Set by Apify.',
            examples: [false],
          })
          .exactOptional(),
        isSourceCodeHidden: z
          .boolean()
          .default(true)
          .meta({
            description: "Whether the Actor's source files are hidden on its detail page.",
            examples: [true],
          })
          .exactOptional(),
        hasNoDataset: z
          .boolean()
          .meta({
            description: 'Whether the Actor stores results in a dataset. Set by Apify.',
            examples: [false],
          })
          .exactOptional(),
      }),
    })
    .meta({ description: 'Response containing Actor data.' }),
})

export const getV2ActorsActorIdHandler = defineHandler({
  param: z.object({ actorId: z.string().meta({ examples: ['compass~google-maps-extractor'] }) }),
  response: Paths1v21actorsPostResponses201ContentApplication1jsonSchema,
})

export const putV2ActorsActorIdHandler = defineHandler({
  json: z.object({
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
                  description: 'Since when is this pricing info record effective for a given Actor',
                }),
              notifiedAboutFutureChangeAt: z.iso
                .datetime({ offset: true })
                .nullable()
                .exactOptional(),
              notifiedAboutChangeAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
                            description: 'Human-readable title shown to users in the billing UI.',
                          }),
                        eventDescription: z
                          .string()
                          .meta({
                            description: 'Human-readable description of what triggers this event.',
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
                                  .meta({ description: 'Price per event in USD for this tier.' }),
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
              unitName: z.string().meta({ description: 'Name of the unit that is being charged' }),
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
        description: 'The default settings applied to an Actor run. Can be overridden by the user.',
      })
      .exactOptional(),
    taggedBuilds: z
      .record(
        z.string(),
        z
          .object({
            buildId: z.string().meta({ description: 'The ID of the build to assign to the tag.' }),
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
  response: Paths1v21actorsPostResponses201ContentApplication1jsonSchema,
})

export const deleteV2ActorsActorIdHandler = defineHandler({
  response: z.object({}).meta({ examples: [{}] }),
})

export const getV2ActorsActorIdVersionsHandler = defineHandler({
  response: z.object({
    data: z.object({
      total: z.int().meta({ examples: [5] }),
      items: z
        .array(
          z.lazy(
            () =>
              Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchemaPropertiesData,
          ),
        )
        .meta({ description: '' }),
    }),
  }),
})

export const postV2ActorsActorIdVersionsHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    data: z.object({
      versionNumber: z
        .string()
        .regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/)
        .meta({
          description:
            'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
          examples: ['0.0'],
        }),
      sourceType: z
        .union([
          z.lazy(
            () =>
              Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesActVersionPropertiesSourceType,
          ),
          z.null(),
        ])
        .meta({ description: 'Where the source code of the version lives.' }),
      envVars: z
        .union([
          z.array(
            z.lazy(
              () =>
                Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchemaPropertiesData,
            ),
          ),
          z.null(),
        ])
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
        .nullable()
        .meta({
          description:
            'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
        })
        .exactOptional(),
      tarballUrl: z
        .string()
        .nullable()
        .meta({
          description:
            'URL to download the source code from as a zip archive. Applies when the `sourceType` is `TARBALL`.',
        })
        .exactOptional(),
      gitHubGistUrl: z
        .string()
        .nullable()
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
            "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. When absent or `null`, the upload root is the Actor's directory. On a `TARBALL` version, only users with write access to the Actor get it. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
          examples: ['actors/typescript-actor'],
        })
        .exactOptional(),
      githubWebhookId: z
        .int()
        .nullable()
        .meta({
          description:
            'ID of the GitHub webhook that triggers a build on push. Present when build on push is enabled for a GitHub repository.',
        })
        .exactOptional(),
      gitlabWebhookId: z
        .int()
        .nullable()
        .meta({
          description:
            'ID of the GitLab webhook that triggers a build on push. Present when build on push is enabled for a GitLab repository.',
        })
        .exactOptional(),
      bitbucketWebhookId: z
        .string()
        .nullable()
        .meta({
          description:
            'ID of the Bitbucket webhook that triggers a build on push. Present when build on push is enabled for a Bitbucket repository.',
        })
        .exactOptional(),
    }),
  }),
})

export const getV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({
  param: z.object({ versionNumber: z.string().meta({ examples: ['0.1'] }) }),
  response: Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchema,
})

export const putV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({})

export const postV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({})

export const deleteV2ActorsActorIdVersionsVersionNumberHandler = defineHandler({
  response: z.object({}).meta({ examples: [{}] }),
})

export const putV2ActorsActorIdVersionsVersionNumberBuildOnPushHandler = defineHandler({
  json: z.object({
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
})

export const getV2ActorsActorIdVersionsVersionNumberEnvVarsHandler = defineHandler({
  response: z.object({
    data: z.object({
      total: z.int().meta({ examples: [5] }),
      items: z
        .array(
          z.lazy(
            () =>
              Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchemaPropertiesData,
          ),
        )
        .meta({ description: '' }),
    }),
  }),
})

export const postV2ActorsActorIdVersionsVersionNumberEnvVarsHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    data: z.object({
      name: z
        .string()
        .meta({ description: 'The name of the environment variable.', examples: ['MY_ENV_VAR'] }),
      value: z
        .string()
        .meta({
          description:
            "The value of the environment variable. If `isSecret` is `true`, this value isn't returned by the API.",
          examples: ['my-value'],
        })
        .exactOptional(),
      isSecret: z
        .boolean()
        .nullable()
        .meta({
          description:
            "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
          examples: [false],
        })
        .exactOptional(),
      valueHash: z
        .string()
        .meta({
          description:
            'A short hash of the secret value, to detect value changes. Returned only for secret environment variables, in place of `value`.',
          examples: ['a1b2c3'],
        })
        .exactOptional(),
    }),
  }),
})

export const getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({
  param: z.object({ envVarName: z.string().meta({ examples: ['MY_ENV_VAR'] }) }),
  response:
    Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchema,
})

export const putV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({})

export const postV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({})

export const deleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameHandler = defineHandler({
  param: z.object({ envVarName: z.string().meta({ examples: ['MY_ENV_VAR'] }) }),
  response: z.object({}).meta({ examples: [{}] }),
})

export const getV2ActorsActorIdWebhooksHandler = defineHandler({
  response: z.object({
    data: z
      .intersection(
        z.lazy(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        ),
        z.object({
          items: z.array(
            z.lazy(
              () =>
                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
            ),
          ),
        }),
      )
      .meta({
        description:
          'Paginated list of webhooks with all their fields, including `payloadTemplate`.',
      }),
  }),
})

export const getV2ActorsActorIdOauthConnectionsHandler = defineHandler({
  response: z.object({
    data: z.object({
      total: z.int().meta({ examples: [1] }),
      items: z.array(
        z
          .object({
            _id: z.string().meta({ examples: ['kD9fm2Xp4cJq7Lw8N'] }),
            actorId: z.string().meta({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
            oAuthProviderType: z.enum(['CUSTOM', 'GOOGLE']).meta({ examples: ['GOOGLE'] }),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2026-01-28T10:00:00.000Z'] }),
            modifiedAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2026-01-28T10:00:00.000Z'] }),
            credentials: z
              .object({
                clientId: z
                  .string()
                  .meta({ examples: ['1234567890-abc.apps.googleusercontent.com'] })
                  .exactOptional(),
                scope: z
                  .string()
                  .meta({ examples: ['https://www.googleapis.com/auth/drive.file'] })
                  .exactOptional(),
                label: z
                  .string()
                  .meta({
                    description: 'Display name of a `CUSTOM` provider.',
                    examples: ['My OAuth app'],
                  })
                  .exactOptional(),
                imageUrl: z
                  .string()
                  .meta({
                    description: 'Logo URL of a `CUSTOM` provider.',
                    examples: ['https://example.com/logo.png'],
                  })
                  .exactOptional(),
              })
              .meta({
                description: "The public part of the connection's OAuth client configuration.",
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An OAuth connection configured on an Actor. Secret credentials are never returned.',
          }),
      ),
    }),
  }),
})

export const getV2ActorsActorIdBuildsHandler = defineHandler({
  response: Paths1v21actorBuildsGetResponses200ContentApplication1jsonSchema,
})

export const postV2ActorsActorIdBuildsHandler = defineHandler({
  query: z.object({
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
  response: z
    .object({
      data: z
        .object({
          id: z.string().meta({ examples: ['HG7ML7M8z78YcAPEB'] }),
          actId: z.string().meta({ examples: ['janedoe~my-actor'] }),
          userId: z.string().meta({ examples: ['klmdEpoiojmdEMlk3'] }),
          startedAt: z.iso
            .datetime({ offset: true })
            .meta({ examples: ['2019-11-30T07:34:24.202Z'] }),
          finishedAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ examples: ['2019-12-12T09:30:12.202Z'] })
            .exactOptional(),
          status: z
            .enum([
              'READY',
              'RUNNING',
              'SUCCEEDED',
              'FAILED',
              'TIMING-OUT',
              'TIMED-OUT',
              'ABORTING',
              'ABORTED',
            ])
            .meta({ description: 'Status of an Actor job (run or build).' }),
          meta: z.object({
            origin: Paths1v21actors1ActorId1runs1lastGetParameters2Schema,
            clientIp: z
              .string()
              .meta({
                description: 'IP address of the client that started the build.',
                examples: ['172.234.12.34'],
              })
              .exactOptional(),
            userAgent: z
              .string()
              .meta({
                description:
                  'User agent of the client that started the build. Returned only to the Actor owner.',
                examples: ['Mozilla/5.0 (iPad)'],
              })
              .exactOptional(),
            githubActionsRunUrl: z
              .string()
              .meta({
                description:
                  'URL of the GitHub Actions run that started the build. Present only for builds started from CI.',
                examples: ['https://github.com/apify/my-actor/actions/runs/123456789'],
              })
              .exactOptional(),
            actorRunId: z
              .string()
              .meta({
                description:
                  'ID of the Actor run that started the build. Returned only to the Actor owner.',
                examples: ['HG7ML7M8z78YcAPEB'],
              })
              .exactOptional(),
            webhookDispatchId: z
              .string()
              .meta({
                description:
                  'ID of the webhook dispatch that started the build. Returned only to the Actor owner.',
                examples: ['Zib4xbZsmvZeK55ua'],
              })
              .exactOptional(),
          }),
          stats: z
            .union([
              z.object({
                durationMillis: z
                  .int()
                  .meta({ examples: [1000] })
                  .exactOptional(),
                runTimeSecs: z
                  .number()
                  .meta({ examples: [45.718] })
                  .exactOptional(),
                computeUnits: z
                  .number()
                  .meta({ examples: [0.0126994444444444] })
                  .exactOptional(),
                imageSizeBytes: z
                  .int()
                  .nullable()
                  .meta({ examples: [975770223] })
                  .exactOptional(),
              }),
              z.null(),
            ])
            .exactOptional(),
          options: z
            .union([
              z.object({
                useCache: z
                  .boolean()
                  .nullable()
                  .meta({ examples: [false] })
                  .exactOptional(),
                betaPackages: z
                  .boolean()
                  .nullable()
                  .meta({ examples: [false] })
                  .exactOptional(),
                memoryMbytes: z
                  .int()
                  .nullable()
                  .meta({ examples: [1024] })
                  .exactOptional(),
                diskMbytes: z
                  .int()
                  .nullable()
                  .meta({ examples: [2048] })
                  .exactOptional(),
                tag: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The tag passed when starting the build. Present only when the `tag` parameter was used.',
                    examples: ['latest'],
                  })
                  .exactOptional(),
                debug: z
                  .boolean()
                  .nullable()
                  .meta({
                    description: 'Whether this is a debug build. Present only on debug builds.',
                  })
                  .exactOptional(),
              }),
              z.null(),
            ])
            .exactOptional(),
          usage: z
            .union([
              z.object({
                ACTOR_COMPUTE_UNITS: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.08] })
                  .exactOptional(),
              }),
              z.null(),
            ])
            .exactOptional(),
          usageTotalUsd: z
            .number()
            .nullable()
            .meta({
              description:
                'Total cost in USD for this build. Requires authentication token to access.',
              examples: [0.02],
            })
            .exactOptional(),
          usageUsd: z
            .union([
              z.lazy(
                () =>
                  Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesUsageAnyOf0,
              ),
              z.null(),
            ])
            .meta({
              description:
                'Platform usage costs breakdown in USD for this build. Requires authentication token to access.',
            })
            .exactOptional(),
          inputSchema: z
            .string()
            .nullable()
            .meta({ examples: ['{\\n  "title": "Schema for ... }'], deprecated: true })
            .exactOptional(),
          readme: z
            .string()
            .nullable()
            .meta({ examples: ['# Magic Actor\\nThis Actor is magic.'], deprecated: true })
            .exactOptional(),
          changelog: z
            .string()
            .nullable()
            .meta({ examples: ['# Changelog\\n## 0.1.1\\n- Initial release'], deprecated: true })
            .exactOptional(),
          exitCode: z
            .int()
            .nullable()
            .meta({
              description: 'Exit code of the build process. Set when the build finishes.',
              examples: [0],
            })
            .exactOptional(),
          gitCommitId: z
            .string()
            .meta({
              description:
                'ID of the Git commit the build was created from. Present only for builds from a Git repository.',
              examples: ['5f1d2b3c4a5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a'],
            })
            .exactOptional(),
          gitBranchName: z
            .string()
            .meta({
              description:
                'Name of the Git branch the build was created from. Present only for builds from a Git repository.',
              examples: ['main'],
            })
            .exactOptional(),
          createdByOrganizationMemberUserId: z
            .string()
            .meta({
              description:
                'ID of the organization member who started the build. Present only for builds started in an organization account.',
              examples: ['klmdEpoiojmdEMlk3'],
            })
            .exactOptional(),
          buildNumber: z
            .string()
            .regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/)
            .meta({ examples: ['0.1.1'] }),
          imageDigest: z
            .string()
            .nullable()
            .meta({
              description:
                'Digest of the built Docker image manifest, without the `sha256:` prefix. Compare digests of two builds to find out whether their image contents differ. `null` if the digest is not available.',
              examples: ['1b2f1e8c0d5a4c7f9e3b6a2d8c4e0f7a5b9d3c1e6f8a2b4d0c7e9f1a3b5d7c9e'],
            })
            .exactOptional(),
          actVersion: z
            .object({
              sourceType: z
                .enum(['SOURCE_FILES', 'GIT_REPO', 'TARBALL', 'GITHUB_GIST', 'SOURCE_CODE'])
                .exactOptional(),
              buildTag: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The build tag of the Actor version this build was created from. Can be `null` when the version has no build tag, in which case the build is tagged on success only if the `tag` parameter was passed when starting it.',
                  examples: ['experimental'],
                })
                .exactOptional(),
              versionNumber: z
                .string()
                .regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/)
                .meta({ examples: ['0.0'] })
                .exactOptional(),
              gitRepoUrl: z
                .string()
                .meta({
                  description: 'URL of the git repository, present when sourceType is GIT_REPO.',
                  examples: [
                    'https://github.com/apifytech/actor-crawler.git#experimental:web-scraper',
                  ],
                })
                .exactOptional(),
              sourceFiles: z
                .array(
                  z
                    .object({
                      format: z
                        .enum(['BASE64', 'TEXT'])
                        .meta({
                          description:
                            "Format of the file's content, `TEXT` for plain text and `BASE64` for encoded content.",
                          examples: ['TEXT'],
                        })
                        .exactOptional(),
                      content: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'The contents of the file. Interpreted based on the value of `format`.',
                          examples: ["console.log('This is the main.js file');"],
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({
                          description:
                            "The path of the file relative to the Actor's root directory.",
                          examples: ['src/main.js'],
                        }),
                    })
                    .meta({ description: "Represents a single file in the Actor's source code." }),
                )
                .meta({
                  description: 'Inline source files, present when sourceType is SOURCE_FILES.',
                })
                .exactOptional(),
              gitHubGistUrl: z
                .string()
                .meta({
                  description: 'URL of the GitHub Gist, present when sourceType is GITHUB_GIST.',
                  examples: ['https://gist.github.com/jancurn/2dd8fa0dd5bf9ea2b4d5a6e0f6a0e8c5'],
                })
                .exactOptional(),
              tarballUrl: z
                .string()
                .meta({
                  description:
                    'URL of the tarball or ZIP file, present when sourceType is TARBALL. Returned only to the Actor owner.',
                  examples: ['https://example.com/my-actor.zip'],
                })
                .exactOptional(),
              actorPath: z
                .string()
                .nullable()
                .meta({
                  description:
                    "The Actor's directory inside the uploaded source, present when the version sets it. Applies when sourceType is SOURCE_FILES or TARBALL. On a TARBALL version, only users with write access to the Actor get it.",
                  examples: ['actors/typescript-actor'],
                })
                .exactOptional(),
            })
            .meta({
              description: 'Snapshot of the Actor version that this build was created from.',
            })
            .exactOptional(),
          actorDefinition: z
            .union([
              z
                .object({
                  actorSpecification: z
                    .literal(1)
                    .meta({
                      description:
                        'The Actor specification version that this Actor follows. This property must be set to 1.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'The name of the Actor.' }).exactOptional(),
                  title: z
                    .string()
                    .meta({
                      description:
                        'The human-readable display title of the Actor, shown in Apify Console and Apify Store.',
                    })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({ description: 'The description of the Actor.' })
                    .exactOptional(),
                  version: z
                    .string()
                    .regex(/^[0-9]+(\.[0-9]+)+$/)
                    .meta({
                      description:
                        'The version of the Actor, typically a dot-separated sequence of numbers (e.g., `0.1`, `1.0`, or `0.0.1`).',
                    })
                    .exactOptional(),
                  buildTag: z
                    .string()
                    .meta({
                      description:
                        "The tag name to be applied to a successful build of the Actor. Defaults to 'latest' if not specified.",
                    })
                    .exactOptional(),
                  meta: z
                    .object({
                      templateId: z
                        .string()
                        .meta({
                          description: 'The ID of the template from which the Actor was created.',
                        })
                        .exactOptional(),
                      generatedBy: z
                        .string()
                        .meta({ description: 'The tool or model that generated the Actor.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Additional information about the Actor.' })
                    .exactOptional(),
                  environmentVariables: z
                    .record(z.string(), z.string())
                    .meta({
                      description:
                        'A map of environment variables to be used during local development and deployment.',
                    })
                    .exactOptional(),
                  dockerfile: z
                    .string()
                    .meta({
                      description:
                        'The path to the Dockerfile used for building the Actor on the platform, relative to the `.actor/` directory.',
                    })
                    .exactOptional(),
                  dockerContextDir: z
                    .string()
                    .meta({
                      description:
                        'The path to the directory used as the Docker context when building the Actor, relative to the `.actor/` directory.',
                    })
                    .exactOptional(),
                  readme: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The path to the README file for the Actor, relative to the `.actor/` directory.',
                    })
                    .exactOptional(),
                  input: z
                    .object({})
                    .nullable()
                    .meta({
                      description:
                        'The input schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/input-schema)',
                    })
                    .exactOptional(),
                  output: z
                    .object({})
                    .nullable()
                    .meta({
                      description:
                        'The output schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/output-schema)',
                    })
                    .exactOptional(),
                  changelog: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "The path to the CHANGELOG file displayed in the Actor's information tab, relative to the `.actor/` directory.",
                    })
                    .exactOptional(),
                  storages: z
                    .object({
                      dataset: z
                        .object({})
                        .meta({
                          description:
                            'Defines the schema of items in your dataset, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/dataset-schema)',
                        })
                        .exactOptional(),
                      datasets: z
                        .record(z.string(), z.object({}))
                        .meta({
                          description:
                            "Maps dataset aliases to the schemas of the Actor's datasets, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/dataset-schema/multiple-datasets)",
                        })
                        .exactOptional(),
                      keyValueStore: z
                        .object({})
                        .meta({
                          description:
                            "Defines the schema of the Actor's default key-value store, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/key-value-store-schema)",
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  defaultMemoryMbytes: z
                    .xor([
                      z.string().meta({ examples: ['get(input', 'startUrls.length', '1) * 1024'] }),
                      z.int().meta({ examples: [1024] }),
                    ])
                    .meta({
                      description:
                        'Specifies the default amount of memory in megabytes to be used when the Actor is started. Can be an integer or a [dynamic memory expression](/actors/development/actor-definition/dynamic-actor-memory).',
                    })
                    .exactOptional(),
                  minMemoryMbytes: z
                    .int()
                    .min(128)
                    .meta({
                      description:
                        'Specifies the minimum amount of memory in megabytes required by the Actor.',
                    })
                    .exactOptional(),
                  maxMemoryMbytes: z
                    .int()
                    .min(128)
                    .meta({
                      description:
                        'Specifies the maximum amount of memory in megabytes required by the Actor.',
                    })
                    .exactOptional(),
                  usesStandbyMode: z
                    .boolean()
                    .meta({
                      description: 'Specifies whether Standby mode is enabled for the Actor.',
                    })
                    .exactOptional(),
                  webServerSchema: z
                    .object({})
                    .meta({
                      description:
                        'The OpenAPI v3 specification of the web server running in the Actor, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/web-server-schema)',
                    })
                    .exactOptional(),
                  webServerMcpPath: z
                    .string()
                    .meta({
                      description:
                        "The HTTP path where the Actor's web server exposes its MCP (Model Context Protocol) server, for example `/mcp`.",
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'The definition of the Actor, the full specification of this field can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/actor-json)',
                }),
              z.null(),
            ])
            .exactOptional(),
        })
        .meta({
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
    })
    .meta({ description: 'Response containing Actor build data.' }),
})

export const getV2ActorsActorIdBuildsDefaultHandler = defineHandler({
  response: Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const getV2ActorsActorIdBuildsBuildIdOpenapiJsonHandler = defineHandler({
  response: z.object({}).meta({ description: 'A standard OpenAPI 3.x JSON document.' }),
})

export const getV2ActorsActorIdBuildsBuildIdHandler = defineHandler({
  response: Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const postV2ActorsActorIdBuildsBuildIdAbortHandler = defineHandler({
  response: Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const getV2ActorsActorIdRunsHandler = defineHandler({
  response: z.object({
    data: z.intersection(
      z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      z.object({
        items: z.array(
          z.lazy(
            () =>
              Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
          ),
        ),
      }),
    ),
  }),
})

export const postV2ActorsActorIdRunsHandler = defineHandler({
  query: z.object({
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
  json: z.object({}),
  response: Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
})

export const getV2ActorsActorIdRunSyncHandler = defineHandler({
  query: z.object({
    outputRecordKey: z
      .string()
      .meta({ examples: ['OUTPUT'] })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const postV2ActorsActorIdRunSyncHandler = defineHandler({
  json: z.object({}),
  response: z.object({}),
})

export const getV2ActorsActorIdRunSyncGetDatasetItemsHandler = defineHandler({
  query: z.object({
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
  response: z.array(z.object({})),
})

export const postV2ActorsActorIdRunSyncGetDatasetItemsHandler = defineHandler({
  json: z.object({}),
  response: z.array(z.object({})),
})

export const postV2ActorsActorIdValidateInputHandler = defineHandler({
  query: z.object({
    build: z
      .string()
      .meta({ examples: ['0.1.234'] })
      .exactOptional(),
  }),
  json: z.object({}),
  response: z.object({
    valid: z
      .boolean()
      .meta({
        description:
          'Always `true`. The endpoint responds with `200` only when the input\npasses validation. Invalid input returns a `400` error.\n',
      }),
  }),
})

export const postV2ActorsActorIdRunsRunIdResurrectHandler = defineHandler({})

export const getV2ActorsActorIdRunsLastHandler = defineHandler({
  query: z.object({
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
  query: z.object({
    build: z
      .string()
      .meta({ examples: ['beta'] })
      .exactOptional(),
  }),
})

export const postV2ActorsActorIdRunsLastRebootHandler = defineHandler({})

export const getV2ActorsActorIdRunsRunIdHandler = defineHandler({
  response: Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
})

export const postV2ActorsActorIdRunsRunIdAbortHandler = defineHandler({})

export const postV2ActorsActorIdRunsRunIdMetamorphHandler = defineHandler({
  query: z.object({
    build: z
      .string()
      .meta({ examples: ['beta'] })
      .exactOptional(),
  }),
})

export const getV2ActorTasksHandler = defineHandler({
  response: z.object({
    data: z.intersection(
      z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      z.object({
        items: z.array(
          z.object({
            id: z.string().meta({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
            userId: z.string().meta({ examples: ['wRsJZtadYvn4mBZmm'] }),
            actId: z.string().meta({ examples: ['asADASadYvn4mBZmm'] }),
            actName: z
              .string()
              .nullable()
              .meta({ examples: ['my-actor'] })
              .exactOptional(),
            name: z.string().meta({ examples: ['my-task'] }),
            title: z
              .string()
              .nullable()
              .meta({ examples: ['My task'] })
              .exactOptional(),
            username: z
              .string()
              .nullable()
              .meta({ examples: ['janedoe'] })
              .exactOptional(),
            actUsername: z
              .string()
              .nullable()
              .meta({ examples: ['janedoe'] })
              .exactOptional(),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2018-10-26T07:23:14.855Z'] }),
            modifiedAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2018-10-26T13:30:49.578Z'] }),
            stats: z
              .union([
                z.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesStatsAnyOf0,
                ),
                z.null(),
              ])
              .exactOptional(),
            isPublic: z
              .boolean()
              .meta({
                description:
                  'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
                examples: [false],
              })
              .exactOptional(),
          }),
        ),
      }),
    ),
  }),
})

export const postV2ActorTasksHandler = defineHandler({
  json: z.intersection(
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
  response: z
    .object({
      data: z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
      ),
    })
    .meta({
      description: 'Response containing Actor task data.',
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
})

export const getV2ActorTasksActorTaskIdHandler = defineHandler({
  param: z.object({ actorTaskId: z.string().meta({ examples: ['janedoe~my-task'] }) }),
  response: z.object({
    data: z.object({
      id: z.string().meta({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
      userId: z.string().meta({ examples: ['wRsJZtadYvn4mBZmm'] }),
      actId: z.string().meta({ examples: ['asADASadYvn4mBZmm'] }),
      name: z.string().meta({ examples: ['my-task'] }),
      nameLowerCase: z
        .string()
        .meta({ description: 'Task name in lowercase.', examples: ['my-task'] })
        .exactOptional(),
      username: z
        .string()
        .nullable()
        .meta({ examples: ['janedoe'] })
        .exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).meta({ examples: ['2018-10-26T07:23:14.855Z'] }),
      modifiedAt: z.iso.datetime({ offset: true }).meta({ examples: ['2018-10-26T13:30:49.578Z'] }),
      removedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      stats: z
        .union([
          z.object({
            totalRuns: z
              .int()
              .meta({ examples: [15] })
              .exactOptional(),
            lastRunStartedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description:
                  "Time when the last run of the task started. In the task list, it's `null` if the task has no runs. In a single task, it's omitted if the task has no runs.",
                examples: ['2019-11-30T07:34:24.202Z'],
              })
              .exactOptional(),
          }),
          z.null(),
        ])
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
      standbyUrl: z.url().nullable().exactOptional(),
      isPublic: z
        .boolean()
        .meta({
          description:
            'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
          examples: [false],
        })
        .exactOptional(),
      publicConfig: z
        .union([
          z
            .object({
              publishedAt: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    "Time when the task was published, or `null` if the task isn't published.\nThis field is server-controlled. To publish or unpublish a task, use the\n[Update Actor task](/api/v2/actor-task-put) endpoint and set `isPublic`.\n",
                  examples: ['2025-06-16T09:20:45.777Z'],
                  readOnly: true,
                })
                .exactOptional(),
              seoTitle: z
                .string()
                .max(60)
                .nullable()
                .meta({
                  description:
                    'Name of the Actor task to display by search engines such as Google. Defaults to the task\ntitle. At most 60 characters.\n',
                  examples: ['Scrape data from a website'],
                })
                .exactOptional(),
              seoDescription: z
                .string()
                .max(160)
                .nullable()
                .meta({
                  description:
                    'Description of the Actor task to display by search engines such as Google. Defaults to the\ntask description. At most 160 characters.\n',
                })
                .exactOptional(),
              inputSchemaFields: z
                .array(z.string())
                .nullable()
                .meta({
                  description: 'Names of the task input fields displayed on the public task page.',
                })
                .exactOptional(),
              datasetName: z
                .string()
                .nullable()
                .meta({
                  description:
                    "Name of the dataset from the Actor's dataset schema whose results are displayed. When\n`null`, the Actor's default dataset is used. That is, the only dataset the Actor declares,\nor the one named `default` when it declares several.\n",
                })
                .exactOptional(),
              datasetView: z
                .string()
                .nullable()
                .meta({
                  description:
                    "Key of the dataset view from the Actor's dataset schema used to display results. Must be\none of the views declared on the resolved dataset. You can't publish a task without it.\n",
                })
                .exactOptional(),
              categorization: z
                .string()
                .nullable()
                .meta({ description: 'ID of the use-case category of the task.' })
                .exactOptional(),
              highlightedFields: z
                .array(z.string())
                .nullable()
                .meta({
                  description: 'Names of the dataset fields highlighted on the public task page.',
                })
                .exactOptional(),
              faq: z
                .array(z.object({ question: z.string(), answer: z.string() }))
                .nullable()
                .meta({
                  description: 'Frequently asked questions displayed on the public task page.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                "Public-facing configuration of a published task, used by the task's public landing page.\nThe task's publication state is determined by `publishedAt` - a task is published when\n`publishedAt` is set and unpublished when it is `null`.\n",
            }),
          z.null(),
        ])
        .exactOptional(),
    }),
  }),
})

export const putV2ActorTasksActorTaskIdHandler = defineHandler({
  json: z.object({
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
            examples: [{ startUrls: [{ url: 'https://example.com' }], maxRequestsPerCrawl: 100 }],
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
  response: z.object({
    data: z.lazy(
      () =>
        Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
    ),
  }),
})

export const deleteV2ActorTasksActorTaskIdHandler = defineHandler({ response: z.object({}) })

export const getV2ActorTasksActorTaskIdInputHandler = defineHandler({ response: z.object({}) })

export const putV2ActorTasksActorTaskIdInputHandler = defineHandler({
  json: z.object({}),
  response: z.object({}),
})

export const getV2ActorTasksActorTaskIdWebhooksHandler = defineHandler({
  response: z.object({
    data: z.intersection(
      z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      z.object({
        items: z.array(
          z.object({
            id: z.string().meta({ examples: ['YiKoxjkaS9gjGTqhF'] }),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-12-12T07:34:14.202Z'] }),
            modifiedAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-12-13T08:36:13.202Z'] }),
            userId: z.string().meta({ examples: ['wRsJZtadYvn4mBZmm'] }),
            isAdHoc: z
              .boolean()
              .nullable()
              .meta({ examples: [false] })
              .exactOptional(),
            isEnabled: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            actionType: z
              .string()
              .meta({
                description:
                  'Type of action the webhook performs: `HTTP_REQUEST`, `SLACK_MESSAGE`, `GOOGLE_MAIL`, `GOOGLE_DRIVE` or `GITHUB_ISSUE`.',
                examples: ['HTTP_REQUEST'],
              })
              .exactOptional(),
            isApifyIntegration: z
              .boolean()
              .nullable()
              .meta({ examples: [false] })
              .exactOptional(),
            shouldInterpolateStrings: z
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
              .meta({ examples: [['ACTOR.RUN.SUCCEEDED']] }),
            condition: z.lazy(
              () =>
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
            ),
            ignoreSslErrors: z.boolean().meta({ examples: [false] }),
            doNotRetry: z
              .boolean()
              .nullable()
              .meta({ examples: [false] })
              .exactOptional(),
            requestUrl: z
              .url()
              .nullable()
              .meta({
                description:
                  'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                examples: ['http://example.com/'],
              })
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
            title: z
              .string()
              .nullable()
              .meta({ examples: ['Notify on failure'] })
              .exactOptional(),
            description: z
              .string()
              .nullable()
              .meta({ examples: ['this is webhook description'] })
              .exactOptional(),
            slackMessage: z
              .object({
                userIntegrationId: z
                  .string()
                  .meta({ examples: ['kLcd8Z4dzXN1z3QzS'] })
                  .exactOptional(),
                channelId: z
                  .string()
                  .meta({ examples: ['C01234ABCDE'] })
                  .exactOptional(),
                messageTemplate: z
                  .string()
                  .meta({ examples: ['Actor run {{resource.id}} finished.'] })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Slack message configuration. Present only when `actionType` is `SLACK_MESSAGE`.',
              })
              .exactOptional(),
            googleMail: z
              .object({
                userIntegrationId: z
                  .string()
                  .meta({ examples: ['kLcd8Z4dzXN1z3QzS'] })
                  .exactOptional(),
                emailTo: z
                  .array(z.string())
                  .meta({ examples: [['bob@example.com']] })
                  .exactOptional(),
                subject: z
                  .string()
                  .meta({ examples: ['Actor run finished'] })
                  .exactOptional(),
                body: z
                  .string()
                  .meta({ examples: ['Actor run {{resource.id}} finished.'] })
                  .exactOptional(),
                attachmentFormat: z
                  .string()
                  .nullable()
                  .meta({ examples: ['csv'] })
                  .exactOptional(),
                attachmentTransformation: z
                  .lazy(
                    () =>
                      Paths1v21webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrivePropertiesTransformation,
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  'Gmail email configuration. Present only when `actionType` is `GOOGLE_MAIL`.',
              })
              .exactOptional(),
            googleDrive: z
              .object({
                userIntegrationId: z
                  .string()
                  .meta({ examples: ['kLcd8Z4dzXN1z3QzS'] })
                  .exactOptional(),
                filename: z
                  .string()
                  .meta({ examples: ['results'] })
                  .exactOptional(),
                format: z
                  .string()
                  .nullable()
                  .meta({ examples: ['json'] })
                  .exactOptional(),
                transformation: z
                  .object({
                    fields: z
                      .array(z.string())
                      .meta({ examples: [['title', 'url']] })
                      .exactOptional(),
                    omit: z
                      .array(z.string())
                      .meta({ examples: [['html']] })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Selects which dataset item fields are included in the output.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Google Drive upload configuration. Present only when `actionType` is `GOOGLE_DRIVE`.',
              })
              .exactOptional(),
            githubIssue: z
              .object({
                userIntegrationId: z
                  .string()
                  .meta({ examples: ['kLcd8Z4dzXN1z3QzS'] })
                  .exactOptional(),
                repository: z
                  .string()
                  .meta({ examples: ['apify/apify-docs'] })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({ examples: ['Actor run failed'] })
                  .exactOptional(),
                body: z
                  .string()
                  .meta({ examples: ['Actor run {{resource.id}} failed.'] })
                  .exactOptional(),
              })
              .meta({
                description:
                  'GitHub issue configuration. Present only when `actionType` is `GITHUB_ISSUE`.',
              })
              .exactOptional(),
            lastDispatch: z
              .union([
                z.object({
                  status: z.lazy(
                    () =>
                      Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
                  ),
                  finishedAt: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ examples: ['2019-12-13T08:36:13.202Z'] })
                    .exactOptional(),
                  removedAt: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ examples: [null] })
                    .exactOptional(),
                }),
                z.null(),
              ])
              .exactOptional(),
            stats: z
              .union([
                z.object({
                  totalDispatches: z
                    .int()
                    .meta({ examples: [1] })
                    .exactOptional(),
                }),
                z.null(),
              ])
              .exactOptional(),
          }),
        ),
      }),
    ),
  }),
})

export const getV2ActorTasksActorTaskIdRunsHandler = defineHandler({
  response: z.object({
    data: z.intersection(
      z
        .object({
          total: z
            .int()
            .min(0)
            .meta({
              description: 'The total number of items available across all pages.',
              examples: [1],
            }),
          offset: z
            .int()
            .min(0)
            .meta({
              description: 'The starting position for this page of results.',
              examples: [0],
            }),
          limit: z
            .int()
            .min(1)
            .meta({
              description: 'The maximum number of items returned per page.',
              examples: [1000],
            }),
          desc: z
            .boolean()
            .meta({
              description: 'Whether the results are sorted in descending order.',
              examples: [false],
            }),
          count: z
            .int()
            .min(0)
            .meta({ description: 'The number of items returned in this response.', examples: [1] }),
        })
        .meta({ description: 'Common pagination fields for list responses.' }),
      z.object({
        items: z.array(
          z.object({
            id: z.string().meta({ examples: ['HG7ML7M8z78YcAPEB'] }),
            actId: z.string().meta({ examples: ['HDSasDasz78YcAPEB'] }),
            userId: z
              .string()
              .meta({ examples: ['7sT5jcggjjA9fNcxF'] })
              .exactOptional(),
            actorTaskId: z
              .string()
              .nullable()
              .meta({ examples: ['KJHSKHausidyaJKHs'] })
              .exactOptional(),
            status: z.lazy(
              () =>
                Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
            ),
            startedAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-11-30T07:34:24.202Z'] }),
            finishedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ examples: ['2019-12-12T09:30:12.202Z'] })
              .exactOptional(),
            buildId: z.string().meta({ examples: ['HG7ML7M8z78YcAPEB'] }),
            buildNumber: z
              .string()
              .regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/)
              .meta({ examples: ['0.0.2'] })
              .exactOptional(),
            buildNumberInt: z
              .int()
              .meta({ examples: [10000] })
              .exactOptional(),
            meta: z.object({
              origin: Paths1v21actors1ActorId1runs1lastGetParameters2Schema,
              clientIp: z
                .string()
                .nullable()
                .meta({ description: 'IP address of the client that started the run.' })
                .exactOptional(),
              userAgent: z
                .string()
                .nullable()
                .meta({ description: 'User agent of the client that started the run.' })
                .exactOptional(),
              scheduleId: z
                .string()
                .nullable()
                .meta({ description: 'ID of the schedule that triggered the run.' })
                .exactOptional(),
              scheduledAt: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'Time when the run was scheduled.' })
                .exactOptional(),
              actorRunId: z
                .string()
                .meta({
                  description:
                    'ID of the Actor run that started this run. Present only when the run was started from another run.',
                  examples: ['HG7ML7M8z78YcAPEB'],
                })
                .exactOptional(),
              webhookDispatchId: z
                .string()
                .meta({
                  description:
                    'ID of the webhook dispatch that started the run. Present only when the run was started by a webhook.',
                  examples: ['asdLZtadYvn4mBZmm'],
                })
                .exactOptional(),
              scheduledAct2Id: z
                .string()
                .meta({
                  description:
                    'ID of the schedule action that started the Actor. Present only on runs of Actors started by a schedule.',
                  examples: ['c6KfSgoQzFhMk3etc'],
                })
                .exactOptional(),
              scheduledActorTaskId: z
                .string()
                .meta({
                  description:
                    'ID of the schedule action that started the Actor task. Present only on runs of tasks started by a schedule.',
                  examples: ['c6KfSgoQzFhMk3etc'],
                })
                .exactOptional(),
            }),
            usageTotalUsd: z.number().meta({ examples: [0.2] }),
            defaultKeyValueStoreId: z.string().meta({ examples: ['sfAjeR4QmeJCQzTfe'] }),
            defaultDatasetId: z.string().meta({ examples: ['3ZojQDdFTsyE7Moy4'] }),
            defaultRequestQueueId: z.string().meta({ examples: ['so93g2shcDzK3pA85'] }),
            standby: z
              .union([
                z.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStandbyAnyOf0,
                ),
                z.null(),
              ])
              .meta({
                description:
                  'Standby configuration of the run. `null` for runs that are not Actor Standby runs.',
              })
              .exactOptional(),
          }),
        ),
      }),
    ),
  }),
})

export const postV2ActorTasksActorTaskIdRunsHandler = defineHandler({
  json: z.object({}),
  response: z.object({
    data: z
      .object({
        id: z
          .string()
          .meta({
            description: 'Unique identifier of the Actor run.',
            examples: ['HG7ML7M8z78YcAPEB'],
          }),
        actId: z
          .string()
          .meta({ description: 'ID of the Actor that was run.', examples: ['HDSasDasz78YcAPEB'] }),
        userId: z
          .string()
          .meta({
            description: 'ID of the user who started the run.',
            examples: ['7sT5jcggjjA9fNcxF'],
          }),
        actorTaskId: z
          .string()
          .nullable()
          .meta({
            description: 'ID of the Actor task, if the run was started from a task.',
            examples: ['KJHSKHausidyaJKHs'],
          })
          .exactOptional(),
        startedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Time when the Actor run started.',
            examples: ['2019-11-30T07:34:24.202Z'],
          }),
        finishedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Time when the Actor run finished.',
            examples: ['2019-12-12T09:30:12.202Z'],
          })
          .exactOptional(),
        status: z
          .lazy(
            () =>
              Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
          )
          .meta({ description: 'Current status of the Actor run.' }),
        statusMessage: z
          .string()
          .nullable()
          .meta({
            description: 'Detailed message about the run status.',
            examples: ['Actor is running'],
          })
          .exactOptional(),
        isStatusMessageTerminal: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether the status message is terminal (final).',
            examples: [false],
          })
          .exactOptional(),
        meta: z
          .lazy(
            () =>
              Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesMeta,
          )
          .meta({ description: 'Metadata about the Actor run.' }),
        pricingInfo: z
          .lazy(
            () =>
              Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItems,
          )
          .meta({ description: 'Pricing information for the Actor.' })
          .exactOptional(),
        stats: z
          .object({
            inputBodyLen: z
              .int()
              .min(0)
              .nullable()
              .meta({ examples: [240] })
              .exactOptional(),
            migrationCount: z
              .int()
              .min(0)
              .meta({ examples: [0] })
              .exactOptional(),
            rebootCount: z
              .int()
              .min(0)
              .meta({ examples: [0] })
              .exactOptional(),
            restartCount: z
              .int()
              .min(0)
              .meta({ examples: [0] })
              .exactOptional(),
            resurrectCount: z
              .int()
              .min(0)
              .meta({ examples: [2] })
              .exactOptional(),
            memAvgBytes: z
              .number()
              .meta({ examples: [267874071.9] })
              .exactOptional(),
            memMaxBytes: z
              .int()
              .min(0)
              .meta({ examples: [404713472] })
              .exactOptional(),
            memCurrentBytes: z
              .int()
              .min(0)
              .meta({ examples: [0] })
              .exactOptional(),
            cpuAvgUsage: z
              .number()
              .meta({ examples: [33.7532101107538] })
              .exactOptional(),
            cpuMaxUsage: z
              .number()
              .meta({ examples: [169.650735534941] })
              .exactOptional(),
            cpuCurrentUsage: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            netRxBytes: z
              .int()
              .min(0)
              .meta({ examples: [103508042] })
              .exactOptional(),
            netTxBytes: z
              .int()
              .min(0)
              .meta({ examples: [4854600] })
              .exactOptional(),
            durationMillis: z
              .int()
              .min(0)
              .meta({ examples: [248472] })
              .exactOptional(),
            runTimeSecs: z
              .number()
              .min(0)
              .meta({ examples: [248.472] })
              .exactOptional(),
            metamorph: z
              .int()
              .min(0)
              .meta({ examples: [0] })
              .exactOptional(),
            computeUnits: z
              .number()
              .min(0)
              .meta({ examples: [0.13804] })
              .exactOptional(),
          })
          .meta({ description: 'Statistics of the Actor run.' }),
        chargedEventCounts: z
          .record(z.string(), z.int())
          .meta({
            description:
              "A map of charged event types to their counts. The keys are event type identifiers defined by the Actor's pricing model (pay-per-event), and the values are the number of times each event was charged during this run.",
            examples: [{ 'actor-start': 1, 'page-crawled': 150, 'data-extracted': 75 }],
          })
          .exactOptional(),
        accountedChargedEventCounts: z
          .record(z.string(), z.int())
          .nullable()
          .meta({
            description:
              'A map of charged event types to the number of their charges that have already been accounted for billing. Present only for pay-per-event Actors.',
            examples: [{ 'actor-start': 1, 'page-crawled': 150 }],
          })
          .exactOptional(),
        eventUsage: z
          .record(
            z.string(),
            z
              .object({
                eventTotalUsd: z
                  .number()
                  .meta({
                    description: 'Total cost of all charges of this event in USD.',
                    examples: [0.15],
                  }),
                eventTitle: z
                  .string()
                  .meta({
                    description: 'Human-readable title of the event.',
                    examples: ['Page crawled'],
                  }),
              })
              .meta({
                description: 'Cost of a single pay-per-event event type charged during the run.',
              }),
          )
          .meta({
            description:
              "Cost breakdown of the pay-per-event charges in USD, keyed by event type. Present only for pay-per-event runs, and not when the run was started by the Actor's owner.",
          })
          .exactOptional(),
        externalChargedTotalUsd: z
          .number()
          .meta({
            description:
              'Total price in USD of the pay-per-event charges made to other users. Present only on multi-tenant Standby runs.',
            examples: [0.5],
          })
          .exactOptional(),
        standby: z
          .union([
            z
              .object({
                deployment: z
                  .enum([
                    'SINGLE_TENANT',
                    'MULTI_TENANT_OWNER_PAID',
                    'MULTI_TENANT_FREE_USERS',
                    'MULTI_TENANT_PAYING_USERS',
                  ])
                  .meta({
                    description:
                      "Which pool the Server Actor run serves. `SINGLE_TENANT` is a private instance in the caller's account.\nThe `MULTI_TENANT_*` pools run in the Actor owner's account and serve many callers;\ncharges in them require a `requestId` (see the charge endpoint).\n",
                    examples: ['MULTI_TENANT_PAYING_USERS'],
                  }),
              })
              .meta({
                description:
                  'Standby configuration of the run. Present only on Actor Standby runs.',
              }),
            z.null(),
          ])
          .meta({
            description:
              'Server Actor deployment of this run, `null` for runs not started by a Server Actor request.',
          })
          .exactOptional(),
        integrationTracking: z
          .lazy(
            () =>
              Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesIntegrationTracking,
          )
          .meta({
            description: 'Present only when the run was started by a third-party integration.',
          })
          .exactOptional(),
        createdByOrganizationMemberUserId: z
          .string()
          .meta({
            description:
              'ID of the organization member who started the run. Present only for runs started on behalf of an organization.',
            examples: ['7sT5jcggjjA9fNcxF'],
          })
          .exactOptional(),
        consoleUrl: z
          .url()
          .meta({
            description:
              'URL of the run in Apify Console. Returned only by the [Get Actor run](/api/v2/actor-run-get) endpoint.',
            examples: ['https://console.apify.com/view/runs/HG7ML7M8z78YcAPEB'],
          })
          .exactOptional(),
        output: z
          .record(z.string(), z.url())
          .meta({
            description:
              'Output links of the run, generated from the output schema of the Actor build. Present only if the build defines an output schema.',
            examples: [{ results: 'https://api.apify.com/v2/datasets/wmKPijuyDnPZAPRMk/items' }],
          })
          .exactOptional(),
        options: z
          .object({
            build: z.string().meta({ examples: ['latest'] }),
            timeoutSecs: z
              .int()
              .min(0)
              .meta({ examples: [300] }),
            memoryMbytes: z
              .int()
              .min(128)
              .max(32768)
              .meta({ examples: [1024] }),
            diskMbytes: z
              .int()
              .min(0)
              .meta({ examples: [2048] }),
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
              .min(0)
              .nullable()
              .meta({ examples: [1000] })
              .exactOptional(),
            maxTotalChargeUsd: z
              .number()
              .min(0)
              .nullable()
              .meta({ examples: [5] })
              .exactOptional(),
            isMaxTotalChargeUsdSetByUser: z
              .boolean()
              .meta({
                description:
                  'Whether the user explicitly set `maxTotalChargeUsd` when starting the run. Not present for pay-per-result Actors.',
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({ description: 'Configuration options for the Actor run.' }),
        buildId: z
          .string()
          .meta({
            description: 'ID of the Actor build used for this run.',
            examples: ['7sT5jcggjjA9fNcxF'],
          }),
        exitCode: z
          .int()
          .nullable()
          .meta({ description: 'Exit code of the Actor run process.', examples: [0] })
          .exactOptional(),
        generalAccess: z
          .union([
            z.lazy(
              () =>
                Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
            ),
            z.null(),
          ])
          .meta({ description: 'General access level for the Actor run.' })
          .exactOptional(),
        defaultKeyValueStoreId: z
          .string()
          .meta({
            description: 'ID of the default key-value store for this run.',
            examples: ['eJNzqsbPiopwJcgGQ'],
          }),
        defaultDatasetId: z
          .string()
          .meta({
            description: 'ID of the default dataset for this run.',
            examples: ['wmKPijuyDnPZAPRMk'],
          }),
        defaultRequestQueueId: z
          .string()
          .meta({
            description: 'ID of the default request queue for this run.',
            examples: ['FL35cSF7jrxr3BY39'],
          }),
        storageIds: z
          .object({
            datasets: z
              .looseObject({
                default: z
                  .string()
                  .meta({
                    description: 'ID of the default dataset for this run.',
                    examples: ['wmKPijuyDnPZAPRMk'],
                  })
                  .exactOptional(),
              })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) =>
                    ['default'].includes(key) || z.string().safeParse(value).success,
                ),
              )
              .meta({ description: 'Aliased dataset IDs for this run.' })
              .exactOptional(),
            keyValueStores: z
              .looseObject({
                default: z
                  .string()
                  .meta({
                    description: 'ID of the default key-value store for this run.',
                    examples: ['eJNzqsbPiopwJcgGQ'],
                  })
                  .exactOptional(),
              })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) =>
                    ['default'].includes(key) || z.string().safeParse(value).success,
                ),
              )
              .meta({ description: 'Aliased key-value store IDs for this run.' })
              .exactOptional(),
            requestQueues: z
              .looseObject({
                default: z
                  .string()
                  .meta({
                    description: 'ID of the default request queue for this run.',
                    examples: ['FL35cSF7jrxr3BY39'],
                  })
                  .exactOptional(),
              })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) =>
                    ['default'].includes(key) || z.string().safeParse(value).success,
                ),
              )
              .meta({ description: 'Aliased request queue IDs for this run.' })
              .exactOptional(),
          })
          .meta({
            description:
              'A map of aliased storage IDs associated with this run, grouped by storage type.',
          })
          .exactOptional(),
        buildNumber: z
          .string()
          .regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/)
          .nullable()
          .meta({
            description: 'Build number of the Actor build used for this run.',
            examples: ['0.0.36'],
          })
          .exactOptional(),
        containerUrl: z
          .url()
          .meta({
            description: 'URL of the container running the Actor.',
            examples: ['https://g8kd8kbc5ge8.runs.apify.net'],
          })
          .exactOptional(),
        isContainerServerReady: z
          .boolean()
          .nullable()
          .meta({
            description: "Whether the container's HTTP server is ready to accept requests.",
            examples: [true],
          })
          .exactOptional(),
        gitBranchName: z
          .string()
          .nullable()
          .meta({
            description: 'Name of the git branch used for the Actor build.',
            examples: ['master'],
          })
          .exactOptional(),
        usage: z
          .union([
            z.object({
              ACTOR_COMPUTE_UNITS: z
                .number()
                .nullable()
                .meta({ examples: [3] })
                .exactOptional(),
              DATASET_READS: z
                .int()
                .nullable()
                .meta({ examples: [4] })
                .exactOptional(),
              DATASET_WRITES: z
                .int()
                .nullable()
                .meta({ examples: [4] })
                .exactOptional(),
              KEY_VALUE_STORE_READS: z
                .int()
                .nullable()
                .meta({ examples: [5] })
                .exactOptional(),
              KEY_VALUE_STORE_WRITES: z
                .int()
                .nullable()
                .meta({ examples: [3] })
                .exactOptional(),
              KEY_VALUE_STORE_LISTS: z
                .int()
                .nullable()
                .meta({ examples: [5] })
                .exactOptional(),
              REQUEST_QUEUE_READS: z
                .int()
                .nullable()
                .meta({ examples: [2] })
                .exactOptional(),
              REQUEST_QUEUE_WRITES: z
                .int()
                .nullable()
                .meta({ examples: [1] })
                .exactOptional(),
              DATA_TRANSFER_INTERNAL_GBYTES: z
                .number()
                .nullable()
                .meta({ examples: [1] })
                .exactOptional(),
              DATA_TRANSFER_EXTERNAL_GBYTES: z
                .number()
                .nullable()
                .meta({ examples: [3] })
                .exactOptional(),
              PROXY_RESIDENTIAL_TRANSFER_GBYTES: z
                .number()
                .nullable()
                .meta({ examples: [34] })
                .exactOptional(),
              PROXY_SERPS: z
                .int()
                .nullable()
                .meta({ examples: [3] })
                .exactOptional(),
              PROXY_UNBLOCKER_UNITS: z
                .number()
                .nullable()
                .meta({ examples: [0] })
                .exactOptional(),
            }),
            z.null(),
          ])
          .meta({ description: 'Resource usage statistics for the run.' })
          .exactOptional(),
        usageTotalUsd: z
          .number()
          .nullable()
          .meta({
            description:
              "Total cost in USD for this run. Represents what you actually pay. For run owners: includes platform usage (compute units) and/or event costs depending on the Actor's pricing model. For run non-owners: only available for pay-per-event Actors (event costs only). Requires authentication token to access.",
            examples: [0.2654],
          })
          .exactOptional(),
        usageUsd: z
          .union([
            z
              .object({
                ACTOR_COMPUTE_UNITS: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.0003] })
                  .exactOptional(),
                DATASET_READS: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.0001] })
                  .exactOptional(),
                DATASET_WRITES: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.0001] })
                  .exactOptional(),
                KEY_VALUE_STORE_READS: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.0001] })
                  .exactOptional(),
                KEY_VALUE_STORE_WRITES: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.00005] })
                  .exactOptional(),
                KEY_VALUE_STORE_LISTS: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.0001] })
                  .exactOptional(),
                REQUEST_QUEUE_READS: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.0001] })
                  .exactOptional(),
                REQUEST_QUEUE_WRITES: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.0001] })
                  .exactOptional(),
                DATA_TRANSFER_INTERNAL_GBYTES: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.001] })
                  .exactOptional(),
                DATA_TRANSFER_EXTERNAL_GBYTES: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.003] })
                  .exactOptional(),
                PROXY_RESIDENTIAL_TRANSFER_GBYTES: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.034] })
                  .exactOptional(),
                PROXY_SERPS: z
                  .number()
                  .nullable()
                  .meta({ examples: [0.003] })
                  .exactOptional(),
                PROXY_UNBLOCKER_UNITS: z
                  .number()
                  .nullable()
                  .meta({ examples: [0] })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Resource usage costs in USD. All values are monetary amounts in US dollars.',
              }),
            z.null(),
          ])
          .meta({
            description:
              'Platform usage costs breakdown in USD. Only present if you own the run and are paying for platform usage (pay per usage, or pay per event with usage costs, such as runs of single-tenant Server Actors). Not available for standard pay-per-event Actors. Requires authentication token to access.',
          })
          .exactOptional(),
        metamorphs: z
          .union([
            z.array(
              z
                .object({
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description: 'Time when the metamorph occurred.',
                      examples: ['2019-11-30T07:39:24.202Z'],
                    }),
                  actorId: z
                    .string()
                    .meta({
                      description: 'ID of the Actor that the run was metamorphed to.',
                      examples: ['nspoEjklmnsF2oosD'],
                    }),
                  buildId: z
                    .string()
                    .meta({
                      description: 'ID of the build used for the metamorphed Actor.',
                      examples: ['ME6oKecqy5kXDS4KQ'],
                    }),
                  inputKey: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Key of the input record in the key-value store.',
                      examples: ['INPUT-METAMORPH-1'],
                    })
                    .exactOptional(),
                  buildTags: z
                    .array(z.string())
                    .meta({
                      description: 'Build tags of the build used for the metamorphed Actor.',
                      examples: [['latest']],
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Information about a metamorph event that occurred during the run.',
                }),
            ),
            z.null(),
          ])
          .meta({ description: 'List of metamorph events that occurred during the run.' })
          .exactOptional(),
        platformUsageBillingModel: z
          .string()
          .meta({
            description: 'Indicates which party covers platform usage costs for this run.',
            examples: ['USER'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Represents an Actor run and its associated data.' }),
  }),
})

export const getV2ActorTasksActorTaskIdRunSyncHandler = defineHandler({ response: z.object({}) })

export const postV2ActorTasksActorTaskIdRunSyncHandler = defineHandler({
  json: z.object({}),
  response: z.object({}),
})

export const getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler = defineHandler({
  response: z.object({}),
})

export const postV2ActorTasksActorTaskIdRunSyncGetDatasetItemsHandler = defineHandler({
  json: z.object({}),
  response: z.object({}),
})

export const getV2ActorTasksActorTaskIdRunsLastHandler = defineHandler({
  response: z.object({
    data: z.lazy(
      () =>
        Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
    ),
  }),
})

export const getV2ActorTasksActorTaskIdRunsLastLogHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastAbortHandler = defineHandler({})

export const postV2ActorTasksActorTaskIdRunsLastMetamorphHandler = defineHandler({
  query: z.object({
    build: z
      .string()
      .meta({ examples: ['beta'] })
      .exactOptional(),
  }),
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
  query: z.object({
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
  response: Paths1v21actors1ActorId1runsGetResponses200ContentApplication1jsonSchema,
})

export const getV2ActorRunsRunIdHandler = defineHandler({
  param: z.object({ runId: z.string().meta({ examples: ['3KH8gEpp4d8uQSe8T'] }) }),
  query: z.object({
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
  response: Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
})

export const putV2ActorRunsRunIdHandler = defineHandler({
  json: z.intersection(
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
  response: z.object({
    data: z.lazy(
      () =>
        Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
    ),
  }),
})

export const deleteV2ActorRunsRunIdHandler = defineHandler({})

export const postV2ActorRunsRunIdAbortHandler = defineHandler({
  query: z.object({
    gracefully: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postV2ActorRunsRunIdMetamorphHandler = defineHandler({
  query: z.object({
    targetActorId: z.string().meta({ examples: ['HDSasDasz78YcAPEB'] }),
    build: z
      .string()
      .meta({ examples: ['beta'] })
      .exactOptional(),
  }),
})

export const postV2ActorRunsRunIdRebootHandler = defineHandler({})

export const postV2ActorRunsRunIdResurrectHandler = defineHandler({})

export const postV2ActorRunsRunIdChargeHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string() }),
  json: z.object({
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
  response: z.strictObject({}),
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
  response: z.object({
    data: z.intersection(
      z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      z.object({
        items: z.array(
          z.object({
            id: z.string().meta({ examples: ['HG7ML7M8z78YcAPEB'] }),
            actId: z
              .string()
              .meta({ examples: ['janedoe~my-actor'] })
              .exactOptional(),
            userId: z
              .string()
              .meta({ examples: ['klmdEpoiojmdEMlk3'] })
              .exactOptional(),
            status: z.lazy(
              () =>
                Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
            ),
            startedAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-11-30T07:34:24.202Z'] }),
            finishedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ examples: ['2019-12-12T09:30:12.202Z'] })
              .exactOptional(),
            usageTotalUsd: z
              .number()
              .meta({
                description:
                  'Total cost in USD for this build. Requires authentication token to access.',
                examples: [0.02],
              })
              .exactOptional(),
            buildNumber: z
              .string()
              .regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/)
              .meta({ examples: ['0.1.1'] }),
            buildNumberInt: z
              .int()
              .meta({ examples: [10000] })
              .exactOptional(),
            meta: z
              .lazy(
                () =>
                  Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesMeta,
              )
              .exactOptional(),
          }),
        ),
      }),
    ),
  }),
})

export const getV2ActorBuildsBuildIdHandler = defineHandler({
  param: z.object({ buildId: z.string().meta({ examples: ['soSkq9ekdmfOslopH'] }) }),
  query: z.object({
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
  response: Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const deleteV2ActorBuildsBuildIdHandler = defineHandler({})

export const postV2ActorBuildsBuildIdAbortHandler = defineHandler({
  response: Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
})

export const getV2ActorBuildsBuildIdLogHandler = defineHandler({})

export const getV2ActorBuildsBuildIdOpenapiJsonHandler = defineHandler({
  response: z.object({}).meta({ description: 'A standard OpenAPI 3.x JSON document.' }),
})

export const getV2ActorOauthAccountsConnectionIdAccountsHandler = defineHandler({
  param: z.object({ connectionId: z.string().meta({ examples: ['kD9fm2Xp4cJq7Lw8N'] }) }),
  response: z.object({
    data: z.object({
      total: z.int().meta({ examples: [1] }),
      items: z.array(
        z.lazy(
          () =>
            Paths1v21actorOauthAccounts1AccountIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
        ),
      ),
    }),
  }),
})

export const getV2ActorOauthAccountsAccountIdHandler = defineHandler({
  param: z.object({ accountId: z.string().meta({ examples: ['Rk3mP8xQ2vN5tY7wZ'] }) }),
  response: z.object({
    data: z
      .object({
        _id: z.string().meta({ examples: ['Rk3mP8xQ2vN5tY7wZ'] }),
        userId: z.string().meta({ examples: ['wRsJZtadYvn4mBZmm'] }),
        connectionId: z.string().meta({ examples: ['kD9fm2Xp4cJq7Lw8N'] }),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-28T10:00:00.000Z'] }),
        modifiedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-28T10:05:00.000Z'] }),
        authorizedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2026-01-28T10:05:00.000Z'] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'Label of the connected account, usually its email address.',
            examples: ['jane.doe@example.com'],
          })
          .exactOptional(),
        data: z
          .looseObject({})
          .meta({
            description:
              'The OAuth tokens of the account, such as `access_token`, `refresh_token`, `scope` and `expiry_date`. The exact\nfields depend on the OAuth provider.\n',
          }),
      })
      .meta({ description: 'An account a user connected through an Actor OAuth connection.' }),
  }),
})

export const getV2KeyValueStoresHandler = defineHandler({
  query: z.object({ ownership: Paths1v21datasetsGetParameters4Schema.exactOptional() }),
  response: z.object({
    data: z.intersection(
      z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      z.object({
        unnamed: z
          .boolean()
          .meta({
            description: 'Whether the listing was filtered to only unnamed key-value stores.',
            examples: [false],
          })
          .exactOptional(),
        items: z.array(
          z.object({
            id: z.string().meta({ examples: ['WkzbQMuFYuamGv3YF'] }),
            name: z
              .string()
              .nullable()
              .meta({ examples: ['d7b9MDYsbtX5L7XAj'] })
              .exactOptional(),
            title: z
              .string()
              .nullable()
              .meta({ examples: ['My Store'] })
              .exactOptional(),
            userId: z
              .string()
              .nullable()
              .meta({ examples: ['BPWDBd7Z9c746JAnF'] })
              .exactOptional(),
            username: z
              .string()
              .nullable()
              .meta({ examples: ['janedoe'] })
              .exactOptional(),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-12-12T07:34:14.202Z'] }),
            modifiedAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-12-13T08:36:13.202Z'] }),
            accessedAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-12-14T08:36:13.202Z'] }),
            actId: z
              .string()
              .nullable()
              .meta({ examples: [null] })
              .exactOptional(),
            actRunId: z
              .string()
              .nullable()
              .meta({ examples: [null] })
              .exactOptional(),
            schema: z
              .string()
              .nullable()
              .meta({
                description:
                  'Optional JSON schema describing the keys stored in the key-value store. Older stores return it as a JSON string.',
              })
              .exactOptional(),
            generalAccess: z
              .union([
                z.lazy(
                  () =>
                    Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                ),
                z.null(),
              ])
              .exactOptional(),
            stats: z
              .object({
                readCount: z
                  .int()
                  .meta({ examples: [9] })
                  .exactOptional(),
                writeCount: z
                  .int()
                  .meta({ examples: [3] })
                  .exactOptional(),
                deleteCount: z
                  .int()
                  .meta({ examples: [6] })
                  .exactOptional(),
                listCount: z
                  .int()
                  .meta({ examples: [2] })
                  .exactOptional(),
                s3StorageBytes: z
                  .int()
                  .meta({ description: 'Storage size in bytes.', examples: [18] })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
      }),
    ),
  }),
})

export const postV2KeyValueStoresHandler = defineHandler({
  query: z.object({
    name: z
      .string()
      .meta({ examples: ['eshop-values'] })
      .exactOptional(),
  }),
  response: z.union([
    z
      .object({
        data: z.object({
          id: z.string().meta({ examples: ['WkzbQMuFYuamGv3YF'] }),
          name: z
            .string()
            .nullable()
            .meta({ examples: ['d7b9MDYsbtX5L7XAj'] })
            .exactOptional(),
          title: z
            .string()
            .nullable()
            .meta({ examples: ['My Store'] })
            .exactOptional(),
          userId: z
            .string()
            .nullable()
            .meta({ examples: ['BPWDBd7Z9c746JAnF'] })
            .exactOptional(),
          username: z
            .string()
            .nullable()
            .meta({ examples: ['janedoe'] })
            .exactOptional(),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ examples: ['2019-12-12T07:34:14.202Z'] }),
          modifiedAt: z.iso
            .datetime({ offset: true })
            .meta({ examples: ['2019-12-13T08:36:13.202Z'] }),
          accessedAt: z.iso
            .datetime({ offset: true })
            .meta({ examples: ['2019-12-14T08:36:13.202Z'] }),
          actId: z
            .string()
            .nullable()
            .meta({ examples: [null] })
            .exactOptional(),
          actRunId: z
            .string()
            .nullable()
            .meta({ examples: [null] })
            .exactOptional(),
          consoleUrl: z
            .url()
            .meta({
              examples: ['https://console.apify.com/storage/key-value-stores/27TmTznX9YPeAYhkC'],
            })
            .exactOptional(),
          keysPublicUrl: z
            .url()
            .meta({
              description: 'A public link to access keys of the key-value store directly.',
              examples: [
                'https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/keys?signature=abc123',
              ],
            })
            .exactOptional(),
          recordsPublicUrl: z
            .url()
            .meta({
              description: 'A public link to access records of the key-value store directly.',
              examples: ['https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/records'],
            })
            .exactOptional(),
          schema: z
            .object({})
            .nullable()
            .meta({
              description:
                'Optional JSON schema describing the keys stored in the key-value store.',
            })
            .exactOptional(),
          urlSigningSecretKey: z
            .string()
            .nullable()
            .meta({
              description:
                'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the key-value store.',
            })
            .exactOptional(),
          generalAccess: z
            .union([
              z.lazy(
                () =>
                  Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
              ),
              z.null(),
            ])
            .exactOptional(),
          stats: z
            .object({
              readCount: z
                .int()
                .meta({ examples: [9] })
                .exactOptional(),
              writeCount: z
                .int()
                .meta({ examples: [3] })
                .exactOptional(),
              deleteCount: z
                .int()
                .meta({ examples: [6] })
                .exactOptional(),
              listCount: z
                .int()
                .meta({ examples: [2] })
                .exactOptional(),
              s3StorageBytes: z
                .int()
                .meta({ examples: [18] })
                .exactOptional(),
              storageBytes: z
                .int()
                .meta({ examples: [457225] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      })
      .meta({ description: 'Response containing key-value store data.' }),
    Paths1v21keyValueStoresPostResponses200ContentApplication1jsonSchema,
  ]),
})

export const getV2KeyValueStoresStoreIdHandler = defineHandler({})

export const putV2KeyValueStoresStoreIdHandler = defineHandler({})

export const deleteV2KeyValueStoresStoreIdHandler = defineHandler({})

export const getV2KeyValueStoresStoreIdKeysHandler = defineHandler({
  param: z.object({ storeId: z.string().meta({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
  query: z.object({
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
})

export const getV2KeyValueStoresStoreIdRecordsHandler = defineHandler({
  query: z.object({
    collection: z
      .string()
      .meta({ examples: ['my-collection'] })
      .exactOptional(),
    prefix: z
      .string()
      .meta({ examples: ['my-prefix/'] })
      .exactOptional(),
  }),
})

export const getV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({
  param: z.object({ recordKey: z.string().meta({ examples: ['someKey'] }) }),
  query: z.object({
    attachment: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const putV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const postV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const deleteV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const headV2KeyValueStoresStoreIdRecordsRecordKeyHandler = defineHandler({})

export const getV2DatasetsHandler = defineHandler({
  query: z.object({
    unnamed: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    ownership: z
      .enum(['ownedByMe', 'sharedWithMe'])
      .meta({ examples: ['ownedByMe'] })
      .exactOptional(),
  }),
  response: z.object({
    data: z.intersection(
      z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      z.object({
        unnamed: z
          .boolean()
          .meta({
            description: 'Whether the listing was filtered to only unnamed datasets.',
            examples: [false],
          })
          .exactOptional(),
        items: z.array(
          z.object({
            id: z.string().meta({ examples: ['WkzbQMuFYuamGv3YF'] }),
            name: z
              .string()
              .nullable()
              .meta({ examples: ['d7b9MDYsbtX5L7XAj'] })
              .exactOptional(),
            userId: z.string().meta({ examples: ['tbXmWu7GCxnyYtSiL'] }),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-12-12T07:34:14.202Z'] }),
            modifiedAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-12-13T08:36:13.202Z'] }),
            accessedAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-12-14T08:36:13.202Z'] }),
            itemCount: z.int().meta({ examples: [7] }),
            cleanItemCount: z.int().meta({ examples: [5] }),
            actId: z
              .string()
              .nullable()
              .meta({ examples: ['zdc3Pyhyz3m8vjDeM'] })
              .exactOptional(),
            actRunId: z
              .string()
              .nullable()
              .meta({ examples: ['HG7ML7M8z78YcAPEB'] })
              .exactOptional(),
            title: z
              .string()
              .nullable()
              .meta({ examples: ['My Dataset'] })
              .exactOptional(),
            username: z
              .string()
              .meta({ examples: ['janedoe'] })
              .exactOptional(),
            generalAccess: z
              .union([
                z.lazy(
                  () =>
                    Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                ),
                z.null(),
              ])
              .exactOptional(),
            stats: z
              .lazy(
                () =>
                  Paths1v21datasetsPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesStats,
              )
              .exactOptional(),
          }),
        ),
      }),
    ),
  }),
})

export const postV2DatasetsHandler = defineHandler({
  query: z.object({
    name: z
      .string()
      .meta({ examples: ['eshop-items'] })
      .exactOptional(),
  }),
  response: z.union([
    z
      .object({
        data: z.object({
          id: z.string().meta({ examples: ['WkzbQMuFYuamGv3YF'] }),
          name: z
            .string()
            .nullable()
            .meta({ examples: ['d7b9MDYsbtX5L7XAj'] })
            .exactOptional(),
          title: z
            .string()
            .nullable()
            .meta({ examples: ['My Dataset'] })
            .exactOptional(),
          userId: z.string().meta({ examples: ['wRsJZtadYvn4mBZmm'] }),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ examples: ['2019-12-12T07:34:14.202Z'] }),
          modifiedAt: z.iso
            .datetime({ offset: true })
            .meta({ examples: ['2019-12-13T08:36:13.202Z'] }),
          accessedAt: z.iso
            .datetime({ offset: true })
            .meta({ examples: ['2019-12-14T08:36:13.202Z'] }),
          itemCount: z
            .int()
            .min(0)
            .meta({ examples: [7] }),
          cleanItemCount: z
            .int()
            .min(0)
            .meta({ examples: [5] }),
          actId: z.string().nullable().exactOptional(),
          actRunId: z.string().nullable().exactOptional(),
          fields: z.array(z.string()).nullable().meta({ description: '' }).exactOptional(),
          schema: z
            .object({})
            .nullable()
            .meta({
              description:
                'Defines the schema of items in your dataset, the full specification can be found in [Apify docs](/storage/dataset-schema)',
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
            })
            .exactOptional(),
          consoleUrl: z
            .url()
            .meta({ examples: ['https://console.apify.com/storage/datasets/27TmTznX9YPeAYhkC'] }),
          itemsPublicUrl: z
            .url()
            .meta({
              description: 'A public link to access the dataset items directly.',
              examples: [
                'https://api.apify.com/v2/datasets/WkzbQMuFYuamGv3YF/items?signature=abc123',
              ],
            })
            .exactOptional(),
          urlSigningSecretKey: z
            .string()
            .nullable()
            .meta({
              description:
                'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the dataset.',
            })
            .exactOptional(),
          generalAccess: z
            .union([
              z.lazy(
                () =>
                  Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
              ),
              z.null(),
            ])
            .exactOptional(),
          stats: z
            .object({
              readCount: z
                .int()
                .meta({ examples: [22] })
                .exactOptional(),
              writeCount: z
                .int()
                .meta({ examples: [3] })
                .exactOptional(),
              storageBytes: z
                .int()
                .meta({ description: 'Total storage size in bytes.', examples: [783] })
                .exactOptional(),
              inflatedBytes: z
                .int()
                .meta({ description: 'Uncompressed size in bytes.', examples: [0] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      })
      .meta({ description: 'Response containing dataset metadata.' }),
    Paths1v21datasetsPostResponses200ContentApplication1jsonSchema,
  ]),
})

export const getV2DatasetsDatasetIdHandler = defineHandler({})

export const putV2DatasetsDatasetIdHandler = defineHandler({})

export const deleteV2DatasetsDatasetIdHandler = defineHandler({})

export const getV2DatasetsDatasetIdItemsHandler = defineHandler({})

export const postV2DatasetsDatasetIdItemsHandler = defineHandler({
  param: z.object({ datasetId: z.string().meta({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
  header: z.object({
    'content-encoding': z.enum(['br', 'gzip', 'zstd', 'deflate', 'identity']).exactOptional(),
  }),
})

export const headV2DatasetsDatasetIdItemsHandler = defineHandler({})

export const getV2DatasetsDatasetIdStatisticsHandler = defineHandler({})

export const getV2RequestQueuesHandler = defineHandler({
  query: z.object({ ownership: Paths1v21datasetsGetParameters4Schema.exactOptional() }),
  response: z
    .object({
      data: z
        .intersection(
          z.lazy(
            () =>
              Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
          ),
          z.object({
            unnamed: z
              .boolean()
              .meta({
                description: 'Whether the listing was filtered to only unnamed request queues.',
                examples: [false],
              })
              .exactOptional(),
            items: z
              .array(
                z
                  .object({
                    id: z.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesId,
                    ),
                    name: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'The name of the request queue.',
                        examples: ['some-name'],
                      })
                      .exactOptional(),
                    title: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'The title of the request queue.',
                        examples: ['My Queue'],
                      })
                      .exactOptional(),
                    userId: z.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesUserId,
                    ),
                    username: z
                      .string()
                      .meta({
                        description: 'The username of the user who owns the request queue.',
                        examples: ['janedoe'],
                      })
                      .exactOptional(),
                    createdAt: z.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesCreatedAt,
                    ),
                    modifiedAt: z.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesModifiedAt,
                    ),
                    accessedAt: z.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesAccessedAt,
                    ),
                    expireAt: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The timestamp when the request queue will expire and be deleted.',
                        examples: ['2019-06-02T17:15:06.751Z'],
                      })
                      .exactOptional(),
                    totalRequestCount: z.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesTotalRequestCount,
                    ),
                    handledRequestCount: z.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesHandledRequestCount,
                    ),
                    pendingRequestCount: z.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPendingRequestCount,
                    ),
                    actId: z
                      .string()
                      .nullable()
                      .meta({ description: 'The ID of the Actor that created this request queue.' })
                      .exactOptional(),
                    actRunId: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'The ID of the Actor run that created this request queue.',
                      })
                      .exactOptional(),
                    hadMultipleClients: z.lazy(
                      () =>
                        Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesHadMultipleClients,
                    ),
                    generalAccess: z
                      .union([
                        z.lazy(
                          () =>
                            Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                        ),
                        z.null(),
                      ])
                      .exactOptional(),
                    stats: z
                      .object({
                        deleteCount: z
                          .int()
                          .meta({
                            description:
                              'The number of delete operations performed on the request queue.',
                            examples: [0],
                          })
                          .exactOptional(),
                        headItemReadCount: z
                          .int()
                          .meta({
                            description: 'The number of times requests from the head were read.',
                            examples: [5],
                          })
                          .exactOptional(),
                        readCount: z
                          .int()
                          .meta({
                            description:
                              'The total number of read operations performed on the request queue.',
                            examples: [100],
                          })
                          .exactOptional(),
                        writeCount: z
                          .int()
                          .meta({
                            description:
                              'The total number of write operations performed on the request queue.',
                            examples: [10],
                          })
                          .exactOptional(),
                        s3StorageBytes: z
                          .int()
                          .meta({
                            description: 'The storage size in bytes of requests stored in S3.',
                            examples: [0],
                          })
                          .exactOptional(),
                        dynamodbStorageBytes: z
                          .int()
                          .meta({
                            description:
                              'The storage size in bytes of requests stored in DynamoDB.',
                            examples: [1024],
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Statistics about request queue operations and storage, as returned in request queue lists.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A shortened request queue object for list responses.' }),
              )
              .meta({ description: 'The array of request queues.' }),
          }),
        )
        .meta({ description: 'A paginated list of request queues.' }),
    })
    .meta({ description: 'Response containing a list of request queues.' }),
})

export const postV2RequestQueuesHandler = defineHandler({
  query: z.object({
    name: z
      .string()
      .meta({ examples: ['example-com'] })
      .exactOptional(),
  }),
  response: z.union([
    z
      .object({
        data: z
          .object({
            id: z
              .string()
              .meta({
                description: 'A unique identifier assigned to the request queue.',
                examples: ['WkzbQMuFYuamGv3YF'],
              }),
            name: z
              .string()
              .nullable()
              .meta({ description: 'The name of the request queue.', examples: ['some-name'] })
              .exactOptional(),
            title: z
              .string()
              .nullable()
              .meta({ description: 'The title of the request queue.', examples: ['My Queue'] })
              .exactOptional(),
            userId: z
              .string()
              .meta({
                description: 'The ID of the user who owns the request queue.',
                examples: ['wRsJZtadYvn4mBZmm'],
              }),
            actId: z
              .string()
              .nullable()
              .meta({ description: 'The ID of the Actor that created this request queue.' })
              .exactOptional(),
            actRunId: z
              .string()
              .nullable()
              .meta({ description: 'The ID of the Actor run that created this request queue.' })
              .exactOptional(),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The timestamp when the request queue was created.',
                examples: ['2019-12-12T07:34:14.202Z'],
              }),
            modifiedAt: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp when the request queue was last modified. Modifications include adding, updating, or removing requests, as well as locking or unlocking requests in the request queue.',
                examples: ['2019-12-13T08:36:13.202Z'],
              }),
            accessedAt: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The timestamp when the request queue was last accessed.',
                examples: ['2019-12-14T08:36:13.202Z'],
              }),
            totalRequestCount: z
              .int()
              .min(0)
              .meta({
                description: 'The total number of requests in the request queue.',
                examples: [870],
              }),
            handledRequestCount: z
              .int()
              .min(0)
              .meta({
                description: 'The number of requests that have been handled.',
                examples: [100],
              }),
            pendingRequestCount: z
              .int()
              .meta({
                description:
                  'The number of requests that are pending and have not been handled yet.',
                examples: [670],
              }),
            hadMultipleClients: z
              .boolean()
              .meta({
                description:
                  'Whether the request queue has been accessed by multiple different clients.',
                examples: [true],
              }),
            consoleUrl: z
              .url()
              .meta({
                description: 'The URL to view the request queue in the Apify console.',
                examples: ['https://api.apify.com/v2/request-queues/27TmTznX9YPeAYhkC'],
              }),
            stats: z
              .object({
                deleteCount: z
                  .int()
                  .meta({
                    description: 'The number of delete operations performed on the request queue.',
                    examples: [0],
                  })
                  .exactOptional(),
                headItemReadCount: z
                  .int()
                  .meta({
                    description: 'The number of times requests from the head were read.',
                    examples: [5],
                  })
                  .exactOptional(),
                readCount: z
                  .int()
                  .meta({
                    description:
                      'The total number of read operations performed on the request queue.',
                    examples: [100],
                  })
                  .exactOptional(),
                storageBytes: z
                  .int()
                  .meta({
                    description: 'The total storage size in bytes used by the request queue.',
                    examples: [1024],
                  })
                  .exactOptional(),
                writeCount: z
                  .int()
                  .meta({
                    description:
                      'The total number of write operations performed on the request queue.',
                    examples: [10],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Statistics about request queue operations and storage.' })
              .exactOptional(),
            generalAccess: z
              .union([
                z.lazy(
                  () =>
                    Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                ),
                z.null(),
              ])
              .exactOptional(),
          })
          .meta({ description: 'A request queue object containing metadata and statistics.' }),
      })
      .meta({ description: 'Response containing request queue data.' }),
    Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchema,
  ]),
})

export const getV2RequestQueuesQueueIdHandler = defineHandler({})

export const putV2RequestQueuesQueueIdHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdHandler = defineHandler({})

export const postV2RequestQueuesQueueIdRequestsBatchHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdRequestsBatchHandler = defineHandler({
  header: z.object({ 'content-type': z.literal('application/json') }),
})

export const postV2RequestQueuesQueueIdRequestsUnlockHandler = defineHandler({})

export const getV2RequestQueuesQueueIdRequestsHandler = defineHandler({
  query: z.object({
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
})

export const postV2RequestQueuesQueueIdRequestsHandler = defineHandler({
  query: z.object({
    forefront: z
      .string()
      .meta({ examples: ['false'] })
      .exactOptional(),
  }),
})

export const getV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({
  param: z.object({ requestId: z.string().meta({ examples: ['xpsmkDlspokDSmklS'] }) }),
})

export const putV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({})

export const deleteV2RequestQueuesQueueIdRequestsRequestIdHandler = defineHandler({})

export const getV2RequestQueuesQueueIdHeadHandler = defineHandler({
  param: z.object({ queueId: z.string().meta({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
  query: z.object({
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
})

export const postV2RequestQueuesQueueIdHeadLockHandler = defineHandler({
  query: z.object({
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
})

export const putV2RequestQueuesQueueIdRequestsRequestIdLockHandler = defineHandler({
  query: z.object({
    forefront: z
      .string()
      .meta({ examples: ['false'] })
      .exactOptional(),
  }),
})

export const deleteV2RequestQueuesQueueIdRequestsRequestIdLockHandler = defineHandler({
  query: z.object({
    forefront: z
      .string()
      .meta({ examples: ['false'] })
      .exactOptional(),
  }),
})

export const getV2WebhooksHandler = defineHandler({
  response: z.object({
    data: z.intersection(
      z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      z.object({
        items: z.array(
          z.object({
            id: z.string().meta({ examples: ['YiKoxjkaS9gjGTqhF'] }),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-12-12T07:34:14.202Z'] }),
            modifiedAt: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2019-12-13T08:36:13.202Z'] }),
            userId: z.string().meta({ examples: ['wRsJZtadYvn4mBZmm'] }),
            isAdHoc: z
              .boolean()
              .nullable()
              .meta({ examples: [false] })
              .exactOptional(),
            isApifyIntegration: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
            isEnabled: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            actionType: z
              .string()
              .meta({ examples: ['HTTP_REQUEST'] })
              .exactOptional(),
            shouldInterpolateStrings: z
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
              .meta({ examples: [['ACTOR.RUN.SUCCEEDED']] }),
            condition: z.lazy(
              () =>
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
            ),
            ignoreSslErrors: z.boolean().meta({ examples: [false] }),
            doNotRetry: z.boolean().meta({ examples: [false] }),
            requestUrl: z
              .url()
              .nullable()
              .meta({
                description:
                  'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                examples: ['http://example.com/'],
              })
              .exactOptional(),
            headersTemplate: z
              .string()
              .nullable()
              .meta({ examples: ['{\\n "Authorization": "Bearer ..."}'] })
              .exactOptional(),
            title: z
              .string()
              .nullable()
              .meta({ examples: ['Notify on failure'] })
              .exactOptional(),
            description: z
              .string()
              .nullable()
              .meta({ examples: ['this is webhook description'] })
              .exactOptional(),
            slackMessage: z
              .lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesSlackMessage,
              )
              .exactOptional(),
            googleMail: z
              .lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleMail,
              )
              .exactOptional(),
            googleDrive: z
              .lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrive,
              )
              .exactOptional(),
            githubIssue: z
              .lazy(
                () =>
                  Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGithubIssue,
              )
              .exactOptional(),
            lastDispatch: z
              .union([
                z.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesLastDispatchAnyOf0,
                ),
                z.null(),
              ])
              .exactOptional(),
            stats: z
              .union([
                z.lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesStatsAnyOf0,
                ),
                z.null(),
              ])
              .exactOptional(),
          }),
        ),
      }),
    ),
  }),
})

export const postV2WebhooksHandler = defineHandler({
  json: z.object({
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
  response: z
    .object({
      data: z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
      ),
    })
    .meta({ description: 'Response containing webhook data.' }),
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string().meta({ examples: ['pVJtoTelgYUq4qJOt'] }) }),
  response: Paths1v21webhooksPostResponses201ContentApplication1jsonSchema,
})

export const putV2WebhooksWebhookIdHandler = defineHandler({
  json: z.object({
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
          () => Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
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
  response: Paths1v21webhooksPostResponses201ContentApplication1jsonSchema,
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({ response: z.object({}) })

export const postV2WebhooksWebhookIdTestHandler = defineHandler({
  response: z.object({
    data: z.object({
      id: z.string().meta({ examples: ['asdLZtadYvn4mBZmm'] }),
      userId: z.string().meta({ examples: ['wRsJZtadYvn4mBZmm'] }),
      webhookId: z.string().meta({ examples: ['asdLZtadYvn4mBZmm'] }),
      createdAt: z.iso.datetime({ offset: true }).meta({ examples: ['2019-12-12T07:34:14.202Z'] }),
      status: z
        .enum(['ACTIVE', 'SUCCEEDED', 'FAILED'])
        .meta({
          description:
            'Status of the webhook dispatch indicating whether the HTTP request was successful.',
        }),
      eventType: z.lazy(
        () =>
          Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
      ),
      eventData: z
        .object({
          actorId: z.string().meta({ examples: ['vvE7iMKuMc5qTHHsR'] }),
          actorRunId: z
            .string()
            .meta({ examples: ['JgwXN9BdwxGcu9MMF'] })
            .exactOptional(),
          actorBuildId: z
            .string()
            .meta({ examples: ['HG7ML7M8z78YcAPEB'] })
            .exactOptional(),
          actorTaskId: z
            .string()
            .nullable()
            .meta({ examples: ['zRLp8SDOZz2NyLg7K'] })
            .exactOptional(),
        })
        .nullable()
        .exactOptional(),
      webhook: z
        .union([
          z
            .object({
              _id: z
                .string()
                .meta({
                  description: 'ID of the webhook. The API returns it under `_id`, not `id`.',
                  examples: ['YiKoxjkaS9gjGTqhF'],
                })
                .exactOptional(),
              actionType: z
                .string()
                .meta({ examples: ['HTTP_REQUEST'] })
                .exactOptional(),
              condition: z
                .lazy(
                  () =>
                    Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
                )
                .exactOptional(),
              requestUrl: z
                .url()
                .nullable()
                .meta({
                  description:
                    'URL of the HTTP request sent by the webhook. It is `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                  examples: ['https://example.com/webhook'],
                })
                .exactOptional(),
              isAdHoc: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              isApifyIntegration: z
                .boolean()
                .nullable()
                .meta({ examples: [false] })
                .exactOptional(),
              slackMessage: z
                .lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesSlackMessage,
                )
                .exactOptional(),
              googleMail: z
                .lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleMail,
                )
                .exactOptional(),
              googleDrive: z
                .lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrive,
                )
                .exactOptional(),
              githubIssue: z
                .lazy(
                  () =>
                    Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGithubIssue,
                )
                .exactOptional(),
            })
            .meta({ description: 'A summary of the webhook that triggered this dispatch.' }),
          z.null(),
        ])
        .exactOptional(),
      calls: z
        .array(
          z.object({
            startedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ examples: ['2019-12-12T07:34:14.202Z'] })
              .exactOptional(),
            finishedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ examples: ['2019-12-12T07:34:14.202Z'] })
              .exactOptional(),
            errorMessage: z
              .string()
              .nullable()
              .meta({ examples: ['Cannot send request'] })
              .exactOptional(),
            responseStatus: z
              .int()
              .nullable()
              .meta({ examples: [200] })
              .exactOptional(),
            responseBody: z
              .string()
              .nullable()
              .meta({ examples: ['{"foo": "bar"}'] })
              .exactOptional(),
            debugPostMessage: z
              .looseObject({})
              .meta({
                description:
                  'Response of the Slack `chat.postMessage` call. Present only for successful calls of `SLACK_MESSAGE` webhooks.',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  }),
})

export const getV2WebhooksWebhookIdDispatchesHandler = defineHandler({
  response: Paths1v21webhookDispatchesGetResponses200ContentApplication1jsonSchema,
})

export const getV2WebhookDispatchesHandler = defineHandler({
  response: z.object({
    data: z.intersection(
      z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      z.object({
        items: z.array(
          z.lazy(
            () =>
              Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchemaPropertiesData,
          ),
        ),
      }),
    ),
  }),
})

export const getV2WebhookDispatchesDispatchIdHandler = defineHandler({
  param: z.object({ dispatchId: z.string().meta({ examples: ['Zib4xbZsmvZeK55ua'] }) }),
  response: Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchema,
})

export const getV2SchedulesHandler = defineHandler({
  response: z.object({
    data: z.intersection(
      z.lazy(
        () =>
          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
      ),
      z.object({
        items: z.array(
          z.intersection(
            z.lazy(
              () =>
                Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf0,
            ),
            z.object({
              title: z.string().nullable().exactOptional(),
              notifications: z
                .lazy(
                  () =>
                    Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesNotifications,
                )
                .exactOptional(),
              integrationTracking: z
                .lazy(
                  () =>
                    Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesIntegrationTracking,
                )
                .meta({
                  description:
                    'Present only when the schedule was created by a third-party integration.',
                })
                .exactOptional(),
              actions: z
                .array(
                  z.discriminatedUnion('type', [
                    z.object({
                      id: z.string().meta({ examples: ['ZReCs7hkdieq8ZUki'] }),
                      type: z.literal('RUN_ACTOR'),
                      actorId: z.string().meta({ examples: ['HKhKmiCMrDgu9eXeE'] }),
                    }),
                    z.object({
                      id: z.string().meta({ examples: ['ZReCs7hkdieq8ZUki'] }),
                      type: z.literal('RUN_ACTOR_TASK'),
                      actorTaskId: z.string().meta({ examples: ['HKhKmiCMrDgu9eXeE'] }),
                    }),
                  ]),
                )
                .meta({ description: '' }),
            }),
          ),
        ),
      }),
    ),
  }),
})

export const postV2SchedulesHandler = defineHandler({
  json: z.object({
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
  response: z.object({
    data: z.intersection(
      z.object({
        id: z.string().meta({ examples: ['asdLZtadYvn4mBZmm'] }),
        userId: z.string().meta({ examples: ['wRsJZtadYvn4mBZmm'] }),
        name: z.string().meta({ examples: ['my-schedule'] }),
        cronExpression: z.string().meta({ examples: ['* * * * *'] }),
        timezone: z.string().meta({ examples: ['UTC'] }),
        isEnabled: z.boolean().meta({ examples: [true] }),
        isExclusive: z.boolean().meta({ examples: [true] }),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2019-12-12T07:34:14.202Z'] }),
        modifiedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2019-12-20T06:33:11.202Z'] }),
        nextRunAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2019-04-12T07:34:10.202Z'] })
          .exactOptional(),
        lastRunAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2019-04-12T07:33:10.202Z'] })
          .exactOptional(),
      }),
      z.object({
        description: z
          .string()
          .nullable()
          .meta({ examples: ['Schedule of actor ...'] })
          .exactOptional(),
        title: z.string().nullable().exactOptional(),
        notifications: z
          .lazy(
            () =>
              Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesNotifications,
          )
          .exactOptional(),
        uiState: z
          .object({
            version: z
              .int()
              .meta({ description: 'Version of the editor state format.', examples: [1] })
              .exactOptional(),
            data: z
              .looseObject({
                cronExpression: z
                  .string()
                  .meta({ examples: ['0 8 * * *'] })
                  .exactOptional(),
                timezone: z
                  .string()
                  .meta({ examples: ['UTC'] })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Editor form values, such as the frequency settings the cron expression was built from.',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              "State of the schedule editor in Apify Console. It's removed when an API update changes `cronExpression` or `timezone`, after which it is `null`.",
          })
          .exactOptional(),
        integrationTracking: z
          .object({
            platform: z
              .string()
              .nullable()
              .meta({ description: 'Name of the integration platform.', examples: ['zapier'] })
              .exactOptional(),
            appId: z
              .string()
              .nullable()
              .meta({ description: 'ID of the integration app.' })
              .exactOptional(),
            isAiTool: z
              .boolean()
              .meta({
                description: 'Whether the resource was created by an AI tool.',
                examples: [false],
              })
              .exactOptional(),
          })
          .meta({
            description: 'Present only when the schedule was created by a third-party integration.',
          })
          .exactOptional(),
        actions: z
          .array(
            z.discriminatedUnion('type', [
              z.object({
                id: z.string().meta({ examples: ['c6KfSgoQzFhMk3etc'] }),
                type: z.literal('RUN_ACTOR'),
                actorId: z.string().meta({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                runInput: z
                  .union([
                    z.lazy(
                      () =>
                        Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesActionsItemsOneOf0PropertiesRunInputAnyOf0,
                    ),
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
                id: z.string().meta({ examples: ['c6KfSgoQzFhMk3etc'] }),
                type: z.literal('RUN_ACTOR_TASK'),
                actorTaskId: z.string().meta({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                input: z.union([z.object({}), z.null()]).exactOptional(),
              }),
            ]),
          )
          .meta({ description: '' }),
      }),
    ),
  }),
})

export const getV2SchedulesScheduleIdHandler = defineHandler({
  param: z.object({ scheduleId: z.string().meta({ examples: ['asdLZtadYvn4mBZmm'] }) }),
  response: Paths1v21schedulesPostResponses201ContentApplication1jsonSchema,
})

export const putV2SchedulesScheduleIdHandler = defineHandler({
  json: Paths1v21schedulesPostRequestBodyContentApplication1jsonSchema,
  response: Paths1v21schedulesPostResponses201ContentApplication1jsonSchema,
})

export const deleteV2SchedulesScheduleIdHandler = defineHandler({
  response: z.object({}).meta({ examples: [{}] }),
})

export const postV2SchedulesScheduleIdInvokeHandler = defineHandler({ response: z.object({}) })

export const getV2SchedulesScheduleIdLogHandler = defineHandler({
  response: z.object({
    data: z
      .array(
        z.object({
          message: z.string().meta({ examples: ['Schedule invoked'] }),
          level: z.string().meta({ examples: ['INFO'] }),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ examples: ['2019-03-26T12:28:00.370Z'] }),
        }),
      )
      .meta({ description: '' }),
  }),
})

export const getV2StoreHandler = defineHandler({
  query: z.object({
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
  response: z
    .object({
      data: z.intersection(
        z.lazy(
          () =>
            Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
        ),
        z.object({
          items: z.array(
            z.object({
              id: z.string().meta({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
              title: z.string().meta({ examples: ['My Public Actor'] }),
              name: z.string().meta({ examples: ['my-public-actor'] }),
              username: z.string().meta({ examples: ['jane35'] }),
              userFullName: z
                .string()
                .nullable()
                .meta({ examples: ['Jane H. Doe'] })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({ examples: ['My public actor!'] })
                .exactOptional(),
              categories: z
                .array(z.string())
                .nullable()
                .meta({ examples: [['AI_AND_ML', 'GENERATE_LEADS']] })
                .exactOptional(),
              notice: z
                .lazy(
                  () =>
                    Paths1v21actorsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesNotice,
                )
                .exactOptional(),
              pictureUrl: z
                .string()
                .nullable()
                .meta({ examples: ['https://...'] })
                .exactOptional(),
              userPictureUrl: z
                .url()
                .nullable()
                .meta({ examples: ['https://...'] })
                .exactOptional(),
              url: z
                .url()
                .nullable()
                .meta({ examples: ['https://...'] })
                .exactOptional(),
              stats: z
                .object({
                  totalUsers: z
                    .int()
                    .meta({
                      description: 'The total number of Actor users, including its owner.',
                      examples: [6],
                    }),
                  totalRuns: z
                    .int()
                    .meta({ description: 'The total number of runs of the Actor.', examples: [16] })
                    .exactOptional(),
                  totalUsers7Days: z
                    .int()
                    .meta({
                      description: 'The number of active users of the Actor in the last 7 days.',
                      examples: [2],
                    })
                    .exactOptional(),
                  totalUsers30Days: z
                    .int()
                    .meta({
                      description: 'The number of active users of the Actor in the last 30 days.',
                      examples: [6],
                    })
                    .exactOptional(),
                  totalUsers90Days: z
                    .int()
                    .meta({
                      description: 'The number of active users of the Actor in the last 90 days.',
                      examples: [6],
                    })
                    .exactOptional(),
                  actorReviewRating: z
                    .number()
                    .meta({
                      description: 'The average rating of the Actor in Apify Store.',
                      examples: [4.7],
                    }),
                  actorReviewCount: z
                    .int()
                    .meta({
                      description: 'The number of reviews the Actor has received in Apify Store.',
                      examples: [69],
                    }),
                })
                .meta({
                  description:
                    'Actor usage statistics and Apify Store metrics returned by the Store endpoint.',
                }),
              currentPricingInfo: z
                .object({
                  pricingModel: z.string().meta({ examples: ['FREE'] }),
                  apifyMarginPercentage: z
                    .number()
                    .meta({
                      description:
                        "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                      examples: [0.2],
                    })
                    .exactOptional(),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ examples: ['2023-01-01T00:00:00.000Z'] })
                    .exactOptional(),
                  startedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ examples: ['2023-01-01T00:00:00.000Z'] })
                    .exactOptional(),
                  notifiedAboutChangeAt: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ examples: [null] })
                    .exactOptional(),
                  notifiedAboutFutureChangeAt: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ examples: [null] })
                    .exactOptional(),
                  isPriceChangeNotificationSuppressed: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  forceContainsSignificantPriceChange: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  isPPEPlatformUsagePaidByUser: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  reasonForChange: z
                    .string()
                    .nullable()
                    .meta({ examples: [null] })
                    .exactOptional(),
                  minimalMaxTotalChargeUsd: z
                    .number()
                    .nullable()
                    .meta({ examples: [0.5] })
                    .exactOptional(),
                  pricingPerEvent: z
                    .looseObject({})
                    .nullable()
                    .meta({
                      description: 'Per-event pricing configuration for pay-per-event Actors.',
                    })
                    .exactOptional(),
                  pricePerUnitUsd: z
                    .number()
                    .meta({
                      description:
                        'Price per unit in USD. Present only for `FLAT_PRICE_PER_MONTH` and non-tiered `PRICE_PER_DATASET_ITEM` pricing.',
                      examples: [5],
                    })
                    .exactOptional(),
                  trialMinutes: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'Length of the free trial in minutes. Present only for `FLAT_PRICE_PER_MONTH` pricing.',
                      examples: [1440],
                    })
                    .exactOptional(),
                  unitName: z
                    .string()
                    .meta({
                      description:
                        'Name of the charged unit. Present only for `PRICE_PER_DATASET_ITEM` pricing.',
                      examples: ['result'],
                    })
                    .exactOptional(),
                  tieredPricing: z
                    .record(
                      z.string(),
                      z.object({ tieredPricePerUnitUsd: z.number().exactOptional() }),
                    )
                    .meta({
                      description:
                        'Price per unit for each pricing tier. Present only for tiered `PRICE_PER_DATASET_ITEM` pricing.',
                      examples: [{ FREE: { tieredPricePerUnitUsd: 0.005 } }],
                    })
                    .exactOptional(),
                  notifiedAboutRentalToPpePriceChangeAt: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ examples: [null] })
                    .exactOptional(),
                })
                .exactOptional(),
              isVerified: z
                .boolean()
                .meta({
                  description: "Whether the Actor's developer has a verified identity.",
                  examples: [false],
                })
                .exactOptional(),
              badge: z
                .string()
                .nullable()
                .meta({ examples: [null] })
                .exactOptional(),
              readmeSummary: z
                .string()
                .meta({ description: 'A brief, LLM-generated readme summary' })
                .exactOptional(),
              inputSchema: z
                .object({
                  type: z.string().meta({ examples: ['object'] }),
                  properties: z
                    .record(
                      z.string(),
                      z.object({ type: z.xor([z.string(), z.array(z.string())]).exactOptional() }),
                    )
                    .meta({
                      examples: [{ startUrls: { type: 'array' }, maxItems: { type: 'integer' } }],
                    }),
                  required: z
                    .array(z.string())
                    .meta({ examples: [['startUrls']] })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Compact input schema of the Actor's default build, with only property types and required properties. Returned only when `includeInputSchema=true` and the default build succeeded and defines input properties.",
                })
                .exactOptional(),
            }),
          ),
        }),
      ),
    })
    .meta({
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
})

export const getV2LogsBuildOrRunIdHandler = defineHandler({
  param: z.object({ buildOrRunId: z.string().meta({ examples: ['HG7ML7M8z78YcAPE'] }) }),
  query: z.object({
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
})

export const getV2UsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string().meta({ examples: ['HGzIk8z78YcAPEB'] }) }),
  response: z.union([
    z.object({
      data: z.object({
        username: z.string().meta({ examples: ['d7b9MDYsbtX5L7XAj'] }),
        profile: z
          .lazy(
            () =>
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesProfile,
          )
          .exactOptional(),
      }),
    }),
    z.lazy(() => Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0),
    z.lazy(() => Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1),
  ]),
})

export const getV2UsersMeHandler = defineHandler({
  response: z.union([
    z.object({
      data: z.object({
        id: z
          .string()
          .meta({ examples: ['YiKoxjkaS9gjGTqhF'] })
          .exactOptional(),
        username: z.string().meta({ examples: ['myusername'] }),
        profile: z
          .object({
            bio: z
              .string()
              .nullable()
              .meta({ examples: ['I started web scraping in 1985 using Altair BASIC.'] })
              .exactOptional(),
            readme: z
              .string()
              .nullable()
              .meta({
                description: "Markdown README shown on the user's public profile page.",
                examples: ['### Hello world 👋🏻\nI build web scrapers.'],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Jane Doe'] })
              .exactOptional(),
            pictureUrl: z
              .url()
              .nullable()
              .meta({ examples: ['https://apify.com/img/anonymous_user_picture.png'] })
              .exactOptional(),
            githubUsername: z
              .string()
              .nullable()
              .meta({ examples: ['torvalds.'] })
              .exactOptional(),
            websiteUrl: z
              .url()
              .nullable()
              .meta({ examples: ['http://www.example.com'] })
              .exactOptional(),
            twitterUsername: z
              .string()
              .nullable()
              .meta({ examples: ['@BillGates'] })
              .exactOptional(),
          })
          .exactOptional(),
        email: z
          .email()
          .nullable()
          .meta({
            description: 'Primary email of the user. It is `null` when the email is not verified.',
            examples: ['bob@example.com'],
          })
          .exactOptional(),
        proxy: z
          .object({
            password: z
              .string()
              .nullable()
              .meta({ examples: ['ad78knd9Jkjd86'] })
              .exactOptional(),
            groups: z.array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['Hsu2Sk8jPqxd3dNsB'] })
                  .exactOptional(),
                name: z.string().meta({ examples: ['Group1'] }),
                description: z
                  .string()
                  .nullable()
                  .meta({ examples: ['Group1 description'] }),
                availableCount: z
                  .int()
                  .meta({ examples: [10] })
                  .exactOptional(),
              }),
            ),
          })
          .meta({
            description: 'Proxy access info. Omitted when the user has no access to Apify Proxy.',
          })
          .exactOptional(),
        plan: z
          .object({
            id: z
              .string()
              .meta({ examples: ['Personal'] })
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Cost-effective plan for freelancers, developers and students.'] })
              .exactOptional(),
            isEnabled: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            monthlyBasePriceUsd: z
              .number()
              .meta({ examples: [49] })
              .exactOptional(),
            monthlyUsageCreditsUsd: z
              .number()
              .meta({ examples: [49] })
              .exactOptional(),
            usageDiscountPercent: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            enabledPlatformFeatures: z
              .array(z.string())
              .meta({ examples: [['ACTORS', 'STORAGE', 'PROXY_SERPS', 'SCHEDULER', 'WEBHOOKS']] })
              .exactOptional(),
            maxMonthlyUsageUsd: z
              .number()
              .meta({ examples: [9999] })
              .exactOptional(),
            maxActorMemoryGbytes: z
              .number()
              .meta({ examples: [32] })
              .exactOptional(),
            maxMonthlyActorComputeUnits: z
              .number()
              .meta({ examples: [1000] })
              .exactOptional(),
            maxMonthlyResidentialProxyGbytes: z
              .number()
              .meta({ examples: [10] })
              .exactOptional(),
            maxMonthlyProxySerps: z
              .int()
              .meta({ examples: [30000] })
              .exactOptional(),
            maxMonthlyExternalDataTransferGbytes: z
              .number()
              .meta({ examples: [1000] })
              .exactOptional(),
            maxActorCount: z
              .int()
              .meta({ examples: [100] })
              .exactOptional(),
            maxActorTaskCount: z
              .int()
              .meta({ examples: [1000] })
              .exactOptional(),
            dataRetentionDays: z
              .int()
              .meta({ examples: [14] })
              .exactOptional(),
            availableProxyGroups: z.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1PropertiesDataPropertiesPlanPropertiesAvailableProxyGroups,
            ),
            teamAccountSeatCount: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            supportLevel: z
              .string()
              .meta({ examples: ['COMMUNITY'] })
              .exactOptional(),
            availableAddOns: z
              .array(z.string())
              .meta({ examples: [[]] })
              .exactOptional(),
            tier: z
              .string()
              .meta({ examples: ['FREE'] })
              .exactOptional(),
            apiRateLimitBoosts: z
              .int()
              .meta({ examples: [0] })
              .exactOptional(),
            maxScheduleCount: z
              .int()
              .meta({ examples: [100] })
              .exactOptional(),
            maxConcurrentActorRuns: z
              .int()
              .meta({ examples: [25] })
              .exactOptional(),
            planPricing: z
              .looseObject({})
              .meta({ description: 'Pricing details for this plan.' })
              .exactOptional(),
            planVersion: z
              .number()
              .meta({ description: 'Version of the plan definition.', examples: [2] })
              .exactOptional(),
            legacyPlanId: z
              .string()
              .meta({
                description: 'ID of the legacy plan this plan was migrated from.',
                examples: ['STARTER'],
              })
              .exactOptional(),
            planTags: z
              .array(z.string())
              .meta({ examples: [[]] })
              .exactOptional(),
            overageThresholdUsd: z
              .number()
              .meta({
                description:
                  'Mid-cycle overage threshold above which the user is billed for the current-cycle overage.',
                examples: [500],
              })
              .exactOptional(),
            maxMonthlyUnblockerUnits: z
              .int()
              .meta({ examples: [1000000] })
              .exactOptional(),
            maxPublicActorTaskCount: z
              .int()
              .meta({ examples: [100] })
              .exactOptional(),
            maxPublicActorTaskCountPerActor: z
              .int()
              .meta({ examples: [10] })
              .exactOptional(),
            forceBillingInterval: z
              .string()
              .meta({
                description: 'If set, the plan can be subscribed only in this billing interval.',
                examples: ['ANNUAL'],
              })
              .exactOptional(),
            personalizedSupport: z
              .string()
              .nullable()
              .meta({
                description:
                  'Hours of personalized support with Apify engineers included in the plan, as `Nh/P`: `N` hours per period\n`P`, where `P` is `M` (monthly), `Q` (quarterly), `B` (every 6 months) or `A` (annually), for example `1h/M`.\n`null` or missing means the plan includes no personalized support.\n',
                examples: ['4h/M'],
              })
              .exactOptional(),
            monitoringLevel: z
              .literal('STANDARD')
              .nullable()
              .meta({
                description:
                  'Level of monitoring services included in the plan. `null` or missing means the plan includes no monitoring service.',
                examples: ['STANDARD'],
              })
              .exactOptional(),
            isPayingCustomer: z
              .boolean()
              .meta({
                description: 'Marks the user as a paying customer even without a subscription.',
                examples: [false],
              })
              .exactOptional(),
          })
          .exactOptional(),
        effectivePlatformFeatures: z
          .object({
            ACTORS: z.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            STORAGE: z.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            SCHEDULER: z.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            PROXY: z.object({
              isEnabled: z.boolean().meta({ examples: [true] }),
              disabledReason: z
                .string()
                .nullable()
                .meta({
                  examples: [
                    'The "Selected public Actors for developers" feature is not enabled for your account. Please upgrade your plan or contact support@apify.com',
                  ],
                }),
              disabledReasonType: z
                .string()
                .nullable()
                .meta({ examples: ['DISABLED'] }),
              isTrial: z.boolean().meta({ examples: [false] }),
              trialExpirationAt: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ examples: ['2025-01-01T14:00:00.000Z'] }),
            }),
            PROXY_EXTERNAL_ACCESS: z.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            PROXY_RESIDENTIAL: z.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            PROXY_SERPS: z.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            WEBHOOKS: z.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            ACTORS_PUBLIC_ALL: z.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
            ACTORS_PUBLIC_DEVELOPER: z.lazy(
              () =>
                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
            ),
          })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-11-29T14:48:29.381Z'] })
          .exactOptional(),
        isPaying: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        organizationOwnerUserId: z
          .string()
          .nullable()
          .meta({
            description:
              'ID of the user who owns the organization. Present only for organization accounts.',
            examples: ['wRsJZtadYvn4mBZmm'],
          })
          .exactOptional(),
      }),
    }),
    z.object({
      data: z
        .object({
          plan: z.object({
            availableProxyGroups: z
              .record(
                z.string(),
                z.int().meta({ description: 'The number of available proxies in this group.' }),
              )
              .meta({
                description:
                  'A dictionary mapping proxy group names to the number of available proxies in each group.\nThe keys are proxy group names (e.g., "RESIDENTIAL", "DATACENTER") and values are\nthe count of available proxies.\n',
                examples: [{ RESIDENTIAL: 1000, DATACENTER: 500, GOOGLE_SERP: 200 }],
              }),
          }),
          effectivePlatformFeatures: z.lazy(
            () =>
              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeatures,
          ),
          isPaying: z.boolean().meta({ examples: [true] }),
        })
        .meta({ description: 'Reduced user data with only the fields Apify Proxy reads.' }),
    }),
  ]),
})

export const getV2UsersMeUsageMonthlyHandler = defineHandler({
  query: z.object({
    date: z
      .string()
      .meta({ examples: ['2020-06-14'] })
      .exactOptional(),
  }),
  response: z.object({
    data: z.object({
      usageCycle: z.lazy(
        () =>
          Paths1v21users1me1limitsGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesMonthlyUsageCycle,
      ),
      monthlyServiceUsage: z
        .record(
          z.string(),
          z.object({
            quantity: z.number().meta({ examples: [2.784475] }),
            baseAmountUsd: z.number().meta({ examples: [0.69611875] }),
            baseUnitPriceUsd: z
              .number()
              .meta({ examples: [0.25] })
              .exactOptional(),
            amountAfterVolumeDiscountUsd: z
              .number()
              .meta({ examples: [0.69611875] })
              .exactOptional(),
            priceTiers: z
              .array(
                z.object({
                  quantityAbove: z.number().meta({ examples: [0] }),
                  discountPercent: z.number().meta({ examples: [100] }),
                  tierQuantity: z.number().meta({ examples: [0.39] }),
                  unitPriceUsd: z.number().meta({ examples: [0] }),
                  priceUsd: z.number().meta({ examples: [0] }),
                }),
              )
              .meta({ description: '' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'A map of usage item names (e.g., ACTOR_COMPUTE_UNITS) to their usage details.',
        }),
      dailyServiceUsages: z
        .array(
          z.object({
            date: z.iso.datetime({ offset: true }).meta({ examples: ['2022-10-02T00:00:00.000Z'] }),
            serviceUsage: z
              .record(
                z.string(),
                z.lazy(
                  () =>
                    Paths1v21users1me1usage1monthlyGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesMonthlyServiceUsageAdditionalProperties,
                ),
              )
              .meta({
                description: 'A map of service usage item names to their usage details.',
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
            totalUsageCreditsUsd: z.number().meta({ examples: [0.0474385791970591] }),
          }),
        )
        .meta({ description: '' }),
      totalUsageCreditsUsdBeforeVolumeDiscount: z.number().meta({ examples: [0.786143673840067] }),
      totalUsageCreditsUsdAfterVolumeDiscount: z.number().meta({ examples: [0.786143673840067] }),
    }),
  }),
})

export const getV2UsersMeLimitsHandler = defineHandler({
  response: z.object({
    data: z.object({
      monthlyUsageCycle: z.object({
        startAt: z.iso.datetime({ offset: true }).meta({ examples: ['2022-10-02T00:00:00.000Z'] }),
        endAt: z.iso.datetime({ offset: true }).meta({ examples: ['2022-11-01T23:59:59.999Z'] }),
      }),
      limits: z.object({
        maxMonthlyUsageUsd: z.number().meta({ examples: [300] }),
        maxMonthlyActorComputeUnits: z.number().meta({ examples: [1000] }),
        maxMonthlyExternalDataTransferGbytes: z.number().meta({ examples: [7] }),
        maxMonthlyProxySerps: z.int().meta({ examples: [50] }),
        maxMonthlyResidentialProxyGbytes: z.number().meta({ examples: [0.5] }),
        maxActorMemoryGbytes: z.number().meta({ examples: [16] }),
        maxActorCount: z.int().meta({ examples: [100] }),
        maxActorTaskCount: z.int().meta({ examples: [1000] }),
        maxConcurrentActorJobs: z.int().meta({ examples: [256] }),
        maxTeamAccountSeatCount: z.int().meta({ examples: [9] }),
        dataRetentionDays: z.int().meta({ examples: [90] }),
        maxScheduleCount: z
          .int()
          .meta({ examples: [100] })
          .exactOptional(),
        maxMonthlyUnblockerUnits: z
          .number()
          .meta({ examples: [1000000] })
          .exactOptional(),
      }),
      current: z.object({
        monthlyUsageUsd: z.number().meta({ examples: [43] }),
        monthlyActorComputeUnits: z.number().meta({ examples: [500.784475] }),
        monthlyExternalDataTransferGbytes: z.number().meta({ examples: [3.00861903931946] }),
        monthlyProxySerps: z.int().meta({ examples: [34] }),
        monthlyResidentialProxyGbytes: z.number().meta({ examples: [0.4] }),
        actorMemoryGbytes: z.number().meta({ examples: [8] }),
        actorCount: z.int().meta({ examples: [31] }),
        actorTaskCount: z.int().meta({ examples: [130] }),
        activeActorJobCount: z.int().meta({ examples: [0] }),
        teamAccountSeatCount: z.int().meta({ examples: [5] }),
        scheduleCount: z
          .int()
          .meta({ examples: [77] })
          .exactOptional(),
        monthlyUnblockerUnits: z
          .number()
          .meta({ examples: [1520] })
          .exactOptional(),
      }),
    }),
  }),
})

export const putV2UsersMeLimitsHandler = defineHandler({
  json: z.object({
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
  response: z.object({}),
})

export const getV2UsersUserIdUsageMonthlyHandler = defineHandler({
  param: z.object({ userId: z.string().meta({ examples: ['HGzIk8z78YcAPEB'] }) }),
  query: z.object({
    date: z
      .string()
      .meta({ examples: ['2020-06-14'] })
      .exactOptional(),
  }),
  response: Paths1v21users1me1usage1monthlyGetResponses200ContentApplication1jsonSchema,
})

export const getV2UsersUserIdLimitsHandler = defineHandler({
  param: z.object({ userId: z.string().meta({ examples: ['HGzIk8z78YcAPEB'] }) }),
  response: Paths1v21users1me1limitsGetResponses200ContentApplication1jsonSchema,
})

export const putV2UsersUserIdLimitsHandler = defineHandler({
  param: z.object({ userId: z.string().meta({ examples: ['HGzIk8z78YcAPEB'] }) }),
  json: Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema,
  response: z.object({}),
})

export const getV2IntegrationsGitHandler = defineHandler({
  response: z.object({
    data: z.array(
      z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The provider ID to use in the `providerId` path parameter: `github-app` for the GitHub App, or the ID of a\nconnected GitLab or Bitbucket integration.\n',
              examples: ['github-app'],
            }),
          provider: z.enum(['github', 'gitlab', 'bitbucket']).meta({ examples: ['github'] }),
          workspaces: z
            .array(
              z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The workspace identifier to pass as `workspace` when creating a repository: the account or organization login\non GitHub, the numeric namespace ID on GitLab, or the workspace slug on Bitbucket.\n',
                      examples: ['janedoe'],
                    }),
                  label: z.string().meta({ examples: ['janedoe'] }),
                })
                .meta({
                  description:
                    'A place the user can create a repository in, such as their own account or an organization, group or workspace they can access.',
                }),
            )
            .meta({
              description:
                'The workspaces the account can create a repository in. Empty if listing them failed.',
            }),
          addWorkspaceUrl: z
            .string()
            .meta({
              description:
                'URL where the user can install the GitHub App on another account or organization. Only for the GitHub App.',
              examples: ['https://github.com/apps/apify/installations/new'],
            })
            .exactOptional(),
        })
        .meta({
          description: 'A connected git provider account the user can create repositories through.',
        }),
    ),
  }),
})

export const postV2IntegrationsGitProviderIdCreateRepoHandler = defineHandler({
  param: z.object({ providerId: z.string().meta({ examples: ['github-app'] }) }),
  json: z.object({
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
  response: z.object({
    data: z
      .object({
        sshUrl: z.string().meta({ examples: ['git@github.com:janedoe/my-actor.git'] }),
        httpsUrl: z.string().meta({ examples: ['https://github.com/janedoe/my-actor.git'] }),
        htmlUrl: z.string().meta({ examples: ['https://github.com/janedoe/my-actor'] }),
      })
      .meta({ description: 'URLs of a newly created repository.' }),
  }),
})

export const postV2IntegrationsGitProviderIdRegisterDeploymentKeyHandler = defineHandler({
  param: z.object({ providerId: z.string().meta({ examples: ['github-app'] }) }),
  json: z.object({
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
  response: z.object({
    data: z.object({
      repoName: z
        .string()
        .meta({
          description: 'The normalized URL of the repository the key is registered on.',
          examples: ['https://github.com/janedoe/my-actor'],
        }),
    }),
  }),
})

export const getV2BrowserInfoHandler = defineHandler({})

export const putV2BrowserInfoHandler = defineHandler({})

export const postV2BrowserInfoHandler = defineHandler({})

export const deleteV2BrowserInfoHandler = defineHandler({})

export const postV2ToolsEncodeAndSignHandler = defineHandler({
  json: z.object({}),
  response: z.object({
    data: z.object({
      encoded: z.string().meta({ examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='] }),
    }),
  }),
})

export const postV2ToolsDecodeAndVerifyHandler = defineHandler({
  json: z.object({
    encoded: z.string().meta({ examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='] }),
  }),
  response: z.object({
    data: z.object({
      decoded: z.any().meta({ description: 'The original object that was encoded.' }),
      encodedByUserId: z
        .string()
        .nullable()
        .meta({ examples: ['wRwJZtadYvn4mBZmm'] }),
      isVerifiedUser: z.boolean().meta({ examples: [false] }),
    }),
  }),
})
