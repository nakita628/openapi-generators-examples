import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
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
                              Schema.String.annotate({
                                jsonSchemaExamples: ['Hello World Example'],
                              }),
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
                  }),
                ),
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
                Schema.toStandardSchemaV1(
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
                          description:
                            'Short description of the Actor, displayed in Apify Store and Console.',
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
                        description:
                          'The date and time the Actor was created. Follows the ISO 8601 format.',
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
                            description:
                              'The number of active users of the Actor in the last 7 days.',
                            jsonSchemaExamples: [2],
                          }),
                        ),
                        totalUsers30Days: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The number of active users of the Actor in the last 30 days.',
                            jsonSchemaExamples: [6],
                          }),
                        ),
                        totalUsers90Days: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The number of active users of the Actor in the last 90 days.',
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
                            description:
                              'The date and time the most recent run of the Actor started.',
                            jsonSchemaExamples: ['2019-07-08T14:01:05.546Z'],
                          }),
                        ),
                        actorReviewCount: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'The number of reviews the Actor has received in Apify Store.',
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
                            description:
                              'The number of users who bookmarked the Actor in Apify Store.',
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
                      }).annotate({
                        description: 'Usage statistics and Apify Store metrics for the Actor.',
                      }),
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
                        ).annotate({
                          description: "The Actor's pricing records, including past ones.",
                        }),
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
                          description:
                            'Human-readable name of the Actor, displayed in Apify Store and Console.',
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
                          description:
                            'Description of the Actor to display by search engines such as Google.',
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
                          Schema.Literals([
                            'NONE',
                            'RESIDENTIAL_PROXY_REQUIRED',
                            'UNDER_MAINTENANCE',
                          ]),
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
                          description:
                            'Whether the Actor is intended for developers. Set by Apify.',
                          jsonSchemaExamples: [false],
                        }),
                      ),
                      isSourceCodeHidden: Schema.Boolean.pipe(
                        Schema.withDecodingDefault(Effect.succeed(true)),
                      ).annotate({
                        description:
                          "Whether the Actor's source files are hidden on its detail page.",
                        jsonSchemaExamples: [true],
                      }),
                      hasNoDataset: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether the Actor stores results in a dataset. Set by Apify.',
                          jsonSchemaExamples: [false],
                        }),
                      ),
                    }),
                  }).annotate({ description: 'Response containing Actor data.' }),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      total: Schema.Number.check(Schema.isInt()).annotate({
                        jsonSchemaExamples: [5],
                      }),
                      items: Schema.Array(
                        Schema.suspend(
                          () =>
                            Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchemaPropertiesData,
                        ),
                      ).annotate({ description: '' }),
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ versionNumber: Schema.String.annotate({ jsonSchemaExamples: ['0.1'] }) }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      total: Schema.Number.check(Schema.isInt()).annotate({
                        jsonSchemaExamples: [5],
                      }),
                      items: Schema.Array(
                        Schema.suspend(
                          () =>
                            Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchemaPropertiesData,
                        ),
                      ).annotate({ description: '' }),
                    }),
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
                Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          envVarName: Schema.String.annotate({ jsonSchemaExamples: ['MY_ENV_VAR'] }),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          envVarName: Schema.String.annotate({ jsonSchemaExamples: ['MY_ENV_VAR'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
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
                      description:
                        'Paginated list of webhooks with all their fields, including `payloadTemplate`.',
                    }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      total: Schema.Number.check(Schema.isInt()).annotate({
                        jsonSchemaExamples: [1],
                      }),
                      items: Schema.Array(
                        Schema.Struct({
                          _id: Schema.String.annotate({
                            jsonSchemaExamples: ['kD9fm2Xp4cJq7Lw8N'],
                          }),
                          actorId: Schema.String.annotate({
                            jsonSchemaExamples: ['zdc3Pyhyz3m8vjDeM'],
                          }),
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
                                  jsonSchemaExamples: [
                                    'https://www.googleapis.com/auth/drive.file',
                                  ],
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
                              description:
                                "The public part of the connection's OAuth client configuration.",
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
                Schema.toStandardSchemaV1(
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
                            jsonSchemaExamples: [
                              'https://github.com/apify/my-actor/actions/runs/123456789',
                            ],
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
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [1000],
                              }),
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
                              Schema.NullOr(Schema.Boolean).annotate({
                                jsonSchemaExamples: [false],
                              }),
                            ),
                            betaPackages: Schema.optionalKey(
                              Schema.NullOr(Schema.Boolean).annotate({
                                jsonSchemaExamples: [false],
                              }),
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
                                description:
                                  'Whether this is a debug build. Present only on debug builds.',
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
                          description:
                            'Exit code of the build process. Set when the build finishes.',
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
                        Schema.isPattern(
                          /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
                        ),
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
                              description:
                                'URL of the git repository, present when sourceType is GIT_REPO.',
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
                                    jsonSchemaExamples: [
                                      "console.log('This is the main.js file');",
                                    ],
                                  }),
                                ),
                                name: Schema.String.annotate({
                                  description:
                                    "The path of the file relative to the Actor's root directory.",
                                  jsonSchemaExamples: ['src/main.js'],
                                }),
                              }).annotate({
                                description: "Represents a single file in the Actor's source code.",
                              }),
                            ).annotate({
                              description:
                                'Inline source files, present when sourceType is SOURCE_FILES.',
                            }),
                          ),
                          gitHubGistUrl: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'URL of the GitHub Gist, present when sourceType is GITHUB_GIST.',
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
                          description:
                            'Snapshot of the Actor version that this build was created from.',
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
                              Schema.String.annotate({
                                description: 'The description of the Actor.',
                              }),
                            ),
                            version: Schema.optionalKey(
                              Schema.String.check(Schema.isPattern(/^[0-9]+(\.[0-9]+)+$/)).annotate(
                                {
                                  description:
                                    'The version of the Actor, typically a dot-separated sequence of numbers (e.g., `0.1`, `1.0`, or `0.0.1`).',
                                },
                              ),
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
                                    description:
                                      'The ID of the template from which the Actor was created.',
                                  }),
                                ),
                                generatedBy: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The tool or model that generated the Actor.',
                                  }),
                                ),
                              }).annotate({
                                description: 'Additional information about the Actor.',
                              }),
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
                                  jsonSchemaExamples: [
                                    'get(input',
                                    'startUrls.length',
                                    '1) * 1024',
                                  ],
                                }),
                                Schema.Number.check(Schema.isInt()).annotate({
                                  jsonSchemaExamples: [1024],
                                }),
                              ]).annotate({
                                description:
                                  'Specifies the default amount of memory in megabytes to be used when the Actor is started. Can be an integer or a [dynamic memory expression](/actors/development/actor-definition/dynamic-actor-memory).',
                              }),
                            ),
                            minMemoryMbytes: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(128),
                              ).annotate({
                                description:
                                  'Specifies the minimum amount of memory in megabytes required by the Actor.',
                              }),
                            ),
                            maxMemoryMbytes: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(128),
                              ).annotate({
                                description:
                                  'Specifies the maximum amount of memory in megabytes required by the Actor.',
                              }),
                            ),
                            usesStandbyMode: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Specifies whether Standby mode is enabled for the Actor.',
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
                  }).annotate({ description: 'Response containing Actor build data.' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description: 'A standard OpenAPI 3.x JSON document.',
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
                Schema.toStandardSchemaV1(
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
                  }),
                ),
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
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
              example: { foo: 'bar' },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
              example: { bar: 'foo' },
            },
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
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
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
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    valid: Schema.Boolean.annotate({
                      description:
                        'Always `true`. The endpoint responds with `200` only when the input\npasses validation. Invalid input returns a `400` error.\n',
                    }),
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
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.1.234'] })),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beta'] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beta'] })),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: (() => {
                      const M0 = Schema.suspend(
                        () =>
                          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      )
                      const M1 = Schema.Struct({
                        items: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              jsonSchemaExamples: ['zdc3Pyhyz3m8vjDeM'],
                            }),
                            userId: Schema.String.annotate({
                              jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'],
                            }),
                            actId: Schema.String.annotate({
                              jsonSchemaExamples: ['asADASadYvn4mBZmm'],
                            }),
                            actName: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['my-actor'],
                              }),
                            ),
                            name: Schema.String.annotate({ jsonSchemaExamples: ['my-task'] }),
                            title: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['My task'],
                              }),
                            ),
                            username: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['janedoe'],
                              }),
                            ),
                            actUsername: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['janedoe'],
                              }),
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
                  }),
                ),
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
                Schema.toStandardSchemaV1(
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
                Schema.toStandardSchemaV1(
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
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [15],
                              }),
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
                        Schema.NullOr(
                          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                        ),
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
                                description:
                                  'Names of the task input fields displayed on the public task page.',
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
                                description:
                                  'Names of the dataset fields highlighted on the public task page.',
                              }),
                            ),
                            faq: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.Array(
                                  Schema.Struct({ question: Schema.String, answer: Schema.String }),
                                ),
                              ).annotate({
                                description:
                                  'Frequently asked questions displayed on the public task page.',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.suspend(
                      () =>
                        Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
                    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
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
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: (() => {
                      const M0 = Schema.suspend(
                        () =>
                          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      )
                      const M1 = Schema.Struct({
                        items: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              jsonSchemaExamples: ['YiKoxjkaS9gjGTqhF'],
                            }),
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
                            userId: Schema.String.annotate({
                              jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'],
                            }),
                            isAdHoc: Schema.optionalKey(
                              Schema.NullOr(Schema.Boolean).annotate({
                                jsonSchemaExamples: [false],
                              }),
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
                              Schema.NullOr(Schema.Boolean).annotate({
                                jsonSchemaExamples: [false],
                              }),
                            ),
                            shouldInterpolateStrings: Schema.optionalKey(
                              Schema.NullOr(Schema.Boolean).annotate({
                                jsonSchemaExamples: [false],
                              }),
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
                            ignoreSslErrors: Schema.Boolean.annotate({
                              jsonSchemaExamples: [false],
                            }),
                            doNotRetry: Schema.optionalKey(
                              Schema.NullOr(Schema.Boolean).annotate({
                                jsonSchemaExamples: [false],
                              }),
                            ),
                            requestUrl: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => URL.canParse(input)),
                                ),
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
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['kLcd8Z4dzXN1z3QzS'],
                                  }),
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
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['kLcd8Z4dzXN1z3QzS'],
                                  }),
                                ),
                                emailTo: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    jsonSchemaExamples: [['bob@example.com']],
                                  }),
                                ),
                                subject: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['Actor run finished'],
                                  }),
                                ),
                                body: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['Actor run {{resource.id}} finished.'],
                                  }),
                                ),
                                attachmentFormat: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    jsonSchemaExamples: ['csv'],
                                  }),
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
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['kLcd8Z4dzXN1z3QzS'],
                                  }),
                                ),
                                filename: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['results'] }),
                                ),
                                format: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    jsonSchemaExamples: ['json'],
                                  }),
                                ),
                                transformation: Schema.optionalKey(
                                  Schema.Struct({
                                    fields: Schema.optionalKey(
                                      Schema.Array(Schema.String).annotate({
                                        jsonSchemaExamples: [['title', 'url']],
                                      }),
                                    ),
                                    omit: Schema.optionalKey(
                                      Schema.Array(Schema.String).annotate({
                                        jsonSchemaExamples: [['html']],
                                      }),
                                    ),
                                  }).annotate({
                                    description:
                                      'Selects which dataset item fields are included in the output.',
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
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['kLcd8Z4dzXN1z3QzS'],
                                  }),
                                ),
                                repository: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['apify/apify-docs'],
                                  }),
                                ),
                                title: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['Actor run failed'],
                                  }),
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
                                    ).annotate({
                                      jsonSchemaExamples: ['2019-12-13T08:36:13.202Z'],
                                    }),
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
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      jsonSchemaExamples: [1],
                                    }),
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
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      ...Schema.Struct({
                        total: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({
                          description: 'The total number of items available across all pages.',
                          jsonSchemaExamples: [1],
                        }),
                        offset: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({
                          description: 'The starting position for this page of results.',
                          jsonSchemaExamples: [0],
                        }),
                        limit: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                        ).annotate({
                          description: 'The maximum number of items returned per page.',
                          jsonSchemaExamples: [1000],
                        }),
                        desc: Schema.Boolean.annotate({
                          description: 'Whether the results are sorted in descending order.',
                          jsonSchemaExamples: [false],
                        }),
                        count: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({
                          description: 'The number of items returned in this response.',
                          jsonSchemaExamples: [1],
                        }),
                      }).annotate({ description: 'Common pagination fields for list responses.' })
                        .fields,
                      ...Schema.Struct({
                        items: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'],
                            }),
                            actId: Schema.String.annotate({
                              jsonSchemaExamples: ['HDSasDasz78YcAPEB'],
                            }),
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
                            buildId: Schema.String.annotate({
                              jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'],
                            }),
                            buildNumber: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
                                ),
                              ).annotate({ jsonSchemaExamples: ['0.0.2'] }),
                            ),
                            buildNumberInt: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [10000],
                              }),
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
                Schema.toStandardSchemaV1(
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
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ jsonSchemaExamples: [0] }),
                        ),
                        rebootCount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ jsonSchemaExamples: [0] }),
                        ),
                        restartCount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ jsonSchemaExamples: [0] }),
                        ),
                        resurrectCount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ jsonSchemaExamples: [2] }),
                        ),
                        memAvgBytes: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [267874071.9] }),
                        ),
                        memMaxBytes: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ jsonSchemaExamples: [404713472] }),
                        ),
                        memCurrentBytes: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ jsonSchemaExamples: [0] }),
                        ),
                        cpuAvgUsage: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [33.7532101107538] }),
                        ),
                        cpuMaxUsage: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [169.650735534941] }),
                        ),
                        cpuCurrentUsage: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                        ),
                        netRxBytes: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ jsonSchemaExamples: [103508042] }),
                        ),
                        netTxBytes: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ jsonSchemaExamples: [4854600] }),
                        ),
                        durationMillis: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ jsonSchemaExamples: [248472] }),
                        ),
                        runTimeSecs: Schema.optionalKey(
                          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                            jsonSchemaExamples: [248.472],
                          }),
                        ),
                        metamorph: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ jsonSchemaExamples: [0] }),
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
                          jsonSchemaExamples: [
                            { 'actor-start': 1, 'page-crawled': 150, 'data-extracted': 75 },
                          ],
                        }),
                      ),
                      accountedChargedEventCounts: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
                        ).annotate({
                          description:
                            'A map of charged event types to the number of their charges that have already been accounted for billing. Present only for pay-per-event Actors.',
                          jsonSchemaExamples: [{ 'actor-start': 1, 'page-crawled': 150 }],
                        }),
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
                            description:
                              'Cost of a single pay-per-event event type charged during the run.',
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
                            description:
                              'Standby configuration of the run. Present only on Actor Standby runs.',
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
                          description:
                            'Present only when the run was started by a third-party integration.',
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
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description:
                            'URL of the run in Apify Console. Returned only by the [Get Actor run](/api/v2/actor-run-get) endpoint.',
                          jsonSchemaExamples: [
                            'https://console.apify.com/view/runs/HG7ML7M8z78YcAPEB',
                          ],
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
                            {
                              results: 'https://api.apify.com/v2/datasets/wmKPijuyDnPZAPRMk/items',
                            },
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
                          Schema.NullOr(
                            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                          ).annotate({ jsonSchemaExamples: [5] }),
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
                              .annotate({
                                description: 'Aliased key-value store IDs for this run.',
                              }),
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
                            Schema.isPattern(
                              /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
                            ),
                          ),
                        ).annotate({
                          description: 'Build number of the Actor build used for this run.',
                          jsonSchemaExamples: ['0.0.36'],
                        }),
                      ),
                      containerUrl: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description: 'URL of the container running the Actor.',
                          jsonSchemaExamples: ['https://g8kd8kbc5ge8.runs.apify.net'],
                        }),
                      ),
                      isContainerServerReady: Schema.optionalKey(
                        Schema.NullOr(Schema.Boolean).annotate({
                          description:
                            "Whether the container's HTTP server is ready to accept requests.",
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
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.0003],
                              }),
                            ),
                            DATASET_READS: Schema.optionalKey(
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.0001],
                              }),
                            ),
                            DATASET_WRITES: Schema.optionalKey(
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.0001],
                              }),
                            ),
                            KEY_VALUE_STORE_READS: Schema.optionalKey(
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.0001],
                              }),
                            ),
                            KEY_VALUE_STORE_WRITES: Schema.optionalKey(
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.00005],
                              }),
                            ),
                            KEY_VALUE_STORE_LISTS: Schema.optionalKey(
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.0001],
                              }),
                            ),
                            REQUEST_QUEUE_READS: Schema.optionalKey(
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.0001],
                              }),
                            ),
                            REQUEST_QUEUE_WRITES: Schema.optionalKey(
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.0001],
                              }),
                            ),
                            DATA_TRANSFER_INTERNAL_GBYTES: Schema.optionalKey(
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.001],
                              }),
                            ),
                            DATA_TRANSFER_EXTERNAL_GBYTES: Schema.optionalKey(
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.003],
                              }),
                            ),
                            PROXY_RESIDENTIAL_TRANSFER_GBYTES: Schema.optionalKey(
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.034],
                              }),
                            ),
                            PROXY_SERPS: Schema.optionalKey(
                              Schema.NullOr(Schema.Number).annotate({
                                jsonSchemaExamples: [0.003],
                              }),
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
                                  description:
                                    'Build tags of the build used for the metamorphed Actor.',
                                  jsonSchemaExamples: [['latest']],
                                }),
                              ),
                            }).annotate({
                              description:
                                'Information about a metamorph event that occurred during the run.',
                            }),
                          ),
                          Schema.Null,
                        ]).annotate({
                          description: 'List of metamorph events that occurred during the run.',
                        }),
                      ),
                      platformUsageBillingModel: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Indicates which party covers platform usage costs for this run.',
                          jsonSchemaExamples: ['USER'],
                        }),
                      ),
                    }).annotate({
                      description: 'Represents an Actor run and its associated data.',
                    }),
                  }),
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
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
              example: { bar: 'foo' },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
              example: { bar: 'foo' },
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
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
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
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.suspend(
                      () =>
                        Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['beta'] })),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Paths1v21actors1ActorId1runsGetResponses200ContentApplication1jsonSchema,
                ),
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
                Schema.toStandardSchemaV1(
                  Paths1v21actorRuns1RunIdPutResponses200ContentApplication1jsonSchema,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runId: Schema.String.annotate({ jsonSchemaExamples: ['3KH8gEpp4d8uQSe8T'] }),
        }),
      ),
    ),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.suspend(
                      () =>
                        Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
                    ),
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
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
    describeRoute({
      tags: ['Actor runs'],
      summary: 'Metamorph Actor run',
      description:
        'Transforms an Actor run into a run of another Actor with a new input.\n\nThis is useful if you want to use another Actor to finish the work\nof your current Actor run, without the need to create a completely new run\nand waiting for its finish.\n\nFor the users of your Actors, the metamorph operation is transparent, they\nwill just see your Actor got the work done.\n\nInternally, the system stops the Docker container corresponding to the Actor\nrun and starts a new container using a different Docker image.\n\nAll the default storages are preserved and the new input is stored under the\n`INPUT-METAMORPH-1` key in the same default key-value store.\n\nFor more information, see the [Actor docs](https://docs.apify.com/platform/actors/development/programming-interface/metamorph).\n',
      operationId: 'actorRun_metamorph_post',
    }),
    validator(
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
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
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
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'idempotency-key': Schema.String })),
    ),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: (() => {
                      const M0 = Schema.suspend(
                        () =>
                          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      )
                      const M1 = Schema.Struct({
                        items: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              jsonSchemaExamples: ['HG7ML7M8z78YcAPEB'],
                            }),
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
                              Schema.isPattern(
                                /^([0-9]|[1-9][0-9])\.([0-9]|[1-9][0-9])(\.[1-9][0-9]{0,4})$/,
                              ),
                            ).annotate({ jsonSchemaExamples: ['0.1.1'] }),
                            buildNumberInt: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [10000],
                              }),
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
                  }),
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
                Schema.toStandardSchemaV1(
                  Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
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
        '408': { $ref: '#/paths/~1v2~1actor-runs~1{runId}/get/responses/408' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildId: Schema.String.annotate({ jsonSchemaExamples: ['soSkq9ekdmfOslopH'] }),
        }),
      ),
    ),
    validator(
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
                Schema.toStandardSchemaV1(
                  Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchema,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description: 'A standard OpenAPI 3.x JSON document.',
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      total: Schema.Number.check(Schema.isInt()).annotate({
                        jsonSchemaExamples: [1],
                      }),
                      items: Schema.Array(
                        Schema.suspend(
                          () =>
                            Paths1v21actorOauthAccounts1AccountIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
                        ),
                      ),
                    }),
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
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      _id: Schema.String.annotate({ jsonSchemaExamples: ['Rk3mP8xQ2vN5tY7wZ'] }),
                      userId: Schema.String.annotate({ jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'] }),
                      connectionId: Schema.String.annotate({
                        jsonSchemaExamples: ['kD9fm2Xp4cJq7Lw8N'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: (() => {
                      const M0 = Schema.suspend(
                        () =>
                          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      )
                      const M1 = Schema.Struct({
                        unnamed: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the listing was filtered to only unnamed key-value stores.',
                            jsonSchemaExamples: [false],
                          }),
                        ),
                        items: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'],
                            }),
                            name: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['d7b9MDYsbtX5L7XAj'],
                              }),
                            ),
                            title: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['My Store'],
                              }),
                            ),
                            userId: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['BPWDBd7Z9c746JAnF'],
                              }),
                            ),
                            username: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['janedoe'],
                              }),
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
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    jsonSchemaExamples: [9],
                                  }),
                                ),
                                writeCount: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    jsonSchemaExamples: [3],
                                  }),
                                ),
                                deleteCount: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    jsonSchemaExamples: [6],
                                  }),
                                ),
                                listCount: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    jsonSchemaExamples: [2],
                                  }),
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
                  }),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownership: Schema.optionalKey(Paths1v21datasetsGetParameters4Schema) }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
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
                      consoleUrl: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          jsonSchemaExamples: [
                            'https://console.apify.com/storage/key-value-stores/27TmTznX9YPeAYhkC',
                          ],
                        }),
                      ),
                      keysPublicUrl: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description:
                            'A public link to access keys of the key-value store directly.',
                          jsonSchemaExamples: [
                            'https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/keys?signature=abc123',
                          ],
                        }),
                      ),
                      recordsPublicUrl: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description:
                            'A public link to access records of the key-value store directly.',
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
                            Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaExamples: [9],
                            }),
                          ),
                          writeCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaExamples: [3],
                            }),
                          ),
                          deleteCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaExamples: [6],
                            }),
                          ),
                          listCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaExamples: [2],
                            }),
                          ),
                          s3StorageBytes: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaExamples: [18],
                            }),
                          ),
                          storageBytes: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaExamples: [457225],
                            }),
                          ),
                        }),
                      ),
                    }),
                  }).annotate({ description: 'Response containing key-value store data.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Download key-value store records',
      description:
        'Downloads all records from the key-value store as a ZIP archive.\nEach record is stored as a separate file in the archive, with the filename equal to the record key.\n\nYou can optionally filter the records by `collection` or `prefix` to download only a subset of the store.\n',
      operationId: 'keyValueStore_records_get',
    }),
    validator(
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
    describeRoute({
      summary: 'Get key-value store record',
      description:
        'Gets a value stored in the key-value store under a specific key.\n\nThe response body has the same `Content-Encoding` header as it was set in\n[Set key-value store record](/api/v2/key-value-store-record-put).\n\nIf the request does not define the `Accept-Encoding` HTTP header with the\nright encoding, the record will be decompressed.\n\nMost HTTP clients support decompression by default. After using the HTTP\nclient with decompression support, the `Accept-Encoding` header is set by\nthe client and body is decompressed automatically.\n\nPlease note that for security reasons, Apify API can perform small modifications\nto HTML documents before they are served via this endpoint. To fetch the raw HTML\ncontent without any modifications, use the `attachment` query parameter.\n',
      operationId: 'keyValueStore_record_get',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ recordKey: Schema.String.annotate({ jsonSchemaExamples: ['someKey'] }) }),
      ),
    ),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: (() => {
                      const M0 = Schema.suspend(
                        () =>
                          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      )
                      const M1 = Schema.Struct({
                        unnamed: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the listing was filtered to only unnamed datasets.',
                            jsonSchemaExamples: [false],
                          }),
                        ),
                        items: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'],
                            }),
                            name: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['d7b9MDYsbtX5L7XAj'],
                              }),
                            ),
                            userId: Schema.String.annotate({
                              jsonSchemaExamples: ['tbXmWu7GCxnyYtSiL'],
                            }),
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
                            itemCount: Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaExamples: [7],
                            }),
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
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['My Dataset'],
                              }),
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
                  }),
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
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      id: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
                      name: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          jsonSchemaExamples: ['d7b9MDYsbtX5L7XAj'],
                        }),
                      ),
                      title: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          jsonSchemaExamples: ['My Dataset'],
                        }),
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
                      itemCount: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                      ).annotate({ jsonSchemaExamples: [7] }),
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
                        jsonSchemaExamples: [
                          'https://console.apify.com/storage/datasets/27TmTznX9YPeAYhkC',
                        ],
                      }),
                      itemsPublicUrl: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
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
                            Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaExamples: [22],
                            }),
                          ),
                          writeCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaExamples: [3],
                            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['eshop-items'] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
        }),
      ),
    ),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: (() => {
                      const M0 = Schema.suspend(
                        () =>
                          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      )
                      const M1 = Schema.Struct({
                        unnamed: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the listing was filtered to only unnamed request queues.',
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
                                description:
                                  'The timestamp when the request queue will expire and be deleted.',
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
                                description:
                                  'The ID of the Actor run that created this request queue.',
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
                                    description:
                                      'The number of times requests from the head were read.',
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
                                    description:
                                      'The storage size in bytes of requests stored in S3.',
                                    jsonSchemaExamples: [0],
                                  }),
                                ),
                                dynamodbStorageBytes: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'The storage size in bytes of requests stored in DynamoDB.',
                                    jsonSchemaExamples: [1024],
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Statistics about request queue operations and storage, as returned in request queue lists.',
                              }),
                            ),
                          }).annotate({
                            description: 'A shortened request queue object for list responses.',
                          }),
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
                    })().annotate({ description: 'A paginated list of request queues.' }),
                  }).annotate({ description: 'Response containing a list of request queues.' }),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownership: Schema.optionalKey(Paths1v21datasetsGetParameters4Schema) }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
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
                        description:
                          'The number of requests that are pending and have not been handled yet.',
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
                        jsonSchemaExamples: [
                          'https://api.apify.com/v2/request-queues/27TmTznX9YPeAYhkC',
                        ],
                      }),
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
                          storageBytes: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'The total storage size in bytes used by the request queue.',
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
                        }).annotate({
                          description: 'Statistics about request queue operations and storage.',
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
                    }).annotate({
                      description: 'A request queue object containing metadata and statistics.',
                    }),
                  }).annotate({ description: 'Response containing request queue data.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['example-com'] })),
        }),
      ),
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'content-type': Schema.Literal('application/json') }),
      ),
    ),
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
    describeRoute({
      summary: 'Add request to request queue',
      description:
        'Adds request to the queue. Response contains ID of the request and info if\nrequest was already present in the queue or handled.\n\nIf request with same `uniqueKey` was already present in the queue then\nreturns an ID of existing request.\n',
      operationId: 'requestQueue_requests_post',
    }),
    validator(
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
    describeRoute({
      tags: ['Storage/Request queues/Requests', 'Actor Runtime API/Request queues'],
      summary: 'Get request from request queue',
      description: 'Returns request from queue.',
      operationId: 'requestQueue_request_get',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String.annotate({ jsonSchemaExamples: ['xpsmkDlspokDSmklS'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueId: Schema.String.annotate({ jsonSchemaExamples: ['WkzbQMuFYuamGv3YF'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Storage/Request queues/Requests locks', 'Actor Runtime API/Request queues'],
      summary: 'Get and lock request queue head',
      description:
        'Returns the given number of first requests from the queue and locks them for\nthe given time.\n\nIf this endpoint locks the request, no other client or run will be able to get and\nlock these requests.\n\nThe response contains the `hadMultipleClients` boolean field which indicates\nthat the queue was accessed by more than one client (with unique or empty\n`clientKey`).\n',
      operationId: 'requestQueue_head_lock_post',
    }),
    validator(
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
    describeRoute({
      summary: 'Prolong lock on request in request queue',
      description:
        'Prolongs request lock. The request lock can be prolonged only by the client\nthat has locked it using [Get and lock head\noperation](#/request-queue-head-lock-post).\n\nThe clientKey identifier is used for locking and unlocking requests.\nYou can delete or prolong the lock only for requests that were locked by the same client key or from the same Actor run.\n',
      operationId: 'requestQueue_request_lock_put',
    }),
    validator(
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
    describeRoute({
      summary: 'Delete lock on request in request queue',
      description:
        'Deletes a request lock. The request lock can be deleted only by the client\nthat has locked it using [Get and lock head\noperation](#/request-queue-head-lock-post).\n\nThe clientKey identifier is used for locking and unlocking requests.\nYou can delete or prolong the lock only for requests that were locked by the same client key or from the same Actor run.\n',
      operationId: 'requestQueue_request_lock_delete',
    }),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: (() => {
                      const M0 = Schema.suspend(
                        () =>
                          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      )
                      const M1 = Schema.Struct({
                        items: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              jsonSchemaExamples: ['YiKoxjkaS9gjGTqhF'],
                            }),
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
                            userId: Schema.String.annotate({
                              jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'],
                            }),
                            isAdHoc: Schema.optionalKey(
                              Schema.NullOr(Schema.Boolean).annotate({
                                jsonSchemaExamples: [false],
                              }),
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
                              Schema.NullOr(Schema.Boolean).annotate({
                                jsonSchemaExamples: [false],
                              }),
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
                            ignoreSslErrors: Schema.Boolean.annotate({
                              jsonSchemaExamples: [false],
                            }),
                            doNotRetry: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                            requestUrl: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => URL.canParse(input)),
                                ),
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
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.suspend(
                      () =>
                        Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
                    ),
                  }).annotate({ description: 'Response containing webhook data.' }),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      id: Schema.String.annotate({ jsonSchemaExamples: ['asdLZtadYvn4mBZmm'] }),
                      userId: Schema.String.annotate({ jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'] }),
                      webhookId: Schema.String.annotate({
                        jsonSchemaExamples: ['asdLZtadYvn4mBZmm'],
                      }),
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
                            actorId: Schema.String.annotate({
                              jsonSchemaExamples: ['vvE7iMKuMc5qTHHsR'],
                            }),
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
                                description:
                                  'ID of the webhook. The API returns it under `_id`, not `id`.',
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
                                Schema.String.check(
                                  Schema.makeFilter((input) => URL.canParse(input)),
                                ),
                              ).annotate({
                                description:
                                  'URL of the HTTP request sent by the webhook. It is `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                                jsonSchemaExamples: ['https://example.com/webhook'],
                              }),
                            ),
                            isAdHoc: Schema.optionalKey(
                              Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                            ),
                            isApifyIntegration: Schema.optionalKey(
                              Schema.NullOr(Schema.Boolean).annotate({
                                jsonSchemaExamples: [false],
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
                          }).annotate({
                            description: 'A summary of the webhook that triggered this dispatch.',
                          }),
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
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['{"foo": "bar"}'],
                              }),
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
                Schema.toStandardSchemaV1(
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
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dispatchId: Schema.String.annotate({ jsonSchemaExamples: ['Zib4xbZsmvZeK55ua'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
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
                                    id: Schema.String.annotate({
                                      jsonSchemaExamples: ['ZReCs7hkdieq8ZUki'],
                                    }),
                                    type: Schema.Literal('RUN_ACTOR'),
                                    actorId: Schema.String.annotate({
                                      jsonSchemaExamples: ['HKhKmiCMrDgu9eXeE'],
                                    }),
                                  }),
                                  Schema.Struct({
                                    id: Schema.String.annotate({
                                      jsonSchemaExamples: ['ZReCs7hkdieq8ZUki'],
                                    }),
                                    type: Schema.Literal('RUN_ACTOR_TASK'),
                                    actorTaskId: Schema.String.annotate({
                                      jsonSchemaExamples: ['HKhKmiCMrDgu9eXeE'],
                                    }),
                                  }),
                                ]),
                              ).annotate({ description: '' }),
                            })
                            const isAll = (
                              input: unknown,
                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                        : Effect.fail(
                                            new SchemaIssue.InvalidValue(undefined, merged),
                                          )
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
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      ...Schema.Struct({
                        id: Schema.String.annotate({ jsonSchemaExamples: ['asdLZtadYvn4mBZmm'] }),
                        userId: Schema.String.annotate({
                          jsonSchemaExamples: ['wRsJZtadYvn4mBZmm'],
                        }),
                        name: Schema.String.annotate({ jsonSchemaExamples: ['my-schedule'] }),
                        cronExpression: Schema.String.annotate({
                          jsonSchemaExamples: ['* * * * *'],
                        }),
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
                              id: Schema.String.annotate({
                                jsonSchemaExamples: ['c6KfSgoQzFhMk3etc'],
                              }),
                              type: Schema.Literal('RUN_ACTOR'),
                              actorId: Schema.String.annotate({
                                jsonSchemaExamples: ['jF8GGEvbEg4Au3NLA'],
                              }),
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
                              id: Schema.String.annotate({
                                jsonSchemaExamples: ['c6KfSgoQzFhMk3etc'],
                              }),
                              type: Schema.Literal('RUN_ACTOR_TASK'),
                              actorTaskId: Schema.String.annotate({
                                jsonSchemaExamples: ['jF8GGEvbEg4Au3NLA'],
                              }),
                              input: Schema.optionalKey(
                                Schema.Union([Schema.Struct({}), Schema.Null]),
                              ),
                            }),
                          ]),
                        ).annotate({ description: '' }),
                      }).fields,
                    }),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(Paths1v21schedulesPostRequestBodyContentApplication1jsonSchema),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
              ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['Schedule invoked'],
                        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: (() => {
                      const M0 = Schema.suspend(
                        () =>
                          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      )
                      const M1 = Schema.Struct({
                        items: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              jsonSchemaExamples: ['zdc3Pyhyz3m8vjDeM'],
                            }),
                            title: Schema.String.annotate({
                              jsonSchemaExamples: ['My Public Actor'],
                            }),
                            name: Schema.String.annotate({
                              jsonSchemaExamples: ['my-public-actor'],
                            }),
                            username: Schema.String.annotate({ jsonSchemaExamples: ['jane35'] }),
                            userFullName: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['Jane H. Doe'],
                              }),
                            ),
                            description: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['My public actor!'],
                              }),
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
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['https://...'],
                              }),
                            ),
                            userPictureUrl: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => URL.canParse(input)),
                                ),
                              ).annotate({ jsonSchemaExamples: ['https://...'] }),
                            ),
                            url: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => URL.canParse(input)),
                                ),
                              ).annotate({ jsonSchemaExamples: ['https://...'] }),
                            ),
                            stats: Schema.Struct({
                              totalUsers: Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'The total number of Actor users, including its owner.',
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
                                  description:
                                    'The number of active users of the Actor in the last 7 days.',
                                  jsonSchemaExamples: [2],
                                }),
                              ),
                              totalUsers30Days: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of active users of the Actor in the last 30 days.',
                                  jsonSchemaExamples: [6],
                                }),
                              ),
                              totalUsers90Days: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'The number of active users of the Actor in the last 90 days.',
                                  jsonSchemaExamples: [6],
                                }),
                              ),
                              actorReviewRating: Schema.Number.annotate({
                                description: 'The average rating of the Actor in Apify Store.',
                                jsonSchemaExamples: [4.7],
                              }),
                              actorReviewCount: Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'The number of reviews the Actor has received in Apify Store.',
                                jsonSchemaExamples: [69],
                              }),
                            }).annotate({
                              description:
                                'Actor usage statistics and Apify Store metrics returned by the Store endpoint.',
                            }),
                            currentPricingInfo: Schema.optionalKey(
                              Schema.Struct({
                                pricingModel: Schema.String.annotate({
                                  jsonSchemaExamples: ['FREE'],
                                }),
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
                                  Schema.NullOr(Schema.String).annotate({
                                    jsonSchemaExamples: [null],
                                  }),
                                ),
                                minimalMaxTotalChargeUsd: Schema.optionalKey(
                                  Schema.NullOr(Schema.Number).annotate({
                                    jsonSchemaExamples: [0.5],
                                  }),
                                ),
                                pricingPerEvent: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.Record(Schema.String, Schema.Unknown),
                                  ).annotate({
                                    description:
                                      'Per-event pricing configuration for pay-per-event Actors.',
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
                                    Schema.Struct({
                                      tieredPricePerUnitUsd: Schema.optionalKey(Schema.Number),
                                    }),
                                  ).annotate({
                                    description:
                                      'Price per unit for each pricing tier. Present only for tiered `PRICE_PER_DATASET_ITEM` pricing.',
                                    jsonSchemaExamples: [
                                      { FREE: { tieredPricePerUnitUsd: 0.005 } },
                                    ],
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
                                description:
                                  "Whether the Actor's developer has a verified identity.",
                                jsonSchemaExamples: [false],
                              }),
                            ),
                            badge: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
                            ),
                            readmeSummary: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'A brief, LLM-generated readme summary',
                              }),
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
                                  Schema.Array(Schema.String).annotate({
                                    jsonSchemaExamples: [['startUrls']],
                                  }),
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
              ),
            },
          },
        },
        '400': {
          description: 'Bad request - invalid input parameters or request body.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.Literals([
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
                        ]).annotate({ description: 'Machine-processable error type identifier.' }),
                      ),
                      message: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Human-readable error message describing what went wrong.',
                        }),
                      ),
                      data: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'Additional machine-readable details about the error. Present only for some error types.',
                        }),
                      ),
                    }),
                  }),
                ),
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
    describeRoute({
      tags: ['Logs', 'Actor Runtime API/Logs'],
      summary: 'Get Actor build or run log',
      description: 'Retrieves logs for a specific Actor build or run.\n',
      operationId: 'log_get',
      security: [{ httpBearer: [] }, { apiKey: [] }, {}],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildOrRunId: Schema.String.annotate({ jsonSchemaExamples: ['HG7ML7M8z78YcAPE'] }),
        }),
      ),
    ),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      data: Schema.Struct({
                        username: Schema.String.annotate({
                          jsonSchemaExamples: ['d7b9MDYsbtX5L7XAj'],
                        }),
                        profile: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesProfile,
                          ),
                        ),
                      }),
                    }),
                    Schema.suspend(
                      () => Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0,
                    ),
                    Schema.suspend(
                      () => Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1,
                    ),
                  ]),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: ['HGzIk8z78YcAPEB'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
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
                                jsonSchemaExamples: [
                                  'I started web scraping in 1985 using Altair BASIC.',
                                ],
                              }),
                            ),
                            readme: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  "Markdown README shown on the user's public profile page.",
                                jsonSchemaExamples: ['### Hello world 👋🏻\nI build web scrapers.'],
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['Jane Doe'] }),
                            ),
                            pictureUrl: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => URL.canParse(input)),
                                ),
                              ).annotate({
                                jsonSchemaExamples: [
                                  'https://apify.com/img/anonymous_user_picture.png',
                                ],
                              }),
                            ),
                            githubUsername: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['torvalds.'],
                              }),
                            ),
                            websiteUrl: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(
                                  Schema.makeFilter((input) => URL.canParse(input)),
                                ),
                              ).annotate({ jsonSchemaExamples: ['http://www.example.com'] }),
                            ),
                            twitterUsername: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['@BillGates'],
                              }),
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
                              Schema.NullOr(Schema.String).annotate({
                                jsonSchemaExamples: ['ad78knd9Jkjd86'],
                              }),
                            ),
                            groups: Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['Hsu2Sk8jPqxd3dNsB'],
                                  }),
                                ),
                                name: Schema.String.annotate({ jsonSchemaExamples: ['Group1'] }),
                                description: Schema.NullOr(Schema.String).annotate({
                                  jsonSchemaExamples: ['Group1 description'],
                                }),
                                availableCount: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    jsonSchemaExamples: [10],
                                  }),
                                ),
                              }),
                            ),
                          }).annotate({
                            description:
                              'Proxy access info. Omitted when the user has no access to Apify Proxy.',
                          }),
                        ),
                        plan: Schema.optionalKey(
                          Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['Personal'] }),
                            ),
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
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [30000],
                              }),
                            ),
                            maxMonthlyExternalDataTransferGbytes: Schema.optionalKey(
                              Schema.Number.annotate({ jsonSchemaExamples: [1000] }),
                            ),
                            maxActorCount: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [100],
                              }),
                            ),
                            maxActorTaskCount: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [1000],
                              }),
                            ),
                            dataRetentionDays: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [14],
                              }),
                            ),
                            availableProxyGroups: Schema.suspend(
                              () =>
                                Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1PropertiesDataPropertiesPlanPropertiesAvailableProxyGroups,
                            ),
                            teamAccountSeatCount: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [1],
                              }),
                            ),
                            supportLevel: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['COMMUNITY'] }),
                            ),
                            availableAddOns: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [[]] }),
                            ),
                            tier: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['FREE'] }),
                            ),
                            apiRateLimitBoosts: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [0],
                              }),
                            ),
                            maxScheduleCount: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [100],
                              }),
                            ),
                            maxConcurrentActorRuns: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [25],
                              }),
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
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [1000000],
                              }),
                            ),
                            maxPublicActorTaskCount: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [100],
                              }),
                            ),
                            maxPublicActorTaskCountPerActor: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaExamples: [10],
                              }),
                            ),
                            forceBillingInterval: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'If set, the plan can be subscribed only in this billing interval.',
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
                                description:
                                  'Marks the user as a paying customer even without a subscription.',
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
                        isPaying: Schema.optionalKey(
                          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                        ),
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
                            jsonSchemaExamples: [
                              { RESIDENTIAL: 1000, DATACENTER: 500, GOOGLE_SERP: 200 },
                            ],
                          }),
                        }),
                        effectivePlatformFeatures: Schema.suspend(
                          () =>
                            Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeatures,
                        ),
                        isPaying: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      }).annotate({
                        description: 'Reduced user data with only the fields Apify Proxy reads.',
                      }),
                    }),
                  ]),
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
                Schema.toStandardSchemaV1(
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
                          baseAmountUsd: Schema.Number.annotate({
                            jsonSchemaExamples: [0.69611875],
                          }),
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
                                discountPercent: Schema.Number.annotate({
                                  jsonSchemaExamples: [100],
                                }),
                                tierQuantity: Schema.Number.annotate({
                                  jsonSchemaExamples: [0.39],
                                }),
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
                            description:
                              'A map of service usage item names to their usage details.',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2020-06-14'] })),
        }),
      ),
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
                Schema.toStandardSchemaV1(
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
                        maxMonthlyActorComputeUnits: Schema.Number.annotate({
                          jsonSchemaExamples: [1000],
                        }),
                        maxMonthlyExternalDataTransferGbytes: Schema.Number.annotate({
                          jsonSchemaExamples: [7],
                        }),
                        maxMonthlyProxySerps: Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [50],
                        }),
                        maxMonthlyResidentialProxyGbytes: Schema.Number.annotate({
                          jsonSchemaExamples: [0.5],
                        }),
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
                          Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [100],
                          }),
                        ),
                        maxMonthlyUnblockerUnits: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [1000000] }),
                        ),
                      }),
                      current: Schema.Struct({
                        monthlyUsageUsd: Schema.Number.annotate({ jsonSchemaExamples: [43] }),
                        monthlyActorComputeUnits: Schema.Number.annotate({
                          jsonSchemaExamples: [500.784475],
                        }),
                        monthlyExternalDataTransferGbytes: Schema.Number.annotate({
                          jsonSchemaExamples: [3.00861903931946],
                        }),
                        monthlyProxySerps: Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [34],
                        }),
                        monthlyResidentialProxyGbytes: Schema.Number.annotate({
                          jsonSchemaExamples: [0.4],
                        }),
                        actorMemoryGbytes: Schema.Number.annotate({ jsonSchemaExamples: [8] }),
                        actorCount: Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [31],
                        }),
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
                          Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [77],
                          }),
                        ),
                        monthlyUnblockerUnits: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [1520] }),
                        ),
                      }),
                    }),
                  }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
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
    validator(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: ['HGzIk8z78YcAPEB'] }),
        }),
      ),
    ),
    validator(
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: ['HGzIk8z78YcAPEB'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema,
      ),
    ),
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
                Schema.toStandardSchemaV1(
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
                        description:
                          'A connected git provider account the user can create repositories through.',
                      }),
                    ),
                  }),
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
                Schema.toStandardSchemaV1(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({ jsonSchemaExamples: ['github-app'] }),
        }),
      ),
    ),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      repoName: Schema.String.annotate({
                        description:
                          'The normalized URL of the repository the key is registered on.',
                        jsonSchemaExamples: ['https://github.com/janedoe/my-actor'],
                      }),
                    }),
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
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({ jsonSchemaExamples: ['github-app'] }),
        }),
      ),
    ),
    validator(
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      encoded: Schema.String.annotate({
                        jsonSchemaExamples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='],
                      }),
                    }),
                  }),
                ),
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
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Struct({
                      decoded: Schema.Unknown.annotate({
                        description: 'The original object that was encoded.',
                      }),
                      encodedByUserId: Schema.NullOr(Schema.String).annotate({
                        jsonSchemaExamples: ['wRwJZtadYvn4mBZmm'],
                      }),
                      isVerifiedUser: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    }),
                  }),
                ),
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
