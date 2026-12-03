import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CategorySchema,
  ChannelSchema,
  CommentSchema,
  CreditSchema,
  DomainSchema,
  ErrorSchema,
  LegacyErrorSchema,
  PictureSchema,
  TagSchema,
  TextTrackSchema,
  UserSchema,
  VideoSchema,
  VideoVersionsSchema,
} from '../components'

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

export const videosHandler = new Hono()
  .get(
    '/videos',
    describeRoute({
      operationId: 'search_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
          description: 'The search results were returned.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            '* Error code 2101: Either the `uris` or `links` parameter has filtering or sorting arguments.\n* Error code 2204: There is a problem with the batch request.',
        },
        '503': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            '* Search is disabled.\n* Error code 7300: There was an internal search error.',
        },
      },
      summary: 'Search for videos',
      tags: ['Videos\\Essentials'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(
            Type.Union([
              Type.Literal('CC'),
              Type.Literal('CC-BY'),
              Type.Literal('CC-BY-NC'),
              Type.Literal('CC-BY-NC-ND'),
              Type.Literal('CC-BY-NC-SA'),
              Type.Literal('CC-BY-ND'),
              Type.Literal('CC-BY-SA'),
              Type.Literal('CC0'),
              Type.Literal('categories'),
              Type.Literal('duration'),
              Type.Literal('in-progress'),
              Type.Literal('minimum_likes'),
              Type.Literal('trending'),
              Type.Literal('upload_date'),
            ]),
          ),
          links: Type.Optional(
            Type.String({ examples: ['https://vimeo.com/122375452,https://vimeo.com/273576296'] }),
          ),
          page: Type.Optional(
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
          per_page: Type.Optional(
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
          query: Type.String({ examples: ['staff picks'] }),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('comments'),
              Type.Literal('date'),
              Type.Literal('duration'),
              Type.Literal('likes'),
              Type.Literal('plays'),
              Type.Literal('relevant'),
            ]),
          ),
          uris: Type.Optional(Type.String({ examples: ['/videos/122375452,/videos/273576296'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id',
    describeRoute({
      operationId: 'get_video',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The video was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such video exists.',
        },
      },
      summary: 'Get a specific video',
      tags: ['Videos\\Essentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id',
    describeRoute({
      operationId: 'delete_video',
      responses: {
        '204': { description: 'The video was deleted.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The authenticated user doesn't own the video and can't delete it.",
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a video',
      tags: ['Videos\\Essentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id',
    describeRoute({
      operationId: 'edit_video',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The video was edited.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'A parameter is invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* The authenticated user doesn't own the video.\n* The `privacy` field is `disable` and the authenticated user can't set extra embed options.\n* The `privacy` field is `contacts` and the authenticated user can't follow creators.\n* The authenticated user has an opted-out PRO account and `privacy.view` is `users`, `password`, `nobody`, or `public`.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a video',
      tags: ['Videos\\Essentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          content_rating: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A list of values describing the content in this video. You can find the full list in the [`/contentratings`](https://developer.vimeo.com/api/endpoints/videos#GET/contentratings) endpoint.',
            }),
          ),
          description: Type.Optional(
            Type.String({
              description: 'The new description of the video.',
              examples: ['A celebration of 10 years of Staff Picks.'],
            }),
          ),
          embed: Type.Optional(
            Type.Object({
              buttons: Type.Optional(
                Type.Object({
                  embed: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Embed button.',
                      examples: ['true'],
                    }),
                  ),
                  fullscreen: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Fullscreen button.',
                      examples: ['true'],
                    }),
                  ),
                  hd: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the HD button.',
                      examples: ['true'],
                    }),
                  ),
                  like: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Like button.',
                      examples: ['true'],
                    }),
                  ),
                  scaling: Type.Optional(
                    Type.Boolean({
                      description:
                        'Show or hide the Scaling button (shown only in Fullscreen mode).',
                      examples: ['true'],
                    }),
                  ),
                  share: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Share button.',
                      examples: ['true'],
                    }),
                  ),
                  watchlater: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Watch Later button.',
                      examples: ['true'],
                    }),
                  ),
                }),
              ),
              color: Type.Optional(
                Type.String({
                  description: 'The main color of the embed player.',
                  examples: ['#1ab7ea'],
                }),
              ),
              logos: Type.Optional(
                Type.Object({
                  custom: Type.Optional(
                    Type.Object({
                      active: Type.Optional(
                        Type.Boolean({
                          description: 'Show or hide your custom logo.',
                          examples: ['true'],
                        }),
                      ),
                      link: Type.Optional(
                        Type.String({
                          description: 'The URL that loads when the user clicks your custom logo.',
                          examples: ['https://example.com'],
                        }),
                      ),
                      sticky: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether always to show the custom logo or to hide it after time with the rest of the UI.',
                          examples: ['true'],
                        }),
                      ),
                    }),
                  ),
                  vimeo: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Vimeo logo.',
                      examples: ['true'],
                    }),
                  ),
                }),
              ),
              playbar: Type.Optional(
                Type.Boolean({ description: 'Show or hide the playbar.', examples: ['true'] }),
              ),
              title: Type.Optional(
                Type.Object({
                  name: Type.Optional(
                    Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                      description:
                        'Show or hide the video title, or enable the user to determine whether the video title appears.',
                    }),
                  ),
                  owner: Type.Optional(
                    Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                      description:
                        'Show or hide the owner information, or enable the user to determine whether the owner information appears.',
                    }),
                  ),
                  portrait: Type.Optional(
                    Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                      description:
                        'Show or hide the owner portrait, or enable the user to determine whether the owner portrait appears.',
                    }),
                  ),
                }),
              ),
              volume: Type.Optional(
                Type.Boolean({
                  description: 'Show or hide the volume selector.',
                  examples: ['true'],
                }),
              ),
            }),
          ),
          license: Type.Optional(
            Type.Union(
              [
                Type.Literal('by'),
                Type.Literal('by-nc'),
                Type.Literal('by-nc-nd'),
                Type.Literal('by-nc-sa'),
                Type.Literal('by-nd'),
                Type.Literal('by-sa'),
                Type.Literal('cc0'),
              ],
              { description: 'The Creative Commons license.' },
            ),
          ),
          locale: Type.Optional(
            Type.String({
              description:
                "The video's default language. For a full list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.",
              examples: ['en-US'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'The new title for the video.',
              examples: ['Celebrating 10 Years of Staff Picks'],
            }),
          ),
          password: Type.Optional(
            Type.String({
              description:
                'The password. When you set `privacy.view` to `password`, you must provide the password as an additional parameter.',
              examples: ['hunter1'],
            }),
          ),
          privacy: Type.Optional(
            Type.Object({
              add: Type.Optional(
                Type.Boolean({
                  description: 'Whether a user can add the video to an album, channel, or group.',
                  examples: ['true'],
                }),
              ),
              comments: Type.Optional(
                Type.Union(
                  [Type.Literal('anybody'), Type.Literal('contacts'), Type.Literal('nobody')],
                  { description: 'The privacy level required to comment on the video.' },
                ),
              ),
              download: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether a user can download the video. Not available to users with a Basic membership.',
                  examples: ['true'],
                }),
              ),
              embed: Type.Optional(
                Type.Union(
                  [Type.Literal('private'), Type.Literal('public'), Type.Literal('whitelist')],
                  {
                    description:
                      "The video's new embed settings. The `whitelist` value enables you to define all valid embed domains. See our [documentation](https://developer.vimeo.com/api/endpoints/videos#/{video_id}/privacy/domains) for details on adding and removing domains.",
                  },
                ),
              ),
              view: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('anybody'),
                    Type.Literal('contacts'),
                    Type.Literal('disable'),
                    Type.Literal('nobody'),
                    Type.Literal('password'),
                    Type.Literal('unlisted'),
                    Type.Literal('users'),
                  ],
                  {
                    description:
                      "The video's new privacy setting. When privacy is `users`, `application/json` is the only valid content type. Basic users can't set privacy to `unlisted`.",
                  },
                ),
              ),
            }),
          ),
          ratings: Type.Optional(
            Type.Object({
              mpaa: Type.Optional(
                Type.Object({
                  reason: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('at'),
                        Type.Literal('bn'),
                        Type.Literal('n'),
                        Type.Literal('sl'),
                        Type.Literal('ss'),
                        Type.Literal('v'),
                      ],
                      {
                        description:
                          "The reason for the video's MPAA rating.\n\nOption descriptions:\n * `at` - Adult themes\n * `bn` - Brief nudity\n * `n` - Nudity\n * `sl` - Strong language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                      },
                    ),
                  ),
                }),
              ),
              tv: Type.Optional(
                Type.Object({
                  reason: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('d'),
                        Type.Literal('fv'),
                        Type.Literal('l'),
                        Type.Literal('ss'),
                        Type.Literal('v'),
                      ],
                      {
                        description:
                          "The reason for the video's TV rating.\n\nOption descriptions:\n * `d` - Suggestive dialogue\n * `fv` - Fantasy violence\n * `l` - Language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                      },
                    ),
                  ),
                }),
              ),
            }),
          ),
          review_page: Type.Optional(
            Type.Object({
              active: Type.Optional(
                Type.Boolean({
                  description: 'Enable or disable video review.',
                  examples: ['true'],
                }),
              ),
            }),
          ),
          spatial: Type.Optional(
            Type.Object({
              director_timeline: Type.Optional(
                Type.Array(
                  Type.Object({
                    pitch: Type.Number({
                      description: 'The timeline pitch. This value must be between -90 and 90.',
                      examples: [70],
                    }),
                    roll: Type.Optional(Type.Number({ description: 'The timeline roll.' })),
                    time_code: Type.Number({
                      description: 'The 360 director timeline time code.',
                      examples: [5],
                    }),
                    yaw: Type.Number({
                      description: 'The timeline yaw. This value must be between 0 and 360.',
                      examples: [125],
                    }),
                  }),
                  { description: 'The 360 director timeline.' },
                ),
              ),
              field_of_view: Type.Optional(
                Type.Number({
                  description: 'The 360 field of view: default 50, minimum 30, maximum 90.',
                  examples: [50],
                }),
              ),
              projection: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('cubical'),
                    Type.Literal('cylindrical'),
                    Type.Literal('dome'),
                    Type.Literal('equirectangular'),
                    Type.Literal('pyramid'),
                  ],
                  { description: 'The 360 spatial projection.' },
                ),
              ),
              stereo_format: Type.Optional(
                Type.Union(
                  [Type.Literal('left-right'), Type.Literal('mono'), Type.Literal('top-bottom')],
                  { description: 'The 360 spatial stereo format.' },
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/available_channels',
    describeRoute({
      operationId: 'get_available_video_channels',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ChannelSchema))),
            },
          },
          description: 'The channels were returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't add or remove this video from any channel.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't moderate channels.",
        },
      },
      summary: 'Get all the channels to which a user can add or remove a specific video',
      tags: ['Channels\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/categories',
    describeRoute({
      operationId: 'get_video_categories',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CategorySchema))),
            },
          },
          description: 'The categories were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such video exists.',
        },
      },
      summary: 'Get all the categories to which a video belongs',
      tags: ['Categories\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/categories',
    describeRoute({
      description:
        'With this method, you can suggest up to two categories and one subcategory for a video. Vimeo makes the final determination about whether the video\nbelongs in these categories.',
      operationId: 'suggest_video_category',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(CategorySchema)),
            },
          },
          description: 'The categories were suggested.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "You don't own this video.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such video exists, or no such category exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Suggest categories for a video',
      tags: ['Categories\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          category: Type.Array(Type.String(), {
            description: "The array of the names of the categories that you're suggesting.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/comments',
    describeRoute({
      operationId: 'get_comments',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CommentSchema))),
            },
          },
          description: 'The comments were returned.',
        },
      },
      summary: 'Get all the comments on a video',
      tags: ['Videos\\Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          page: Type.Optional(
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
          per_page: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/comments',
    describeRoute({
      operationId: 'create_comment',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(CommentSchema)),
            },
          },
          description: 'The comment was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 2207: The comment text is missing.',
        },
        '401': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 3413: Comments are disabled for this video.\n* Error code 3411: The authenticated user is unverified.\n* Error code 3412: The authenticated user can't comment.\n* Error code 3301: The comment was flagged as spam.",
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Add a comment to a video',
      tags: ['Videos\\Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          text: Type.String({
            description: 'The text of the comment.',
            examples: ['I love this!'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/comments/:comment_id',
    describeRoute({
      operationId: 'get_comment',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(CommentSchema)),
            },
          },
          description: 'The comment was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such video or comment exists.',
        },
      },
      summary: 'Get a specific video comment',
      tags: ['Videos\\Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          comment_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/comments/:comment_id',
    describeRoute({
      operationId: 'delete_comment',
      responses: {
        '204': { description: 'The comment was deleted.' },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description:
            "Error code 3415: The authenticated user didn't write this comment and can't delete it.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            '* No such video or comment exists.\n* Error code 5000: The deleted comment still exists.',
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a video comment',
      tags: ['Videos\\Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          comment_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/comments/:comment_id',
    describeRoute({
      operationId: 'edit_comment',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(CommentSchema)),
            },
          },
          description: 'The comment was edited.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 2207: The comment text is missing.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 3411: The authenticated user is unverified.\n* Error code 3412: The authenticated user can't post comments.\n* Error code 3414: The authenticated user didn't write the comment and can't edit it.\n* Error code 3301: The supplied comment was flagged as spam.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a video comment',
      tags: ['Videos\\Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          comment_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          text: Type.String({
            description: 'The next text of the comment.',
            examples: ['I love this!'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/comments/:comment_id/replies',
    describeRoute({
      operationId: 'get_comment_replies',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CommentSchema))),
            },
          },
          description: 'The replies were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such video or comment exists.',
        },
      },
      summary: 'Get all the replies to a video comment',
      tags: ['Videos\\Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          comment_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          per_page: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/comments/:comment_id/replies',
    describeRoute({
      operationId: 'create_comment_reply',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(CommentSchema)),
            },
          },
          description: 'The reply was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 2207: The comment text is missing.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 3413: Comments are disabled on this video.\n* Error code 3411: The authenticated user is unverified.\n* Error code 3412: The authenticated user can't comment.\n* Error code 3301: The comment was flagged as spam.",
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Add a reply to a video comment',
      tags: ['Videos\\Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          comment_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          text: Type.String({
            description: 'The reply to the comment.',
            examples: ['I love this!'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/credits',
    describeRoute({
      operationId: 'get_video_credits',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CreditSchema))),
            },
          },
          description: 'The users were returned.',
        },
      },
      summary: 'Get all the credited users in a video',
      tags: ['Videos\\Credits'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          page: Type.Optional(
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
          per_page: Type.Optional(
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
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(Type.Union([Type.Literal('alphabetical'), Type.Literal('date')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/credits',
    describeRoute({
      operationId: 'add_video_credit',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(CreditSchema)),
            },
          },
          description: 'The credit was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            '* The credit was added.\n* A parameter is invalid.\n* The authenticated user has an unverified email address.\n* There is a user block between the video owner and the person receiving credit.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user doesn't own the video.",
        },
      },
      summary: 'Credit a user in a video',
      tags: ['Videos\\Credits'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.String({
            description: 'The email address of the credited person.',
            examples: ['user@example.com'],
          }),
          name: Type.String({
            description: 'The name of the credited person.',
            examples: ['Sam Doe'],
          }),
          role: Type.String({
            description: 'The role of the credited person.',
            examples: ['Producer'],
          }),
          user_uri: Type.String({
            description: 'The URI of the Vimeo user who should be given credit in this video.',
            examples: ['/users/152184'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/credits/:credit_id',
    describeRoute({
      operationId: 'get_video_credit',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(CreditSchema)),
            },
          },
          description: 'The credit was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such video or credit exists.',
        },
      },
      summary: 'Get a specific credited user in a video',
      tags: ['Videos\\Credits'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          credit_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/credits/:credit_id',
    describeRoute({
      operationId: 'delete_video_credit',
      responses: {
        '204': { description: 'The credit was deleted.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            'The authenticated user is neither the creator of the credit nor the credited user.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Delete a credit for a user in a video',
      tags: ['Videos\\Credits'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          credit_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/credits/:credit_id',
    describeRoute({
      operationId: 'edit_video_credit',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(CreditSchema)),
            },
          },
          description: 'The credit was edited.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'A parameter is invalid.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such video or credit exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a credit for a user in a video',
      tags: ['Videos\\Credits'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          credit_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description: 'The name of the person being credited.',
              examples: ['Sam Doe'],
            }),
          ),
          role: Type.Optional(
            Type.String({
              description: 'The role of the person being credited.',
              examples: ['Producer'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/likes',
    describeRoute({
      operationId: 'get_video_likes',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The users were returned.',
        },
      },
      summary: 'Get all the users who have liked a video',
      tags: ['Likes\\Essentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          page: Type.Optional(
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
          per_page: Type.Optional(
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
          sort: Type.Optional(Type.Union([Type.Literal('alphabetical'), Type.Literal('date')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/pictures',
    describeRoute({
      operationId: 'get_video_thumbnails',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
            },
          },
          description: 'The thumbnails were returned.',
        },
      },
      summary: 'Get all the thumbnails of a video',
      tags: ['Videos\\Thumbnails'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          per_page: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/pictures',
    describeRoute({
      operationId: 'create_video_thumbnail',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The thumbnail was created.',
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a video thumbnail',
      tags: ['Videos\\Thumbnails'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Type.Boolean({
              description:
                'Whether the image created by the `time` field should be the default thumbnail for the video.',
              examples: ['true'],
            }),
          ),
          time: Type.Optional(
            Type.Number({
              description: 'Creates an image of the video from the given time offset.',
              examples: [300],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/pictures/:picture_id',
    describeRoute({
      operationId: 'get_video_thumbnail',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The thumbnail was returned.',
        },
      },
      summary: 'Get a video thumbnail',
      tags: ['Videos\\Thumbnails'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          picture_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/pictures/:picture_id',
    describeRoute({
      operationId: 'delete_video_thumbnail',
      responses: { '204': { description: 'The thumbnail was deleted.' } },
      security: [{ oauth2: ['edit'] }],
      summary: 'Delete a video thumbnail',
      tags: ['Videos\\Thumbnails'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          picture_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/pictures/:picture_id',
    describeRoute({
      operationId: 'edit_video_thumbnail',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The thumbnail was edited.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a video thumbnail',
      tags: ['Videos\\Thumbnails'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          picture_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Type.Boolean({
              description: 'Whether this thumbnail is the default.',
              examples: ['true'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/presets/:preset_id',
    describeRoute({
      operationId: 'get_video_embed_preset',
      responses: {
        '204': { description: 'The embed presets exists.' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such video or embed preset exists.',
        },
      },
      summary: 'Check if an embed preset has been added to a video',
      tags: ['Embed Presets\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          preset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/presets/:preset_id',
    describeRoute({
      operationId: 'add_video_embed_preset',
      responses: { '204': { description: 'The embed preset was assigned.' } },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add an embed preset to a video',
      tags: ['Embed Presets\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          preset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/presets/:preset_id',
    describeRoute({
      operationId: 'delete_video_embed_preset',
      responses: {
        '204': { description: 'The embed preset was unassigned.' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such video or embed preset exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove an embed preset from a video',
      tags: ['Embed Presets\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          preset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/privacy/domains',
    describeRoute({
      operationId: 'get_video_privacy_domains',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.domain+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DomainSchema))),
            },
          },
          description: 'The domains were returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.domain+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'There are no domains on which the video can be embedded.',
        },
      },
      summary: 'Get all the domains on which a video can be embedded',
      tags: ['Videos\\Embed Privacy'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          per_page: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/privacy/domains/:domain',
    describeRoute({
      description:
        'If domain privacy is enabled for this video, this method permits the video to be embedded on the specified domain.',
      operationId: 'add_video_privacy_domain',
      responses: {
        '204': { description: 'The video is now embeddable on the domain.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The video doesn't have a user-defined access list.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Permit a video to be embedded on a domain',
      tags: ['Videos\\Embed Privacy'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({ examples: ['example.com'] }),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/privacy/domains/:domain',
    describeRoute({
      operationId: 'delete_video_privacy_domain',
      responses: {
        '204': { description: 'The video was disallowed from being embedded on the domain.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The video isn't set to a user-defined access list.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such domain exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Restrict a video from being embedded on a domain',
      tags: ['Videos\\Embed Privacy'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({ examples: ['example.com'] }),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/privacy/users',
    describeRoute({
      operationId: 'get_video_privacy_users',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The users were returned.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No users can view the private video.',
        },
      },
      summary: "Get all the users who can view a user's private videos by default",
      tags: ['Videos\\Viewing Privacy'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          per_page: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/privacy/users',
    describeRoute({
      description:
        'The body of this request should follow our\n[batch request format](https://developer.vimeo.com/api/common-formats#batch-requests). Each object must contain\na single `URI` field, and the value of this field must be the URI of the user who can view this video.',
      operationId: 'add_video_privacy_users',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The users can now view the private video.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Permit a list of users to view a private video',
      tags: ['Videos\\Viewing Privacy'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/privacy/users/:user_id',
    describeRoute({
      operationId: 'add_video_privacy_user',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: 'The user can now view the private video.',
        },
        '204': { description: 'The user can already view this private video.' },
        '403': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The video doesn't have a user-defined access list.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Permit a specific user to view a private video',
      tags: ['Videos\\Viewing Privacy'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/privacy/users/:user_id',
    describeRoute({
      operationId: 'delete_video_privacy_user',
      responses: {
        '204': { description: 'The user was disallowed from viewing the private video.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The video isn't set to a user-defined access list.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such user exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Restrict a user from viewing a private video',
      tags: ['Videos\\Viewing Privacy'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/tags',
    describeRoute({
      operationId: 'get_video_tags',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))),
            },
          },
          description: 'The tags were returned.',
        },
      },
      summary: 'Get all the tags of a video',
      tags: ['Videos\\Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/tags',
    describeRoute({
      operationId: 'add_video_tags',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))),
            },
          },
          description: 'The tags that were added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* The request body wasn't supplied.\n* A parameter is invalid.\n* The request body isn't a JSON-encoded list of tags.",
        },
        '403': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* The authenticated user can't add tags to a video.\n* The number of tags would exceed 20.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a list of tags to a video',
      tags: ['Videos\\Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description:
              'The name of the tag to apply. See our documentation on [batch requests](https://developer.vimeo.com/api/common-formats#batch-requests) for more information.',
            examples: ['awesome'],
          }),
          page: Type.Optional(
            Type.Number({ description: 'The page number of the results to show.', examples: [1] }),
          ),
          per_page: Type.Optional(
            Type.Number({
              description:
                'The number of items to show on each page of results, up to a maximum of 100.',
              examples: [10],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/tags/:word',
    describeRoute({
      operationId: 'check_video_for_tag',
      responses: {
        '204': {
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(TagSchema)) },
          },
          description: 'The tag has been added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: '* A parameter is invalid.\n* The tag is invalid.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such tag exists within the video.',
        },
      },
      summary: 'Check if a tag has been added to a video',
      tags: ['Videos\\Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          word: Type.String({ examples: ['awesome'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/tags/:word',
    describeRoute({
      operationId: 'add_video_tag',
      responses: {
        '204': {
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(TagSchema)) },
          },
          description: 'The tag was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: '* The tag is invalid.\n* An unsupported parameter was supplied.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'The number of tags on the video would exceed 20.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a specific tag to a video',
      tags: ['Videos\\Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          word: Type.String({ examples: ['awesome'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/tags/:word',
    describeRoute({
      operationId: 'delete_video_tag',
      responses: {
        '204': { description: 'The tag was deleted.' },
        '400': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: '* A parameter is invalid.\n* The tag is invalid.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a tag from a video',
      tags: ['Videos\\Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          word: Type.String({ examples: ['awesome'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/texttracks',
    describeRoute({
      operationId: 'get_text_tracks',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TextTrackSchema))),
            },
          },
          description: 'The text tracks were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such video exists.',
        },
      },
      summary: 'Get all the text tracks of a video',
      tags: ['Videos\\Text Tracks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/texttracks',
    describeRoute({
      description:
        'For additional information, see our [text track upload guide](https://developer.vimeo.com/api/upload/texttracks).',
      operationId: 'create_text_track',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(TextTrackSchema)),
            },
          },
          description: 'The text track was added.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* The authenticated user can't edit the text track.\n* Error code 2204: The request contains errors.",
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a text track to a video',
      tags: ['Videos\\Text Tracks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Type.Boolean({
              description:
                'Active text tracks appear in the player and are visible to other users. Only one text track per language can be active.',
              examples: ['true'],
            }),
          ),
          language: Type.String({
            description:
              'The language of the text track. For a complete list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.',
            examples: ['en-US'],
          }),
          name: Type.String({
            description: 'The name of the text track.',
            examples: ['Commentary'],
          }),
          type: Type.Union(
            [
              Type.Literal('captions'),
              Type.Literal('chapters'),
              Type.Literal('descriptions'),
              Type.Literal('metadata'),
              Type.Literal('subtitles'),
            ],
            { description: 'The type of the text track.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/texttracks/:texttrack_id',
    describeRoute({
      operationId: 'get_text_track',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(TextTrackSchema)),
            },
          },
          description: 'The text track was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 3430: You don't have permission to access this text track.\n* Error code 3431: This text track is disabled.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* No such video or text track exists.\n* Error code 5014: The text track that you specified doesn't exist.\n* Error code 5015: The text track that you specified belongs to a different video.",
        },
      },
      summary: 'Get a specific text track',
      tags: ['Videos\\Text Tracks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          texttrack_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/texttracks/:texttrack_id',
    describeRoute({
      operationId: 'delete_text_track',
      responses: {
        '204': { description: 'The text track was deleted.' },
        '403': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 3430: You don't have permission to access this text track.\n* Error code 3431: This text track is disabled.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* No such video or text track exists.\n* The authenticated user can't delete the text track.\n* Error code 5014: The text track that you specified doesn't exist.\n* Error code 5015: The text track that you specified belongs to a different video.",
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a text track',
      tags: ['Videos\\Text Tracks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          texttrack_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/texttracks/:texttrack_id',
    describeRoute({
      operationId: 'edit_text_track',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(TextTrackSchema)),
            },
          },
          description: 'The text track was edited.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* The authenticated user can't edit the text track.\n* Error code 2204: There are errors in the request.\n* Error code 3430: You don't have permission to access this text track.\n* Error code 3431: This text track is disabled.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* No such video or text track exists.\n* Error code 5014: The text track that you specified doesn't exist.\n* Error code 5015: The text track that you specified belongs to a different video.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a text track',
      tags: ['Videos\\Text Tracks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          texttrack_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Type.Boolean({
              description:
                'Whether the text track is active, meaning that it appears in the player. Only one text track per language, and type, can be active.',
              examples: ['true'],
            }),
          ),
          language: Type.Optional(
            Type.String({
              description:
                'The language of the text track. For a full list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.',
              examples: ['en-US'],
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The name of the text track.', examples: ['Commentary'] }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('captions'),
                Type.Literal('chapters'),
                Type.Literal('descriptions'),
                Type.Literal('metadata'),
                Type.Literal('subtitles'),
              ],
              { description: 'The text track type.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/timelinethumbnails',
    describeRoute({
      operationId: 'create_video_custom_logo',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'Standard request.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "If the user is attempting to upload pictures for another user's videos.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such video exists.',
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a new custom logo to a video',
      tags: ['Embed Presets\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/timelinethumbnails/:thumbnail_id',
    describeRoute({
      operationId: 'get_video_custom_logo',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom logo was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "If the user isn't permitted to view this custom logo.",
        },
      },
      summary: 'Get a custom video logo',
      tags: ['Embed Presets\\Videos'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          thumbnail_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/versions',
    describeRoute({
      operationId: 'create_video_version',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.video.version+json': {
              schema: resolver(toStandardSchemaV1(VideoVersionsSchema)),
            },
          },
          description: 'Standard request.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.video.version+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            '* Error code 2204: If the request input contains invalid upload data.\n* Error code 2204: If the request input contains invalid versions data.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video.version+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: "Error code 3427: If a user isn't permitted to edit the video",
        },
        '404': {
          content: {
            'application/vnd.vimeo.video.version+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 5011: If an upload associated with the version isn't found.\n* Error code 5012: If a video associated with the upload isn't found.\n* Error code 5013: If the version of the API used is less than 3.4 and isn't of approach `tus`, the endpoint isn't available.",
        },
      },
      summary: 'Add a version to a video',
      tags: ['Videos\\Versions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          file_name: Type.String({
            description: 'The name of the version',
            examples: ['untitled.mp4'],
          }),
          upload: Type.Object({
            approach: Type.Union(
              [
                Type.Literal('post'),
                Type.Literal('pull'),
                Type.Literal('streaming'),
                Type.Literal('tus'),
              ],
              { description: 'Upload approach' },
            ),
            link: Type.Optional(
              Type.String({
                description:
                  'If your upload approach is pull, Vimeo will download the video hosted at this public URL. This URL must be valid for at least 24 hours.',
                examples: ['https://example.com'],
              }),
            ),
            redirect_url: Type.Optional(
              Type.String({
                description:
                  "The app's redirect URL. Use this parameter when `approach` is `post`.",
                examples: ['https://example.com'],
              }),
            ),
            size: Type.Optional(
              Type.String({ description: 'Upload size', examples: ['13623861'] }),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/videos',
    describeRoute({
      operationId: 'get_related_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
          description: 'The related videos were returned.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The value of `filter` isn' `related`.",
        },
      },
      summary: 'Get all the related videos of a video',
      tags: ['Videos\\Recommendations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.Literal('related')),
          page: Type.Optional(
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
          per_page: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
