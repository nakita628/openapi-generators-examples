import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      Type.Object({
                        items: Type.Array(
                          Type.Object({
                            id: Type.String({ examples: ['br9CKmk457'] }),
                            createdAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-10-29T07:34:24.202Z'],
                            }),
                            modifiedAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-10-30T07:34:24.202Z'],
                            }),
                            name: Type.String({ examples: ['MyAct'] }),
                            username: Type.String({ examples: ['janedoe'] }),
                            title: Type.Optional(
                              Type.String({ examples: ['Hello World Example'] }),
                            ),
                            stats: Type.Optional(
                              Type.Union([
                                Paths1v21actorsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStats,
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ),
                      }),
                    ]),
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
      toStandardSchemaV1(
        Type.Object({
          my: Type.Optional(
            Codec(
              Type.String({
                examples: ['true'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['0'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['1000'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('stats.lastRunStartedAt')], {
              examples: ['createdAt'],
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Object({
                        id: Type.String({
                          description: 'The ID of the Actor.',
                          examples: ['zdc3Pyhyz3m8vjDeM'],
                        }),
                        userId: Type.String({
                          description: 'The ID of the user who owns the Actor.',
                          examples: ['wRsJZtadYvn4mBZmm'],
                        }),
                        name: Type.String({
                          description: 'The name of the Actor.',
                          examples: ['google-search-extractor'],
                        }),
                        username: Type.String({
                          description: 'The username of the Actor owner.',
                          examples: ['compass'],
                        }),
                        description: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'Short description of the Actor, displayed in Apify Store and Console.',
                              examples: ['Extract data from hundreds of places fast.'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        restartOnError: Type.Optional(
                          Type.Union([
                            Type.Boolean({ examples: [false], deprecated: true }),
                            Type.Null(),
                          ]),
                        ),
                        isPublic: Type.Boolean({
                          description: 'Whether the Actor is available to users in Apify Store.',
                          examples: [false],
                        }),
                        actorPermissionLevel: Type.Optional(
                          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
                        ),
                        createdAt: Type.String({
                          format: 'date-time',
                          description:
                            'The date and time the Actor was created. Follows the ISO 8601 format.',
                          examples: ['2019-07-08T11:27:57.401Z'],
                        }),
                        modifiedAt: Type.String({
                          format: 'date-time',
                          description:
                            'The date and time the Actor was last modified. Follows the ISO 8601 format.',
                          examples: ['2019-07-08T14:01:05.546Z'],
                        }),
                        stats: Type.Object(
                          {
                            totalBuilds: Type.Optional(
                              Type.Integer({
                                description: 'The total number of builds of the Actor.',
                                examples: [9],
                              }),
                            ),
                            totalRuns: Type.Optional(
                              Type.Integer({
                                description: 'The total number of runs of the Actor.',
                                examples: [16],
                              }),
                            ),
                            totalUsers: Type.Optional(
                              Type.Integer({
                                description:
                                  'The total number of Actor users, including its owner.',
                                examples: [6],
                              }),
                            ),
                            totalUsers7Days: Type.Optional(
                              Type.Integer({
                                description:
                                  'The number of active users of the Actor in the last 7 days.',
                                examples: [2],
                              }),
                            ),
                            totalUsers30Days: Type.Optional(
                              Type.Integer({
                                description:
                                  'The number of active users of the Actor in the last 30 days.',
                                examples: [6],
                              }),
                            ),
                            totalUsers90Days: Type.Optional(
                              Type.Integer({
                                description:
                                  'The number of active users of the Actor in the last 90 days.',
                                examples: [6],
                              }),
                            ),
                            totalMetamorphs: Type.Optional(
                              Type.Integer({
                                description:
                                  'The total number of times a run of another Actor was [metamorphed](https://docs.apify.com/platform/actors/development/programming-interface/metamorph) into this Actor.',
                                examples: [2],
                              }),
                            ),
                            lastRunStartedAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  'The date and time the most recent run of the Actor started.',
                                examples: ['2019-07-08T14:01:05.546Z'],
                              }),
                            ),
                            actorReviewCount: Type.Optional(
                              Type.Integer({
                                description:
                                  'The number of reviews the Actor has received in Apify Store.',
                                examples: [69],
                              }),
                            ),
                            actorReviewRating: Type.Optional(
                              Type.Number({
                                description: 'The average rating of the Actor in Apify Store.',
                                examples: [4.7],
                              }),
                            ),
                            bookmarkCount: Type.Optional(
                              Type.Integer({
                                description:
                                  'The number of users who bookmarked the Actor in Apify Store.',
                                examples: [1269],
                              }),
                            ),
                            publicActorRunStats30Days: Type.Optional(
                              Type.Object(
                                {
                                  ABORTED: Type.Optional(
                                    Type.Integer({
                                      description: 'The number of runs that were aborted.',
                                      examples: [2542],
                                    }),
                                  ),
                                  FAILED: Type.Optional(
                                    Type.Integer({
                                      description: 'The number of runs that failed.',
                                      examples: [1234],
                                    }),
                                  ),
                                  SUCCEEDED: Type.Optional(
                                    Type.Integer({
                                      description: 'The number of runs that succeeded.',
                                      examples: [732805],
                                    }),
                                  ),
                                  'TIMED-OUT': Type.Optional(
                                    Type.Integer({
                                      description: 'The number of runs that timed out.',
                                      examples: [12556],
                                    }),
                                  ),
                                  TOTAL: Type.Optional(
                                    Type.Integer({
                                      description: 'The total number of runs.',
                                      examples: [749137],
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
                            description: 'Usage statistics and Apify Store metrics for the Actor.',
                          },
                        ),
                        versions: Type.Array(
                          Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchemaPropertiesData,
                          {
                            description:
                              "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
                          },
                        ),
                        pricingInfos: Type.Optional(
                          Type.Array(
                            Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItems,
                            { description: "The Actor's pricing records, including past ones." },
                          ),
                        ),
                        defaultRunOptions:
                          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesDefaultRunOptions,
                        exampleRunInput: Type.Optional(
                          Type.Union([
                            Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesExampleRunInputAnyOf0,
                            Type.Null(),
                          ]),
                        ),
                        isDeprecated: Type.Optional(
                          Type.Union([
                            Type.Boolean({
                              description: 'Whether the Actor is deprecated.',
                              examples: [false],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        deploymentKey: Type.Optional(
                          Type.String({
                            description:
                              "The Actor's public SSH key, used as a deployment key for private Git repositories. Returned only by the get Actor endpoint.",
                            examples: ['ssh-rsa AAAA ...'],
                          }),
                        ),
                        title: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'Human-readable name of the Actor, displayed in Apify Store and Console.',
                              examples: ['Google Search Extractor'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        taggedBuilds: Type.Optional(
                          Type.Union([
                            Type.Record(
                              Type.String(),
                              Type.Union([
                                Type.Object(
                                  {
                                    buildId: Type.Optional(
                                      Type.String({
                                        description:
                                          'The ID of the build associated with this tag.',
                                        examples: ['z2EryhbfhgSyqj6Hn'],
                                      }),
                                    ),
                                    buildNumber: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          pattern:
                                            '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])(\\.[1-9][0-9]{0,4})$',
                                          description:
                                            'The build number/version string. Can be `null` for legacy builds that lack a valid build number.',
                                          examples: ['0.0.2'],
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    buildNumberInt: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'The build number encoded as a single integer.',
                                        examples: [42],
                                      }),
                                    ),
                                    finishedAt: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          format: 'date-time',
                                          description: 'The timestamp when the build finished.',
                                          examples: ['2019-06-10T11:15:49.286Z'],
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                  },
                                  { description: 'Information about a tagged build.' },
                                ),
                                Type.Null(),
                              ]),
                              {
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
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        actorStandby: Type.Optional(
                          Type.Union([
                            Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
                            Type.Null(),
                          ]),
                        ),
                        readmeSummary: Type.Optional(
                          Type.String({
                            description:
                              "An AI-generated Markdown summary of the Actor's README, optimized for search and AI agents. Contains an overview and a list of use cases. Generated only for public Actors.",
                          }),
                        ),
                        seoTitle: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console.",
                              examples: ['Web Scraper'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        seoDescription: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'Description of the Actor to display by search engines such as Google.',
                              examples: [
                                'Crawls websites using Chrome and extracts data from pages using JavaScript.',
                              ],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        pictureUrl: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                "URL of the Actor's icon, displayed on the Actor's page in Apify Store and Console.",
                              examples: [
                                'https://apify-image-uploads-prod.s3.amazonaws.com/.../actor-picture.png',
                              ],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        standbyUrl: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                "URL for sending requests to the Actor in Standby mode.\n`null` if the Standby mode isn't enabled.\n",
                              examples: ['https://jane35--my-actor.apify.actor'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        notice: Type.Optional(
                          Type.Union([
                            Type.Union(
                              [
                                Type.Literal('NONE'),
                                Type.Literal('RESIDENTIAL_PROXY_REQUIRED'),
                                Type.Literal('UNDER_MAINTENANCE'),
                              ],
                              {
                                description:
                                  "A warning displayed on the Actor's page in Apify Store and Console. Can be set by the Actor's developer or automatically by Apify's quality checks.",
                                examples: ['UNDER_MAINTENANCE'],
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        categories: Type.Optional(
                          Type.Union([
                            Type.Array(Type.String(), {
                              description:
                                "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
                              examples: [['DEVELOPER_TOOLS', 'OPEN_SOURCE']],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        isCritical: Type.Optional(
                          Type.Boolean({
                            description: 'Whether the Actor is maintained by Apify.',
                            examples: [false],
                          }),
                        ),
                        isGeneric: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the Actor is intended for developers. Set by Apify.',
                            examples: [false],
                          }),
                        ),
                        isSourceCodeHidden: Type.Optional(
                          Type.Boolean({
                            description:
                              "Whether the Actor's source files are hidden on its detail page.",
                            examples: [true],
                            default: true,
                          }),
                        ),
                        hasNoDataset: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the Actor stores results in a dataset. Set by Apify.',
                            examples: [false],
                          }),
                        ),
                      }),
                    },
                    { description: 'Response containing Actor data.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
                examples: ['instagram-scraper'],
              }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Short description of the Actor, displayed in Apify Store and Console.',
                examples: ['This scraper extracts posts and comments from Instagram.'],
              }),
              Type.Null(),
            ]),
          ),
          title: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
                examples: ['Instagram scraper'],
              }),
              Type.Null(),
            ]),
          ),
          isPublic: Type.Optional(
            Type.Boolean({
              description:
                'Whether the Actor is available to users in Apify Store. A new Actor is always private. To publish it, build it first, then update it with `isPublic` set to `true`.',
              examples: [false],
            }),
          ),
          actorPermissionLevel: Type.Optional(
            Type.Union([Type.Literal('LIMITED_PERMISSIONS'), Type.Literal('FULL_PERMISSIONS')], {
              description:
                'Determines the permission level that the Actor requires to run. For details, see [Actor permissions](https://docs.apify.com/platform/actors/development/permissions).\n',
              examples: ['LIMITED_PERMISSIONS'],
            }),
          ),
          seoTitle: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
                examples: ['Free Instagram scraper'],
              }),
              Type.Null(),
            ]),
          ),
          seoDescription: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
                examples: ['The best scraper for Instagram'],
              }),
              Type.Null(),
            ]),
          ),
          restartOnError: Type.Optional(Type.Boolean({ examples: [false], deprecated: true })),
          versions: Type.Optional(
            Type.Array(
              Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema,
              {
                minItems: 1,
                description:
                  "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
              },
            ),
          ),
          categories: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
                examples: [['SOCIAL_MEDIA']],
              }),
              Type.Null(),
            ]),
          ),
          defaultRunOptions: Type.Optional(
            Type.Object(
              {
                build: Type.Optional(
                  Type.String({
                    description: 'Which build to run. Either a build tag or a version number.',
                    examples: ['latest'],
                  }),
                ),
                timeoutSecs: Type.Optional(
                  Type.Integer({
                    description: 'Timeout in seconds. 0 if no timeout.',
                    examples: [3600],
                  }),
                ),
                memoryMbytes: Type.Optional(
                  Type.Integer({
                    description: 'In MB, the amount of memory allocated to the run.',
                    examples: [2048],
                  }),
                ),
                restartOnError: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description: 'Whether to automatically restart the run if it fails.',
                      examples: [false],
                    }),
                    Type.Null(),
                  ]),
                ),
                maxItems: Type.Optional(
                  Type.Union([
                    Type.Integer({ description: 'Maximum number of items the run might produce.' }),
                    Type.Null(),
                  ]),
                ),
                maxTotalChargeUsd: Type.Optional(
                  Type.Union([
                    Type.Number({
                      description:
                        'Maximum cost in USD that a pay-per-event run can charge to the user.',
                      examples: [5],
                    }),
                    Type.Null(),
                  ]),
                ),
                isMaxTotalChargeUsdSetByUser: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description: 'Whether `maxTotalChargeUsd` was set explicitly by the user.',
                    }),
                    Type.Null(),
                  ]),
                ),
                forcePermissionLevel: Type.Optional(
                  Type.Union([
                    Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'The default settings applied to an Actor run. Can be overridden elsewhere.',
              },
            ),
          ),
          actorStandby: Type.Optional(
            Type.Union(
              [
                Type.Object({
                  isEnabled: Type.Optional(
                    Type.Union([
                      Type.Boolean({
                        description: 'Whether standby mode is enabled for the Actor.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  desiredRequestsPerActorRun: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        description:
                          'Target number of concurrent HTTP requests a single run is configured to handle.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  maxRequestsPerActorRun: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        description:
                          'Maximum number of concurrent HTTP requests that can be routed to a single run.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  idleTimeoutSecs: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        description:
                          "In seconds, how long a run can stay idle without incoming requests before it's terminated.",
                      }),
                      Type.Null(),
                    ]),
                  ),
                  build: Type.Optional(
                    Type.Union([
                      Type.String({
                        description:
                          'Which build to run in standby mode. Either a build tag or a version number.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  memoryMbytes: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        description: 'In MB, the amount of memory allocated to the run.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  disableStandbyFieldsOverride: Type.Optional(
                    Type.Union([
                      Type.Boolean({
                        description:
                          'If `true`, prevents the standby mode configuration from being overridden elsewhere.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  shouldPassActorInput: Type.Optional(
                    Type.Union([
                      Type.Boolean({
                        description:
                          "Whether to pass the Actor's input to the standby run. If `false`, the standby runs start with no input.",
                      }),
                      Type.Null(),
                    ]),
                  ),
                  tenancy: Type.Optional(
                    Type.Union([
                      Type.Union([Type.Literal('SINGLE_TENANT'), Type.Literal('MULTI_TENANT')], {
                        description:
                          'Whether each user gets their own standby runs (`SINGLE_TENANT`) or runs are shared across users (`MULTI_TENANT`).',
                        examples: ['SINGLE_TENANT'],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  isConsoleAuthEnabled: Type.Optional(
                    Type.Union([
                      Type.Boolean({
                        description:
                          "Whether standby requests can be authenticated with an Apify Console session.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                      }),
                      Type.Null(),
                    ]),
                  ),
                  isTokenlessEnabled: Type.Optional(
                    Type.Union([
                      Type.Boolean({
                        description:
                          "Whether standby requests can be made without an API token.\nWhen creating an Actor, omit this field or set it to `false`. When updating an Actor, only Apify administrators can change it; other users can only send the current value, or `false` if it's not set yet.\n",
                      }),
                      Type.Null(),
                    ]),
                  ),
                }),
                Type.Null(),
              ],
              {
                description:
                  "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
              },
            ),
          ),
          exampleRunInput: Type.Optional(
            Type.Union(
              [
                Type.Object({
                  body: Type.Optional(
                    Type.String({
                      description: 'Sample input, serialized as a string.',
                      examples: ['{ "helloWorld": 123 }'],
                    }),
                  ),
                  contentType: Type.Optional(
                    Type.String({
                      description: 'MIME type of `body`.',
                      examples: ['application/json; charset=utf-8'],
                    }),
                  ),
                }),
                Type.Null(),
              ],
              {
                description:
                  'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
              },
            ),
          ),
          isDeprecated: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Whether the Actor is deprecated.' }),
              Type.Null(),
            ]),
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
      toStandardSchemaV1(
        Type.Object({ actorId: Type.String({ examples: ['compass~google-maps-extractor'] }) }),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description:
                "The identifier of the Actor. Use lowercase letters, numbers, and hyphens. Spaces or special characters aren't allowed. Must be unique across your account.",
              examples: ['instagram-scraper'],
            }),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Short description of the Actor, displayed in Apify Store and Console.',
                examples: ['This scraper extracts posts and comments from Instagram.'],
              }),
              Type.Null(),
            ]),
          ),
          isPublic: Type.Optional(
            Type.Boolean({
              description:
                'Whether the Actor is available to users in Apify Store. If `false`, the Actor is private and only visible to you.',
              examples: [false],
            }),
          ),
          actorPermissionLevel: Type.Optional(
            Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
          ),
          seoTitle: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Name of the Actor to display by search engines such as Google. Can be different from the Actor's name displayed in Apify Store and Console. Recommended length is 40-50 characters.",
                examples: ['Free Instagram scraper'],
              }),
              Type.Null(),
            ]),
          ),
          seoDescription: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Description of the Actor to display by search engines such as Google. Recommended length is 140-156 characters.',
                examples: ['The best scraper for Instagram'],
              }),
              Type.Null(),
            ]),
          ),
          title: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Human-readable name of the Actor, displayed in Apify Store and Console. Can contain spaces and capital letters. Recommended length is 40-50 characters. You can change this title without affecting the Actor's URL or SEO.",
                examples: ['Instagram scraper'],
              }),
              Type.Null(),
            ]),
          ),
          restartOnError: Type.Optional(Type.Boolean({ examples: [false], deprecated: true })),
          versions: Type.Optional(
            Type.Array(
              Paths1v21actors1ActorId1versionsPostRequestBodyContentApplication1jsonSchema,
              {
                minItems: 1,
                description:
                  "An array of `Version` objects. Each object represents a specific version of the Actor's source code: its location, builds, and environment configuration.",
              },
            ),
          ),
          pricingInfos: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Intersect([
                  Type.Object({
                    apifyMarginPercentage: Type.Number({
                      description:
                        "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                      examples: [0.2],
                    }),
                    createdAt: Type.String({
                      format: 'date-time',
                      description: 'When this pricing info record has been created',
                    }),
                    startedAt: Type.String({
                      format: 'date-time',
                      description:
                        'Since when is this pricing info record effective for a given Actor',
                    }),
                    notifiedAboutFutureChangeAt: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    notifiedAboutChangeAt: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    notifiedAboutRentalToPpePriceChangeAt: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    reasonForChange: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    isPriceChangeNotificationSuppressed: Type.Optional(Type.Boolean()),
                    forceContainsSignificantPriceChange: Type.Optional(Type.Boolean()),
                  }),
                  Type.Object({
                    pricingModel: Type.Literal('PAY_PER_EVENT'),
                    pricingPerEvent: Type.Object({
                      actorChargeEvents: Type.Optional(
                        Type.Record(
                          Type.String(),
                          Type.Object(
                            {
                              eventTitle: Type.String({
                                description:
                                  'Human-readable title shown to users in the billing UI.',
                              }),
                              eventDescription: Type.String({
                                description:
                                  'Human-readable description of what triggers this event.',
                              }),
                              eventPriceUsd: Type.Optional(
                                Type.Number({
                                  description:
                                    'Flat price per event in USD. Present only for non-tiered events. Mutually exclusive with `eventTieredPricingUsd`.\n',
                                }),
                              ),
                              eventTieredPricingUsd: Type.Optional(
                                Type.Record(
                                  Type.String(),
                                  Type.Object(
                                    {
                                      tieredEventPriceUsd: Type.Number({
                                        description: 'Price per event in USD for this tier.',
                                      }),
                                    },
                                    { description: "A single tier's price-per-event entry." },
                                  ),
                                  {
                                    description:
                                      "Tiered price-per-event pricing for a single charge event, keyed by subscription tier (e.g. `FREE`, `BRONZE`,\n`SILVER`, `GOLD`, `PLATINUM`, `DIAMOND`). The actual price applied is resolved from the user's tier.\n",
                                  },
                                ),
                              ),
                              isPrimaryEvent: Type.Optional(
                                Type.Union([
                                  Type.Boolean({
                                    description:
                                      "Whether this event is the Actor's primary chargeable event.",
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              isOneTimeEvent: Type.Optional(
                                Type.Union([
                                  Type.Boolean({
                                    description:
                                      'Whether this event can only be charged once per Actor run.',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            },
                            {
                              description:
                                'Definition of a single chargeable event for a pay-per-event Actor. Each event is either flat-priced\n(`eventPriceUsd` is set) or tier-priced (`eventTieredPricingUsd` is set); the two are mutually exclusive.\n',
                            },
                          ),
                        ),
                      ),
                    }),
                    minimalMaxTotalChargeUsd: Type.Optional(
                      Type.Union([Type.Number(), Type.Null()]),
                    ),
                    isPPEPlatformUsagePaidByUser: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description:
                            'If `true`, the platform usage of the run is charged to the user running the Actor, in addition to the event prices.',
                          examples: [false],
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ]),
                Type.Intersect([
                  Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                  Type.Object({
                    pricingModel: Type.Literal('PRICE_PER_DATASET_ITEM'),
                    unitName: Type.String({
                      description: 'Name of the unit that is being charged',
                    }),
                    pricePerUnitUsd: Type.Optional(
                      Type.Number({
                        description:
                          'Price per unit in USD. Mutually exclusive with `tieredPricing` - exactly one of the two is present\non a pricing record.\n',
                      }),
                    ),
                    tieredPricing: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Object(
                          {
                            tieredPricePerUnitUsd: Type.Number({
                              description: 'Price per unit in USD for this tier.',
                            }),
                          },
                          { description: "A single tier's price-per-dataset-item entry." },
                        ),
                        {
                          description:
                            "Tiered price-per-dataset-item pricing, keyed by subscription tier (e.g. `FREE`, `BRONZE`, `SILVER`, `GOLD`,\n`PLATINUM`, `DIAMOND`). The actual price applied to a run is resolved from the user's tier.\n",
                        },
                      ),
                    ),
                  }),
                ]),
                Type.Intersect(
                  [
                    Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                    Type.Object({
                      pricingModel: Type.Literal('FLAT_PRICE_PER_MONTH'),
                      trialMinutes: Type.Integer({
                        description:
                          'Number of minutes a user could run the Actor for free before having to rent it. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                      }),
                      pricePerUnitUsd: Type.Number({
                        description:
                          'Monthly flat price in USD. Apify no longer offers rental pricing, so you can see this field only in pricing history and in runs started before rented Actors moved to other pricing models.',
                      }),
                    }),
                  ],
                  {
                    description: 'Rental pricing model, which is no longer supported.',
                    deprecated: true,
                  },
                ),
                Type.Intersect([
                  Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItemsOneOf0AllOf0,
                  Type.Object({ pricingModel: Type.Literal('FREE') }),
                ]),
              ]),
              {
                description:
                  "The Actor's pricing records. You can't add the `FLAT_PRICE_PER_MONTH` or `PRICE_PER_DATASET_ITEM` records, because these pricing models are no longer supported.",
              },
            ),
          ),
          categories: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description:
                  "A list of categories that best define the Actor. Reflected in Apify Store's search and filtering options.",
                examples: [['SOCIAL_MEDIA']],
              }),
              Type.Null(),
            ]),
          ),
          defaultRunOptions: Type.Optional(
            Type.Union(
              [
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesDefaultRunOptions,
                Type.Null(),
              ],
              {
                description:
                  'The default settings applied to an Actor run. Can be overridden by the user.',
              },
            ),
          ),
          taggedBuilds: Type.Optional(
            Type.Union([
              Type.Record(
                Type.String(),
                Type.Union([
                  Type.Object(
                    {
                      buildId: Type.String({
                        description: 'The ID of the build to assign to the tag.',
                      }),
                    },
                    { description: 'The name of the build tag.' },
                  ),
                  Type.Null(),
                ]),
                {
                  description:
                    'A dictionary that maps tag names to specific builds. For details, see [Update build tags](#update-build-tags).',
                  examples: [{ latest: { buildId: 'z2EryhbfhgSyqj6Hn' }, beta: null }],
                },
              ),
              Type.Null(),
            ]),
          ),
          actorStandby: Type.Optional(
            Type.Union(
              [
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
                Type.Null(),
              ],
              {
                description:
                  "The configuration of the Actor's standby mode. For details, see [Develop Server Actors](https://docs.apify.com/platform/actors/development/programming-interface/server-actors).",
              },
            ),
          ),
          exampleRunInput: Type.Optional(
            Type.Union(
              [
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesExampleRunInputAnyOf0,
                Type.Null(),
              ],
              {
                description:
                  'Sample input payload that demonstrates what a typical run input for an Actor looks like. Used when no explicit input for a run is provided.',
              },
            ),
          ),
          isDeprecated: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Whether the Actor is deprecated.' }),
              Type.Null(),
            ]),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}, { examples: [{}] }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      total: Type.Integer({ examples: [5] }),
                      items: Type.Array(
                        Paths1v21actors1ActorId1versionsPostResponses201ContentApplication1jsonSchemaPropertiesData,
                        { description: '' },
                      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      versionNumber: Type.String({
                        pattern: '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])$',
                        description:
                          'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
                        examples: ['0.0'],
                      }),
                      sourceType: Type.Union(
                        [
                          Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesActVersionPropertiesSourceType,
                          Type.Null(),
                        ],
                        { description: 'Where the source code of the version lives.' },
                      ),
                      envVars: Type.Optional(
                        Type.Union(
                          [
                            Type.Array(
                              Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchemaPropertiesData,
                            ),
                            Type.Null(),
                          ],
                          { description: 'Environment variables for the version.' },
                        ),
                      ),
                      applyEnvVarsToBuild: Type.Optional(
                        Type.Union([
                          Type.Boolean({
                            description:
                              'Whether to inject the environment variables at build time.',
                            examples: [false],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      buildTag: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'The tag name to apply to a successful build of this version. Can be `null` when the version has no build tag.',
                            examples: ['latest'],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      sourceFiles: Type.Optional(
                        Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceFiles,
                      ),
                      gitRepoUrl: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      tarballUrl: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'URL to download the source code from as a zip archive. Applies when the `sourceType` is `TARBALL`.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      gitHubGistUrl: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'URL of the GitHub Gist to clone the source code from. Applies when the `sourceType` is `GITHUB_GIST`.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      actorPath: Type.Optional(
                        Type.Union([
                          Type.String({
                            minLength: 1,
                            maxLength: 255,
                            description:
                              "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. When absent or `null`, the upload root is the Actor's directory. On a `TARBALL` version, only users with write access to the Actor get it. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
                            examples: ['actors/typescript-actor'],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      githubWebhookId: Type.Optional(
                        Type.Union([
                          Type.Integer({
                            description:
                              'ID of the GitHub webhook that triggers a build on push. Present when build on push is enabled for a GitHub repository.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      gitlabWebhookId: Type.Optional(
                        Type.Union([
                          Type.Integer({
                            description:
                              'ID of the GitLab webhook that triggers a build on push. Present when build on push is enabled for a GitLab repository.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      bitbucketWebhookId: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'ID of the Bitbucket webhook that triggers a build on push. Present when build on push is enabled for a Bitbucket repository.',
                          }),
                          Type.Null(),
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
        '413': { $ref: '#/paths/~1v2~1actors/post/responses/413' },
        '415': { $ref: '#/paths/~1v2~1actors/post/responses/415' },
        '429': { $ref: '#/paths/~1v2~1store/get/responses/429' },
      },
      deprecated: false,
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.String({
            pattern: '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])$',
            description:
              'The version number of the Actor. Two numbers separated by a dot, that represent the `MAJOR.MINOR` part of the semantic versioning.',
            examples: ['1.6'],
          }),
          sourceType:
            Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceType,
          envVars: Type.Optional(
            Type.Array(
              Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostRequestBodyContentApplication1jsonSchema,
              { description: 'Environment variables for the version.' },
            ),
          ),
          applyEnvVarsToBuild: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'Whether to inject the environment variables at build time.',
                examples: [false],
              }),
              Type.Null(),
            ]),
          ),
          buildTag: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The tag name to apply to a successful build of this version. Can be `null` when the version has no build tag.',
                examples: ['latest'],
              }),
              Type.Null(),
            ]),
          ),
          sourceFiles: Type.Optional(
            Paths1v21actors1ActorId1versions1VersionNumberPutRequestBodyContentApplication1jsonSchemaPropertiesSourceFiles,
          ),
          gitRepoUrl: Type.Optional(
            Type.String({
              description:
                'URL of the Git repository to clone the source code from. Applies when the `sourceType` is `GIT_REPO`.',
            }),
          ),
          tarballUrl: Type.Optional(
            Type.String({
              description:
                'URL of the zip archive to download the source code from. Applies when the `sourceType` is `TARBALL`.',
            }),
          ),
          gitHubGistUrl: Type.Optional(
            Type.String({
              description:
                'URL of the GitHub Gist to clone the source code from. Applies when the `sourceType` is `GITHUB_GIST`.',
            }),
          ),
          actorPath: Type.Optional(
            Type.Union([
              Type.String({
                minLength: 1,
                maxLength: 255,
                description:
                  "The Actor's directory inside the uploaded source, as a path relative to the upload root with `/` separators, for example `actors/typescript-actor`. Applies when the `sourceType` is `SOURCE_FILES` or `TARBALL`. The API rejects a path when the `sourceType` is `GIT_REPO` or `GITHUB_GIST`. When omitted or `null`, the upload root is the Actor's directory. It has 1 to 255 characters, with no leading, trailing, or repeated `/` and no `.` or `..` segments.",
                examples: ['actors/typescript-actor'],
              }),
              Type.Null(),
            ]),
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
      toStandardSchemaV1(Type.Object({ versionNumber: Type.String({ examples: ['0.1'] }) })),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}, { examples: [{}] }))),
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
      toStandardSchemaV1(
        Type.Object({
          providerId: Type.String({
            description:
              'The connected git account to register the push webhook through: `github-app` for the GitHub App, or the ID\nof a connected GitLab or Bitbucket integration, as returned by the [Get git provider integrations](/api/v2/integrations-git-get) endpoint.\n',
            examples: ['github-app'],
          }),
          enabled: Type.Boolean({
            description:
              '`true` registers the push webhook so that pushes to the repository build the version; `false` turns it off.',
            examples: [true],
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      total: Type.Integer({ examples: [5] }),
                      items: Type.Array(
                        Paths1v21actors1ActorId1versions1VersionNumber1envVarsPostResponses201ContentApplication1jsonSchemaPropertiesData,
                        { description: '' },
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      name: Type.String({
                        description: 'The name of the environment variable.',
                        examples: ['MY_ENV_VAR'],
                      }),
                      value: Type.Optional(
                        Type.String({
                          description:
                            "The value of the environment variable. If `isSecret` is `true`, this value isn't returned by the API.",
                          examples: ['my-value'],
                        }),
                      ),
                      isSecret: Type.Optional(
                        Type.Union([
                          Type.Boolean({
                            description:
                              "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
                            examples: [false],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      valueHash: Type.Optional(
                        Type.String({
                          description:
                            'A short hash of the secret value, to detect value changes. Returned only for secret environment variables, in place of `value`.',
                          examples: ['a1b2c3'],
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: "The name of the environment variable. Can't contain `=`.",
            examples: ['MY_ENV_VAR'],
          }),
          value: Type.String({
            description: 'The value of the environment variable.',
            examples: ['my-value'],
          }),
          isSecret: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  "Whether the environment variable is encrypted. Secret values aren't returned by the API.",
                examples: [false],
              }),
              Type.Null(),
            ]),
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
      toStandardSchemaV1(Type.Object({ envVarName: Type.String({ examples: ['MY_ENV_VAR'] }) })),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}, { examples: [{}] }))),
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
      toStandardSchemaV1(Type.Object({ envVarName: Type.String({ examples: ['MY_ENV_VAR'] }) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect(
                      [
                        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                        Type.Object({
                          items: Type.Array(
                            Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
                          ),
                        }),
                      ],
                      {
                        description:
                          'Paginated list of webhooks with all their fields, including `payloadTemplate`.',
                      },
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      total: Type.Integer({ examples: [1] }),
                      items: Type.Array(
                        Type.Object(
                          {
                            _id: Type.String({ examples: ['kD9fm2Xp4cJq7Lw8N'] }),
                            actorId: Type.String({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
                            oAuthProviderType: Type.Union(
                              [Type.Literal('CUSTOM'), Type.Literal('GOOGLE')],
                              { examples: ['GOOGLE'] },
                            ),
                            createdAt: Type.String({
                              format: 'date-time',
                              examples: ['2026-01-28T10:00:00.000Z'],
                            }),
                            modifiedAt: Type.String({
                              format: 'date-time',
                              examples: ['2026-01-28T10:00:00.000Z'],
                            }),
                            credentials: Type.Optional(
                              Type.Object(
                                {
                                  clientId: Type.Optional(
                                    Type.String({
                                      examples: ['1234567890-abc.apps.googleusercontent.com'],
                                    }),
                                  ),
                                  scope: Type.Optional(
                                    Type.String({
                                      examples: ['https://www.googleapis.com/auth/drive.file'],
                                    }),
                                  ),
                                  label: Type.Optional(
                                    Type.String({
                                      description: 'Display name of a `CUSTOM` provider.',
                                      examples: ['My OAuth app'],
                                    }),
                                  ),
                                  imageUrl: Type.Optional(
                                    Type.String({
                                      description: 'Logo URL of a `CUSTOM` provider.',
                                      examples: ['https://example.com/logo.png'],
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
                            description:
                              'An OAuth connection configured on an Actor. Secret credentials are never returned.',
                          },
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Object(
                        {
                          id: Type.String({ examples: ['HG7ML7M8z78YcAPEB'] }),
                          actId: Type.String({ examples: ['janedoe~my-actor'] }),
                          userId: Type.String({ examples: ['klmdEpoiojmdEMlk3'] }),
                          startedAt: Type.String({
                            format: 'date-time',
                            examples: ['2019-11-30T07:34:24.202Z'],
                          }),
                          finishedAt: Type.Optional(
                            Type.Union([
                              Type.String({
                                format: 'date-time',
                                examples: ['2019-12-12T09:30:12.202Z'],
                              }),
                              Type.Null(),
                            ]),
                          ),
                          status: Type.Union(
                            [
                              Type.Literal('READY'),
                              Type.Literal('RUNNING'),
                              Type.Literal('SUCCEEDED'),
                              Type.Literal('FAILED'),
                              Type.Literal('TIMING-OUT'),
                              Type.Literal('TIMED-OUT'),
                              Type.Literal('ABORTING'),
                              Type.Literal('ABORTED'),
                            ],
                            { description: 'Status of an Actor job (run or build).' },
                          ),
                          meta: Type.Object({
                            origin: Paths1v21actors1ActorId1runs1lastGetParameters2Schema,
                            clientIp: Type.Optional(
                              Type.String({
                                description: 'IP address of the client that started the build.',
                                examples: ['172.234.12.34'],
                              }),
                            ),
                            userAgent: Type.Optional(
                              Type.String({
                                description:
                                  'User agent of the client that started the build. Returned only to the Actor owner.',
                                examples: ['Mozilla/5.0 (iPad)'],
                              }),
                            ),
                            githubActionsRunUrl: Type.Optional(
                              Type.String({
                                description:
                                  'URL of the GitHub Actions run that started the build. Present only for builds started from CI.',
                                examples: [
                                  'https://github.com/apify/my-actor/actions/runs/123456789',
                                ],
                              }),
                            ),
                            actorRunId: Type.Optional(
                              Type.String({
                                description:
                                  'ID of the Actor run that started the build. Returned only to the Actor owner.',
                                examples: ['HG7ML7M8z78YcAPEB'],
                              }),
                            ),
                            webhookDispatchId: Type.Optional(
                              Type.String({
                                description:
                                  'ID of the webhook dispatch that started the build. Returned only to the Actor owner.',
                                examples: ['Zib4xbZsmvZeK55ua'],
                              }),
                            ),
                          }),
                          stats: Type.Optional(
                            Type.Union([
                              Type.Object({
                                durationMillis: Type.Optional(Type.Integer({ examples: [1000] })),
                                runTimeSecs: Type.Optional(Type.Number({ examples: [45.718] })),
                                computeUnits: Type.Optional(
                                  Type.Number({ examples: [0.0126994444444444] }),
                                ),
                                imageSizeBytes: Type.Optional(
                                  Type.Union([
                                    Type.Integer({ examples: [975770223] }),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                              Type.Null(),
                            ]),
                          ),
                          options: Type.Optional(
                            Type.Union([
                              Type.Object({
                                useCache: Type.Optional(
                                  Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
                                ),
                                betaPackages: Type.Optional(
                                  Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
                                ),
                                memoryMbytes: Type.Optional(
                                  Type.Union([Type.Integer({ examples: [1024] }), Type.Null()]),
                                ),
                                diskMbytes: Type.Optional(
                                  Type.Union([Type.Integer({ examples: [2048] }), Type.Null()]),
                                ),
                                tag: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'The tag passed when starting the build. Present only when the `tag` parameter was used.',
                                      examples: ['latest'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                debug: Type.Optional(
                                  Type.Union([
                                    Type.Boolean({
                                      description:
                                        'Whether this is a debug build. Present only on debug builds.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                              Type.Null(),
                            ]),
                          ),
                          usage: Type.Optional(
                            Type.Union([
                              Type.Object({
                                ACTOR_COMPUTE_UNITS: Type.Optional(
                                  Type.Union([Type.Number({ examples: [0.08] }), Type.Null()]),
                                ),
                              }),
                              Type.Null(),
                            ]),
                          ),
                          usageTotalUsd: Type.Optional(
                            Type.Union([
                              Type.Number({
                                description:
                                  'Total cost in USD for this build. Requires authentication token to access.',
                                examples: [0.02],
                              }),
                              Type.Null(),
                            ]),
                          ),
                          usageUsd: Type.Optional(
                            Type.Union(
                              [
                                Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesUsageAnyOf0,
                                Type.Null(),
                              ],
                              {
                                description:
                                  'Platform usage costs breakdown in USD for this build. Requires authentication token to access.',
                              },
                            ),
                          ),
                          inputSchema: Type.Optional(
                            Type.Union([
                              Type.String({
                                examples: ['{\\n  "title": "Schema for ... }'],
                                deprecated: true,
                              }),
                              Type.Null(),
                            ]),
                          ),
                          readme: Type.Optional(
                            Type.Union([
                              Type.String({
                                examples: ['# Magic Actor\\nThis Actor is magic.'],
                                deprecated: true,
                              }),
                              Type.Null(),
                            ]),
                          ),
                          changelog: Type.Optional(
                            Type.Union([
                              Type.String({
                                examples: ['# Changelog\\n## 0.1.1\\n- Initial release'],
                                deprecated: true,
                              }),
                              Type.Null(),
                            ]),
                          ),
                          exitCode: Type.Optional(
                            Type.Union([
                              Type.Integer({
                                description:
                                  'Exit code of the build process. Set when the build finishes.',
                                examples: [0],
                              }),
                              Type.Null(),
                            ]),
                          ),
                          gitCommitId: Type.Optional(
                            Type.String({
                              description:
                                'ID of the Git commit the build was created from. Present only for builds from a Git repository.',
                              examples: ['5f1d2b3c4a5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a'],
                            }),
                          ),
                          gitBranchName: Type.Optional(
                            Type.String({
                              description:
                                'Name of the Git branch the build was created from. Present only for builds from a Git repository.',
                              examples: ['main'],
                            }),
                          ),
                          createdByOrganizationMemberUserId: Type.Optional(
                            Type.String({
                              description:
                                'ID of the organization member who started the build. Present only for builds started in an organization account.',
                              examples: ['klmdEpoiojmdEMlk3'],
                            }),
                          ),
                          buildNumber: Type.String({
                            pattern:
                              '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])(\\.[1-9][0-9]{0,4})$',
                            examples: ['0.1.1'],
                          }),
                          imageDigest: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Digest of the built Docker image manifest, without the `sha256:` prefix. Compare digests of two builds to find out whether their image contents differ. `null` if the digest is not available.',
                                examples: [
                                  '1b2f1e8c0d5a4c7f9e3b6a2d8c4e0f7a5b9d3c1e6f8a2b4d0c7e9f1a3b5d7c9e',
                                ],
                              }),
                              Type.Null(),
                            ]),
                          ),
                          actVersion: Type.Optional(
                            Type.Object(
                              {
                                sourceType: Type.Optional(
                                  Type.Union([
                                    Type.Literal('SOURCE_FILES'),
                                    Type.Literal('GIT_REPO'),
                                    Type.Literal('TARBALL'),
                                    Type.Literal('GITHUB_GIST'),
                                    Type.Literal('SOURCE_CODE'),
                                  ]),
                                ),
                                buildTag: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'The build tag of the Actor version this build was created from. Can be `null` when the version has no build tag, in which case the build is tagged on success only if the `tag` parameter was passed when starting it.',
                                      examples: ['experimental'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                versionNumber: Type.Optional(
                                  Type.String({
                                    pattern: '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])$',
                                    examples: ['0.0'],
                                  }),
                                ),
                                gitRepoUrl: Type.Optional(
                                  Type.String({
                                    description:
                                      'URL of the git repository, present when sourceType is GIT_REPO.',
                                    examples: [
                                      'https://github.com/apifytech/actor-crawler.git#experimental:web-scraper',
                                    ],
                                  }),
                                ),
                                sourceFiles: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        format: Type.Optional(
                                          Type.Union(
                                            [Type.Literal('BASE64'), Type.Literal('TEXT')],
                                            {
                                              description:
                                                "Format of the file's content, `TEXT` for plain text and `BASE64` for encoded content.",
                                              examples: ['TEXT'],
                                            },
                                          ),
                                        ),
                                        content: Type.Optional(
                                          Type.Union([
                                            Type.String({
                                              description:
                                                'The contents of the file. Interpreted based on the value of `format`.',
                                              examples: [
                                                "console.log('This is the main.js file');",
                                              ],
                                            }),
                                            Type.Null(),
                                          ]),
                                        ),
                                        name: Type.String({
                                          description:
                                            "The path of the file relative to the Actor's root directory.",
                                          examples: ['src/main.js'],
                                        }),
                                      },
                                      {
                                        description:
                                          "Represents a single file in the Actor's source code.",
                                      },
                                    ),
                                    {
                                      description:
                                        'Inline source files, present when sourceType is SOURCE_FILES.',
                                    },
                                  ),
                                ),
                                gitHubGistUrl: Type.Optional(
                                  Type.String({
                                    description:
                                      'URL of the GitHub Gist, present when sourceType is GITHUB_GIST.',
                                    examples: [
                                      'https://gist.github.com/jancurn/2dd8fa0dd5bf9ea2b4d5a6e0f6a0e8c5',
                                    ],
                                  }),
                                ),
                                tarballUrl: Type.Optional(
                                  Type.String({
                                    description:
                                      'URL of the tarball or ZIP file, present when sourceType is TARBALL. Returned only to the Actor owner.',
                                    examples: ['https://example.com/my-actor.zip'],
                                  }),
                                ),
                                actorPath: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        "The Actor's directory inside the uploaded source, present when the version sets it. Applies when sourceType is SOURCE_FILES or TARBALL. On a TARBALL version, only users with write access to the Actor get it.",
                                      examples: ['actors/typescript-actor'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              {
                                description:
                                  'Snapshot of the Actor version that this build was created from.',
                              },
                            ),
                          ),
                          actorDefinition: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  actorSpecification: Type.Optional(
                                    Type.Literal(1, {
                                      description:
                                        'The Actor specification version that this Actor follows. This property must be set to 1.',
                                    }),
                                  ),
                                  name: Type.Optional(
                                    Type.String({ description: 'The name of the Actor.' }),
                                  ),
                                  title: Type.Optional(
                                    Type.String({
                                      description:
                                        'The human-readable display title of the Actor, shown in Apify Console and Apify Store.',
                                    }),
                                  ),
                                  description: Type.Optional(
                                    Type.String({ description: 'The description of the Actor.' }),
                                  ),
                                  version: Type.Optional(
                                    Type.String({
                                      pattern: '^[0-9]+(\\.[0-9]+)+$',
                                      description:
                                        'The version of the Actor, typically a dot-separated sequence of numbers (e.g., `0.1`, `1.0`, or `0.0.1`).',
                                    }),
                                  ),
                                  buildTag: Type.Optional(
                                    Type.String({
                                      description:
                                        "The tag name to be applied to a successful build of the Actor. Defaults to 'latest' if not specified.",
                                    }),
                                  ),
                                  meta: Type.Optional(
                                    Type.Object(
                                      {
                                        templateId: Type.Optional(
                                          Type.String({
                                            description:
                                              'The ID of the template from which the Actor was created.',
                                          }),
                                        ),
                                        generatedBy: Type.Optional(
                                          Type.String({
                                            description:
                                              'The tool or model that generated the Actor.',
                                          }),
                                        ),
                                      },
                                      { description: 'Additional information about the Actor.' },
                                    ),
                                  ),
                                  environmentVariables: Type.Optional(
                                    Type.Record(Type.String(), Type.String(), {
                                      description:
                                        'A map of environment variables to be used during local development and deployment.',
                                    }),
                                  ),
                                  dockerfile: Type.Optional(
                                    Type.String({
                                      description:
                                        'The path to the Dockerfile used for building the Actor on the platform, relative to the `.actor/` directory.',
                                    }),
                                  ),
                                  dockerContextDir: Type.Optional(
                                    Type.String({
                                      description:
                                        'The path to the directory used as the Docker context when building the Actor, relative to the `.actor/` directory.',
                                    }),
                                  ),
                                  readme: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description:
                                          'The path to the README file for the Actor, relative to the `.actor/` directory.',
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  input: Type.Optional(
                                    Type.Union([
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'The input schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/input-schema)',
                                        },
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  output: Type.Optional(
                                    Type.Union([
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'The output schema object, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/output-schema)',
                                        },
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  changelog: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description:
                                          "The path to the CHANGELOG file displayed in the Actor's information tab, relative to the `.actor/` directory.",
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  storages: Type.Optional(
                                    Type.Object({
                                      dataset: Type.Optional(
                                        Type.Object(
                                          {},
                                          {
                                            description:
                                              'Defines the schema of items in your dataset, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/dataset-schema)',
                                          },
                                        ),
                                      ),
                                      datasets: Type.Optional(
                                        Type.Record(Type.String(), Type.Object({}), {
                                          description:
                                            "Maps dataset aliases to the schemas of the Actor's datasets, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/dataset-schema/multiple-datasets)",
                                        }),
                                      ),
                                      keyValueStore: Type.Optional(
                                        Type.Object(
                                          {},
                                          {
                                            description:
                                              "Defines the schema of the Actor's default key-value store, the full specification can be found in [Apify docs](https://docs.apify.com/platform/storage/key-value-store-schema)",
                                          },
                                        ),
                                      ),
                                    }),
                                  ),
                                  defaultMemoryMbytes: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String({
                                          examples: ['get(input', 'startUrls.length', '1) * 1024'],
                                        }),
                                        Type.Integer({ examples: [1024] }),
                                      ],
                                      {
                                        description:
                                          'Specifies the default amount of memory in megabytes to be used when the Actor is started. Can be an integer or a [dynamic memory expression](/actors/development/actor-definition/dynamic-actor-memory).',
                                      },
                                    ),
                                  ),
                                  minMemoryMbytes: Type.Optional(
                                    Type.Integer({
                                      minimum: 128,
                                      description:
                                        'Specifies the minimum amount of memory in megabytes required by the Actor.',
                                    }),
                                  ),
                                  maxMemoryMbytes: Type.Optional(
                                    Type.Integer({
                                      minimum: 128,
                                      description:
                                        'Specifies the maximum amount of memory in megabytes required by the Actor.',
                                    }),
                                  ),
                                  usesStandbyMode: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Specifies whether Standby mode is enabled for the Actor.',
                                    }),
                                  ),
                                  webServerSchema: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'The OpenAPI v3 specification of the web server running in the Actor, the full specification can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/web-server-schema)',
                                      },
                                    ),
                                  ),
                                  webServerMcpPath: Type.Optional(
                                    Type.String({
                                      description:
                                        "The HTTP path where the Actor's web server exposes its MCP (Model Context Protocol) server, for example `/mcp`.",
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'The definition of the Actor, the full specification of this field can be found in [Apify docs](https://docs.apify.com/platform/actors/development/actor-definition/actor-json)',
                                },
                              ),
                              Type.Null(),
                            ]),
                          ),
                        },
                        {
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
                        },
                      ),
                    },
                    { description: 'Response containing Actor build data.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          version: Type.String({ examples: ['0.0'] }),
          useCache: Type.Optional(
            Codec(
              Type.String({
                examples: ['false'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          betaPackages: Type.Optional(
            Codec(
              Type.String({
                examples: ['true'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          tag: Type.Optional(Type.String({ examples: ['latest'] })),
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
                toStandardSchemaV1(
                  Type.Object({}, { description: 'A standard OpenAPI 3.x JSON document.' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      Type.Object({
                        items: Type.Array(
                          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
                        ),
                      }),
                    ]),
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
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['60'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          memory: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['256'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxItems: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['1000'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxTotalChargeUsd: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['5'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          restartOnError: Type.Optional(
            Codec(
              Type.String({
                examples: ['false'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          build: Type.Optional(Type.String({ examples: ['0.1.234'] })),
          webhooks: Type.Optional(Type.String({ examples: ['dGhpcyBpcyBqdXN0IGV4YW1wbGUK...'] })),
          forcePermissionLevel: Type.Optional(
            Type.Union([Type.Literal('LIMITED_PERMISSIONS'), Type.Literal('FULL_PERMISSIONS')], {
              examples: ['LIMITED_PERMISSIONS'],
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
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
      toStandardSchemaV1(
        Type.Object({ outputRecordKey: Type.Optional(Type.String({ examples: ['OUTPUT'] })) }),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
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
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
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
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.String({ examples: ['json'] })),
          clean: Type.Optional(
            Codec(
              Type.String({
                examples: ['false'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fields: Type.Optional(Type.String({ examples: ['myValue,myOtherValue'] })),
          outputFields: Type.Optional(Type.String({ examples: ['title,link'] })),
          omit: Type.Optional(Type.String({ examples: ['myValue,myOtherValue'] })),
          unwind: Type.Optional(Type.String({ examples: ['myValue,myOtherValue'] })),
          flatten: Type.Optional(Type.String({ examples: ['myValue'] })),
          desc: Type.Optional(
            Codec(
              Type.String({
                examples: ['true'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          attachment: Type.Optional(
            Codec(
              Type.String({
                examples: ['true'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          delimiter: Type.Optional(Type.String({ examples: [';'] })),
          bom: Type.Optional(
            Codec(
              Type.String({
                examples: ['false'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          xmlRoot: Type.Optional(Type.String({ examples: ['items'] })),
          xmlRow: Type.Optional(Type.String({ examples: ['item'] })),
          skipHeaderRow: Type.Optional(
            Codec(
              Type.String({
                examples: ['true'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          skipHidden: Type.Optional(
            Codec(
              Type.String({
                examples: ['false'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          skipEmpty: Type.Optional(
            Codec(
              Type.String({
                examples: ['false'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          simplified: Type.Optional(
            Codec(
              Type.String({
                examples: ['false'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          view: Type.Optional(Type.String({ examples: ['overview'] })),
          skipFailedPages: Type.Optional(
            Codec(
              Type.String({
                examples: ['false'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          feedTitle: Type.Optional(Type.String({ examples: ['Latest posts from r/pasta'] })),
          feedDescription: Type.Optional(Type.String({ examples: ['Scraped forum posts'] })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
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
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
                toStandardSchemaV1(
                  Type.Object({
                    valid: Type.Boolean({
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
      toStandardSchemaV1(
        Type.Object({ build: Type.Optional(Type.String({ examples: ['0.1.234'] })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.String({ examples: ['SUCCEEDED'] })),
          origin: Type.Optional(
            Type.Union([
              Type.Literal('DEVELOPMENT'),
              Type.Literal('WEB'),
              Type.Literal('API'),
              Type.Literal('SCHEDULER'),
              Type.Literal('TEST'),
              Type.Literal('WEBHOOK'),
              Type.Literal('ACTOR'),
              Type.Literal('CLI'),
              Type.Literal('CI'),
              Type.Literal('STANDBY'),
              Type.Literal('MCP'),
              Type.Literal('APIFY_AI'),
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
      toStandardSchemaV1(
        Type.Object({ build: Type.Optional(Type.String({ examples: ['beta'] })) }),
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
      toStandardSchemaV1(
        Type.Object({ build: Type.Optional(Type.String({ examples: ['beta'] })) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      Type.Object({
                        items: Type.Array(
                          Type.Object({
                            id: Type.String({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
                            userId: Type.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
                            actId: Type.String({ examples: ['asADASadYvn4mBZmm'] }),
                            actName: Type.Optional(
                              Type.Union([Type.String({ examples: ['my-actor'] }), Type.Null()]),
                            ),
                            name: Type.String({ examples: ['my-task'] }),
                            title: Type.Optional(
                              Type.Union([Type.String({ examples: ['My task'] }), Type.Null()]),
                            ),
                            username: Type.Optional(
                              Type.Union([Type.String({ examples: ['janedoe'] }), Type.Null()]),
                            ),
                            actUsername: Type.Optional(
                              Type.Union([Type.String({ examples: ['janedoe'] }), Type.Null()]),
                            ),
                            createdAt: Type.String({
                              format: 'date-time',
                              examples: ['2018-10-26T07:23:14.855Z'],
                            }),
                            modifiedAt: Type.String({
                              format: 'date-time',
                              examples: ['2018-10-26T13:30:49.578Z'],
                            }),
                            stats: Type.Optional(
                              Type.Union([
                                Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesStatsAnyOf0,
                                Type.Null(),
                              ]),
                            ),
                            isPublic: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
                                examples: [false],
                              }),
                            ),
                          }),
                        ),
                      }),
                    ]),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
                    },
                    {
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
                    },
                  ),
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
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            actId: Type.String({ examples: ['asADASadYvn4mBZmm'] }),
            name: Type.Optional(Type.String({ examples: ['my-task'] })),
            options: Type.Optional(
              Type.Union([
                Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
                Type.Null(),
              ]),
            ),
            input: Type.Optional(
              Type.Union([
                Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
                Type.Array(
                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
                ),
                Type.Null(),
              ]),
            ),
            title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            actorStandby: Type.Optional(
              Type.Union([
                Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
                Type.Null(),
              ]),
            ),
            publicConfig: Type.Optional(
              Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0,
            ),
          }),
          Type.Any({
            examples: [
              {
                actId: 'asADASadYvn4mBZmm',
                name: 'my-task',
                options: { build: 'latest', timeoutSecs: 300, memoryMbytes: 128 },
                input: { hello: 'world' },
              },
            ],
          }),
        ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      id: Type.String({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
                      userId: Type.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
                      actId: Type.String({ examples: ['asADASadYvn4mBZmm'] }),
                      name: Type.String({ examples: ['my-task'] }),
                      nameLowerCase: Type.Optional(
                        Type.String({
                          description: 'Task name in lowercase.',
                          examples: ['my-task'],
                        }),
                      ),
                      username: Type.Optional(
                        Type.Union([Type.String({ examples: ['janedoe'] }), Type.Null()]),
                      ),
                      createdAt: Type.String({
                        format: 'date-time',
                        examples: ['2018-10-26T07:23:14.855Z'],
                      }),
                      modifiedAt: Type.String({
                        format: 'date-time',
                        examples: ['2018-10-26T13:30:49.578Z'],
                      }),
                      removedAt: Type.Optional(
                        Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                      ),
                      stats: Type.Optional(
                        Type.Union([
                          Type.Object({
                            totalRuns: Type.Optional(Type.Integer({ examples: [15] })),
                            lastRunStartedAt: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'date-time',
                                  description:
                                    "Time when the last run of the task started. In the task list, it's `null` if the task has no runs. In a single task, it's omitted if the task has no runs.",
                                  examples: ['2019-11-30T07:34:24.202Z'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                          Type.Null(),
                        ]),
                      ),
                      options: Type.Optional(
                        Type.Union([
                          Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
                          Type.Null(),
                        ]),
                      ),
                      input: Type.Optional(
                        Type.Union([
                          Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
                          Type.Array(
                            Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
                          ),
                          Type.Null(),
                        ]),
                      ),
                      title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      actorStandby: Type.Optional(
                        Type.Union([
                          Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
                          Type.Null(),
                        ]),
                      ),
                      standbyUrl: Type.Optional(
                        Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                      ),
                      isPublic: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether the task is published. Based on the `publicConfig.publishedAt` field.\n',
                          examples: [false],
                        }),
                      ),
                      publicConfig: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              publishedAt: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    format: 'date-time',
                                    description:
                                      "Time when the task was published, or `null` if the task isn't published.\nThis field is server-controlled. To publish or unpublish a task, use the\n[Update Actor task](/api/v2/actor-task-put) endpoint and set `isPublic`.\n",
                                    examples: ['2025-06-16T09:20:45.777Z'],
                                    readOnly: true,
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              seoTitle: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    maxLength: 60,
                                    description:
                                      'Name of the Actor task to display by search engines such as Google. Defaults to the task\ntitle. At most 60 characters.\n',
                                    examples: ['Scrape data from a website'],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              seoDescription: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    maxLength: 160,
                                    description:
                                      'Description of the Actor task to display by search engines such as Google. Defaults to the\ntask description. At most 160 characters.\n',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              inputSchemaFields: Type.Optional(
                                Type.Union([
                                  Type.Array(Type.String(), {
                                    description:
                                      'Names of the task input fields displayed on the public task page.',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              datasetName: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description:
                                      "Name of the dataset from the Actor's dataset schema whose results are displayed. When\n`null`, the Actor's default dataset is used. That is, the only dataset the Actor declares,\nor the one named `default` when it declares several.\n",
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              datasetView: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description:
                                      "Key of the dataset view from the Actor's dataset schema used to display results. Must be\none of the views declared on the resolved dataset. You can't publish a task without it.\n",
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              categorization: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'ID of the use-case category of the task.',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              highlightedFields: Type.Optional(
                                Type.Union([
                                  Type.Array(Type.String(), {
                                    description:
                                      'Names of the dataset fields highlighted on the public task page.',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              faq: Type.Optional(
                                Type.Union([
                                  Type.Array(
                                    Type.Object({ question: Type.String(), answer: Type.String() }),
                                    {
                                      description:
                                        'Frequently asked questions displayed on the public task page.',
                                    },
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                            },
                            {
                              description:
                                "Public-facing configuration of a published task, used by the task's public landing page.\nThe task's publication state is determined by `publishedAt` - a task is published when\n`publishedAt` is set and unpublished when it is `null`.\n",
                            },
                          ),
                          Type.Null(),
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
      toStandardSchemaV1(
        Type.Object({ actorTaskId: Type.String({ examples: ['janedoe~my-task'] }) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ examples: ['my-task'] })),
          options: Type.Optional(
            Type.Union([
              Type.Object({
                build: Type.Optional(
                  Type.Union([Type.String({ examples: ['latest'] }), Type.Null()]),
                ),
                timeoutSecs: Type.Optional(
                  Type.Union([Type.Integer({ examples: [300] }), Type.Null()]),
                ),
                memoryMbytes: Type.Optional(
                  Type.Union([Type.Integer({ examples: [1024] }), Type.Null()]),
                ),
                maxItems: Type.Optional(
                  Type.Union([Type.Integer({ examples: [1000] }), Type.Null()]),
                ),
                maxTotalChargeUsd: Type.Optional(
                  Type.Union([Type.Number({ examples: [5] }), Type.Null()]),
                ),
                restartOnError: Type.Optional(
                  Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
                ),
                isMaxTotalChargeUsdSetByUser: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description:
                        'Whether the user explicitly set `maxTotalChargeUsd`. Returned only in schedule action `runOptions`, and only if it was provided.',
                      examples: [true],
                    }),
                    Type.Null(),
                  ]),
                ),
                forcePermissionLevel: Type.Optional(
                  Type.Union(
                    [
                      Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorPermissionLevel,
                      Type.Null(),
                    ],
                    {
                      description:
                        "Permission level to run the Actor with, overriding the Actor's own setting. Returned only in schedule action `runOptions`, and only if it was provided.",
                    },
                  ),
                ),
              }),
              Type.Null(),
            ]),
          ),
          input: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'The input configuration for the Actor task. This is a user-defined JSON object\nthat will be passed to the Actor when the task is run.\n',
                examples: [
                  { startUrls: [{ url: 'https://example.com' }], maxRequestsPerCrawl: 100 },
                ],
              }),
              Type.Array(
                Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesInputAnyOf0,
              ),
              Type.Null(),
            ]),
          ),
          title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          actorStandby: Type.Optional(
            Type.Union([
              Paths1v21actorsPostRequestBodyContentApplication1jsonSchemaPropertiesActorStandbyAnyOf0,
              Type.Null(),
            ]),
          ),
          publicConfig: Type.Optional(
            Paths1v21actorTasks1ActorTaskIdGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPublicConfigAnyOf0,
          ),
          isPublic: Type.Optional(
            Type.Boolean({
              description:
                'Set to `true` to publish the task on its public landing page, or `false` to unpublish it.\nSending the value the task already has does nothing.\n',
              examples: [true],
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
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
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      Type.Object({
                        items: Type.Array(
                          Type.Object({
                            id: Type.String({ examples: ['YiKoxjkaS9gjGTqhF'] }),
                            createdAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-12-12T07:34:14.202Z'],
                            }),
                            modifiedAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-12-13T08:36:13.202Z'],
                            }),
                            userId: Type.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
                            isAdHoc: Type.Optional(
                              Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
                            ),
                            isEnabled: Type.Optional(Type.Boolean({ examples: [true] })),
                            actionType: Type.Optional(
                              Type.String({
                                description:
                                  'Type of action the webhook performs: `HTTP_REQUEST`, `SLACK_MESSAGE`, `GOOGLE_MAIL`, `GOOGLE_DRIVE` or `GITHUB_ISSUE`.',
                                examples: ['HTTP_REQUEST'],
                              }),
                            ),
                            isApifyIntegration: Type.Optional(
                              Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
                            ),
                            shouldInterpolateStrings: Type.Optional(
                              Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
                            ),
                            eventTypes: Type.Array(
                              Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
                              { examples: [['ACTOR.RUN.SUCCEEDED']] },
                            ),
                            condition:
                              Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
                            ignoreSslErrors: Type.Boolean({ examples: [false] }),
                            doNotRetry: Type.Optional(
                              Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
                            ),
                            requestUrl: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uri',
                                  description:
                                    'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                                  examples: ['http://example.com/'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            payloadTemplate: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['{\\n "userId": {{userId}}...'] }),
                                Type.Null(),
                              ]),
                            ),
                            headersTemplate: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['{\\n "Authorization": "Bearer ..."}'] }),
                                Type.Null(),
                              ]),
                            ),
                            title: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['Notify on failure'] }),
                                Type.Null(),
                              ]),
                            ),
                            description: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['this is webhook description'] }),
                                Type.Null(),
                              ]),
                            ),
                            slackMessage: Type.Optional(
                              Type.Object(
                                {
                                  userIntegrationId: Type.Optional(
                                    Type.String({ examples: ['kLcd8Z4dzXN1z3QzS'] }),
                                  ),
                                  channelId: Type.Optional(
                                    Type.String({ examples: ['C01234ABCDE'] }),
                                  ),
                                  messageTemplate: Type.Optional(
                                    Type.String({
                                      examples: ['Actor run {{resource.id}} finished.'],
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'Slack message configuration. Present only when `actionType` is `SLACK_MESSAGE`.',
                                },
                              ),
                            ),
                            googleMail: Type.Optional(
                              Type.Object(
                                {
                                  userIntegrationId: Type.Optional(
                                    Type.String({ examples: ['kLcd8Z4dzXN1z3QzS'] }),
                                  ),
                                  emailTo: Type.Optional(
                                    Type.Array(Type.String(), { examples: [['bob@example.com']] }),
                                  ),
                                  subject: Type.Optional(
                                    Type.String({ examples: ['Actor run finished'] }),
                                  ),
                                  body: Type.Optional(
                                    Type.String({
                                      examples: ['Actor run {{resource.id}} finished.'],
                                    }),
                                  ),
                                  attachmentFormat: Type.Optional(
                                    Type.Union([Type.String({ examples: ['csv'] }), Type.Null()]),
                                  ),
                                  attachmentTransformation: Type.Optional(
                                    Paths1v21webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrivePropertiesTransformation,
                                  ),
                                },
                                {
                                  description:
                                    'Gmail email configuration. Present only when `actionType` is `GOOGLE_MAIL`.',
                                },
                              ),
                            ),
                            googleDrive: Type.Optional(
                              Type.Object(
                                {
                                  userIntegrationId: Type.Optional(
                                    Type.String({ examples: ['kLcd8Z4dzXN1z3QzS'] }),
                                  ),
                                  filename: Type.Optional(Type.String({ examples: ['results'] })),
                                  format: Type.Optional(
                                    Type.Union([Type.String({ examples: ['json'] }), Type.Null()]),
                                  ),
                                  transformation: Type.Optional(
                                    Type.Object(
                                      {
                                        fields: Type.Optional(
                                          Type.Array(Type.String(), {
                                            examples: [['title', 'url']],
                                          }),
                                        ),
                                        omit: Type.Optional(
                                          Type.Array(Type.String(), { examples: [['html']] }),
                                        ),
                                      },
                                      {
                                        description:
                                          'Selects which dataset item fields are included in the output.',
                                      },
                                    ),
                                  ),
                                },
                                {
                                  description:
                                    'Google Drive upload configuration. Present only when `actionType` is `GOOGLE_DRIVE`.',
                                },
                              ),
                            ),
                            githubIssue: Type.Optional(
                              Type.Object(
                                {
                                  userIntegrationId: Type.Optional(
                                    Type.String({ examples: ['kLcd8Z4dzXN1z3QzS'] }),
                                  ),
                                  repository: Type.Optional(
                                    Type.String({ examples: ['apify/apify-docs'] }),
                                  ),
                                  title: Type.Optional(
                                    Type.String({ examples: ['Actor run failed'] }),
                                  ),
                                  body: Type.Optional(
                                    Type.String({
                                      examples: ['Actor run {{resource.id}} failed.'],
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'GitHub issue configuration. Present only when `actionType` is `GITHUB_ISSUE`.',
                                },
                              ),
                            ),
                            lastDispatch: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  status:
                                    Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
                                  finishedAt: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        format: 'date-time',
                                        examples: ['2019-12-13T08:36:13.202Z'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  removedAt: Type.Optional(
                                    Type.Union([
                                      Type.String({ format: 'date-time', examples: [null] }),
                                      Type.Null(),
                                    ]),
                                  ),
                                }),
                                Type.Null(),
                              ]),
                            ),
                            stats: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  totalDispatches: Type.Optional(Type.Integer({ examples: [1] })),
                                }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ),
                      }),
                    ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Type.Object(
                        {
                          total: Type.Integer({
                            minimum: 0,
                            description: 'The total number of items available across all pages.',
                            examples: [1],
                          }),
                          offset: Type.Integer({
                            minimum: 0,
                            description: 'The starting position for this page of results.',
                            examples: [0],
                          }),
                          limit: Type.Integer({
                            minimum: 1,
                            description: 'The maximum number of items returned per page.',
                            examples: [1000],
                          }),
                          desc: Type.Boolean({
                            description: 'Whether the results are sorted in descending order.',
                            examples: [false],
                          }),
                          count: Type.Integer({
                            minimum: 0,
                            description: 'The number of items returned in this response.',
                            examples: [1],
                          }),
                        },
                        { description: 'Common pagination fields for list responses.' },
                      ),
                      Type.Object({
                        items: Type.Array(
                          Type.Object({
                            id: Type.String({ examples: ['HG7ML7M8z78YcAPEB'] }),
                            actId: Type.String({ examples: ['HDSasDasz78YcAPEB'] }),
                            userId: Type.Optional(Type.String({ examples: ['7sT5jcggjjA9fNcxF'] })),
                            actorTaskId: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['KJHSKHausidyaJKHs'] }),
                                Type.Null(),
                              ]),
                            ),
                            status:
                              Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
                            startedAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-11-30T07:34:24.202Z'],
                            }),
                            finishedAt: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'date-time',
                                  examples: ['2019-12-12T09:30:12.202Z'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            buildId: Type.String({ examples: ['HG7ML7M8z78YcAPEB'] }),
                            buildNumber: Type.Optional(
                              Type.String({
                                pattern:
                                  '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])(\\.[1-9][0-9]{0,4})$',
                                examples: ['0.0.2'],
                              }),
                            ),
                            buildNumberInt: Type.Optional(Type.Integer({ examples: [10000] })),
                            meta: Type.Object({
                              origin: Paths1v21actors1ActorId1runs1lastGetParameters2Schema,
                              clientIp: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'IP address of the client that started the run.',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              userAgent: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'User agent of the client that started the run.',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              scheduleId: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'ID of the schedule that triggered the run.',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              scheduledAt: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    format: 'date-time',
                                    description: 'Time when the run was scheduled.',
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              actorRunId: Type.Optional(
                                Type.String({
                                  description:
                                    'ID of the Actor run that started this run. Present only when the run was started from another run.',
                                  examples: ['HG7ML7M8z78YcAPEB'],
                                }),
                              ),
                              webhookDispatchId: Type.Optional(
                                Type.String({
                                  description:
                                    'ID of the webhook dispatch that started the run. Present only when the run was started by a webhook.',
                                  examples: ['asdLZtadYvn4mBZmm'],
                                }),
                              ),
                              scheduledAct2Id: Type.Optional(
                                Type.String({
                                  description:
                                    'ID of the schedule action that started the Actor. Present only on runs of Actors started by a schedule.',
                                  examples: ['c6KfSgoQzFhMk3etc'],
                                }),
                              ),
                              scheduledActorTaskId: Type.Optional(
                                Type.String({
                                  description:
                                    'ID of the schedule action that started the Actor task. Present only on runs of tasks started by a schedule.',
                                  examples: ['c6KfSgoQzFhMk3etc'],
                                }),
                              ),
                            }),
                            usageTotalUsd: Type.Number({ examples: [0.2] }),
                            defaultKeyValueStoreId: Type.String({
                              examples: ['sfAjeR4QmeJCQzTfe'],
                            }),
                            defaultDatasetId: Type.String({ examples: ['3ZojQDdFTsyE7Moy4'] }),
                            defaultRequestQueueId: Type.String({ examples: ['so93g2shcDzK3pA85'] }),
                            standby: Type.Optional(
                              Type.Union(
                                [
                                  Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStandbyAnyOf0,
                                  Type.Null(),
                                ],
                                {
                                  description:
                                    'Standby configuration of the run. `null` for runs that are not Actor Standby runs.',
                                },
                              ),
                            ),
                          }),
                        ),
                      }),
                    ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object(
                      {
                        id: Type.String({
                          description: 'Unique identifier of the Actor run.',
                          examples: ['HG7ML7M8z78YcAPEB'],
                        }),
                        actId: Type.String({
                          description: 'ID of the Actor that was run.',
                          examples: ['HDSasDasz78YcAPEB'],
                        }),
                        userId: Type.String({
                          description: 'ID of the user who started the run.',
                          examples: ['7sT5jcggjjA9fNcxF'],
                        }),
                        actorTaskId: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'ID of the Actor task, if the run was started from a task.',
                              examples: ['KJHSKHausidyaJKHs'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        startedAt: Type.String({
                          format: 'date-time',
                          description: 'Time when the Actor run started.',
                          examples: ['2019-11-30T07:34:24.202Z'],
                        }),
                        finishedAt: Type.Optional(
                          Type.Union([
                            Type.String({
                              format: 'date-time',
                              description: 'Time when the Actor run finished.',
                              examples: ['2019-12-12T09:30:12.202Z'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        status:
                          Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
                        statusMessage: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Detailed message about the run status.',
                              examples: ['Actor is running'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        isStatusMessageTerminal: Type.Optional(
                          Type.Union([
                            Type.Boolean({
                              description: 'Whether the status message is terminal (final).',
                              examples: [false],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        meta: Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesMeta,
                        pricingInfo: Type.Optional(
                          Paths1v21actors1ActorIdPutRequestBodyContentApplication1jsonSchemaPropertiesPricingInfosItems,
                        ),
                        stats: Type.Object(
                          {
                            inputBodyLen: Type.Optional(
                              Type.Union([
                                Type.Integer({ minimum: 0, examples: [240] }),
                                Type.Null(),
                              ]),
                            ),
                            migrationCount: Type.Optional(
                              Type.Integer({ minimum: 0, examples: [0] }),
                            ),
                            rebootCount: Type.Optional(Type.Integer({ minimum: 0, examples: [0] })),
                            restartCount: Type.Optional(
                              Type.Integer({ minimum: 0, examples: [0] }),
                            ),
                            resurrectCount: Type.Optional(
                              Type.Integer({ minimum: 0, examples: [2] }),
                            ),
                            memAvgBytes: Type.Optional(Type.Number({ examples: [267874071.9] })),
                            memMaxBytes: Type.Optional(
                              Type.Integer({ minimum: 0, examples: [404713472] }),
                            ),
                            memCurrentBytes: Type.Optional(
                              Type.Integer({ minimum: 0, examples: [0] }),
                            ),
                            cpuAvgUsage: Type.Optional(
                              Type.Number({ examples: [33.7532101107538] }),
                            ),
                            cpuMaxUsage: Type.Optional(
                              Type.Number({ examples: [169.650735534941] }),
                            ),
                            cpuCurrentUsage: Type.Optional(Type.Number({ examples: [0] })),
                            netRxBytes: Type.Optional(
                              Type.Integer({ minimum: 0, examples: [103508042] }),
                            ),
                            netTxBytes: Type.Optional(
                              Type.Integer({ minimum: 0, examples: [4854600] }),
                            ),
                            durationMillis: Type.Optional(
                              Type.Integer({ minimum: 0, examples: [248472] }),
                            ),
                            runTimeSecs: Type.Optional(
                              Type.Number({ minimum: 0, examples: [248.472] }),
                            ),
                            metamorph: Type.Optional(Type.Integer({ minimum: 0, examples: [0] })),
                            computeUnits: Type.Optional(
                              Type.Number({ minimum: 0, examples: [0.13804] }),
                            ),
                          },
                          { description: 'Statistics of the Actor run.' },
                        ),
                        chargedEventCounts: Type.Optional(
                          Type.Record(Type.String(), Type.Integer(), {
                            description:
                              "A map of charged event types to their counts. The keys are event type identifiers defined by the Actor's pricing model (pay-per-event), and the values are the number of times each event was charged during this run.",
                            examples: [
                              { 'actor-start': 1, 'page-crawled': 150, 'data-extracted': 75 },
                            ],
                          }),
                        ),
                        accountedChargedEventCounts: Type.Optional(
                          Type.Union([
                            Type.Record(Type.String(), Type.Integer(), {
                              description:
                                'A map of charged event types to the number of their charges that have already been accounted for billing. Present only for pay-per-event Actors.',
                              examples: [{ 'actor-start': 1, 'page-crawled': 150 }],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        eventUsage: Type.Optional(
                          Type.Record(
                            Type.String(),
                            Type.Object(
                              {
                                eventTotalUsd: Type.Number({
                                  description: 'Total cost of all charges of this event in USD.',
                                  examples: [0.15],
                                }),
                                eventTitle: Type.String({
                                  description: 'Human-readable title of the event.',
                                  examples: ['Page crawled'],
                                }),
                              },
                              {
                                description:
                                  'Cost of a single pay-per-event event type charged during the run.',
                              },
                            ),
                            {
                              description:
                                "Cost breakdown of the pay-per-event charges in USD, keyed by event type. Present only for pay-per-event runs, and not when the run was started by the Actor's owner.",
                            },
                          ),
                        ),
                        externalChargedTotalUsd: Type.Optional(
                          Type.Number({
                            description:
                              'Total price in USD of the pay-per-event charges made to other users. Present only on multi-tenant Standby runs.',
                            examples: [0.5],
                          }),
                        ),
                        standby: Type.Optional(
                          Type.Union(
                            [
                              Type.Object(
                                {
                                  deployment: Type.Union(
                                    [
                                      Type.Literal('SINGLE_TENANT'),
                                      Type.Literal('MULTI_TENANT_OWNER_PAID'),
                                      Type.Literal('MULTI_TENANT_FREE_USERS'),
                                      Type.Literal('MULTI_TENANT_PAYING_USERS'),
                                    ],
                                    {
                                      description:
                                        "Which pool the Server Actor run serves. `SINGLE_TENANT` is a private instance in the caller's account.\nThe `MULTI_TENANT_*` pools run in the Actor owner's account and serve many callers;\ncharges in them require a `requestId` (see the charge endpoint).\n",
                                      examples: ['MULTI_TENANT_PAYING_USERS'],
                                    },
                                  ),
                                },
                                {
                                  description:
                                    'Standby configuration of the run. Present only on Actor Standby runs.',
                                },
                              ),
                              Type.Null(),
                            ],
                            {
                              description:
                                'Server Actor deployment of this run, `null` for runs not started by a Server Actor request.',
                            },
                          ),
                        ),
                        integrationTracking: Type.Optional(
                          Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesIntegrationTracking,
                        ),
                        createdByOrganizationMemberUserId: Type.Optional(
                          Type.String({
                            description:
                              'ID of the organization member who started the run. Present only for runs started on behalf of an organization.',
                            examples: ['7sT5jcggjjA9fNcxF'],
                          }),
                        ),
                        consoleUrl: Type.Optional(
                          Type.String({
                            format: 'uri',
                            description:
                              'URL of the run in Apify Console. Returned only by the [Get Actor run](/api/v2/actor-run-get) endpoint.',
                            examples: ['https://console.apify.com/view/runs/HG7ML7M8z78YcAPEB'],
                          }),
                        ),
                        output: Type.Optional(
                          Type.Record(Type.String(), Type.String({ format: 'uri' }), {
                            description:
                              'Output links of the run, generated from the output schema of the Actor build. Present only if the build defines an output schema.',
                            examples: [
                              {
                                results:
                                  'https://api.apify.com/v2/datasets/wmKPijuyDnPZAPRMk/items',
                              },
                            ],
                          }),
                        ),
                        options: Type.Object(
                          {
                            build: Type.String({ examples: ['latest'] }),
                            timeoutSecs: Type.Integer({ minimum: 0, examples: [300] }),
                            memoryMbytes: Type.Integer({
                              minimum: 128,
                              maximum: 32768,
                              examples: [1024],
                            }),
                            diskMbytes: Type.Integer({ minimum: 0, examples: [2048] }),
                            restartOnError: Type.Optional(
                              Type.Union([
                                Type.Boolean({
                                  description:
                                    'Whether to automatically restart the run if it fails.',
                                  examples: [false],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            maxItems: Type.Optional(
                              Type.Union([
                                Type.Integer({ minimum: 0, examples: [1000] }),
                                Type.Null(),
                              ]),
                            ),
                            maxTotalChargeUsd: Type.Optional(
                              Type.Union([Type.Number({ minimum: 0, examples: [5] }), Type.Null()]),
                            ),
                            isMaxTotalChargeUsdSetByUser: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the user explicitly set `maxTotalChargeUsd` when starting the run. Not present for pay-per-result Actors.',
                                examples: [true],
                              }),
                            ),
                          },
                          { description: 'Configuration options for the Actor run.' },
                        ),
                        buildId: Type.String({
                          description: 'ID of the Actor build used for this run.',
                          examples: ['7sT5jcggjjA9fNcxF'],
                        }),
                        exitCode: Type.Optional(
                          Type.Union([
                            Type.Integer({
                              description: 'Exit code of the Actor run process.',
                              examples: [0],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        generalAccess: Type.Optional(
                          Type.Union(
                            [
                              Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                              Type.Null(),
                            ],
                            { description: 'General access level for the Actor run.' },
                          ),
                        ),
                        defaultKeyValueStoreId: Type.String({
                          description: 'ID of the default key-value store for this run.',
                          examples: ['eJNzqsbPiopwJcgGQ'],
                        }),
                        defaultDatasetId: Type.String({
                          description: 'ID of the default dataset for this run.',
                          examples: ['wmKPijuyDnPZAPRMk'],
                        }),
                        defaultRequestQueueId: Type.String({
                          description: 'ID of the default request queue for this run.',
                          examples: ['FL35cSF7jrxr3BY39'],
                        }),
                        storageIds: Type.Optional(
                          Type.Object(
                            {
                              datasets: Type.Optional(
                                Type.Object(
                                  {
                                    default: Type.Optional(
                                      Type.String({
                                        description: 'ID of the default dataset for this run.',
                                        examples: ['wmKPijuyDnPZAPRMk'],
                                      }),
                                    ),
                                  },
                                  {
                                    additionalProperties: Type.String(),
                                    description: 'Aliased dataset IDs for this run.',
                                  },
                                ),
                              ),
                              keyValueStores: Type.Optional(
                                Type.Object(
                                  {
                                    default: Type.Optional(
                                      Type.String({
                                        description:
                                          'ID of the default key-value store for this run.',
                                        examples: ['eJNzqsbPiopwJcgGQ'],
                                      }),
                                    ),
                                  },
                                  {
                                    additionalProperties: Type.String(),
                                    description: 'Aliased key-value store IDs for this run.',
                                  },
                                ),
                              ),
                              requestQueues: Type.Optional(
                                Type.Object(
                                  {
                                    default: Type.Optional(
                                      Type.String({
                                        description:
                                          'ID of the default request queue for this run.',
                                        examples: ['FL35cSF7jrxr3BY39'],
                                      }),
                                    ),
                                  },
                                  {
                                    additionalProperties: Type.String(),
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
                        buildNumber: Type.Optional(
                          Type.Union([
                            Type.String({
                              pattern:
                                '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])(\\.[1-9][0-9]{0,4})$',
                              description: 'Build number of the Actor build used for this run.',
                              examples: ['0.0.36'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        containerUrl: Type.Optional(
                          Type.String({
                            format: 'uri',
                            description: 'URL of the container running the Actor.',
                            examples: ['https://g8kd8kbc5ge8.runs.apify.net'],
                          }),
                        ),
                        isContainerServerReady: Type.Optional(
                          Type.Union([
                            Type.Boolean({
                              description:
                                "Whether the container's HTTP server is ready to accept requests.",
                              examples: [true],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        gitBranchName: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Name of the git branch used for the Actor build.',
                              examples: ['master'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        usage: Type.Optional(
                          Type.Union(
                            [
                              Type.Object({
                                ACTOR_COMPUTE_UNITS: Type.Optional(
                                  Type.Union([Type.Number({ examples: [3] }), Type.Null()]),
                                ),
                                DATASET_READS: Type.Optional(
                                  Type.Union([Type.Integer({ examples: [4] }), Type.Null()]),
                                ),
                                DATASET_WRITES: Type.Optional(
                                  Type.Union([Type.Integer({ examples: [4] }), Type.Null()]),
                                ),
                                KEY_VALUE_STORE_READS: Type.Optional(
                                  Type.Union([Type.Integer({ examples: [5] }), Type.Null()]),
                                ),
                                KEY_VALUE_STORE_WRITES: Type.Optional(
                                  Type.Union([Type.Integer({ examples: [3] }), Type.Null()]),
                                ),
                                KEY_VALUE_STORE_LISTS: Type.Optional(
                                  Type.Union([Type.Integer({ examples: [5] }), Type.Null()]),
                                ),
                                REQUEST_QUEUE_READS: Type.Optional(
                                  Type.Union([Type.Integer({ examples: [2] }), Type.Null()]),
                                ),
                                REQUEST_QUEUE_WRITES: Type.Optional(
                                  Type.Union([Type.Integer({ examples: [1] }), Type.Null()]),
                                ),
                                DATA_TRANSFER_INTERNAL_GBYTES: Type.Optional(
                                  Type.Union([Type.Number({ examples: [1] }), Type.Null()]),
                                ),
                                DATA_TRANSFER_EXTERNAL_GBYTES: Type.Optional(
                                  Type.Union([Type.Number({ examples: [3] }), Type.Null()]),
                                ),
                                PROXY_RESIDENTIAL_TRANSFER_GBYTES: Type.Optional(
                                  Type.Union([Type.Number({ examples: [34] }), Type.Null()]),
                                ),
                                PROXY_SERPS: Type.Optional(
                                  Type.Union([Type.Integer({ examples: [3] }), Type.Null()]),
                                ),
                                PROXY_UNBLOCKER_UNITS: Type.Optional(
                                  Type.Union([Type.Number({ examples: [0] }), Type.Null()]),
                                ),
                              }),
                              Type.Null(),
                            ],
                            { description: 'Resource usage statistics for the run.' },
                          ),
                        ),
                        usageTotalUsd: Type.Optional(
                          Type.Union([
                            Type.Number({
                              description:
                                "Total cost in USD for this run. Represents what you actually pay. For run owners: includes platform usage (compute units) and/or event costs depending on the Actor's pricing model. For run non-owners: only available for pay-per-event Actors (event costs only). Requires authentication token to access.",
                              examples: [0.2654],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        usageUsd: Type.Optional(
                          Type.Union(
                            [
                              Type.Object(
                                {
                                  ACTOR_COMPUTE_UNITS: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.0003] }), Type.Null()]),
                                  ),
                                  DATASET_READS: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.0001] }), Type.Null()]),
                                  ),
                                  DATASET_WRITES: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.0001] }), Type.Null()]),
                                  ),
                                  KEY_VALUE_STORE_READS: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.0001] }), Type.Null()]),
                                  ),
                                  KEY_VALUE_STORE_WRITES: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.00005] }), Type.Null()]),
                                  ),
                                  KEY_VALUE_STORE_LISTS: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.0001] }), Type.Null()]),
                                  ),
                                  REQUEST_QUEUE_READS: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.0001] }), Type.Null()]),
                                  ),
                                  REQUEST_QUEUE_WRITES: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.0001] }), Type.Null()]),
                                  ),
                                  DATA_TRANSFER_INTERNAL_GBYTES: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.001] }), Type.Null()]),
                                  ),
                                  DATA_TRANSFER_EXTERNAL_GBYTES: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.003] }), Type.Null()]),
                                  ),
                                  PROXY_RESIDENTIAL_TRANSFER_GBYTES: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.034] }), Type.Null()]),
                                  ),
                                  PROXY_SERPS: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.003] }), Type.Null()]),
                                  ),
                                  PROXY_UNBLOCKER_UNITS: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0] }), Type.Null()]),
                                  ),
                                },
                                {
                                  description:
                                    'Resource usage costs in USD. All values are monetary amounts in US dollars.',
                                },
                              ),
                              Type.Null(),
                            ],
                            {
                              description:
                                'Platform usage costs breakdown in USD. Only present if you own the run and are paying for platform usage (pay per usage, or pay per event with usage costs, such as runs of single-tenant Server Actors). Not available for standard pay-per-event Actors. Requires authentication token to access.',
                            },
                          ),
                        ),
                        metamorphs: Type.Optional(
                          Type.Union(
                            [
                              Type.Array(
                                Type.Object(
                                  {
                                    createdAt: Type.String({
                                      format: 'date-time',
                                      description: 'Time when the metamorph occurred.',
                                      examples: ['2019-11-30T07:39:24.202Z'],
                                    }),
                                    actorId: Type.String({
                                      description:
                                        'ID of the Actor that the run was metamorphed to.',
                                      examples: ['nspoEjklmnsF2oosD'],
                                    }),
                                    buildId: Type.String({
                                      description:
                                        'ID of the build used for the metamorphed Actor.',
                                      examples: ['ME6oKecqy5kXDS4KQ'],
                                    }),
                                    inputKey: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'Key of the input record in the key-value store.',
                                          examples: ['INPUT-METAMORPH-1'],
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    buildTags: Type.Optional(
                                      Type.Array(Type.String(), {
                                        description:
                                          'Build tags of the build used for the metamorphed Actor.',
                                        examples: [['latest']],
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      'Information about a metamorph event that occurred during the run.',
                                  },
                                ),
                              ),
                              Type.Null(),
                            ],
                            {
                              description: 'List of metamorph events that occurred during the run.',
                            },
                          ),
                        ),
                        platformUsageBillingModel: Type.Optional(
                          Type.String({
                            description:
                              'Indicates which party covers platform usage costs for this run.',
                            examples: ['USER'],
                          }),
                        ),
                      },
                      { description: 'Represents an Actor run and its associated data.' },
                    ),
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
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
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
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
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
      toStandardSchemaV1(
        Type.Object({ build: Type.Optional(Type.String({ examples: ['beta'] })) }),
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
                toStandardSchemaV1(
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
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.Array(Type.String(), { examples: [['SUCCEEDED']] })),
          startedAfter: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2025-09-01T00:00:00.000Z'] }),
          ),
          startedBefore: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2025-09-17T23:59:59.000Z'] }),
          ),
          deployment: Type.Optional(Type.Array(Type.String(), { examples: [['SINGLE_TENANT']] })),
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
                toStandardSchemaV1(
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
      toStandardSchemaV1(Type.Object({ runId: Type.String({ examples: ['3KH8gEpp4d8uQSe8T'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          waitForFinish: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['60'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Paths1v21actorTasks1ActorTaskId1runsPostResponses201ContentApplication1jsonSchemaPropertiesData,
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
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            runId: Type.Optional(Type.String({ examples: ['3KH8gEpp4d8uQSe8T'] })),
            statusMessage: Type.Optional(Type.String({ examples: ['Actor has finished'] })),
            isStatusMessageTerminal: Type.Optional(Type.Boolean({ examples: [true] })),
            generalAccess: Type.Optional(
              Type.Union(
                [
                  Type.Literal('ANYONE_WITH_ID_CAN_READ'),
                  Type.Literal('ANYONE_WITH_NAME_CAN_READ'),
                  Type.Literal('FOLLOW_USER_SETTING'),
                  Type.Literal('RESTRICTED'),
                ],
                {
                  description: 'Defines the general access level for the resource.',
                  examples: ['RESTRICTED'],
                },
              ),
            ),
          }),
          Type.Any({
            examples: [
              {
                runId: '3KH8gEpp4d8uQSe8T',
                statusMessage: 'Actor has finished',
                isStatusMessageTerminal: true,
              },
            ],
          }),
        ]),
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
      toStandardSchemaV1(
        Type.Object({
          gracefully: Type.Optional(
            Codec(
              Type.String({
                examples: ['true'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
      toStandardSchemaV1(
        Type.Object({
          targetActorId: Type.String({ examples: ['HDSasDasz78YcAPEB'] }),
          build: Type.Optional(Type.String({ examples: ['beta'] })),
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
                toStandardSchemaV1(Type.Object({}, { additionalProperties: false })),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          eventName: Type.String({ examples: ['ANALYZE_PAGE'] }),
          count: Type.Integer({ examples: [1] }),
          requestId: Type.Optional(
            Type.String({
              description:
                'ID of the Server Actor request being charged, from the `X-Actor-Request-ID` header of the incoming request. Required for multi-tenant Server Actor runs, where it identifies the request the charge belongs to. Runs of single-tenant Server Actors ignore it.',
              examples: ['7Hs2kQw9LxP4mN1vB'],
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      Type.Object({
                        items: Type.Array(
                          Type.Object({
                            id: Type.String({ examples: ['HG7ML7M8z78YcAPEB'] }),
                            actId: Type.Optional(Type.String({ examples: ['janedoe~my-actor'] })),
                            userId: Type.Optional(Type.String({ examples: ['klmdEpoiojmdEMlk3'] })),
                            status:
                              Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesStatus,
                            startedAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-11-30T07:34:24.202Z'],
                            }),
                            finishedAt: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'date-time',
                                  examples: ['2019-12-12T09:30:12.202Z'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            usageTotalUsd: Type.Optional(
                              Type.Number({
                                description:
                                  'Total cost in USD for this build. Requires authentication token to access.',
                                examples: [0.02],
                              }),
                            ),
                            buildNumber: Type.String({
                              pattern:
                                '^([0-9]|[1-9][0-9])\\.([0-9]|[1-9][0-9])(\\.[1-9][0-9]{0,4})$',
                              examples: ['0.1.1'],
                            }),
                            buildNumberInt: Type.Optional(Type.Integer({ examples: [10000] })),
                            meta: Type.Optional(
                              Paths1v21actors1ActorId1buildsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesMeta,
                            ),
                          }),
                        ),
                      }),
                    ]),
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
                toStandardSchemaV1(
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
      toStandardSchemaV1(
        Type.Object({ buildId: Type.String({ examples: ['soSkq9ekdmfOslopH'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          waitForFinish: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['60'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({}, { description: 'A standard OpenAPI 3.x JSON document.' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      total: Type.Integer({ examples: [1] }),
                      items: Type.Array(
                        Paths1v21actorOauthAccounts1AccountIdGetResponses200ContentApplication1jsonSchemaPropertiesData,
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
      toStandardSchemaV1(
        Type.Object({ connectionId: Type.String({ examples: ['kD9fm2Xp4cJq7Lw8N'] }) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object(
                      {
                        _id: Type.String({ examples: ['Rk3mP8xQ2vN5tY7wZ'] }),
                        userId: Type.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
                        connectionId: Type.String({ examples: ['kD9fm2Xp4cJq7Lw8N'] }),
                        createdAt: Type.String({
                          format: 'date-time',
                          examples: ['2026-01-28T10:00:00.000Z'],
                        }),
                        modifiedAt: Type.String({
                          format: 'date-time',
                          examples: ['2026-01-28T10:05:00.000Z'],
                        }),
                        authorizedAt: Type.Optional(
                          Type.Union([
                            Type.String({
                              format: 'date-time',
                              examples: ['2026-01-28T10:05:00.000Z'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        description: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'Label of the connected account, usually its email address.',
                              examples: ['jane.doe@example.com'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        data: Type.Any({
                          description:
                            'The OAuth tokens of the account, such as `access_token`, `refresh_token`, `scope` and `expiry_date`. The exact\nfields depend on the OAuth provider.\n',
                        }),
                      },
                      {
                        description:
                          'An account a user connected through an Actor OAuth connection.',
                      },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ accountId: Type.String({ examples: ['Rk3mP8xQ2vN5tY7wZ'] }) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      Type.Object({
                        unnamed: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the listing was filtered to only unnamed key-value stores.',
                            examples: [false],
                          }),
                        ),
                        items: Type.Array(
                          Type.Object({
                            id: Type.String({ examples: ['WkzbQMuFYuamGv3YF'] }),
                            name: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['d7b9MDYsbtX5L7XAj'] }),
                                Type.Null(),
                              ]),
                            ),
                            title: Type.Optional(
                              Type.Union([Type.String({ examples: ['My Store'] }), Type.Null()]),
                            ),
                            userId: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['BPWDBd7Z9c746JAnF'] }),
                                Type.Null(),
                              ]),
                            ),
                            username: Type.Optional(
                              Type.Union([Type.String({ examples: ['janedoe'] }), Type.Null()]),
                            ),
                            createdAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-12-12T07:34:14.202Z'],
                            }),
                            modifiedAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-12-13T08:36:13.202Z'],
                            }),
                            accessedAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-12-14T08:36:13.202Z'],
                            }),
                            actId: Type.Optional(
                              Type.Union([Type.String({ examples: [null] }), Type.Null()]),
                            ),
                            actRunId: Type.Optional(
                              Type.Union([Type.String({ examples: [null] }), Type.Null()]),
                            ),
                            schema: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    'Optional JSON schema describing the keys stored in the key-value store. Older stores return it as a JSON string.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            generalAccess: Type.Optional(
                              Type.Union([
                                Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                                Type.Null(),
                              ]),
                            ),
                            stats: Type.Optional(
                              Type.Object({
                                readCount: Type.Optional(Type.Integer({ examples: [9] })),
                                writeCount: Type.Optional(Type.Integer({ examples: [3] })),
                                deleteCount: Type.Optional(Type.Integer({ examples: [6] })),
                                listCount: Type.Optional(Type.Integer({ examples: [2] })),
                                s3StorageBytes: Type.Optional(
                                  Type.Integer({
                                    description: 'Storage size in bytes.',
                                    examples: [18],
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ),
                      }),
                    ]),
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
      toStandardSchemaV1(
        Type.Object({ ownership: Type.Optional(Paths1v21datasetsGetParameters4Schema) }),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Object({
                        id: Type.String({ examples: ['WkzbQMuFYuamGv3YF'] }),
                        name: Type.Optional(
                          Type.Union([
                            Type.String({ examples: ['d7b9MDYsbtX5L7XAj'] }),
                            Type.Null(),
                          ]),
                        ),
                        title: Type.Optional(
                          Type.Union([Type.String({ examples: ['My Store'] }), Type.Null()]),
                        ),
                        userId: Type.Optional(
                          Type.Union([
                            Type.String({ examples: ['BPWDBd7Z9c746JAnF'] }),
                            Type.Null(),
                          ]),
                        ),
                        username: Type.Optional(
                          Type.Union([Type.String({ examples: ['janedoe'] }), Type.Null()]),
                        ),
                        createdAt: Type.String({
                          format: 'date-time',
                          examples: ['2019-12-12T07:34:14.202Z'],
                        }),
                        modifiedAt: Type.String({
                          format: 'date-time',
                          examples: ['2019-12-13T08:36:13.202Z'],
                        }),
                        accessedAt: Type.String({
                          format: 'date-time',
                          examples: ['2019-12-14T08:36:13.202Z'],
                        }),
                        actId: Type.Optional(
                          Type.Union([Type.String({ examples: [null] }), Type.Null()]),
                        ),
                        actRunId: Type.Optional(
                          Type.Union([Type.String({ examples: [null] }), Type.Null()]),
                        ),
                        consoleUrl: Type.Optional(
                          Type.String({
                            format: 'uri',
                            examples: [
                              'https://console.apify.com/storage/key-value-stores/27TmTznX9YPeAYhkC',
                            ],
                          }),
                        ),
                        keysPublicUrl: Type.Optional(
                          Type.String({
                            format: 'uri',
                            description:
                              'A public link to access keys of the key-value store directly.',
                            examples: [
                              'https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/keys?signature=abc123',
                            ],
                          }),
                        ),
                        recordsPublicUrl: Type.Optional(
                          Type.String({
                            format: 'uri',
                            description:
                              'A public link to access records of the key-value store directly.',
                            examples: [
                              'https://api.apify.com/v2/key-value-stores/WkzbQMuFYuamGv3YF/records',
                            ],
                          }),
                        ),
                        schema: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {},
                              {
                                description:
                                  'Optional JSON schema describing the keys stored in the key-value store.',
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        urlSigningSecretKey: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the key-value store.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        generalAccess: Type.Optional(
                          Type.Union([
                            Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                            Type.Null(),
                          ]),
                        ),
                        stats: Type.Optional(
                          Type.Object({
                            readCount: Type.Optional(Type.Integer({ examples: [9] })),
                            writeCount: Type.Optional(Type.Integer({ examples: [3] })),
                            deleteCount: Type.Optional(Type.Integer({ examples: [6] })),
                            listCount: Type.Optional(Type.Integer({ examples: [2] })),
                            s3StorageBytes: Type.Optional(Type.Integer({ examples: [18] })),
                            storageBytes: Type.Optional(Type.Integer({ examples: [457225] })),
                          }),
                        ),
                      }),
                    },
                    { description: 'Response containing key-value store data.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({ name: Type.Optional(Type.String({ examples: ['eshop-values'] })) }),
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
      toStandardSchemaV1(
        Type.Object({ storeId: Type.String({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          exclusiveStartKey: Type.Optional(Type.String({ examples: ['Ihnsp8YrvJ8102Kj'] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      examples: ['100'],
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '1000',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          collection: Type.Optional(Type.String({ examples: ['postImages'] })),
          prefix: Type.Optional(Type.String({ examples: ['post-images-'] })),
          signature: Type.Optional(Type.String({ examples: ['2wTI46Bg8qWQrV7tavlPI'] })),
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
      toStandardSchemaV1(
        Type.Object({
          collection: Type.Optional(Type.String({ examples: ['my-collection'] })),
          prefix: Type.Optional(Type.String({ examples: ['my-prefix/'] })),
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
      toStandardSchemaV1(Type.Object({ recordKey: Type.String({ examples: ['someKey'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          attachment: Type.Optional(
            Codec(
              Type.String({
                examples: ['true'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      Type.Object({
                        unnamed: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the listing was filtered to only unnamed datasets.',
                            examples: [false],
                          }),
                        ),
                        items: Type.Array(
                          Type.Object({
                            id: Type.String({ examples: ['WkzbQMuFYuamGv3YF'] }),
                            name: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['d7b9MDYsbtX5L7XAj'] }),
                                Type.Null(),
                              ]),
                            ),
                            userId: Type.String({ examples: ['tbXmWu7GCxnyYtSiL'] }),
                            createdAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-12-12T07:34:14.202Z'],
                            }),
                            modifiedAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-12-13T08:36:13.202Z'],
                            }),
                            accessedAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-12-14T08:36:13.202Z'],
                            }),
                            itemCount: Type.Integer({ examples: [7] }),
                            cleanItemCount: Type.Integer({ examples: [5] }),
                            actId: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
                                Type.Null(),
                              ]),
                            ),
                            actRunId: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['HG7ML7M8z78YcAPEB'] }),
                                Type.Null(),
                              ]),
                            ),
                            title: Type.Optional(
                              Type.Union([Type.String({ examples: ['My Dataset'] }), Type.Null()]),
                            ),
                            username: Type.Optional(Type.String({ examples: ['janedoe'] })),
                            generalAccess: Type.Optional(
                              Type.Union([
                                Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                                Type.Null(),
                              ]),
                            ),
                            stats: Type.Optional(
                              Paths1v21datasetsPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesStats,
                            ),
                          }),
                        ),
                      }),
                    ]),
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
      toStandardSchemaV1(
        Type.Object({
          unnamed: Type.Optional(
            Codec(
              Type.String({
                examples: ['true'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ownership: Type.Optional(
            Type.Union([Type.Literal('ownedByMe'), Type.Literal('sharedWithMe')], {
              examples: ['ownedByMe'],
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Object({
                        id: Type.String({ examples: ['WkzbQMuFYuamGv3YF'] }),
                        name: Type.Optional(
                          Type.Union([
                            Type.String({ examples: ['d7b9MDYsbtX5L7XAj'] }),
                            Type.Null(),
                          ]),
                        ),
                        title: Type.Optional(
                          Type.Union([Type.String({ examples: ['My Dataset'] }), Type.Null()]),
                        ),
                        userId: Type.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
                        createdAt: Type.String({
                          format: 'date-time',
                          examples: ['2019-12-12T07:34:14.202Z'],
                        }),
                        modifiedAt: Type.String({
                          format: 'date-time',
                          examples: ['2019-12-13T08:36:13.202Z'],
                        }),
                        accessedAt: Type.String({
                          format: 'date-time',
                          examples: ['2019-12-14T08:36:13.202Z'],
                        }),
                        itemCount: Type.Integer({ minimum: 0, examples: [7] }),
                        cleanItemCount: Type.Integer({ minimum: 0, examples: [5] }),
                        actId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        actRunId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        fields: Type.Optional(
                          Type.Union([Type.Array(Type.String(), { description: '' }), Type.Null()]),
                        ),
                        schema: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {},
                              {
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
                                          properties: {
                                            linkUrl: { label: 'Link URL', format: 'link' },
                                          },
                                        },
                                      },
                                    },
                                  },
                                ],
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        consoleUrl: Type.String({
                          format: 'uri',
                          examples: [
                            'https://console.apify.com/storage/datasets/27TmTznX9YPeAYhkC',
                          ],
                        }),
                        itemsPublicUrl: Type.Optional(
                          Type.String({
                            format: 'uri',
                            description: 'A public link to access the dataset items directly.',
                            examples: [
                              'https://api.apify.com/v2/datasets/WkzbQMuFYuamGv3YF/items?signature=abc123',
                            ],
                          }),
                        ),
                        urlSigningSecretKey: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'A secret key for generating signed public URLs. It is only provided to clients with WRITE permission for the dataset.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        generalAccess: Type.Optional(
                          Type.Union([
                            Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                            Type.Null(),
                          ]),
                        ),
                        stats: Type.Optional(
                          Type.Object({
                            readCount: Type.Optional(Type.Integer({ examples: [22] })),
                            writeCount: Type.Optional(Type.Integer({ examples: [3] })),
                            storageBytes: Type.Optional(
                              Type.Integer({
                                description: 'Total storage size in bytes.',
                                examples: [783],
                              }),
                            ),
                            inflatedBytes: Type.Optional(
                              Type.Integer({
                                description: 'Uncompressed size in bytes.',
                                examples: [0],
                              }),
                            ),
                          }),
                        ),
                      }),
                    },
                    { description: 'Response containing dataset metadata.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({ name: Type.Optional(Type.String({ examples: ['eshop-items'] })) }),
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
      toStandardSchemaV1(
        Type.Object({ datasetId: Type.String({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-encoding': Type.Optional(
            Type.Union([
              Type.Literal('br'),
              Type.Literal('gzip'),
              Type.Literal('zstd'),
              Type.Literal('deflate'),
              Type.Literal('identity'),
            ]),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Intersect(
                        [
                          Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                          Type.Object({
                            unnamed: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether the listing was filtered to only unnamed request queues.',
                                examples: [false],
                              }),
                            ),
                            items: Type.Array(
                              Type.Object(
                                {
                                  id: Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesId,
                                  name: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description: 'The name of the request queue.',
                                        examples: ['some-name'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  title: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description: 'The title of the request queue.',
                                        examples: ['My Queue'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  userId:
                                    Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesUserId,
                                  username: Type.Optional(
                                    Type.String({
                                      description:
                                        'The username of the user who owns the request queue.',
                                      examples: ['janedoe'],
                                    }),
                                  ),
                                  createdAt:
                                    Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesCreatedAt,
                                  modifiedAt:
                                    Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesModifiedAt,
                                  accessedAt:
                                    Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesAccessedAt,
                                  expireAt: Type.Optional(
                                    Type.String({
                                      format: 'date-time',
                                      description:
                                        'The timestamp when the request queue will expire and be deleted.',
                                      examples: ['2019-06-02T17:15:06.751Z'],
                                    }),
                                  ),
                                  totalRequestCount:
                                    Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesTotalRequestCount,
                                  handledRequestCount:
                                    Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesHandledRequestCount,
                                  pendingRequestCount:
                                    Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesPendingRequestCount,
                                  actId: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description:
                                          'The ID of the Actor that created this request queue.',
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  actRunId: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description:
                                          'The ID of the Actor run that created this request queue.',
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  hadMultipleClients:
                                    Paths1v21requestQueuesPostResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesHadMultipleClients,
                                  generalAccess: Type.Optional(
                                    Type.Union([
                                      Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                                      Type.Null(),
                                    ]),
                                  ),
                                  stats: Type.Optional(
                                    Type.Object(
                                      {
                                        deleteCount: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'The number of delete operations performed on the request queue.',
                                            examples: [0],
                                          }),
                                        ),
                                        headItemReadCount: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'The number of times requests from the head were read.',
                                            examples: [5],
                                          }),
                                        ),
                                        readCount: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'The total number of read operations performed on the request queue.',
                                            examples: [100],
                                          }),
                                        ),
                                        writeCount: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'The total number of write operations performed on the request queue.',
                                            examples: [10],
                                          }),
                                        ),
                                        s3StorageBytes: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'The storage size in bytes of requests stored in S3.',
                                            examples: [0],
                                          }),
                                        ),
                                        dynamodbStorageBytes: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'The storage size in bytes of requests stored in DynamoDB.',
                                            examples: [1024],
                                          }),
                                        ),
                                      },
                                      {
                                        description:
                                          'Statistics about request queue operations and storage, as returned in request queue lists.',
                                      },
                                    ),
                                  ),
                                },
                                {
                                  description:
                                    'A shortened request queue object for list responses.',
                                },
                              ),
                              { description: 'The array of request queues.' },
                            ),
                          }),
                        ],
                        { description: 'A paginated list of request queues.' },
                      ),
                    },
                    { description: 'Response containing a list of request queues.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({ ownership: Type.Optional(Paths1v21datasetsGetParameters4Schema) }),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Object(
                        {
                          id: Type.String({
                            description: 'A unique identifier assigned to the request queue.',
                            examples: ['WkzbQMuFYuamGv3YF'],
                          }),
                          name: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'The name of the request queue.',
                                examples: ['some-name'],
                              }),
                              Type.Null(),
                            ]),
                          ),
                          title: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'The title of the request queue.',
                                examples: ['My Queue'],
                              }),
                              Type.Null(),
                            ]),
                          ),
                          userId: Type.String({
                            description: 'The ID of the user who owns the request queue.',
                            examples: ['wRsJZtadYvn4mBZmm'],
                          }),
                          actId: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'The ID of the Actor that created this request queue.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          actRunId: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'The ID of the Actor run that created this request queue.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          createdAt: Type.String({
                            format: 'date-time',
                            description: 'The timestamp when the request queue was created.',
                            examples: ['2019-12-12T07:34:14.202Z'],
                          }),
                          modifiedAt: Type.String({
                            format: 'date-time',
                            description:
                              'The timestamp when the request queue was last modified. Modifications include adding, updating, or removing requests, as well as locking or unlocking requests in the request queue.',
                            examples: ['2019-12-13T08:36:13.202Z'],
                          }),
                          accessedAt: Type.String({
                            format: 'date-time',
                            description: 'The timestamp when the request queue was last accessed.',
                            examples: ['2019-12-14T08:36:13.202Z'],
                          }),
                          totalRequestCount: Type.Integer({
                            minimum: 0,
                            description: 'The total number of requests in the request queue.',
                            examples: [870],
                          }),
                          handledRequestCount: Type.Integer({
                            minimum: 0,
                            description: 'The number of requests that have been handled.',
                            examples: [100],
                          }),
                          pendingRequestCount: Type.Integer({
                            description:
                              'The number of requests that are pending and have not been handled yet.',
                            examples: [670],
                          }),
                          hadMultipleClients: Type.Boolean({
                            description:
                              'Whether the request queue has been accessed by multiple different clients.',
                            examples: [true],
                          }),
                          consoleUrl: Type.String({
                            format: 'uri',
                            description: 'The URL to view the request queue in the Apify console.',
                            examples: ['https://api.apify.com/v2/request-queues/27TmTznX9YPeAYhkC'],
                          }),
                          stats: Type.Optional(
                            Type.Object(
                              {
                                deleteCount: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The number of delete operations performed on the request queue.',
                                    examples: [0],
                                  }),
                                ),
                                headItemReadCount: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The number of times requests from the head were read.',
                                    examples: [5],
                                  }),
                                ),
                                readCount: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The total number of read operations performed on the request queue.',
                                    examples: [100],
                                  }),
                                ),
                                storageBytes: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The total storage size in bytes used by the request queue.',
                                    examples: [1024],
                                  }),
                                ),
                                writeCount: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The total number of write operations performed on the request queue.',
                                    examples: [10],
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Statistics about request queue operations and storage.',
                              },
                            ),
                          ),
                          generalAccess: Type.Optional(
                            Type.Union([
                              Paths1v21actorRuns1RunIdPutRequestBodyContentApplication1jsonSchemaAllOf0PropertiesGeneralAccess,
                              Type.Null(),
                            ]),
                          ),
                        },
                        {
                          description: 'A request queue object containing metadata and statistics.',
                        },
                      ),
                    },
                    { description: 'Response containing request queue data.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({ name: Type.Optional(Type.String({ examples: ['example-com'] })) }),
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
      toStandardSchemaV1(Type.Object({ 'content-type': Type.Literal('application/json') })),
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
      toStandardSchemaV1(
        Type.Object({
          exclusiveStartId: Type.Optional(Type.String({ examples: ['Ihnsp8YrvJ8102Kj'] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['100'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ examples: ['eyJyZXF1ZXN0SWQiOiI2OFRqQ2RaTDNvM2hiUU0ifQ'] }),
          ),
          filter: Type.Optional(
            Type.Array(Type.Union([Type.Literal('locked'), Type.Literal('pending')]), {
              examples: [['locked']],
            }),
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
      toStandardSchemaV1(
        Type.Object({ forefront: Type.Optional(Type.String({ examples: ['false'] })) }),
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
      toStandardSchemaV1(
        Type.Object({ requestId: Type.String({ examples: ['xpsmkDlspokDSmklS'] }) }),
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
      toStandardSchemaV1(
        Type.Object({ queueId: Type.String({ examples: ['WkzbQMuFYuamGv3YF'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['100'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          clientKey: Type.Optional(Type.String({ examples: ['client-abc'] })),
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
      toStandardSchemaV1(
        Type.Object({
          lockSecs: Codec(
            Type.Refine(
              Type.String({
                examples: ['60'],
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    examples: ['25'],
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) <= 25,
                () => 'must be <= 25',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({ forefront: Type.Optional(Type.String({ examples: ['false'] })) }),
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
      toStandardSchemaV1(
        Type.Object({ forefront: Type.Optional(Type.String({ examples: ['false'] })) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      Type.Object({
                        items: Type.Array(
                          Type.Object({
                            id: Type.String({ examples: ['YiKoxjkaS9gjGTqhF'] }),
                            createdAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-12-12T07:34:14.202Z'],
                            }),
                            modifiedAt: Type.String({
                              format: 'date-time',
                              examples: ['2019-12-13T08:36:13.202Z'],
                            }),
                            userId: Type.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
                            isAdHoc: Type.Optional(
                              Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
                            ),
                            isApifyIntegration: Type.Optional(Type.Boolean({ examples: [false] })),
                            isEnabled: Type.Optional(Type.Boolean({ examples: [true] })),
                            actionType: Type.Optional(Type.String({ examples: ['HTTP_REQUEST'] })),
                            shouldInterpolateStrings: Type.Optional(
                              Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
                            ),
                            eventTypes: Type.Array(
                              Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
                              { examples: [['ACTOR.RUN.SUCCEEDED']] },
                            ),
                            condition:
                              Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
                            ignoreSslErrors: Type.Boolean({ examples: [false] }),
                            doNotRetry: Type.Boolean({ examples: [false] }),
                            requestUrl: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uri',
                                  description:
                                    'URL of the HTTP request sent by the webhook. It is omitted or `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                                  examples: ['http://example.com/'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            headersTemplate: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['{\\n "Authorization": "Bearer ..."}'] }),
                                Type.Null(),
                              ]),
                            ),
                            title: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['Notify on failure'] }),
                                Type.Null(),
                              ]),
                            ),
                            description: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['this is webhook description'] }),
                                Type.Null(),
                              ]),
                            ),
                            slackMessage: Type.Optional(
                              Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesSlackMessage,
                            ),
                            googleMail: Type.Optional(
                              Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleMail,
                            ),
                            googleDrive: Type.Optional(
                              Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrive,
                            ),
                            githubIssue: Type.Optional(
                              Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGithubIssue,
                            ),
                            lastDispatch: Type.Optional(
                              Type.Union([
                                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesLastDispatchAnyOf0,
                                Type.Null(),
                              ]),
                            ),
                            stats: Type.Optional(
                              Type.Union([
                                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesStatsAnyOf0,
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ),
                      }),
                    ]),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItems,
                    },
                    { description: 'Response containing webhook data.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          isAdHoc: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
          eventTypes: Type.Array(
            Type.Union(
              [
                Type.Literal('ACTOR.BUILD.ABORTED'),
                Type.Literal('ACTOR.BUILD.CREATED'),
                Type.Literal('ACTOR.BUILD.FAILED'),
                Type.Literal('ACTOR.BUILD.SUCCEEDED'),
                Type.Literal('ACTOR.BUILD.TIMED_OUT'),
                Type.Literal('ACTOR.RUN.ABORTED'),
                Type.Literal('ACTOR.RUN.CREATED'),
                Type.Literal('ACTOR.RUN.FAILED'),
                Type.Literal('ACTOR.RUN.RESURRECTED'),
                Type.Literal('ACTOR.RUN.SUCCEEDED'),
                Type.Literal('ACTOR.RUN.TIMED_OUT'),
                Type.Literal('TEST'),
              ],
              { description: 'Type of event that triggers the webhook.' },
            ),
            { examples: [['ACTOR.RUN.SUCCEEDED']] },
          ),
          condition: Type.Object({
            actorId: Type.Optional(
              Type.Union([Type.String({ examples: ['hksJZtadYvn4mBuin'] }), Type.Null()]),
            ),
            actorTaskId: Type.Optional(
              Type.Union([Type.String({ examples: ['asdLZtadYvn4mBZmm'] }), Type.Null()]),
            ),
            actorRunId: Type.Optional(
              Type.Union([Type.String({ examples: ['hgdKZtadYvn4mBpoi'] }), Type.Null()]),
            ),
          }),
          idempotencyKey: Type.Optional(
            Type.Union([Type.String({ examples: ['fdSJmdP3nfs7sfk3y'] }), Type.Null()]),
          ),
          ignoreSslErrors: Type.Optional(
            Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
          ),
          doNotRetry: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
          requestUrl: Type.String({ examples: ['http://example.com/'] }),
          payloadTemplate: Type.Optional(
            Type.Union([Type.String({ examples: ['{\\n "userId": {{userId}}...'] }), Type.Null()]),
          ),
          headersTemplate: Type.Optional(
            Type.Union([
              Type.String({ examples: ['{\\n "Authorization": "Bearer ..."}'] }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([Type.String({ examples: ['this is webhook description'] }), Type.Null()]),
          ),
          shouldInterpolateStrings: Type.Optional(
            Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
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
      toStandardSchemaV1(
        Type.Object({ webhookId: Type.String({ examples: ['pVJtoTelgYUq4qJOt'] }) }),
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
      toStandardSchemaV1(
        Type.Object({
          isAdHoc: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
          eventTypes: Type.Optional(
            Type.Union([
              Type.Array(
                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
                { description: '', examples: [['ACTOR.RUN.SUCCEEDED']] },
              ),
              Type.Null(),
            ]),
          ),
          condition: Type.Optional(
            Type.Union([
              Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
              Type.Null(),
            ]),
          ),
          ignoreSslErrors: Type.Optional(
            Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
          ),
          doNotRetry: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
          requestUrl: Type.Optional(
            Type.Union([
              Type.String({ format: 'uri', examples: ['http://example.com/'] }),
              Type.Null(),
            ]),
          ),
          payloadTemplate: Type.Optional(
            Type.Union([Type.String({ examples: ['{\\n "userId": {{userId}}...'] }), Type.Null()]),
          ),
          headersTemplate: Type.Optional(
            Type.Union([
              Type.String({ examples: ['{\\n "Authorization": "Bearer ..."}'] }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([Type.String({ examples: ['this is webhook description'] }), Type.Null()]),
          ),
          shouldInterpolateStrings: Type.Optional(
            Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      id: Type.String({ examples: ['asdLZtadYvn4mBZmm'] }),
                      userId: Type.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
                      webhookId: Type.String({ examples: ['asdLZtadYvn4mBZmm'] }),
                      createdAt: Type.String({
                        format: 'date-time',
                        examples: ['2019-12-12T07:34:14.202Z'],
                      }),
                      status: Type.Union(
                        [Type.Literal('ACTIVE'), Type.Literal('SUCCEEDED'), Type.Literal('FAILED')],
                        {
                          description:
                            'Status of the webhook dispatch indicating whether the HTTP request was successful.',
                        },
                      ),
                      eventType:
                        Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventTypesItems,
                      eventData: Type.Optional(
                        Type.Union([
                          Type.Object({
                            actorId: Type.String({ examples: ['vvE7iMKuMc5qTHHsR'] }),
                            actorRunId: Type.Optional(
                              Type.String({ examples: ['JgwXN9BdwxGcu9MMF'] }),
                            ),
                            actorBuildId: Type.Optional(
                              Type.String({ examples: ['HG7ML7M8z78YcAPEB'] }),
                            ),
                            actorTaskId: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['zRLp8SDOZz2NyLg7K'] }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                          Type.Null(),
                        ]),
                      ),
                      webhook: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              _id: Type.Optional(
                                Type.String({
                                  description:
                                    'ID of the webhook. The API returns it under `_id`, not `id`.',
                                  examples: ['YiKoxjkaS9gjGTqhF'],
                                }),
                              ),
                              actionType: Type.Optional(
                                Type.String({ examples: ['HTTP_REQUEST'] }),
                              ),
                              condition: Type.Optional(
                                Paths1v21webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesCondition,
                              ),
                              requestUrl: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    format: 'uri',
                                    description:
                                      'URL of the HTTP request sent by the webhook. It is `null` for hook actions other than the conventional HTTP case (e.g. Slack or email notifications).',
                                    examples: ['https://example.com/webhook'],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              isAdHoc: Type.Optional(Type.Boolean({ examples: [false] })),
                              isApifyIntegration: Type.Optional(
                                Type.Union([Type.Boolean({ examples: [false] }), Type.Null()]),
                              ),
                              slackMessage: Type.Optional(
                                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesSlackMessage,
                              ),
                              googleMail: Type.Optional(
                                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleMail,
                              ),
                              googleDrive: Type.Optional(
                                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGoogleDrive,
                              ),
                              githubIssue: Type.Optional(
                                Paths1v21actorTasks1ActorTaskId1webhooksGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesItemsItemsPropertiesGithubIssue,
                              ),
                            },
                            {
                              description: 'A summary of the webhook that triggered this dispatch.',
                            },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      calls: Type.Optional(
                        Type.Array(
                          Type.Object({
                            startedAt: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'date-time',
                                  examples: ['2019-12-12T07:34:14.202Z'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            finishedAt: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'date-time',
                                  examples: ['2019-12-12T07:34:14.202Z'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            errorMessage: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['Cannot send request'] }),
                                Type.Null(),
                              ]),
                            ),
                            responseStatus: Type.Optional(
                              Type.Union([Type.Integer({ examples: [200] }), Type.Null()]),
                            ),
                            responseBody: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['{"foo": "bar"}'] }),
                                Type.Null(),
                              ]),
                            ),
                            debugPostMessage: Type.Optional(
                              Type.Any({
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      Type.Object({
                        items: Type.Array(
                          Paths1v21webhooks1WebhookId1testPostResponses201ContentApplication1jsonSchemaPropertiesData,
                        ),
                      }),
                    ]),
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
      toStandardSchemaV1(
        Type.Object({ dispatchId: Type.String({ examples: ['Zib4xbZsmvZeK55ua'] }) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                      Type.Object({
                        items: Type.Array(
                          Type.Intersect([
                            Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf0,
                            Type.Object({
                              title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              notifications: Type.Optional(
                                Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesNotifications,
                              ),
                              integrationTracking: Type.Optional(
                                Paths1v21schedulesPostResponses201ContentApplication1jsonSchemaPropertiesDataAllOf1PropertiesIntegrationTracking,
                              ),
                              actions: Type.Array(
                                Type.Union([
                                  Type.Object({
                                    id: Type.String({ examples: ['ZReCs7hkdieq8ZUki'] }),
                                    type: Type.Literal('RUN_ACTOR'),
                                    actorId: Type.String({ examples: ['HKhKmiCMrDgu9eXeE'] }),
                                  }),
                                  Type.Object({
                                    id: Type.String({ examples: ['ZReCs7hkdieq8ZUki'] }),
                                    type: Type.Literal('RUN_ACTOR_TASK'),
                                    actorTaskId: Type.String({ examples: ['HKhKmiCMrDgu9eXeE'] }),
                                  }),
                                ]),
                                { description: '' },
                              ),
                            }),
                          ]),
                        ),
                      }),
                    ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Intersect([
                      Type.Object({
                        id: Type.String({ examples: ['asdLZtadYvn4mBZmm'] }),
                        userId: Type.String({ examples: ['wRsJZtadYvn4mBZmm'] }),
                        name: Type.String({ examples: ['my-schedule'] }),
                        cronExpression: Type.String({ examples: ['* * * * *'] }),
                        timezone: Type.String({ examples: ['UTC'] }),
                        isEnabled: Type.Boolean({ examples: [true] }),
                        isExclusive: Type.Boolean({ examples: [true] }),
                        createdAt: Type.String({
                          format: 'date-time',
                          examples: ['2019-12-12T07:34:14.202Z'],
                        }),
                        modifiedAt: Type.String({
                          format: 'date-time',
                          examples: ['2019-12-20T06:33:11.202Z'],
                        }),
                        nextRunAt: Type.Optional(
                          Type.Union([
                            Type.String({
                              format: 'date-time',
                              examples: ['2019-04-12T07:34:10.202Z'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        lastRunAt: Type.Optional(
                          Type.Union([
                            Type.String({
                              format: 'date-time',
                              examples: ['2019-04-12T07:33:10.202Z'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                      }),
                      Type.Object({
                        description: Type.Optional(
                          Type.Union([
                            Type.String({ examples: ['Schedule of actor ...'] }),
                            Type.Null(),
                          ]),
                        ),
                        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        notifications: Type.Optional(
                          Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesNotifications,
                        ),
                        uiState: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {
                                version: Type.Optional(
                                  Type.Integer({
                                    description: 'Version of the editor state format.',
                                    examples: [1],
                                  }),
                                ),
                                data: Type.Optional(
                                  Type.Object(
                                    {
                                      cronExpression: Type.Optional(
                                        Type.String({ examples: ['0 8 * * *'] }),
                                      ),
                                      timezone: Type.Optional(Type.String({ examples: ['UTC'] })),
                                    },
                                    {
                                      description:
                                        'Editor form values, such as the frequency settings the cron expression was built from.',
                                    },
                                  ),
                                ),
                              },
                              {
                                description:
                                  "State of the schedule editor in Apify Console. It's removed when an API update changes `cronExpression` or `timezone`, after which it is `null`.",
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        integrationTracking: Type.Optional(
                          Type.Object(
                            {
                              platform: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'Name of the integration platform.',
                                    examples: ['zapier'],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              appId: Type.Optional(
                                Type.Union([
                                  Type.String({ description: 'ID of the integration app.' }),
                                  Type.Null(),
                                ]),
                              ),
                              isAiTool: Type.Optional(
                                Type.Boolean({
                                  description: 'Whether the resource was created by an AI tool.',
                                  examples: [false],
                                }),
                              ),
                            },
                            {
                              description:
                                'Present only when the schedule was created by a third-party integration.',
                            },
                          ),
                        ),
                        actions: Type.Array(
                          Type.Union([
                            Type.Object({
                              id: Type.String({ examples: ['c6KfSgoQzFhMk3etc'] }),
                              type: Type.Literal('RUN_ACTOR'),
                              actorId: Type.String({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                              runInput: Type.Optional(
                                Type.Union([
                                  Paths1v21schedulesPostRequestBodyContentApplication1jsonSchemaPropertiesActionsItemsOneOf0PropertiesRunInputAnyOf0,
                                  Type.Null(),
                                ]),
                              ),
                              runOptions: Type.Optional(
                                Type.Union([
                                  Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
                                  Type.Null(),
                                ]),
                              ),
                            }),
                            Type.Object({
                              id: Type.String({ examples: ['c6KfSgoQzFhMk3etc'] }),
                              type: Type.Literal('RUN_ACTOR_TASK'),
                              actorTaskId: Type.String({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                              input: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
                            }),
                          ]),
                          { description: '' },
                        ),
                      }),
                    ]),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([Type.String({ examples: ['my-schedule'] }), Type.Null()]),
          ),
          isEnabled: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
          isExclusive: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
          cronExpression: Type.Optional(
            Type.Union([Type.String({ examples: ['* * * * *'] }), Type.Null()]),
          ),
          timezone: Type.Optional(Type.Union([Type.String({ examples: ['UTC'] }), Type.Null()])),
          description: Type.Optional(
            Type.Union([Type.String({ examples: ['Schedule of actor ...'] }), Type.Null()]),
          ),
          title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          notifications: Type.Optional(
            Type.Object(
              { email: Type.Optional(Type.Boolean({ examples: [true] })) },
              { description: 'Notification settings for this schedule.' },
            ),
          ),
          actions: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Union([
                  Type.Object({
                    type: Type.Literal('RUN_ACTOR'),
                    actorId: Type.String({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                    runInput: Type.Optional(
                      Type.Union([
                        Type.Object({
                          body: Type.Optional(
                            Type.Union([
                              Type.String({ examples: ['{\\n   "foo": "actor"\\n}'] }),
                              Type.Null(),
                            ]),
                          ),
                          contentType: Type.Optional(
                            Type.Union([
                              Type.String({ examples: ['application/json; charset=utf-8'] }),
                              Type.Null(),
                            ]),
                          ),
                        }),
                        Type.Null(),
                      ]),
                    ),
                    runOptions: Type.Optional(
                      Type.Union([
                        Paths1v21actorTasks1ActorTaskIdPutRequestBodyContentApplication1jsonSchemaPropertiesOptionsAnyOf0,
                        Type.Null(),
                      ]),
                    ),
                  }),
                  Type.Object({
                    type: Type.Literal('RUN_ACTOR_TASK'),
                    actorTaskId: Type.String({ examples: ['jF8GGEvbEg4Au3NLA'] }),
                    input: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
                  }),
                ]),
                { description: '' },
              ),
              Type.Null(),
            ]),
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
      toStandardSchemaV1(
        Type.Object({ scheduleId: Type.String({ examples: ['asdLZtadYvn4mBZmm'] }) }),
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
      toStandardSchemaV1(Paths1v21schedulesPostRequestBodyContentApplication1jsonSchema),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}, { examples: [{}] }))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['Schedule invoked'] }),
                        level: Type.String({ examples: ['INFO'] }),
                        createdAt: Type.String({
                          format: 'date-time',
                          examples: ['2019-03-26T12:28:00.370Z'],
                        }),
                      }),
                      { description: '' },
                    ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Intersect([
                        Paths1v21actorTasks1ActorTaskId1runsGetResponses200ContentApplication1jsonSchemaPropertiesDataAllOf0,
                        Type.Object({
                          items: Type.Array(
                            Type.Object({
                              id: Type.String({ examples: ['zdc3Pyhyz3m8vjDeM'] }),
                              title: Type.String({ examples: ['My Public Actor'] }),
                              name: Type.String({ examples: ['my-public-actor'] }),
                              username: Type.String({ examples: ['jane35'] }),
                              userFullName: Type.Optional(
                                Type.Union([
                                  Type.String({ examples: ['Jane H. Doe'] }),
                                  Type.Null(),
                                ]),
                              ),
                              description: Type.Optional(
                                Type.Union([
                                  Type.String({ examples: ['My public actor!'] }),
                                  Type.Null(),
                                ]),
                              ),
                              categories: Type.Optional(
                                Type.Union([
                                  Type.Array(Type.String(), {
                                    examples: [['AI_AND_ML', 'GENERATE_LEADS']],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              notice: Type.Optional(
                                Paths1v21actorsPostResponses201ContentApplication1jsonSchemaPropertiesDataPropertiesNotice,
                              ),
                              pictureUrl: Type.Optional(
                                Type.Union([
                                  Type.String({ examples: ['https://...'] }),
                                  Type.Null(),
                                ]),
                              ),
                              userPictureUrl: Type.Optional(
                                Type.Union([
                                  Type.String({ format: 'uri', examples: ['https://...'] }),
                                  Type.Null(),
                                ]),
                              ),
                              url: Type.Optional(
                                Type.Union([
                                  Type.String({ format: 'uri', examples: ['https://...'] }),
                                  Type.Null(),
                                ]),
                              ),
                              stats: Type.Object(
                                {
                                  totalUsers: Type.Integer({
                                    description:
                                      'The total number of Actor users, including its owner.',
                                    examples: [6],
                                  }),
                                  totalRuns: Type.Optional(
                                    Type.Integer({
                                      description: 'The total number of runs of the Actor.',
                                      examples: [16],
                                    }),
                                  ),
                                  totalUsers7Days: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The number of active users of the Actor in the last 7 days.',
                                      examples: [2],
                                    }),
                                  ),
                                  totalUsers30Days: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The number of active users of the Actor in the last 30 days.',
                                      examples: [6],
                                    }),
                                  ),
                                  totalUsers90Days: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The number of active users of the Actor in the last 90 days.',
                                      examples: [6],
                                    }),
                                  ),
                                  actorReviewRating: Type.Number({
                                    description: 'The average rating of the Actor in Apify Store.',
                                    examples: [4.7],
                                  }),
                                  actorReviewCount: Type.Integer({
                                    description:
                                      'The number of reviews the Actor has received in Apify Store.',
                                    examples: [69],
                                  }),
                                },
                                {
                                  description:
                                    'Actor usage statistics and Apify Store metrics returned by the Store endpoint.',
                                },
                              ),
                              currentPricingInfo: Type.Optional(
                                Type.Object({
                                  pricingModel: Type.String({ examples: ['FREE'] }),
                                  apifyMarginPercentage: Type.Optional(
                                    Type.Number({
                                      description:
                                        "Apify's share of the revenue generated under this pricing info record, as a fraction between 0 and 1. Set by the Apify platform.\n",
                                      examples: [0.2],
                                    }),
                                  ),
                                  createdAt: Type.Optional(
                                    Type.String({
                                      format: 'date-time',
                                      examples: ['2023-01-01T00:00:00.000Z'],
                                    }),
                                  ),
                                  startedAt: Type.Optional(
                                    Type.String({
                                      format: 'date-time',
                                      examples: ['2023-01-01T00:00:00.000Z'],
                                    }),
                                  ),
                                  notifiedAboutChangeAt: Type.Optional(
                                    Type.Union([
                                      Type.String({ format: 'date-time', examples: [null] }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  notifiedAboutFutureChangeAt: Type.Optional(
                                    Type.Union([
                                      Type.String({ format: 'date-time', examples: [null] }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  isPriceChangeNotificationSuppressed: Type.Optional(
                                    Type.Boolean({ examples: [false] }),
                                  ),
                                  forceContainsSignificantPriceChange: Type.Optional(
                                    Type.Boolean({ examples: [false] }),
                                  ),
                                  isPPEPlatformUsagePaidByUser: Type.Optional(
                                    Type.Boolean({ examples: [false] }),
                                  ),
                                  reasonForChange: Type.Optional(
                                    Type.Union([Type.String({ examples: [null] }), Type.Null()]),
                                  ),
                                  minimalMaxTotalChargeUsd: Type.Optional(
                                    Type.Union([Type.Number({ examples: [0.5] }), Type.Null()]),
                                  ),
                                  pricingPerEvent: Type.Optional(
                                    Type.Union([
                                      Type.Any({
                                        description:
                                          'Per-event pricing configuration for pay-per-event Actors.',
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  pricePerUnitUsd: Type.Optional(
                                    Type.Number({
                                      description:
                                        'Price per unit in USD. Present only for `FLAT_PRICE_PER_MONTH` and non-tiered `PRICE_PER_DATASET_ITEM` pricing.',
                                      examples: [5],
                                    }),
                                  ),
                                  trialMinutes: Type.Optional(
                                    Type.Union([
                                      Type.Integer({
                                        description:
                                          'Length of the free trial in minutes. Present only for `FLAT_PRICE_PER_MONTH` pricing.',
                                        examples: [1440],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  unitName: Type.Optional(
                                    Type.String({
                                      description:
                                        'Name of the charged unit. Present only for `PRICE_PER_DATASET_ITEM` pricing.',
                                      examples: ['result'],
                                    }),
                                  ),
                                  tieredPricing: Type.Optional(
                                    Type.Record(
                                      Type.String(),
                                      Type.Object({
                                        tieredPricePerUnitUsd: Type.Optional(Type.Number()),
                                      }),
                                      {
                                        description:
                                          'Price per unit for each pricing tier. Present only for tiered `PRICE_PER_DATASET_ITEM` pricing.',
                                        examples: [{ FREE: { tieredPricePerUnitUsd: 0.005 } }],
                                      },
                                    ),
                                  ),
                                  notifiedAboutRentalToPpePriceChangeAt: Type.Optional(
                                    Type.Union([
                                      Type.String({ format: 'date-time', examples: [null] }),
                                      Type.Null(),
                                    ]),
                                  ),
                                }),
                              ),
                              isVerified: Type.Optional(
                                Type.Boolean({
                                  description:
                                    "Whether the Actor's developer has a verified identity.",
                                  examples: [false],
                                }),
                              ),
                              badge: Type.Optional(
                                Type.Union([Type.String({ examples: [null] }), Type.Null()]),
                              ),
                              readmeSummary: Type.Optional(
                                Type.String({
                                  description: 'A brief, LLM-generated readme summary',
                                }),
                              ),
                              inputSchema: Type.Optional(
                                Type.Object(
                                  {
                                    type: Type.String({ examples: ['object'] }),
                                    properties: Type.Record(
                                      Type.String(),
                                      Type.Object({
                                        type: Type.Optional(
                                          Type.Union([Type.String(), Type.Array(Type.String())]),
                                        ),
                                      }),
                                      {
                                        examples: [
                                          {
                                            startUrls: { type: 'array' },
                                            maxItems: { type: 'integer' },
                                          },
                                        ],
                                      },
                                    ),
                                    required: Type.Optional(
                                      Type.Array(Type.String(), { examples: [['startUrls']] }),
                                    ),
                                  },
                                  {
                                    description:
                                      "Compact input schema of the Actor's default build, with only property types and required properties. Returned only when `includeInputSchema=true` and the default build succeeded and defines input properties.",
                                  },
                                ),
                              ),
                            }),
                          ),
                        }),
                      ]),
                    },
                    {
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
                    },
                  ),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({
                      type: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('3d-secure-auth-failed'),
                            Type.Literal('access-right-already-exists'),
                            Type.Literal('action-not-found'),
                            Type.Literal('actor-already-rented'),
                            Type.Literal('actor-can-not-be-rented'),
                            Type.Literal('actor-disabled'),
                            Type.Literal('actor-is-not-rented'),
                            Type.Literal('actor-memory-limit-exceeded'),
                            Type.Literal('actor-name-exists-new-owner'),
                            Type.Literal('actor-name-not-unique'),
                            Type.Literal('actor-not-found'),
                            Type.Literal('actor-not-github-actor'),
                            Type.Literal('actor-not-public'),
                            Type.Literal('actor-review-already-exists'),
                            Type.Literal('actor-run-failed'),
                            Type.Literal('actor-task-name-not-unique'),
                            Type.Literal('airtable-webhook-deprecated'),
                            Type.Literal('already-subscribed-to-paid-actor'),
                            Type.Literal('apify-plan-required-to-use-paid-actor'),
                            Type.Literal('apify-signup-not-allowed'),
                            Type.Literal('auth-method-not-supported'),
                            Type.Literal('authorization-server-not-found'),
                            Type.Literal('auto-issue-date-invalid'),
                            Type.Literal('background-check-required'),
                            Type.Literal('billing-system-error'),
                            Type.Literal('black-friday-plan-expired'),
                            Type.Literal('braintree-error'),
                            Type.Literal('braintree-not-linked'),
                            Type.Literal('braintree-operation-timed-out'),
                            Type.Literal('braintree-unsupported-currency'),
                            Type.Literal('build-not-found'),
                            Type.Literal('build-outdated'),
                            Type.Literal('cannot-add-apify-events-to-ppe-actor'),
                            Type.Literal('cannot-add-multiple-pricing-infos'),
                            Type.Literal('cannot-add-pricing-info-that-alters-past'),
                            Type.Literal('cannot-add-second-future-pricing-info'),
                            Type.Literal('cannot-build-actor-from-webhook'),
                            Type.Literal('cannot-change-billing-interval'),
                            Type.Literal('cannot-change-owner'),
                            Type.Literal('cannot-charge-apify-event'),
                            Type.Literal('cannot-charge-non-pay-per-event-actor'),
                            Type.Literal('cannot-comment-as-other-user'),
                            Type.Literal('cannot-copy-actor-task'),
                            Type.Literal('cannot-create-payout'),
                            Type.Literal('cannot-create-public-actor'),
                            Type.Literal('cannot-create-tax-transaction'),
                            Type.Literal('cannot-delete-critical-actor'),
                            Type.Literal('cannot-delete-invoice'),
                            Type.Literal('cannot-delete-paid-actor'),
                            Type.Literal('cannot-disable-one-time-event-for-apify-start-event'),
                            Type.Literal('cannot-disable-organization-with-enabled-members'),
                            Type.Literal('cannot-disable-user-with-subscription'),
                            Type.Literal('cannot-link-oauth-to-unverified-email'),
                            Type.Literal('cannot-metamorph-to-pay-per-result-actor'),
                            Type.Literal('cannot-modify-actor-pricing-too-frequently'),
                            Type.Literal('cannot-modify-actor-pricing-with-immediate-effect'),
                            Type.Literal('cannot-monetize-without-payout-billing-info'),
                            Type.Literal('cannot-override-paid-actor-trial'),
                            Type.Literal('cannot-permanently-delete-subscription'),
                            Type.Literal('cannot-publish-actor'),
                            Type.Literal('cannot-publish-actor-task'),
                            Type.Literal('cannot-reduce-last-full-token'),
                            Type.Literal('cannot-reimburse-more-than-original-charge'),
                            Type.Literal('cannot-reimburse-non-rental-charge'),
                            Type.Literal('cannot-remove-own-actor-from-recently-used'),
                            Type.Literal('cannot-remove-payment-method'),
                            Type.Literal('cannot-remove-pricing-info'),
                            Type.Literal('cannot-remove-running-run'),
                            Type.Literal('cannot-remove-user-with-public-actors'),
                            Type.Literal('cannot-remove-user-with-subscription'),
                            Type.Literal('cannot-remove-user-with-unpaid-invoice'),
                            Type.Literal('cannot-rename-env-var'),
                            Type.Literal('cannot-rent-paid-actor'),
                            Type.Literal('cannot-review-own-actor'),
                            Type.Literal('cannot-set-access-rights-for-owner'),
                            Type.Literal('cannot-set-is-status-message-terminal'),
                            Type.Literal('cannot-unpublish-critical-actor'),
                            Type.Literal('cannot-unpublish-paid-actor'),
                            Type.Literal('cannot-unpublish-profile'),
                            Type.Literal('cannot-update-invoice-field'),
                            Type.Literal('concurrent-runs-limit-exceeded'),
                            Type.Literal('concurrent-update-detected'),
                            Type.Literal('conference-token-not-found'),
                            Type.Literal('content-encoding-forbidden-for-html'),
                            Type.Literal('coupon-already-redeemed'),
                            Type.Literal('coupon-expired'),
                            Type.Literal('coupon-for-new-customers'),
                            Type.Literal('coupon-for-subscribed-users'),
                            Type.Literal('coupon-limits-are-in-conflict-with-current-limits'),
                            Type.Literal('coupon-max-number-of-redemptions-reached'),
                            Type.Literal('coupon-not-found'),
                            Type.Literal('coupon-not-unique'),
                            Type.Literal('coupons-disabled'),
                            Type.Literal('create-github-issue-not-allowed'),
                            Type.Literal('creator-plan-not-available'),
                            Type.Literal('cron-expression-invalid'),
                            Type.Literal('daily-ai-token-limit-exceeded'),
                            Type.Literal('daily-publication-limit-exceeded'),
                            Type.Literal('dataset-does-not-have-fields-schema'),
                            Type.Literal('dataset-does-not-have-schema'),
                            Type.Literal('dataset-locked'),
                            Type.Literal('dataset-schema-invalid'),
                            Type.Literal('dcr-not-supported'),
                            Type.Literal('default-dataset-not-found'),
                            Type.Literal('deleting-default-build'),
                            Type.Literal('deleting-unfinished-build'),
                            Type.Literal('email-already-taken'),
                            Type.Literal('email-already-taken-removed-user'),
                            Type.Literal('email-domain-not-allowed-for-coupon'),
                            Type.Literal('email-invalid'),
                            Type.Literal('email-not-allowed'),
                            Type.Literal('email-not-valid'),
                            Type.Literal('email-update-too-soon'),
                            Type.Literal('elevated-permissions-needed'),
                            Type.Literal('env-var-already-exists'),
                            Type.Literal('exchange-rate-fetch-failed'),
                            Type.Literal('expired-conference-token'),
                            Type.Literal('failed-to-charge-user'),
                            Type.Literal('final-invoice-negative'),
                            Type.Literal('full-permission-actor-blocked-for-admin'),
                            Type.Literal('full-permission-actor-not-approved'),
                            Type.Literal('full-permissions-require-verified-owner'),
                            Type.Literal('github-branch-empty'),
                            Type.Literal('github-issue-already-exists'),
                            Type.Literal('github-public-key-not-found'),
                            Type.Literal('github-repository-not-found'),
                            Type.Literal('github-signature-does-not-match-payload'),
                            Type.Literal('github-user-not-authorized-for-issues'),
                            Type.Literal('gmail-not-allowed'),
                            Type.Literal('id-does-not-match'),
                            Type.Literal('incompatible-billing-interval'),
                            Type.Literal('incomplete-payout-billing-info'),
                            Type.Literal('inconsistent-currencies'),
                            Type.Literal('incorrect-pricing-modifier-prefix'),
                            Type.Literal('input-json-invalid-characters'),
                            Type.Literal('input-json-not-object'),
                            Type.Literal('input-json-too-long'),
                            Type.Literal('input-update-collision'),
                            Type.Literal('input-validation-timed-out'),
                            Type.Literal('insufficient-permissions'),
                            Type.Literal('insufficient-permissions-to-change-field'),
                            Type.Literal('insufficient-security-measures'),
                            Type.Literal('insufficient-tax-country-evidence'),
                            Type.Literal('integration-auth-error'),
                            Type.Literal('internal-server-error'),
                            Type.Literal('invalid-billing-info'),
                            Type.Literal('invalid-billing-period-for-payout'),
                            Type.Literal('invalid-build'),
                            Type.Literal('invalid-client-key'),
                            Type.Literal('invalid-collection'),
                            Type.Literal('invalid-conference-login-password'),
                            Type.Literal('invalid-content-type-header'),
                            Type.Literal('invalid-credentials'),
                            Type.Literal('invalid-git-auth-token'),
                            Type.Literal('invalid-github-issue-url'),
                            Type.Literal('invalid-header'),
                            Type.Literal('invalid-id'),
                            Type.Literal('invalid-idempotency-key'),
                            Type.Literal('invalid-input'),
                            Type.Literal('invalid-input-schema'),
                            Type.Literal('invalid-invoice'),
                            Type.Literal('invalid-invoice-type'),
                            Type.Literal('invalid-issue-date'),
                            Type.Literal('invalid-label-params'),
                            Type.Literal('invalid-main-account-user-id'),
                            Type.Literal('invalid-oauth-app'),
                            Type.Literal('invalid-oauth-scope'),
                            Type.Literal('invalid-one-time-invoice'),
                            Type.Literal('invalid-parameter'),
                            Type.Literal('invalid-payout-status'),
                            Type.Literal('invalid-picture-url'),
                            Type.Literal('invalid-record-key'),
                            Type.Literal('invalid-request'),
                            Type.Literal('invalid-resource-type'),
                            Type.Literal('invalid-signature'),
                            Type.Literal('invalid-subscription-plan'),
                            Type.Literal('invalid-tax-number'),
                            Type.Literal('invalid-tax-number-format'),
                            Type.Literal('invalid-token'),
                            Type.Literal('invalid-token-type'),
                            Type.Literal('invalid-two-factor-code'),
                            Type.Literal('invalid-two-factor-code-or-recovery-code'),
                            Type.Literal('invalid-two-factor-recovery-code'),
                            Type.Literal('invalid-username'),
                            Type.Literal('invalid-value'),
                            Type.Literal('invitation-invalid-resource-type'),
                            Type.Literal('invitation-no-longer-valid'),
                            Type.Literal('invoice-canceled'),
                            Type.Literal('invoice-cannot-be-refunded-due-to-too-high-amount'),
                            Type.Literal('invoice-incomplete'),
                            Type.Literal('invoice-is-draft'),
                            Type.Literal('invoice-locked'),
                            Type.Literal('invoice-must-be-buffer'),
                            Type.Literal('invoice-not-canceled'),
                            Type.Literal('invoice-not-draft'),
                            Type.Literal('invoice-not-found'),
                            Type.Literal('invoice-outdated'),
                            Type.Literal('invoice-paid-already'),
                            Type.Literal('issue-already-connected-to-github'),
                            Type.Literal('issue-not-found'),
                            Type.Literal('issues-bad-request'),
                            Type.Literal('issuer-not-registered'),
                            Type.Literal('job-finished'),
                            Type.Literal('label-already-linked'),
                            Type.Literal('last-api-token'),
                            Type.Literal('limit-reached'),
                            Type.Literal('max-items-must-be-greater-than-zero'),
                            Type.Literal('max-metamorphs-exceeded'),
                            Type.Literal('max-total-charge-usd-below-minimum'),
                            Type.Literal('max-total-charge-usd-must-be-greater-than-zero'),
                            Type.Literal('mcp-connector-actor-not-allowed'),
                            Type.Literal('method-not-allowed'),
                            Type.Literal('migration-disabled'),
                            Type.Literal('missing-actor-rights'),
                            Type.Literal('missing-api-token'),
                            Type.Literal('missing-billing-info'),
                            Type.Literal('missing-line-items'),
                            Type.Literal('missing-payment-date'),
                            Type.Literal('missing-payout-billing-info'),
                            Type.Literal('missing-proxy-password'),
                            Type.Literal('missing-reporting-fields'),
                            Type.Literal('missing-resource-name'),
                            Type.Literal('missing-settings'),
                            Type.Literal('missing-username'),
                            Type.Literal('monthly-usage-limit-too-low'),
                            Type.Literal('more-public-actors-require-verified-owner'),
                            Type.Literal('more-than-one-update-not-allowed'),
                            Type.Literal('multiple-records-found'),
                            Type.Literal('must-be-admin'),
                            Type.Literal('name-not-unique'),
                            Type.Literal('next-runtime-computation-failed'),
                            Type.Literal('no-columns-in-exported-dataset'),
                            Type.Literal('no-payment-attempt-for-refund-found'),
                            Type.Literal('no-payment-method-available'),
                            Type.Literal('no-team-account-seats-available'),
                            Type.Literal('non-temporary-email'),
                            Type.Literal('not-enough-usage-to-run-paid-actor'),
                            Type.Literal('not-implemented'),
                            Type.Literal('not-supported-currencies'),
                            Type.Literal('o-auth-service-already-connected'),
                            Type.Literal('o-auth-service-not-connected'),
                            Type.Literal('oauth-resource-access-failed'),
                            Type.Literal('one-time-invoice-already-marked-paid'),
                            Type.Literal('only-drafts-can-be-deleted'),
                            Type.Literal('operation-canceled'),
                            Type.Literal('operation-not-allowed'),
                            Type.Literal('operation-timed-out'),
                            Type.Literal('organization-cannot-own-itself'),
                            Type.Literal('organization-role-not-found'),
                            Type.Literal('overlapping-payout-billing-periods'),
                            Type.Literal('own-token-required'),
                            Type.Literal('page-not-found'),
                            Type.Literal('param-not-one-of'),
                            Type.Literal('parameter-required'),
                            Type.Literal('parameters-mismatched'),
                            Type.Literal('password-reset-email-already-sent'),
                            Type.Literal('password-reset-token-expired'),
                            Type.Literal('pay-as-you-go-without-monthly-interval'),
                            Type.Literal('payment-attempt-status-message-required'),
                            Type.Literal('payout-already-paid'),
                            Type.Literal('payout-canceled'),
                            Type.Literal('payout-invalid-state'),
                            Type.Literal('payout-must-be-approved-to-be-marked-paid'),
                            Type.Literal('payout-not-found'),
                            Type.Literal('payout-number-already-exists'),
                            Type.Literal('phone-number-invalid'),
                            Type.Literal('phone-number-landline'),
                            Type.Literal('phone-number-opted-out'),
                            Type.Literal('phone-verification-disabled'),
                            Type.Literal('platform-feature-disabled'),
                            Type.Literal('price-overrides-validation-failed'),
                            Type.Literal('pricing-model-not-supported'),
                            Type.Literal('promotional-plan-not-available'),
                            Type.Literal('proxy-auth-ip-not-unique'),
                            Type.Literal('public-actor-disabled'),
                            Type.Literal('query-timeout'),
                            Type.Literal('quoted-price-outdated'),
                            Type.Literal('rate-limit-exceeded'),
                            Type.Literal('readme-required'),
                            Type.Literal('recaptcha-invalid'),
                            Type.Literal('recaptcha-required'),
                            Type.Literal('record-not-found'),
                            Type.Literal('record-not-public'),
                            Type.Literal('record-or-token-not-found'),
                            Type.Literal('record-too-large'),
                            Type.Literal('redirect-uri-mismatch'),
                            Type.Literal('reduced-plan-not-available'),
                            Type.Literal('rental-charge-already-reimbursed'),
                            Type.Literal('rental-not-allowed'),
                            Type.Literal('request-aborted-prematurely'),
                            Type.Literal('request-handled-or-locked'),
                            Type.Literal('request-id-invalid'),
                            Type.Literal('request-queue-duplicate-requests'),
                            Type.Literal('request-too-large'),
                            Type.Literal('requested-dataset-view-does-not-exist'),
                            Type.Literal('resume-token-expired'),
                            Type.Literal('run-failed'),
                            Type.Literal('run-input-body-not-valid-json'),
                            Type.Literal('run-timeout-exceeded'),
                            Type.Literal('russia-is-evil'),
                            Type.Literal('same-user'),
                            Type.Literal('schedule-actor-not-found'),
                            Type.Literal('schedule-actor-task-not-found'),
                            Type.Literal('schedule-name-not-unique'),
                            Type.Literal('schema-validation'),
                            Type.Literal('schema-validation-error'),
                            Type.Literal('schema-validation-failed'),
                            Type.Literal('schemas-required'),
                            Type.Literal('service-worker-registration-not-allowed'),
                            Type.Literal('sign-up-method-not-allowed'),
                            Type.Literal('slack-integration-not-custom'),
                            Type.Literal('socket-closed'),
                            Type.Literal('socket-destroyed'),
                            Type.Literal('standby-deployment-invalid'),
                            Type.Literal('store-schema-invalid'),
                            Type.Literal('store-terms-not-accepted'),
                            Type.Literal('stripe-enabled'),
                            Type.Literal('stripe-generic-decline'),
                            Type.Literal('stripe-not-enabled'),
                            Type.Literal('stripe-not-enabled-for-user'),
                            Type.Literal('tagged-build-required'),
                            Type.Literal('tax-country-invalid'),
                            Type.Literal('tax-number-invalid'),
                            Type.Literal('tax-number-validation-failed'),
                            Type.Literal('taxamo-call-failed'),
                            Type.Literal('taxamo-request-failed'),
                            Type.Literal('testing-error'),
                            Type.Literal('token-not-provided'),
                            Type.Literal('too-few-versions'),
                            Type.Literal('too-many-actor-tasks'),
                            Type.Literal('too-many-actors'),
                            Type.Literal('too-many-labels-on-resource'),
                            Type.Literal('too-many-mcp-connectors'),
                            Type.Literal('too-many-o-auth-apps'),
                            Type.Literal('too-many-organizations'),
                            Type.Literal('too-many-public-actor-tasks-per-account'),
                            Type.Literal('too-many-public-actor-tasks-per-actor'),
                            Type.Literal('too-many-requests'),
                            Type.Literal('too-many-schedules'),
                            Type.Literal('too-many-ui-access-keys'),
                            Type.Literal('too-many-user-labels'),
                            Type.Literal('too-many-values'),
                            Type.Literal('too-many-versions'),
                            Type.Literal('too-many-webhooks'),
                            Type.Literal('unexpected-route'),
                            Type.Literal('unknown-build-tag'),
                            Type.Literal('unknown-payment-provider'),
                            Type.Literal('unsubscribe-token-invalid'),
                            Type.Literal('unsupported-content-encoding'),
                            Type.Literal('unsupported-file-type-for-issue'),
                            Type.Literal('unsupported-file-type-image-expected'),
                            Type.Literal('unsupported-file-type-text-or-json-expected'),
                            Type.Literal('unsupported-permission'),
                            Type.Literal('upcoming-subscription-bill-not-up-to-date'),
                            Type.Literal('user-already-exists'),
                            Type.Literal('user-already-verified'),
                            Type.Literal('user-creates-organizations-too-fast'),
                            Type.Literal('user-disabled'),
                            Type.Literal('user-email-is-disposable'),
                            Type.Literal('user-email-not-set'),
                            Type.Literal('user-email-not-verified'),
                            Type.Literal('user-has-no-subscription'),
                            Type.Literal('user-integration-not-found'),
                            Type.Literal('user-is-already-invited'),
                            Type.Literal('user-is-already-organization-member'),
                            Type.Literal('user-is-not-member-of-organization'),
                            Type.Literal('user-is-not-organization'),
                            Type.Literal('user-is-organization'),
                            Type.Literal('user-is-organization-owner'),
                            Type.Literal('user-is-removed'),
                            Type.Literal('user-not-found'),
                            Type.Literal('user-not-logged-in'),
                            Type.Literal('user-not-verified'),
                            Type.Literal('user-or-token-not-found'),
                            Type.Literal('user-plan-not-allowed-for-coupon'),
                            Type.Literal('user-problem-with-card'),
                            Type.Literal('user-record-not-found'),
                            Type.Literal('username-already-taken'),
                            Type.Literal('username-missing'),
                            Type.Literal('username-not-allowed'),
                            Type.Literal('username-removal-forbidden'),
                            Type.Literal('username-required'),
                            Type.Literal('verification-email-already-sent'),
                            Type.Literal('verification-token-expired'),
                            Type.Literal('version-already-exists'),
                            Type.Literal('versions-size-exceeded'),
                            Type.Literal('weak-password'),
                            Type.Literal('zero-invoice'),
                          ],
                          { description: 'Machine-processable error type identifier.' },
                        ),
                      ),
                      message: Type.Optional(
                        Type.String({
                          description: 'Human-readable error message describing what went wrong.',
                        }),
                      ),
                      data: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'Additional machine-readable details about the error. Present only for some error types.',
                          },
                        ),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['100'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  examples: ['0'],
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String({ examples: ['web scraper'] })),
          sortBy: Type.Optional(Type.String({ examples: ['popularity'] })),
          category: Type.Optional(Type.String({ examples: ['AI_AND_ML'] })),
          username: Type.Optional(Type.String({ examples: ['apify'] })),
          pricingModel: Type.Optional(
            Type.Union(
              [
                Type.Literal('FREE'),
                Type.Literal('PRICE_PER_DATASET_ITEM'),
                Type.Literal('PAY_PER_EVENT'),
              ],
              { examples: ['FREE'] },
            ),
          ),
          responseFormat: Type.Optional(
            Type.Union([Type.Literal('full'), Type.Literal('agent')], {
              examples: ['agent'],
              default: 'full',
            }),
          ),
          includeUnrunnableActors: Type.Optional(
            Codec(
              Type.String({
                examples: ['true'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeInputSchema: Type.Optional(
            Codec(
              Type.String({
                examples: ['true'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
      toStandardSchemaV1(
        Type.Object({ buildOrRunId: Type.String({ examples: ['HG7ML7M8z78YcAPE'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          stream: Type.Optional(
            Codec(
              Type.String({
                examples: ['false'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          download: Type.Optional(
            Codec(
              Type.String({
                examples: ['false'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          raw: Type.Optional(
            Codec(
              Type.String({
                examples: ['false'],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      data: Type.Object({
                        username: Type.String({ examples: ['d7b9MDYsbtX5L7XAj'] }),
                        profile: Type.Optional(
                          Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesProfile,
                        ),
                      }),
                    }),
                    Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0,
                    Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1,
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
      toStandardSchemaV1(Type.Object({ userId: Type.String({ examples: ['HGzIk8z78YcAPEB'] }) })),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      data: Type.Object({
                        id: Type.Optional(Type.String({ examples: ['YiKoxjkaS9gjGTqhF'] })),
                        username: Type.String({ examples: ['myusername'] }),
                        profile: Type.Optional(
                          Type.Object({
                            bio: Type.Optional(
                              Type.Union([
                                Type.String({
                                  examples: ['I started web scraping in 1985 using Altair BASIC.'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            readme: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    "Markdown README shown on the user's public profile page.",
                                  examples: ['### Hello world 👋🏻\nI build web scrapers.'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            name: Type.Optional(Type.String({ examples: ['Jane Doe'] })),
                            pictureUrl: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uri',
                                  examples: ['https://apify.com/img/anonymous_user_picture.png'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            githubUsername: Type.Optional(
                              Type.Union([Type.String({ examples: ['torvalds.'] }), Type.Null()]),
                            ),
                            websiteUrl: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uri',
                                  examples: ['http://www.example.com'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            twitterUsername: Type.Optional(
                              Type.Union([Type.String({ examples: ['@BillGates'] }), Type.Null()]),
                            ),
                          }),
                        ),
                        email: Type.Optional(
                          Type.Union([
                            Type.String({
                              format: 'email',
                              description:
                                'Primary email of the user. It is `null` when the email is not verified.',
                              examples: ['bob@example.com'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        proxy: Type.Optional(
                          Type.Object(
                            {
                              password: Type.Optional(
                                Type.Union([
                                  Type.String({ examples: ['ad78knd9Jkjd86'] }),
                                  Type.Null(),
                                ]),
                              ),
                              groups: Type.Array(
                                Type.Object({
                                  id: Type.Optional(
                                    Type.String({ examples: ['Hsu2Sk8jPqxd3dNsB'] }),
                                  ),
                                  name: Type.String({ examples: ['Group1'] }),
                                  description: Type.Union([
                                    Type.String({ examples: ['Group1 description'] }),
                                    Type.Null(),
                                  ]),
                                  availableCount: Type.Optional(Type.Integer({ examples: [10] })),
                                }),
                              ),
                            },
                            {
                              description:
                                'Proxy access info. Omitted when the user has no access to Apify Proxy.',
                            },
                          ),
                        ),
                        plan: Type.Optional(
                          Type.Object({
                            id: Type.Optional(Type.String({ examples: ['Personal'] })),
                            description: Type.Optional(
                              Type.String({
                                examples: [
                                  'Cost-effective plan for freelancers, developers and students.',
                                ],
                              }),
                            ),
                            isEnabled: Type.Optional(Type.Boolean({ examples: [true] })),
                            monthlyBasePriceUsd: Type.Optional(Type.Number({ examples: [49] })),
                            monthlyUsageCreditsUsd: Type.Optional(Type.Number({ examples: [49] })),
                            usageDiscountPercent: Type.Optional(Type.Number({ examples: [0] })),
                            enabledPlatformFeatures: Type.Optional(
                              Type.Array(Type.String(), {
                                examples: [
                                  ['ACTORS', 'STORAGE', 'PROXY_SERPS', 'SCHEDULER', 'WEBHOOKS'],
                                ],
                              }),
                            ),
                            maxMonthlyUsageUsd: Type.Optional(Type.Number({ examples: [9999] })),
                            maxActorMemoryGbytes: Type.Optional(Type.Number({ examples: [32] })),
                            maxMonthlyActorComputeUnits: Type.Optional(
                              Type.Number({ examples: [1000] }),
                            ),
                            maxMonthlyResidentialProxyGbytes: Type.Optional(
                              Type.Number({ examples: [10] }),
                            ),
                            maxMonthlyProxySerps: Type.Optional(
                              Type.Integer({ examples: [30000] }),
                            ),
                            maxMonthlyExternalDataTransferGbytes: Type.Optional(
                              Type.Number({ examples: [1000] }),
                            ),
                            maxActorCount: Type.Optional(Type.Integer({ examples: [100] })),
                            maxActorTaskCount: Type.Optional(Type.Integer({ examples: [1000] })),
                            dataRetentionDays: Type.Optional(Type.Integer({ examples: [14] })),
                            availableProxyGroups:
                              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf1PropertiesDataPropertiesPlanPropertiesAvailableProxyGroups,
                            teamAccountSeatCount: Type.Optional(Type.Integer({ examples: [1] })),
                            supportLevel: Type.Optional(Type.String({ examples: ['COMMUNITY'] })),
                            availableAddOns: Type.Optional(
                              Type.Array(Type.String(), { examples: [[]] }),
                            ),
                            tier: Type.Optional(Type.String({ examples: ['FREE'] })),
                            apiRateLimitBoosts: Type.Optional(Type.Integer({ examples: [0] })),
                            maxScheduleCount: Type.Optional(Type.Integer({ examples: [100] })),
                            maxConcurrentActorRuns: Type.Optional(Type.Integer({ examples: [25] })),
                            planPricing: Type.Optional(
                              Type.Any({ description: 'Pricing details for this plan.' }),
                            ),
                            planVersion: Type.Optional(
                              Type.Number({
                                description: 'Version of the plan definition.',
                                examples: [2],
                              }),
                            ),
                            legacyPlanId: Type.Optional(
                              Type.String({
                                description: 'ID of the legacy plan this plan was migrated from.',
                                examples: ['STARTER'],
                              }),
                            ),
                            planTags: Type.Optional(Type.Array(Type.String(), { examples: [[]] })),
                            overageThresholdUsd: Type.Optional(
                              Type.Number({
                                description:
                                  'Mid-cycle overage threshold above which the user is billed for the current-cycle overage.',
                                examples: [500],
                              }),
                            ),
                            maxMonthlyUnblockerUnits: Type.Optional(
                              Type.Integer({ examples: [1000000] }),
                            ),
                            maxPublicActorTaskCount: Type.Optional(
                              Type.Integer({ examples: [100] }),
                            ),
                            maxPublicActorTaskCountPerActor: Type.Optional(
                              Type.Integer({ examples: [10] }),
                            ),
                            forceBillingInterval: Type.Optional(
                              Type.String({
                                description:
                                  'If set, the plan can be subscribed only in this billing interval.',
                                examples: ['ANNUAL'],
                              }),
                            ),
                            personalizedSupport: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    'Hours of personalized support with Apify engineers included in the plan, as `Nh/P`: `N` hours per period\n`P`, where `P` is `M` (monthly), `Q` (quarterly), `B` (every 6 months) or `A` (annually), for example `1h/M`.\n`null` or missing means the plan includes no personalized support.\n',
                                  examples: ['4h/M'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            monitoringLevel: Type.Optional(
                              Type.Union([
                                Type.Literal('STANDARD', {
                                  description:
                                    'Level of monitoring services included in the plan. `null` or missing means the plan includes no monitoring service.',
                                  examples: ['STANDARD'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            isPayingCustomer: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Marks the user as a paying customer even without a subscription.',
                                examples: [false],
                              }),
                            ),
                          }),
                        ),
                        effectivePlatformFeatures: Type.Optional(
                          Type.Object({
                            ACTORS:
                              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
                            STORAGE:
                              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
                            SCHEDULER:
                              Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeaturesPropertiesPROXY,
                            PROXY: Type.Object({
                              isEnabled: Type.Boolean({ examples: [true] }),
                              disabledReason: Type.Union([
                                Type.String({
                                  examples: [
                                    'The "Selected public Actors for developers" feature is not enabled for your account. Please upgrade your plan or contact support@apify.com',
                                  ],
                                }),
                                Type.Null(),
                              ]),
                              disabledReasonType: Type.Union([
                                Type.String({ examples: ['DISABLED'] }),
                                Type.Null(),
                              ]),
                              isTrial: Type.Boolean({ examples: [false] }),
                              trialExpirationAt: Type.Union([
                                Type.String({
                                  format: 'date-time',
                                  examples: ['2025-01-01T14:00:00.000Z'],
                                }),
                                Type.Null(),
                              ]),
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
                        ),
                        createdAt: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            examples: ['2022-11-29T14:48:29.381Z'],
                          }),
                        ),
                        isPaying: Type.Optional(Type.Boolean({ examples: [true] })),
                        organizationOwnerUserId: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'ID of the user who owns the organization. Present only for organization accounts.',
                              examples: ['wRsJZtadYvn4mBZmm'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                      }),
                    }),
                    Type.Object({
                      data: Type.Object(
                        {
                          plan: Type.Object({
                            availableProxyGroups: Type.Record(
                              Type.String(),
                              Type.Integer({
                                description: 'The number of available proxies in this group.',
                              }),
                              {
                                description:
                                  'A dictionary mapping proxy group names to the number of available proxies in each group.\nThe keys are proxy group names (e.g., "RESIDENTIAL", "DATACENTER") and values are\nthe count of available proxies.\n',
                                examples: [
                                  { RESIDENTIAL: 1000, DATACENTER: 500, GOOGLE_SERP: 200 },
                                ],
                              },
                            ),
                          }),
                          effectivePlatformFeatures:
                            Paths1v21users1meGetResponses200ContentApplication1jsonSchemaAnyOf0PropertiesDataPropertiesEffectivePlatformFeatures,
                          isPaying: Type.Boolean({ examples: [true] }),
                        },
                        {
                          description: 'Reduced user data with only the fields Apify Proxy reads.',
                        },
                      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      usageCycle:
                        Paths1v21users1me1limitsGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesMonthlyUsageCycle,
                      monthlyServiceUsage: Type.Record(
                        Type.String(),
                        Type.Object({
                          quantity: Type.Number({ examples: [2.784475] }),
                          baseAmountUsd: Type.Number({ examples: [0.69611875] }),
                          baseUnitPriceUsd: Type.Optional(Type.Number({ examples: [0.25] })),
                          amountAfterVolumeDiscountUsd: Type.Optional(
                            Type.Number({ examples: [0.69611875] }),
                          ),
                          priceTiers: Type.Optional(
                            Type.Array(
                              Type.Object({
                                quantityAbove: Type.Number({ examples: [0] }),
                                discountPercent: Type.Number({ examples: [100] }),
                                tierQuantity: Type.Number({ examples: [0.39] }),
                                unitPriceUsd: Type.Number({ examples: [0] }),
                                priceUsd: Type.Number({ examples: [0] }),
                              }),
                              { description: '' },
                            ),
                          ),
                        }),
                        {
                          description:
                            'A map of usage item names (e.g., ACTOR_COMPUTE_UNITS) to their usage details.',
                        },
                      ),
                      dailyServiceUsages: Type.Array(
                        Type.Object({
                          date: Type.String({
                            format: 'date-time',
                            examples: ['2022-10-02T00:00:00.000Z'],
                          }),
                          serviceUsage: Type.Record(
                            Type.String(),
                            Paths1v21users1me1usage1monthlyGetResponses200ContentApplication1jsonSchemaPropertiesDataPropertiesMonthlyServiceUsageAdditionalProperties,
                            {
                              description:
                                'A map of service usage item names to their usage details.',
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
                            },
                          ),
                          totalUsageCreditsUsd: Type.Number({ examples: [0.0474385791970591] }),
                        }),
                        { description: '' },
                      ),
                      totalUsageCreditsUsdBeforeVolumeDiscount: Type.Number({
                        examples: [0.786143673840067],
                      }),
                      totalUsageCreditsUsdAfterVolumeDiscount: Type.Number({
                        examples: [0.786143673840067],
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
      toStandardSchemaV1(
        Type.Object({ date: Type.Optional(Type.String({ examples: ['2020-06-14'] })) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      monthlyUsageCycle: Type.Object({
                        startAt: Type.String({
                          format: 'date-time',
                          examples: ['2022-10-02T00:00:00.000Z'],
                        }),
                        endAt: Type.String({
                          format: 'date-time',
                          examples: ['2022-11-01T23:59:59.999Z'],
                        }),
                      }),
                      limits: Type.Object({
                        maxMonthlyUsageUsd: Type.Number({ examples: [300] }),
                        maxMonthlyActorComputeUnits: Type.Number({ examples: [1000] }),
                        maxMonthlyExternalDataTransferGbytes: Type.Number({ examples: [7] }),
                        maxMonthlyProxySerps: Type.Integer({ examples: [50] }),
                        maxMonthlyResidentialProxyGbytes: Type.Number({ examples: [0.5] }),
                        maxActorMemoryGbytes: Type.Number({ examples: [16] }),
                        maxActorCount: Type.Integer({ examples: [100] }),
                        maxActorTaskCount: Type.Integer({ examples: [1000] }),
                        maxConcurrentActorJobs: Type.Integer({ examples: [256] }),
                        maxTeamAccountSeatCount: Type.Integer({ examples: [9] }),
                        dataRetentionDays: Type.Integer({ examples: [90] }),
                        maxScheduleCount: Type.Optional(Type.Integer({ examples: [100] })),
                        maxMonthlyUnblockerUnits: Type.Optional(
                          Type.Number({ examples: [1000000] }),
                        ),
                      }),
                      current: Type.Object({
                        monthlyUsageUsd: Type.Number({ examples: [43] }),
                        monthlyActorComputeUnits: Type.Number({ examples: [500.784475] }),
                        monthlyExternalDataTransferGbytes: Type.Number({
                          examples: [3.00861903931946],
                        }),
                        monthlyProxySerps: Type.Integer({ examples: [34] }),
                        monthlyResidentialProxyGbytes: Type.Number({ examples: [0.4] }),
                        actorMemoryGbytes: Type.Number({ examples: [8] }),
                        actorCount: Type.Integer({ examples: [31] }),
                        actorTaskCount: Type.Integer({ examples: [130] }),
                        activeActorJobCount: Type.Integer({ examples: [0] }),
                        teamAccountSeatCount: Type.Integer({ examples: [5] }),
                        scheduleCount: Type.Optional(Type.Integer({ examples: [77] })),
                        monthlyUnblockerUnits: Type.Optional(Type.Number({ examples: [1520] })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
      toStandardSchemaV1(
        Type.Object({
          maxMonthlyUsageUsd: Type.Optional(
            Type.Number({
              description:
                'If your platform usage in the billing period exceeds the prepaid usage, you will be charged extra. Setting this property you can update your hard limit on monthly platform usage to prevent accidental overage or to limit the extra charges.\n',
              examples: [300],
            }),
          ),
          dataRetentionDays: Type.Optional(
            Type.Integer({
              description:
                "Apify securely stores your ten most recent Actor runs indefinitely, ensuring they are always accessible. Unnamed storages and other Actor runs are automatically deleted after the retention period. If you're subscribed, you can change it to keep data for longer or to limit your usage. [Lear more](https://docs.apify.com/storage#data-retention).\n",
              examples: [90],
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
      toStandardSchemaV1(Type.Object({ userId: Type.String({ examples: ['HGzIk8z78YcAPEB'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ date: Type.Optional(Type.String({ examples: ['2020-06-14'] })) }),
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
      toStandardSchemaV1(Type.Object({ userId: Type.String({ examples: ['HGzIk8z78YcAPEB'] }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
      toStandardSchemaV1(Type.Object({ userId: Type.String({ examples: ['HGzIk8z78YcAPEB'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(Paths1v21users1me1limitsPutRequestBodyContentApplication1jsonSchema),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Array(
                      Type.Object(
                        {
                          id: Type.String({
                            description:
                              'The provider ID to use in the `providerId` path parameter: `github-app` for the GitHub App, or the ID of a\nconnected GitLab or Bitbucket integration.\n',
                            examples: ['github-app'],
                          }),
                          provider: Type.Union(
                            [
                              Type.Literal('github'),
                              Type.Literal('gitlab'),
                              Type.Literal('bitbucket'),
                            ],
                            { examples: ['github'] },
                          ),
                          workspaces: Type.Array(
                            Type.Object(
                              {
                                id: Type.String({
                                  description:
                                    'The workspace identifier to pass as `workspace` when creating a repository: the account or organization login\non GitHub, the numeric namespace ID on GitLab, or the workspace slug on Bitbucket.\n',
                                  examples: ['janedoe'],
                                }),
                                label: Type.String({ examples: ['janedoe'] }),
                              },
                              {
                                description:
                                  'A place the user can create a repository in, such as their own account or an organization, group or workspace they can access.',
                              },
                            ),
                            {
                              description:
                                'The workspaces the account can create a repository in. Empty if listing them failed.',
                            },
                          ),
                          addWorkspaceUrl: Type.Optional(
                            Type.String({
                              description:
                                'URL where the user can install the GitHub App on another account or organization. Only for the GitHub App.',
                              examples: ['https://github.com/apps/apify/installations/new'],
                            }),
                          ),
                        },
                        {
                          description:
                            'A connected git provider account the user can create repositories through.',
                        },
                      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object(
                      {
                        sshUrl: Type.String({ examples: ['git@github.com:janedoe/my-actor.git'] }),
                        httpsUrl: Type.String({
                          examples: ['https://github.com/janedoe/my-actor.git'],
                        }),
                        htmlUrl: Type.String({ examples: ['https://github.com/janedoe/my-actor'] }),
                      },
                      { description: 'URLs of a newly created repository.' },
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
      'param',
      toStandardSchemaV1(Type.Object({ providerId: Type.String({ examples: ['github-app'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String({
            description:
              "Where to create the repository, as the `id` of one of the provider's workspaces. On GitLab, this is the\nnumeric namespace ID.\n",
            examples: ['janedoe'],
          }),
          repoName: Type.String({ examples: ['my-actor'] }),
          isPrivate: Type.Boolean({ examples: [true] }),
          files: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  path: Type.String({ examples: ['src/main.js'] }),
                  content: Type.String({ examples: ["console.log('Hello');"] }),
                  encoding: Type.Union([Type.Literal('utf-8'), Type.Literal('base64')], {
                    examples: ['utf-8'],
                  }),
                },
                { description: 'A file to commit into the new repository.' },
              ),
              {
                description:
                  "Files to commit as the initial commit. Can't be combined with `templateArchiveUrl`.",
              },
            ),
          ),
          templateArchiveUrl: Type.Optional(
            Type.String({
              description:
                "URL of an Actor template archive whose files are committed as the initial commit. Can't be combined with\n`files`.\n",
              examples: [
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      repoName: Type.String({
                        description:
                          'The normalized URL of the repository the key is registered on.',
                        examples: ['https://github.com/janedoe/my-actor'],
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
      toStandardSchemaV1(Type.Object({ providerId: Type.String({ examples: ['github-app'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          actorId: Type.String({
            description: 'ID or `username~name` of the Actor whose deployment key to register.',
            examples: ['janedoe~my-actor'],
          }),
          repoName: Type.String({
            description:
              'URL of the repository to register the key on. Its host must match the provider.',
            examples: ['https://github.com/janedoe/my-actor'],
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      encoded: Type.String({
                        examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='],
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
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      decoded: Type.Any({ description: 'The original object that was encoded.' }),
                      encodedByUserId: Type.Union([
                        Type.String({ examples: ['wRwJZtadYvn4mBZmm'] }),
                        Type.Null(),
                      ]),
                      isVerifiedUser: Type.Boolean({ examples: [false] }),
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
      toStandardSchemaV1(
        Type.Object({
          encoded: Type.String({ examples: ['eyJwYXlsb2FkIjoiLi4uIiwic2lnbmF0dXJlIjoiLi4uIn0='] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
