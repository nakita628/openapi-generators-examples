import { t, type UnwrapSchema } from 'elysia'

export const V2Model = {
  actors_getQuery: t.Object({
    my: t.Optional(t.Boolean({ example: true })),
    offset: t.Optional(t.Number({ format: 'double', example: 0 })),
    limit: t.Optional(t.Number({ format: 'double', example: 1000 })),
    sortBy: t.Optional(
      t.UnionEnum(['createdAt', 'stats.lastRunStartedAt'], {
        example: 'createdAt',
        default: undefined,
      }),
    ),
  }),
  actors_getResponse200: t.Object(
    {
      data: t.Intersect(
        [
          t.Unknown(),
          t.Object({
            items: t.Array(
              t.Object(
                {
                  id: t.String({ examples: ['br9CKmk457'] }),
                  createdAt: t.Date({ examples: ['2019-10-29T07:34:24.202Z'] }),
                  modifiedAt: t.Date({ examples: ['2019-10-30T07:34:24.202Z'] }),
                  name: t.String({ examples: ['MyAct'] }),
                  username: t.String({ examples: ['janedoe'] }),
                  title: t.Optional(t.String({ examples: ['Hello World Example'] })),
                  stats: t.Optional(t.Union([t.Unknown(), t.Null()])),
                },
                { title: 'ActorListItem' },
              ),
            ),
          }),
        ],
        { title: 'ListOfActors' },
      ),
    },
    { title: 'ListOfActorsResponse' },
  ),
  actors_getResponse403: t.Unknown(),
  actors_postBody: t.Object(
    {
      name: t.Optional(
        t.Union([
          t.String({
            examples: ['instagram-scraper'],
            description:
              "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
          }),
          t.Null(),
        ]),
      ),
      description: t.Optional(
        t.Union([
          t.String({
            examples: ['This scraper extracts posts and comments from Instagram.'],
            description: 'Short description of the Actor, displayed in Apify Store and Console.',
          }),
          t.Null(),
        ]),
      ),
      title: t.Optional(
        t.Union([
          t.String({
            examples: ['Instagram scraper'],
            description:
              "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
          }),
          t.Null(),
        ]),
      ),
      isPublic: t.Optional(
        t.Boolean({
          examples: [false],
          description:
            'Whether the Actor is available to users in Apify Store. A new Actor is always private. To publish it, build it first, then update it with `isPublic` set to `true`.',
        }),
      ),
      actorPermissionLevel: t.Optional(
        t.UnionEnum(['LIMITED_PERMISSIONS', 'FULL_PERMISSIONS'], {
          examples: ['LIMITED_PERMISSIONS'],
          description:
            'Determines the permission level that the Actor requires to run. For details, see [Actor permissions](https://docs.apify.com/platform/actors/development/permissions).\n',
          default: undefined,
        }),
      ),
      seoTitle: t.Optional(
        t.Union([
          t.String({
            examples: ['Free Instagram scraper'],
            description:
              "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
          }),
          t.Null(),
        ]),
      ),
      seoDescription: t.Optional(
        t.Union([
          t.String({
            examples: ['The best scraper for Instagram'],
            description:
              'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
          }),
          t.Null(),
        ]),
      ),
      restartOnError: t.Optional(t.Boolean({ examples: [false], deprecated: true })),
      versions: t.Optional(
        t.Array(t.Unknown(), {
          minItems: 1,
          description:
            "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
        }),
      ),
      categories: t.Optional(
        t.Union([
          t.Array(t.String(), {
            examples: [['SOCIAL_MEDIA']],
            description:
              "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
          }),
          t.Null(),
        ]),
      ),
      defaultRunOptions: t.Optional(
        t.Object(
          {
            build: t.Optional(
              t.String({
                examples: ['latest'],
                description: 'Which build to run. Either a build tag or a version number.',
              }),
            ),
            timeoutSecs: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                examples: [3600],
                description: 'Timeout in seconds. 0 if no timeout.',
              }),
            ),
            memoryMbytes: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                examples: [2048],
                description: 'In MB, the amount of memory allocated to the run.',
              }),
            ),
            restartOnError: t.Optional(
              t.Union([
                t.Boolean({
                  examples: [false],
                  description: 'Whether to automatically restart the run if it fails.',
                }),
                t.Null(),
              ]),
            ),
            maxItems: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Maximum number of items the run might produce.',
                }),
                t.Null(),
              ]),
            ),
            maxTotalChargeUsd: t.Optional(
              t.Union([
                t.Number({
                  examples: [5],
                  description:
                    'Maximum cost in USD that a pay-per-event run can charge to the user.',
                }),
                t.Null(),
              ]),
            ),
            isMaxTotalChargeUsdSetByUser: t.Optional(
              t.Union([
                t.Boolean({
                  description: 'Whether `maxTotalChargeUsd` was set explicitly by the user.',
                }),
                t.Null(),
              ]),
            ),
            forcePermissionLevel: t.Optional(t.Union([t.Unknown(), t.Null()])),
          },
          {
            title: 'DefaultRunOptions',
            description:
              'The default settings applied to an Actor run. Can be overridden elsewhere.',
          },
        ),
      ),
      actorStandby: t.Optional(
        t.Union(
          [
            t.Object(
              {
                isEnabled: t.Optional(
                  t.Union([
                    t.Boolean({ description: 'Whether standby mode is enabled for the Actor.' }),
                    t.Null(),
                  ]),
                ),
                desiredRequestsPerActorRun: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Target number of concurrent HTTP requests a single run is configured to handle.',
                    }),
                    t.Null(),
                  ]),
                ),
                maxRequestsPerActorRun: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Maximum number of concurrent HTTP requests that can be routed to a single run.',
                    }),
                    t.Null(),
                  ]),
                ),
                idleTimeoutSecs: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "In seconds, how long a run can stay idle without incoming requests before it's terminated.",
                    }),
                    t.Null(),
                  ]),
                ),
                build: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Which build to run in standby mode. Either a build tag or a version number.',
                    }),
                    t.Null(),
                  ]),
                ),
                memoryMbytes: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'In MB, the amount of memory allocated to the run.',
                    }),
                    t.Null(),
                  ]),
                ),
                disableStandbyFieldsOverride: t.Optional(
                  t.Union([
                    t.Boolean({
                      description:
                        'If `true`, prevents the standby mode configuration from being overridden elsewhere.',
                    }),
                    t.Null(),
                  ]),
                ),
                shouldPassActorInput: t.Optional(
                  t.Union([
                    t.Boolean({
                      description:
                        "Whether to pass the Actor's input to the standby run. If `false`, the standby runs start with no input.",
                    }),
                    t.Null(),
                  ]),
                ),
                tenancy: t.Optional(
                  t.Union([
                    t.Union([t.Literal('SINGLE_TENANT'), t.Literal('MULTI_TENANT'), t.Null()], {
                      examples: ['SINGLE_TENANT'],
                      description:
                        'Whether each user gets their own standby runs (`SINGLE_TENANT`) or runs are shared across users (`MULTI_TENANT`).',
                    }),
                    t.Null(),
                  ]),
                ),
                isConsoleAuthEnabled: t.Optional(
                  t.Union([
                    t.Boolean({
                      description:
                        "Whether standby requests can be authenticated with an Apify Console session.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                    }),
                    t.Null(),
                  ]),
                ),
                isTokenlessEnabled: t.Optional(
                  t.Union([
                    t.Boolean({
                      description:
                        "Whether standby requests can be made without an API token.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { title: 'ActorStandby' },
            ),
            t.Null(),
          ],
          {
            description:
              "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
          },
        ),
      ),
      exampleRunInput: t.Optional(
        t.Union(
          [
            t.Object(
              {
                body: t.Optional(
                  t.String({
                    example: '{ "helloWorld": 123 }',
                    description: 'Sample input, serialized as a string.',
                  }),
                ),
                contentType: t.Optional(
                  t.String({
                    examples: ['application/json; charset=utf-8'],
                    description: 'MIME type of `body`.',
                  }),
                ),
              },
              { title: 'ExampleRunInput' },
            ),
            t.Null(),
          ],
          {
            description:
              'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
          },
        ),
      ),
      isDeprecated: t.Optional(
        t.Union([t.Boolean({ description: 'Whether the Actor is deprecated.' }), t.Null()]),
      ),
    },
    { title: 'CreateActorRequest' },
  ),
  actors_postResponse201: t.Object(
    {
      data: t.Object(
        {
          id: t.String({ examples: ['zdc3Pyhyz3m8vjDeM'], description: 'The ID of the Actor.' }),
          userId: t.String({
            examples: ['wRsJZtadYvn4mBZmm'],
            description: 'The ID of the user who owns the Actor.',
          }),
          name: t.String({
            examples: ['google-search-extractor'],
            description: 'The name of the Actor.',
          }),
          username: t.String({
            examples: ['compass'],
            description: 'The username of the Actor owner.',
          }),
          description: t.Optional(
            t.Union([
              t.String({
                examples: ['Extract data from hundreds of places fast.'],
                description:
                  'Short description of the Actor, displayed in Apify Store and Console.',
              }),
              t.Null(),
            ]),
          ),
          restartOnError: t.Optional(
            t.Union([t.Boolean({ examples: [false], deprecated: true }), t.Null()]),
          ),
          isPublic: t.Boolean({
            examples: [false],
            description: 'Whether the Actor is available to users in Apify Store.',
          }),
          actorPermissionLevel: t.Optional(t.Unknown()),
          createdAt: t.Date({
            examples: ['2019-07-08T11:27:57.401Z'],
            description: 'The date and time the Actor was created. Follows the ISO 8601 format.',
          }),
          modifiedAt: t.Date({
            examples: ['2019-07-08T14:01:05.546Z'],
            description:
              'The date and time the Actor was last modified. Follows the ISO 8601 format.',
          }),
          stats: t.Object(
            {
              totalBuilds: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  examples: [9],
                  description: 'The total number of builds of the Actor.',
                }),
              ),
              totalRuns: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  examples: [16],
                  description: 'The total number of runs of the Actor.',
                }),
              ),
              totalUsers: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  examples: [6],
                  description: 'The total number of Actor users, including its owner.',
                }),
              ),
              totalUsers7Days: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  examples: [2],
                  description: 'The number of active users of the Actor in the last 7 days.',
                }),
              ),
              totalUsers30Days: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  examples: [6],
                  description: 'The number of active users of the Actor in the last 30 days.',
                }),
              ),
              totalUsers90Days: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  examples: [6],
                  description: 'The number of active users of the Actor in the last 90 days.',
                }),
              ),
              totalMetamorphs: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  examples: [2],
                  description:
                    'The total number of times a run of another Actor was [metamorphed](https://docs.apify.com/platform/actors/development/programming-interface/metamorph) into this Actor.',
                }),
              ),
              lastRunStartedAt: t.Optional(
                t.Date({
                  examples: ['2019-07-08T14:01:05.546Z'],
                  description: 'The date and time the most recent run of the Actor started.',
                }),
              ),
              actorReviewCount: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  examples: [69],
                  description: 'The number of reviews the Actor has received in Apify Store.',
                }),
              ),
              actorReviewRating: t.Optional(
                t.Number({
                  examples: [4.7],
                  description: 'The average rating of the Actor in Apify Store.',
                }),
              ),
              bookmarkCount: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  examples: [1269],
                  description: 'The number of users who bookmarked the Actor in Apify Store.',
                }),
              ),
              publicActorRunStats30Days: t.Optional(
                t.Object(
                  {
                    ABORTED: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        examples: [2542],
                        description: 'The number of runs that were aborted.',
                      }),
                    ),
                    FAILED: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        examples: [1234],
                        description: 'The number of runs that failed.',
                      }),
                    ),
                    SUCCEEDED: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        examples: [732805],
                        description: 'The number of runs that succeeded.',
                      }),
                    ),
                    'TIMED-OUT': t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        examples: [12556],
                        description: 'The number of runs that timed out.',
                      }),
                    ),
                    TOTAL: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        examples: [749137],
                        description: 'The total number of runs.',
                      }),
                    ),
                  },
                  {
                    description:
                      "Run status counts from the last 30 days. Only for public Actors.\nExcludes runs started by the Actor's owner.\n",
                  },
                ),
              ),
            },
            {
              title: 'ActorStats',
              description: 'Usage statistics and Apify Store metrics for the Actor.',
            },
          ),
          versions: t.Array(t.Unknown(), {
            description:
              "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
          }),
          pricingInfos: t.Optional(
            t.Array(t.Unknown(), {
              description: "The Actor's pricing records, including past ones.",
            }),
          ),
          defaultRunOptions: t.Unknown(),
          exampleRunInput: t.Optional(t.Union([t.Unknown(), t.Null()])),
          isDeprecated: t.Optional(
            t.Union([
              t.Boolean({ examples: [false], description: 'Whether the Actor is deprecated.' }),
              t.Null(),
            ]),
          ),
          deploymentKey: t.Optional(
            t.String({
              examples: ['ssh-rsa AAAA ...'],
              description:
                "The Actor's public SSH key, used as a deployment key for private Git repositories. Returned only by the get Actor endpoint.",
            }),
          ),
          title: t.Optional(
            t.Union([
              t.String({
                examples: ['Google Search Extractor'],
                description:
                  'Human-readable name of the Actor, displayed in Apify Store and Console.',
              }),
              t.Null(),
            ]),
          ),
          taggedBuilds: t.Optional(
            t.Union([
              t.Record(
                t.String(),
                t.Union([
                  t.Object(
                    {
                      buildId: t.Optional(
                        t.String({
                          examples: ['z2EryhbfhgSyqj6Hn'],
                          description: 'The ID of the build associated with this tag.',
                        }),
                      ),
                      buildNumber: t.Optional(
                        t.Union([
                          t.String({
                            pattern:
                              '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])(\\.[1-9][0-9]{0,4})$',
                            examples: ['0.0.2'],
                            description:
                              'The build number/version string. Can be `null` for legacy builds that lack a valid build number.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      buildNumberInt: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          examples: [42],
                          description: 'The build number encoded as a single integer.',
                        }),
                      ),
                      finishedAt: t.Optional(
                        t.Union([
                          t.Date({
                            examples: ['2019-06-10T11:15:49.286Z'],
                            description: 'The timestamp when the build finished.',
                          }),
                          t.Null(),
                        ]),
                      ),
                    },
                    { title: 'TaggedBuildInfo', description: 'Information about a tagged build.' },
                  ),
                  t.Null(),
                ]),
                {
                  example: {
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
                  title: 'TaggedBuilds',
                  description:
                    'A dictionary mapping build tag names (e.g., "latest", "beta") to their build information.',
                },
              ),
              t.Null(),
            ]),
          ),
          actorStandby: t.Optional(t.Union([t.Unknown(), t.Null()])),
          readmeSummary: t.Optional(
            t.String({
              description:
                "An AI-generated Markdown summary of the Actor's README, optimized for search and AI agents. Contains an overview and a list of use cases. Generated only for public Actors.",
            }),
          ),
          seoTitle: t.Optional(
            t.Union([
              t.String({
                examples: ['Web Scraper'],
                description:
                  "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console.",
              }),
              t.Null(),
            ]),
          ),
          seoDescription: t.Optional(
            t.Union([
              t.String({
                examples: [
                  'Crawls websites using Chrome and extracts data from pages using JavaScript.',
                ],
                description:
                  'Description of the Actor to display by search engines such as Google.',
              }),
              t.Null(),
            ]),
          ),
          pictureUrl: t.Optional(
            t.Union([
              t.String({
                examples: [
                  'https://apify-image-uploads-prod.s3.amazonaws.com/.../actor-picture.png',
                ],
                description:
                  "URL of the Actor's icon, displayed on the Actor's page in Apify Store and Console.",
              }),
              t.Null(),
            ]),
          ),
          standbyUrl: t.Optional(
            t.Union([
              t.String({
                examples: ['https://jane35--my-actor.apify.actor'],
                description:
                  "URL for sending requests to the Actor in Standby mode.\n`null` if the Standby mode isn't enabled.\n",
              }),
              t.Null(),
            ]),
          ),
          notice: t.Optional(
            t.Union([
              t.Union(
                [
                  t.Literal('NONE'),
                  t.Literal('RESIDENTIAL_PROXY_REQUIRED'),
                  t.Literal('UNDER_MAINTENANCE'),
                  t.Null(),
                ],
                {
                  examples: ['UNDER_MAINTENANCE'],
                  title: 'ActorNotice',
                  description:
                    "A warning displayed on the Actor's page in Apify Store and Console. Can be set by the Actor's developer or automatically by Apify's quality checks.",
                },
              ),
              t.Null(),
            ]),
          ),
          categories: t.Optional(
            t.Union([
              t.Array(t.String(), {
                examples: [['DEVELOPER_TOOLS', 'OPEN_SOURCE']],
                description:
                  "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
              }),
              t.Null(),
            ]),
          ),
          isCritical: t.Optional(
            t.Boolean({
              examples: [false],
              description: 'Whether the Actor is maintained by Apify.',
            }),
          ),
          isGeneric: t.Optional(
            t.Boolean({
              examples: [false],
              description: 'Whether the Actor is intended for developers. Set by Apify.',
            }),
          ),
          isSourceCodeHidden: t.Optional(
            t.Boolean({
              examples: [true],
              description: "Whether the Actor's source files are hidden on its detail page.",
              default: true,
            }),
          ),
          hasNoDataset: t.Optional(
            t.Boolean({
              examples: [false],
              description: 'Whether the Actor stores results in a dataset. Set by Apify.',
            }),
          ),
        },
        { title: 'ActorResource' },
      ),
    },
    { title: 'ActorResponse', description: 'Response containing Actor data.' },
  ),
  actors_postResponse409: t.Unknown(),
  actors_postResponse413: t.Unknown(),
  actors_postResponse415: t.Unknown(),
  actor_getParams: t.Object({ actorId: t.String({ example: 'compass~google-maps-extractor' }) }),
  actor_getResponse200: t.Unknown(),
  actor_putBody: t.Object(
    {
      name: t.Optional(
        t.String({
          examples: ['instagram-scraper'],
          description:
            "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
        }),
      ),
      description: t.Optional(
        t.Union([
          t.String({
            examples: ['This scraper extracts posts and comments from Instagram.'],
            description: 'Short description of the Actor, displayed in Apify Store and Console.',
          }),
          t.Null(),
        ]),
      ),
      isPublic: t.Optional(
        t.Boolean({
          examples: [false],
          description:
            'Whether the Actor is available to users in Apify Store. If `false`, the Actor is private and only visible to you.',
        }),
      ),
      actorPermissionLevel: t.Optional(t.Unknown()),
      seoTitle: t.Optional(
        t.Union([
          t.String({
            examples: ['Free Instagram scraper'],
            description:
              "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
          }),
          t.Null(),
        ]),
      ),
      seoDescription: t.Optional(
        t.Union([
          t.String({
            examples: ['The best scraper for Instagram'],
            description:
              'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
          }),
          t.Null(),
        ]),
      ),
      title: t.Optional(
        t.Union([
          t.String({
            examples: ['Instagram scraper'],
            description:
              "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
          }),
          t.Null(),
        ]),
      ),
      restartOnError: t.Optional(t.Boolean({ examples: [false], deprecated: true })),
      versions: t.Optional(
        t.Array(t.Unknown(), {
          minItems: 1,
          description:
            "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
        }),
      ),
      pricingInfos: t.Optional(
        t.Array(
          t.Union(
            [
              t.Intersect(
                [
                  t.Object(
                    {
                      apifyMarginPercentage: t.Number({
                        examples: [0.2],
                        description:
                          "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                      }),
                      createdAt: t.Date({
                        description: 'When this pricing info record has been created',
                      }),
                      startedAt: t.Date({
                        description:
                          'Since when is this pricing info record effective for a given Actor',
                      }),
                      notifiedAboutFutureChangeAt: t.Optional(t.Union([t.Date(), t.Null()])),
                      notifiedAboutChangeAt: t.Optional(t.Union([t.Date(), t.Null()])),
                      notifiedAboutRentalToPpePriceChangeAt: t.Optional(
                        t.Union([t.Date(), t.Null()]),
                      ),
                      reasonForChange: t.Optional(t.Union([t.String(), t.Null()])),
                      isPriceChangeNotificationSuppressed: t.Optional(t.Boolean()),
                      forceContainsSignificantPriceChange: t.Optional(t.Boolean()),
                    },
                    { title: 'CommonActorPricingInfo' },
                  ),
                  t.Object({
                    pricingModel: t.Literal('PAY_PER_EVENT'),
                    pricingPerEvent: t.Object({
                      actorChargeEvents: t.Optional(
                        t.Record(
                          t.String(),
                          t.Object(
                            {
                              eventTitle: t.String({
                                description:
                                  'Human-readable title shown to users in the billing UI.',
                              }),
                              eventDescription: t.String({
                                description:
                                  'Human-readable description of what triggers this event.',
                              }),
                              eventPriceUsd: t.Optional(
                                t.Number({
                                  description:
                                    'Flat price per event in USD. Present only for non-tiered events. Mutually exclusive with `eventTieredPricingUsd`.\n',
                                }),
                              ),
                              eventTieredPricingUsd: t.Optional(
                                t.Record(
                                  t.String(),
                                  t.Object(
                                    {
                                      tieredEventPriceUsd: t.Number({
                                        description: 'Price per event in USD for this tier.',
                                      }),
                                    },
                                    {
                                      title: 'TieredPricingPerEventEntry',
                                      description: "A single tier's price-per-event entry.",
                                    },
                                  ),
                                  {
                                    title: 'TieredPricingPerEvent',
                                    description:
                                      "Tiered price-per-event pricing for a single charge event, keyed by subscription tier (e.g. `FREE`, `BRONZE`,\n`SILVER`, `GOLD`, `PLATINUM`, `DIAMOND`). The actual price applied is resolved from the user's tier.\n",
                                  },
                                ),
                              ),
                              isPrimaryEvent: t.Optional(
                                t.Union([
                                  t.Boolean({
                                    description:
                                      "Whether this event is the Actor's primary chargeable event.",
                                  }),
                                  t.Null(),
                                ]),
                              ),
                              isOneTimeEvent: t.Optional(
                                t.Union([
                                  t.Boolean({
                                    description:
                                      'Whether this event can only be charged once per Actor run.',
                                  }),
                                  t.Null(),
                                ]),
                              ),
                            },
                            {
                              title: 'ActorChargeEvent',
                              description:
                                'Definition of a single chargeable event for a pay-per-event Actor. Each event is either flat-priced\n(`eventPriceUsd` is set) or tier-priced (`eventTieredPricingUsd` is set); the two are mutually exclusive.\n',
                            },
                          ),
                        ),
                      ),
                    }),
                    minimalMaxTotalChargeUsd: t.Optional(t.Union([t.Number(), t.Null()])),
                    isPPEPlatformUsagePaidByUser: t.Optional(
                      t.Union([
                        t.Boolean({
                          examples: [false],
                          description:
                            'If `true`, the platform usage of the run is charged to the user running the Actor, in addition to the event prices.',
                        }),
                        t.Null(),
                      ]),
                    ),
                  }),
                ],
                { title: 'PayPerEventActorPricingInfo' },
              ),
              t.Intersect(
                [
                  t.Unknown(),
                  t.Object({
                    pricingModel: t.Literal('PRICE_PER_DATASET_ITEM'),
                    unitName: t.String({ description: 'Name of the unit that is being charged' }),
                    pricePerUnitUsd: t.Optional(
                      t.Number({
                        description:
                          'Price per unit in USD. Mutually exclusive with `tieredPricing` - exactly one of the two is present\non a pricing record.\n',
                      }),
                    ),
                    tieredPricing: t.Optional(
                      t.Record(
                        t.String(),
                        t.Object(
                          {
                            tieredPricePerUnitUsd: t.Number({
                              description: 'Price per unit in USD for this tier.',
                            }),
                          },
                          {
                            title: 'TieredPricingPerDatasetItemEntry',
                            description: "A single tier's price-per-dataset-item entry.",
                          },
                        ),
                        {
                          title: 'TieredPricingPerDatasetItem',
                          description:
                            "Tiered price-per-dataset-item pricing, keyed by subscription tier (e.g. `FREE`, `BRONZE`, `SILVER`, `GOLD`,\n`PLATINUM`, `DIAMOND`). The actual price applied to a run is resolved from the user's tier.\n",
                        },
                      ),
                    ),
                  }),
                ],
                { title: 'PricePerDatasetItemActorPricingInfo' },
              ),
              t.Intersect(
                [
                  t.Unknown(),
                  t.Object({
                    pricingModel: t.Literal('FLAT_PRICE_PER_MONTH'),
                    trialMinutes: t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Number of minutes a user could run the Actor for free before having to rent it. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                    }),
                    pricePerUnitUsd: t.Number({
                      description:
                        'Monthly flat price in USD. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                    }),
                  }),
                ],
                {
                  title: 'FlatPricePerMonthActorPricingInfo',
                  description: 'Rental pricing model, which is no longer supported.',
                  deprecated: true,
                },
              ),
              t.Intersect([t.Unknown(), t.Object({ pricingModel: t.Literal('FREE') })], {
                title: 'FreeActorPricingInfo',
              }),
            ],
            { title: 'ActorRunPricingInfo' },
          ),
          {
            description:
              "The Actor's pricing records. You can't add the `FLAT_PRICE_PER_MONTH` or `PRICE_PER_DATASET_ITEM` records, because these pricing models are no longer supported.",
          },
        ),
      ),
      categories: t.Optional(
        t.Union([
          t.Array(t.String(), {
            examples: [['SOCIAL_MEDIA']],
            description:
              "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
          }),
          t.Null(),
        ]),
      ),
      defaultRunOptions: t.Optional(
        t.Union([t.Unknown(), t.Null()], {
          description:
            'The default settings applied to an Actor run. Can be overridden by the user.',
        }),
      ),
      taggedBuilds: t.Optional(
        t.Union([
          t.Record(
            t.String(),
            t.Union([
              t.Object(
                { buildId: t.String({ description: 'The ID of the build to assign to the tag.' }) },
                { title: 'UpdatedBuildProperty', description: 'The name of the build tag.' },
              ),
              t.Null(),
            ]),
            {
              example: { latest: { buildId: 'z2EryhbfhgSyqj6Hn' }, beta: null },
              description:
                'A dictionary that maps tag names to specific builds. For details, see [Update build tags](#update-build-tags).',
            },
          ),
          t.Null(),
        ]),
      ),
      actorStandby: t.Optional(
        t.Union([t.Unknown(), t.Null()], {
          description:
            "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
        }),
      ),
      exampleRunInput: t.Optional(
        t.Union([t.Unknown(), t.Null()], {
          description:
            'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
        }),
      ),
      isDeprecated: t.Optional(
        t.Union([t.Boolean({ description: 'Whether the Actor is deprecated.' }), t.Null()]),
      ),
    },
    { title: 'UpdateActorRequest' },
  ),
  actor_putResponse200: t.Unknown(),
  actor_deleteResponse204: t.Object({}, { example: {} }),
  actor_versions_getResponse200: t.Object(
    {
      data: t.Object(
        {
          total: t.Integer({ maximum: 9007199254740991, examples: [5] }),
          items: t.Array(t.Unknown(), { description: '' }),
        },
        { title: 'ListOfVersions' },
      ),
    },
    { title: 'ListOfVersionsResponse' },
  ),
  actor_versions_postBody: t.Object(
    {
      versionNumber: t.String({
        pattern: '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])$',
        examples: ['1.6'],
        description:
          'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
      }),
      sourceType: t.Unknown(),
      envVars: t.Optional(
        t.Array(t.Unknown(), { description: 'Environment variables for the version.' }),
      ),
      applyEnvVarsToBuild: t.Optional(
        t.Union([
          t.Boolean({
            examples: [false],
            description: 'Whether to inject the environment variables at build time.',
          }),
          t.Null(),
        ]),
      ),
      buildTag: t.Optional(
        t.Union([
          t.String({
            examples: ['latest'],
            description:
              'The tag name to apply to a successful build of this version. Can be `null` when the version has no build tag.',
          }),
          t.Null(),
        ]),
      ),
      sourceFiles: t.Optional(t.Unknown()),
      gitRepoUrl: t.Optional(
        t.String({
          description:
            'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
        }),
      ),
      tarballUrl: t.Optional(
        t.String({
          description:
            'URL of the zip archive to download the source code from. Applies when the `sourceType` is `TARBALL`.',
        }),
      ),
      gitHubGistUrl: t.Optional(
        t.String({
          description:
            'URL of the GitHub Gist to clone the source code from. Applies when the `sourceType` is `GITHUB_GIST`.',
        }),
      ),
      actorPath: t.Optional(
        t.Union([
          t.String({
            minLength: 1,
            maxLength: 255,
            examples: ['actors/typescript-actor'],
            description:
              "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. The API rejects a path when the `sourceType` is `GIT_REPO` or `GITHUB_GIST`. When omitted or `null`, the upload root is the Actor's directory. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'CreateVersionRequest' },
  ),
  actor_versions_postResponse201: t.Object(
    {
      data: t.Object(
        {
          versionNumber: t.String({
            pattern: '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])$',
            examples: ['0.0'],
            description:
              'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
          }),
          sourceType: t.Union([t.Unknown(), t.Null()], {
            description: 'Where the source code of the version lives.',
          }),
          envVars: t.Optional(
            t.Union([t.Array(t.Unknown()), t.Null()], {
              description: 'Environment variables for the version.',
            }),
          ),
          applyEnvVarsToBuild: t.Optional(
            t.Union([
              t.Boolean({
                examples: [false],
                description: 'Whether to inject the environment variables at build time.',
              }),
              t.Null(),
            ]),
          ),
          buildTag: t.Optional(
            t.Union([
              t.String({
                examples: ['latest'],
                description:
                  'The tag name to apply to a successful build of this version. Can be `null` when the version has no build tag.',
              }),
              t.Null(),
            ]),
          ),
          sourceFiles: t.Optional(t.Unknown()),
          gitRepoUrl: t.Optional(
            t.Union([
              t.String({
                description:
                  'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
              }),
              t.Null(),
            ]),
          ),
          tarballUrl: t.Optional(
            t.Union([
              t.String({
                description:
                  'URL to download the source code from as a zip archive. Applies when the `sourceType` is `TARBALL`.',
              }),
              t.Null(),
            ]),
          ),
          gitHubGistUrl: t.Optional(
            t.Union([
              t.String({
                description:
                  'URL of the GitHub Gist to clone the source code from. Applies when the `sourceType` is `GITHUB_GIST`.',
              }),
              t.Null(),
            ]),
          ),
          actorPath: t.Optional(
            t.Union([
              t.String({
                minLength: 1,
                maxLength: 255,
                examples: ['actors/typescript-actor'],
                description:
                  "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. When absent or `null`, the upload root is the Actor's directory. On a `TARBALL` version, only users with write access to the Actor get it. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
              }),
              t.Null(),
            ]),
          ),
          githubWebhookId: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'ID of the GitHub webhook that triggers a build on push. Present when build on push is enabled for a GitHub repository.',
              }),
              t.Null(),
            ]),
          ),
          gitlabWebhookId: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'ID of the GitLab webhook that triggers a build on push. Present when build on push is enabled for a GitLab repository.',
              }),
              t.Null(),
            ]),
          ),
          bitbucketWebhookId: t.Optional(
            t.Union([
              t.String({
                description:
                  'ID of the Bitbucket webhook that triggers a build on push. Present when build on push is enabled for a Bitbucket repository.',
              }),
              t.Null(),
            ]),
          ),
        },
        { title: 'Version' },
      ),
    },
    { title: 'VersionResponse' },
  ),
  actor_version_getParams: t.Object({ versionNumber: t.String({ example: '0.1' }) }),
  actor_version_getResponse200: t.Unknown(),
  actor_version_deleteResponse204: t.Object({}, { example: {} }),
  actor_version_buildOnPush_putBody: t.Object(
    {
      providerId: t.String({
        examples: ['github-app'],
        description:
          'The connected git account to register the push webhook through: `github-app` for the GitHub App, or the ID\nof a connected GitLab or Bitbucket integration, as returned by the [Get git provider integrations](/api/v2/integrations-git-get) endpoint.\n',
      }),
      enabled: t.Boolean({
        examples: [true],
        description:
          '`true` registers the push webhook so that pushes to the repository build the version; `false` turns it off.',
      }),
    },
    { title: 'UpdateBuildOnPushRequest' },
  ),
  actor_version_envVars_getResponse200: t.Object(
    {
      data: t.Object(
        {
          total: t.Integer({ maximum: 9007199254740991, examples: [5] }),
          items: t.Array(t.Unknown(), { description: '' }),
        },
        { title: 'ListOfEnvVars' },
      ),
    },
    { title: 'ListOfEnvVarsResponse' },
  ),
  actor_version_envVars_postBody: t.Object(
    {
      name: t.String({
        examples: ['MY_ENV_VAR'],
        description: "The name of the environment variable. Can't contain `=`.",
      }),
      value: t.String({
        examples: ['my-value'],
        description: 'The value of the environment variable.',
      }),
      isSecret: t.Optional(
        t.Union([
          t.Boolean({
            examples: [false],
            description:
              "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
          }),
          t.Null(),
        ]),
      ),
    },
    { title: 'EnvVarRequest' },
  ),
  actor_version_envVars_postResponse201: t.Object(
    {
      data: t.Object(
        {
          name: t.String({
            examples: ['MY_ENV_VAR'],
            description: 'The name of the environment variable.',
          }),
          value: t.Optional(
            t.String({
              examples: ['my-value'],
              description:
                "The value of the environment variable. If `isSecret` is `true`, this value isn't returned by the API.",
            }),
          ),
          isSecret: t.Optional(
            t.Union([
              t.Boolean({
                examples: [false],
                description:
                  "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
              }),
              t.Null(),
            ]),
          ),
          valueHash: t.Optional(
            t.String({
              examples: ['a1b2c3'],
              description:
                'A short hash of the secret value, to detect value changes. Returned only for secret environment variables, in place of `value`.',
            }),
          ),
        },
        { title: 'EnvVar' },
      ),
    },
    { title: 'EnvVarResponse' },
  ),
  actor_version_envVar_getParams: t.Object({ envVarName: t.String({ example: 'MY_ENV_VAR' }) }),
  actor_version_envVar_getResponse200: t.Unknown(),
  actor_version_envVar_deleteParams: t.Object({ envVarName: t.String({ example: 'MY_ENV_VAR' }) }),
  actor_version_envVar_deleteResponse204: t.Object({}, { example: {} }),
  actor_webhooks_getResponse200: t.Object(
    {
      data: t.Intersect([t.Unknown(), t.Object({ items: t.Array(t.Unknown()) })], {
        title: 'ListOfWebhookResources',
        description:
          'Paginated list of webhooks with all their fields, including `payloadTemplate`.',
      }),
    },
    { title: 'ListOfWebhookResourcesResponse' },
  ),
  actor_oauthConnections_getResponse200: t.Object(
    {
      data: t.Object(
        {
          total: t.Integer({ maximum: 9007199254740991, examples: [1] }),
          items: t.Array(
            t.Object(
              {
                _id: t.String({ examples: ['kD9fm2Xp4cJq7Lw8N'] }),
                actorId: t.String({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
                oAuthProviderType: t.UnionEnum(['CUSTOM', 'GOOGLE'], {
                  examples: ['GOOGLE'],
                  default: undefined,
                }),
                createdAt: t.Date({ examples: ['2026-01-28T10:00:00.000Z'] }),
                modifiedAt: t.Date({ examples: ['2026-01-28T10:00:00.000Z'] }),
                credentials: t.Optional(
                  t.Object(
                    {
                      clientId: t.Optional(
                        t.String({ examples: ['1234567890-abc.apps.googleusercontent.com'] }),
                      ),
                      scope: t.Optional(
                        t.String({ examples: ['https://www.googleapis.com/auth/drive.file'] }),
                      ),
                      label: t.Optional(
                        t.String({
                          examples: ['My OAuth app'],
                          description: 'Display name of a `CUSTOM` provider.',
                        }),
                      ),
                      imageUrl: t.Optional(
                        t.String({
                          examples: ['https://example.com/logo.png'],
                          description: 'Logo URL of a `CUSTOM` provider.',
                        }),
                      ),
                    },
                    {
                      description:
                        "The public part of the connection's OAuth client configuration.",
                    },
                  ),
                ),
              },
              {
                title: 'ActorOAuthConnection',
                description:
                  'An OAuth connection configured on an Actor. Secret credentials are never returned.',
              },
            ),
          ),
        },
        { title: 'ListOfActorOAuthConnections' },
      ),
    },
    { title: 'ListOfActorOAuthConnectionsResponse' },
  ),
  actors_builds_getResponse200: t.Unknown(),
  actors_builds_postQuery: t.Object({
    version: t.String({ example: '0.0' }),
    useCache: t.Optional(t.Boolean({ example: false, default: true })),
    betaPackages: t.Optional(t.Boolean({ example: true })),
    tag: t.Optional(t.String({ example: 'latest' })),
  }),
  actors_builds_postResponse201: t.Object(
    {
      data: t.Object(
        {
          id: t.String({ examples: ['HG7ML7M8z78YcAPEB'] }),
          actId: t.String({ examples: ['janedoe~my-actor'] }),
          userId: t.String({ examples: ['klmdEpoiojmdEMlk3'] }),
          startedAt: t.Date({ examples: ['2019-11-30T07:34:24.202Z'] }),
          finishedAt: t.Optional(
            t.Union([t.Date({ examples: ['2019-12-12T09:30:12.202Z'] }), t.Null()]),
          ),
          status: t.UnionEnum(
            [
              'READY',
              'RUNNING',
              'SUCCEEDED',
              'FAILED',
              'TIMING-OUT',
              'TIMED-OUT',
              'ABORTING',
              'ABORTED',
            ],
            {
              title: 'ActorJobStatus',
              description: 'Status of an Actor job (run or build).',
              default: undefined,
            },
          ),
          meta: t.Object(
            {
              origin: t.Unknown(),
              clientIp: t.Optional(
                t.String({
                  examples: ['172.234.12.34'],
                  description: 'IP address of the client that started the build.',
                }),
              ),
              userAgent: t.Optional(
                t.String({
                  examples: ['Mozilla/5.0 (iPad)'],
                  description:
                    'User agent of the client that started the build. Returned only to the Actor owner.',
                }),
              ),
              githubActionsRunUrl: t.Optional(
                t.String({
                  examples: ['https://github.com/apify/my-actor/actions/runs/123456789'],
                  description:
                    'URL of the GitHub Actions run that started the build. Present only for builds started from CI.',
                }),
              ),
              actorRunId: t.Optional(
                t.String({
                  examples: ['HG7ML7M8z78YcAPEB'],
                  description:
                    'ID of the Actor run that started the build. Returned only to the Actor owner.',
                }),
              ),
              webhookDispatchId: t.Optional(
                t.String({
                  examples: ['Zib4xbZsmvZeK55ua'],
                  description:
                    'ID of the webhook dispatch that started the build. Returned only to the Actor owner.',
                }),
              ),
            },
            { title: 'BuildMeta' },
          ),
          stats: t.Optional(
            t.Union([
              t.Object(
                {
                  durationMillis: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [1000] }),
                  ),
                  runTimeSecs: t.Optional(t.Number({ examples: [45.718] })),
                  computeUnits: t.Optional(t.Number({ examples: [0.0126994444444444] })),
                  imageSizeBytes: t.Optional(
                    t.Union([
                      t.Integer({ maximum: 9007199254740991, examples: [975770223] }),
                      t.Null(),
                    ]),
                  ),
                },
                { title: 'BuildStats' },
              ),
              t.Null(),
            ]),
          ),
          options: t.Optional(
            t.Union([
              t.Object(
                {
                  useCache: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
                  betaPackages: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
                  memoryMbytes: t.Optional(
                    t.Union([t.Integer({ maximum: 9007199254740991, examples: [1024] }), t.Null()]),
                  ),
                  diskMbytes: t.Optional(
                    t.Union([t.Integer({ maximum: 9007199254740991, examples: [2048] }), t.Null()]),
                  ),
                  tag: t.Optional(
                    t.Union([
                      t.String({
                        examples: ['latest'],
                        description:
                          'The tag passed when starting the build. Present only when the `tag` parameter was used.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  debug: t.Optional(
                    t.Union([
                      t.Boolean({
                        description: 'Whether this is a debug build. Present only on debug builds.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { title: 'BuildOptions' },
              ),
              t.Null(),
            ]),
          ),
          usage: t.Optional(
            t.Union([
              t.Object(
                {
                  ACTOR_COMPUTE_UNITS: t.Optional(
                    t.Union([t.Number({ examples: [0.08] }), t.Null()]),
                  ),
                },
                { title: 'BuildUsage' },
              ),
              t.Null(),
            ]),
          ),
          usageTotalUsd: t.Optional(
            t.Union([
              t.Number({
                examples: [0.02],
                description:
                  'Total cost in USD for this build. Requires authentication token to access.',
              }),
              t.Null(),
            ]),
          ),
          usageUsd: t.Optional(
            t.Union([t.Unknown(), t.Null()], {
              description:
                'Platform usage costs breakdown in USD for this build. Requires authentication token to access.',
            }),
          ),
          inputSchema: t.Optional(
            t.Union([
              t.String({ examples: ['{\\n  "title": "Schema for ... }'], deprecated: true }),
              t.Null(),
            ]),
          ),
          readme: t.Optional(
            t.Union([
              t.String({ examples: ['# Magic Actor\\nThis Actor is magic.'], deprecated: true }),
              t.Null(),
            ]),
          ),
          changelog: t.Optional(
            t.Union([
              t.String({
                examples: ['# Changelog\\n## 0.1.1\\n- Initial release'],
                deprecated: true,
              }),
              t.Null(),
            ]),
          ),
          exitCode: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                examples: [0],
                description: 'Exit code of the build process. Set when the build finishes.',
              }),
              t.Null(),
            ]),
          ),
          gitCommitId: t.Optional(
            t.String({
              examples: ['5f1d2b3c4a5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a'],
              description:
                'ID of the Git commit the build was created from. Present only for builds from a Git repository.',
            }),
          ),
          gitBranchName: t.Optional(
            t.String({
              examples: ['main'],
              description:
                'Name of the Git branch the build was created from. Present only for builds from a Git repository.',
            }),
          ),
          createdByOrganizationMemberUserId: t.Optional(
            t.String({
              examples: ['klmdEpoiojmdEMlk3'],
              description:
                'ID of the organization member who started the build. Present only for builds started in an organization account.',
            }),
          ),
          buildNumber: t.String({
            pattern: '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])(\\.[1-9][0-9]{0,4})$',
            examples: ['0.1.1'],
          }),
          imageDigest: t.Optional(
            t.Union([
              t.String({
                examples: ['1b2f1e8c0d5a4c7f9e3b6a2d8c4e0f7a5b9d3c1e6f8a2b4d0c7e9f1a3b5d7c9e'],
                description:
                  'Digest of the built Docker image manifest, without the `sha256:` prefix. Compare digests of two builds to find out whether their image contents differ. `null` if the digest is not available.',
              }),
              t.Null(),
            ]),
          ),
          actVersion: t.Optional(
            t.Object(
              {
                sourceType: t.Optional(
                  t.UnionEnum(
                    ['SOURCE_FILES', 'GIT_REPO', 'TARBALL', 'GITHUB_GIST', 'SOURCE_CODE'],
                    { title: 'VersionSourceType', default: undefined },
                  ),
                ),
                buildTag: t.Optional(
                  t.Union([
                    t.String({
                      examples: ['experimental'],
                      description:
                        'The build tag of the Actor version this build was created from. Can be `null` when the version has no build tag, in which case the build is tagged on success only if the `tag` parameter was passed when starting it.',
                    }),
                    t.Null(),
                  ]),
                ),
                versionNumber: t.Optional(
                  t.String({
                    pattern: '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])$',
                    examples: ['0.0'],
                  }),
                ),
                gitRepoUrl: t.Optional(
                  t.String({
                    examples: [
                      'https://github.com/apifytech/actor-crawler.git#experimental:web-scraper',
                    ],
                    description: 'URL of the git repository, present when sourceType is GIT_REPO.',
                  }),
                ),
                sourceFiles: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        format: t.Optional(
                          t.UnionEnum(['BASE64', 'TEXT'], {
                            examples: ['TEXT'],
                            description:
                              "Format of the file's content, `TEXT` for plain text and `BASE64` for encoded content.",
                            default: undefined,
                          }),
                        ),
                        content: t.Optional(
                          t.Union([
                            t.String({
                              examples: ["console.log('This is the main.js file');"],
                              description:
                                'The contents of the file. Interpreted based on the value of `format`.',
                            }),
                            t.Null(),
                          ]),
                        ),
                        name: t.String({
                          examples: ['src/main.js'],
                          description:
                            "The path of the file relative to the Actor's root directory.",
                        }),
                      },
                      {
                        title: 'SourceCodeFile',
                        description: "Represents a single file in the Actor's source code.",
                      },
                    ),
                    {
                      description: 'Inline source files, present when sourceType is SOURCE_FILES.',
                    },
                  ),
                ),
                gitHubGistUrl: t.Optional(
                  t.String({
                    examples: ['https://gist.github.com/jancurn/2dd8fa0dd5bf9ea2b4d5a6e0f6a0e8c5'],
                    description: 'URL of the GitHub Gist, present when sourceType is GITHUB_GIST.',
                  }),
                ),
                tarballUrl: t.Optional(
                  t.String({
                    examples: ['https://example.com/my-actor.zip'],
                    description:
                      'URL of the tarball or ZIP file, present when sourceType is TARBALL. Returned only to the Actor owner.',
                  }),
                ),
                actorPath: t.Optional(
                  t.Union([
                    t.String({
                      examples: ['actors/typescript-actor'],
                      description:
                        "The Actor's directory inside the uploaded source, present when the version sets it. Applies when sourceType is SOURCE_FILES or TARBALL. On a TARBALL version, only users with write access to the Actor get it.",
                    }),
                    t.Null(),
                  ]),
                ),
              },
              {
                title: 'BuildActVersion',
                description: 'Snapshot of the Actor version that this build was created from.',
              },
            ),
          ),
          actorDefinition: t.Optional(
            t.Union([
              t.Object(
                {
                  actorSpecification: t.Optional(
                    t.Literal(1, {
                      description:
                        'The Actor specification version that this Actor follows. This property must be set to 1.',
                    }),
                  ),
                  name: t.Optional(t.String({ description: 'The name of the Actor.' })),
                  title: t.Optional(
                    t.String({
                      description:
                        'The human-readable display title of the Actor, shown in Apify Console and Apify Store.',
                    }),
                  ),
                  description: t.Optional(
                    t.String({ description: 'The description of the Actor.' }),
                  ),
                  version: t.Optional(
                    t.String({
                      pattern: '^[0-9]+(\\.[0-9]+)+$',
                      description:
                        'The version of the Actor, typically a dot-separated sequence of numbers (e.g., `0.1`, `1.0`, or `0.0.1`).',
                    }),
                  ),
                  buildTag: t.Optional(
                    t.String({
                      description:
                        "The tag name to be applied to a successful build of the Actor. Defaults to 'latest' if not specified.",
                    }),
                  ),
                  meta: t.Optional(
                    t.Object(
                      {
                        templateId: t.Optional(
                          t.String({
                            description: 'The ID of the template from which the Actor was created.',
                          }),
                        ),
                        generatedBy: t.Optional(
                          t.String({ description: 'The tool or model that generated the Actor.' }),
                        ),
                      },
                      {
                        title: 'ActorDefinitionMeta',
                        description: 'Additional information about the Actor.',
                      },
                    ),
                  ),
                  environmentVariables: t.Optional(
                    t.Record(t.String(), t.String(), {
                      description:
                        'A map of environment variables to be used during local development and deployment.',
                    }),
                  ),
                  dockerfile: t.Optional(
                    t.String({
                      description:
                        'The path to the Dockerfile used for building the Actor on the platform, relative to the `.actor/` directory.',
                    }),
                  ),
                  dockerContextDir: t.Optional(
                    t.String({
                      description:
                        'The path to the directory used as the Docker context when building the Actor, relative to the `.actor/` directory.',
                    }),
                  ),
                  readme: t.Optional(
                    t.Union([
                      t.String({
                        description:
                          'The path to the README file for the Actor, relative to the `.actor/` directory.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  input: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          description:
                            'The input schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/input-schema)',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  output: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          description:
                            'The output schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/output-schema)',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  changelog: t.Optional(
                    t.Union([
                      t.String({
                        description:
                          "The path to the CHANGELOG file displayed in the Actor's information tab, relative to the `.actor/` directory.",
                      }),
                      t.Null(),
                    ]),
                  ),
                  storages: t.Optional(
                    t.Object({
                      dataset: t.Optional(
                        t.Object(
                          {},
                          {
                            description:
                              'Defines the schema of items in your dataset, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/dataset-schema)',
                          },
                        ),
                      ),
                      datasets: t.Optional(
                        t.Record(t.String(), t.Object({}), {
                          description:
                            "Maps dataset aliases to the schemas of the Actor's datasets, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/dataset-schema/multiple-datasets)",
                        }),
                      ),
                      keyValueStore: t.Optional(
                        t.Object(
                          {},
                          {
                            description:
                              "Defines the schema of the Actor's default key-value store, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/key-value-store-schema)",
                          },
                        ),
                      ),
                    }),
                  ),
                  defaultMemoryMbytes: t.Optional(
                    t.Union(
                      [
                        t.String({ examples: ['get(input', 'startUrls.length', '1) * 1024'] }),
                        t.Integer({ maximum: 9007199254740991, examples: [1024] }),
                      ],
                      {
                        description:
                          'Specifies the default amount of memory in megabytes to be used when the Actor is started. Can be an integer or a [dynamic memory expression](/actors/development/actor-definition/dynamic-actor-memory).',
                      },
                    ),
                  ),
                  minMemoryMbytes: t.Optional(
                    t.Integer({
                      minimum: 128,
                      maximum: 9007199254740991,
                      description:
                        'Specifies the minimum amount of memory in megabytes required by the Actor.',
                    }),
                  ),
                  maxMemoryMbytes: t.Optional(
                    t.Integer({
                      minimum: 128,
                      maximum: 9007199254740991,
                      description:
                        'Specifies the maximum amount of memory in megabytes required by the Actor.',
                    }),
                  ),
                  usesStandbyMode: t.Optional(
                    t.Boolean({
                      description: 'Specifies whether Standby mode is enabled for the Actor.',
                    }),
                  ),
                  webServerSchema: t.Optional(
                    t.Object(
                      {},
                      {
                        description:
                          'The OpenAPI v3 specification of the web server running in the Actor, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/web-server-schema)',
                      },
                    ),
                  ),
                  webServerMcpPath: t.Optional(
                    t.String({
                      description:
                        "The HTTP path where the Actor's web server exposes its MCP (Model Context Protocol) server, for example `/mcp`.",
                    }),
                  ),
                },
                {
                  title: 'ActorDefinition',
                  description:
                    'The definition of the Actor, the full specification of this field can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/actor-json)',
                },
              ),
              t.Null(),
            ]),
          ),
        },
        {
          example: {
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
          title: 'Build',
        },
      ),
    },
    { title: 'BuildResponse', description: 'Response containing Actor build data.' },
  ),
  actor_build_default_getResponse200: t.Unknown(),
  actor_openapi_json_getResponse200: t.Object(
    {},
    { description: 'A standard OpenAPI 3.x JSON document.' },
  ),
  actors_build_getResponse200: t.Unknown(),
  actors_build_abort_postResponse200: t.Unknown(),
  actors_runs_getResponse200: t.Object(
    {
      data: t.Intersect([t.Unknown(), t.Object({ items: t.Array(t.Unknown()) })], {
        title: 'ListOfRuns',
      }),
    },
    { title: 'ListOfRunsResponse' },
  ),
  actors_runs_postQuery: t.Object({
    timeout: t.Optional(t.Number({ format: 'double', example: 60 })),
    memory: t.Optional(t.Number({ format: 'double', example: 256 })),
    maxItems: t.Optional(t.Number({ format: 'double', example: 1000 })),
    maxTotalChargeUsd: t.Optional(t.Number({ format: 'double', example: 5 })),
    restartOnError: t.Optional(t.Boolean({ example: false })),
    build: t.Optional(t.String({ example: '0.1.234' })),
    webhooks: t.Optional(t.String({ example: 'dGhpcyBpcyBqdXN0IGV4YW1wbGUK...' })),
    forcePermissionLevel: t.Optional(
      t.UnionEnum(['LIMITED_PERMISSIONS', 'FULL_PERMISSIONS'], {
        example: 'LIMITED_PERMISSIONS',
        default: undefined,
      }),
    ),
  }),
  actors_runs_postBody: t.Object({}),
  actors_runs_postResponse201: t.Unknown(),
  actors_runs_postResponse402: t.Unknown(),
  actor_runSync_getQuery: t.Object({
    outputRecordKey: t.Optional(t.String({ example: 'OUTPUT' })),
  }),
  actor_runSync_getResponse201: t.Object({}),
  actor_runSync_postBody: t.Object({}),
  actor_runSync_postResponse201: t.Object({}),
  actor_runSyncGetDatasetItems_getQuery: t.Object({
    format: t.Optional(t.String({ example: 'json' })),
    clean: t.Optional(t.Boolean({ example: false })),
    limit: t.Optional(t.Number({ format: 'double' })),
    fields: t.Optional(t.String({ example: 'myValue,myOtherValue' })),
    outputFields: t.Optional(t.String({ example: 'title,link' })),
    omit: t.Optional(t.String({ example: 'myValue,myOtherValue' })),
    unwind: t.Optional(t.String({ example: 'myValue,myOtherValue' })),
    flatten: t.Optional(t.String({ example: 'myValue' })),
    desc: t.Optional(t.Boolean({ example: true })),
    attachment: t.Optional(t.Boolean({ example: true })),
    delimiter: t.Optional(t.String({ example: ';' })),
    bom: t.Optional(t.Boolean({ example: false })),
    xmlRoot: t.Optional(t.String({ example: 'items' })),
    xmlRow: t.Optional(t.String({ example: 'item' })),
    skipHeaderRow: t.Optional(t.Boolean({ example: true })),
    skipHidden: t.Optional(t.Boolean({ example: false })),
    skipEmpty: t.Optional(t.Boolean({ example: false })),
    simplified: t.Optional(t.Boolean({ example: false })),
    view: t.Optional(t.String({ example: 'overview' })),
    skipFailedPages: t.Optional(t.Boolean({ example: false })),
    feedTitle: t.Optional(t.String({ example: 'Latest posts from r/pasta' })),
    feedDescription: t.Optional(t.String({ example: 'Scraped forum posts' })),
  }),
  actor_runSyncGetDatasetItems_getResponse201: t.Array(t.Object({})),
  actor_runSyncGetDatasetItems_postBody: t.Object({}),
  actor_runSyncGetDatasetItems_postResponse201: t.Array(t.Object({})),
  actor_validateInput_postQuery: t.Object({ build: t.Optional(t.String({ example: '0.1.234' })) }),
  actor_validateInput_postBody: t.Object({}),
  actor_validateInput_postResponse200: t.Object({
    valid: t.Boolean({
      description:
        'Always `true`. The endpoint responds with `200` only when the input\npasses validation. Invalid input returns a `400` error.\n',
    }),
  }),
  actor_runs_last_getQuery: t.Object({
    status: t.Optional(t.String({ example: 'SUCCEEDED' })),
    origin: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { title: 'RunOrigin', default: undefined },
      ),
    ),
  }),
  actor_runs_last_getResponse200: t.Unknown(),
  actor_runs_last_metamorph_postQuery: t.Object({
    build: t.Optional(t.String({ example: 'beta' })),
  }),
  actors_run_getResponse200: t.Unknown(),
  actors_run_metamorph_postQuery: t.Object({ build: t.Optional(t.String({ example: 'beta' })) }),
  actorTasks_getResponse200: t.Object(
    {
      data: t.Intersect(
        [
          t.Unknown(),
          t.Object({
            items: t.Array(
              t.Object(
                {
                  id: t.String({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
                  userId: t.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
                  actId: t.String({ examples: ['asADASadYvn4mBZmm'] }),
                  actName: t.Optional(t.Union([t.String({ examples: ['my-actor'] }), t.Null()])),
                  name: t.String({ examples: ['my-task'] }),
                  title: t.Optional(t.Union([t.String({ examples: ['My task'] }), t.Null()])),
                  username: t.Optional(t.Union([t.String({ examples: ['janedoe'] }), t.Null()])),
                  actUsername: t.Optional(t.Union([t.String({ examples: ['janedoe'] }), t.Null()])),
                  createdAt: t.Date({ examples: ['2018-10-26T07:23:14.855Z'] }),
                  modifiedAt: t.Date({ examples: ['2018-10-26T13:30:49.578Z'] }),
                  stats: t.Optional(t.Union([t.Unknown(), t.Null()])),
                  isPublic: t.Optional(
                    t.Boolean({
                      examples: [false],
                      description:
                        'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
                    }),
                  ),
                },
                { title: 'TaskListItem' },
              ),
            ),
          }),
        ],
        { title: 'ListOfTasks' },
      ),
    },
    { title: 'ListOfTasksResponse' },
  ),
  actorTasks_postBody: t.Intersect([
    t.Object(
      {
        actId: t.String({ examples: ['asADASadYvn4mBZmm'] }),
        name: t.Optional(t.String({ examples: ['my-task'] })),
        options: t.Optional(t.Union([t.Unknown(), t.Null()])),
        input: t.Optional(t.Union([t.Unknown(), t.Array(t.Unknown()), t.Null()])),
        title: t.Optional(t.Union([t.String(), t.Null()])),
        description: t.Optional(t.Union([t.String(), t.Null()])),
        actorStandby: t.Optional(t.Union([t.Unknown(), t.Null()])),
        publicConfig: t.Optional(t.Unknown()),
      },
      { title: 'CreateTaskRequest' },
    ),
    t.Unknown(),
  ]),
  actorTasks_postResponse201: t.Object(
    { data: t.Unknown() },
    {
      example: {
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
      title: 'TaskResponse',
      description: 'Response containing Actor task data.',
    },
  ),
  actorTask_getParams: t.Object({ actorTaskId: t.String({ example: 'janedoe~my-task' }) }),
  actorTask_getResponse200: t.Object({
    data: t.Object(
      {
        id: t.String({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
        userId: t.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
        actId: t.String({ examples: ['asADASadYvn4mBZmm'] }),
        name: t.String({ examples: ['my-task'] }),
        nameLowerCase: t.Optional(
          t.String({ examples: ['my-task'], description: 'Task name in lowercase.' }),
        ),
        username: t.Optional(t.Union([t.String({ examples: ['janedoe'] }), t.Null()])),
        createdAt: t.Date({ examples: ['2018-10-26T07:23:14.855Z'] }),
        modifiedAt: t.Date({ examples: ['2018-10-26T13:30:49.578Z'] }),
        removedAt: t.Optional(t.Union([t.Date(), t.Null()])),
        stats: t.Optional(
          t.Union([
            t.Object(
              {
                totalRuns: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [15] })),
                lastRunStartedAt: t.Optional(
                  t.Union([
                    t.Date({
                      examples: ['2019-11-30T07:34:24.202Z'],
                      description:
                        "Time when the last run of the task started. In the task list, it's `null` if the task has no runs. In a single task, it's omitted if the task has no runs.",
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { title: 'TaskStats' },
            ),
            t.Null(),
          ]),
        ),
        options: t.Optional(t.Union([t.Unknown(), t.Null()])),
        input: t.Optional(t.Union([t.Unknown(), t.Array(t.Unknown()), t.Null()])),
        title: t.Optional(t.Union([t.String(), t.Null()])),
        description: t.Optional(t.Union([t.String(), t.Null()])),
        actorStandby: t.Optional(t.Union([t.Unknown(), t.Null()])),
        standbyUrl: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
        isPublic: t.Optional(
          t.Boolean({
            examples: [false],
            description:
              'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
          }),
        ),
        publicConfig: t.Optional(
          t.Union([
            t.Object(
              {
                publishedAt: t.ReadonlyOptional(
                  t.Union([
                    t.Date({
                      examples: ['2025-06-16T09:20:45.777Z'],
                      description:
                        "Time when the task was published, or `null` if the task isn't published.\nThis field is server-controlled. To publish or unpublish a task, use the\n[Update Actor task](/api/v2/actor-task-put) endpoint and set `isPublic`.\n",
                      readOnly: true,
                    }),
                    t.Null(),
                  ]),
                ),
                seoTitle: t.Optional(
                  t.Union([
                    t.String({
                      maxLength: 60,
                      examples: ['Scrape data from a website'],
                      description:
                        'Name of the Actor task to display by search engines such as Google. Defaults to the task\ntitle. At most 60 characters.\n',
                    }),
                    t.Null(),
                  ]),
                ),
                seoDescription: t.Optional(
                  t.Union([
                    t.String({
                      maxLength: 160,
                      description:
                        'Description of the Actor task to display by search engines such as Google. Defaults to the\ntask description. At most 160 characters.\n',
                    }),
                    t.Null(),
                  ]),
                ),
                inputSchemaFields: t.Optional(
                  t.Union([
                    t.Array(t.String(), {
                      description:
                        'Names of the task input fields displayed on the public task page.',
                    }),
                    t.Null(),
                  ]),
                ),
                datasetName: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        "Name of the dataset from the Actor's dataset schema whose results are displayed. When\n`null`, the Actor's default dataset is used. That is, the only dataset the Actor declares,\nor the one named `default` when it declares several.\n",
                    }),
                    t.Null(),
                  ]),
                ),
                datasetView: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        "Key of the dataset view from the Actor's dataset schema used to display results. Must be\none of the views declared on the resolved dataset. You can't publish a task without it.\n",
                    }),
                    t.Null(),
                  ]),
                ),
                categorization: t.Optional(
                  t.Union([
                    t.String({ description: 'ID of the use-case category of the task.' }),
                    t.Null(),
                  ]),
                ),
                highlightedFields: t.Optional(
                  t.Union([
                    t.Array(t.String(), {
                      description:
                        'Names of the dataset fields highlighted on the public task page.',
                    }),
                    t.Null(),
                  ]),
                ),
                faq: t.Optional(
                  t.Union([
                    t.Array(t.Object({ question: t.String(), answer: t.String() }), {
                      description: 'Frequently asked questions displayed on the public task page.',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              {
                title: 'TaskPublicConfig',
                description:
                  "Public-facing configuration of a published task, used by the task's public landing page.\nThe task's publication state is determined by `publishedAt` - a task is published when\n`publishedAt` is set and unpublished when it is `null`.\n",
              },
            ),
            t.Null(),
          ]),
        ),
      },
      { title: 'Task' },
    ),
  }),
  actorTask_putBody: t.Object(
    {
      name: t.Optional(t.String({ examples: ['my-task'] })),
      options: t.Optional(
        t.Union([
          t.Object(
            {
              build: t.Optional(t.Union([t.String({ examples: ['latest'] }), t.Null()])),
              timeoutSecs: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991, examples: [300] }), t.Null()]),
              ),
              memoryMbytes: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991, examples: [1024] }), t.Null()]),
              ),
              maxItems: t.Optional(
                t.Union([t.Integer({ maximum: 9007199254740991, examples: [1000] }), t.Null()]),
              ),
              maxTotalChargeUsd: t.Optional(t.Union([t.Number({ examples: [5] }), t.Null()])),
              restartOnError: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
              isMaxTotalChargeUsdSetByUser: t.Optional(
                t.Union([
                  t.Boolean({
                    examples: [true],
                    description:
                      'Whether the user explicitly set `maxTotalChargeUsd`. Returned only in schedule action `runOptions`, and only if it was provided.',
                  }),
                  t.Null(),
                ]),
              ),
              forcePermissionLevel: t.Optional(
                t.Union([t.Unknown(), t.Null()], {
                  description:
                    "Permission level to run the Actor with, overriding the Actor's own setting. Returned only in schedule action `runOptions`, and only if it was provided.",
                }),
              ),
            },
            { title: 'TaskOptions' },
          ),
          t.Null(),
        ]),
      ),
      input: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              example: { startUrls: [{ url: 'https://example.com' }], maxRequestsPerCrawl: 100 },
              title: 'TaskInput',
              description:
                'The input configuration for the Actor task. This is a user-defined JSON object\nthat will be passed to the Actor when the task is run.\n',
            },
          ),
          t.Array(t.Unknown()),
          t.Null(),
        ]),
      ),
      title: t.Optional(t.Union([t.String(), t.Null()])),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      actorStandby: t.Optional(t.Union([t.Unknown(), t.Null()])),
      publicConfig: t.Optional(t.Unknown()),
      isPublic: t.Optional(
        t.Boolean({
          examples: [true],
          description:
            'Set to `true` to publish the task on its public landing page, or `false` to unpublish it.\nSending the value the task already has does nothing.\n',
        }),
      ),
    },
    { title: 'UpdateTaskRequest' },
  ),
  actorTask_putResponse200: t.Object({ data: t.Unknown() }),
  actorTask_deleteResponse204: t.Object({}),
  actorTask_input_getResponse200: t.Object({}),
  actorTask_input_putBody: t.Object({}),
  actorTask_input_putResponse200: t.Object({}),
  actorTask_webhooks_getResponse200: t.Object({
    data: t.Intersect([
      t.Unknown(),
      t.Object({
        items: t.Array(
          t.Object(
            {
              id: t.String({ examples: ['YiKoxjkaS9gjGTqhF'] }),
              createdAt: t.Date({ examples: ['2019-12-12T07:34:14.202Z'] }),
              modifiedAt: t.Date({ examples: ['2019-12-13T08:36:13.202Z'] }),
              userId: t.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
              isAdHoc: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
              isEnabled: t.Optional(t.Boolean({ examples: [true] })),
              actionType: t.Optional(
                t.String({
                  examples: ['HTTP_REQUEST'],
                  description:
                    'Type of action the webhook performs: `HTTP_REQUEST`, `SLACK_MESSAGE`, `GOOGLE_MAIL`, `GOOGLE_DRIVE` or `GITHUB_ISSUE`.',
                }),
              ),
              isApifyIntegration: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
              shouldInterpolateStrings: t.Optional(
                t.Union([t.Boolean({ examples: [false] }), t.Null()]),
              ),
              eventTypes: t.Array(t.Unknown(), { examples: [['ACTOR.RUN.SUCCEEDED']] }),
              condition: t.Unknown(),
              ignoreSslErrors: t.Boolean({ examples: [false] }),
              doNotRetry: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
              requestUrl: t.Optional(
                t.Union([
                  t.String({
                    format: 'uri',
                    examples: ['http://example.com/'],
                    description:
                      'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                  }),
                  t.Null(),
                ]),
              ),
              payloadTemplate: t.Optional(
                t.Union([t.String({ examples: ['{\\n "userId": {{userId}}...'] }), t.Null()]),
              ),
              headersTemplate: t.Optional(
                t.Union([
                  t.String({ examples: ['{\\n "Authorization": "Bearer ..."}'] }),
                  t.Null(),
                ]),
              ),
              title: t.Optional(t.Union([t.String({ examples: ['Notify on failure'] }), t.Null()])),
              description: t.Optional(
                t.Union([t.String({ examples: ['this is webhook description'] }), t.Null()]),
              ),
              slackMessage: t.Optional(
                t.Object(
                  {
                    userIntegrationId: t.Optional(t.String({ examples: ['kLcd8Z4dzXN1z3QzS'] })),
                    channelId: t.Optional(t.String({ examples: ['C01234ABCDE'] })),
                    messageTemplate: t.Optional(
                      t.String({ examples: ['Actor run {{resource.id}} finished.'] }),
                    ),
                  },
                  {
                    title: 'WebhookSlackMessage',
                    description:
                      'Slack message configuration. Present only when `actionType` is `SLACK_MESSAGE`.',
                  },
                ),
              ),
              googleMail: t.Optional(
                t.Object(
                  {
                    userIntegrationId: t.Optional(t.String({ examples: ['kLcd8Z4dzXN1z3QzS'] })),
                    emailTo: t.Optional(t.Array(t.String(), { examples: [['bob@example.com']] })),
                    subject: t.Optional(t.String({ examples: ['Actor run finished'] })),
                    body: t.Optional(
                      t.String({ examples: ['Actor run {{resource.id}} finished.'] }),
                    ),
                    attachmentFormat: t.Optional(
                      t.Union([t.String({ examples: ['csv'] }), t.Null()]),
                    ),
                    attachmentTransformation: t.Optional(t.Unknown()),
                  },
                  {
                    title: 'WebhookGoogleMail',
                    description:
                      'Gmail email configuration. Present only when `actionType` is `GOOGLE_MAIL`.',
                  },
                ),
              ),
              googleDrive: t.Optional(
                t.Object(
                  {
                    userIntegrationId: t.Optional(t.String({ examples: ['kLcd8Z4dzXN1z3QzS'] })),
                    filename: t.Optional(t.String({ examples: ['results'] })),
                    format: t.Optional(t.Union([t.String({ examples: ['json'] }), t.Null()])),
                    transformation: t.Optional(
                      t.Object(
                        {
                          fields: t.Optional(t.Array(t.String(), { examples: [['title', 'url']] })),
                          omit: t.Optional(t.Array(t.String(), { examples: [['html']] })),
                        },
                        {
                          title: 'WebhookDatasetTransformation',
                          description:
                            'Selects which dataset item fields are included in the output.',
                        },
                      ),
                    ),
                  },
                  {
                    title: 'WebhookGoogleDrive',
                    description:
                      'Google Drive upload configuration. Present only when `actionType` is `GOOGLE_DRIVE`.',
                  },
                ),
              ),
              githubIssue: t.Optional(
                t.Object(
                  {
                    userIntegrationId: t.Optional(t.String({ examples: ['kLcd8Z4dzXN1z3QzS'] })),
                    repository: t.Optional(t.String({ examples: ['apify/apify-docs'] })),
                    title: t.Optional(t.String({ examples: ['Actor run failed'] })),
                    body: t.Optional(t.String({ examples: ['Actor run {{resource.id}} failed.'] })),
                  },
                  {
                    title: 'WebhookGithubIssue',
                    description:
                      'GitHub issue configuration. Present only when `actionType` is `GITHUB_ISSUE`.',
                  },
                ),
              ),
              lastDispatch: t.Optional(
                t.Union([
                  t.Object(
                    {
                      status: t.Unknown(),
                      finishedAt: t.Optional(
                        t.Union([t.Date({ examples: ['2019-12-13T08:36:13.202Z'] }), t.Null()]),
                      ),
                      removedAt: t.Optional(t.Union([t.Date({ examples: [null] }), t.Null()])),
                    },
                    { title: 'WebhookLastDispatch' },
                  ),
                  t.Null(),
                ]),
              ),
              stats: t.Optional(
                t.Union([
                  t.Object(
                    {
                      totalDispatches: t.Optional(
                        t.Integer({ maximum: 9007199254740991, examples: [1] }),
                      ),
                    },
                    { title: 'WebhookStats' },
                  ),
                  t.Null(),
                ]),
              ),
            },
            { title: 'WebhookResource' },
          ),
        ),
      }),
    ]),
  }),
  actorTask_runs_getResponse200: t.Object({
    data: t.Intersect([
      t.Object(
        {
          total: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            examples: [1],
            description: 'The total number of items available across all pages.',
          }),
          offset: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            examples: [0],
            description: 'The starting position for this page of results.',
          }),
          limit: t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            examples: [1000],
            description: 'The maximum number of items returned per page.',
          }),
          desc: t.Boolean({
            examples: [false],
            description: 'Whether the results are sorted in descending order.',
          }),
          count: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            examples: [1],
            description: 'The number of items returned in this response.',
          }),
        },
        {
          title: 'PaginationResponse',
          description: 'Common pagination fields for list responses.',
        },
      ),
      t.Object({
        items: t.Array(
          t.Object(
            {
              id: t.String({ examples: ['HG7ML7M8z78YcAPEB'] }),
              actId: t.String({ examples: ['HDSasDasz78YcAPEB'] }),
              userId: t.Optional(t.String({ examples: ['7sT5jcggjjA9fNcxF'] })),
              actorTaskId: t.Optional(
                t.Union([t.String({ examples: ['KJHSKHausidyaJKHs'] }), t.Null()]),
              ),
              status: t.Unknown(),
              startedAt: t.Date({ examples: ['2019-11-30T07:34:24.202Z'] }),
              finishedAt: t.Optional(
                t.Union([t.Date({ examples: ['2019-12-12T09:30:12.202Z'] }), t.Null()]),
              ),
              buildId: t.String({ examples: ['HG7ML7M8z78YcAPEB'] }),
              buildNumber: t.Optional(
                t.String({
                  pattern: '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])(\\.[1-9][0-9]{0,4})$',
                  examples: ['0.0.2'],
                }),
              ),
              buildNumberInt: t.Optional(
                t.Integer({ maximum: 9007199254740991, examples: [10000] }),
              ),
              meta: t.Object(
                {
                  origin: t.Unknown(),
                  clientIp: t.Optional(
                    t.Union([
                      t.String({ description: 'IP address of the client that started the run.' }),
                      t.Null(),
                    ]),
                  ),
                  userAgent: t.Optional(
                    t.Union([
                      t.String({ description: 'User agent of the client that started the run.' }),
                      t.Null(),
                    ]),
                  ),
                  scheduleId: t.Optional(
                    t.Union([
                      t.String({ description: 'ID of the schedule that triggered the run.' }),
                      t.Null(),
                    ]),
                  ),
                  scheduledAt: t.Optional(
                    t.Union([
                      t.Date({ description: 'Time when the run was scheduled.' }),
                      t.Null(),
                    ]),
                  ),
                  actorRunId: t.Optional(
                    t.String({
                      examples: ['HG7ML7M8z78YcAPEB'],
                      description:
                        'ID of the Actor run that started this run. Present only when the run was started from another run.',
                    }),
                  ),
                  webhookDispatchId: t.Optional(
                    t.String({
                      examples: ['asdLZtadYvn4mBZmm'],
                      description:
                        'ID of the webhook dispatch that started the run. Present only when the run was started by a webhook.',
                    }),
                  ),
                  scheduledAct2Id: t.Optional(
                    t.String({
                      examples: ['c6KfSgoQzFhMk3etc'],
                      description:
                        'ID of the schedule action that started the Actor. Present only on runs of Actors started by a schedule.',
                    }),
                  ),
                  scheduledActorTaskId: t.Optional(
                    t.String({
                      examples: ['c6KfSgoQzFhMk3etc'],
                      description:
                        'ID of the schedule action that started the Actor task. Present only on runs of tasks started by a schedule.',
                    }),
                  ),
                },
                { title: 'RunMeta' },
              ),
              usageTotalUsd: t.Number({ examples: [0.2] }),
              defaultKeyValueStoreId: t.String({ examples: ['sfAjeR4QmeJCQzTfe'] }),
              defaultDatasetId: t.String({ examples: ['3ZojQDdFTsyE7Moy4'] }),
              defaultRequestQueueId: t.String({ examples: ['so93g2shcDzK3pA85'] }),
              standby: t.Optional(
                t.Union([t.Unknown(), t.Null()], {
                  description:
                    'Standby configuration of the run. `null` for runs that are not Actor Standby runs.',
                }),
              ),
            },
            { title: 'RunListItem' },
          ),
        ),
      }),
    ]),
  }),
  actorTask_runs_postBody: t.Object({}),
  actorTask_runs_postResponse201: t.Object({
    data: t.Object(
      {
        id: t.String({
          examples: ['HG7ML7M8z78YcAPEB'],
          description: 'Unique identifier of the Actor run.',
        }),
        actId: t.String({
          examples: ['HDSasDasz78YcAPEB'],
          description: 'ID of the Actor that was run.',
        }),
        userId: t.String({
          examples: ['7sT5jcggjjA9fNcxF'],
          description: 'ID of the user who started the run.',
        }),
        actorTaskId: t.Optional(
          t.Union([
            t.String({
              examples: ['KJHSKHausidyaJKHs'],
              description: 'ID of the Actor task, if the run was started from a task.',
            }),
            t.Null(),
          ]),
        ),
        startedAt: t.Date({
          examples: ['2019-11-30T07:34:24.202Z'],
          description: 'Time when the Actor run started.',
        }),
        finishedAt: t.Optional(
          t.Union([
            t.Date({
              examples: ['2019-12-12T09:30:12.202Z'],
              description: 'Time when the Actor run finished.',
            }),
            t.Null(),
          ]),
        ),
        status: t.Unknown(),
        statusMessage: t.Optional(
          t.Union([
            t.String({
              examples: ['Actor is running'],
              description: 'Detailed message about the run status.',
            }),
            t.Null(),
          ]),
        ),
        isStatusMessageTerminal: t.Optional(
          t.Union([
            t.Boolean({
              examples: [false],
              description: 'Whether the status message is terminal (final).',
            }),
            t.Null(),
          ]),
        ),
        meta: t.Unknown(),
        pricingInfo: t.Optional(t.Unknown()),
        stats: t.Object(
          {
            inputBodyLen: t.Optional(
              t.Union([
                t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [240] }),
                t.Null(),
              ]),
            ),
            migrationCount: t.Optional(
              t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [0] }),
            ),
            rebootCount: t.Optional(
              t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [0] }),
            ),
            restartCount: t.Optional(
              t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [0] }),
            ),
            resurrectCount: t.Optional(
              t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [2] }),
            ),
            memAvgBytes: t.Optional(t.Number({ examples: [267874071.9] })),
            memMaxBytes: t.Optional(
              t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [404713472] }),
            ),
            memCurrentBytes: t.Optional(
              t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [0] }),
            ),
            cpuAvgUsage: t.Optional(t.Number({ examples: [33.7532101107538] })),
            cpuMaxUsage: t.Optional(t.Number({ examples: [169.650735534941] })),
            cpuCurrentUsage: t.Optional(t.Number({ examples: [0] })),
            netRxBytes: t.Optional(
              t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [103508042] }),
            ),
            netTxBytes: t.Optional(
              t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [4854600] }),
            ),
            durationMillis: t.Optional(
              t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [248472] }),
            ),
            runTimeSecs: t.Optional(t.Number({ minimum: 0, examples: [248.472] })),
            metamorph: t.Optional(
              t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [0] }),
            ),
            computeUnits: t.Optional(t.Number({ minimum: 0, examples: [0.13804] })),
          },
          { title: 'RunStats', description: 'Statistics of the Actor run.' },
        ),
        chargedEventCounts: t.Optional(
          t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
            example: { 'actor-start': 1, 'page-crawled': 150, 'data-extracted': 75 },
            description:
              "A map of charged event types to their counts. The keys are event type identifiers defined by the Actor's pricing model (pay-per-event), and the values are the number of times each event was charged during this run.",
          }),
        ),
        accountedChargedEventCounts: t.Optional(
          t.Union([
            t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
              example: { 'actor-start': 1, 'page-crawled': 150 },
              description:
                'A map of charged event types to the number of their charges that have already been accounted for billing. Present only for pay-per-event Actors.',
            }),
            t.Null(),
          ]),
        ),
        eventUsage: t.Optional(
          t.Record(
            t.String(),
            t.Object(
              {
                eventTotalUsd: t.Number({
                  examples: [0.15],
                  description: 'Total cost of all charges of this event in USD.',
                }),
                eventTitle: t.String({
                  examples: ['Page crawled'],
                  description: 'Human-readable title of the event.',
                }),
              },
              {
                title: 'RunEventUsage',
                description: 'Cost of a single pay-per-event event type charged during the run.',
              },
            ),
            {
              description:
                "Cost breakdown of the pay-per-event charges in USD, keyed by event type. Present only for pay-per-event runs, and not when the run was started by the Actor's owner.",
            },
          ),
        ),
        externalChargedTotalUsd: t.Optional(
          t.Number({
            examples: [0.5],
            description:
              'Total price in USD of the pay-per-event charges made to other users. Present only on multi-tenant Standby runs.',
          }),
        ),
        standby: t.Optional(
          t.Union(
            [
              t.Object(
                {
                  deployment: t.UnionEnum(
                    [
                      'SINGLE_TENANT',
                      'MULTI_TENANT_OWNER_PAID',
                      'MULTI_TENANT_FREE_USERS',
                      'MULTI_TENANT_PAYING_USERS',
                    ],
                    {
                      examples: ['MULTI_TENANT_PAYING_USERS'],
                      description:
                        "Which pool the Server Actor run serves. `SINGLE_TENANT` is a private instance in the caller's account.\nThe `MULTI_TENANT_*` pools run in the Actor owner's account and serve many callers;\ncharges in them require a `requestId` (see the charge endpoint).\n",
                      default: undefined,
                    },
                  ),
                },
                {
                  title: 'RunStandby',
                  description:
                    'Standby configuration of the run. Present only on Actor Standby runs.',
                },
              ),
              t.Null(),
            ],
            {
              description:
                'Server Actor deployment of this run, `null` for runs not started by a Server Actor request.',
            },
          ),
        ),
        integrationTracking: t.Optional(t.Unknown()),
        createdByOrganizationMemberUserId: t.Optional(
          t.String({
            examples: ['7sT5jcggjjA9fNcxF'],
            description:
              'ID of the organization member who started the run. Present only for runs started on behalf of an organization.',
          }),
        ),
        consoleUrl: t.Optional(
          t.String({
            format: 'uri',
            examples: ['https://console.apify.com/view/runs/HG7ML7M8z78YcAPEB'],
            description:
              'URL of the run in Apify Console. Returned only by the [Get Actor run](/api/v2/actor-run-get) endpoint.',
          }),
        ),
        output: t.Optional(
          t.Record(t.String(), t.String({ format: 'uri' }), {
            example: { results: 'https://api.apify.com/v2/datasets/wmKPijuyDnPZAPRMk/items' },
            description:
              'Output links of the run, generated from the output schema of the Actor build. Present only if the build defines an output schema.',
          }),
        ),
        options: t.Object(
          {
            build: t.String({ examples: ['latest'] }),
            timeoutSecs: t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [300] }),
            memoryMbytes: t.Integer({ minimum: 128, maximum: 32768, examples: [1024] }),
            diskMbytes: t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [2048] }),
            restartOnError: t.Optional(
              t.Union([
                t.Boolean({
                  examples: [false],
                  description: 'Whether to automatically restart the run if it fails.',
                }),
                t.Null(),
              ]),
            ),
            maxItems: t.Optional(
              t.Union([
                t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [1000] }),
                t.Null(),
              ]),
            ),
            maxTotalChargeUsd: t.Optional(
              t.Union([t.Number({ minimum: 0, examples: [5] }), t.Null()]),
            ),
            isMaxTotalChargeUsdSetByUser: t.Optional(
              t.Boolean({
                examples: [true],
                description:
                  'Whether the user explicitly set `maxTotalChargeUsd` when starting the run. Not present for pay-per-result Actors.',
              }),
            ),
          },
          { title: 'RunOptions', description: 'Configuration options for the Actor run.' },
        ),
        buildId: t.String({
          examples: ['7sT5jcggjjA9fNcxF'],
          description: 'ID of the Actor build used for this run.',
        }),
        exitCode: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              examples: [0],
              description: 'Exit code of the Actor run process.',
            }),
            t.Null(),
          ]),
        ),
        generalAccess: t.Optional(
          t.Union([t.Unknown(), t.Null()], {
            description: 'General access level for the Actor run.',
          }),
        ),
        defaultKeyValueStoreId: t.String({
          examples: ['eJNzqsbPiopwJcgGQ'],
          description: 'ID of the default key-value store for this run.',
        }),
        defaultDatasetId: t.String({
          examples: ['wmKPijuyDnPZAPRMk'],
          description: 'ID of the default dataset for this run.',
        }),
        defaultRequestQueueId: t.String({
          examples: ['FL35cSF7jrxr3BY39'],
          description: 'ID of the default request queue for this run.',
        }),
        storageIds: t.Optional(
          t.Object(
            {
              datasets: t.Optional(
                t.Object(
                  {
                    default: t.Optional(
                      t.String({
                        example: 'wmKPijuyDnPZAPRMk',
                        description: 'ID of the default dataset for this run.',
                      }),
                    ),
                  },
                  {
                    additionalProperties: t.String(),
                    description: 'Aliased dataset IDs for this run.',
                  },
                ),
              ),
              keyValueStores: t.Optional(
                t.Object(
                  {
                    default: t.Optional(
                      t.String({
                        example: 'eJNzqsbPiopwJcgGQ',
                        description: 'ID of the default key-value store for this run.',
                      }),
                    ),
                  },
                  {
                    additionalProperties: t.String(),
                    description: 'Aliased key-value store IDs for this run.',
                  },
                ),
              ),
              requestQueues: t.Optional(
                t.Object(
                  {
                    default: t.Optional(
                      t.String({
                        example: 'FL35cSF7jrxr3BY39',
                        description: 'ID of the default request queue for this run.',
                      }),
                    ),
                  },
                  {
                    additionalProperties: t.String(),
                    description: 'Aliased request queue IDs for this run.',
                  },
                ),
              ),
            },
            {
              description:
                'A map of aliased storage IDs associated with this run, grouped by storage type.',
            },
          ),
        ),
        buildNumber: t.Optional(
          t.Union([
            t.String({
              pattern: '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])(\\.[1-9][0-9]{0,4})$',
              examples: ['0.0.36'],
              description: 'Build number of the Actor build used for this run.',
            }),
            t.Null(),
          ]),
        ),
        containerUrl: t.Optional(
          t.String({
            format: 'uri',
            examples: ['https://g8kd8kbc5ge8.runs.apify.net'],
            description: 'URL of the container running the Actor.',
          }),
        ),
        isContainerServerReady: t.Optional(
          t.Union([
            t.Boolean({
              examples: [true],
              description: "Whether the container's HTTP server is ready to accept requests.",
            }),
            t.Null(),
          ]),
        ),
        gitBranchName: t.Optional(
          t.Union([
            t.String({
              examples: ['master'],
              description: 'Name of the git branch used for the Actor build.',
            }),
            t.Null(),
          ]),
        ),
        usage: t.Optional(
          t.Union(
            [
              t.Object(
                {
                  ACTOR_COMPUTE_UNITS: t.Optional(t.Union([t.Number({ examples: [3] }), t.Null()])),
                  DATASET_READS: t.Optional(
                    t.Union([t.Integer({ maximum: 9007199254740991, examples: [4] }), t.Null()]),
                  ),
                  DATASET_WRITES: t.Optional(
                    t.Union([t.Integer({ maximum: 9007199254740991, examples: [4] }), t.Null()]),
                  ),
                  KEY_VALUE_STORE_READS: t.Optional(
                    t.Union([t.Integer({ maximum: 9007199254740991, examples: [5] }), t.Null()]),
                  ),
                  KEY_VALUE_STORE_WRITES: t.Optional(
                    t.Union([t.Integer({ maximum: 9007199254740991, examples: [3] }), t.Null()]),
                  ),
                  KEY_VALUE_STORE_LISTS: t.Optional(
                    t.Union([t.Integer({ maximum: 9007199254740991, examples: [5] }), t.Null()]),
                  ),
                  REQUEST_QUEUE_READS: t.Optional(
                    t.Union([t.Integer({ maximum: 9007199254740991, examples: [2] }), t.Null()]),
                  ),
                  REQUEST_QUEUE_WRITES: t.Optional(
                    t.Union([t.Integer({ maximum: 9007199254740991, examples: [1] }), t.Null()]),
                  ),
                  DATA_TRANSFER_INTERNAL_GBYTES: t.Optional(
                    t.Union([t.Number({ examples: [1] }), t.Null()]),
                  ),
                  DATA_TRANSFER_EXTERNAL_GBYTES: t.Optional(
                    t.Union([t.Number({ examples: [3] }), t.Null()]),
                  ),
                  PROXY_RESIDENTIAL_TRANSFER_GBYTES: t.Optional(
                    t.Union([t.Number({ examples: [34] }), t.Null()]),
                  ),
                  PROXY_SERPS: t.Optional(
                    t.Union([t.Integer({ maximum: 9007199254740991, examples: [3] }), t.Null()]),
                  ),
                  PROXY_UNBLOCKER_UNITS: t.Optional(
                    t.Union([t.Number({ examples: [0] }), t.Null()]),
                  ),
                },
                { title: 'RunUsage' },
              ),
              t.Null(),
            ],
            { description: 'Resource usage statistics for the run.' },
          ),
        ),
        usageTotalUsd: t.Optional(
          t.Union([
            t.Number({
              examples: [0.2654],
              description:
                "Total cost in USD for this run. Represents what you actually pay. For run owners: includes platform usage (compute units) and/or event costs depending on the Actor's pricing model. For run non-owners: only available for pay-per-event Actors (event costs only). Requires authentication token to access.",
            }),
            t.Null(),
          ]),
        ),
        usageUsd: t.Optional(
          t.Union(
            [
              t.Object(
                {
                  ACTOR_COMPUTE_UNITS: t.Optional(
                    t.Union([t.Number({ examples: [0.0003] }), t.Null()]),
                  ),
                  DATASET_READS: t.Optional(t.Union([t.Number({ examples: [0.0001] }), t.Null()])),
                  DATASET_WRITES: t.Optional(t.Union([t.Number({ examples: [0.0001] }), t.Null()])),
                  KEY_VALUE_STORE_READS: t.Optional(
                    t.Union([t.Number({ examples: [0.0001] }), t.Null()]),
                  ),
                  KEY_VALUE_STORE_WRITES: t.Optional(
                    t.Union([t.Number({ examples: [0.00005] }), t.Null()]),
                  ),
                  KEY_VALUE_STORE_LISTS: t.Optional(
                    t.Union([t.Number({ examples: [0.0001] }), t.Null()]),
                  ),
                  REQUEST_QUEUE_READS: t.Optional(
                    t.Union([t.Number({ examples: [0.0001] }), t.Null()]),
                  ),
                  REQUEST_QUEUE_WRITES: t.Optional(
                    t.Union([t.Number({ examples: [0.0001] }), t.Null()]),
                  ),
                  DATA_TRANSFER_INTERNAL_GBYTES: t.Optional(
                    t.Union([t.Number({ examples: [0.001] }), t.Null()]),
                  ),
                  DATA_TRANSFER_EXTERNAL_GBYTES: t.Optional(
                    t.Union([t.Number({ examples: [0.003] }), t.Null()]),
                  ),
                  PROXY_RESIDENTIAL_TRANSFER_GBYTES: t.Optional(
                    t.Union([t.Number({ examples: [0.034] }), t.Null()]),
                  ),
                  PROXY_SERPS: t.Optional(t.Union([t.Number({ examples: [0.003] }), t.Null()])),
                  PROXY_UNBLOCKER_UNITS: t.Optional(
                    t.Union([t.Number({ examples: [0] }), t.Null()]),
                  ),
                },
                {
                  title: 'RunUsageUsd',
                  description:
                    'Resource usage costs in USD. All values are monetary amounts in US dollars.',
                },
              ),
              t.Null(),
            ],
            {
              description:
                'Platform usage costs breakdown in USD. Only present if you own the run and are paying for platform usage (pay per usage, or pay per event with usage costs, such as runs of single-tenant Server Actors). Not available for standard pay-per-event Actors. Requires authentication token to access.',
            },
          ),
        ),
        metamorphs: t.Optional(
          t.Union(
            [
              t.Array(
                t.Object(
                  {
                    createdAt: t.Date({
                      examples: ['2019-11-30T07:39:24.202Z'],
                      description: 'Time when the metamorph occurred.',
                    }),
                    actorId: t.String({
                      examples: ['nspoEjklmnsF2oosD'],
                      description: 'ID of the Actor that the run was metamorphed to.',
                    }),
                    buildId: t.String({
                      examples: ['ME6oKecqy5kXDS4KQ'],
                      description: 'ID of the build used for the metamorphed Actor.',
                    }),
                    inputKey: t.Optional(
                      t.Union([
                        t.String({
                          examples: ['INPUT-METAMORPH-1'],
                          description: 'Key of the input record in the key-value store.',
                        }),
                        t.Null(),
                      ]),
                    ),
                    buildTags: t.Optional(
                      t.Array(t.String(), {
                        examples: [['latest']],
                        description: 'Build tags of the build used for the metamorphed Actor.',
                      }),
                    ),
                  },
                  {
                    title: 'RunMetamorphEvent',
                    description:
                      'Information about a metamorph event that occurred during the run.',
                  },
                ),
              ),
              t.Null(),
            ],
            { description: 'List of metamorph events that occurred during the run.' },
          ),
        ),
        platformUsageBillingModel: t.Optional(
          t.String({
            examples: ['USER'],
            description: 'Indicates which party covers platform usage costs for this run.',
          }),
        ),
      },
      { title: 'Run', description: 'Represents an Actor run and its associated data.' },
    ),
  }),
  actorTask_runSync_getResponse201: t.Object({}),
  actorTask_runSync_postBody: t.Object({}),
  actorTask_runSync_postResponse201: t.Object({}),
  actorTask_runSyncGetDatasetItems_getResponse201: t.Object({}),
  actorTask_runSyncGetDatasetItems_postBody: t.Object({}),
  actorTask_runSyncGetDatasetItems_postResponse201: t.Object({}),
  actorTask_runs_last_getResponse200: t.Object({ data: t.Unknown() }),
  actorTask_runs_last_metamorph_postQuery: t.Object({
    build: t.Optional(t.String({ example: 'beta' })),
  }),
  actorRuns_getQuery: t.Object({
    status: t.Optional(t.Array(t.String(), { example: ['SUCCEEDED'] })),
    startedAfter: t.Optional(t.Date({ example: '2025-09-01T00:00:00.000Z' })),
    startedBefore: t.Optional(t.Date({ example: '2025-09-17T23:59:59.000Z' })),
    deployment: t.Optional(t.Array(t.String(), { example: ['SINGLE_TENANT'] })),
  }),
  actorRuns_getResponse200: t.Unknown(),
  actorRun_getParams: t.Object({ runId: t.String({ example: '3KH8gEpp4d8uQSe8T' }) }),
  actorRun_getQuery: t.Object({
    waitForFinish: t.Optional(t.Number({ format: 'double', example: 60 })),
  }),
  actorRun_getResponse200: t.Unknown(),
  actorRun_getResponse408: t.Unknown(),
  actorRun_putBody: t.Intersect([
    t.Object(
      {
        runId: t.Optional(t.String({ examples: ['3KH8gEpp4d8uQSe8T'] })),
        statusMessage: t.Optional(t.String({ examples: ['Actor has finished'] })),
        isStatusMessageTerminal: t.Optional(t.Boolean({ examples: [true] })),
        generalAccess: t.Optional(
          t.UnionEnum(
            [
              'ANYONE_WITH_ID_CAN_READ',
              'ANYONE_WITH_NAME_CAN_READ',
              'FOLLOW_USER_SETTING',
              'RESTRICTED',
            ],
            {
              examples: ['RESTRICTED'],
              title: 'GeneralAccess',
              description: 'Defines the general access level for the resource.',
              default: undefined,
            },
          ),
        ),
      },
      { title: 'UpdateRunRequest' },
    ),
    t.Unknown(),
  ]),
  actorRun_putResponse200: t.Object({ data: t.Unknown() }, { title: 'RunResponse' }),
  actorRun_abort_postQuery: t.Object({ gracefully: t.Optional(t.Boolean({ example: true })) }),
  actorRun_metamorph_postQuery: t.Object({
    targetActorId: t.String({ example: 'HDSasDasz78YcAPEB' }),
    build: t.Optional(t.String({ example: 'beta' })),
  }),
  PostChargeRunHeaders: t.Object({ 'idempotency-key': t.String() }),
  PostChargeRunBody: t.Object(
    {
      eventName: t.String({ examples: ['ANALYZE_PAGE'] }),
      count: t.Integer({ maximum: 9007199254740991, examples: [1] }),
      requestId: t.Optional(
        t.String({
          examples: ['7Hs2kQw9LxP4mN1vB'],
          description:
            'ID of the Server Actor request being charged, from the `X-Actor-Request-ID` header of the incoming request. Required for multi-tenant Server Actor runs, where it identifies the request the charge belongs to. Runs of single-tenant Server Actors ignore it.',
        }),
      ),
    },
    { title: 'ChargeRunRequest' },
  ),
  PostChargeRunResponse201: t.Object({}, { additionalProperties: false }),
  actorBuilds_getResponse200: t.Object(
    {
      data: t.Intersect(
        [
          t.Unknown(),
          t.Object({
            items: t.Array(
              t.Object(
                {
                  id: t.String({ examples: ['HG7ML7M8z78YcAPEB'] }),
                  actId: t.Optional(t.String({ examples: ['janedoe~my-actor'] })),
                  userId: t.Optional(t.String({ examples: ['klmdEpoiojmdEMlk3'] })),
                  status: t.Unknown(),
                  startedAt: t.Date({ examples: ['2019-11-30T07:34:24.202Z'] }),
                  finishedAt: t.Optional(
                    t.Union([t.Date({ examples: ['2019-12-12T09:30:12.202Z'] }), t.Null()]),
                  ),
                  usageTotalUsd: t.Optional(
                    t.Number({
                      examples: [0.02],
                      description:
                        'Total cost in USD for this build. Requires authentication token to access.',
                    }),
                  ),
                  buildNumber: t.String({
                    pattern: '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])(\\.[1-9][0-9]{0,4})$',
                    examples: ['0.1.1'],
                  }),
                  buildNumberInt: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [10000] }),
                  ),
                  meta: t.Optional(t.Unknown()),
                },
                { title: 'BuildListItem' },
              ),
            ),
          }),
        ],
        { title: 'ListOfBuilds' },
      ),
    },
    { title: 'ListOfBuildsResponse' },
  ),
  actorBuild_getParams: t.Object({ buildId: t.String({ example: 'soSkq9ekdmfOslopH' }) }),
  actorBuild_getQuery: t.Object({
    waitForFinish: t.Optional(t.Number({ format: 'double', example: 60 })),
  }),
  actorBuild_getResponse200: t.Unknown(),
  actorBuild_abort_postResponse200: t.Unknown(),
  actorBuild_openapi_json_getResponse200: t.Object(
    {},
    { description: 'A standard OpenAPI 3.x JSON document.' },
  ),
  actorOAuthAccounts_getParams: t.Object({
    connectionId: t.String({ example: 'kD9fm2Xp4cJq7Lw8N' }),
  }),
  actorOAuthAccounts_getResponse200: t.Object(
    {
      data: t.Object(
        {
          total: t.Integer({ maximum: 9007199254740991, examples: [1] }),
          items: t.Array(t.Unknown()),
        },
        { title: 'ListOfActorOAuthAccounts' },
      ),
    },
    { title: 'ListOfActorOAuthAccountsResponse' },
  ),
  actorOAuthAccount_getParams: t.Object({
    connectionId: t.String({ example: 'Rk3mP8xQ2vN5tY7wZ' }),
  }),
  actorOAuthAccount_getResponse200: t.Object(
    {
      data: t.Object(
        {
          _id: t.String({ examples: ['Rk3mP8xQ2vN5tY7wZ'] }),
          userId: t.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
          connectionId: t.String({ examples: ['kD9fm2Xp4cJq7Lw8N'] }),
          createdAt: t.Date({ examples: ['2026-01-28T10:00:00.000Z'] }),
          modifiedAt: t.Date({ examples: ['2026-01-28T10:05:00.000Z'] }),
          authorizedAt: t.Optional(
            t.Union([t.Date({ examples: ['2026-01-28T10:05:00.000Z'] }), t.Null()]),
          ),
          description: t.Optional(
            t.Union([
              t.String({
                examples: ['jane.doe@example.com'],
                description: 'Label of the connected account, usually its email address.',
              }),
              t.Null(),
            ]),
          ),
          data: t.Object(
            {},
            {
              description:
                'The OAuth tokens of the account, such as `access_token`, `refresh_token`, `scope` and `expiry_date`. The exact\nfields depend on the OAuth provider.\n',
            },
          ),
        },
        {
          title: 'ActorOAuthAccount',
          description: 'An account a user connected through an Actor OAuth connection.',
        },
      ),
    },
    { title: 'ActorOAuthAccountResponse' },
  ),
  keyValueStores_getQuery: t.Object({ ownership: t.Optional(t.Unknown()) }),
  keyValueStores_getResponse200: t.Object(
    {
      data: t.Intersect(
        [
          t.Unknown(),
          t.Object({
            unnamed: t.Optional(
              t.Boolean({
                examples: [false],
                description: 'Whether the listing was filtered to only unnamed key-value stores.',
              }),
            ),
            items: t.Array(
              t.Object(
                {
                  id: t.String({ examples: ['WkzbQMuFYuamGv3YF'] }),
                  name: t.Optional(
                    t.Union([t.String({ examples: ['d7b9MDYsbtX5L7XAj'] }), t.Null()]),
                  ),
                  title: t.Optional(t.Union([t.String({ examples: ['My Store'] }), t.Null()])),
                  userId: t.Optional(
                    t.Union([t.String({ examples: ['BPWDBd7Z9c746JAnF'] }), t.Null()]),
                  ),
                  username: t.Optional(t.Union([t.String({ examples: ['janedoe'] }), t.Null()])),
                  createdAt: t.Date({ examples: ['2019-12-12T07:34:14.202Z'] }),
                  modifiedAt: t.Date({ examples: ['2019-12-13T08:36:13.202Z'] }),
                  accessedAt: t.Date({ examples: ['2019-12-14T08:36:13.202Z'] }),
                  actId: t.Optional(t.Union([t.String({ examples: [null] }), t.Null()])),
                  actRunId: t.Optional(t.Union([t.String({ examples: [null] }), t.Null()])),
                  schema: t.Optional(
                    t.Union([
                      t.Union([
                        t.Object(
                          {},
                          {
                            description:
                              'Optional JSON schema describing the keys stored in the key-value store. Older stores return it as a JSON string.',
                          },
                        ),
                        t.String({
                          description:
                            'Optional JSON schema describing the keys stored in the key-value store. Older stores return it as a JSON string.',
                        }),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  generalAccess: t.Optional(t.Union([t.Unknown(), t.Null()])),
                  stats: t.Optional(
                    t.Object(
                      {
                        readCount: t.Optional(
                          t.Integer({ maximum: 9007199254740991, examples: [9] }),
                        ),
                        writeCount: t.Optional(
                          t.Integer({ maximum: 9007199254740991, examples: [3] }),
                        ),
                        deleteCount: t.Optional(
                          t.Integer({ maximum: 9007199254740991, examples: [6] }),
                        ),
                        listCount: t.Optional(
                          t.Integer({ maximum: 9007199254740991, examples: [2] }),
                        ),
                        s3StorageBytes: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            examples: [18],
                            description: 'Storage size in bytes.',
                          }),
                        ),
                      },
                      { title: 'KeyValueStoreListStats' },
                    ),
                  ),
                },
                { title: 'KeyValueStoreListItem' },
              ),
            ),
          }),
        ],
        { title: 'ListOfKeyValueStores' },
      ),
    },
    { title: 'ListOfKeyValueStoresResponse' },
  ),
  keyValueStores_postQuery: t.Object({ name: t.Optional(t.String({ example: 'eshop-values' })) }),
  keyValueStores_postResponse200: t.Object(
    {
      data: t.Object(
        {
          id: t.String({ examples: ['WkzbQMuFYuamGv3YF'] }),
          name: t.Optional(t.Union([t.String({ examples: ['d7b9MDYsbtX5L7XAj'] }), t.Null()])),
          title: t.Optional(t.Union([t.String({ examples: ['My Store'] }), t.Null()])),
          userId: t.Optional(t.Union([t.String({ examples: ['BPWDBd7Z9c746JAnF'] }), t.Null()])),
          username: t.Optional(t.Union([t.String({ examples: ['janedoe'] }), t.Null()])),
          createdAt: t.Date({ examples: ['2019-12-12T07:34:14.202Z'] }),
          modifiedAt: t.Date({ examples: ['2019-12-13T08:36:13.202Z'] }),
          accessedAt: t.Date({ examples: ['2019-12-14T08:36:13.202Z'] }),
          actId: t.Optional(t.Union([t.String({ examples: [null] }), t.Null()])),
          actRunId: t.Optional(t.Union([t.String({ examples: [null] }), t.Null()])),
          consoleUrl: t.Optional(
            t.String({
              format: 'uri',
              examples: ['https://console.apify.com/storage/key-value-stores/27TmTznX9YPeAYhkC'],
            }),
          ),
          keysPublicUrl: t.Optional(
            t.String({
              format: 'uri',
              examples: [
                'https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/keys?signature=abc123',
              ],
              description: 'A public link to access keys of the key-value store directly.',
            }),
          ),
          recordsPublicUrl: t.Optional(
            t.String({
              format: 'uri',
              examples: ['https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/records'],
              description: 'A public link to access records of the key-value store directly.',
            }),
          ),
          schema: t.Optional(
            t.Union([
              t.Object(
                {},
                {
                  description:
                    'Optional JSON schema describing the keys stored in the key-value store.',
                },
              ),
              t.Null(),
            ]),
          ),
          urlSigningSecretKey: t.Optional(
            t.Union([
              t.String({
                description:
                  'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the key-value store.',
              }),
              t.Null(),
            ]),
          ),
          generalAccess: t.Optional(t.Union([t.Unknown(), t.Null()])),
          stats: t.Optional(
            t.Object(
              {
                readCount: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [9] })),
                writeCount: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [3] })),
                deleteCount: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [6] })),
                listCount: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [2] })),
                s3StorageBytes: t.Optional(
                  t.Integer({ maximum: 9007199254740991, examples: [18] }),
                ),
                storageBytes: t.Optional(
                  t.Integer({ maximum: 9007199254740991, examples: [457225] }),
                ),
              },
              { title: 'KeyValueStoreStats' },
            ),
          ),
        },
        { title: 'KeyValueStoreResource' },
      ),
    },
    { title: 'KeyValueStoreResponse', description: 'Response containing key-value store data.' },
  ),
  keyValueStores_postResponse201: t.Unknown(),
  keyValueStore_keys_getParams: t.Object({ storeId: t.String({ example: 'WkzbQMuFYuamGv3YF' }) }),
  keyValueStore_keys_getQuery: t.Object({
    exclusiveStartKey: t.Optional(t.String({ example: 'Ihnsp8YrvJ8102Kj' })),
    limit: t.Optional(
      t.Number({ format: 'int32', minimum: 1, maximum: 1000, example: 100, default: 1000 }),
    ),
    collection: t.Optional(t.String({ example: 'postImages' })),
    prefix: t.Optional(t.String({ example: 'post-images-' })),
    signature: t.Optional(t.String({ example: '2wTI46Bg8qWQrV7tavlPI' })),
  }),
  keyValueStore_records_getQuery: t.Object({
    collection: t.Optional(t.String({ example: 'my-collection' })),
    prefix: t.Optional(t.String({ example: 'my-prefix/' })),
  }),
  keyValueStore_record_getParams: t.Object({ recordKey: t.String({ example: 'someKey' }) }),
  keyValueStore_record_getQuery: t.Object({ attachment: t.Optional(t.Boolean({ example: true })) }),
  datasets_getQuery: t.Object({
    unnamed: t.Optional(t.Boolean({ example: true })),
    ownership: t.Optional(
      t.UnionEnum(['ownedByMe', 'sharedWithMe'], { examples: ['ownedByMe'], default: undefined }),
    ),
  }),
  datasets_getResponse200: t.Object(
    {
      data: t.Intersect(
        [
          t.Unknown(),
          t.Object({
            unnamed: t.Optional(
              t.Boolean({
                examples: [false],
                description: 'Whether the listing was filtered to only unnamed datasets.',
              }),
            ),
            items: t.Array(
              t.Object(
                {
                  id: t.String({ examples: ['WkzbQMuFYuamGv3YF'] }),
                  name: t.Optional(
                    t.Union([t.String({ examples: ['d7b9MDYsbtX5L7XAj'] }), t.Null()]),
                  ),
                  userId: t.String({ examples: ['tbXmWu7GCxnyYtSiL'] }),
                  createdAt: t.Date({ examples: ['2019-12-12T07:34:14.202Z'] }),
                  modifiedAt: t.Date({ examples: ['2019-12-13T08:36:13.202Z'] }),
                  accessedAt: t.Date({ examples: ['2019-12-14T08:36:13.202Z'] }),
                  itemCount: t.Integer({ maximum: 9007199254740991, examples: [7] }),
                  cleanItemCount: t.Integer({ maximum: 9007199254740991, examples: [5] }),
                  actId: t.Optional(
                    t.Union([t.String({ examples: ['zdc3Pyhyz3m8vjDeM'] }), t.Null()]),
                  ),
                  actRunId: t.Optional(
                    t.Union([t.String({ examples: ['HG7ML7M8z78YcAPEB'] }), t.Null()]),
                  ),
                  title: t.Optional(t.Union([t.String({ examples: ['My Dataset'] }), t.Null()])),
                  username: t.Optional(t.String({ examples: ['janedoe'] })),
                  generalAccess: t.Optional(t.Union([t.Unknown(), t.Null()])),
                  stats: t.Optional(t.Unknown()),
                },
                { title: 'DatasetListItem' },
              ),
            ),
          }),
        ],
        { title: 'ListOfDatasets' },
      ),
    },
    { title: 'ListOfDatasetsResponse' },
  ),
  datasets_postQuery: t.Object({ name: t.Optional(t.String({ example: 'eshop-items' })) }),
  datasets_postResponse200: t.Object(
    {
      data: t.Object(
        {
          id: t.String({ examples: ['WkzbQMuFYuamGv3YF'] }),
          name: t.Optional(t.Union([t.String({ examples: ['d7b9MDYsbtX5L7XAj'] }), t.Null()])),
          title: t.Optional(t.Union([t.String({ examples: ['My Dataset'] }), t.Null()])),
          userId: t.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
          createdAt: t.Date({ examples: ['2019-12-12T07:34:14.202Z'] }),
          modifiedAt: t.Date({ examples: ['2019-12-13T08:36:13.202Z'] }),
          accessedAt: t.Date({ examples: ['2019-12-14T08:36:13.202Z'] }),
          itemCount: t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [7] }),
          cleanItemCount: t.Integer({ minimum: 0, maximum: 9007199254740991, examples: [5] }),
          actId: t.Optional(t.Union([t.String(), t.Null()])),
          actRunId: t.Optional(t.Union([t.String(), t.Null()])),
          fields: t.Optional(t.Union([t.Array(t.String(), { description: '' }), t.Null()])),
          schema: t.Optional(
            t.Union([
              t.Object(
                {},
                {
                  example: {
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
                  description:
                    'Defines the schema of items in your dataset, the full specification can be found in [Apify docs](/storage/dataset-schema)',
                },
              ),
              t.Null(),
            ]),
          ),
          consoleUrl: t.String({
            format: 'uri',
            examples: ['https://console.apify.com/storage/datasets/27TmTznX9YPeAYhkC'],
          }),
          itemsPublicUrl: t.Optional(
            t.String({
              format: 'uri',
              examples: [
                'https://api.apify.com/v2/datasets/WkzbQMuFYuamGv3YF/items?signature=abc123',
              ],
              description: 'A public link to access the dataset items directly.',
            }),
          ),
          urlSigningSecretKey: t.Optional(
            t.Union([
              t.String({
                description:
                  'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the dataset.',
              }),
              t.Null(),
            ]),
          ),
          generalAccess: t.Optional(t.Union([t.Unknown(), t.Null()])),
          stats: t.Optional(
            t.Object(
              {
                readCount: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [22] })),
                writeCount: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [3] })),
                storageBytes: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    examples: [783],
                    description: 'Total storage size in bytes.',
                  }),
                ),
                inflatedBytes: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    examples: [0],
                    description: 'Uncompressed size in bytes.',
                  }),
                ),
              },
              { title: 'DatasetStats' },
            ),
          ),
        },
        { title: 'DatasetResource' },
      ),
    },
    { title: 'DatasetResponse', description: 'Response containing dataset metadata.' },
  ),
  datasets_postResponse201: t.Unknown(),
  dataset_items_postParams: t.Object({ datasetId: t.String({ example: 'WkzbQMuFYuamGv3YF' }) }),
  dataset_items_postHeaders: t.Object({
    'content-encoding': t.Optional(
      t.UnionEnum(['br', 'gzip', 'zstd', 'deflate', 'identity'], { default: undefined }),
    ),
  }),
  requestQueues_getQuery: t.Object({ ownership: t.Optional(t.Unknown()) }),
  requestQueues_getResponse200: t.Object(
    {
      data: t.Intersect(
        [
          t.Unknown(),
          t.Object({
            unnamed: t.Optional(
              t.Boolean({
                examples: [false],
                description: 'Whether the listing was filtered to only unnamed request queues.',
              }),
            ),
            items: t.Array(
              t.Object(
                {
                  id: t.Unknown(),
                  name: t.Optional(
                    t.Union([
                      t.String({
                        examples: ['some-name'],
                        description: 'The name of the request queue.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  title: t.Optional(
                    t.Union([
                      t.String({
                        examples: ['My Queue'],
                        description: 'The title of the request queue.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  userId: t.Unknown(),
                  username: t.Optional(
                    t.String({
                      examples: ['janedoe'],
                      description: 'The username of the user who owns the request queue.',
                    }),
                  ),
                  createdAt: t.Unknown(),
                  modifiedAt: t.Unknown(),
                  accessedAt: t.Unknown(),
                  expireAt: t.Optional(
                    t.Date({
                      examples: ['2019-06-02T17:15:06.751Z'],
                      description:
                        'The timestamp when the request queue will expire and be deleted.',
                    }),
                  ),
                  totalRequestCount: t.Unknown(),
                  handledRequestCount: t.Unknown(),
                  pendingRequestCount: t.Unknown(),
                  actId: t.Optional(
                    t.Union([
                      t.String({
                        description: 'The ID of the Actor that created this request queue.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  actRunId: t.Optional(
                    t.Union([
                      t.String({
                        description: 'The ID of the Actor run that created this request queue.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  hadMultipleClients: t.Unknown(),
                  generalAccess: t.Optional(t.Union([t.Unknown(), t.Null()])),
                  stats: t.Optional(
                    t.Object(
                      {
                        deleteCount: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            examples: [0],
                            description:
                              'The number of delete operations performed on the request queue.',
                          }),
                        ),
                        headItemReadCount: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            examples: [5],
                            description: 'The number of times requests from the head were read.',
                          }),
                        ),
                        readCount: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            examples: [100],
                            description:
                              'The total number of read operations performed on the request queue.',
                          }),
                        ),
                        writeCount: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            examples: [10],
                            description:
                              'The total number of write operations performed on the request queue.',
                          }),
                        ),
                        s3StorageBytes: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            examples: [0],
                            description: 'The storage size in bytes of requests stored in S3.',
                          }),
                        ),
                        dynamodbStorageBytes: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            examples: [1024],
                            description:
                              'The storage size in bytes of requests stored in DynamoDB.',
                          }),
                        ),
                      },
                      {
                        title: 'RequestQueueListStats',
                        description:
                          'Statistics about request queue operations and storage, as returned in request queue lists.',
                      },
                    ),
                  ),
                },
                {
                  title: 'RequestQueueListItem',
                  description: 'A shortened request queue object for list responses.',
                },
              ),
              { description: 'The array of request queues.' },
            ),
          }),
        ],
        { title: 'ListOfRequestQueues', description: 'A paginated list of request queues.' },
      ),
    },
    {
      title: 'ListOfRequestQueuesResponse',
      description: 'Response containing a list of request queues.',
    },
  ),
  requestQueues_postQuery: t.Object({ name: t.Optional(t.String({ example: 'example-com' })) }),
  requestQueues_postResponse200: t.Object(
    {
      data: t.Object(
        {
          id: t.String({
            examples: ['WkzbQMuFYuamGv3YF'],
            description: 'A unique identifier assigned to the request queue.',
          }),
          name: t.Optional(
            t.Union([
              t.String({ examples: ['some-name'], description: 'The name of the request queue.' }),
              t.Null(),
            ]),
          ),
          title: t.Optional(
            t.Union([
              t.String({ examples: ['My Queue'], description: 'The title of the request queue.' }),
              t.Null(),
            ]),
          ),
          userId: t.String({
            examples: ['wRsJZtadYvn4mBZmm'],
            description: 'The ID of the user who owns the request queue.',
          }),
          actId: t.Optional(
            t.Union([
              t.String({ description: 'The ID of the Actor that created this request queue.' }),
              t.Null(),
            ]),
          ),
          actRunId: t.Optional(
            t.Union([
              t.String({ description: 'The ID of the Actor run that created this request queue.' }),
              t.Null(),
            ]),
          ),
          createdAt: t.Date({
            examples: ['2019-12-12T07:34:14.202Z'],
            description: 'The timestamp when the request queue was created.',
          }),
          modifiedAt: t.Date({
            examples: ['2019-12-13T08:36:13.202Z'],
            description:
              'The timestamp when the request queue was last modified. Modifications include adding, updating, or removing requests, as well as locking or unlocking requests in the request queue.',
          }),
          accessedAt: t.Date({
            examples: ['2019-12-14T08:36:13.202Z'],
            description: 'The timestamp when the request queue was last accessed.',
          }),
          totalRequestCount: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            examples: [870],
            description: 'The total number of requests in the request queue.',
          }),
          handledRequestCount: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            examples: [100],
            description: 'The number of requests that have been handled.',
          }),
          pendingRequestCount: t.Integer({
            maximum: 9007199254740991,
            examples: [670],
            description: 'The number of requests that are pending and have not been handled yet.',
          }),
          hadMultipleClients: t.Boolean({
            examples: [true],
            description:
              'Whether the request queue has been accessed by multiple different clients.',
          }),
          consoleUrl: t.String({
            format: 'uri',
            examples: ['https://api.apify.com/v2/request-queues/27TmTznX9YPeAYhkC'],
            description: 'The URL to view the request queue in the Apify console.',
          }),
          stats: t.Optional(
            t.Object(
              {
                deleteCount: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    examples: [0],
                    description: 'The number of delete operations performed on the request queue.',
                  }),
                ),
                headItemReadCount: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    examples: [5],
                    description: 'The number of times requests from the head were read.',
                  }),
                ),
                readCount: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    examples: [100],
                    description:
                      'The total number of read operations performed on the request queue.',
                  }),
                ),
                storageBytes: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    examples: [1024],
                    description: 'The total storage size in bytes used by the request queue.',
                  }),
                ),
                writeCount: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    examples: [10],
                    description:
                      'The total number of write operations performed on the request queue.',
                  }),
                ),
              },
              {
                title: 'RequestQueueStats',
                description: 'Statistics about request queue operations and storage.',
              },
            ),
          ),
          generalAccess: t.Optional(t.Union([t.Unknown(), t.Null()])),
        },
        {
          title: 'RequestQueueResource',
          description: 'A request queue object containing metadata and statistics.',
        },
      ),
    },
    { title: 'RequestQueueResponse', description: 'Response containing request queue data.' },
  ),
  requestQueues_postResponse201: t.Unknown(),
  requestQueue_requests_batch_deleteHeaders: t.Object({
    'content-type': t.Literal('application/json'),
  }),
  requestQueue_requests_getQuery: t.Object({
    exclusiveStartId: t.Optional(t.String({ example: 'Ihnsp8YrvJ8102Kj' })),
    limit: t.Optional(t.Number({ format: 'double', example: 100 })),
    cursor: t.Optional(t.String({ example: 'eyJyZXF1ZXN0SWQiOiI2OFRqQ2RaTDNvM2hiUU0ifQ' })),
    filter: t.Optional(
      t.Array(t.UnionEnum(['locked', 'pending'], { default: undefined }), { example: ['locked'] }),
    ),
  }),
  requestQueue_requests_postQuery: t.Object({
    forefront: t.Optional(t.String({ example: 'false' })),
  }),
  requestQueue_request_getParams: t.Object({
    requestId: t.String({ example: 'xpsmkDlspokDSmklS' }),
  }),
  requestQueue_head_getParams: t.Object({ queueId: t.String({ example: 'WkzbQMuFYuamGv3YF' }) }),
  requestQueue_head_getQuery: t.Object({
    limit: t.Optional(t.Number({ format: 'double', example: 100 })),
    clientKey: t.Optional(t.String({ example: 'client-abc' })),
  }),
  requestQueue_head_lock_postQuery: t.Object({
    lockSecs: t.Number({ format: 'double', example: 60 }),
    limit: t.Optional(t.Number({ format: 'double', maximum: 25, example: 25 })),
  }),
  requestQueue_request_lock_putQuery: t.Object({
    forefront: t.Optional(t.String({ example: 'false' })),
  }),
  requestQueue_request_lock_deleteQuery: t.Object({
    forefront: t.Optional(t.String({ example: 'false' })),
  }),
  webhooks_getResponse200: t.Object(
    {
      data: t.Intersect(
        [
          t.Unknown(),
          t.Object({
            items: t.Array(
              t.Object(
                {
                  id: t.String({ examples: ['YiKoxjkaS9gjGTqhF'] }),
                  createdAt: t.Date({ examples: ['2019-12-12T07:34:14.202Z'] }),
                  modifiedAt: t.Date({ examples: ['2019-12-13T08:36:13.202Z'] }),
                  userId: t.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
                  isAdHoc: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
                  isApifyIntegration: t.Optional(t.Boolean({ examples: [false] })),
                  isEnabled: t.Optional(t.Boolean({ examples: [true] })),
                  actionType: t.Optional(t.String({ examples: ['HTTP_REQUEST'] })),
                  shouldInterpolateStrings: t.Optional(
                    t.Union([t.Boolean({ examples: [false] }), t.Null()]),
                  ),
                  eventTypes: t.Array(t.Unknown(), { examples: [['ACTOR.RUN.SUCCEEDED']] }),
                  condition: t.Unknown(),
                  ignoreSslErrors: t.Boolean({ examples: [false] }),
                  doNotRetry: t.Boolean({ examples: [false] }),
                  requestUrl: t.Optional(
                    t.Union([
                      t.String({
                        format: 'uri',
                        examples: ['http://example.com/'],
                        description:
                          'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                      }),
                      t.Null(),
                    ]),
                  ),
                  headersTemplate: t.Optional(
                    t.Union([
                      t.String({ examples: ['{\\n "Authorization": "Bearer ..."}'] }),
                      t.Null(),
                    ]),
                  ),
                  title: t.Optional(
                    t.Union([t.String({ examples: ['Notify on failure'] }), t.Null()]),
                  ),
                  description: t.Optional(
                    t.Union([t.String({ examples: ['this is webhook description'] }), t.Null()]),
                  ),
                  slackMessage: t.Optional(t.Unknown()),
                  googleMail: t.Optional(t.Unknown()),
                  googleDrive: t.Optional(t.Unknown()),
                  githubIssue: t.Optional(t.Unknown()),
                  lastDispatch: t.Optional(t.Union([t.Unknown(), t.Null()])),
                  stats: t.Optional(t.Union([t.Unknown(), t.Null()])),
                },
                { title: 'WebhookListItem' },
              ),
            ),
          }),
        ],
        { title: 'ListOfWebhooks' },
      ),
    },
    { title: 'ListOfWebhooksResponse' },
  ),
  webhooks_postBody: t.Object(
    {
      isAdHoc: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
      eventTypes: t.Array(
        t.UnionEnum(
          [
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
          ],
          {
            title: 'WebhookEventType',
            description: 'Type of event that triggers the webhook.',
            default: undefined,
          },
        ),
        { examples: [['ACTOR.RUN.SUCCEEDED']] },
      ),
      condition: t.Object(
        {
          actorId: t.Optional(t.Union([t.String({ examples: ['hksJZtadYvn4mBuin'] }), t.Null()])),
          actorTaskId: t.Optional(
            t.Union([t.String({ examples: ['asdLZtadYvn4mBZmm'] }), t.Null()]),
          ),
          actorRunId: t.Optional(
            t.Union([t.String({ examples: ['hgdKZtadYvn4mBpoi'] }), t.Null()]),
          ),
        },
        { title: 'WebhookCondition' },
      ),
      idempotencyKey: t.Optional(
        t.Union([t.String({ examples: ['fdSJmdP3nfs7sfk3y'] }), t.Null()]),
      ),
      ignoreSslErrors: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
      doNotRetry: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
      requestUrl: t.String({ examples: ['http://example.com/'] }),
      payloadTemplate: t.Optional(
        t.Union([t.String({ examples: ['{\\n "userId": {{userId}}...'] }), t.Null()]),
      ),
      headersTemplate: t.Optional(
        t.Union([t.String({ examples: ['{\\n "Authorization": "Bearer ..."}'] }), t.Null()]),
      ),
      description: t.Optional(
        t.Union([t.String({ examples: ['this is webhook description'] }), t.Null()]),
      ),
      shouldInterpolateStrings: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
    },
    { title: 'CreateWebhookRequest' },
  ),
  webhooks_postResponse201: t.Object(
    { data: t.Unknown() },
    { title: 'WebhookResponse', description: 'Response containing webhook data.' },
  ),
  webhooks_postResponse404: t.Unknown(),
  webhook_getParams: t.Object({ webhookId: t.String({ example: 'pVJtoTelgYUq4qJOt' }) }),
  webhook_getResponse200: t.Unknown(),
  webhook_putBody: t.Object(
    {
      isAdHoc: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
      eventTypes: t.Optional(
        t.Union([
          t.Array(t.Unknown(), { examples: [['ACTOR.RUN.SUCCEEDED']], description: '' }),
          t.Null(),
        ]),
      ),
      condition: t.Optional(t.Union([t.Unknown(), t.Null()])),
      ignoreSslErrors: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
      doNotRetry: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
      requestUrl: t.Optional(
        t.Union([t.String({ format: 'uri', examples: ['http://example.com/'] }), t.Null()]),
      ),
      payloadTemplate: t.Optional(
        t.Union([t.String({ examples: ['{\\n "userId": {{userId}}...'] }), t.Null()]),
      ),
      headersTemplate: t.Optional(
        t.Union([t.String({ examples: ['{\\n "Authorization": "Bearer ..."}'] }), t.Null()]),
      ),
      description: t.Optional(
        t.Union([t.String({ examples: ['this is webhook description'] }), t.Null()]),
      ),
      shouldInterpolateStrings: t.Optional(t.Union([t.Boolean({ examples: [false] }), t.Null()])),
    },
    { title: 'UpdateWebhookRequest' },
  ),
  webhook_putResponse200: t.Unknown(),
  webhook_deleteResponse204: t.Object({}),
  webhook_test_postResponse201: t.Object(
    {
      data: t.Object(
        {
          id: t.String({ examples: ['asdLZtadYvn4mBZmm'] }),
          userId: t.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
          webhookId: t.String({ examples: ['asdLZtadYvn4mBZmm'] }),
          createdAt: t.Date({ examples: ['2019-12-12T07:34:14.202Z'] }),
          status: t.UnionEnum(['ACTIVE', 'SUCCEEDED', 'FAILED'], {
            title: 'WebhookDispatchStatus',
            description:
              'Status of the webhook dispatch indicating whether the HTTP request was successful.',
            default: undefined,
          }),
          eventType: t.Unknown(),
          eventData: t.Optional(
            t.Union([
              t.Object(
                {
                  actorId: t.String({ examples: ['vvE7iMKuMc5qTHHsR'] }),
                  actorRunId: t.Optional(t.String({ examples: ['JgwXN9BdwxGcu9MMF'] })),
                  actorBuildId: t.Optional(t.String({ examples: ['HG7ML7M8z78YcAPEB'] })),
                  actorTaskId: t.Optional(
                    t.Union([t.String({ examples: ['zRLp8SDOZz2NyLg7K'] }), t.Null()]),
                  ),
                },
                { title: 'eventData' },
              ),
              t.Null(),
            ]),
          ),
          webhook: t.Optional(
            t.Union([
              t.Object(
                {
                  _id: t.Optional(
                    t.String({
                      examples: ['YiKoxjkaS9gjGTqhF'],
                      description: 'ID of the webhook. The API returns it under `_id`, not `id`.',
                    }),
                  ),
                  actionType: t.Optional(t.String({ examples: ['HTTP_REQUEST'] })),
                  condition: t.Optional(t.Unknown()),
                  requestUrl: t.Optional(
                    t.Union([
                      t.String({
                        format: 'uri',
                        examples: ['https://example.com/webhook'],
                        description:
                          'URL of the HTTP request sent by the webhook. It is `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                      }),
                      t.Null(),
                    ]),
                  ),
                  isAdHoc: t.Optional(t.Boolean({ examples: [false] })),
                  isApifyIntegration: t.Optional(
                    t.Union([t.Boolean({ examples: [false] }), t.Null()]),
                  ),
                  slackMessage: t.Optional(t.Unknown()),
                  googleMail: t.Optional(t.Unknown()),
                  googleDrive: t.Optional(t.Unknown()),
                  githubIssue: t.Optional(t.Unknown()),
                },
                {
                  title: 'WebhookDispatchWebhookSummary',
                  description: 'A summary of the webhook that triggered this dispatch.',
                },
              ),
              t.Null(),
            ]),
          ),
          calls: t.Optional(
            t.Array(
              t.Object({
                startedAt: t.Optional(
                  t.Union([t.Date({ examples: ['2019-12-12T07:34:14.202Z'] }), t.Null()]),
                ),
                finishedAt: t.Optional(
                  t.Union([t.Date({ examples: ['2019-12-12T07:34:14.202Z'] }), t.Null()]),
                ),
                errorMessage: t.Optional(
                  t.Union([t.String({ examples: ['Cannot send request'] }), t.Null()]),
                ),
                responseStatus: t.Optional(
                  t.Union([t.Integer({ maximum: 9007199254740991, examples: [200] }), t.Null()]),
                ),
                responseBody: t.Optional(
                  t.Union([t.String({ example: '{"foo": "bar"}' }), t.Null()]),
                ),
                debugPostMessage: t.Optional(
                  t.Object(
                    {},
                    {
                      description:
                        'Response of the Slack `chat.postMessage` call. Present only for successful calls of `SLACK_MESSAGE` webhooks.',
                    },
                  ),
                ),
              }),
              { title: 'calls' },
            ),
          ),
        },
        { title: 'WebhookDispatch' },
      ),
    },
    { title: 'WebhookDispatchResponse' },
  ),
  webhook_webhookDispatches_getResponse200: t.Unknown(),
  webhookDispatches_getResponse200: t.Object(
    {
      data: t.Intersect([t.Unknown(), t.Object({ items: t.Array(t.Unknown()) })], {
        title: 'ListOfWebhookDispatches',
      }),
    },
    { title: 'ListOfWebhookDispatchesResponse' },
  ),
  webhookDispatch_getParams: t.Object({ dispatchId: t.String({ example: 'Zib4xbZsmvZeK55ua' }) }),
  webhookDispatch_getResponse200: t.Unknown(),
  schedules_getResponse200: t.Object(
    {
      data: t.Intersect(
        [
          t.Unknown(),
          t.Object({
            items: t.Array(
              t.Intersect(
                [
                  t.Unknown(),
                  t.Object({
                    title: t.Optional(t.Union([t.String(), t.Null()])),
                    notifications: t.Optional(t.Unknown()),
                    integrationTracking: t.Optional(t.Unknown()),
                    actions: t.Array(
                      t.Union(
                        [
                          t.Object(
                            {
                              id: t.String({ examples: ['ZReCs7hkdieq8ZUki'] }),
                              type: t.Literal('RUN_ACTOR'),
                              actorId: t.String({ examples: ['HKhKmiCMrDgu9eXeE'] }),
                            },
                            { title: 'ScheduleListItemActionRunActor' },
                          ),
                          t.Object(
                            {
                              id: t.String({ examples: ['ZReCs7hkdieq8ZUki'] }),
                              type: t.Literal('RUN_ACTOR_TASK'),
                              actorTaskId: t.String({ examples: ['HKhKmiCMrDgu9eXeE'] }),
                            },
                            { title: 'ScheduleListItemActionRunActorTask' },
                          ),
                        ],
                        { title: 'ScheduleListItemAction' },
                      ),
                      { description: '' },
                    ),
                  }),
                ],
                { title: 'ScheduleListItem' },
              ),
            ),
          }),
        ],
        { title: 'ListOfSchedules' },
      ),
    },
    { title: 'ListOfSchedulesResponse' },
  ),
  schedules_postBody: t.Object(
    {
      name: t.Optional(t.Union([t.String({ examples: ['my-schedule'] }), t.Null()])),
      isEnabled: t.Optional(t.Union([t.Boolean({ examples: [true] }), t.Null()])),
      isExclusive: t.Optional(t.Union([t.Boolean({ examples: [true] }), t.Null()])),
      cronExpression: t.Optional(t.Union([t.String({ examples: ['* * * * *'] }), t.Null()])),
      timezone: t.Optional(t.Union([t.String({ examples: ['UTC'] }), t.Null()])),
      description: t.Optional(
        t.Union([t.String({ examples: ['Schedule of actor ...'] }), t.Null()]),
      ),
      title: t.Optional(t.Union([t.String(), t.Null()])),
      notifications: t.Optional(
        t.Object(
          { email: t.Optional(t.Boolean({ examples: [true] })) },
          {
            title: 'ScheduleNotifications',
            description: 'Notification settings for this schedule.',
          },
        ),
      ),
      actions: t.Optional(
        t.Union([
          t.Array(
            t.Union(
              [
                t.Object(
                  {
                    type: t.Literal('RUN_ACTOR'),
                    actorId: t.String({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                    runInput: t.Optional(
                      t.Union([
                        t.Object(
                          {
                            body: t.Optional(
                              t.Union([
                                t.String({ examples: ['{\\n   "foo": "actor"\\n}'] }),
                                t.Null(),
                              ]),
                            ),
                            contentType: t.Optional(
                              t.Union([
                                t.String({ examples: ['application/json; charset=utf-8'] }),
                                t.Null(),
                              ]),
                            ),
                          },
                          { title: 'ScheduleActionRunInput' },
                        ),
                        t.Null(),
                      ]),
                    ),
                    runOptions: t.Optional(t.Union([t.Unknown(), t.Null()])),
                  },
                  { title: 'ScheduleCreateActionRunActor' },
                ),
                t.Object(
                  {
                    type: t.Literal('RUN_ACTOR_TASK'),
                    actorTaskId: t.String({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                    input: t.Optional(t.Union([t.Object({}), t.Null()])),
                  },
                  { title: 'ScheduleCreateActionRunActorTask' },
                ),
              ],
              { title: 'ScheduleCreateAction' },
            ),
            { description: '' },
          ),
          t.Null(),
        ]),
      ),
    },
    { title: 'CreateOrUpdateScheduleRequest' },
  ),
  schedules_postResponse201: t.Object(
    {
      data: t.Intersect(
        [
          t.Object(
            {
              id: t.String({ examples: ['asdLZtadYvn4mBZmm'] }),
              userId: t.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
              name: t.String({ examples: ['my-schedule'] }),
              cronExpression: t.String({ examples: ['* * * * *'] }),
              timezone: t.String({ examples: ['UTC'] }),
              isEnabled: t.Boolean({ examples: [true] }),
              isExclusive: t.Boolean({ examples: [true] }),
              createdAt: t.Date({ examples: ['2019-12-12T07:34:14.202Z'] }),
              modifiedAt: t.Date({ examples: ['2019-12-20T06:33:11.202Z'] }),
              nextRunAt: t.Optional(
                t.Union([t.Date({ examples: ['2019-04-12T07:34:10.202Z'] }), t.Null()]),
              ),
              lastRunAt: t.Optional(
                t.Union([t.Date({ examples: ['2019-04-12T07:33:10.202Z'] }), t.Null()]),
              ),
            },
            { title: 'ScheduleBase' },
          ),
          t.Object({
            description: t.Optional(
              t.Union([t.String({ examples: ['Schedule of actor ...'] }), t.Null()]),
            ),
            title: t.Optional(t.Union([t.String(), t.Null()])),
            notifications: t.Optional(t.Unknown()),
            uiState: t.Optional(
              t.Union([
                t.Object(
                  {
                    version: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        examples: [1],
                        description: 'Version of the editor state format.',
                      }),
                    ),
                    data: t.Optional(
                      t.Object(
                        {
                          cronExpression: t.Optional(t.String({ examples: ['0 8 * * *'] })),
                          timezone: t.Optional(t.String({ examples: ['UTC'] })),
                        },
                        {
                          description:
                            'Editor form values, such as the frequency settings the cron expression was built from.',
                        },
                      ),
                    ),
                  },
                  {
                    title: 'ScheduleUiState',
                    description:
                      "State of the schedule editor in Apify Console. It's removed when an API update changes `cronExpression` or `timezone`, after which it is `null`.",
                  },
                ),
                t.Null(),
              ]),
            ),
            integrationTracking: t.Optional(
              t.Object(
                {
                  platform: t.Optional(
                    t.Union([
                      t.String({
                        examples: ['zapier'],
                        description: 'Name of the integration platform.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  appId: t.Optional(
                    t.Union([t.String({ description: 'ID of the integration app.' }), t.Null()]),
                  ),
                  isAiTool: t.Optional(
                    t.Boolean({
                      examples: [false],
                      description: 'Whether the resource was created by an AI tool.',
                    }),
                  ),
                },
                {
                  title: 'IntegrationTracking',
                  description:
                    'Present only when the schedule was created by a third-party integration.',
                },
              ),
            ),
            actions: t.Array(
              t.Union(
                [
                  t.Object(
                    {
                      id: t.String({ examples: ['c6KfSgoQzFhMk3etc'] }),
                      type: t.Literal('RUN_ACTOR'),
                      actorId: t.String({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                      runInput: t.Optional(t.Union([t.Unknown(), t.Null()])),
                      runOptions: t.Optional(t.Union([t.Unknown(), t.Null()])),
                    },
                    { title: 'ScheduleActionRunActor' },
                  ),
                  t.Object(
                    {
                      id: t.String({ examples: ['c6KfSgoQzFhMk3etc'] }),
                      type: t.Literal('RUN_ACTOR_TASK'),
                      actorTaskId: t.String({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                      input: t.Optional(t.Union([t.Object({}), t.Null()])),
                    },
                    { title: 'ScheduleActionRunActorTask' },
                  ),
                ],
                { title: 'ScheduleAction' },
              ),
              { description: '' },
            ),
          }),
        ],
        { title: 'Schedule' },
      ),
    },
    { title: 'ScheduleResponse' },
  ),
  schedule_getParams: t.Object({ scheduleId: t.String({ example: 'asdLZtadYvn4mBZmm' }) }),
  schedule_getResponse200: t.Unknown(),
  schedule_putBody: t.Unknown(),
  schedule_putResponse200: t.Unknown(),
  schedule_deleteResponse204: t.Object({}, { example: {} }),
  schedule_invoke_postResponse201: t.Object({}),
  schedule_log_getResponse200: t.Object(
    {
      data: t.Array(
        t.Object(
          {
            message: t.String({ examples: ['Schedule invoked'] }),
            level: t.String({ examples: ['INFO'] }),
            createdAt: t.Date({ examples: ['2019-03-26T12:28:00.370Z'] }),
          },
          { title: 'ScheduleLogEntry' },
        ),
        { description: '' },
      ),
    },
    { title: 'ScheduleLogResponse' },
  ),
  store_getQuery: t.Object({
    limit: t.Optional(t.Number({ format: 'double', example: 100 })),
    offset: t.Optional(t.Number({ format: 'double', example: 0 })),
    search: t.Optional(t.String({ example: 'web scraper' })),
    sortBy: t.Optional(t.String({ example: 'popularity' })),
    category: t.Optional(t.String({ example: 'AI_AND_ML' })),
    username: t.Optional(t.String({ example: 'apify' })),
    pricingModel: t.Optional(
      t.UnionEnum(['FREE', 'PRICE_PER_DATASET_ITEM', 'PAY_PER_EVENT'], {
        example: 'FREE',
        default: undefined,
      }),
    ),
    responseFormat: t.Optional(
      t.UnionEnum(['full', 'agent'], { example: 'agent', default: 'full' }),
    ),
    includeUnrunnableActors: t.Optional(t.Boolean({ example: true, default: false })),
    includeInputSchema: t.Optional(t.Boolean({ example: true, default: false })),
  }),
  store_getResponse200: t.Object(
    {
      data: t.Intersect(
        [
          t.Unknown(),
          t.Object({
            items: t.Array(
              t.Object(
                {
                  id: t.String({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
                  title: t.String({ examples: ['My Public Actor'] }),
                  name: t.String({ examples: ['my-public-actor'] }),
                  username: t.String({ examples: ['jane35'] }),
                  userFullName: t.Optional(
                    t.Union([t.String({ examples: ['Jane H. Doe'] }), t.Null()]),
                  ),
                  description: t.Optional(
                    t.Union([t.String({ examples: ['My public actor!'] }), t.Null()]),
                  ),
                  categories: t.Optional(
                    t.Union([
                      t.Array(t.String(), { example: ['AI_AND_ML', 'GENERATE_LEADS'] }),
                      t.Null(),
                    ]),
                  ),
                  notice: t.Optional(t.Unknown()),
                  pictureUrl: t.Optional(
                    t.Union([t.String({ examples: ['https://...'] }), t.Null()]),
                  ),
                  userPictureUrl: t.Optional(
                    t.Union([t.String({ format: 'uri', examples: ['https://...'] }), t.Null()]),
                  ),
                  url: t.Optional(
                    t.Union([t.String({ format: 'uri', examples: ['https://...'] }), t.Null()]),
                  ),
                  stats: t.Object(
                    {
                      totalUsers: t.Integer({
                        maximum: 9007199254740991,
                        examples: [6],
                        description: 'The total number of Actor users, including its owner.',
                      }),
                      totalRuns: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          examples: [16],
                          description: 'The total number of runs of the Actor.',
                        }),
                      ),
                      totalUsers7Days: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          examples: [2],
                          description:
                            'The number of active users of the Actor in the last 7 days.',
                        }),
                      ),
                      totalUsers30Days: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          examples: [6],
                          description:
                            'The number of active users of the Actor in the last 30 days.',
                        }),
                      ),
                      totalUsers90Days: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          examples: [6],
                          description:
                            'The number of active users of the Actor in the last 90 days.',
                        }),
                      ),
                      actorReviewRating: t.Number({
                        examples: [4.7],
                        description: 'The average rating of the Actor in Apify Store.',
                      }),
                      actorReviewCount: t.Integer({
                        maximum: 9007199254740991,
                        examples: [69],
                        description: 'The number of reviews the Actor has received in Apify Store.',
                      }),
                    },
                    {
                      title: 'StoreActorStats',
                      description:
                        'Actor usage statistics and Apify Store metrics returned by the Store endpoint.',
                    },
                  ),
                  currentPricingInfo: t.Optional(
                    t.Object(
                      {
                        pricingModel: t.String({ examples: ['FREE'] }),
                        apifyMarginPercentage: t.Optional(
                          t.Number({
                            examples: [0.2],
                            description:
                              "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                          }),
                        ),
                        createdAt: t.Optional(t.Date({ examples: ['2023-01-01T00:00:00.000Z'] })),
                        startedAt: t.Optional(t.Date({ examples: ['2023-01-01T00:00:00.000Z'] })),
                        notifiedAboutChangeAt: t.Optional(
                          t.Union([t.Date({ examples: [null] }), t.Null()]),
                        ),
                        notifiedAboutFutureChangeAt: t.Optional(
                          t.Union([t.Date({ examples: [null] }), t.Null()]),
                        ),
                        isPriceChangeNotificationSuppressed: t.Optional(
                          t.Boolean({ examples: [false] }),
                        ),
                        forceContainsSignificantPriceChange: t.Optional(
                          t.Boolean({ examples: [false] }),
                        ),
                        isPPEPlatformUsagePaidByUser: t.Optional(t.Boolean({ examples: [false] })),
                        reasonForChange: t.Optional(
                          t.Union([t.String({ examples: [null] }), t.Null()]),
                        ),
                        minimalMaxTotalChargeUsd: t.Optional(
                          t.Union([t.Number({ examples: [0.5] }), t.Null()]),
                        ),
                        pricingPerEvent: t.Optional(
                          t.Union([
                            t.Object(
                              {},
                              {
                                description:
                                  'Per-event pricing configuration for pay-per-event Actors.',
                              },
                            ),
                            t.Null(),
                          ]),
                        ),
                        pricePerUnitUsd: t.Optional(
                          t.Number({
                            examples: [5],
                            description:
                              'Price per unit in USD. Present only for `FLAT_PRICE_PER_MONTH` and non-tiered `PRICE_PER_DATASET_ITEM` pricing.',
                          }),
                        ),
                        trialMinutes: t.Optional(
                          t.Union([
                            t.Integer({
                              maximum: 9007199254740991,
                              examples: [1440],
                              description:
                                'Length of the free trial in minutes. Present only for `FLAT_PRICE_PER_MONTH` pricing.',
                            }),
                            t.Null(),
                          ]),
                        ),
                        unitName: t.Optional(
                          t.String({
                            examples: ['result'],
                            description:
                              'Name of the charged unit. Present only for `PRICE_PER_DATASET_ITEM` pricing.',
                          }),
                        ),
                        tieredPricing: t.Optional(
                          t.Record(
                            t.String(),
                            t.Object({ tieredPricePerUnitUsd: t.Optional(t.Number()) }),
                            {
                              examples: [{ FREE: { tieredPricePerUnitUsd: 0.005 } }],
                              description:
                                'Price per unit for each pricing tier. Present only for tiered `PRICE_PER_DATASET_ITEM` pricing.',
                            },
                          ),
                        ),
                        notifiedAboutRentalToPpePriceChangeAt: t.Optional(
                          t.Union([t.Date({ examples: [null] }), t.Null()]),
                        ),
                      },
                      { title: 'CurrentPricingInfo' },
                    ),
                  ),
                  isVerified: t.Optional(
                    t.Boolean({
                      examples: [false],
                      description: "Whether the Actor's developer has a verified identity.",
                    }),
                  ),
                  badge: t.Optional(t.Union([t.String({ examples: [null] }), t.Null()])),
                  readmeSummary: t.Optional(
                    t.String({ description: 'A brief, LLM-generated readme summary' }),
                  ),
                  inputSchema: t.Optional(
                    t.Object(
                      {
                        type: t.String({ examples: ['object'] }),
                        properties: t.Record(
                          t.String(),
                          t.Object({
                            type: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                          }),
                          {
                            examples: [
                              { startUrls: { type: 'array' }, maxItems: { type: 'integer' } },
                            ],
                          },
                        ),
                        required: t.Optional(t.Array(t.String(), { examples: [['startUrls']] })),
                      },
                      {
                        description:
                          "Compact input schema of the Actor's default build, with only property types and required properties. Returned only when `includeInputSchema=true` and the default build succeeded and defines input properties.",
                      },
                    ),
                  ),
                },
                { title: 'StoreActor' },
              ),
            ),
          }),
        ],
        { title: 'ListOfStoreActors' },
      ),
    },
    {
      example: {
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
      title: 'ListOfStoreActorsResponse',
    },
  ),
  store_getResponse400: t.Object(
    {
      error: t.Object(
        {
          type: t.Optional(
            t.UnionEnum(
              [
                '3d-secure-auth-failed',
                'access-right-already-exists',
                'action-not-found',
                'actor-already-rented',
                'actor-can-not-be-rented',
                'actor-disabled',
                'actor-is-not-rented',
                'actor-memory-limit-exceeded',
                'actor-name-exists-new-owner',
                'actor-name-not-unique',
                'actor-not-found',
                'actor-not-github-actor',
                'actor-not-public',
                'actor-review-already-exists',
                'actor-run-failed',
                'actor-task-name-not-unique',
                'airtable-webhook-deprecated',
                'already-subscribed-to-paid-actor',
                'apify-plan-required-to-use-paid-actor',
                'apify-signup-not-allowed',
                'auth-method-not-supported',
                'authorization-server-not-found',
                'auto-issue-date-invalid',
                'background-check-required',
                'billing-system-error',
                'black-friday-plan-expired',
                'braintree-error',
                'braintree-not-linked',
                'braintree-operation-timed-out',
                'braintree-unsupported-currency',
                'build-not-found',
                'build-outdated',
                'cannot-add-apify-events-to-ppe-actor',
                'cannot-add-multiple-pricing-infos',
                'cannot-add-pricing-info-that-alters-past',
                'cannot-add-second-future-pricing-info',
                'cannot-build-actor-from-webhook',
                'cannot-change-billing-interval',
                'cannot-change-owner',
                'cannot-charge-apify-event',
                'cannot-charge-non-pay-per-event-actor',
                'cannot-comment-as-other-user',
                'cannot-copy-actor-task',
                'cannot-create-payout',
                'cannot-create-public-actor',
                'cannot-create-tax-transaction',
                'cannot-delete-critical-actor',
                'cannot-delete-invoice',
                'cannot-delete-paid-actor',
                'cannot-disable-one-time-event-for-apify-start-event',
                'cannot-disable-organization-with-enabled-members',
                'cannot-disable-user-with-subscription',
                'cannot-link-oauth-to-unverified-email',
                'cannot-metamorph-to-pay-per-result-actor',
                'cannot-modify-actor-pricing-too-frequently',
                'cannot-modify-actor-pricing-with-immediate-effect',
                'cannot-monetize-without-payout-billing-info',
                'cannot-override-paid-actor-trial',
                'cannot-permanently-delete-subscription',
                'cannot-publish-actor',
                'cannot-publish-actor-task',
                'cannot-reduce-last-full-token',
                'cannot-reimburse-more-than-original-charge',
                'cannot-reimburse-non-rental-charge',
                'cannot-remove-own-actor-from-recently-used',
                'cannot-remove-payment-method',
                'cannot-remove-pricing-info',
                'cannot-remove-running-run',
                'cannot-remove-user-with-public-actors',
                'cannot-remove-user-with-subscription',
                'cannot-remove-user-with-unpaid-invoice',
                'cannot-rename-env-var',
                'cannot-rent-paid-actor',
                'cannot-review-own-actor',
                'cannot-set-access-rights-for-owner',
                'cannot-set-is-status-message-terminal',
                'cannot-unpublish-critical-actor',
                'cannot-unpublish-paid-actor',
                'cannot-unpublish-profile',
                'cannot-update-invoice-field',
                'concurrent-runs-limit-exceeded',
                'concurrent-update-detected',
                'conference-token-not-found',
                'content-encoding-forbidden-for-html',
                'coupon-already-redeemed',
                'coupon-expired',
                'coupon-for-new-customers',
                'coupon-for-subscribed-users',
                'coupon-limits-are-in-conflict-with-current-limits',
                'coupon-max-number-of-redemptions-reached',
                'coupon-not-found',
                'coupon-not-unique',
                'coupons-disabled',
                'create-github-issue-not-allowed',
                'creator-plan-not-available',
                'cron-expression-invalid',
                'daily-ai-token-limit-exceeded',
                'daily-publication-limit-exceeded',
                'dataset-does-not-have-fields-schema',
                'dataset-does-not-have-schema',
                'dataset-locked',
                'dataset-schema-invalid',
                'dcr-not-supported',
                'default-dataset-not-found',
                'deleting-default-build',
                'deleting-unfinished-build',
                'email-already-taken',
                'email-already-taken-removed-user',
                'email-domain-not-allowed-for-coupon',
                'email-invalid',
                'email-not-allowed',
                'email-not-valid',
                'email-update-too-soon',
                'elevated-permissions-needed',
                'env-var-already-exists',
                'exchange-rate-fetch-failed',
                'expired-conference-token',
                'failed-to-charge-user',
                'final-invoice-negative',
                'full-permission-actor-blocked-for-admin',
                'full-permission-actor-not-approved',
                'full-permissions-require-verified-owner',
                'github-branch-empty',
                'github-issue-already-exists',
                'github-public-key-not-found',
                'github-repository-not-found',
                'github-signature-does-not-match-payload',
                'github-user-not-authorized-for-issues',
                'gmail-not-allowed',
                'id-does-not-match',
                'incompatible-billing-interval',
                'incomplete-payout-billing-info',
                'inconsistent-currencies',
                'incorrect-pricing-modifier-prefix',
                'input-json-invalid-characters',
                'input-json-not-object',
                'input-json-too-long',
                'input-update-collision',
                'input-validation-timed-out',
                'insufficient-permissions',
                'insufficient-permissions-to-change-field',
                'insufficient-security-measures',
                'insufficient-tax-country-evidence',
                'integration-auth-error',
                'internal-server-error',
                'invalid-billing-info',
                'invalid-billing-period-for-payout',
                'invalid-build',
                'invalid-client-key',
                'invalid-collection',
                'invalid-conference-login-password',
                'invalid-content-type-header',
                'invalid-credentials',
                'invalid-git-auth-token',
                'invalid-github-issue-url',
                'invalid-header',
                'invalid-id',
                'invalid-idempotency-key',
                'invalid-input',
                'invalid-input-schema',
                'invalid-invoice',
                'invalid-invoice-type',
                'invalid-issue-date',
                'invalid-label-params',
                'invalid-main-account-user-id',
                'invalid-oauth-app',
                'invalid-oauth-scope',
                'invalid-one-time-invoice',
                'invalid-parameter',
                'invalid-payout-status',
                'invalid-picture-url',
                'invalid-record-key',
                'invalid-request',
                'invalid-resource-type',
                'invalid-signature',
                'invalid-subscription-plan',
                'invalid-tax-number',
                'invalid-tax-number-format',
                'invalid-token',
                'invalid-token-type',
                'invalid-two-factor-code',
                'invalid-two-factor-code-or-recovery-code',
                'invalid-two-factor-recovery-code',
                'invalid-username',
                'invalid-value',
                'invitation-invalid-resource-type',
                'invitation-no-longer-valid',
                'invoice-canceled',
                'invoice-cannot-be-refunded-due-to-too-high-amount',
                'invoice-incomplete',
                'invoice-is-draft',
                'invoice-locked',
                'invoice-must-be-buffer',
                'invoice-not-canceled',
                'invoice-not-draft',
                'invoice-not-found',
                'invoice-outdated',
                'invoice-paid-already',
                'issue-already-connected-to-github',
                'issue-not-found',
                'issues-bad-request',
                'issuer-not-registered',
                'job-finished',
                'label-already-linked',
                'last-api-token',
                'limit-reached',
                'max-items-must-be-greater-than-zero',
                'max-metamorphs-exceeded',
                'max-total-charge-usd-below-minimum',
                'max-total-charge-usd-must-be-greater-than-zero',
                'mcp-connector-actor-not-allowed',
                'method-not-allowed',
                'migration-disabled',
                'missing-actor-rights',
                'missing-api-token',
                'missing-billing-info',
                'missing-line-items',
                'missing-payment-date',
                'missing-payout-billing-info',
                'missing-proxy-password',
                'missing-reporting-fields',
                'missing-resource-name',
                'missing-settings',
                'missing-username',
                'monthly-usage-limit-too-low',
                'more-public-actors-require-verified-owner',
                'more-than-one-update-not-allowed',
                'multiple-records-found',
                'must-be-admin',
                'name-not-unique',
                'next-runtime-computation-failed',
                'no-columns-in-exported-dataset',
                'no-payment-attempt-for-refund-found',
                'no-payment-method-available',
                'no-team-account-seats-available',
                'non-temporary-email',
                'not-enough-usage-to-run-paid-actor',
                'not-implemented',
                'not-supported-currencies',
                'o-auth-service-already-connected',
                'o-auth-service-not-connected',
                'oauth-resource-access-failed',
                'one-time-invoice-already-marked-paid',
                'only-drafts-can-be-deleted',
                'operation-canceled',
                'operation-not-allowed',
                'operation-timed-out',
                'organization-cannot-own-itself',
                'organization-role-not-found',
                'overlapping-payout-billing-periods',
                'own-token-required',
                'page-not-found',
                'param-not-one-of',
                'parameter-required',
                'parameters-mismatched',
                'password-reset-email-already-sent',
                'password-reset-token-expired',
                'pay-as-you-go-without-monthly-interval',
                'payment-attempt-status-message-required',
                'payout-already-paid',
                'payout-canceled',
                'payout-invalid-state',
                'payout-must-be-approved-to-be-marked-paid',
                'payout-not-found',
                'payout-number-already-exists',
                'phone-number-invalid',
                'phone-number-landline',
                'phone-number-opted-out',
                'phone-verification-disabled',
                'platform-feature-disabled',
                'price-overrides-validation-failed',
                'pricing-model-not-supported',
                'promotional-plan-not-available',
                'proxy-auth-ip-not-unique',
                'public-actor-disabled',
                'query-timeout',
                'quoted-price-outdated',
                'rate-limit-exceeded',
                'readme-required',
                'recaptcha-invalid',
                'recaptcha-required',
                'record-not-found',
                'record-not-public',
                'record-or-token-not-found',
                'record-too-large',
                'redirect-uri-mismatch',
                'reduced-plan-not-available',
                'rental-charge-already-reimbursed',
                'rental-not-allowed',
                'request-aborted-prematurely',
                'request-handled-or-locked',
                'request-id-invalid',
                'request-queue-duplicate-requests',
                'request-too-large',
                'requested-dataset-view-does-not-exist',
                'resume-token-expired',
                'run-failed',
                'run-input-body-not-valid-json',
                'run-timeout-exceeded',
                'russia-is-evil',
                'same-user',
                'schedule-actor-not-found',
                'schedule-actor-task-not-found',
                'schedule-name-not-unique',
                'schema-validation',
                'schema-validation-error',
                'schema-validation-failed',
                'schemas-required',
                'service-worker-registration-not-allowed',
                'sign-up-method-not-allowed',
                'slack-integration-not-custom',
                'socket-closed',
                'socket-destroyed',
                'standby-deployment-invalid',
                'store-schema-invalid',
                'store-terms-not-accepted',
                'stripe-enabled',
                'stripe-generic-decline',
                'stripe-not-enabled',
                'stripe-not-enabled-for-user',
                'tagged-build-required',
                'tax-country-invalid',
                'tax-number-invalid',
                'tax-number-validation-failed',
                'taxamo-call-failed',
                'taxamo-request-failed',
                'testing-error',
                'token-not-provided',
                'too-few-versions',
                'too-many-actor-tasks',
                'too-many-actors',
                'too-many-labels-on-resource',
                'too-many-mcp-connectors',
                'too-many-o-auth-apps',
                'too-many-organizations',
                'too-many-public-actor-tasks-per-account',
                'too-many-public-actor-tasks-per-actor',
                'too-many-requests',
                'too-many-schedules',
                'too-many-ui-access-keys',
                'too-many-user-labels',
                'too-many-values',
                'too-many-versions',
                'too-many-webhooks',
                'unexpected-route',
                'unknown-build-tag',
                'unknown-payment-provider',
                'unsubscribe-token-invalid',
                'unsupported-content-encoding',
                'unsupported-file-type-for-issue',
                'unsupported-file-type-image-expected',
                'unsupported-file-type-text-or-json-expected',
                'unsupported-permission',
                'upcoming-subscription-bill-not-up-to-date',
                'user-already-exists',
                'user-already-verified',
                'user-creates-organizations-too-fast',
                'user-disabled',
                'user-email-is-disposable',
                'user-email-not-set',
                'user-email-not-verified',
                'user-has-no-subscription',
                'user-integration-not-found',
                'user-is-already-invited',
                'user-is-already-organization-member',
                'user-is-not-member-of-organization',
                'user-is-not-organization',
                'user-is-organization',
                'user-is-organization-owner',
                'user-is-removed',
                'user-not-found',
                'user-not-logged-in',
                'user-not-verified',
                'user-or-token-not-found',
                'user-plan-not-allowed-for-coupon',
                'user-problem-with-card',
                'user-record-not-found',
                'username-already-taken',
                'username-missing',
                'username-not-allowed',
                'username-removal-forbidden',
                'username-required',
                'verification-email-already-sent',
                'verification-token-expired',
                'version-already-exists',
                'versions-size-exceeded',
                'weak-password',
                'zero-invoice',
              ],
              {
                title: 'ErrorType',
                description: 'Machine-processable error type identifier.',
                default: undefined,
              },
            ),
          ),
          message: t.Optional(
            t.String({ description: 'Human-readable error message describing what went wrong.' }),
          ),
          data: t.Optional(
            t.Object(
              {},
              {
                description:
                  'Additional machine-readable details about the error. Present only for some error types.',
              },
            ),
          ),
        },
        { title: 'ErrorDetail' },
      ),
    },
    { title: 'ErrorResponse' },
  ),
  store_getResponse401: t.Unknown(),
  store_getResponse405: t.Unknown(),
  store_getResponse429: t.Unknown(),
  log_getParams: t.Object({ buildOrRunId: t.String({ example: 'HG7ML7M8z78YcAPE' }) }),
  log_getQuery: t.Object({
    stream: t.Optional(t.Boolean({ example: false })),
    download: t.Optional(t.Boolean({ example: false })),
    raw: t.Optional(t.Boolean({ example: false })),
  }),
  user_getParams: t.Object({ userId: t.String({ example: 'HGzIk8z78YcAPEB' }) }),
  user_getResponse200: t.Union([
    t.Object(
      {
        data: t.Object(
          {
            username: t.String({ examples: ['d7b9MDYsbtX5L7XAj'] }),
            profile: t.Optional(t.Unknown()),
          },
          { title: 'UserPublicInfo' },
        ),
      },
      { title: 'UserPublicInfoResponse' },
    ),
    t.Unknown(),
    t.Unknown(),
  ]),
  users_me_getResponse200: t.Union([
    t.Object(
      {
        data: t.Object(
          {
            id: t.Optional(t.String({ examples: ['YiKoxjkaS9gjGTqhF'] })),
            username: t.String({ examples: ['myusername'] }),
            profile: t.Optional(
              t.Object(
                {
                  bio: t.Optional(
                    t.Union([
                      t.String({
                        examples: ['I started web scraping in 1985 using Altair BASIC.'],
                      }),
                      t.Null(),
                    ]),
                  ),
                  readme: t.Optional(
                    t.Union([
                      t.String({
                        examples: ['### Hello world 👋🏻\nI build web scrapers.'],
                        description: "Markdown README shown on the user's public profile page.",
                      }),
                      t.Null(),
                    ]),
                  ),
                  name: t.Optional(t.String({ examples: ['Jane Doe'] })),
                  pictureUrl: t.Optional(
                    t.Union([
                      t.String({
                        format: 'uri',
                        examples: ['https://apify.com/img/anonymous_user_picture.png'],
                      }),
                      t.Null(),
                    ]),
                  ),
                  githubUsername: t.Optional(
                    t.Union([t.String({ examples: ['torvalds.'] }), t.Null()]),
                  ),
                  websiteUrl: t.Optional(
                    t.Union([
                      t.String({ format: 'uri', examples: ['http://www.example.com'] }),
                      t.Null(),
                    ]),
                  ),
                  twitterUsername: t.Optional(
                    t.Union([t.String({ examples: ['@BillGates'] }), t.Null()]),
                  ),
                },
                { title: 'UserProfile' },
              ),
            ),
            email: t.Optional(
              t.Union([
                t.String({
                  format: 'email',
                  examples: ['bob@example.com'],
                  description:
                    'Primary email of the user. It is `null` when the email is not verified.',
                }),
                t.Null(),
              ]),
            ),
            proxy: t.Optional(
              t.Object(
                {
                  password: t.Optional(
                    t.Union([t.String({ examples: ['ad78knd9Jkjd86'] }), t.Null()]),
                  ),
                  groups: t.Array(
                    t.Object(
                      {
                        id: t.Optional(t.String({ examples: ['Hsu2Sk8jPqxd3dNsB'] })),
                        name: t.String({ examples: ['Group1'] }),
                        description: t.Union([
                          t.String({ examples: ['Group1 description'] }),
                          t.Null(),
                        ]),
                        availableCount: t.Optional(
                          t.Integer({ maximum: 9007199254740991, examples: [10] }),
                        ),
                      },
                      { title: 'ProxyGroup' },
                    ),
                  ),
                },
                {
                  title: 'ProxyResource',
                  description:
                    'Proxy access info. Omitted when the user has no access to Apify Proxy.',
                },
              ),
            ),
            plan: t.Optional(
              t.Object(
                {
                  id: t.Optional(t.String({ examples: ['Personal'] })),
                  description: t.Optional(
                    t.String({
                      examples: ['Cost-effective plan for freelancers, developers and students.'],
                    }),
                  ),
                  isEnabled: t.Optional(t.Boolean({ examples: [true] })),
                  monthlyBasePriceUsd: t.Optional(t.Number({ examples: [49] })),
                  monthlyUsageCreditsUsd: t.Optional(t.Number({ examples: [49] })),
                  usageDiscountPercent: t.Optional(t.Number({ examples: [0] })),
                  enabledPlatformFeatures: t.Optional(
                    t.Array(t.String(), {
                      example: ['ACTORS', 'STORAGE', 'PROXY_SERPS', 'SCHEDULER', 'WEBHOOKS'],
                    }),
                  ),
                  maxMonthlyUsageUsd: t.Optional(t.Number({ examples: [9999] })),
                  maxActorMemoryGbytes: t.Optional(t.Number({ examples: [32] })),
                  maxMonthlyActorComputeUnits: t.Optional(t.Number({ examples: [1000] })),
                  maxMonthlyResidentialProxyGbytes: t.Optional(t.Number({ examples: [10] })),
                  maxMonthlyProxySerps: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [30000] }),
                  ),
                  maxMonthlyExternalDataTransferGbytes: t.Optional(t.Number({ examples: [1000] })),
                  maxActorCount: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [100] }),
                  ),
                  maxActorTaskCount: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [1000] }),
                  ),
                  dataRetentionDays: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [14] }),
                  ),
                  availableProxyGroups: t.Unknown(),
                  teamAccountSeatCount: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [1] }),
                  ),
                  supportLevel: t.Optional(t.String({ examples: ['COMMUNITY'] })),
                  availableAddOns: t.Optional(t.Array(t.String(), { examples: [[]] })),
                  tier: t.Optional(t.String({ examples: ['FREE'] })),
                  apiRateLimitBoosts: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [0] }),
                  ),
                  maxScheduleCount: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [100] }),
                  ),
                  maxConcurrentActorRuns: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [25] }),
                  ),
                  planPricing: t.Optional(
                    t.Object({}, { description: 'Pricing details for this plan.' }),
                  ),
                  planVersion: t.Optional(
                    t.Number({ examples: [2], description: 'Version of the plan definition.' }),
                  ),
                  legacyPlanId: t.Optional(
                    t.String({
                      examples: ['STARTER'],
                      description: 'ID of the legacy plan this plan was migrated from.',
                    }),
                  ),
                  planTags: t.Optional(t.Array(t.String(), { examples: [[]] })),
                  overageThresholdUsd: t.Optional(
                    t.Number({
                      examples: [500],
                      description:
                        'Mid-cycle overage threshold above which the user is billed for the current-cycle overage.',
                    }),
                  ),
                  maxMonthlyUnblockerUnits: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [1000000] }),
                  ),
                  maxPublicActorTaskCount: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [100] }),
                  ),
                  maxPublicActorTaskCountPerActor: t.Optional(
                    t.Integer({ maximum: 9007199254740991, examples: [10] }),
                  ),
                  forceBillingInterval: t.Optional(
                    t.String({
                      examples: ['ANNUAL'],
                      description:
                        'If set, the plan can be subscribed only in this billing interval.',
                    }),
                  ),
                  personalizedSupport: t.Optional(
                    t.Union([
                      t.String({
                        examples: ['4h/M'],
                        description:
                          'Hours of personalized support with Apify engineers included in the plan, as `Nh/P`: `N` hours per period\n`P`, where `P` is `M` (monthly), `Q` (quarterly), `B` (every 6 months) or `A` (annually), for example `1h/M`.\n`null` or missing means the plan includes no personalized support.\n',
                      }),
                      t.Null(),
                    ]),
                  ),
                  monitoringLevel: t.Optional(
                    t.Union([
                      t.Union([t.Literal('STANDARD'), t.Null()], {
                        examples: ['STANDARD'],
                        description:
                          'Level of monitoring services included in the plan. `null` or missing means the plan includes no monitoring service.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  isPayingCustomer: t.Optional(
                    t.Boolean({
                      examples: [false],
                      description:
                        'Marks the user as a paying customer even without a subscription.',
                    }),
                  ),
                },
                { title: 'UserPlan' },
              ),
            ),
            effectivePlatformFeatures: t.Optional(
              t.Object(
                {
                  ACTORS: t.Unknown(),
                  STORAGE: t.Unknown(),
                  SCHEDULER: t.Unknown(),
                  PROXY: t.Object(
                    {
                      isEnabled: t.Boolean({ examples: [true] }),
                      disabledReason: t.Union([
                        t.String({
                          examples: [
                            'The "Selected public Actors for developers" feature is not enabled for your account. Please upgrade your plan or contact support@apify.com',
                          ],
                        }),
                        t.Null(),
                      ]),
                      disabledReasonType: t.Union([t.String({ examples: ['DISABLED'] }), t.Null()]),
                      isTrial: t.Boolean({ examples: [false] }),
                      trialExpirationAt: t.Union([
                        t.Date({ examples: ['2025-01-01T14:00:00.000Z'] }),
                        t.Null(),
                      ]),
                    },
                    { title: 'EffectivePlatformFeature' },
                  ),
                  PROXY_EXTERNAL_ACCESS: t.Unknown(),
                  PROXY_RESIDENTIAL: t.Unknown(),
                  PROXY_SERPS: t.Unknown(),
                  WEBHOOKS: t.Unknown(),
                  ACTORS_PUBLIC_ALL: t.Unknown(),
                  ACTORS_PUBLIC_DEVELOPER: t.Unknown(),
                },
                { title: 'EffectivePlatformFeatures' },
              ),
            ),
            createdAt: t.Optional(t.Date({ examples: ['2022-11-29T14:48:29.381Z'] })),
            isPaying: t.Optional(t.Boolean({ examples: [true] })),
            organizationOwnerUserId: t.Optional(
              t.Union([
                t.String({
                  examples: ['wRsJZtadYvn4mBZmm'],
                  description:
                    'ID of the user who owns the organization. Present only for organization accounts.',
                }),
                t.Null(),
              ]),
            ),
          },
          { title: 'UserPrivateInfo' },
        ),
      },
      { title: 'UserPrivateInfoResponse' },
    ),
    t.Object(
      {
        data: t.Object(
          {
            plan: t.Object(
              {
                availableProxyGroups: t.Record(
                  t.String(),
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The number of available proxies in this group.',
                  }),
                  {
                    example: { RESIDENTIAL: 1000, DATACENTER: 500, GOOGLE_SERP: 200 },
                    title: 'AvailableProxyGroups',
                    description:
                      'A dictionary mapping proxy group names to the number of available proxies in each group.\nThe keys are proxy group names (e.g., "RESIDENTIAL", "DATACENTER") and values are\nthe count of available proxies.\n',
                  },
                ),
              },
              { title: 'UserProxyPlan' },
            ),
            effectivePlatformFeatures: t.Unknown(),
            isPaying: t.Boolean({ examples: [true] }),
          },
          {
            title: 'UserProxyInfo',
            description: 'Reduced user data with only the fields Apify Proxy reads.',
          },
        ),
      },
      { title: 'UserProxyInfoResponse' },
    ),
  ]),
  users_me_usage_monthly_getQuery: t.Object({
    date: t.Optional(t.String({ example: '2020-06-14' })),
  }),
  users_me_usage_monthly_getResponse200: t.Object(
    {
      data: t.Object(
        {
          usageCycle: t.Unknown(),
          monthlyServiceUsage: t.Record(
            t.String(),
            t.Object(
              {
                quantity: t.Number({ examples: [2.784475] }),
                baseAmountUsd: t.Number({ examples: [0.69611875] }),
                baseUnitPriceUsd: t.Optional(t.Number({ examples: [0.25] })),
                amountAfterVolumeDiscountUsd: t.Optional(t.Number({ examples: [0.69611875] })),
                priceTiers: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        quantityAbove: t.Number({ examples: [0] }),
                        discountPercent: t.Number({ examples: [100] }),
                        tierQuantity: t.Number({ examples: [0.39] }),
                        unitPriceUsd: t.Number({ examples: [0] }),
                        priceUsd: t.Number({ examples: [0] }),
                      },
                      { title: 'PriceTier' },
                    ),
                    { description: '' },
                  ),
                ),
              },
              { title: 'UsageItem' },
            ),
            {
              title: 'MonthlyServiceUsage',
              description:
                'A map of usage item names (e.g., ACTOR_COMPUTE_UNITS) to their usage details.',
            },
          ),
          dailyServiceUsages: t.Array(
            t.Object(
              {
                date: t.Date({ examples: ['2022-10-02T00:00:00.000Z'] }),
                serviceUsage: t.Record(t.String(), t.Unknown(), {
                  example: {
                    ACTOR_COMPUTE_UNITS: {
                      quantity: 60,
                      baseAmountUsd: 0.00030000000000000003,
                      baseUnitPriceUsd: 0.000005,
                      amountAfterVolumeDiscountUsd: 0.00030000000000000003,
                      priceTiers: [],
                    },
                  },
                  title: 'ServiceUsage',
                  description: 'A map of service usage item names to their usage details.',
                }),
                totalUsageCreditsUsd: t.Number({ examples: [0.0474385791970591] }),
              },
              { title: 'DailyServiceUsage' },
            ),
            { description: '' },
          ),
          totalUsageCreditsUsdBeforeVolumeDiscount: t.Number({ examples: [0.786143673840067] }),
          totalUsageCreditsUsdAfterVolumeDiscount: t.Number({ examples: [0.786143673840067] }),
        },
        { title: 'MonthlyUsage' },
      ),
    },
    { title: 'MonthlyUsageResponse' },
  ),
  users_me_limits_getResponse200: t.Object(
    {
      data: t.Object(
        {
          monthlyUsageCycle: t.Object(
            {
              startAt: t.Date({ examples: ['2022-10-02T00:00:00.000Z'] }),
              endAt: t.Date({ examples: ['2022-11-01T23:59:59.999Z'] }),
            },
            { title: 'UsageCycle' },
          ),
          limits: t.Object(
            {
              maxMonthlyUsageUsd: t.Number({ examples: [300] }),
              maxMonthlyActorComputeUnits: t.Number({ examples: [1000] }),
              maxMonthlyExternalDataTransferGbytes: t.Number({ examples: [7] }),
              maxMonthlyProxySerps: t.Integer({ maximum: 9007199254740991, examples: [50] }),
              maxMonthlyResidentialProxyGbytes: t.Number({ examples: [0.5] }),
              maxActorMemoryGbytes: t.Number({ examples: [16] }),
              maxActorCount: t.Integer({ maximum: 9007199254740991, examples: [100] }),
              maxActorTaskCount: t.Integer({ maximum: 9007199254740991, examples: [1000] }),
              maxConcurrentActorJobs: t.Integer({ maximum: 9007199254740991, examples: [256] }),
              maxTeamAccountSeatCount: t.Integer({ maximum: 9007199254740991, examples: [9] }),
              dataRetentionDays: t.Integer({ maximum: 9007199254740991, examples: [90] }),
              maxScheduleCount: t.Optional(
                t.Integer({ maximum: 9007199254740991, examples: [100] }),
              ),
              maxMonthlyUnblockerUnits: t.Optional(t.Number({ examples: [1000000] })),
            },
            { title: 'Limits' },
          ),
          current: t.Object(
            {
              monthlyUsageUsd: t.Number({ examples: [43] }),
              monthlyActorComputeUnits: t.Number({ examples: [500.784475] }),
              monthlyExternalDataTransferGbytes: t.Number({ examples: [3.00861903931946] }),
              monthlyProxySerps: t.Integer({ maximum: 9007199254740991, examples: [34] }),
              monthlyResidentialProxyGbytes: t.Number({ examples: [0.4] }),
              actorMemoryGbytes: t.Number({ examples: [8] }),
              actorCount: t.Integer({ maximum: 9007199254740991, examples: [31] }),
              actorTaskCount: t.Integer({ maximum: 9007199254740991, examples: [130] }),
              activeActorJobCount: t.Integer({ maximum: 9007199254740991, examples: [0] }),
              teamAccountSeatCount: t.Integer({ maximum: 9007199254740991, examples: [5] }),
              scheduleCount: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [77] })),
              monthlyUnblockerUnits: t.Optional(t.Number({ examples: [1520] })),
            },
            { title: 'CurrentUsage' },
          ),
        },
        { title: 'AccountLimits' },
      ),
    },
    { title: 'AccountLimitsResponse' },
  ),
  users_me_limits_putBody: t.Object(
    {
      maxMonthlyUsageUsd: t.Optional(
        t.Number({
          examples: [300],
          description:
            'If your platform usage in the billing period exceeds the prepaid usage, you will be charged extra. Setting this property you can update your hard limit on monthly platform usage to prevent accidental overage or to limit the extra charges.\n',
        }),
      ),
      dataRetentionDays: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          examples: [90],
          description:
            "Apify securely stores your ten most recent Actor runs indefinitely, ensuring they are always accessible. Unnamed storages and other Actor runs are automatically deleted after the retention period. If you're subscribed, you can change it to keep data for longer or to limit your usage. [Lear more](https://docs.apify.com/storage#data-retention).\n",
        }),
      ),
    },
    { title: 'UpdateLimitsRequest' },
  ),
  users_me_limits_putResponse201: t.Object({}),
  users_usage_monthly_getParams: t.Object({ userId: t.String({ example: 'HGzIk8z78YcAPEB' }) }),
  users_usage_monthly_getQuery: t.Object({ date: t.Optional(t.String({ example: '2020-06-14' })) }),
  users_usage_monthly_getResponse200: t.Unknown(),
  users_limits_getParams: t.Object({ userId: t.String({ example: 'HGzIk8z78YcAPEB' }) }),
  users_limits_getResponse200: t.Unknown(),
  users_limits_putParams: t.Object({ userId: t.String({ example: 'HGzIk8z78YcAPEB' }) }),
  users_limits_putBody: t.Unknown(),
  users_limits_putResponse201: t.Object({}),
  integrations_git_getResponse200: t.Object(
    {
      data: t.Array(
        t.Object(
          {
            id: t.String({
              examples: ['github-app'],
              description:
                'The provider ID to use in the `providerId` path parameter: `github-app` for the GitHub App, or the ID of a\nconnected GitLab or Bitbucket integration.\n',
            }),
            provider: t.UnionEnum(['github', 'gitlab', 'bitbucket'], {
              examples: ['github'],
              default: undefined,
            }),
            workspaces: t.Array(
              t.Object(
                {
                  id: t.String({
                    examples: ['janedoe'],
                    description:
                      'The workspace identifier to pass as `workspace` when creating a repository: the account or organization login\non GitHub, the numeric namespace ID on GitLab, or the workspace slug on Bitbucket.\n',
                  }),
                  label: t.String({ examples: ['janedoe'] }),
                },
                {
                  title: 'GitProviderWorkspace',
                  description:
                    'A place the user can create a repository in, such as their own account or an organization, group or workspace they can access.',
                },
              ),
              {
                description:
                  'The workspaces the account can create a repository in. Empty if listing them failed.',
              },
            ),
            addWorkspaceUrl: t.Optional(
              t.String({
                examples: ['https://github.com/apps/apify/installations/new'],
                description:
                  'URL where the user can install the GitHub App on another account or organization. Only for the GitHub App.',
              }),
            ),
          },
          {
            title: 'GitProviderIntegration',
            description:
              'A connected git provider account the user can create repositories through.',
          },
        ),
      ),
    },
    { title: 'ListOfGitProviderIntegrationsResponse' },
  ),
  integrations_git_createRepo_postParams: t.Object({
    providerId: t.String({ example: 'github-app' }),
  }),
  integrations_git_createRepo_postBody: t.Object(
    {
      workspace: t.String({
        examples: ['janedoe'],
        description:
          "Where to create the repository, as the `id` of one of the provider's workspaces. On GitLab, this is the\nnumeric namespace ID.\n",
      }),
      repoName: t.String({ examples: ['my-actor'] }),
      isPrivate: t.Boolean({ examples: [true] }),
      files: t.Optional(
        t.Array(
          t.Object(
            {
              path: t.String({ examples: ['src/main.js'] }),
              content: t.String({ examples: ["console.log('Hello');"] }),
              encoding: t.UnionEnum(['utf-8', 'base64'], {
                examples: ['utf-8'],
                default: undefined,
              }),
            },
            { title: 'GitRepoFile', description: 'A file to commit into the new repository.' },
          ),
          {
            description:
              "Files to commit as the initial commit. Can't be combined with `templateArchiveUrl`.",
          },
        ),
      ),
      templateArchiveUrl: t.Optional(
        t.String({
          examples: [
            'https://github.com/apify/actor-templates/blob/master/dist/templates/js-start.zip?raw=true',
          ],
          description:
            "URL of an Actor template archive whose files are committed as the initial commit. Can't be combined with\n`files`.\n",
        }),
      ),
    },
    { title: 'CreateGitRepoRequest' },
  ),
  integrations_git_createRepo_postResponse201: t.Object(
    {
      data: t.Object(
        {
          sshUrl: t.String({ examples: ['git@github.com:janedoe/my-actor.git'] }),
          httpsUrl: t.String({ examples: ['https://github.com/janedoe/my-actor.git'] }),
          htmlUrl: t.String({ examples: ['https://github.com/janedoe/my-actor'] }),
        },
        { title: 'GitRepo', description: 'URLs of a newly created repository.' },
      ),
    },
    { title: 'GitRepoResponse' },
  ),
  integrations_git_registerDeploymentKey_postParams: t.Object({
    providerId: t.String({ example: 'github-app' }),
  }),
  integrations_git_registerDeploymentKey_postBody: t.Object(
    {
      actorId: t.String({
        examples: ['janedoe~my-actor'],
        description: 'ID or `username~name` of the Actor whose deployment key to register.',
      }),
      repoName: t.String({
        examples: ['https://github.com/janedoe/my-actor'],
        description:
          'URL of the repository to register the key on. Its host must match the provider.',
      }),
    },
    { title: 'RegisterDeploymentKeyRequest' },
  ),
  integrations_git_registerDeploymentKey_postResponse201: t.Object(
    {
      data: t.Object({
        repoName: t.String({
          examples: ['https://github.com/janedoe/my-actor'],
          description: 'The normalized URL of the repository the key is registered on.',
        }),
      }),
    },
    { title: 'RegisterDeploymentKeyResponse' },
  ),
  tools_encode_and_sign_postBody: t.Object({}),
  tools_encode_and_sign_postResponse200: t.Object(
    {
      data: t.Object(
        { encoded: t.String({ examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='] }) },
        { title: 'EncodeAndSignResult' },
      ),
    },
    { title: 'EncodeAndSignResponse' },
  ),
  tools_decode_and_verify_postBody: t.Object(
    { encoded: t.String({ examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='] }) },
    { title: 'DecodeAndVerifyRequest' },
  ),
  tools_decode_and_verify_postResponse200: t.Object(
    {
      data: t.Object(
        {
          decoded: t.Unknown(),
          encodedByUserId: t.Union([t.String({ examples: ['wRwJZtadYvn4mBZmm'] }), t.Null()]),
          isVerifiedUser: t.Boolean({ examples: [false] }),
        },
        { title: 'DecodeAndVerifyResult' },
      ),
    },
    { title: 'DecodeAndVerifyResponse' },
  ),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
