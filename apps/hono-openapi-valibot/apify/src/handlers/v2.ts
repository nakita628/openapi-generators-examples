import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const v2Handler = new Hono()
  .get(
    '/v2/actors',
    describeRoute({
      tags: ['Actors', 'Actor Runtime API/Actors'],
      summary: 'Get list of Actors',
      description:
        'Gets the list of all Actors that the user created or used. The response is a\nlist of objects, where each object contains a basic information about a single Actor.\n\nTo only get Actors created by the user, add the `my=1` query parameter.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder, therefore you can use pagination to incrementally fetch all Actors while new\nones are still being created. To sort the records in descending order, use the `desc=1` parameter.\n\nYou can also sort by your last run by using the `sortBy=stats.lastRunStartedAt` query parameter.\nIn this case, descending order means the most recently run Actor appears first.\n',
      operationId: 'actors_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
              ),
              example: {
                data: {
                  total: 2,
                  count: 2,
                  offset: 0,
                  limit: 1000,
                  desc: false,
                  items: [
                    {
                      id: 'br9CKmk457',
                      createdAt: '2019-10-29T07:34:24.202Z',
                      modifiedAt: '2019-10-30T07:34:24.202Z',
                      name: 'MyAct',
                      username: 'janedoe',
                    },
                    {
                      id: 'ksiEKo23pz',
                      createdAt: '2019-11-30T07:34:24.202Z',
                      modifiedAt: '2019-12-12T07:34:24.202Z',
                      name: 'MySecondAct',
                      username: 'janedoe',
                    },
                  ],
                },
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': {
          description: 'Forbidden - insufficient permissions to perform this action.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1store/get/responses/400/content/application~1json/schema',
              },
              example: {
                error: {
                  type: 'insufficient-permissions',
                  message: 'You do not have permission to perform this action.',
                },
              },
            },
          },
        },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Actors', 'Actor Runtime API/Actors'],
      summary: 'Create Actor',
      description:
        'Creates an Actor with the settings specified in an `Actor` object passed as\nJSON in the POST payload.\n\nReturns the created `Actor` object.\n\nIn the HTTP request, set the `Content-Type` header to `application/json`.\n\n### Define a source code version\n\nAn Actor must specify at least one version of the source code.\nFor details, see [Actor versions](/api/v2/actors-actor-versions).\n\n### Publish an Actor\n\nTo make your Actor [public](https://docs.apify.com/platform/actors/publishing),\nuse the [Update Actor](/api/v2/actor-put) endpoint.\n',
      operationId: 'actors_post',
      responses: {
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example: 'https://api.apify.com/v2/actors/zdc3Pyhyz3m8vjDeM',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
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
                          v.description(
                            'Short description of the Actor, displayed in Apify Store and Console.',
                          ),
                          v.metadata({ examples: ['Extract data from hundreds of places fast.'] }),
                        ),
                      ),
                      restartOnError: v.optional(
                        v.pipe(
                          v.nullable(v.boolean()),
                          v.metadata({ examples: [false], deprecated: true }),
                        ),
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
                        v.description(
                          'The date and time the Actor was created. Follows the ISO 8601 format.',
                        ),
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
                              v.description(
                                'The total number of Actor users, including its owner.',
                              ),
                              v.metadata({ examples: [6] }),
                            ),
                            totalUsers7Days: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The number of active users of the Actor in the last 7 days.',
                              ),
                              v.metadata({ examples: [2] }),
                            ),
                            totalUsers30Days: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The number of active users of the Actor in the last 30 days.',
                              ),
                              v.metadata({ examples: [6] }),
                            ),
                            totalUsers90Days: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The number of active users of the Actor in the last 90 days.',
                              ),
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
                              v.description(
                                'The date and time the most recent run of the Actor started.',
                              ),
                              v.metadata({ examples: ['2019-07-08T14:01:05.546Z'] }),
                            ),
                            actorReviewCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The number of reviews the Actor has received in Apify Store.',
                              ),
                              v.metadata({ examples: [69] }),
                            ),
                            actorReviewRating: v.pipe(
                              v.number(),
                              v.description('The average rating of the Actor in Apify Store.'),
                              v.metadata({ examples: [4.7] }),
                            ),
                            bookmarkCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The number of users who bookmarked the Actor in Apify Store.',
                              ),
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
                                        v.description(
                                          'The ID of the build associated with this tag.',
                                        ),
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
                                        v.description(
                                          'The build number encoded as a single integer.',
                                        ),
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
                          v.description(
                            'Description of the Actor to display by search engines such as Google.',
                          ),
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
                            examples: [
                              'https://apify-image-uploads-prod.s3.amazonaws.com/.../actor-picture.png',
                            ],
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
                          v.nullable(
                            v.picklist(['NONE', 'RESIDENTIAL_PROXY_REQUIRED', 'UNDER_MAINTENANCE']),
                          ),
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
                          v.description(
                            'Whether the Actor is intended for developers. Set by Apify.',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                      ),
                      isSourceCodeHidden: v.pipe(
                        v.optional(v.boolean(), true),
                        v.description(
                          "Whether the Actor's source files are hidden on its detail page.",
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                      hasNoDataset: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the Actor stores results in a dataset. Set by Apify.',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                      ),
                    }),
                  }),
                  v.description('Response containing Actor data.'),
                ),
              ),
              example: {
                data: {
                  id: 'zdc3Pyhyz3m8vjDeM',
                  userId: 'wRsJZtadYvn4mBZmm',
                  name: 'instagram-scraper',
                  username: 'jane35',
                  description: 'This scraper extracts posts and comments from Instagram.',
                  isPublic: false,
                  createdAt: '2019-07-08T11:27:57.401Z',
                  modifiedAt: '2019-07-08T14:01:05.546Z',
                  taggedBuilds: {},
                  stats: {
                    totalBuilds: 9,
                    totalRuns: 16,
                    totalUsers: 6,
                    totalUsers7Days: 2,
                    totalUsers30Days: 6,
                    totalUsers90Days: 6,
                    totalMetamorphs: 2,
                  },
                  versions: [
                    {
                      versionNumber: '0.0',
                      envVars: null,
                      sourceType: 'SOURCE_FILES',
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      sourceFiles: [],
                    },
                  ],
                  defaultRunOptions: {
                    build: 'latest',
                    timeoutSecs: 3600,
                    memoryMbytes: 2048,
                    restartOnError: false,
                  },
                  exampleRunInput: {
                    body: '{ "helloWorld": 123 }',
                    contentType: 'application/json; charset=utf-8',
                  },
                  categories: [],
                  isDeprecated: false,
                  title: 'My Actor',
                  notice: 'NONE',
                  isCritical: false,
                  isGeneric: false,
                  hasNoDataset: false,
                  isSourceCodeHidden: true,
                  standbyUrl: null,
                  actorPermissionLevel: 'LIMITED_PERMISSIONS',
                },
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '409': {
          description:
            'Conflict - the request could not be completed due to a conflict with the current state of the resource.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1store/get/responses/400/content/application~1json/schema',
              },
              example: {
                error: {
                  type: 'actor-name-not-unique',
                  message: 'Record with the given name already exists.',
                },
              },
            },
          },
        },
        '413': {
          description: 'Payload too large - the request body exceeds the size limit.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1store/get/responses/400/content/application~1json/schema',
              },
              example: {
                error: {
                  type: 'request-too-large',
                  message:
                    'The POST payload is too large (limit: 9437184 bytes, actual length: 10485760 bytes).',
                },
              },
            },
          },
        },
        '415': {
          description:
            'Unsupported media type - the Content-Encoding of the request is not supported.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1store/get/responses/400/content/application~1json/schema',
              },
              example: {
                error: {
                  type: 'unsupported-content-encoding',
                  message: 'Content-Encoding "bla" is not supported.',
                },
              },
            },
          },
        },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Actors', 'Actor Runtime API/Actors'],
      summary: 'Get Actor',
      description:
        'Gets an object that contains all the details about the Actor with the specified ID.',
      operationId: 'actor_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1actors/post/responses/201/content/application~1json/schema',
              },
              example: {
                data: {
                  id: 'zdc3Pyhyz3m8vjDeM',
                  userId: 'wRsJZtadYvn4mBZmm',
                  name: 'instagram-scraper',
                  username: 'jane35',
                  description: 'Extract data from Instagram.',
                  isPublic: false,
                  createdAt: '2019-07-08T11:27:57.401Z',
                  modifiedAt: '2019-07-08T14:01:05.546Z',
                  stats: {
                    totalBuilds: 9,
                    totalRuns: 16,
                    totalUsers: 6,
                    totalUsers7Days: 2,
                    totalUsers30Days: 6,
                    totalUsers90Days: 6,
                    totalMetamorphs: 2,
                    lastRunStartedAt: '2019-07-08T14:01:05.546Z',
                  },
                  versions: [
                    {
                      versionNumber: '0.1',
                      envVars: null,
                      sourceType: 'SOURCE_FILES',
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      sourceFiles: [],
                    },
                    {
                      versionNumber: '0.2',
                      sourceType: 'GIT_REPO',
                      envVars: null,
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      gitRepoUrl: 'https://github.com/jane35/my-actor',
                    },
                    {
                      versionNumber: '0.3',
                      sourceType: 'TARBALL',
                      envVars: null,
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      tarballUrl: 'https://github.com/jane35/my-actor/archive/master.zip',
                    },
                    {
                      versionNumber: '0.4',
                      sourceType: 'GITHUB_GIST',
                      envVars: null,
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      gitHubGistUrl: 'https://gist.github.com/jane35/e51feb784yu89',
                    },
                  ],
                  defaultRunOptions: {
                    build: 'latest',
                    timeoutSecs: 3600,
                    memoryMbytes: 2048,
                    restartOnError: false,
                  },
                  exampleRunInput: {
                    body: '{ "helloWorld": 123 }',
                    contentType: 'application/json; charset=utf-8',
                  },
                  isDeprecated: false,
                  deploymentKey: 'ssh-rsa AAAA ...',
                  title: 'Instagram Scraper',
                  taggedBuilds: {
                    latest: {
                      buildId: 'z2EryhbfhgSyqj6Hn',
                      buildNumber: '0.0.2',
                      finishedAt: '2019-06-10T11:15:49.286Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({
        actorId: v.pipe(v.string(), v.metadata({ examples: ['compass~google-maps-extractor'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId',
    describeRoute({
      tags: ['Actors', 'Actor Runtime API/Actors'],
      summary: 'Update Actor',
      description:
        'Updates an Actor\'s settings with the values specified in an `Actor` object\npassed as JSON in the POST payload. Only the fields specified in the request body are updated.\n\nReturns the full `Actor` object, the same as the\n[Get Actor](/api/v2/actor-get) endpoint.\n\nIn the HTTP request, set the `Content-Type` header to `application/json`.\n\n### Authentication\n\nTo provide the authentication token, we recommend using the request\'s\n`Authorization` header, rather than the URL. For details,\nsee [Authentication](/api/v2#authentication).\n\n### Make an Actor public\n\nTo make your Actor [public](https://docs.apify.com/platform/actors/publishing):\n- Set `isPublic` to `true`.\n- Provide `title` and `categories`. For reference, see [constants from the `apify-shared-js`\npackage](https://github.com/apify/apify-shared-js/blob/2d43ebc41ece9ad31cd6525bd523fb86939bf860/packages/consts/src/consts.ts#L452-L471)\n\n### Update build tags\n\nTo change tags assigned to Actor builds, use the `taggedBuilds` object. It\'s a dictionary that maps tag names\nto specific builds, where:\n- the key is the tag name, for example `latest` or `beta`\n- the value is either `null` or an object with a build ID\n\nChanging tags is a patch operation. Only the tags that you provide in this object are updated.\n\nNote that you can assign multiple tags to a single build, but you can\'t assign the same tag to multiple builds.\n\n- To create or reassign a tag, provide the tag name with a build ID. For example, to assign\nthe `latest` tag to a build, use:\n\n```json\n{\n  "latest": { "buildId": "z2EryhbfhgSyqj6Hn" }\n}\n```\n\n- To remove a tag from a build, provide the tag name with a `null` value. For example, to remove the `beta` tag, use:\n\n```json\n{\n  "beta": null\n}\n```\n\n- You can perform multiple actions at once. The following example reassigns `latest`\nand removes `beta`, while preserving other existing tags:\n\n```json\n{\n  "latest": { "buildId": "z2EryhbfhgSyqj6Hn" },\n  "beta": null\n}\n```\n',
      operationId: 'actor_put',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1actors/post/responses/201/content/application~1json/schema',
              },
              example: {
                data: {
                  id: 'zdc3Pyhyz3m8vjDeM',
                  userId: 'wRsJZtadYvn4mBZmm',
                  name: 'MyActor',
                  username: 'jane35',
                  description: 'My favourite Actor!',
                  isPublic: false,
                  actorPermissionLevel: 'LIMITED_PERMISSIONS',
                  createdAt: '2019-07-08T11:27:57.401Z',
                  modifiedAt: '2019-07-08T14:01:05.546Z',
                  stats: {
                    totalBuilds: 9,
                    totalRuns: 16,
                    totalUsers: 6,
                    totalUsers7Days: 2,
                    totalUsers30Days: 6,
                    totalUsers90Days: 6,
                    totalMetamorphs: 2,
                    lastRunStartedAt: '2019-07-08T14:01:05.546Z',
                  },
                  versions: [
                    {
                      versionNumber: '0.1',
                      envVars: null,
                      sourceType: 'SOURCE_FILES',
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      sourceFiles: [],
                    },
                    {
                      versionNumber: '0.2',
                      sourceType: 'GIT_REPO',
                      envVars: null,
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      gitRepoUrl: 'https://github.com/jane35/my-actor',
                    },
                    {
                      versionNumber: '0.3',
                      sourceType: 'TARBALL',
                      envVars: null,
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      tarballUrl: 'https://github.com/jane35/my-actor/archive/master.zip',
                    },
                    {
                      versionNumber: '0.4',
                      sourceType: 'GITHUB_GIST',
                      envVars: null,
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      gitHubGistUrl: 'https://gist.github.com/jane35/e51feb784yu89',
                    },
                  ],
                  defaultRunOptions: {
                    build: 'latest',
                    timeoutSecs: 3600,
                    memoryMbytes: 2048,
                    restartOnError: false,
                  },
                  exampleRunInput: {
                    body: '{ "helloWorld": 123 }',
                    contentType: 'application/json; charset=utf-8',
                  },
                  isDeprecated: false,
                  deploymentKey: 'ssh-rsa AAAA ...',
                  title: 'My Actor',
                  taggedBuilds: {
                    latest: {
                      buildId: 'z2EryhbfhgSyqj6Hn',
                      buildNumber: '0.0.2',
                      finishedAt: '2019-06-10T11:15:49.286Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
  .delete(
    '/v2/actors/:actorId',
    describeRoute({
      tags: ['Actors', 'Actor Runtime API/Actors'],
      summary: 'Delete Actor',
      description: 'Deletes an Actor with the specified ID.',
      operationId: 'actor_delete',
      responses: {
        '204': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.object({}), v.metadata({ examples: [{}] }))),
              example: {},
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/versions',
    describeRoute({
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Get list of Actor versions',
      description:
        'Gets the list of versions of a specific Actor. The response is a JSON object\nwith the list of `Version` objects, where each\ncontains basic information about a single version.\n',
      operationId: 'actor_versions_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
              ),
              example: {
                data: {
                  total: 5,
                  items: [
                    {
                      versionNumber: '0.1',
                      envVars: null,
                      sourceType: 'SOURCE_FILES',
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      sourceFiles: [],
                    },
                    {
                      versionNumber: '0.2',
                      sourceType: 'GIT_REPO',
                      envVars: null,
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      gitRepoUrl: 'https://github.com/jane35/my-actor',
                    },
                    {
                      versionNumber: '0.3',
                      sourceType: 'TARBALL',
                      envVars: null,
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      tarballUrl: 'https://github.com/jane35/my-actor/archive/master.zip',
                    },
                    {
                      versionNumber: '0.4',
                      sourceType: 'GITHUB_GIST',
                      envVars: null,
                      applyEnvVarsToBuild: false,
                      buildTag: 'latest',
                      gitHubGistUrl: 'https://gist.github.com/jane35/e51feb784yu89',
                    },
                  ],
                },
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/versions',
    describeRoute({
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Create Actor version',
      description:
        'Creates a version of an Actor using values specified in a `Version`\nobject passed as JSON in the POST\npayload.\n\nThe request must specify `versionNumber` and `sourceType` parameters (as\nstrings) in the JSON payload and a `Content-Type: application/json` HTTP\nheader.\n\nEach `sourceType` requires its own additional properties to be passed to the\nJSON payload object. These are outlined in the `Version`\nobject table below and in more detail in\nthe [Apify\ndocumentation](https://docs.apify.com/platform/actors/development/deployment/source-types).\n\nFor example, if an Actor\'s source code is stored in a [GitHub\nrepository](https://docs.apify.com/platform/actors/development/deployment/source-types#git-repository),\nyou will set the `sourceType` to `GIT_REPO` and pass the repository\'s URL in\nthe `gitRepoUrl` property.\n\n```\n{\n    "versionNumber": "0.1",\n    "sourceType": "GIT_REPO",\n    "gitRepoUrl": "https://github.com/my-github-account/actor-repo"\n}\n```\n\nIf the Actor is in a subdirectory of the uploaded `SOURCE_FILES` or\n`TARBALL` source, such as in a monorepo, set `actorPath` to that\ndirectory, for example `"actorPath": "actors/typescript-actor"`.\n\nThe response is the `Version` object as\nreturned by the [Get Actor version](/api/v2/actor-version-get) endpoint.\n',
      operationId: 'actor_versions_post',
      responses: {
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example: 'https://api.apify.com/v2/actors/zdc3Pyhyz3m8vjDeM/versions/0.0',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Get Actor version',
      description:
        'Gets a `Version` object that contains all the details about a specific version of an Actor.\n',
      operationId: 'actor_version_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1actors~1{actorId}~1versions/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ versionNumber: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId/versions/:versionNumber',
    describeRoute({
      summary: 'Update Actor version',
      description:
        "Updates Actor version using values specified by a `Version` object passed as JSON in the POST payload.\n\nIf the object does not define a specific property, its value will not be\nupdated.\n\nAn update that sends `sourceType`, `sourceFiles`, or `tarballUrl` without\n`actorPath` removes the version's stored `actorPath`. For a monorepo\nversion, send `actorPath` again with every upload.\n\nThe request needs to specify the `Content-Type: application/json` HTTP\nheader!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n\nThe response is the `Version` object as\nreturned by the [Get Actor version](/api/v2/actor-version-get) endpoint.\n",
      operationId: 'actor_version_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/versions/:versionNumber',
    describeRoute({
      summary: 'Update Actor version (POST)',
      description:
        'Updates Actor version using values specified by a `Version` object passed as JSON in the POST payload.\nThis endpoint is an alias for the [Update Actor version](/api/v2/actor-version-put) endpoint and behaves identically.\n',
      operationId: 'actor_version_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actors/:actorId/versions/:versionNumber',
    describeRoute({
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Delete Actor version',
      description: "Deletes a specific version of Actor's source code.\n",
      operationId: 'actor_version_delete',
      responses: {
        '204': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.object({}), v.metadata({ examples: [{}] }))),
              example: {},
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId/versions/:versionNumber/build-on-push',
    describeRoute({
      tags: ['Actors/Actor versions'],
      summary: 'Update Actor version build on push',
      description:
        "Turns automatic builds on push on or off for an Actor version whose source is a git repository.\n\nEnabling registers a push webhook on the repository through the connected git account given by `providerId`, so\nthat every push to the repository builds the version. Disabling turns the webhook off on GitHub, or removes it\non GitLab and Bitbucket.\n\nYou need write access to the Actor. The version must have its source type set to a git repository, and the\nconnected account must have permission to manage the repository's webhooks.\n",
      operationId: 'actor_version_buildOnPush_put',
      responses: {
        '204': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/delete/responses/204' },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
  .get(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars',
    describeRoute({
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Get list of environment variables of Actor version',
      description:
        'Gets the list of environment variables for a specific version of an Actor.\nThe response is a JSON object with the list of `EnvVar` objects, where each contains basic information about a single environment variable.\n',
      operationId: 'actor_version_envVars_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars',
    describeRoute({
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Create environment variable in Actor version',
      description:
        'Creates an environment variable of an Actor using values specified in an\n`EnvVar` object passed as\nJSON in the POST payload.\n\nThe request must specify `name` and `value` parameters (as strings) in the\nJSON payload and a `Content-Type: application/json` HTTP header.\n\n```\n{\n    "name": "ENV_VAR_NAME",\n    "value": "my-env-var"\n}\n```\n\nThe response is the `EnvVar`\nobject as returned by the [Get environment variable of Actor version](/api/v2/actor-version-env-var-get)\nendpoint.\n',
      operationId: 'actor_version_envVars_post',
      responses: {
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example:
                    'https://api.apify.com/v2/actors/zdc3Pyhyz3m8vjDeM/versions/1.0/env-vars/ENV_VAR_NAME',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
              ),
              example: { data: { name: 'MY_ENV_VAR', value: 'my-value', isSecret: false } },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Get environment variable of Actor version',
      description:
        'Gets an `EnvVar` object that\ncontains all the details about a specific environment variable of an Actor.\n\nIf `isSecret` is set to `true`, then `value` will never be returned.\n',
      operationId: 'actor_version_envVar_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1actors~1{actorId}~1versions~1{versionNumber}~1env-vars/post/responses/201/content/application~1json/schema',
              },
              example: { data: { name: 'MY_ENV_VAR', value: 'my-value', isSecret: false } },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ envVarName: v.pipe(v.string(), v.metadata({ examples: ['MY_ENV_VAR'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    describeRoute({
      summary: 'Update environment variable in Actor version',
      description:
        "Updates Actor environment variable using values specified by an `EnvVar`\nobject\npassed as JSON in the POST payload.\nIf the object does not define a specific property, its value will not be\nupdated.\n\nThe request needs to specify the `Content-Type: application/json` HTTP\nheader!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n\nThe response is the `EnvVar` object as returned by the\n[Get environment variable of Actor version](/api/v2/actor-version-env-var-get)\nendpoint.\n",
      operationId: 'actor_version_envVar_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    describeRoute({
      summary: 'Update environment variable in Actor version (POST)',
      description:
        'Updates Actor environment variable using values specified by an `EnvVar`\nobject\npassed as JSON in the POST payload.\nThis endpoint is an alias for the [Update environment variable in Actor version](/api/v2/actor-version-env-var-put) endpoint and behaves identically.\n',
      operationId: 'actor_version_envVar_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actors/:actorId/versions/:versionNumber/env-vars/:envVarName',
    describeRoute({
      tags: ['Actors/Actor versions', 'Actor Runtime API/Actor versions'],
      summary: 'Delete environment variable from Actor version',
      description: 'Deletes a specific environment variable.',
      operationId: 'actor_version_envVar_delete',
      responses: {
        '204': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.object({}), v.metadata({ examples: [{}] }))),
              example: {},
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ envVarName: v.pipe(v.string(), v.metadata({ examples: ['MY_ENV_VAR'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/webhooks',
    describeRoute({
      tags: ['Actors/Webhook collection', 'Actor Runtime API/Webhooks'],
      summary: "Get list of Actor's webhooks",
      description:
        'Gets the list of webhooks of a specific Actor. The response is a JSON with\nthe list of objects, where each object contains basic information about a single webhook.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder, to sort the records in descending order, use the `desc=1` parameter.\n',
      operationId: 'actor_webhooks_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/oauth-connections',
    describeRoute({
      tags: ['Actors'],
      summary: 'Get list of Actor OAuth connections',
      description:
        'Gets the OAuth connections configured on the Actor. Each connection defines an OAuth provider that users of the\nActor can connect their accounts through. Only public credential fields are returned, never the client secret.\n\nAn Actor has at most 5 connections, so the list is not paginated.\n\nYou need read access to the Actor.\n',
      operationId: 'actor_oauthConnections_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.object({
                    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                    items: v.array(
                      v.pipe(
                        v.object({
                          _id: v.pipe(v.string(), v.metadata({ examples: ['kD9fm2Xp4cJq7Lw8N'] })),
                          actorId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
                          ),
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
                                    v.metadata({
                                      examples: ['1234567890-abc.apps.googleusercontent.com'],
                                    }),
                                  ),
                                  scope: v.pipe(
                                    v.string(),
                                    v.metadata({
                                      examples: ['https://www.googleapis.com/auth/drive.file'],
                                    }),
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
                              v.description(
                                "The public part of the connection's OAuth client configuration.",
                              ),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/builds',
    describeRoute({
      tags: ['Actors/Actor builds', 'Actor Runtime API/Actor builds'],
      summary: "Get list of Actor's builds",
      description:
        'Gets the list of builds of a specific Actor. The response is a JSON with the\nlist of objects, where each object contains basic information about a single build.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\n\nBy default, the records are sorted by the `startedAt` field in ascending order,\ntherefore you can use pagination to incrementally fetch all builds while new\nones are still being started. To sort the records in descending order, use\nthe `desc=1` parameter.\n',
      operationId: 'actors_builds_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1actor-builds/get/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/builds',
    describeRoute({
      tags: ['Actors/Actor builds', 'Actor Runtime API/Actor builds'],
      summary: 'Build Actor',
      description:
        'Builds an Actor.\nThe response is the build object as returned by the\n[Get Actor build](/api/v2/actor-build-get) endpoint.\n',
      operationId: 'actors_builds_post',
      responses: {
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example:
                    'https://api.apify.com/v2/actors/zdc3Pyhyz3m8vjDeM/runs/HG7ML7M8z78YcAPEB',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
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
                                examples: [
                                  'https://github.com/apify/my-actor/actions/runs/123456789',
                                ],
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
                                computeUnits: v.pipe(
                                  v.number(),
                                  v.metadata({ examples: [0.0126994444444444] }),
                                ),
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
                                useCache: v.pipe(
                                  v.nullable(v.boolean()),
                                  v.metadata({ examples: [false] }),
                                ),
                                betaPackages: v.pipe(
                                  v.nullable(v.boolean()),
                                  v.metadata({ examples: [false] }),
                                ),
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
                                  v.description(
                                    'Whether this is a debug build. Present only on debug builds.',
                                  ),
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
                            v.metadata({
                              examples: ['{\\n  "title": "Schema for ... }'],
                              deprecated: true,
                            }),
                          ),
                        ),
                        readme: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.metadata({
                              examples: ['# Magic Actor\\nThis Actor is magic.'],
                              deprecated: true,
                            }),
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
                            v.description(
                              'Exit code of the build process. Set when the build finishes.',
                            ),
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
                              examples: [
                                '1b2f1e8c0d5a4c7f9e3b6a2d8c4e0f7a5b9d3c1e6f8a2b4d0c7e9f1a3b5d7c9e',
                              ],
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
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])$/),
                                  ),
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
                                              examples: [
                                                "console.log('This is the main.js file');",
                                              ],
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
                                      v.description(
                                        "Represents a single file in the Actor's source code.",
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    'Inline source files, present when sourceType is SOURCE_FILES.',
                                  ),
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
                            v.description(
                              'Snapshot of the Actor version that this build was created from.',
                            ),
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
                                  description: v.pipe(
                                    v.string(),
                                    v.description('The description of the Actor.'),
                                  ),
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
                                          v.description(
                                            'The tool or model that generated the Actor.',
                                          ),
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
                                        v.metadata({
                                          examples: ['get(input', 'startUrls.length', '1) * 1024'],
                                        }),
                                      ),
                                      v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.metadata({ examples: [1024] }),
                                      ),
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
                                    v.description(
                                      'Specifies whether Standby mode is enabled for the Actor.',
                                    ),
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
                            meta: {
                              origin: 'WEB',
                              clientIp: '172.234.12.34',
                              userAgent: 'Mozilla/5.0 (iPad)',
                            },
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
                            imageDigest:
                              '1b2f1e8c0d5a4c7f9e3b6a2d8c4e0f7a5b9d3c1e6f8a2b4d0c7e9f1a3b5d7c9e',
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '402': { $ref: '#/paths/~1v2~1actors~1{actorId}~1runs/post/responses/402' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
  .get(
    '/v2/actors/:actorId/builds/default',
    describeRoute({
      tags: ['Actors/Actor builds', 'Actor Runtime API/Actor builds'],
      summary: 'Get default Actor build',
      description:
        "Get the default build for an Actor.\n\nUse the optional `waitForFinish` parameter to synchronously wait for the build to finish.\nThis avoids the need for periodic polling when waiting for the build to complete.\n\nThis endpoint does not require an authentication token. Instead, calls are authenticated using the Actor's unique ID.\nHowever, if you access the endpoint without a token, certain attributes (e.g., `usageUsd` and `usageTotalUsd`) will be hidden.\n",
      operationId: 'actor_build_default_get',
      security: [],
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1actors~1{actorId}~1builds/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/builds/:buildId/openapi.json',
    describeRoute({
      tags: ['Actors/Actor builds'],
      summary: 'Get OpenAPI definition of Actor build',
      description:
        "Get the OpenAPI definition for Actor builds. Two similar endpoints are available:\n\n- [Get OpenAPI definition of Actor build](/api/v2/actor-openapi-json-get) (`/v2/actors/{actorId}/builds/{buildId}/openapi.json`): Requires both `actorId` and `buildId`. Use `default` as the `buildId` to get the OpenAPI schema for the default Actor build.\n\n- [Get OpenAPI definition of Actor build](/api/v2/actor-build-openapi-json-get) (`/v2/actor-builds/{buildId}/openapi.json`): Requires only `buildId`.\n\nGet the OpenAPI definition for a specific Actor build.\n\nTo fetch the default Actor build, simply pass `default` as the `buildId`.\n\nThis endpoint doesn't require the authentication token if the Actor is public or, when you pass a build ID,\nif the build's owner has [general resource access](https://docs.apify.com/account/collaboration/general-resource-access)\nset to **Anyone with ID can read**. Otherwise, the token must have access to the build, or to the Actor when you\npass `default`.\n\n:::note\n\nYou can also use the [Get OpenAPI definition of Actor build](/api/v2/actor-build-openapi-json-get) endpoint (`/v2/actor-builds/{buildId}/openapi.json`) to get the OpenAPI definition for a build.\n\n:::\n",
      operationId: 'actor_openapi_json_get',
      responses: {
        '200': {
          description: 'The OpenAPI specification document for the Actor build.',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.object({}), v.description('A standard OpenAPI 3.x JSON document.')),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/builds/:buildId',
    describeRoute({
      tags: ['Actors/Actor builds'],
      summary: 'Get Actor build',
      description:
        'By passing the optional `waitForFinish` parameter the API endpoint will\nsynchronously wait for the build to finish.\nThis is useful to avoid periodic polling when waiting for an Actor build to\nfinish.\n\nThis endpoint does not require the authentication token. Instead, calls are authenticated using a hard-to-guess ID of the build. However,\nif you access the endpoint without the token, certain attributes, such as `usageUsd` and `usageTotalUsd`, will be hidden.\n',
      operationId: 'actors_build_get',
      security: [],
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1actors~1{actorId}~1builds/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/builds/:buildId/abort',
    describeRoute({
      tags: ['Actors/Actor builds'],
      summary: 'Abort Actor build',
      description:
        '**[DEPRECATED]** API endpoints related to build of the Actor were moved\nunder new namespace `actor-builds` ([Manage Actor builds](/api/v2/actor-builds)). Aborts an\nActor build and returns an object that contains all the details about the\nbuild.\n\nOnly builds that are starting or running are aborted. For builds with status\n`FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call does nothing.\n',
      operationId: 'actors_build_abort_post',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1actors~1{actorId}~1builds/post/responses/201/content/application~1json/schema',
              },
              example: {
                data: {
                  id: 'HG7ML7M8z78YcAPEB',
                  actId: 'janedoe~my-actor',
                  userId: 'klmdEpoiojmdEMlk3',
                  startedAt: '2019-11-30T07:34:24.202Z',
                  finishedAt: '2019-12-12T09:30:12.202Z',
                  status: 'ABORTED',
                  meta: { origin: 'WEB', userAgent: 'Mozilla/5.0 (iPad)' },
                  stats: {
                    durationMillis: 1000,
                    runTimeSecs: 5.718,
                    computeUnits: 0.012699444444444444,
                  },
                  options: { useCache: false, memoryMbytes: 1024, diskMbytes: 2048 },
                  usage: { ACTOR_COMPUTE_UNITS: 0.08 },
                  usageTotalUsd: 0.02,
                  usageUsd: { ACTOR_COMPUTE_UNITS: 0.02 },
                  buildNumber: '0.1.1',
                },
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs',
    describeRoute({
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: "Get list of Actor's runs",
      description:
        'Gets the list of runs of a specific Actor. The response is a list of\nobjects, where each object contains basic information about a single Actor run.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 array elements.\n\nBy default, the records are sorted by the `startedAt` field in ascending\norder, therefore you can use pagination to incrementally fetch all records while\nnew ones are still being created. To sort the records in descending order, use\n`desc=1` parameter. You can also filter runs by status ([available\nstatuses](https://docs.apify.com/platform/actors/running/runs-and-builds#lifecycle)).\n',
      operationId: 'actors_runs_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
              ),
              examples: {
                example: {
                  $ref: '#/paths/~1v2~1actor-runs/get/responses/200/content/application~1json/examples/example',
                },
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs',
    describeRoute({
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Run Actor',
      description:
        "Runs an Actor and immediately returns without waiting for the run to finish.\n\nThe POST payload including its `Content-Type` header is passed as `INPUT` to\nthe Actor (usually `application/json`).\n\nThe Actor is started with the default options; you can override them using\nvarious URL query parameters.\n\nThe response is the Run object as returned by the [Get Actor run](/api/v2/actor-run-get) API\nendpoint.\n\nIf you want to wait for the run to finish and receive the actual output of\nthe Actor as the response, please use the [Run Actor synchronously and get key-value store record](/api/v2/actor-run-sync-post)\nor [Run Actor synchronously and get dataset items](/api/v2/actor-run-sync-get-dataset-items-post)\nendpoint instead.\n\nTo fetch the Actor run results that are typically stored in the default\ndataset, you'll need to pass the ID received in the `defaultDatasetId` field\nreceived in the response JSON to the [Get dataset items](/api/v2/dataset-items-get)\nAPI endpoint.\n",
      operationId: 'actors_runs_post',
      responses: {
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example:
                    'https://api.apify.com/v2/actors/zdc3Pyhyz3m8vjDeM/runs/HG7ML7M8z78YcAPEB',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1actor-runs~1{runId}/put/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '402': {
          description:
            'Payment required - the request exceeds a plan limit (Actor memory or concurrent runs), the user does not have enough remaining usage to run a paid Actor, or the dataset is locked because its owner has overdue invoices or has reached their monthly usage limit.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1store/get/responses/400/content/application~1json/schema',
              },
              example: {
                error: {
                  type: 'actor-memory-limit-exceeded',
                  message:
                    'By launching this job you will exceed the memory limit of 8192MB for all your Actor runs and builds (currently used: 8192MB, requested: 1024MB). Please consider an upgrade to a paid plan at https://console.apify.com/billing/subscription to increase your Actor memory limit.',
                },
              },
            },
          },
        },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/run-sync',
    describeRoute({
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Run Actor synchronously and get key-value store record (GET)',
      description:
        "Runs a specific Actor and returns a key-value store record. The response contains the\nrecord stored under the `OUTPUT` key in the run's default key-value store.\nThis is a legacy approach that has been replaced by the Actor\n[output object](https://docs.apify.com/platform/actors/development/actor-definition/output-schema#output-object-definition);\nthe record may not exist, in which case the response contains no data. Use the\n`outputRecordKey` query parameter to return a different record.\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the API endpoint returns a timeout error.\nThe Actor is not passed any input.\n\nBeware that it might be impossible to maintain an idle HTTP connection for a\nlong period of time,\ndue to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Actor asynchronously, use the [Run Actor](/api/v2/actors-runs-post) API endpoint instead.\n",
      operationId: 'actor_runSync_get',
      responses: {
        '201': {
          description: '',
          headers: {},
          content: {
            'application/json': { schema: resolver(v.object({})), example: { foo: 'bar' } },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'query',
      v.partial(
        v.object({ outputRecordKey: v.pipe(v.string(), v.metadata({ examples: ['OUTPUT'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/run-sync',
    describeRoute({
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Run Actor synchronously and get key-value store record',
      description:
        "Runs a specific Actor and returns a key-value store record.\n\nThe POST payload including its `Content-Type` header is passed as `INPUT` to\nthe Actor (usually <code>application/json</code>).\n\nThe response contains the record stored under the `OUTPUT` key in the run's\ndefault key-value store. This is a legacy approach that has been replaced by\nthe Actor [output object](https://docs.apify.com/platform/actors/development/actor-definition/output-schema#output-object-definition);\nActors aren't required to store a record under this key, so the response may\nnot contain any data. Use the `outputRecordKey` query parameter to return a\ndifferent record.\n\nThe Actor is started with the default options; you can override them using\nvarious URL query parameters.\nIf the Actor run exceeds 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds,\nthe HTTP response will have status 408 (Request Timeout).\n\nBeware that it might be impossible to maintain an idle HTTP connection for a\nlong period of time, due to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Actor asynchronously, use the [Run Actor](/api/v2/actors-runs-post) API endpoint instead.\n",
      operationId: 'actor_runSync_post',
      responses: {
        '201': {
          description: '',
          headers: {},
          content: {
            'application/json': { schema: resolver(v.object({})), example: { bar: 'foo' } },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '402': { $ref: '#/paths/~1v2~1actors~1{actorId}~1runs/post/responses/402' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/run-sync-get-dataset-items',
    describeRoute({
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Run Actor synchronously and get dataset items (GET)',
      description:
        'Runs a specific Actor and returns its dataset items.\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the API endpoint returns a timeout error.\nThe Actor is not passed any input.\n\nIt allows to send all possible options in parameters from [Get dataset items](/api/v2/dataset-items-get) API endpoint.\n\nBeware that it might be impossible to maintain an idle HTTP connection for a\nlong period of time,\ndue to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Actor asynchronously, use the [Run Actor](/api/v2/actors-runs-post) API endpoint instead.\n',
      operationId: 'actor_runSyncGetDatasetItems_get',
      responses: {
        '201': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(v.array(v.object({}))),
              example: [{ myValue: 'some value', myOtherValue: 'some other value' }],
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '402': { $ref: '#/paths/~1v2~1actors~1{actorId}~1runs/post/responses/402' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Run Actor synchronously and get dataset items',
      description:
        "Runs a specific Actor and returns its dataset items.\n\nThe POST payload including its `Content-Type` header is passed as `INPUT` to\nthe Actor (usually `application/json`).\nThe HTTP response contains the Actors dataset items, while the format of\nitems depends on specifying dataset items' `format` parameter.\n\nYou can send all the same options in parameters as the [Get dataset items](/api/v2/dataset-items-get) API endpoint.\n\nThe Actor is started with the default options; you can override them using\nURL query parameters.\nIf the Actor run exceeds 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds,\nthe HTTP response will return the 408 status code (Request Timeout).\n\nBeware that it might be impossible to maintain an idle HTTP connection for a\nlong period of time,\ndue to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Actor asynchronously, use the [Run Actor](/api/v2/actors-runs-post) API endpoint instead.\n",
      operationId: 'actor_runSyncGetDatasetItems_post',
      responses: {
        '201': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(v.array(v.object({}))),
              example: [{ myValue: 'some value', myOtherValue: 'some other value' }],
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '402': { $ref: '#/paths/~1v2~1actors~1{actorId}~1runs/post/responses/402' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/validate-input',
    describeRoute({
      tags: ['Actors'],
      summary: 'Validate Actor input',
      description:
        "Validates the JSON payload against the Actor's\n[input schema](https://docs.apify.com/actors/development/actor-definition/input-schema)\ndefined in the specified build.\n\nIf the specified build has no input schema, any input is considered valid.\n",
      operationId: 'actor_validateInput_post',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  valid: v.pipe(
                    v.boolean(),
                    v.description(
                      'Always `true`. The endpoint responds with `200` only when the input\npasses validation. Invalid input returns a `400` error.\n',
                    ),
                  ),
                }),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'query',
      v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['0.1.234'] })) })),
    ),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/:runId/resurrect',
    describeRoute({
      tags: ['Actors/Actor runs'],
      summary: 'Resurrect Actor run',
      description:
        '**[DEPRECATED]** API endpoints related to run of the Actor were moved under\nnew namespace `actor-runs`\n([Manage Actor runs](/api/v2/actor-runs)). Resurrects a finished\nActor run and returns an object that contains all the details about the\nresurrected run.\n\nOnly finished runs, i.e. runs with status `SUCCEEDED`, `FAILED`, `ABORTED`\nand `TIMED-OUT` can be resurrected.\nRun status will be updated to RUNNING and its container will be restarted\nwith the same storages\n(the same behaviour as when the run gets migrated to the new server).\n\nFor more information, see the [Actor\ndocs](https://docs.apify.com/platform/actors/running/runs-and-builds#resurrect-a-finished-run).\n',
      operationId: 'actor_run_resurrect_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last',
    describeRoute({
      tags: ['Actors/Actor runs', 'Actor Runtime API/Actor runs'],
      summary: "Get Actor's last run",
      description:
        "This is not a single endpoint, but an entire group of endpoints that lets you to\nretrieve and manage the last run of given Actor or any of its default storages.\nAll the endpoints require an authentication token.\n\nThe base path represents the last Actor run object is:\n\n`/v2/actors/{actorId}/runs/last{?token,status,origin}`\n\nUsing the `status` query parameter you can ensure to only get a run with a certain status\n(e.g. `status=SUCCEEDED`). Similarly, the `origin` query parameter filters runs by the means\nby which they were started (e.g. `origin=API`). The output of this endpoint and other query\nparameters are the same as in the [Get Actor run](/api/v2/actor-run-get) endpoint.\n\n##### Convenience endpoints for last Actor run\n\n* [Last Actor run's default dataset](/api/v2/last-actor-runs-default-dataset)\n\n* [Last Actor run's default key-value store](/api/v2/last-actor-runs-default-key-value-store)\n\n* [Last Actor run's default request queue](/api/v2/last-actor-runs-default-request-queue)\n\n* [Last Actor run's log](/api/v2/last-actor-runs-log)\n",
      operationId: 'actor_runs_last_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1actor-runs~1{runId}/put/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
  .get(
    '/v2/actors/:actorId/runs/last/dataset',
    describeRoute({
      tags: ["Last Actor run's default dataset", 'Actor Runtime API/Datasets'],
      summary: "Get the default dataset of an Actor's last run",
      description:
        "Returns the default dataset associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultDatasetId` and then using the\n[Get dataset](/api/v2/dataset-get) endpoint.\n",
      operationId: 'actor_runs_last_dataset_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId/runs/last/dataset',
    describeRoute({
      summary: "Update the default dataset of an Actor's last run",
      description:
        "Updates the default dataset associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultDatasetId` and then using the\n[Update dataset](/api/v2/dataset-put) endpoint.\n",
      operationId: 'actor_runs_last_dataset_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actors/:actorId/runs/last/dataset',
    describeRoute({
      summary: "Delete the default dataset of an Actor's last run",
      description:
        "Deletes the default dataset associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultDatasetId` and then using the\n[Delete dataset](/api/v2/dataset-delete) endpoint.\n",
      operationId: 'actor_runs_last_dataset_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last/dataset/items',
    describeRoute({
      summary: "Get the default dataset items from an Actor's last run",
      description:
        "Returns data stored in the default dataset of the last Actor run in the desired format.\n\nThis endpoint is a shortcut that resolves the last run's `defaultDatasetId` and proxies to the\n[Get dataset items](/api/v2/dataset-items-get) endpoint.\n",
      operationId: 'actor_runs_last_dataset_items_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/last/dataset/items',
    describeRoute({
      summary: "Store items in the default dataset of an Actor's last run",
      description:
        "Appends an item or an array of items to the end of the last Actor run's default dataset.\n\nThis endpoint is a shortcut that resolves the last run's `defaultDatasetId` and proxies to the\n[Store items in dataset](/api/v2/dataset-items-post) endpoint.\n\nTo save bandwidth and speed up your upload, you can send the request payload compressed and set the `Content-Encoding` header accordingly.\n\nBelow is a list of supported `Content-Encoding` types.\n\n* Brotli: `Content-Encoding: br`\n* Gzip: `Content-Encoding: gzip`\n* Zstandard: `Content-Encoding: zstd`\n* Deflate: `Content-Encoding: deflate`\n",
      operationId: 'actor_runs_last_dataset_items_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last/dataset/statistics',
    describeRoute({
      tags: ["Last Actor run's default dataset", 'Actor Runtime API/Datasets'],
      summary: "Get the default dataset statistics for an Actor's last run",
      description:
        "Returns statistics for the last Actor run's default dataset.\n\nThis endpoint is a shortcut that resolves the last run's `defaultDatasetId` and proxies to the\n[Get dataset statistics](/api/v2/dataset-statistics-get) endpoint.\n",
      operationId: 'actor_runs_last_dataset_statistics_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last/key-value-store',
    describeRoute({
      tags: ["Last Actor run's default key-value store", 'Actor Runtime API/Key-value stores'],
      summary: "Get the default key-value store of an Actor's last run",
      description:
        "Gets an object that contains all the details about the default key-value store associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Get key-value store](/api/v2/key-value-store-get) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId/runs/last/key-value-store',
    describeRoute({
      summary: "Update the default key-value store of an Actor's last run",
      description:
        "Updates the last Actor run key-value store's name and general resource access level using a value specified by a JSON object\npassed in the PUT payload.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Update key-value store](/api/v2/key-value-store-put) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actors/:actorId/runs/last/key-value-store',
    describeRoute({
      summary: "Delete the default key-value store of an Actor's last run",
      description:
        "Deletes the last Actor run key-value store.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store](/api/v2/key-value-store-delete) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last/key-value-store/keys',
    describeRoute({
      summary: "Get list of keys in the default key-value store of an Actor's last run",
      description:
        "Returns a list of keys for the default key-value store of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Get list of key-value store keys](/api/v2/key-value-store-keys-get) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_keys_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last/key-value-store/records',
    describeRoute({
      summary: "Download records from the default key-value store of an Actor's last run",
      description:
        "Downloads all records from the default key-value store of the last Actor run as a ZIP archive.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Download key-value store records](/api/v2/key-value-store-records-get) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_records_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey',
    describeRoute({
      summary: "Get record from the default key-value store of an Actor's last run",
      description:
        "Gets a value stored under a specific key in the default key-value store of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Get key-value store record](/api/v2/key-value-store-record-get) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_record_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey',
    describeRoute({
      summary: "Set record in the default key-value store of an Actor's last run",
      description:
        "Stores a value under a specific key in the default key-value store of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record](/api/v2/key-value-store-record-put) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_record_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey',
    describeRoute({
      summary: "Set record in the default key-value store of an Actor's last run (POST)",
      description:
        "Stores a value under a specific key in the default key-value store of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record (POST)](/api/v2/key-value-store-record-post) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_record_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actors/:actorId/runs/last/key-value-store/records/:recordKey',
    describeRoute({
      summary: "Delete record from the default key-value store of an Actor's last run",
      description:
        "Removes a record specified by a key from the default key-value store of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store record](/api/v2/key-value-store-record-delete) endpoint.\n",
      operationId: 'actor_runs_last_keyValueStore_record_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last/request-queue',
    describeRoute({
      tags: ["Last Actor run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get the default request queue of an Actor's last run",
      description:
        "Returns the default request queue associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Get request queue](/api/v2/request-queue-get) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId/runs/last/request-queue',
    describeRoute({
      summary: "Update the default request queue of an Actor's last run",
      description:
        "Updates the default request queue associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Update request queue](/api/v2/request-queue-put) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actors/:actorId/runs/last/request-queue',
    describeRoute({
      summary: "Delete the default request queue of an Actor's last run",
      description:
        "Deletes the default request queue associated with the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Delete request queue](/api/v2/request-queue-delete) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last/request-queue/requests',
    describeRoute({
      summary: "List requests in the default request queue of an Actor's last run",
      description:
        "Returns a list of requests from the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[List requests in request queue](/api/v2/request-queue-requests-get) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_requests_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/last/request-queue/requests',
    describeRoute({
      summary: "Add request to the default request queue of an Actor's last run",
      description:
        "Adds a request to the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Add request to request queue](/api/v2/request-queue-requests-post) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_requests_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/last/request-queue/requests/batch',
    describeRoute({
      tags: ["Last Actor run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Batch add requests to the default request queue of an Actor's last run",
      description:
        "Adds requests to the default request queue of the last Actor run in batch.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Batch add requests to request queue](/api/v2/request-queue-requests-batch-post) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_requests_batch_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actors/:actorId/runs/last/request-queue/requests/batch',
    describeRoute({
      summary: "Batch delete requests from the default request queue of an Actor's last run",
      description:
        "Batch-deletes requests from the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Batch delete requests from request queue](/api/v2/request-queue-requests-batch-delete) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_requests_batch_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/last/request-queue/requests/unlock',
    describeRoute({
      summary: "Unlock requests in the default request queue of an Actor's last run",
      description:
        "Unlocks requests in the default request queue of the last Actor run that are currently locked by the client.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Unlock requests in request queue](/api/v2/request-queue-requests-unlock-post) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_requests_unlock_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last/request-queue/requests/:requestId',
    describeRoute({
      tags: ["Last Actor run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get request from the default request queue of an Actor's last run",
      description:
        "Returns a request from the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Get request from request queue](/api/v2/request-queue-request-get) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_request_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId/runs/last/request-queue/requests/:requestId',
    describeRoute({
      tags: ["Last Actor run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Update request in the default request queue of an Actor's last run",
      description:
        "Updates a request in the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Update request in request queue](/api/v2/request-queue-request-put) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_request_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actors/:actorId/runs/last/request-queue/requests/:requestId',
    describeRoute({
      summary: "Delete request from the default request queue of an Actor's last run",
      description:
        "Deletes a request from the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Delete request from request queue](/api/v2/request-queue-request-delete) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_request_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actors/:actorId/runs/last/request-queue/requests/:requestId/lock',
    describeRoute({
      summary: "Prolong lock on request in the default request queue of an Actor's last run",
      description:
        "Prolongs a request lock in the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Prolong lock on request in request queue](/api/v2/request-queue-request-lock-put) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_request_lock_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actors/:actorId/runs/last/request-queue/requests/:requestId/lock',
    describeRoute({
      summary: "Delete lock on request in the default request queue of an Actor's last run",
      description:
        "Deletes a request lock in the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Delete lock on request in request queue](/api/v2/request-queue-request-lock-delete) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_request_lock_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last/request-queue/head',
    describeRoute({
      summary: "Get the default request queue head for an Actor's last run",
      description:
        "Returns the given number of first requests from the default request queue of the last Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Get request queue head](/api/v2/request-queue-head-get) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_head_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/last/request-queue/head/lock',
    describeRoute({
      tags: ["Last Actor run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get and lock the default request queue head for an Actor's last run",
      description:
        "Returns the given number of first requests from the default request queue of the last Actor run\nand locks them for the given time.\n\nThis endpoint is a shortcut for getting the last run's `defaultRequestQueueId` and then using the\n[Get and lock request queue head](/api/v2/request-queue-head-lock-post) endpoint.\n",
      operationId: 'actor_runs_last_requestQueue_head_lock_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/last/log',
    describeRoute({
      tags: ["Last Actor run's log", 'Actor Runtime API/Actor runs'],
      summary: "Get log of an Actor's last run",
      description:
        "Retrieves last Actor run's logs.\n\nThis endpoint is a shortcut for getting last Actor run's log. Same as [Get Actor build or run log](/api/v2/log-get) endpoint.\n",
      operationId: 'actor_runs_last_log_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/last/abort',
    describeRoute({
      tags: ["Last Actor run's abort", 'Actor Runtime API/Actor runs'],
      summary: "Abort Actor's last run",
      description:
        "Aborts the last run of the specified Actor and returns an object that\ncontains all the details about the run.\n\nThis endpoint is a shortcut for [Abort Actor run](/api/v2/actor-run-abort-post)\non the Actor's last run. Only runs that are starting or running are aborted.\nFor runs with status `FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call\ndoes nothing.\n",
      operationId: 'actor_runs_last_abort_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/last/metamorph',
    describeRoute({
      tags: ["Last Actor run's metamorph"],
      summary: "Metamorph Actor's last run",
      description:
        "Transforms the last run of the specified Actor into a run of another Actor with\na new input.\n\nThis endpoint is a shortcut for [Metamorph Actor run](/api/v2/actor-run-metamorph-post)\non the Actor's last run.\n",
      operationId: 'actor_runs_last_metamorph_post',
    }),
    validator(
      'query',
      v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['beta'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/last/reboot',
    describeRoute({
      tags: ["Last Actor run's reboot", 'Actor Runtime API/Actor runs'],
      summary: "Reboot Actor's last run",
      description:
        "Reboots the last run of the specified Actor and returns an object that\ncontains all the details about the rebooted run.\n\nThis endpoint is a shortcut for [Reboot Actor run](/api/v2/actor-run-reboot-post)\non the Actor's last run. Only runs with status `RUNNING` can be rebooted. The run's\ncontainer will be restarted, so any data not persisted in the key-value store, dataset,\nor request queue will be lost.\n",
      operationId: 'actor_runs_last_reboot_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actors/:actorId/runs/:runId',
    describeRoute({
      tags: ['Actors/Actor runs'],
      summary: 'Get Actor run',
      description:
        '**[DEPRECATED]** API endpoints related to run of the Actor were moved under\nnew namespace `actor-runs`\n([Manage Actor runs](/api/v2/actor-runs)).\n\nGets an object that contains all the details about a specific run of an Actor.\n\nBy passing the optional `waitForFinish` parameter the API endpoint will\nsynchronously wait for the run to finish.\nThis is useful to avoid periodic polling when waiting for Actor run to\ncomplete.\n\nThis endpoint does not require the authentication token. Instead, calls are authenticated using a hard-to-guess ID of the run. However,\nif you access the endpoint without the token, certain attributes, such as `usageUsd` and `usageTotalUsd`, will be hidden.\n',
      operationId: 'actors_run_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1actor-runs~1{runId}/put/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/:runId/abort',
    describeRoute({
      tags: ['Actors/Actor runs'],
      summary: 'Abort Actor run',
      description:
        '**[DEPRECATED]** API endpoints related to run of the Actor were moved under\nnew namespace `actor-runs`\n([Manage Actor runs](/api/v2/actor-runs)). Aborts an Actor run and\nreturns an object that contains all the details about the run.\n\nOnly runs that are starting or running are aborted. For runs with status\n`FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call does nothing.\n',
      operationId: 'actors_run_abort_post',
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actors/:actorId/runs/:runId/metamorph',
    describeRoute({
      tags: ['Actors/Actor runs'],
      summary: 'Metamorph Actor run',
      description:
        '**[DEPRECATED]** API endpoints related to run of the Actor were moved under\nnew namespace `actor-runs`\n([Manage Actor runs](/api/v2/actor-runs)). Transforms an Actor run\ninto a run of another Actor with a new input.\n\nThis is useful if you want to use another Actor to finish the work\nof your current Actor run, without the need to create a completely new run\nand waiting for its finish.\nFor the users of your Actors, the metamorph operation is transparent, they\nwill just see your Actor got the work done.\n\nThere is a limit on how many times you can metamorph a single run. You can\ncheck the limit in [the Actor runtime limits](https://docs.apify.com/platform/limits#actor-limits).\n\nInternally, the system stops the Docker container corresponding to the Actor\nrun and starts a new container using a different Docker image.\nAll the default storages are preserved and the new input is stored under the\n`INPUT-METAMORPH-1` key in the same default key-value store.\n\nFor more information, see the [Actor docs](https://docs.apify.com/platform/actors/development/programming-interface/metamorph).\n',
      operationId: 'actors_run_metamorph_post',
      deprecated: true,
    }),
    validator(
      'query',
      v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['beta'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Get list of Actor tasks',
      description:
        'Gets the complete list of tasks that a user has created or used.\n\nThe response is a list of objects in which each object contains essential\ninformation about a single task.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters,\nand it does not return more than a 1000 records.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder; therefore you can use pagination to incrementally fetch all tasks while new\nones are still being created. To sort the records in descending order, use\nthe `desc=1` parameter.\n',
      operationId: 'actorTasks_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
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
                          userId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] }),
                          ),
                          actId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['asADASadYvn4mBZmm'] }),
                          ),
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
              ),
              example: {
                data: {
                  total: 2,
                  offset: 0,
                  limit: 1000,
                  desc: false,
                  count: 2,
                  items: [
                    {
                      id: 'zdc3Pyhyz3m8vjDeM',
                      userId: 'wRsJZtadYvn4mBZmm',
                      actId: 'asADASadYvn4mBZmm',
                      actName: 'my-actor',
                      name: 'my-task',
                      username: 'janedoe',
                      actUsername: 'janedoe',
                      createdAt: '2018-10-26T07:23:14.855Z',
                      modifiedAt: '2018-10-26T13:30:49.578Z',
                      stats: { totalRuns: 15 },
                    },
                    {
                      id: 'aWE3asdas3m8vjDeM',
                      userId: 'wRsJZtadYvn4mBZmm',
                      actId: 'asADASadYvn4mBZmm',
                      actName: 'my-actor',
                      actUsername: 'janedoe',
                      name: 'my-task-2',
                      username: 'janedoe',
                      createdAt: '2018-10-26T07:23:14.855Z',
                      modifiedAt: '2018-10-26T13:30:49.578Z',
                      stats: { totalRuns: 4 },
                    },
                  ],
                },
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Create Actor task',
      description:
        "Create a new task with settings specified by the object passed as JSON in\nthe POST payload.\n\nThe response is the full task object as returned by the\n[Get Actor task](/api/v2/actor-task-get) endpoint.\n\nThe request needs to specify the `Content-Type: application/json` HTTP header!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\n",
      operationId: 'actorTasks_post',
      responses: {
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example: 'https://api.apify.com/v2/actor-tasks/zdc3Pyhyz3m8vjDeM',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '409': { $ref: '#/paths/~1v2~1actors/post/responses/409' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Get Actor task',
      description: 'Get an object that contains all the details about a task.',
      operationId: 'actorTask_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                            totalRuns: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [15] }),
                            ),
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
                                v.metadata({
                                  examples: ['2025-06-16T09:20:45.777Z'],
                                  readOnly: true,
                                }),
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
                                v.description(
                                  'Names of the dataset fields highlighted on the public task page.',
                                ),
                              ),
                              faq: v.pipe(
                                v.nullable(
                                  v.array(v.object({ question: v.string(), answer: v.string() })),
                                ),
                                v.description(
                                  'Frequently asked questions displayed on the public task page.',
                                ),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ actorTaskId: v.pipe(v.string(), v.metadata({ examples: ['janedoe~my-task'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Update Actor task',
      description:
        "Update settings of a task using values specified by an object passed as JSON\nin the POST payload.\n\nIf the object does not define a specific property, its value is not updated.\n\nThe `publicConfig` field carries the display configuration of the task's public\nlanding page, and `isPublic` publishes or unpublishes the task itself. Both require\nwrite permission to the task's Actor.\n\nTo publish a task, its Actor must be public and both `publicConfig.inputSchemaFields` and\n`publicConfig.datasetView` must be set. Note that an Actor can have up to 10 published tasks\nand your account up to 100.\nIf the task doesn't meet all these conditions, the request fails and no fields are updated,\nincluding those unrelated to publishing.\n\nPublishing lists the task among the Actor's examples and makes its input public, so anyone\ncan view and copy it. The landing page itself is shown only while `publicConfig` still\nvalidates against the Actor's current build, so a new build can stop the page from being\noffered while the task stays published and copyable.\n\nThe response is the full task object as returned by the\n[Get Actor task](/api/v2/actor-task-get) endpoint.\n\nThe request needs to specify the `Content-Type: application/json` HTTP\nheader!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\n",
      operationId: 'actorTask_put',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.lazy(
                    () =>
                      Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
                  ),
                }),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '409': { $ref: '#/paths/~1v2~1actors/post/responses/409' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
  .delete(
    '/v2/actor-tasks/:actorTaskId',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Delete Actor task',
      description: 'Delete the task specified through the `actorTaskId` parameter.',
      operationId: 'actorTask_delete',
      responses: {
        '204': {
          description: '',
          headers: {},
          content: { 'application/json': { schema: resolver(v.object({})), example: {} } },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/input',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Get Actor task input',
      description: 'Returns the input of a given task.',
      operationId: 'actorTask_input_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(v.object({})),
              example: { myField1: 'some-value', myField2: 'another-value', myField3: 1 },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/input',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Update Actor task input',
      description:
        "Updates the input of a task using values specified by an object passed as\nJSON in the PUT payload.\n\nIf the object does not define a specific property, its value is not updated.\n\nThe response is the full task input as returned by the\n[Get Actor task input](/api/v2/actor-task-input-get) endpoint.\n\nThe request needs to specify the `Content-Type: application/json` HTTP\nheader!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n",
      operationId: 'actorTask_input_put',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(v.object({})),
              example: { myField1: 'some-value', myField2: 'updated-value', myField3: 1 },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/webhooks',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: "Get list of Actor task's webhooks",
      description:
        'Gets the list of webhooks of a specific Actor task. The response is a JSON\nwith the list of objects, where each object contains basic information about a single webhook.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder, to sort the records in descending order, use the `desc=1` parameter.\n',
      operationId: 'actorTask_webhooks_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                          userId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] }),
                          ),
                          isAdHoc: v.optional(
                            v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
                          ),
                          isEnabled: v.optional(
                            v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                          ),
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
                            v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['Notify on failure'] }),
                            ),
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
                                  channelId: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['C01234ABCDE'] }),
                                  ),
                                  messageTemplate: v.pipe(
                                    v.string(),
                                    v.metadata({
                                      examples: ['Actor run {{resource.id}} finished.'],
                                    }),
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
                                  subject: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['Actor run finished'] }),
                                  ),
                                  body: v.pipe(
                                    v.string(),
                                    v.metadata({
                                      examples: ['Actor run {{resource.id}} finished.'],
                                    }),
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
                                  filename: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['results'] }),
                                  ),
                                  format: v.pipe(
                                    v.nullable(v.string()),
                                    v.metadata({ examples: ['json'] }),
                                  ),
                                  transformation: v.pipe(
                                    v.partial(
                                      v.object({
                                        fields: v.pipe(
                                          v.array(v.string()),
                                          v.metadata({ examples: [['title', 'url']] }),
                                        ),
                                        omit: v.pipe(
                                          v.array(v.string()),
                                          v.metadata({ examples: [['html']] }),
                                        ),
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
                                  repository: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['apify/apify-docs'] }),
                                  ),
                                  title: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['Actor run failed'] }),
                                  ),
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
              ),
              example: {
                data: {
                  total: 2,
                  offset: 0,
                  limit: 1000,
                  desc: false,
                  count: 2,
                  items: [
                    {
                      id: 'YiKoxjkaS9gjGTqhF',
                      createdAt: '2019-12-12T07:34:14.202Z',
                      modifiedAt: '2019-12-13T08:36:13.202Z',
                      userId: 'wRsJZtadYvn4mBZmm',
                      isAdHoc: false,
                      shouldInterpolateStrings: false,
                      eventTypes: ['ACTOR.RUN.SUCCEEDED'],
                      condition: {
                        actorId: 'hksJZtadYvn4mBuin',
                        actorTaskId: 'asdLZtadYvn4mBZmm',
                        actorRunId: 'hgdKZtadYvn4mBpoi',
                      },
                      ignoreSslErrors: false,
                      doNotRetry: false,
                      requestUrl: 'http://example.com/',
                      payloadTemplate: '{\\n \\"userId\\": {{userId}}...',
                      headersTemplate: '{\\n \\"Authorization\\": Bearer...',
                      description: 'this is webhook description',
                      lastDispatch: { status: 'SUCCEEDED', finishedAt: '2019-12-13T08:36:13.202Z' },
                      stats: { totalDispatches: 1 },
                    },
                    {
                      id: 'YiKoxjkaS9gjGTqhF',
                      createdAt: '2019-12-12T07:34:14.202Z',
                      modifiedAt: '2019-12-13T08:36:13.202Z',
                      userId: 'wRsJZtadYvn4mBZmm',
                      isAdHoc: false,
                      shouldInterpolateStrings: false,
                      eventTypes: ['ACTOR.RUN.SUCCEEDED'],
                      condition: {
                        actorId: 'hksJZtadYvn4mBuin',
                        actorTaskId: 'asdLZtadYvn4mBZmm',
                        actorRunId: 'hgdKZtadYvn4mBpoi',
                      },
                      ignoreSslErrors: false,
                      doNotRetry: false,
                      requestUrl: 'http://example.com/',
                      payloadTemplate: '{\\n \\"userId\\": {{userId}}...',
                      headersTemplate: '{\\n \\"Authorization\\": Bearer...',
                      description: 'this is webhook description',
                      lastDispatch: { status: 'SUCCEEDED', finishedAt: '2019-12-13T08:36:13.202Z' },
                      stats: { totalDispatches: 1 },
                    },
                  ],
                },
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: "Get list of Actor task's runs",
      description:
        'Get a list of runs of a specific task. The response is a list of objects,\nwhere each object contains essential information about a single task run.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters,\nand it does not return more than a 1000 array elements.\n\nBy default, the records are sorted by the `startedAt` field in ascending\norder; therefore you can use pagination to incrementally fetch all records while\nnew ones are still being created. To sort the records in descending order, use\nthe `desc=1` parameter. You can also filter runs by status ([available\nstatuses](https://docs.apify.com/platform/actors/running/runs-and-builds#lifecycle)).\n',
      operationId: 'actorTask_runs_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                          actId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['HDSasDasz78YcAPEB'] }),
                          ),
                          userId: v.optional(
                            v.pipe(v.string(), v.metadata({ examples: ['7sT5jcggjjA9fNcxF'] })),
                          ),
                          actorTaskId: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['KJHSKHausidyaJKHs'] }),
                            ),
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
                          buildId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] }),
                          ),
                          buildNumber: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
                                ),
                              ),
                              v.metadata({ examples: ['0.0.2'] }),
                            ),
                          ),
                          buildNumberInt: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [10000] }),
                            ),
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
                          defaultDatasetId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['3ZojQDdFTsyE7Moy4'] }),
                          ),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Run Actor task',
      description:
        "Runs an Actor task and immediately returns without waiting for the run to\nfinish.\n\nOptionally, you can override the Actor input configuration by passing a JSON\nobject as the POST payload and setting the `Content-Type: application/json` HTTP header.\n\nNote that if the object in the POST payload does not define a particular\ninput property, the Actor run uses the default value defined by the task (or Actor's input\nschema if not defined by the task).\n\nThe response is the Actor Run object as returned by the [Get Actor run](/api/v2/actor-run-get) endpoint.\n\nIf you want to wait for the run to finish and receive the actual output of\nthe Actor run as the response, use the [Run Actor task synchronously and get key-value store record](/api/v2/actor-task-run-sync-post)\nor [Run Actor task synchronously and get dataset items](/api/v2/actor-task-run-sync-get-dataset-items-post)\nendpoint instead.\n\nTo fetch the Actor run results that are typically stored in the default\ndataset, you'll need to pass the ID received in the `defaultDatasetId` field\nreceived in the response JSON to the\n[Get dataset items](/api/v2/dataset-items-get) API endpoint.\n",
      operationId: 'actorTask_runs_post',
      responses: {
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example:
                    'https://api.apify.com/v2/actor-tasks/zdc3Pyhyz3m8vjDeM/runs/HG7ML7M8z78YcAPEB',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                          v.description(
                            'ID of the Actor task, if the run was started from a task.',
                          ),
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
                            memAvgBytes: v.pipe(
                              v.number(),
                              v.metadata({ examples: [267874071.9] }),
                            ),
                            memMaxBytes: v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(0)),
                              v.metadata({ examples: [404713472] }),
                            ),
                            memCurrentBytes: v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(0)),
                              v.metadata({ examples: [0] }),
                            ),
                            cpuAvgUsage: v.pipe(
                              v.number(),
                              v.metadata({ examples: [33.7532101107538] }),
                            ),
                            cpuMaxUsage: v.pipe(
                              v.number(),
                              v.metadata({ examples: [169.650735534941] }),
                            ),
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
                            examples: [
                              { 'actor-start': 1, 'page-crawled': 150, 'data-extracted': 75 },
                            ],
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
                              v.description(
                                'Cost of a single pay-per-event event type charged during the run.',
                              ),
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
                          v.description(
                            'Present only when the run was started by a third-party integration.',
                          ),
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
                          v.metadata({
                            examples: ['https://console.apify.com/view/runs/HG7ML7M8z78YcAPEB'],
                          }),
                        ),
                      ),
                      output: v.optional(
                        v.pipe(
                          v.record(v.string(), v.pipe(v.string(), v.url())),
                          v.description(
                            'Output links of the run, generated from the output schema of the Actor build. Present only if the build defines an output schema.',
                          ),
                          v.metadata({
                            examples: [
                              {
                                results:
                                  'https://api.apify.com/v2/datasets/wmKPijuyDnPZAPRMk/items',
                              },
                            ],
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
                              v.description(
                                'Whether to automatically restart the run if it fails.',
                              ),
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
                            v.pipe(
                              v.nullable(v.pipe(v.number(), v.minValue(0))),
                              v.metadata({ examples: [5] }),
                            ),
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
                                        ['default'].includes(key) ||
                                        v.safeParse(v.string(), value).success,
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
                                        v.description(
                                          'ID of the default key-value store for this run.',
                                        ),
                                        v.metadata({ examples: ['eJNzqsbPiopwJcgGQ'] }),
                                      ),
                                    }),
                                  ),
                                  v.check((input) =>
                                    Object.entries(input).every(
                                      ([key, value]) =>
                                        ['default'].includes(key) ||
                                        v.safeParse(v.string(), value).success,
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
                                        v.description(
                                          'ID of the default request queue for this run.',
                                        ),
                                        v.metadata({ examples: ['FL35cSF7jrxr3BY39'] }),
                                      ),
                                    }),
                                  ),
                                  v.check((input) =>
                                    Object.entries(input).every(
                                      ([key, value]) =>
                                        ['default'].includes(key) ||
                                        v.safeParse(v.string(), value).success,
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
                              v.regex(
                                /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
                              ),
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
                          v.description(
                            "Whether the container's HTTP server is ready to accept requests.",
                          ),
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
                                  PROXY_SERPS: v.pipe(
                                    v.nullable(v.number()),
                                    v.metadata({ examples: [0.003] }),
                                  ),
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
                                    v.description(
                                      'ID of the Actor that the run was metamorphed to.',
                                    ),
                                    v.metadata({ examples: ['nspoEjklmnsF2oosD'] }),
                                  ),
                                  buildId: v.pipe(
                                    v.string(),
                                    v.description(
                                      'ID of the build used for the metamorphed Actor.',
                                    ),
                                    v.metadata({ examples: ['ME6oKecqy5kXDS4KQ'] }),
                                  ),
                                  inputKey: v.optional(
                                    v.pipe(
                                      v.nullable(v.string()),
                                      v.description(
                                        'Key of the input record in the key-value store.',
                                      ),
                                      v.metadata({ examples: ['INPUT-METAMORPH-1'] }),
                                    ),
                                  ),
                                  buildTags: v.optional(
                                    v.pipe(
                                      v.array(v.string()),
                                      v.description(
                                        'Build tags of the build used for the metamorphed Actor.',
                                      ),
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
                          v.description(
                            'Indicates which party covers platform usage costs for this run.',
                          ),
                          v.metadata({ examples: ['USER'] }),
                        ),
                      ),
                    }),
                    v.description('Represents an Actor run and its associated data.'),
                  ),
                }),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '402': { $ref: '#/paths/~1v2~1actors~1{actorId}~1runs/post/responses/402' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/run-sync',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Run Actor task synchronously and get key-value store record (GET)',
      description:
        "Runs an Actor task and synchronously returns a key-value store record.\n\nThe response contains the record stored under the `OUTPUT` key in the run's\ndefault key-value store. This is a legacy approach that has been replaced by\nthe Actor [output object](https://docs.apify.com/platform/actors/development/actor-definition/output-schema#output-object-definition);\nActors aren't required to store a record under this key, so the response may\nnot contain any data. Use the `outputRecordKey` query parameter to return a\ndifferent record.\n\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the HTTP request fails with a timeout error (this won't abort\nthe run itself).\n\nBeware that it might be impossible to maintain an idle HTTP connection for\nan extended period, due to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\n\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Task asynchronously, use the\n[Run Actor task](/api/v2/actor-task-runs-post)\nendpoint instead.\n",
      operationId: 'actorTask_runSync_get',
      responses: {
        '201': {
          description: '',
          headers: {},
          content: {
            'application/json': { schema: resolver(v.object({})), example: { bar: 'foo' } },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/run-sync',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Run Actor task synchronously and get key-value store record',
      description:
        "Runs an Actor task and synchronously returns a key-value store record.\n\nThe response contains the record stored under the `OUTPUT` key in the run's\ndefault key-value store. This is a legacy approach that has been replaced by\nthe Actor [output object](https://docs.apify.com/platform/actors/development/actor-definition/output-schema#output-object-definition);\nActors aren't required to store a record under this key, so the response may\nnot contain any data. Use the `outputRecordKey` query parameter to return a\ndifferent record.\n\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the HTTP request fails with a timeout error (this won't abort\nthe run itself).\n\nOptionally, you can override the Actor input configuration by passing a JSON\nobject as the POST payload and setting the `Content-Type: application/json` HTTP header.\n\nNote that if the object in the POST payload does not define a particular\ninput property, the Actor run uses the default value defined by the task (or Actor's input\nschema if not defined by the task).\n\nBeware that it might be impossible to maintain an idle HTTP connection for\nan extended period, due to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\n\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nInput fields from Actor task configuration can be overloaded with values\npassed as the POST payload.\n\nJust make sure to specify `Content-Type` header to be `application/json` and\ninput to be an object.\n\nTo run the task asynchronously, use the [Run Actor task](/api/v2/actor-task-runs-post) API endpoint instead.\n",
      operationId: 'actorTask_runSync_post',
      responses: {
        '201': {
          description: '',
          headers: {},
          content: {
            'application/json': { schema: resolver(v.object({})), example: { bar: 'foo' } },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '402': { $ref: '#/paths/~1v2~1actors~1{actorId}~1runs/post/responses/402' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Run Actor task synchronously and get dataset items (GET)',
      description:
        "Run a specific task and return its dataset items.\n\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the HTTP request fails with a timeout error (this won't abort\nthe run itself).\n\nYou can send all the same options in parameters as the [Get dataset items](/api/v2/dataset-items-get) API endpoint.\n\nBeware that it might be impossible to maintain an idle HTTP connection for\nan extended period, due to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\n\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nTo run the Task asynchronously, use the [Run Actor task](/api/v2/actor-task-runs-post) endpoint\ninstead.\n",
      operationId: 'actorTask_runSyncGetDatasetItems_get',
      responses: {
        '201': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '402': { $ref: '#/paths/~1v2~1actors~1{actorId}~1runs/post/responses/402' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/run-sync-get-dataset-items',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Run Actor task synchronously and get dataset items',
      description:
        "Runs an Actor task and synchronously returns its dataset items.\n\nThe run must finish in 300<!-- MAX_ACTOR_JOB_SYNC_WAIT_SECS --> seconds\notherwise the HTTP request fails with a timeout error (this won't abort\nthe run itself).\n\nOptionally, you can override the Actor input configuration by passing a JSON\nobject as the POST payload and setting the `Content-Type: application/json` HTTP header.\n\nNote that if the object in the POST payload does not define a particular\ninput property, the Actor run uses the default value defined by the task (or the Actor's\ninput schema if not defined by the task).\n\nYou can send all the same options in parameters as the [Get dataset items](/api/v2/dataset-items-get) API endpoint.\n\nBeware that it might be impossible to maintain an idle HTTP connection for\nan extended period, due to client timeout or network conditions. Make sure your HTTP client is\nconfigured to have a long enough connection timeout.\n\nIf the connection breaks, you will not receive any information about the run\nand its status.\n\nInput fields from Actor task configuration can be overloaded with values\npassed as the POST payload.\n\nJust make sure to specify the `Content-Type` header as `application/json`\nand that the input is an object.\n\nTo run the task asynchronously, use the [Run Actor task](/api/v2/actor-task-runs-post) API endpoint instead.\n",
      operationId: 'actorTask_runSyncGetDatasetItems_post',
      responses: {
        '201': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '402': { $ref: '#/paths/~1v2~1actors~1{actorId}~1runs/post/responses/402' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last',
    describeRoute({
      tags: ['Actor tasks', 'Actor Runtime API/Actor tasks'],
      summary: 'Get last run of an Actor task',
      description:
        "This is not a single endpoint, but an entire group of endpoints that lets you to\nretrieve and manage the last run of given actor task or any of its default storages.\nAll the endpoints require an authentication token.\n\nThe base path represents the last actor task run object is:\n\n`/v2/actor-tasks/{actorTaskId}/runs/last{?token,status,origin}`\n\nUsing the `status` query parameter you can ensure to only get a run with a certain status\n(e.g. `status=SUCCEEDED`). Similarly, the `origin` query parameter filters runs by the means\nby which they were started (e.g. `origin=API`). The output of this endpoint and other query\nparameters are the same as in the [Get Actor run](/api/v2/actor-run-get) endpoint.\n\n##### Convenience endpoints for last Actor task run\n\n* [Last Actor task run's default dataset](/api/v2/last-actor-task-runs-default-dataset)\n\n* [Last Actor task run's default key-value store](/api/v2/last-actor-task-runs-default-key-value-store)\n\n* [Last Actor task run's default request queue](/api/v2/last-actor-task-runs-default-request-queue)\n\n* [Last Actor task run's log](/api/v2/last-actor-task-runs-log)\n",
      operationId: 'actorTask_runs_last_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.lazy(
                    () =>
                      Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
                  ),
                }),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/log',
    describeRoute({
      tags: ["Last Actor task run's log", 'Actor Runtime API/Actor tasks'],
      summary: "Get log of an Actor task's last run",
      description:
        "Retrieves last Actor task run's logs.\n\nThis endpoint is a shortcut for getting last Actor task run's log. Same as [Get Actor build or run log](/api/v2/log-get) endpoint.\n",
      operationId: 'actorTask_last_log_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/abort',
    describeRoute({
      tags: ["Last Actor task run's abort", 'Actor Runtime API/Actor tasks'],
      summary: 'Abort last run of an Actor task',
      description:
        "Aborts the last run of the specified Actor task and returns an object that\ncontains all the details about the run.\n\nThis endpoint is a shortcut for [Abort Actor run](/api/v2/actor-run-abort-post)\non the Actor task's last run. Only runs that are starting or running are aborted.\nFor runs with status `FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call\ndoes nothing.\n",
      operationId: 'actorTask_runs_last_abort_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/metamorph',
    describeRoute({
      tags: ["Last Actor task run's metamorph"],
      summary: 'Metamorph last run of an Actor task',
      description:
        "Transforms the last run of the specified Actor task into a run of another Actor with\na new input.\n\nThis endpoint is a shortcut for [Metamorph Actor run](/api/v2/actor-run-metamorph-post)\non the Actor task's last run.\n",
      operationId: 'actorTask_runs_last_metamorph_post',
    }),
    validator(
      'query',
      v.partial(v.object({ build: v.pipe(v.string(), v.metadata({ examples: ['beta'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/reboot',
    describeRoute({
      tags: ["Last Actor task run's reboot", 'Actor Runtime API/Actor tasks'],
      summary: 'Reboot last run of an Actor task',
      description:
        "Reboots the last run of the specified Actor task and returns an object that\ncontains all the details about the rebooted run.\n\nThis endpoint is a shortcut for [Reboot Actor run](/api/v2/actor-run-reboot-post)\non the Actor task's last run. Only runs with status `RUNNING` can be rebooted. The run's\ncontainer will be restarted, so any data not persisted in the key-value store, dataset,\nor request queue will be lost.\n",
      operationId: 'actorTask_runs_last_reboot_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset',
    describeRoute({
      tags: ["Last Actor task run's default dataset", 'Actor Runtime API/Datasets'],
      summary: "Get the default dataset of an Actor task's last run",
      description:
        "Returns the default dataset associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultDatasetId` and then using the\n[Get dataset](/api/v2/dataset-get) endpoint.\n",
      operationId: 'actorTask_runs_last_dataset_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset',
    describeRoute({
      summary: "Update the default dataset of an Actor task's last run",
      description:
        "Updates the default dataset associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultDatasetId` and then using the\n[Update dataset](/api/v2/dataset-put) endpoint.\n",
      operationId: 'actorTask_runs_last_dataset_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset',
    describeRoute({
      summary: "Delete the default dataset of an Actor task's last run",
      description:
        "Deletes the default dataset associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultDatasetId` and then using the\n[Delete dataset](/api/v2/dataset-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_dataset_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset/items',
    describeRoute({
      summary: "Get the default dataset items from an Actor task's last run",
      description:
        "Returns data stored in the default dataset of the last Actor task run in the desired format.\n\nThis endpoint is a shortcut that resolves the last task run's `defaultDatasetId` and proxies to the\n[Get dataset items](/api/v2/dataset-items-get) endpoint.\n",
      operationId: 'actorTask_runs_last_dataset_items_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset/items',
    describeRoute({
      summary: "Store items in the default dataset of an Actor task's last run",
      description:
        "Appends an item or an array of items to the end of the last Actor task run's default dataset.\n\nThis endpoint is a shortcut that resolves the last task run's `defaultDatasetId` and proxies to the\n[Store items in dataset](/api/v2/dataset-items-post) endpoint.\n\nTo save bandwidth and speed up your upload, you can send the request payload compressed and set the `Content-Encoding` header accordingly.\n\nBelow is a list of supported `Content-Encoding` types.\n\n* Brotli: `Content-Encoding: br`\n* Gzip: `Content-Encoding: gzip`\n* Zstandard: `Content-Encoding: zstd`\n* Deflate: `Content-Encoding: deflate`\n",
      operationId: 'actorTask_runs_last_dataset_items_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/dataset/statistics',
    describeRoute({
      tags: ["Last Actor task run's default dataset", 'Actor Runtime API/Datasets'],
      summary: "Get the default dataset statistics for an Actor task's last run",
      description:
        "Returns statistics for the last Actor task run's default dataset.\n\nThis endpoint is a shortcut that resolves the last task run's `defaultDatasetId` and proxies to the\n[Get dataset statistics](/api/v2/dataset-statistics-get) endpoint.\n",
      operationId: 'actorTask_runs_last_dataset_statistics_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store',
    describeRoute({
      tags: ["Last Actor task run's default key-value store", 'Actor Runtime API/Key-value stores'],
      summary: "Get the default key-value store of an Actor task's last run",
      description:
        "Gets an object that contains all the details about the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Get key-value store](/api/v2/key-value-store-get) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store',
    describeRoute({
      summary: "Update the default key-value store of an Actor task's last run",
      description:
        "Updates the default key-value store associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Update key-value store](/api/v2/key-value-store-put) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store',
    describeRoute({
      summary: "Delete the default key-value store of an Actor task's last run",
      description:
        "Deletes the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store](/api/v2/key-value-store-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/keys',
    describeRoute({
      summary: "Get list of keys in the default key-value store of an Actor task's last run",
      description:
        "Returns a list of keys for the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Get list of key-value store keys](/api/v2/key-value-store-keys-get) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_keys_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records',
    describeRoute({
      summary: "Download records from the default key-value store of an Actor task's last run",
      description:
        "Downloads all records from the default key-value store of the last Actor task run as a ZIP archive.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Download key-value store records](/api/v2/key-value-store-records-get) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_records_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey',
    describeRoute({
      summary: "Get record from the default key-value store of an Actor task's last run",
      description:
        "Gets a value stored under a specific key in the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Get key-value store record](/api/v2/key-value-store-record-get) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_record_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey',
    describeRoute({
      summary: "Set record in the default key-value store of an Actor task's last run",
      description:
        "Stores a value under a specific key in the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record](/api/v2/key-value-store-record-put) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_record_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey',
    describeRoute({
      summary: "Set record in the default key-value store of an Actor task's last run (POST)",
      description:
        "Stores a value under a specific key in the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record (POST)](/api/v2/key-value-store-record-post) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_record_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/key-value-store/records/:recordKey',
    describeRoute({
      summary: "Delete record from the default key-value store of an Actor task's last run",
      description:
        "Removes a record specified by a key from the default key-value store of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store record](/api/v2/key-value-store-record-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_keyValueStore_record_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue',
    describeRoute({
      tags: ["Last Actor task run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get the default request queue of an Actor task's last run",
      description:
        "Returns the default request queue associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Get request queue](/api/v2/request-queue-get) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue',
    describeRoute({
      summary: "Update the default request queue of an Actor task's last run",
      description:
        "Updates the default request queue associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Update request queue](/api/v2/request-queue-put) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue',
    describeRoute({
      summary: "Delete the default request queue of an Actor task's last run",
      description:
        "Deletes the default request queue associated with the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Delete request queue](/api/v2/request-queue-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/head',
    describeRoute({
      summary: "Get the default request queue head for an Actor task's last run",
      description:
        "Returns the given number of first requests from the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Get request queue head](/api/v2/request-queue-head-get) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_head_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/head/lock',
    describeRoute({
      tags: ["Last Actor task run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get and lock the default request queue head for an Actor task's last run",
      description:
        "Returns the given number of first requests from the default request queue of the last Actor task run\nand locks them for the given time.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Get and lock request queue head](/api/v2/request-queue-head-lock-post) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_head_lock_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests',
    describeRoute({
      summary: "List requests in the default request queue of an Actor task's last run",
      description:
        "Returns a list of requests from the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[List requests in request queue](/api/v2/request-queue-requests-get) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_requests_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests',
    describeRoute({
      summary: "Add request to the default request queue of an Actor task's last run",
      description:
        "Adds a request to the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Add request to request queue](/api/v2/request-queue-requests-post) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_requests_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/batch',
    describeRoute({
      tags: ["Last Actor task run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Batch add requests to the default request queue of an Actor task's last run",
      description:
        "Adds requests to the default request queue of the last Actor task run in batch.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Batch add requests to request queue](/api/v2/request-queue-requests-batch-post) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_requests_batch_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/batch',
    describeRoute({
      summary: "Batch delete requests from the default request queue of an Actor task's last run",
      description:
        "Batch-deletes requests from the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Batch delete requests from request queue](/api/v2/request-queue-requests-batch-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_requests_batch_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/unlock',
    describeRoute({
      summary: "Unlock requests in the default request queue of an Actor task's last run",
      description:
        "Unlocks requests in the default request queue of the last Actor task run that are currently locked by the client.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Unlock requests in request queue](/api/v2/request-queue-requests-unlock-post) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_requests_unlock_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId',
    describeRoute({
      tags: ["Last Actor task run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Get request from the default request queue of an Actor task's last run",
      description:
        "Returns a request from the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Get request from request queue](/api/v2/request-queue-request-get) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_request_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId',
    describeRoute({
      tags: ["Last Actor task run's default request queue", 'Actor Runtime API/Request queues'],
      summary: "Update request in the default request queue of an Actor task's last run",
      description:
        "Updates a request in the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Update request in request queue](/api/v2/request-queue-request-put) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_request_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId',
    describeRoute({
      summary: "Delete request from the default request queue of an Actor task's last run",
      description:
        "Deletes a request from the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Delete request from request queue](/api/v2/request-queue-request-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_request_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId/lock',
    describeRoute({
      summary: "Prolong lock on request in the default request queue of an Actor task's last run",
      description:
        "Prolongs a request lock in the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Prolong lock on request in request queue](/api/v2/request-queue-request-lock-put) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_request_lock_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-tasks/:actorTaskId/runs/last/request-queue/requests/:requestId/lock',
    describeRoute({
      summary: "Delete lock on request in the default request queue of an Actor task's last run",
      description:
        "Deletes a request lock in the default request queue of the last Actor task run.\n\nThis endpoint is a shortcut for getting the last task run's `defaultRequestQueueId` and then using the\n[Delete lock on request in request queue](/api/v2/request-queue-request-lock-delete) endpoint.\n",
      operationId: 'actorTask_runs_last_requestQueue_request_lock_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs',
    describeRoute({
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: "Get list of user's Actor runs",
      description:
        'Gets a list of all runs for a user. The response is a list of objects, where\neach object contains basic information about a single Actor run.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 array elements.\n\nBy default, the records are sorted by the `startedAt` field in ascending\norder. Therefore, you can use pagination to incrementally fetch all records while\nnew ones are still being created. To sort the records in descending order, use\n`desc=1` parameter. You can also filter runs by `startedAt`` and `status`` fields ([available\nstatuses](https://docs.apify.com/platform/actors/running/runs-and-builds#lifecycle)).\n',
      operationId: 'actorRuns_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                Paths1v21actors1ActorId1runsGetResponses200ContentApplication1jsonSchema,
              ),
              examples: {
                example: {
                  value: {
                    data: {
                      total: 2,
                      offset: 0,
                      limit: 1000,
                      desc: false,
                      count: 2,
                      items: [
                        {
                          id: 'HG7ML7M8z78YcAPEB',
                          actId: 'HDSasDasz78YcAPEB',
                          actorTaskId: 'KJHSKHausidyaJKHs',
                          status: 'SUCCEEDED',
                          startedAt: '2019-11-30T07:34:24.202Z',
                          finishedAt: '2019-12-12T09:30:12.202Z',
                          buildId: 'HG7ML7M8z78YcAPEB',
                          buildNumber: '0.0.2',
                          meta: { origin: 'WEB' },
                          usageTotalUsd: 0.2,
                          defaultKeyValueStoreId: 'sfAjeR4QmeJCQzTfe',
                          defaultDatasetId: '3ZojQDdFTsyE7Moy4',
                          defaultRequestQueueId: 'so93g2shcDzK3pA85',
                        },
                        {
                          id: 'HG7ML7M8z78YcAPEB',
                          actId: 'HDSasDasz78YcAPEB',
                          actorTaskId: 'KJHSKHausidyaJKHs',
                          status: 'FAILED',
                          startedAt: '2019-12-12T07:34:14.202Z',
                          finishedAt: '2019-12-13T08:36:13.202Z',
                          buildId: 'u78dML7M8z78YcAPEB',
                          buildNumber: '0.2.2',
                          meta: { origin: 'DEVELOPMENT' },
                          usageTotalUsd: 0.6,
                          defaultKeyValueStoreId: 'sffsouqlseJCQzTfe',
                          defaultDatasetId: 'CFGggdjQDsyE7Moyw',
                          defaultRequestQueueId: 'soowucklrmDzKpA8x',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Get Actor run',
      description:
        'This is not a single endpoint, but an entire group of endpoints that lets\nyou retrieve the run or any of its default storages.\n\n##### Convenience endpoints for Actor run default storages\n\n* [Default dataset](/api/v2/default-dataset)\n\n* [Default key-value store](/api/v2/default-key-value-store)\n\n* [Default request queue](/api/v2/default-request-queue)\n\nGets an object that contains all the details about a\nspecific run of an Actor.\n\nBy passing the optional `waitForFinish` parameter the API endpoint will synchronously wait\nfor the run to finish. This is useful to avoid periodic polling when waiting for Actor run to complete.\nNote that the first response after completion can still show preliminary `stats`, costs, and event counts.\nFor stable figures, wait about 10 seconds and call the endpoint again.\n\nThis endpoint does not require the authentication token. Instead, calls are authenticated using a hard-to-guess ID of the run. However,\nif you access the endpoint without the token, certain attributes, such as `usageUsd` and `usageTotalUsd`, will be hidden.\n',
      operationId: 'actorRun_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': {
          description: 'The HTTP request exceeded the timeout limit',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1store/get/responses/400/content/application~1json/schema',
              },
              example: {
                error: {
                  type: 'run-timeout-exceeded',
                  message: 'Actor run exceeded the timeout of 300 seconds for this API endpoint',
                },
              },
            },
          },
        },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ runId: v.pipe(v.string(), v.metadata({ examples: ['3KH8gEpp4d8uQSe8T'] })) }),
    ),
    validator(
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
    describeRoute({
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Update Actor run',
      description:
        "This endpoint can be used to update both the run's status message and to configure its general resource access level.\n\n**Status message:**\n\nYou can set a single status message on your run that will be displayed in\nthe Apify Console UI. During an Actor run, you will typically do this in order\nto inform users of your Actor about the Actor's progress.\n\nThe request body must contain `runId` and `statusMessage` properties. The\n`isStatusMessageTerminal` property is optional and it indicates if the\nstatus message is the very last one. In the absence of a status message, the\nplatform will try to substitute sensible defaults.\n\n**General resource access:**\n\nYou can also update the run's general resource access setting, which determines who can view the run and its related data.\n\nAllowed values:\n\n* `FOLLOW_USER_SETTING` - The run inherits the general access setting from the account level.\n* `ANYONE_WITH_ID_CAN_READ` - The run can be viewed anonymously by anyone who has its ID.\n* `RESTRICTED` - Only users with explicit access to the resource can access the run.\n\nWhen a run is accessible anonymously, all of the run's default storages and logs also become accessible anonymously.\n",
      operationId: 'actorRun_put',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.lazy(
                    () =>
                      Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
                  ),
                }),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
  .delete(
    '/v2/actor-runs/:runId',
    describeRoute({
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Delete Actor run',
      description:
        'Delete the run. Only finished runs can be deleted. Only the person or\norganization that initiated the run can delete it.\n',
      operationId: 'actorRun_delete',
      responses: {
        '204': { description: 'No content' },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/abort',
    describeRoute({
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Abort Actor run',
      description:
        'Aborts an Actor run and returns an object that contains all the details\nabout the run.\n\nOnly runs that are starting or running are aborted. For runs with status\n`FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call does nothing.\n',
      operationId: 'actorRun_abort_post',
    }),
    validator(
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
    describeRoute({
      tags: ['Actor runs'],
      summary: 'Metamorph Actor run',
      description:
        'Transforms an Actor run into a run of another Actor with a new input.\n\nThis is useful if you want to use another Actor to finish the work\nof your current Actor run, without the need to create a completely new run\nand waiting for its finish.\n\nFor the users of your Actors, the metamorph operation is transparent, they\nwill just see your Actor got the work done.\n\nInternally, the system stops the Docker container corresponding to the Actor\nrun and starts a new container using a different Docker image.\n\nAll the default storages are preserved and the new input is stored under the\n`INPUT-METAMORPH-1` key in the same default key-value store.\n\nFor more information, see the [Actor docs](https://docs.apify.com/platform/actors/development/programming-interface/metamorph).\n',
      operationId: 'actorRun_metamorph_post',
    }),
    validator(
      'query',
      v.object({
        targetActorId: v.pipe(v.string(), v.metadata({ examples: ['HDSasDasz78YcAPEB'] })),
        build: v.optional(v.pipe(v.string(), v.metadata({ examples: ['beta'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/reboot',
    describeRoute({
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Reboot Actor run',
      description:
        "Reboots an Actor run and returns an object that contains all the details\nabout the rebooted run.\n\nOnly runs that are running, i.e. runs with status `RUNNING` can be rebooted.\n\nThe run's container will be restarted, so any data not persisted in the\nkey-value store, dataset, or request queue will be lost.\n",
      operationId: 'actorRun_reboot_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/resurrect',
    describeRoute({
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Resurrect Actor run',
      description:
        'Resurrects a finished Actor run and returns an object that contains all the details about the resurrected run.\nOnly finished runs, that is, runs with status `SUCCEEDED`, `FAILED`, `ABORTED` and `TIMED-OUT` can be resurrected.\nRun status will be updated to RUNNING and its container will be restarted with the same storages\n(the same behaviour as when the run gets migrated to the new server).\n\nFor more information, see the [Actor docs](https://docs.apify.com/platform/actors/running/runs-and-builds#resurrect-a-finished-run).\n',
      operationId: 'PostResurrectRun',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/charge',
    describeRoute({
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Charge events in Actor run',
      description:
        "Charge for events in the run of your [pay-per-event Actor](/actors/monetize/pay-per-event).\nThe event you are charging for must be one of the configured events in your Actor. If the Actor is not set up as pay per event, or if the event is not configured,\nthe endpoint will return an error. The endpoint must be called from the Actor run itself, with the API token provided to the run at startup in the `APIFY_TOKEN` environment variable.\n\nTo charge a request to a multi-tenant Server Actor, set `requestId` to the request's `X-Actor-Request-ID` header value.\nSee [Charge for a request](/actors/monetize/server-actors#charge-for-a-request).\n",
      operationId: 'PostChargeRun',
      responses: {
        '201': {
          description:
            'The charge was successful. Note that you still have to make sure in your Actor that the total charge for the run respects the maximum value set by the user, as the API does not check this. Above the limit, the charges reported as successful in API will not be added to your payouts, but you will still bear the associated costs. Use the Apify charge manager or SDK to avoid having to deal with this manually.',
          content: { 'application/json': { schema: resolver(v.partial(v.strictObject({}))) } },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('header', v.object({ 'idempotency-key': v.string() })),
    validator(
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
  .get(
    '/v2/actor-runs/:runId/dataset',
    describeRoute({
      tags: ['Default dataset', 'Actor Runtime API/Datasets'],
      summary: 'Get the default dataset of an Actor run',
      description:
        "Returns the default dataset associated with an Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultDatasetId` and then using the\n[Get dataset](/api/v2/dataset-get) endpoint.\n",
      operationId: 'actorRun_dataset_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-runs/:runId/dataset',
    describeRoute({
      summary: 'Update the default dataset of an Actor run',
      description:
        "Updates the default dataset associated with an Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultDatasetId` and then using the\n[Update dataset](/api/v2/dataset-put) endpoint.\n",
      operationId: 'actorRun_dataset_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-runs/:runId/dataset',
    describeRoute({
      summary: 'Delete the default dataset of an Actor run',
      description:
        "Deletes default dataset associated with an Actor run.\n\nThis endpoint is a shortcut for getting the last run's `defaultDatasetId` and then using the\n[Delete dataset](/api/v2/dataset-delete) endpoint.\n",
      operationId: 'actorRun_dataset_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId/dataset/items',
    describeRoute({
      summary: 'Get the default dataset items from an Actor run',
      description:
        "Returns data stored in the default dataset of the Actor run in the desired format.\n\nThis endpoint is a shortcut that resolves the run's `defaultDatasetId` and proxies to the\n[Get dataset items](/api/v2/dataset-items-get) endpoint.\n",
      operationId: 'actorRun_dataset_items_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/dataset/items',
    describeRoute({
      summary: 'Store items in the default dataset of an Actor run',
      description:
        "Appends an item or an array of items to the end of the Actor run's default dataset.\n\nThis endpoint is a shortcut that resolves the run's `defaultDatasetId` and proxies to the\n[Store items in dataset](/api/v2/dataset-items-post) endpoint.\n\nTo save bandwidth and speed up your upload, you can send the request payload compressed and set the `Content-Encoding` header accordingly.\n\nBelow is a list of supported `Content-Encoding` types.\n\n* Brotli: `Content-Encoding: br`\n* Gzip: `Content-Encoding: gzip`\n* Zstandard: `Content-Encoding: zstd`\n* Deflate: `Content-Encoding: deflate`\n",
      operationId: 'actorRun_dataset_items_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId/dataset/statistics',
    describeRoute({
      tags: ['Default dataset', 'Actor Runtime API/Datasets'],
      summary: 'Get the default dataset statistics for an Actor run',
      description:
        "Returns statistics for the Actor run's default dataset.\n\nThis endpoint is a shortcut that resolves the run's `defaultDatasetId` and proxies to the\n[Get dataset statistics](/api/v2/dataset-statistics-get) endpoint.\n",
      operationId: 'actorRun_dataset_statistics_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId/key-value-store',
    describeRoute({
      tags: ['Default key-value store', 'Actor Runtime API/Key-value stores'],
      summary: 'Get the default key-value store of an Actor run',
      description:
        "Gets an object that contains all the details about the default key-value\nstore.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Get key-value store](/api/v2/key-value-store-get) endpoint.\n",
      operationId: 'actorRun_keyValueStore_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-runs/:runId/key-value-store',
    describeRoute({
      summary: 'Update the default key-value store of an Actor run',
      description:
        "Updates the default key-value store's name and general resource access level using a value specified by a JSON object\npassed in the PUT payload.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Update key-value store](/api/v2/key-value-store-put) endpoint.\n",
      operationId: 'actorRun_keyValueStore_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-runs/:runId/key-value-store',
    describeRoute({
      summary: 'Delete the default key-value store of an Actor run',
      description:
        "Delete the default key-value store.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store](/api/v2/key-value-store-delete) endpoint.\n",
      operationId: 'actorRun_keyValueStore_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId/key-value-store/keys',
    describeRoute({
      summary: 'Get list of keys in the default key-value store of an Actor run',
      description:
        "Returns a list of keys for the default key-value store of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Get list of key-value store keys](/api/v2/key-value-store-keys-get) endpoint.\n",
      operationId: 'actorRun_keyValueStore_keys_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId/key-value-store/records',
    describeRoute({
      summary: 'Download records from the default key-value store of an Actor run',
      description:
        "Downloads all records from the default key-value store of the Actor run as a ZIP archive.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Download key-value store records](/api/v2/key-value-store-records-get) endpoint.\n",
      operationId: 'actorRun_keyValueStore_records_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId/key-value-store/records/:recordKey',
    describeRoute({
      summary: 'Get record from the default key-value store of an Actor run',
      description:
        "Gets a value stored under a specific key in the default key-value store of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Get key-value store record](/api/v2/key-value-store-record-get) endpoint.\n",
      operationId: 'actorRun_keyValueStore_record_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-runs/:runId/key-value-store/records/:recordKey',
    describeRoute({
      summary: 'Set record in the default key-value store of an Actor run',
      description:
        "Stores a value under a specific key in the default key-value store of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record](/api/v2/key-value-store-record-put) endpoint.\n",
      operationId: 'actorRun_keyValueStore_record_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/key-value-store/records/:recordKey',
    describeRoute({
      summary: 'Set record in the default key-value store of an Actor run (POST)',
      description:
        "Stores a value under a specific key in the default key-value store of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Set key-value store record (POST)](/api/v2/key-value-store-record-post) endpoint.\n",
      operationId: 'actorRun_keyValueStore_record_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-runs/:runId/key-value-store/records/:recordKey',
    describeRoute({
      summary: 'Delete record from the default key-value store of an Actor run',
      description:
        "Removes a record specified by a key from the default key-value store of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultKeyValueStoreId` and then using the\n[Delete key-value store record](/api/v2/key-value-store-record-delete) endpoint.\n",
      operationId: 'actorRun_keyValueStore_record_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId/request-queue',
    describeRoute({
      tags: ['Default request queue', 'Actor Runtime API/Request queues'],
      summary: 'Get the default request queue of an Actor run',
      description:
        "Returns the default request queue associated with an Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Get request queue](/api/v2/request-queue-get) endpoint.\n",
      operationId: 'actorRun_requestQueue_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-runs/:runId/request-queue',
    describeRoute({
      summary: 'Update the default request queue of an Actor run',
      description:
        "Updates the default request queue associated with an Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Update request queue](/api/v2/request-queue-put) endpoint.\n",
      operationId: 'actorRun_requestQueue_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-runs/:runId/request-queue',
    describeRoute({
      summary: 'Delete the default request queue of an Actor run',
      description:
        "Deletes the default request queue associated with an Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Delete request queue](/api/v2/request-queue-delete) endpoint.\n",
      operationId: 'actorRun_requestQueue_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId/request-queue/requests',
    describeRoute({
      summary: 'List requests in the default request queue of an Actor run',
      description:
        "Returns a list of requests from the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[List requests in request queue](/api/v2/request-queue-requests-get) endpoint.\n",
      operationId: 'actorRun_requestQueue_requests_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/request-queue/requests',
    describeRoute({
      summary: 'Add request to the default request queue of an Actor run',
      description:
        "Adds a request to the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Add request to request queue](/api/v2/request-queue-requests-post) endpoint.\n",
      operationId: 'actorRun_requestQueue_requests_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/request-queue/requests/batch',
    describeRoute({
      tags: ['Default request queue', 'Actor Runtime API/Request queues'],
      summary: 'Batch add requests to the default request queue of an Actor run',
      description:
        "Adds requests to the default request queue of the Actor run in batch.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Batch add requests to request queue](/api/v2/request-queue-requests-batch-post) endpoint.\n",
      operationId: 'actorRun_requestQueue_requests_batch_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-runs/:runId/request-queue/requests/batch',
    describeRoute({
      summary: 'Batch delete requests from the default request queue of an Actor run',
      description:
        "Batch-deletes requests from the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Batch delete requests from request queue](/api/v2/request-queue-requests-batch-delete) endpoint.\n",
      operationId: 'actorRun_requestQueue_requests_batch_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/request-queue/requests/unlock',
    describeRoute({
      summary: 'Unlock requests in the default request queue of an Actor run',
      description:
        "Unlocks requests in the default request queue of the Actor run that are currently locked by the client.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Unlock requests in request queue](/api/v2/request-queue-requests-unlock-post) endpoint.\n",
      operationId: 'actorRun_requestQueue_requests_unlock_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId/request-queue/requests/:requestId',
    describeRoute({
      tags: ['Default request queue', 'Actor Runtime API/Request queues'],
      summary: 'Get request from the default request queue of an Actor run',
      description:
        "Returns a request from the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Get request from request queue](/api/v2/request-queue-request-get) endpoint.\n",
      operationId: 'actorRun_requestQueue_request_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-runs/:runId/request-queue/requests/:requestId',
    describeRoute({
      tags: ['Default request queue', 'Actor Runtime API/Request queues'],
      summary: 'Update request in the default request queue of an Actor run',
      description:
        "Updates a request in the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Update request in request queue](/api/v2/request-queue-request-put) endpoint.\n",
      operationId: 'actorRun_requestQueue_request_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-runs/:runId/request-queue/requests/:requestId',
    describeRoute({
      summary: 'Delete request from the default request queue of an Actor run',
      description:
        "Deletes a request from the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Delete request from request queue](/api/v2/request-queue-request-delete) endpoint.\n",
      operationId: 'actorRun_requestQueue_request_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/actor-runs/:runId/request-queue/requests/:requestId/lock',
    describeRoute({
      summary: 'Prolong lock on request in the default request queue of an Actor run',
      description:
        "Prolongs a request lock in the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Prolong lock on request in request queue](/api/v2/request-queue-request-lock-put) endpoint.\n",
      operationId: 'actorRun_requestQueue_request_lock_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/actor-runs/:runId/request-queue/requests/:requestId/lock',
    describeRoute({
      summary: 'Delete lock on request in the default request queue of an Actor run',
      description:
        "Deletes a request lock in the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Delete lock on request in request queue](/api/v2/request-queue-request-lock-delete) endpoint.\n",
      operationId: 'actorRun_requestQueue_request_lock_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId/request-queue/head',
    describeRoute({
      summary: 'Get the default request queue head for an Actor run',
      description:
        "Returns the given number of first requests from the default request queue of the Actor run.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Get request queue head](/api/v2/request-queue-head-get) endpoint.\n",
      operationId: 'actorRun_requestQueue_head_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-runs/:runId/request-queue/head/lock',
    describeRoute({
      tags: ['Default request queue', 'Actor Runtime API/Request queues'],
      summary: 'Get and lock the default request queue head for an Actor run',
      description:
        "Returns the given number of first requests from the default request queue of the Actor run\nand locks them for the given time.\n\nThis endpoint is a shortcut for getting the run's `defaultRequestQueueId` and then using the\n[Get and lock request queue head](/api/v2/request-queue-head-lock-post) endpoint.\n",
      operationId: 'actorRun_requestQueue_head_lock_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-runs/:runId/log',
    describeRoute({
      tags: ['Actor runs', 'Actor Runtime API/Actor runs'],
      summary: 'Get log of an Actor run',
      description:
        "Retrieves Actor run's logs.\n\nThis endpoint is a shortcut for getting the run's log. Same as [Get Actor build or run log](/api/v2/log-get) endpoint.\n",
      operationId: 'actorRun_log_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-builds',
    describeRoute({
      tags: ['Actor builds', 'Actor Runtime API/Actor builds'],
      summary: "Get list of user's Actor builds",
      description:
        'Gets a list of all builds for a user. The response is a JSON array of\nobjects, where each object contains basic information about a single build.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\n\nBy default, the records are sorted by the `startedAt` field in ascending\norder. Therefore, you can use pagination to incrementally fetch all builds while\nnew ones are still being started. To sort the records in descending order, use\nthe `desc=1` parameter.\n',
      operationId: 'actorBuilds_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.intersect([
                    v.lazy(
                      () =>
                        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                    ),
                    v.object({
                      items: v.array(
                        v.object({
                          id: v.pipe(v.string(), v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] })),
                          actId: v.optional(
                            v.pipe(v.string(), v.metadata({ examples: ['janedoe~my-actor'] })),
                          ),
                          userId: v.optional(
                            v.pipe(v.string(), v.metadata({ examples: ['klmdEpoiojmdEMlk3'] })),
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
                              v.regex(
                                /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
                              ),
                            ),
                            v.metadata({ examples: ['0.1.1'] }),
                          ),
                          buildNumberInt: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [10000] }),
                            ),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-builds/:buildId',
    describeRoute({
      tags: ['Actor builds', 'Actor Runtime API/Actor builds'],
      summary: 'Get Actor build',
      description:
        'Gets an object that contains all the details about a specific build of an\nActor.\n\nBy passing the optional `waitForFinish` parameter the API endpoint will\nsynchronously wait for the build to finish. This is useful to avoid periodic\npolling when waiting for an Actor build to finish.\n\nThis endpoint does not require the authentication token. Instead, calls are authenticated using a hard-to-guess ID of the build. However,\nif you access the endpoint without the token, certain attributes, such as `usageUsd` and `usageTotalUsd`, will be hidden.\n',
      operationId: 'actorBuild_get',
      security: [],
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ buildId: v.pipe(v.string(), v.metadata({ examples: ['soSkq9ekdmfOslopH'] })) }),
    ),
    validator(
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
  .delete(
    '/v2/actor-builds/:buildId',
    describeRoute({
      tags: ['Actor builds', 'Actor Runtime API/Actor builds'],
      summary: 'Delete Actor build',
      description:
        'Delete the build. The build that is the current default build for the Actor\ncannot be deleted.\n\nOnly users with build permissions for the Actor can delete builds.\n',
      operationId: 'actorBuild_delete',
      responses: {
        '204': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/delete/responses/204' },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/actor-builds/:buildId/abort',
    describeRoute({
      tags: ['Actor builds', 'Actor Runtime API/Actor builds'],
      summary: 'Abort Actor build',
      description:
        'Aborts an Actor build and returns an object that contains all the details\nabout the build.\n\nOnly builds that are starting or running are aborted. For builds with status\n`FINISHED`, `FAILED`, `ABORTING` and `TIMED-OUT` this call does nothing.\n',
      operationId: 'actorBuild_abort_post',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-builds/:buildId/log',
    describeRoute({
      tags: ['Actor builds', 'Actor Runtime API/Actor builds'],
      summary: "Get Actor build's log",
      description:
        "Retrieves Actor build's logs.\n\nThis endpoint is a shortcut for getting the build's log. Same as [Get Actor build or run log](/api/v2/log-get) endpoint.\n",
      operationId: 'actorBuild_log_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-builds/:buildId/openapi.json',
    describeRoute({
      tags: ['Actor builds'],
      summary: 'Get OpenAPI definition of Actor build',
      description:
        "Get the OpenAPI definition for Actor builds. Two similar endpoints are available:\n\n- [Get OpenAPI definition of Actor build](/api/v2/actor-openapi-json-get) (`/v2/actors/{actorId}/builds/{buildId}/openapi.json`): Requires both `actorId` and `buildId`. Use `default` as the `buildId` to get the OpenAPI schema for the default Actor build.\n- [Get OpenAPI definition of Actor build](/api/v2/actor-build-openapi-json-get) (`/v2/actor-builds/{buildId}/openapi.json`): Requires only `buildId`.\n\nGet the OpenAPI definition for a specific Actor build.\n\nThis endpoint doesn't require the authentication token if the Actor is public or if the build's owner has\n[general resource access](https://docs.apify.com/account/collaboration/general-resource-access) set to\n**Anyone with ID can read**. Otherwise, the token must have access to the build.\n\n:::note\n\nYou can also use the [Get OpenAPI definition of Actor build](/api/v2/actor-openapi-json-get) endpoint (`/v2/actors/{actorId}/builds/{buildId}/openapi.json`) to get the OpenAPI definition for a build.\n\n:::\n",
      operationId: 'actorBuild_openapi_json_get',
      responses: {
        '200': {
          description: 'The OpenAPI specification document for the Actor build.',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.object({}), v.description('A standard OpenAPI 3.x JSON document.')),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-oauth-accounts/:connectionId/accounts',
    describeRoute({
      tags: ['Actors'],
      summary: 'Get list of Actor OAuth accounts',
      description:
        'Gets the accounts you connected through the Actor OAuth connection, including their OAuth tokens. Only accounts\nthat finished authorization are returned.\n\nThere are at most 5 accounts per user and connection, so the list is not paginated.\n',
      operationId: 'actorOAuthAccounts_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({
        connectionId: v.pipe(v.string(), v.metadata({ examples: ['kD9fm2Xp4cJq7Lw8N'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/actor-oauth-accounts/:accountId',
    describeRoute({
      tags: ['Actors'],
      summary: 'Get Actor OAuth account',
      description:
        "Gets an account connected through an Actor OAuth connection, including its OAuth tokens.\n\nThis endpoint only accepts the API token of an Actor run (the `APIFY_TOKEN` environment variable of the run).\nThe run must belong to the Actor that the account's OAuth connection is configured on, and the account must\nbelong to the user the run's token acts for. Any other token gets a `403` error.\n",
      operationId: 'actorOAuthAccount_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.pipe(
                    v.object({
                      _id: v.pipe(v.string(), v.metadata({ examples: ['Rk3mP8xQ2vN5tY7wZ'] })),
                      userId: v.pipe(v.string(), v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] })),
                      connectionId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['kD9fm2Xp4cJq7Lw8N'] }),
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
                          v.description(
                            'Label of the connected account, usually its email address.',
                          ),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ accountId: v.pipe(v.string(), v.metadata({ examples: ['Rk3mP8xQ2vN5tY7wZ'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores',
    describeRoute({
      tags: ['Storage/Key-value stores', 'Actor Runtime API/Key-value stores'],
      summary: 'Get list of key-value stores',
      description:
        'Gets the list of key-value stores owned by the user.\n\nThe response is a list of objects, where each objects contains a basic\ninformation about a single key-value store.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 array elements.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder, therefore you can use pagination to incrementally fetch all key-value stores\nwhile new ones are still being created. To sort the records in descending order, use\nthe `desc=1` parameter.\n',
      operationId: 'keyValueStores_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.intersect([
                    v.lazy(
                      () =>
                        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                    ),
                    v.object({
                      unnamed: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the listing was filtered to only unnamed key-value stores.',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                      ),
                      items: v.array(
                        v.object({
                          id: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })),
                          name: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['d7b9MDYsbtX5L7XAj'] }),
                            ),
                          ),
                          title: v.optional(
                            v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My Store'] })),
                          ),
                          userId: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['BPWDBd7Z9c746JAnF'] }),
                            ),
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
                          actId: v.optional(
                            v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
                          ),
                          actRunId: v.optional(
                            v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
                          ),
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
                                readCount: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.metadata({ examples: [9] }),
                                ),
                                writeCount: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.metadata({ examples: [3] }),
                                ),
                                deleteCount: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.metadata({ examples: [6] }),
                                ),
                                listCount: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.metadata({ examples: [2] }),
                                ),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('query', v.partial(v.object({ ownership: Paths1v21datasetsGetParameters4Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/key-value-stores',
    describeRoute({
      tags: ['Storage/Key-value stores', 'Actor Runtime API/Key-value stores'],
      summary: 'Create key-value store',
      description:
        'Creates a key-value store and returns its object. The response is the same\nobject as returned by the [Get key-value store](/api/v2/key-value-store-get)\nendpoint.\n\nKeep in mind that data stored under unnamed store follows [data retention\nperiod](https://docs.apify.com/platform/storage#data-retention).\n\nIt creates a store with the given name if the parameter name is used.\nIf there is another store with the same name, the endpoint does not create a\nnew one and returns the existing object instead.\n',
      operationId: 'keyValueStores_post',
      responses: {
        '200': {
          description:
            'Returns the existing key-value store object if a store with the given name already exists.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    data: v.object({
                      id: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })),
                      name: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.metadata({ examples: ['d7b9MDYsbtX5L7XAj'] }),
                        ),
                      ),
                      title: v.optional(
                        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['My Store'] })),
                      ),
                      userId: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.metadata({ examples: ['BPWDBd7Z9c746JAnF'] }),
                        ),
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
                      actId: v.optional(
                        v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
                      ),
                      actRunId: v.optional(
                        v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
                      ),
                      consoleUrl: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.metadata({
                            examples: [
                              'https://console.apify.com/storage/key-value-stores/27TmTznX9YPeAYhkC',
                            ],
                          }),
                        ),
                      ),
                      keysPublicUrl: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description(
                            'A public link to access keys of the key-value store directly.',
                          ),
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
                          v.description(
                            'A public link to access records of the key-value store directly.',
                          ),
                          v.metadata({
                            examples: [
                              'https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/records',
                            ],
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
                            readCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [9] }),
                            ),
                            writeCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [3] }),
                            ),
                            deleteCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [6] }),
                            ),
                            listCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [2] }),
                            ),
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
              ),
            },
          },
        },
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example: 'https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1key-value-stores/post/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'query',
      v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['eshop-values'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId',
    describeRoute({
      summary: 'Get key-value store',
      description:
        'Gets an object that contains all the details about a specific key-value\nstore.\n',
      operationId: 'keyValueStore_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/key-value-stores/:storeId',
    describeRoute({
      summary: 'Update key-value store',
      description:
        "Updates a key-value store's name and general resource access level using a value specified by a JSON object\npassed in the PUT payload.\n\nThe response is the updated key-value store object, as returned by the [Get key-value store](/api/v2/key-value-store-get) API endpoint.\n",
      operationId: 'keyValueStore_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/key-value-stores/:storeId',
    describeRoute({
      summary: 'Delete key-value store',
      description: 'Deletes a key-value store.',
      operationId: 'keyValueStore_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/key-value-stores/:storeId/keys',
    describeRoute({
      summary: 'Get list of key-value store keys',
      description:
        'Returns a list of objects describing keys of a given key-value store, as\nwell as some information about the values (e.g. size).\n\nThis endpoint is paginated using `exclusiveStartKey` and `limit` parameters\n- see [Pagination](/api/v2#using-key) for more details.\n',
      operationId: 'keyValueStore_keys_get',
    }),
    validator(
      'param',
      v.object({ storeId: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })) }),
    ),
    validator(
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
    describeRoute({
      summary: 'Download key-value store records',
      description:
        'Downloads all records from the key-value store as a ZIP archive.\nEach record is stored as a separate file in the archive, with the filename equal to the record key.\n\nYou can optionally filter the records by `collection` or `prefix` to download only a subset of the store.\n',
      operationId: 'keyValueStore_records_get',
    }),
    validator(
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
    describeRoute({
      summary: 'Get key-value store record',
      description:
        'Gets a value stored in the key-value store under a specific key.\n\nThe response body has the same `Content-Encoding` header as it was set in\n[Set key-value store record](/api/v2/key-value-store-record-put).\n\nIf the request does not define the `Accept-Encoding` HTTP header with the\nright encoding, the record will be decompressed.\n\nMost HTTP clients support decompression by default. After using the HTTP\nclient with decompression support, the `Accept-Encoding` header is set by\nthe client and body is decompressed automatically.\n\nPlease note that for security reasons, Apify API can perform small modifications\nto HTML documents before they are served via this endpoint. To fetch the raw HTML\ncontent without any modifications, use the `attachment` query parameter.\n',
      operationId: 'keyValueStore_record_get',
    }),
    validator(
      'param',
      v.object({ recordKey: v.pipe(v.string(), v.metadata({ examples: ['someKey'] })) }),
    ),
    validator(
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
  .put(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    describeRoute({
      summary: 'Set key-value store record',
      description:
        'Stores a value under a specific key to the key-value store.\n\nThe value is passed as the PUT payload and it is stored with a MIME content\ntype defined by the `Content-Type` header and with encoding defined by the\n`Content-Encoding` header.\n\nTo save bandwidth, storage, and speed up your upload, send the request\npayload compressed with Gzip compression and add the `Content-Encoding: gzip`\nheader. It is possible to set up another compression type with `Content-Encoding`\nrequest header.\n\nBelow is a list of supported `Content-Encoding` types.\n\n* Brotli compression: `Content-Encoding: br`\n* Gzip compression: `Content-Encoding: gzip`\n* Zstandard compression: `Content-Encoding: zstd`\n* Deflate compression: `Content-Encoding: deflate`\n',
      operationId: 'keyValueStore_record_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    describeRoute({
      summary: 'Set key-value store record (POST)',
      description:
        'Stores a value under a specific key to the key-value store.\n\nThis endpoint is an alias for the [Set key-value store record](/api/v2/key-value-store-record-put) endpoint and behaves identically.\n',
      operationId: 'keyValueStore_record_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/key-value-stores/:storeId/records/:recordKey',
    describeRoute({
      summary: 'Delete key-value store record',
      description: 'Removes a record specified by a key from the key-value store.',
      operationId: 'keyValueStore_record_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v2/key-value-stores/:storeId/records/:recordKey',
    describeRoute({
      summary: 'Check if key-value store record exists',
      description: 'Check if a value is stored in the key-value store under a specific key.\n',
      operationId: 'keyValueStore_record_head',
      responses: {
        '200': { description: 'The record exists', headers: {} },
        '<<': {
          '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
          '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
          '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
          '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
          '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
          '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
        },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/datasets',
    describeRoute({
      tags: ['Storage/Datasets', 'Actor Runtime API/Datasets'],
      summary: 'Get list of datasets',
      description:
        "Lists all of a user's datasets.\n\nThe response is a JSON array of objects,\nwhere each object contains basic information about one dataset.\n\nBy default, the objects are sorted by the `createdAt` field in ascending\norder, therefore you can use pagination to incrementally fetch all datasets while new\nones are still being created. To sort them in descending order, use `desc=1`\nparameter. The endpoint supports pagination using `limit` and `offset`\nparameters and it will not return more than 1000 array elements.\n",
      operationId: 'datasets_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.intersect([
                    v.lazy(
                      () =>
                        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                    ),
                    v.object({
                      unnamed: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the listing was filtered to only unnamed datasets.',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                      ),
                      items: v.array(
                        v.object({
                          id: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })),
                          name: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['d7b9MDYsbtX5L7XAj'] }),
                            ),
                          ),
                          userId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['tbXmWu7GCxnyYtSiL'] }),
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
                          itemCount: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.metadata({ examples: [7] }),
                          ),
                          cleanItemCount: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.metadata({ examples: [5] }),
                          ),
                          actId: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
                            ),
                          ),
                          actRunId: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] }),
                            ),
                          ),
                          title: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['My Dataset'] }),
                            ),
                          ),
                          username: v.optional(
                            v.pipe(v.string(), v.metadata({ examples: ['janedoe'] })),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Storage/Datasets', 'Actor Runtime API/Datasets'],
      summary: 'Create dataset',
      description:
        'Creates a dataset and returns its object.\nKeep in mind that data stored under unnamed dataset follows [data retention period](https://docs.apify.com/platform/storage#data-retention).\nIt creates a dataset with the given name if the parameter name is used.\nIf a dataset with the given name already exists then returns its object.\n',
      operationId: 'datasets_post',
      responses: {
        '200': {
          description:
            'Returns the existing dataset object if a dataset with the given name already exists.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    data: v.object({
                      id: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })),
                      name: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.metadata({ examples: ['d7b9MDYsbtX5L7XAj'] }),
                        ),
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
                      fields: v.optional(
                        v.pipe(v.nullable(v.array(v.string())), v.description('')),
                      ),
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
                                      properties: {
                                        linkUrl: { label: 'Link URL', format: 'link' },
                                      },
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
                          examples: [
                            'https://console.apify.com/storage/datasets/27TmTznX9YPeAYhkC',
                          ],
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
                            readCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [22] }),
                            ),
                            writeCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [3] }),
                            ),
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
              ),
            },
          },
        },
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example: 'https://api.apify.com/v2/datasets/WkzbQMuFYuamGv3YF',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1datasets/post/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'query',
      v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['eshop-items'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/datasets/:datasetId',
    describeRoute({
      summary: 'Get dataset',
      description:
        'Returns dataset object for given dataset ID.\n\nThis does not return dataset items, only information about the storage itself.\nTo retrieve dataset items, use the [Get dataset items](/api/v2/dataset-items-get) endpoint.\n\n:::note\n\nKeep in mind that attributes `itemCount` and `cleanItemCount` are not propagated right away after data are pushed into a dataset.\n\n:::\n\nThere is a short period (up to 5 seconds) during which these counters may not match with exact counts in dataset items.\n',
      operationId: 'dataset_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/datasets/:datasetId',
    describeRoute({
      summary: 'Update dataset',
      description:
        "Updates a dataset's name and general resource access level using a value specified by a JSON object passed in the PUT payload.\nThe response is the updated dataset object, as returned by the [Get dataset](/api/v2/dataset-get) API endpoint.\n",
      operationId: 'dataset_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/datasets/:datasetId',
    describeRoute({
      summary: 'Delete dataset',
      description: 'Deletes a specific dataset.',
      operationId: 'dataset_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/datasets/:datasetId/items',
    describeRoute({
      tags: ['Storage/Datasets', 'Actor Runtime API/Datasets'],
      summary: 'Get dataset items',
      description:
        'Returns data stored in the dataset in a desired format.\n\n### Response format\n\nThe format of the response depends on <code>format</code> query parameter.\n\nThe <code>format</code> parameter can have one of the following values:\n<code>json</code>, <code>jsonl</code>, <code>xml</code>, <code>html</code>,\n<code>csv</code>, <code>xlsx</code> and <code>rss</code>.\n\nThe following table describes how each format is treated.\n\n<table>\n  <tr>\n    <th>Format</th>\n    <th>Items</th>\n  </tr>\n  <tr>\n    <td><code>json</code></td>\n    <td rowspan="3">The response is a JSON, JSONL or XML array of raw item objects.</td>\n  </tr>\n  <tr>\n    <td><code>jsonl</code></td>\n  </tr>\n  <tr>\n    <td><code>xml</code></td>\n  </tr>\n  <tr>\n    <td><code>html</code></td>\n    <td rowspan="3">The response is a HTML, CSV or XLSX table, where columns correspond to the\n    properties of the item and rows correspond to each dataset item.</td>\n  </tr>\n  <tr>\n    <td><code>csv</code></td>\n  </tr>\n  <tr>\n    <td><code>xlsx</code></td>\n  </tr>\n  <tr>\n    <td><code>rss</code></td>\n    <td colspan="2">The response is a RSS file. Each item is displayed as child elements of one\n    <code>&lt;item&gt;</code>.</td>\n  </tr>\n</table>\n\nNote that CSV, XLSX and HTML tables are limited to 2000 columns and the column names cannot be longer than 200 characters.\nJSON, XML and RSS formats do not have such restrictions.\n\n### Hidden fields\n\nThe top-level fields starting with the `#` character are considered hidden.\nThese are useful to store debugging information and can be omitted from the output by providing the `skipHidden=1` or `clean=1` query parameters.\nFor example, if you store the following object to the dataset:\n\n```\n{\n    productName: "iPhone Xs",\n    description: "Welcome to the big screens."\n    #debug: {\n        url: "https://www.apple.com/lae/iphone-xs/",\n        crawledAt: "2019-01-21T16:06:03.683Z"\n    }\n}\n```\n\nThe `#debug` field will be considered as hidden and can be omitted from the\nresults. This is useful to\nprovide nice cleaned data to end users, while keeping debugging info\navailable if needed. The Dataset object\nreturned by the API contains the number of such clean items in the`dataset.cleanItemCount` property.\n\n### XML format extension\n\nWhen exporting results to XML or RSS formats, the names of object properties become XML tags and the corresponding values become tag\'s children. For example, the following JavaScript object:\n\n```\n{\n    name: "Paul Newman",\n    address: [\n        { type: "home", street: "21st", city: "Chicago" },\n        { type: "office", street: null, city: null }\n    ]\n}\n```\n\nwill be transformed to the following XML snippet:\n\n```\n<name>Paul Newman</name>\n<address>\n  <type>home</type>\n  <street>21st</street>\n  <city>Chicago</city>\n</address>\n<address>\n  <type>office</type>\n  <street/>\n  <city/>\n</address>\n```\n\nIf the JavaScript object contains a property named `@` then its sub-properties are exported as attributes of the parent XML\nelement.\nIf the parent XML element does not have any child elements then its value is taken from a JavaScript object property named `#`.\n\nFor example, the following JavaScript object:\n\n```\n{\n  "address": [{\n    "@": {\n      "type": "home"\n    },\n    "street": "21st",\n    "city": "Chicago"\n  },\n  {\n    "@": {\n      "type": "office"\n    },\n    "#": \'unknown\'\n  }]\n}\n```\n\nwill be transformed to the following XML snippet:\n\n```\n<address type="home">\n  <street>21st</street>\n  <city>Chicago</city>\n</address>\n<address type="office">unknown</address>\n```\n\nThis feature is also useful to customize your RSS feeds generated for various websites.\n\nBy default the whole result is wrapped in a `<items>` element and each page object is wrapped in a `<item>` element.\nYou can change this using <code>xmlRoot</code> and <code>xmlRow</code> url parameters.\n\n### Pagination\n\nThe generated response supports [pagination](#/introduction/pagination).\nThe pagination is always performed with the granularity of a single item, regardless whether <code>unwind</code> parameter was provided.\nBy default, the **Items** in the response are sorted by the time they were stored to the database, therefore you can use pagination to incrementally fetch the items as they are being added.\nNo limit exists to how many items can be returned in one response.\n\nIf you specify `desc=1` query parameter, the results are returned in the reverse order than they were stored (i.e. from newest to oldest items).\nNote that only the order of **Items** is reversed, but not the order of the `unwind` array elements.\n',
      operationId: 'dataset_items_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/datasets/:datasetId/items',
    describeRoute({
      tags: ['Storage/Datasets', 'Actor Runtime API/Datasets'],
      summary: 'Store items in dataset',
      description:
        "Appends an item or an array of items to the end of the dataset.\nThe POST payload is a JSON object or a JSON array of objects to save into the dataset.\n\nIf the data you attempt to store in the dataset is invalid (meaning any of the items received by the API fails the validation), the whole request is discarded and the API will return a response with status code 400.\nFor more information about dataset schema validation, see [Dataset schema](https://docs.apify.com/platform/actors/development/actor-definition/dataset-schema/validation).\n\n**IMPORTANT:** The limit of request payload size for the dataset is 5 MB. If the array exceeds the size, you'll need to split it into a number of smaller arrays.\n\nTo save bandwidth and speed up your upload, you can send the request payload compressed and set the `Content-Encoding` header accordingly.\n\nBelow is a list of supported `Content-Encoding` types.\n\n* Brotli: `Content-Encoding: br`\n* Gzip: `Content-Encoding: gzip`\n* Zstandard: `Content-Encoding: zstd`\n* Deflate: `Content-Encoding: deflate`\n",
      operationId: 'dataset_items_post',
    }),
    validator(
      'param',
      v.object({ datasetId: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })) }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ 'content-encoding': v.picklist(['br', 'gzip', 'zstd', 'deflate', 'identity']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v2/datasets/:datasetId/items',
    describeRoute({
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {},
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '<<': {
          '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
          '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
          '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
          '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
          '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
        },
      },
      deprecated: false,
      summary: 'Get dataset items headers',
      description:
        'Returns only the HTTP headers for the dataset items endpoint, without the response body.\nThis is useful to check pagination metadata or verify access without downloading the full dataset.\n',
      operationId: 'dataset_items_head',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/datasets/:datasetId/statistics',
    describeRoute({
      tags: ['Storage/Datasets', 'Actor Runtime API/Datasets'],
      summary: 'Get dataset statistics',
      description:
        'Returns statistics for given dataset.\n\nProvides only [field statistics](https://docs.apify.com/platform/actors/development/actor-definition/dataset-schema/validation#dataset-field-statistics).\n',
      operationId: 'dataset_statistics_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/request-queues',
    describeRoute({
      tags: ['Storage/Request queues', 'Actor Runtime API/Request queues'],
      summary: 'Get list of request queues',
      description:
        "Lists all of a user's request queues. The response is a JSON array of\nobjects, where each object\ncontains basic information about one queue.\n\nBy default, the objects are sorted by the `createdAt` field in ascending order,\ntherefore you can use pagination to incrementally fetch all queues while new\nones are still being created. To sort them in descending order, use `desc=1`\nparameter. The endpoint supports pagination using `limit` and `offset`\nparameters and it will not return more than 1000\narray elements.\n",
      operationId: 'requestQueues_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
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
                              v.description(
                                'Whether the listing was filtered to only unnamed request queues.',
                              ),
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
                                      v.description(
                                        'The username of the user who owns the request queue.',
                                      ),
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
                                      v.description(
                                        'The ID of the Actor that created this request queue.',
                                      ),
                                    ),
                                  ),
                                  actRunId: v.optional(
                                    v.pipe(
                                      v.nullable(v.string()),
                                      v.description(
                                        'The ID of the Actor run that created this request queue.',
                                      ),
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
                                            v.description(
                                              'The storage size in bytes of requests stored in S3.',
                                            ),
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
                                v.description(
                                  'A shortened request queue object for list responses.',
                                ),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('query', v.partial(v.object({ ownership: Paths1v21datasetsGetParameters4Schema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues',
    describeRoute({
      tags: ['Storage/Request queues', 'Actor Runtime API/Request queues'],
      summary: 'Create request queue',
      description:
        'Creates a request queue and returns its object.\nKeep in mind that requests stored under unnamed queue follows [data\nretention period](https://docs.apify.com/platform/storage#data-retention).\n\nIt creates a queue of given name if the parameter name is used. If a queue\nwith the given name already exists then the endpoint returns\nits object.\n',
      operationId: 'requestQueues_post',
      responses: {
        '200': {
          description:
            'Returns the existing request queue object if a queue with the given name already exists.',
          content: {
            'application/json': {
              schema: resolver(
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
                            v.description(
                              'The ID of the Actor run that created this request queue.',
                            ),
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
                                storageBytes: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The total storage size in bytes used by the request queue.',
                                  ),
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
              ),
            },
          },
        },
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example: 'https://api.apify.com/v2/request-queues/WkzbQMuFYuamGv3YF',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1request-queues/post/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'query',
      v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['example-com'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/request-queues/:queueId',
    describeRoute({
      summary: 'Get request queue',
      description: 'Returns queue object for given queue ID.',
      operationId: 'requestQueue_get',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/request-queues/:queueId',
    describeRoute({
      summary: 'Update request queue',
      description:
        "Updates a request queue's name and general resource access level using a value specified by a JSON object\npassed in the PUT payload.\n\nThe response is the updated request queue object, as returned by the\n[Get request queue](/api/v2/request-queue-get) API endpoint.\n",
      operationId: 'requestQueue_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/request-queues/:queueId',
    describeRoute({
      summary: 'Delete request queue',
      description: 'Deletes given queue.',
      operationId: 'requestQueue_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues/:queueId/requests/batch',
    describeRoute({
      tags: ['Storage/Request queues', 'Actor Runtime API/Request queues'],
      summary: 'Batch add requests to request queue',
      description:
        'Adds requests to the queue in batch. The maximum requests in batch is limited\nto 25. The response contains an array of unprocessed and processed requests.\nIf any add operation fails because the request queue rate limit is exceeded\nor an internal failure occurs,\nthe failed request is returned in the unprocessedRequests response\nparameter.\nYou can resend these requests to add. It is recommended to use an\nexponential backoff algorithm for these retries.\nIf a request with the same `uniqueKey` was already present in the queue,\nthen it returns an ID of the existing request.\n',
      operationId: 'requestQueue_requests_batch_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/request-queues/:queueId/requests/batch',
    describeRoute({
      summary: 'Batch delete requests from request queue',
      description:
        'Batch-deletes given requests from the queue. The number of requests in a\nbatch is limited to 25. The response contains an array of unprocessed and\nprocessed requests.\nIf any delete operation fails because the request queue rate limit is\nexceeded or an internal failure occurs,\nthe failed request is returned in the `unprocessedRequests` response\nparameter.\nYou can re-send these delete requests. It is recommended to use an\nexponential backoff algorithm for these retries.\nEach request is identified by its ID or uniqueKey parameter. You can use\neither of them to identify the request.\n',
      operationId: 'requestQueue_requests_batch_delete',
    }),
    validator('header', v.object({ 'content-type': v.literal('application/json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/request-queues/:queueId/requests/unlock',
    describeRoute({
      summary: 'Unlock requests in request queue',
      description:
        'Unlocks requests in the queue that are currently locked by the client.\n\n* If the client is within an Actor run, it unlocks all requests locked by that specific run plus all requests locked by the same clientKey.\n* If the client is outside of an Actor run, it unlocks all requests locked using the same clientKey.\n',
      operationId: 'requestQueue_requests_unlock_post',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/request-queues/:queueId/requests',
    describeRoute({
      summary: 'List requests in request queue',
      description:
        'Returns a list of requests. This endpoint is paginated using\ncursor (pagination by `exclusiveStartId` is deprecated) and limit parameters.\n',
      operationId: 'requestQueue_requests_get',
    }),
    validator(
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
    describeRoute({
      summary: 'Add request to request queue',
      description:
        'Adds request to the queue. Response contains ID of the request and info if\nrequest was already present in the queue or handled.\n\nIf request with same `uniqueKey` was already present in the queue then\nreturns an ID of existing request.\n',
      operationId: 'requestQueue_requests_post',
    }),
    validator(
      'query',
      v.partial(v.object({ forefront: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/request-queues/:queueId/requests/:requestId',
    describeRoute({
      tags: ['Storage/Request queues/Requests', 'Actor Runtime API/Request queues'],
      summary: 'Get request from request queue',
      description: 'Returns request from queue.',
      operationId: 'requestQueue_request_get',
    }),
    validator(
      'param',
      v.object({ requestId: v.pipe(v.string(), v.metadata({ examples: ['xpsmkDlspokDSmklS'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/request-queues/:queueId/requests/:requestId',
    describeRoute({
      tags: ['Storage/Request queues/Requests', 'Actor Runtime API/Request queues'],
      summary: 'Update request in request queue',
      description:
        'Updates a request in a queue. Mark request as handled by setting\n`request.handledAt = new Date()`.\nIf `handledAt` is set, the request will be removed from head of the queue (and unlocked, if applicable).\n',
      operationId: 'requestQueue_request_put',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/request-queues/:queueId/requests/:requestId',
    describeRoute({
      summary: 'Delete request from request queue',
      description: 'Deletes given request from queue.',
      operationId: 'requestQueue_request_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/request-queues/:queueId/head',
    describeRoute({
      summary: 'Get request queue head',
      description:
        'Returns given number of first requests from the queue.\n\nThe response contains the `hadMultipleClients` boolean field which indicates\nthat the queue was accessed by more than one client (with unique or empty\n`clientKey`).\nThis field is used by [Apify SDK](https://sdk.apify.com) to determine\nwhether the local cache is consistent with the request queue, and thus\noptimize performance of certain operations.\n',
      operationId: 'requestQueue_head_get',
    }),
    validator(
      'param',
      v.object({ queueId: v.pipe(v.string(), v.metadata({ examples: ['WkzbQMuFYuamGv3YF'] })) }),
    ),
    validator(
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
    describeRoute({
      tags: ['Storage/Request queues/Requests locks', 'Actor Runtime API/Request queues'],
      summary: 'Get and lock request queue head',
      description:
        'Returns the given number of first requests from the queue and locks them for\nthe given time.\n\nIf this endpoint locks the request, no other client or run will be able to get and\nlock these requests.\n\nThe response contains the `hadMultipleClients` boolean field which indicates\nthat the queue was accessed by more than one client (with unique or empty\n`clientKey`).\n',
      operationId: 'requestQueue_head_lock_post',
    }),
    validator(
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
    describeRoute({
      summary: 'Prolong lock on request in request queue',
      description:
        'Prolongs request lock. The request lock can be prolonged only by the client\nthat has locked it using [Get and lock head\noperation](#/request-queue-head-lock-post).\n\nThe clientKey identifier is used for locking and unlocking requests.\nYou can delete or prolong the lock only for requests that were locked by the same client key or from the same Actor run.\n',
      operationId: 'requestQueue_request_lock_put',
    }),
    validator(
      'query',
      v.partial(v.object({ forefront: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/request-queues/:queueId/requests/:requestId/lock',
    describeRoute({
      summary: 'Delete lock on request in request queue',
      description:
        'Deletes a request lock. The request lock can be deleted only by the client\nthat has locked it using [Get and lock head\noperation](#/request-queue-head-lock-post).\n\nThe clientKey identifier is used for locking and unlocking requests.\nYou can delete or prolong the lock only for requests that were locked by the same client key or from the same Actor run.\n',
      operationId: 'requestQueue_request_lock_delete',
    }),
    validator(
      'query',
      v.partial(v.object({ forefront: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    describeRoute({
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Get list of webhooks',
      description:
        'Gets the list of webhooks that the user created.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\nBy default, the records are sorted by the `createdAt` field in ascending\norder. To sort the records in descending order, use the `desc=1`\nparameter.\n',
      operationId: 'webhooks_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                          userId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['wRsJZtadYvn4mBZmm'] }),
                          ),
                          isAdHoc: v.optional(
                            v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
                          ),
                          isApifyIntegration: v.optional(
                            v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                          ),
                          isEnabled: v.optional(
                            v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                          ),
                          actionType: v.optional(
                            v.pipe(v.string(), v.metadata({ examples: ['HTTP_REQUEST'] })),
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
                            v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['Notify on failure'] }),
                            ),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    describeRoute({
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Create webhook',
      description:
        'Creates a new webhook with settings provided by the webhook object passed as\nJSON in the payload.\nThe response is the created webhook object.\n\nTo avoid duplicating a webhook, use the `idempotencyKey` parameter in the\nrequest body.\nMultiple calls to create a webhook with the same `idempotencyKey` will only\ncreate the webhook with the first call and return the existing webhook on\nsubsequent calls.\nIdempotency keys must be unique, so use a UUID or another random string with\nenough entropy.\n\nTo assign the new webhook to an Actor or task, the request body must contain\n`requestUrl`, `eventTypes`, and `condition` properties.\n\n* `requestUrl` is the webhook\'s target URL, to which data is sent as a POST\nrequest with a JSON payload.\n* `eventTypes` is a list of events that will trigger the webhook, e.g. when\nthe Actor run succeeds.\n* `condition` should be an object containing the ID of the Actor or task to\nwhich the webhook will be assigned.\n* `payloadTemplate` is a JSON-like string, whose syntax is extended with the\nuse of variables.\n* `headersTemplate` is a JSON-like string, whose syntax is extended with the\nuse of variables. Following values will be re-written to defaults: "host",\n"Content-Type", "X-Apify-Webhook", "X-Apify-Webhook-Dispatch-Id",\n"X-Apify-Request-Origin"\n* `description` is an optional string.\n* `shouldInterpolateStrings` is a boolean indicating whether to interpolate\nvariables contained inside strings in the `payloadTemplate`\n\n```\n    "isAdHoc" : false,\n    "requestUrl" : "https://example.com",\n    "eventTypes" : [\n        "ACTOR.RUN.SUCCEEDED",\n        "ACTOR.RUN.ABORTED"\n    ],\n    "condition" : {\n        "actorId": "5sTMwDQywwsLzKRRh",\n        "actorTaskId" : "W9bs9JE9v7wprjAnJ"\n    },\n    "payloadTemplate": "",\n    "headersTemplate": "",\n    "description": "my awesome webhook",\n    "shouldInterpolateStrings": false,\n```\n\n**Important**: The request must specify the `Content-Type: application/json`\nHTTP header.\n',
      operationId: 'webhooks_post',
      responses: {
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example: 'https://api.apify.com/v2/webhook/zdc3Pyhyz3m8vjDeM',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    data: v.lazy(
                      () =>
                        Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
                    ),
                  }),
                  v.description('Response containing webhook data.'),
                ),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': {
          description: 'Not found - the requested resource does not exist.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1store/get/responses/400/content/application~1json/schema',
              },
              example: {
                error: {
                  type: 'record-not-found',
                  message: 'The requested resource was not found.',
                },
              },
            },
          },
        },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Get webhook',
      description: 'Gets webhook object with all details.',
      operationId: 'webhook_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1webhooks/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ webhookId: v.pipe(v.string(), v.metadata({ examples: ['pVJtoTelgYUq4qJOt'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/webhooks/:webhookId',
    describeRoute({
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Update webhook',
      description:
        "Updates a webhook using values specified by a webhook object passed as JSON\nin the POST payload.\nIf the object does not define a specific property, its value will not be\nupdated.\n\nThe response is the full webhook object as returned by the\n[Get webhook](/api/v2/webhook-get) endpoint.\n\nThe request needs to specify the `Content-Type: application/json` HTTP\nheader!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n",
      operationId: 'webhook_put',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1webhooks/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
  .delete(
    '/v2/webhooks/:webhookId',
    describeRoute({
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Delete webhook',
      description: 'Deletes a webhook.',
      operationId: 'webhook_delete',
      responses: {
        '204': {
          description: '',
          headers: {},
          content: { 'application/json': { schema: resolver(v.object({})), example: {} } },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks/:webhookId/test',
    describeRoute({
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: 'Test webhook',
      description: 'Tests a webhook. Creates a webhook dispatch with a dummy payload.',
      operationId: 'webhook_test_post',
      responses: {
        '201': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                          actorId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['vvE7iMKuMc5qTHHsR'] }),
                          ),
                          actorRunId: v.optional(
                            v.pipe(v.string(), v.metadata({ examples: ['JgwXN9BdwxGcu9MMF'] })),
                          ),
                          actorBuildId: v.optional(
                            v.pipe(v.string(), v.metadata({ examples: ['HG7ML7M8z78YcAPEB'] })),
                          ),
                          actorTaskId: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['zRLp8SDOZz2NyLg7K'] }),
                            ),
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
                                v.description(
                                  'ID of the webhook. The API returns it under `_id`, not `id`.',
                                ),
                                v.metadata({ examples: ['YiKoxjkaS9gjGTqhF'] }),
                              ),
                              actionType: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['HTTP_REQUEST'] }),
                              ),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId/dispatches',
    describeRoute({
      tags: ['Webhooks/Webhooks', 'Actor Runtime API/Webhooks'],
      summary: "Get list of webhook's dispatches",
      description: "Gets a given webhook's list of dispatches.",
      operationId: 'webhook_webhookDispatches_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1webhook-dispatches/get/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhook-dispatches',
    describeRoute({
      tags: ['Webhooks/Webhook dispatches', 'Actor Runtime API/Webhooks'],
      summary: 'Get list of webhook dispatches',
      description:
        'Gets the list of webhook dispatches that the user have.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters\nand it will not return more than 1000 records.\nBy default, the records are sorted by the `createdAt` field in ascending\norder. To sort the records in descending order, use the `desc=1`\nparameter.\n',
      operationId: 'webhookDispatches_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhook-dispatches/:dispatchId',
    describeRoute({
      tags: ['Webhooks/Webhook dispatches', 'Actor Runtime API/Webhooks'],
      summary: 'Get webhook dispatch',
      description: 'Gets webhook dispatch object with all details.',
      operationId: 'webhookDispatch_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1webhooks~1{webhookId}~1test/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ dispatchId: v.pipe(v.string(), v.metadata({ examples: ['Zib4xbZsmvZeK55ua'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules',
    describeRoute({
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Get list of schedules',
      description:
        'Gets the list of schedules that the user created.\n\nThe endpoint supports pagination using the `limit` and `offset` parameters.\nIt will not return more than 1000 records.\n\nBy default, the records are sorted by the `createdAt` field in ascending\norder. To sort the records in descending order, use the `desc=1` parameter.\n',
      operationId: 'schedules_get',
      responses: {
        '200': {
          description: '',
          headers: { $ref: '#/paths/~1v2~1store/get/responses/200/headers' },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                                    id: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['ZReCs7hkdieq8ZUki'] }),
                                    ),
                                    type: v.literal('RUN_ACTOR'),
                                    actorId: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['HKhKmiCMrDgu9eXeE'] }),
                                    ),
                                  }),
                                  v.object({
                                    id: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['ZReCs7hkdieq8ZUki'] }),
                                    ),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules',
    describeRoute({
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Create schedule',
      description:
        "Creates a new schedule with settings provided by the schedule object passed\nas JSON in the payload. The response is the created schedule object.\n\nThe request needs to specify the `Content-Type: application/json` HTTP header!\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n",
      operationId: 'schedules_post',
      responses: {
        '201': {
          description: '',
          headers: {
            Location: {
              content: {
                'text/plain': {
                  schema: { type: 'string' },
                  example: 'https://api.apify.com/v2/schedules/asdLZtadYvn4mBZmm',
                },
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                        v.pipe(
                          v.nullable(v.string()),
                          v.metadata({ examples: ['Schedule of actor ...'] }),
                        ),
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
                                      cronExpression: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['0 8 * * *'] }),
                                      ),
                                      timezone: v.pipe(
                                        v.string(),
                                        v.metadata({ examples: ['UTC'] }),
                                      ),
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
                              appId: v.pipe(
                                v.nullable(v.string()),
                                v.description('ID of the integration app.'),
                              ),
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
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['c6KfSgoQzFhMk3etc'] }),
                              ),
                              type: v.literal('RUN_ACTOR'),
                              actorId: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                              ),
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
                              id: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['c6KfSgoQzFhMk3etc'] }),
                              ),
                              type: v.literal('RUN_ACTOR_TASK'),
                              actorTaskId: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                              ),
                              input: v.optional(v.union([v.object({}), v.null()])),
                            }),
                          ]),
                        ),
                        v.description(''),
                      ),
                    }),
                  ]),
                }),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '409': { $ref: '#/paths/~1v2~1actors/post/responses/409' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Get schedule',
      description: 'Gets the schedule object with all details.',
      operationId: 'schedule_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1schedules/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ scheduleId: v.pipe(v.string(), v.metadata({ examples: ['asdLZtadYvn4mBZmm'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/schedules/:scheduleId',
    describeRoute({
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Update schedule',
      description:
        "Updates a schedule using values specified by a schedule object passed as\nJSON in the POST payload. If the object does not define a specific property,\nits value will not be updated.\n\nThe response is the full schedule object as returned by the\n[Get schedule](/api/v2/schedule-get) endpoint.\n\n**The request needs to specify the `Content-Type: application/json` HTTP\nheader!**\n\nWhen providing your API authentication token, we recommend using the\nrequest's `Authorization` header, rather than the URL.\nFor details, see [Authentication](/api/v2#authentication).\n",
      operationId: 'schedule_put',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1schedules/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '409': { $ref: '#/paths/~1v2~1actors/post/responses/409' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('json', Paths1v21schedulesPostRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/schedules/:scheduleId',
    describeRoute({
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Delete schedule',
      description: 'Deletes a schedule.',
      operationId: 'schedule_delete',
      responses: {
        '204': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.object({}), v.metadata({ examples: [{}] }))),
              example: {},
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:scheduleId/invoke',
    describeRoute({
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Invoke schedule',
      description:
        "Immediately runs all actions of the schedule, the same way as the **Run now** button in Apify Console.\n\nThe invocation is recorded in the [schedule log](/api/v2/schedule-log-get). It doesn't change the schedule's\n`lastRunAt` or `nextRunAt`. The response doesn't contain the started runs.\n",
      operationId: 'schedule_invoke_post',
      responses: {
        '201': {
          description: '',
          headers: {},
          content: { 'application/json': { schema: resolver(v.object({})), example: {} } },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/:scheduleId/log',
    describeRoute({
      tags: ['Schedules', 'Actor Runtime API/Schedules'],
      summary: 'Get schedule log',
      description:
        'Gets the schedule log as a JSON array containing information about up to a\n1000 invocations of the schedule.\n',
      operationId: 'schedule_log_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
              ),
              example: {
                data: [
                  {
                    message: 'Schedule invoked',
                    level: 'INFO',
                    createdAt: '2019-03-26T12:28:00.370Z',
                  },
                  {
                    message:
                      'Cannot start Actor task \\"iEvfA6pm6DWjRTGxS\\": Provided input must be object, got \\"string\\" instead.',
                    level: 'ERROR',
                    createdAt: '2019-03-26T12:30:00.325Z',
                  },
                ],
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/store',
    describeRoute({
      tags: ['Store'],
      summary: 'Get list of Actors in Store',
      description:
        'Gets the list of public Actors in Apify Store. You can use `search`\nparameter to search Actors by string in title, name, description, username\nand readme.\nIf you need detailed info about a specific Actor, use the [Get Actor](/api/v2/actor-get) endpoint.\n\nWithout `search`, the endpoint supports pagination using the `limit` and\n`offset` parameters. It will not return more than 1,000 records per page.\n\nWith `search`, results are ranked by relevance and returned as a single\npage of at most 100 records. `offset` is ignored and there is no second\npage. `total` and `count` equal the number of returned items. To narrow\nthe results, use `category`, `username` or `pricingModel`.\n',
      operationId: 'store_get',
      responses: {
        '200': {
          description: '',
          headers: {
            'X-Apify-Pagination-Offset': {
              description: 'The offset of the first item in the current page.',
              content: { 'text/plain': { schema: { type: 'string' }, example: '0' } },
            },
            'X-Apify-Pagination-Limit': {
              description: 'The maximum number of items returned per page.',
              content: { 'text/plain': { schema: { type: 'string' }, example: '100' } },
            },
            'X-Apify-Pagination-Count': {
              description: 'The number of items returned in the current page.',
              content: { 'text/plain': { schema: { type: 'string' }, example: '100' } },
            },
            'X-Apify-Pagination-Total': {
              description: 'The total number of items available.',
              content: { 'text/plain': { schema: { type: 'string' }, example: '10204' } },
            },
            'X-Apify-Pagination-Desc': {
              description: 'Whether the items are sorted in descending order.',
              content: { 'text/plain': { schema: { type: 'string' }, example: 'false' } },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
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
                            title: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['My Public Actor'] }),
                            ),
                            name: v.pipe(v.string(), v.metadata({ examples: ['my-public-actor'] })),
                            username: v.pipe(v.string(), v.metadata({ examples: ['jane35'] })),
                            userFullName: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.metadata({ examples: ['Jane H. Doe'] }),
                              ),
                            ),
                            description: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.metadata({ examples: ['My public actor!'] }),
                              ),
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
                              v.pipe(
                                v.nullable(v.string()),
                                v.metadata({ examples: ['https://...'] }),
                              ),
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
                                  v.description(
                                    'The total number of Actor users, including its owner.',
                                  ),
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
                                    v.description(
                                      'The number of active users of the Actor in the last 7 days.',
                                    ),
                                    v.metadata({ examples: [2] }),
                                  ),
                                ),
                                totalUsers30Days: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'The number of active users of the Actor in the last 30 days.',
                                    ),
                                    v.metadata({ examples: [6] }),
                                  ),
                                ),
                                totalUsers90Days: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'The number of active users of the Actor in the last 90 days.',
                                    ),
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
                                  v.description(
                                    'The number of reviews the Actor has received in Apify Store.',
                                  ),
                                  v.metadata({ examples: [69] }),
                                ),
                              }),
                              v.description(
                                'Actor usage statistics and Apify Store metrics returned by the Store endpoint.',
                              ),
                            ),
                            currentPricingInfo: v.optional(
                              v.object({
                                pricingModel: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['FREE'] }),
                                ),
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
                                    v.description(
                                      'Per-event pricing configuration for pay-per-event Actors.',
                                    ),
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
                                    v.metadata({
                                      examples: [{ FREE: { tieredPricePerUnitUsd: 0.005 } }],
                                    }),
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
                                v.description(
                                  "Whether the Actor's developer has a verified identity.",
                                ),
                                v.metadata({ examples: [false] }),
                              ),
                            ),
                            badge: v.optional(
                              v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
                            ),
                            readmeSummary: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('A brief, LLM-generated readme summary'),
                              ),
                            ),
                            inputSchema: v.optional(
                              v.pipe(
                                v.object({
                                  type: v.pipe(v.string(), v.metadata({ examples: ['object'] })),
                                  properties: v.pipe(
                                    v.record(
                                      v.string(),
                                      v.partial(
                                        v.object({
                                          type: v.union([v.string(), v.array(v.string())]),
                                        }),
                                      ),
                                    ),
                                    v.metadata({
                                      examples: [
                                        {
                                          startUrls: { type: 'array' },
                                          maxItems: { type: 'integer' },
                                        },
                                      ],
                                    }),
                                  ),
                                  required: v.optional(
                                    v.pipe(
                                      v.array(v.string()),
                                      v.metadata({ examples: [['startUrls']] }),
                                    ),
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
              ),
            },
          },
        },
        '400': {
          description: 'Bad request - invalid input parameters or request body.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  error: v.partial(
                    v.object({
                      type: v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('Machine-processable error type identifier.'),
                      ),
                      message: v.pipe(
                        v.string(),
                        v.description('Human-readable error message describing what went wrong.'),
                      ),
                      data: v.pipe(
                        v.object({}),
                        v.description(
                          'Additional machine-readable details about the error. Present only for some error types.',
                        ),
                      ),
                    }),
                  ),
                }),
              ),
              example: {
                error: {
                  type: 'invalid-input',
                  message: 'Invalid input: The request body contains invalid data.',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - the authentication token is missing or not valid.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1store/get/responses/400/content/application~1json/schema',
              },
              examples: {
                'token-not-provided': {
                  summary: "The request doesn't include an API token.",
                  value: {
                    error: {
                      type: 'token-not-provided',
                      message: 'Authentication token was not provided',
                    },
                  },
                },
                'user-or-token-not-found': {
                  summary: "The API token isn't valid, or its user no longer exists.",
                  value: {
                    error: {
                      type: 'user-or-token-not-found',
                      message: 'User was not found or authentication token is not valid',
                    },
                  },
                },
              },
            },
          },
        },
        '405': {
          description: 'Method not allowed.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1store/get/responses/400/content/application~1json/schema',
              },
              example: {
                error: {
                  type: 'method-not-allowed',
                  message:
                    'This API end-point can only be accessed using the following HTTP methods: OPTIONS,GET',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too many requests - rate limit exceeded.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1store/get/responses/400/content/application~1json/schema',
              },
              example: {
                error: {
                  type: 'rate-limit-exceeded',
                  message: 'You have exceeded the rate limit. Please try again later.',
                },
              },
            },
          },
        },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Logs', 'Actor Runtime API/Logs'],
      summary: 'Get Actor build or run log',
      description: 'Retrieves logs for a specific Actor build or run.\n',
      operationId: 'log_get',
      security: [{ httpBearer: [] }, { apiKey: [] }, {}],
    }),
    validator(
      'param',
      v.object({
        buildOrRunId: v.pipe(v.string(), v.metadata({ examples: ['HG7ML7M8z78YcAPE'] })),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['Users', 'Actor Runtime API/Users'],
      summary: 'Get public user data',
      description:
        'Returns public information about a specific user account, similar to what\ncan be seen on public profile pages (e.g. https://apify.com/apify).\n\nThis operation requires no authentication token.\n\nWhen the request is authenticated with an API token of the requested user account, or with a token\nthat impersonates it, the response also contains the private information, the same as in\n[Get private user data](/api/v2/users-me-get). Tokens with limited permissions never receive it.\n',
      operationId: 'user_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.union([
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/me',
    describeRoute({
      tags: ['Users', 'Actor Runtime API/Users'],
      summary: 'Get private user data',
      description:
        'Returns information about the current user account, including both public\nand private information.\n\nThe user account is identified by the provided authentication token.\n\nThe fields `plan`, `email` and `profile` are omitted when this endpoint is accessed from Actor run.\n',
      operationId: 'users_me_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    data: v.object({
                      id: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['YiKoxjkaS9gjGTqhF'] })),
                      ),
                      username: v.pipe(v.string(), v.metadata({ examples: ['myusername'] })),
                      profile: v.optional(
                        v.partial(
                          v.object({
                            bio: v.pipe(
                              v.nullable(v.string()),
                              v.metadata({
                                examples: ['I started web scraping in 1985 using Altair BASIC.'],
                              }),
                            ),
                            readme: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                "Markdown README shown on the user's public profile page.",
                              ),
                              v.metadata({
                                examples: ['### Hello world 👋🏻\nI build web scrapers.'],
                              }),
                            ),
                            name: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
                            pictureUrl: v.pipe(
                              v.nullable(v.pipe(v.string(), v.url())),
                              v.metadata({
                                examples: ['https://apify.com/img/anonymous_user_picture.png'],
                              }),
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
                              v.pipe(
                                v.nullable(v.string()),
                                v.metadata({ examples: ['ad78knd9Jkjd86'] }),
                              ),
                            ),
                            groups: v.array(
                              v.object({
                                id: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['Hsu2Sk8jPqxd3dNsB'] }),
                                  ),
                                ),
                                name: v.pipe(v.string(), v.metadata({ examples: ['Group1'] })),
                                description: v.pipe(
                                  v.nullable(v.string()),
                                  v.metadata({ examples: ['Group1 description'] }),
                                ),
                                availableCount: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.metadata({ examples: [10] }),
                                  ),
                                ),
                              }),
                            ),
                          }),
                          v.description(
                            'Proxy access info. Omitted when the user has no access to Apify Proxy.',
                          ),
                        ),
                      ),
                      plan: v.optional(
                        v.object({
                          id: v.optional(
                            v.pipe(v.string(), v.metadata({ examples: ['Personal'] })),
                          ),
                          description: v.optional(
                            v.pipe(
                              v.string(),
                              v.metadata({
                                examples: [
                                  'Cost-effective plan for freelancers, developers and students.',
                                ],
                              }),
                            ),
                          ),
                          isEnabled: v.optional(
                            v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                          ),
                          monthlyBasePriceUsd: v.optional(
                            v.pipe(v.number(), v.metadata({ examples: [49] })),
                          ),
                          monthlyUsageCreditsUsd: v.optional(
                            v.pipe(v.number(), v.metadata({ examples: [49] })),
                          ),
                          usageDiscountPercent: v.optional(
                            v.pipe(v.number(), v.metadata({ examples: [0] })),
                          ),
                          enabledPlatformFeatures: v.optional(
                            v.pipe(
                              v.array(v.string()),
                              v.metadata({
                                examples: [
                                  ['ACTORS', 'STORAGE', 'PROXY_SERPS', 'SCHEDULER', 'WEBHOOKS'],
                                ],
                              }),
                            ),
                          ),
                          maxMonthlyUsageUsd: v.optional(
                            v.pipe(v.number(), v.metadata({ examples: [9999] })),
                          ),
                          maxActorMemoryGbytes: v.optional(
                            v.pipe(v.number(), v.metadata({ examples: [32] })),
                          ),
                          maxMonthlyActorComputeUnits: v.optional(
                            v.pipe(v.number(), v.metadata({ examples: [1000] })),
                          ),
                          maxMonthlyResidentialProxyGbytes: v.optional(
                            v.pipe(v.number(), v.metadata({ examples: [10] })),
                          ),
                          maxMonthlyProxySerps: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [30000] }),
                            ),
                          ),
                          maxMonthlyExternalDataTransferGbytes: v.optional(
                            v.pipe(v.number(), v.metadata({ examples: [1000] })),
                          ),
                          maxActorCount: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [100] }),
                            ),
                          ),
                          maxActorTaskCount: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [1000] }),
                            ),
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
                          supportLevel: v.optional(
                            v.pipe(v.string(), v.metadata({ examples: ['COMMUNITY'] })),
                          ),
                          availableAddOns: v.optional(
                            v.pipe(v.array(v.string()), v.metadata({ examples: [[]] })),
                          ),
                          tier: v.optional(v.pipe(v.string(), v.metadata({ examples: ['FREE'] }))),
                          apiRateLimitBoosts: v.optional(
                            v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
                          ),
                          maxScheduleCount: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [100] }),
                            ),
                          ),
                          maxConcurrentActorRuns: v.optional(
                            v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
                          ),
                          planPricing: v.optional(
                            v.pipe(
                              v.looseObject({}),
                              v.description('Pricing details for this plan.'),
                            ),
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
                          planTags: v.optional(
                            v.pipe(v.array(v.string()), v.metadata({ examples: [[]] })),
                          ),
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
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [1000000] }),
                            ),
                          ),
                          maxPublicActorTaskCount: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [100] }),
                            ),
                          ),
                          maxPublicActorTaskCountPerActor: v.optional(
                            v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
                          ),
                          forceBillingInterval: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'If set, the plan can be subscribed only in this billing interval.',
                              ),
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
                              v.description(
                                'Marks the user as a paying customer even without a subscription.',
                              ),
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
                            v.metadata({
                              examples: [{ RESIDENTIAL: 1000, DATACENTER: 500, GOOGLE_SERP: 200 }],
                            }),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/me/usage/monthly',
    describeRoute({
      tags: ['Users/Usage'],
      summary: "Get user's monthly usage",
      description:
        "Returns a complete summary of your usage for the current monthly usage cycle,\nan overall sum, as well as a daily breakdown of usage. It is the same\ninformation you will see on your account's [Billing > Historical usage page](https://console.apify.com/billing/historical-usage). The information\nincludes your use of Actors, compute, data transfer, and storage.\n\nUsing the `date` parameter will show your usage in the monthly usage cycle that\nincludes that date.\n",
      operationId: 'users_me_usage_monthly_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                          baseUnitPriceUsd: v.optional(
                            v.pipe(v.number(), v.metadata({ examples: [0.25] })),
                          ),
                          amountAfterVolumeDiscountUsd: v.optional(
                            v.pipe(v.number(), v.metadata({ examples: [0.69611875] })),
                          ),
                          priceTiers: v.optional(
                            v.pipe(
                              v.array(
                                v.object({
                                  quantityAbove: v.pipe(v.number(), v.metadata({ examples: [0] })),
                                  discountPercent: v.pipe(
                                    v.number(),
                                    v.metadata({ examples: [100] }),
                                  ),
                                  tierQuantity: v.pipe(
                                    v.number(),
                                    v.metadata({ examples: [0.39] }),
                                  ),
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
                            v.description(
                              'A map of service usage item names to their usage details.',
                            ),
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'query',
      v.partial(v.object({ date: v.pipe(v.string(), v.metadata({ examples: ['2020-06-14'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/me/limits',
    describeRoute({
      tags: ['Users/Usage'],
      summary: "Get user's limits",
      description:
        "Returns a complete summary of your account's limits. It is the same\ninformation you will see on your account's [Limits page](https://console.apify.com/billing#/limits). The returned data\nincludes the current usage cycle, a summary of your limits, and your current usage.\n",
      operationId: 'users_me_limits_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                      maxMonthlyActorComputeUnits: v.pipe(
                        v.number(),
                        v.metadata({ examples: [1000] }),
                      ),
                      maxMonthlyExternalDataTransferGbytes: v.pipe(
                        v.number(),
                        v.metadata({ examples: [7] }),
                      ),
                      maxMonthlyProxySerps: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [50] }),
                      ),
                      maxMonthlyResidentialProxyGbytes: v.pipe(
                        v.number(),
                        v.metadata({ examples: [0.5] }),
                      ),
                      maxActorMemoryGbytes: v.pipe(v.number(), v.metadata({ examples: [16] })),
                      maxActorCount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [100] }),
                      ),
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
                      dataRetentionDays: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [90] }),
                      ),
                      maxScheduleCount: v.optional(
                        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
                      ),
                      maxMonthlyUnblockerUnits: v.optional(
                        v.pipe(v.number(), v.metadata({ examples: [1000000] })),
                      ),
                    }),
                    current: v.object({
                      monthlyUsageUsd: v.pipe(v.number(), v.metadata({ examples: [43] })),
                      monthlyActorComputeUnits: v.pipe(
                        v.number(),
                        v.metadata({ examples: [500.784475] }),
                      ),
                      monthlyExternalDataTransferGbytes: v.pipe(
                        v.number(),
                        v.metadata({ examples: [3.00861903931946] }),
                      ),
                      monthlyProxySerps: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [34] }),
                      ),
                      monthlyResidentialProxyGbytes: v.pipe(
                        v.number(),
                        v.metadata({ examples: [0.4] }),
                      ),
                      actorMemoryGbytes: v.pipe(v.number(), v.metadata({ examples: [8] })),
                      actorCount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [31] }),
                      ),
                      actorTaskCount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [130] }),
                      ),
                      activeActorJobCount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [0] }),
                      ),
                      teamAccountSeatCount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [5] }),
                      ),
                      scheduleCount: v.optional(
                        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [77] })),
                      ),
                      monthlyUnblockerUnits: v.optional(
                        v.pipe(v.number(), v.metadata({ examples: [1520] })),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/users/me/limits',
    describeRoute({
      tags: ['Users/Usage'],
      summary: "Update user's limits",
      description:
        "Updates the account's limits manageable on your account's [Limits page](https://console.apify.com/billing#/limits).\nSpecifically the: `maxMonthlyUsageUsd` and `dataRetentionDays` limits (see request body schema for more details).\n",
      operationId: 'users_me_limits_put',
      responses: {
        '201': {
          description: '',
          headers: {},
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Users/Usage'],
      summary: "Get user's monthly usage by ID",
      description:
        "Returns the same summary of monthly usage as [Get user's monthly usage](/api/v2/users-me-usage-monthly-get),\nfor an account given by its ID or username.\n\nYou can only access your own account, or the organization your API token belongs to. API tokens with\nlimited permissions can't use this endpoint.\n\nUsing the `date` parameter will show the usage in the monthly usage cycle that\nincludes that date.\n",
      operationId: 'users_usage_monthly_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1users~1me~1usage~1monthly/get/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
    ),
    validator(
      'query',
      v.partial(v.object({ date: v.pipe(v.string(), v.metadata({ examples: ['2020-06-14'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/limits',
    describeRoute({
      tags: ['Users/Usage'],
      summary: "Get user's limits by ID",
      description:
        "Returns the same summary of limits as [Get user's limits](/api/v2/users-me-limits-get), for an account given by\nits ID or username.\n\nYou can only access your own account, or the organization your API token belongs to. API tokens with\nlimited permissions can't use this endpoint.\n",
      operationId: 'users_limits_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1v2~1users~1me~1limits/get/responses/200/content/application~1json/schema',
              },
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/users/:userId/limits',
    describeRoute({
      tags: ['Users/Usage'],
      summary: "Update user's limits by ID",
      description:
        "Updates the same limits as [Update user's limits](/api/v2/users-me-limits-put), for an account given by its ID\nor username.\n\nYou can only access your own account, or the organization your API token belongs to. API tokens with\nlimited permissions can't use this endpoint.\nFor an organization, you also need the permission to manage the organization.\n",
      operationId: 'users_limits_put',
      responses: {
        '201': {
          description: '',
          headers: {},
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ userId: v.pipe(v.string(), v.metadata({ examples: ['HGzIk8z78YcAPEB'] })) }),
    ),
    validator('json', Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/integrations/git',
    describeRoute({
      tags: ['Users'],
      summary: 'Get git provider integrations',
      description:
        'Gets your connected git provider accounts (GitHub App, GitLab and Bitbucket), each with the workspaces you can\ncreate a repository in. Only authorized accounts are returned, and accounts whose access was revoked are left\nout.\n\nUse the `id` of an integration as the `providerId` in the\n[Create git repository](/api/v2/integrations-git-create-repo-post) and\n[Register deployment key](/api/v2/integrations-git-register-deployment-key-post) endpoints.\n',
      operationId: 'integrations_git_get',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
                            v.metadata({
                              examples: ['https://github.com/apps/apify/installations/new'],
                            }),
                          ),
                        ),
                      }),
                      v.description(
                        'A connected git provider account the user can create repositories through.',
                      ),
                    ),
                  ),
                }),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/integrations/git/:providerId/create-repo',
    describeRoute({
      tags: ['Users'],
      summary: 'Create git repository',
      description:
        'Creates a repository through a connected git account and commits the initial files into it, either the given\n`files` or the files of an Actor template archive (`templateArchiveUrl`).\n',
      operationId: 'integrations_git_createRepo_post',
      responses: {
        '201': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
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
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ providerId: v.pipe(v.string(), v.metadata({ examples: ['github-app'] })) }),
    ),
    validator(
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
    describeRoute({
      tags: ['Users'],
      summary: 'Register deployment key',
      description:
        "Registers the Actor's deployment key (a read-only SSH key generated for every Actor) on a repository through a\nconnected git account, so that Apify can clone the repository when building the Actor.\n\nYou need write access to the Actor. The repository's host must match the provider of the connected account.\nIf the key is already registered on the repository, nothing changes. On GitHub, registering the key on another\nrepository removes it from the previously linked one.\n",
      operationId: 'integrations_git_registerDeploymentKey_post',
      responses: {
        '201': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.object({
                    repoName: v.pipe(
                      v.string(),
                      v.description(
                        'The normalized URL of the repository the key is registered on.',
                      ),
                      v.metadata({ examples: ['https://github.com/janedoe/my-actor'] }),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '404': { $ref: '#/paths/~1v2~1webhooks/post/responses/404' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      v.object({ providerId: v.pipe(v.string(), v.metadata({ examples: ['github-app'] })) }),
    ),
    validator(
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
  .get('/v2/browser-info', describeRoute({ operationId: 'tools_browser_info_get' }), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/browser-info',
    describeRoute({ summary: 'Get browser info (PUT)', operationId: 'tools_browser_info_put' }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/browser-info',
    describeRoute({ summary: 'Get browser info (POST)', operationId: 'tools_browser_info_post' }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/browser-info',
    describeRoute({
      summary: 'Get browser info (DELETE)',
      operationId: 'tools_browser_info_delete',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tools/encode-and-sign',
    describeRoute({
      tags: ['Tools/Encoding'],
      summary: 'Encode and sign object',
      description:
        "Encodes and signs any JSON object. The encoded value includes a signature\ntied to the authenticated user's ID, which can later be verified using the\ndecode-and-verify endpoint.\n\n**Important**: The request must specify the `Content-Type: application/json`\nHTTP header.\n",
      operationId: 'tools_encode_and_sign_post',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.object({
                    encoded: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='],
                      }),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '401': { $ref: '#/paths/~1v2~1store/get/responses/401' },
        '403': { $ref: '#/paths/~1v2~1actors/get/responses/403' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tools/decode-and-verify',
    describeRoute({
      tags: ['Tools/Encoding'],
      summary: 'Decode and verify object',
      description:
        'Decodes and verifies an encoded value previously created by the\nencode-and-sign endpoint. Returns the original decoded object along with\ninformation about the user who encoded it and whether that user is verified.\n\n**Important**: The request must specify the `Content-Type: application/json`\nHTTP header.\n',
      operationId: 'tools_decode_and_verify_post',
      security: [],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.object({
                    decoded: v.pipe(
                      v.any(),
                      v.description('The original object that was encoded.'),
                    ),
                    encodedByUserId: v.pipe(
                      v.nullable(v.string()),
                      v.metadata({ examples: ['wRwJZtadYvn4mBZmm'] }),
                    ),
                    isVerifiedUser: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  }),
                }),
              ),
            },
          },
        },
        '400': { $ref: '#/paths/~1v2~1store/get/responses/400' },
        '405': { $ref: '#/paths/~1v2~1store/get/responses/405' },
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
