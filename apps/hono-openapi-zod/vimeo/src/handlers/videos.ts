import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AlbumSchema,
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

export const videosHandler = new Hono()
  .get(
    '/videos',
    describeRoute({
      summary: 'Search for videos',
      description: 'This method returns all the videos that match custom search criteria.',
      operationId: 'search_videos',
      tags: ['Videos\\Essentials'],
      responses: {
        '200': {
          description: 'The search results were returned.',
          content: {
            'application/vnd.vimeo.video+json': { schema: resolver(z.array(VideoSchema)) },
          },
        },
        '400': {
          description:
            '* Error code 2101: Either the **uris** or **links** parameter has filtering or sorting arguments.\n* Error code 2204: A problem occurred with the batch request.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(ErrorSchema) } },
        },
        '503': {
          description:
            '* Search is disabled.\n* Error code 7300: An internal search error occurred.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z
          .enum([
            'CC',
            'CC-BY',
            'CC-BY-NC',
            'CC-BY-NC-ND',
            'CC-BY-NC-SA',
            'CC-BY-ND',
            'CC-BY-SA',
            'CC0',
            'categories',
            'duration',
            'in-progress',
            'minimum_likes',
            'trending',
            'upload_date',
          ])
          .exactOptional(),
        links: z
          .string()
          .meta({ examples: ['https://vimeo.com/122375452,https://vimeo.com/273576296'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        query: z.string().meta({ examples: ['staff picks'] }),
        sort: z
          .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays', 'relevant'])
          .exactOptional(),
        uris: z
          .string()
          .meta({ examples: ['/videos/122375452,/videos/273576296'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id',
    describeRoute({
      summary: 'Get a specific video',
      description: 'This method returns a single video.',
      operationId: 'get_video',
      tags: ['Videos\\Essentials'],
      responses: {
        '200': {
          description: 'The video was returned.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(VideoSchema) } },
        },
        '404': {
          description: 'No such video exists.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id',
    describeRoute({
      summary: 'Delete a video',
      description: 'This method deletes the specified video.',
      operationId: 'delete_video',
      tags: ['Videos\\Essentials'],
      responses: {
        '204': { description: 'The video was deleted.' },
        '403': {
          description: "The authenticated user doesn't own the video and can't delete it.",
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['delete'] }],
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id',
    describeRoute({
      summary: 'Edit a video',
      description: 'This method edits the specified video.',
      operationId: 'edit_video',
      tags: ['Videos\\Essentials'],
      responses: {
        '200': {
          description: 'The video was edited.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(VideoSchema) } },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
        '403': {
          description:
            "* The authenticated user doesn't own the video.\n* The **privacy** field is `disable`, and the authenticated user can't set extra embed options.\n* The **privacy** field is `contacts`, and the authenticated user can't follow creators.\n* The authenticated user has an opted-out Pro account, and **privacy.view** is `users`, `password`, `nobody`, or `public`.",
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        content_rating: z
          .array(z.string())
          .meta({
            description:
              'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the video.',
            examples: ['A celebration of 10 years of Staff Picks.'],
          })
          .exactOptional(),
        embed: z
          .object({
            buttons: z
              .object({
                embed: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the embed button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
                fullscreen: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the fullscreen button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
                hd: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the fullscreen button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
                like: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the like button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
                scaling: z
                  .boolean()
                  .meta({
                    description:
                      'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                    examples: [true],
                  })
                  .exactOptional(),
                share: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the share button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
                watchlater: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the watch later button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            color: z
              .string()
              .meta({
                description: 'The main color of the embeddable player.',
                examples: ['#1ab7ea'],
              })
              .exactOptional(),
            logos: z
              .object({
                custom: z
                  .object({
                    active: z
                      .boolean()
                      .meta({
                        description:
                          'Whether to show the active custom logo on the embeddable player.',
                        examples: [true],
                      })
                      .exactOptional(),
                    link: z
                      .string()
                      .meta({
                        description: 'The URL that loads when the user clicks the custom logo.',
                        examples: ['https://example.com'],
                      })
                      .exactOptional(),
                    sticky: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                        examples: [true],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                vimeo: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the Vimeo logo on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            playbar: z
              .boolean()
              .meta({
                description: 'Whether to show the playbar on the embeddable player.',
                examples: [true],
              })
              .exactOptional(),
            title: z
              .object({
                name: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                  })
                  .exactOptional(),
                owner: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                  })
                  .exactOptional(),
                portrait: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            volume: z
              .boolean()
              .meta({
                description: 'Whether to show the volume selector on the embeddable player.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        license: z
          .enum(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0'])
          .meta({ description: 'The Creative Commons license under which the video is offered.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
            examples: ['en-US'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The title of the video.',
            examples: ['Celebrating 10 Years of Staff Picks'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
            examples: ['hunter1'],
          })
          .exactOptional(),
        privacy: z
          .object({
            add: z
              .boolean()
              .meta({
                description: 'Whether a user can add the video to an album, channel, or group.',
                examples: [true],
              })
              .exactOptional(),
            comments: z
              .enum(['anybody', 'contacts', 'nobody'])
              .meta({ description: 'The privacy level required to comment on the video.' })
              .exactOptional(),
            download: z
              .boolean()
              .meta({
                description:
                  'Whether a user can download the video. Not available to Vimeo Basic members.',
                examples: [true],
              })
              .exactOptional(),
            embed: z
              .enum(['private', 'public', 'whitelist'])
              .meta({
                description:
                  "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
              })
              .exactOptional(),
            view: z
              .enum(['anybody', 'contacts', 'disable', 'nobody', 'password', 'unlisted', 'users'])
              .meta({
                description:
                  "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
              })
              .exactOptional(),
          })
          .exactOptional(),
        review_page: z
          .object({
            active: z
              .boolean()
              .meta({ description: 'Whether to enable video review.', examples: [true] })
              .exactOptional(),
          })
          .exactOptional(),
        spatial: z
          .object({
            director_timeline: z
              .array(
                z.object({
                  pitch: z
                    .number()
                    .meta({
                      description:
                        'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                      examples: [70],
                    }),
                  roll: z
                    .number()
                    .meta({ description: 'The 360 director timeline roll.' })
                    .exactOptional(),
                  time_code: z
                    .number()
                    .meta({
                      description:
                        'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                      examples: [5],
                    }),
                  yaw: z
                    .number()
                    .meta({
                      description:
                        'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                      examples: [125],
                    }),
                }),
              )
              .meta({ description: 'An array representing the 360 director timeline.' })
              .exactOptional(),
            field_of_view: z
              .number()
              .meta({
                description:
                  'The 360 field of view. This value must be between 30 and 90. The default is 50.',
                examples: [50],
              })
              .exactOptional(),
            projection: z
              .enum(['cubical', 'cylindrical', 'dome', 'equirectangular', 'pyramid'])
              .meta({ description: 'The 360 spatial projection.' })
              .exactOptional(),
            stereo_format: z
              .enum(['left-right', 'mono', 'top-bottom'])
              .meta({ description: 'The 360 spatial stereo format.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/available_albums',
    describeRoute({
      summary: 'Get all the albums to which a user can add or remove a specific video',
      operationId: 'get_available_video_albums',
      tags: ['Albums\\Videos'],
      responses: {
        '200': {
          description: 'The albums were returned.',
          content: {
            'application/vnd.vimeo.album+json': { schema: resolver(z.array(AlbumSchema)) },
          },
        },
        '403': {
          description:
            "Error code 3433: The authenticated user can't add this video to collections.",
          content: { 'application/vnd.vimeo.album+json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/available_channels',
    describeRoute({
      summary: 'Get all the channels to which a user can add or remove a specific video',
      description: 'Information about this method appears below.',
      operationId: 'get_available_video_channels',
      tags: ['Channels\\Videos'],
      responses: {
        '200': {
          description: 'The channels were returned.',
          content: {
            'application/vnd.vimeo.channel+json': { schema: resolver(z.array(ChannelSchema)) },
          },
        },
        '403': {
          description: "The authenticated user can't add or remove this video from any channel.",
          content: {
            'application/vnd.vimeo.channel+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: "The authenticated user can't moderate channels.",
          content: {
            'application/vnd.vimeo.channel+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/categories',
    describeRoute({
      summary: 'Get all the categories to which a video belongs',
      description: 'This method gets all the categories that contain a particular video.',
      operationId: 'get_video_categories',
      tags: ['Categories\\Videos'],
      responses: {
        '200': {
          description: 'The categories were returned.',
          content: {
            'application/vnd.vimeo.category+json': { schema: resolver(z.array(CategorySchema)) },
          },
        },
        '404': {
          description: 'No such video exists.',
          content: {
            'application/vnd.vimeo.category+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/categories',
    describeRoute({
      summary: 'Suggest categories for a video',
      description:
        'With this method, you can suggest up to two categories and one subcategory for a video. Vimeo makes the final determination about whether the video\nbelongs in these categories.',
      operationId: 'suggest_video_category',
      tags: ['Categories\\Videos'],
      responses: {
        '201': {
          description: 'The categories were suggested.',
          content: { 'application/vnd.vimeo.category+json': { schema: resolver(CategorySchema) } },
        },
        '403': {
          description: "You don't own this video.",
          content: {
            'application/vnd.vimeo.category+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such video exists, or no such category exists.',
          content: {
            'application/vnd.vimeo.category+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        category: z
          .array(z.string())
          .meta({
            description: "The array of the names of the categories that you're suggesting.",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/comments',
    describeRoute({
      summary: 'Get all the comments on a video',
      description: 'This method returns all the comments on the specified video.',
      operationId: 'get_comments',
      tags: ['Videos\\Comments'],
      responses: {
        '200': {
          description: 'The comments were returned.',
          content: {
            'application/vnd.vimeo.comment+json': { schema: resolver(z.array(CommentSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/comments',
    describeRoute({
      summary: 'Add a comment to a video',
      description: 'This method adds a comment to the specified video.',
      operationId: 'create_comment',
      tags: ['Videos\\Comments'],
      responses: {
        '201': {
          description: 'The comment was added.',
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(CommentSchema) } },
        },
        '400': {
          description: 'Error code 2207: The comment text is missing.',
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
        },
        '403': {
          description:
            "* Error code 3301: The comment was flagged as spam.\n* Error code 3411: The authenticated user is unverified.\n* Error code 3412: The authenticated user can't comment.\n* Error code 3413: Comments are disabled for this video.",
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        text: z
          .string()
          .meta({ description: 'The text of the comment.', examples: ['I love this!'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/comments/:comment_id',
    describeRoute({
      summary: 'Get a specific video comment',
      description: 'This method returns the specified comment on a video.',
      operationId: 'get_comment',
      tags: ['Videos\\Comments'],
      responses: {
        '200': {
          description: 'The comment was returned.',
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(CommentSchema) } },
        },
        '404': {
          description: 'No such video or comment exists.',
          content: {
            'application/vnd.vimeo.comment+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        comment_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/comments/:comment_id',
    describeRoute({
      summary: 'Delete a video comment',
      description: 'This method deletes the specified comment from a video.',
      operationId: 'delete_comment',
      tags: ['Videos\\Comments'],
      responses: {
        '204': { description: 'The comment was deleted.' },
        '403': {
          description:
            "Error code 3415: The authenticated user didn't write this comment and can't delete it.",
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description:
            "* No such video or comment exists.\n* Error code 5000: The comment wasn't deleted and still exists.",
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['delete'] }],
    }),
    validator(
      'param',
      z.object({
        comment_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/comments/:comment_id',
    describeRoute({
      summary: 'Edit a video comment',
      description: 'This method edits the specified comment on a video.',
      operationId: 'edit_comment',
      tags: ['Videos\\Comments'],
      responses: {
        '200': {
          description: 'The comment was edited.',
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(CommentSchema) } },
        },
        '400': {
          description: 'Error code 2207: The comment text is missing.',
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
        },
        '403': {
          description:
            "* Error code 3301: The comment was flagged as spam.\n* Error code 3411: The authenticated user is unverified.\n* Error code 3412: The authenticated user can't post comments.\n* Error code 3414: The authenticated user didn't write the comment and can't edit it.",
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        comment_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        text: z.string().meta({ description: 'The new comment text.', examples: ['I love this!'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/comments/:comment_id/replies',
    describeRoute({
      summary: 'Get all the replies to a video comment',
      description: 'This method returns all the replies to the specified video comment.',
      operationId: 'get_comment_replies',
      tags: ['Videos\\Comments'],
      responses: {
        '200': {
          description: 'The replies were returned.',
          content: {
            'application/vnd.vimeo.comment+json': { schema: resolver(z.array(CommentSchema)) },
          },
        },
        '404': {
          description: 'No such video or comment exists.',
          content: {
            'application/vnd.vimeo.comment+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        comment_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/comments/:comment_id/replies',
    describeRoute({
      summary: 'Add a reply to a video comment',
      description: 'This method adds a reply to the specified video comment.',
      operationId: 'create_comment_reply',
      tags: ['Videos\\Comments'],
      responses: {
        '201': {
          description: 'The reply was added.',
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(CommentSchema) } },
        },
        '400': {
          description: 'Error code 2207: The comment text is missing.',
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
        },
        '403': {
          description:
            "* Error code 3301: The comment was flagged as spam.\n* Error code 3411: The authenticated user is unverified.\n* Error code 3412: The authenticated user can't comment.\n* Error code 3413: Comments are disabled on this video.",
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      z.object({
        comment_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        text: z
          .string()
          .meta({ description: 'The reply to the comment.', examples: ['I love this!'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/credits',
    describeRoute({
      summary: 'Get all the credited users in a video',
      description: 'This method returns all the credited users in a video.',
      operationId: 'get_video_credits',
      tags: ['Videos\\Credits'],
      responses: {
        '200': {
          description: 'The credited users were returned.',
          content: {
            'application/vnd.vimeo.credit+json': { schema: resolver(z.array(CreditSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/credits',
    describeRoute({
      summary: 'Credit a user in a video',
      description: 'This method adds a user credit to a video.',
      operationId: 'add_video_credit',
      tags: ['Videos\\Credits'],
      responses: {
        '201': {
          description: 'The credit was added.',
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(CreditSchema) } },
        },
        '400': {
          description:
            '* A parameter is invalid.\n* The authenticated user has an unverified email address.\n* There is a user block between the video owner and the person receiving credit.',
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(LegacyErrorSchema) } },
        },
        '403': {
          description: "The authenticated user doesn't own the video.",
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
            description: 'The email address of the credited person.',
            examples: ['user@example.com'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the credited person.', examples: ['Sam Doe'] }),
        role: z
          .string()
          .meta({ description: 'The role of the credited person.', examples: ['Producer'] }),
        user_uri: z
          .string()
          .meta({
            description: 'The Vimeo URI of the credited person.',
            examples: ['/users/152184'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/credits/:credit_id',
    describeRoute({
      summary: 'Get a specific credited user in a video',
      description: 'This method returns a single credited user in a video.',
      operationId: 'get_video_credit',
      tags: ['Videos\\Credits'],
      responses: {
        '200': {
          description: 'The credit was returned.',
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(CreditSchema) } },
        },
        '404': {
          description: 'No such video or credit exists.',
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        credit_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/credits/:credit_id',
    describeRoute({
      summary: 'Delete the credit for a user in a video',
      description: 'This method deletes the specified user credit from a video.',
      operationId: 'delete_video_credit',
      tags: ['Videos\\Credits'],
      responses: {
        '204': { description: 'The credit was deleted.' },
        '400': {
          description:
            'The authenticated user is neither the creator of the credit nor the credited user.',
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        credit_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/credits/:credit_id',
    describeRoute({
      summary: 'Edit the credit for a user in a video',
      description: 'This method edits the specified user credit in a video.',
      operationId: 'edit_video_credit',
      tags: ['Videos\\Credits'],
      responses: {
        '200': {
          description: 'The credit was edited.',
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(CreditSchema) } },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(LegacyErrorSchema) } },
        },
        '404': {
          description: 'No such video or credit exists.',
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        credit_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the credited person.', examples: ['Sam Doe'] })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The role of the credited person.', examples: ['Producer'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/likes',
    describeRoute({
      summary: 'Get all the users who have liked a video',
      description: 'This method gets all the users who have liked a particular video.',
      operationId: 'get_video_likes',
      tags: ['Likes\\Essentials'],
      responses: {
        '200': {
          description: 'The users were returned.',
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(z.array(UserSchema)) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/pictures',
    describeRoute({
      summary: 'Get all the thumbnails of a video',
      description: 'This method returns all the thumbnail images of the specified video.',
      operationId: 'get_video_thumbnails',
      tags: ['Videos\\Thumbnails'],
      responses: {
        '200': {
          description: 'The thumbnails were returned.',
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(z.array(PictureSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/pictures',
    describeRoute({
      summary: 'Add a video thumbnail',
      description: 'This method adds a thumbnail image to the specified video.',
      operationId: 'create_video_thumbnail',
      tags: ['Videos\\Thumbnails'],
      responses: {
        '201': {
          description: 'The thumbnail was created.',
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        active: z
          .boolean()
          .meta({
            description:
              'Whether the image created by the **time** field should be the default thumbnail for the video.',
            examples: [true],
          })
          .exactOptional(),
        time: z
          .number()
          .meta({
            description: 'Creates an image of the video from the given time offset.',
            examples: [300],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/pictures/:picture_id',
    describeRoute({
      summary: 'Get a specific video thumbnail',
      description: 'This method returns a single thumbnail image from the specified video.',
      operationId: 'get_video_thumbnail',
      tags: ['Videos\\Thumbnails'],
      responses: {
        '200': {
          description: 'The thumbnail was returned.',
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        picture_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/pictures/:picture_id',
    describeRoute({
      summary: 'Delete a video thumbnail',
      description: 'This method deletes the specified thumbnail image from a video.',
      operationId: 'delete_video_thumbnail',
      tags: ['Videos\\Thumbnails'],
      responses: { '204': { description: 'The thumbnail was deleted.' } },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        picture_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/pictures/:picture_id',
    describeRoute({
      summary: 'Edit a video thumbnail',
      description: 'This method edits the specified video thumbnail image.',
      operationId: 'edit_video_thumbnail',
      tags: ['Videos\\Thumbnails'],
      responses: {
        '200': {
          description: 'The thumbnail was edited.',
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        picture_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        active: z
          .boolean()
          .meta({ description: 'Whether this thumbnail is the default.', examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/presets/:preset_id',
    describeRoute({
      summary: 'Check if an embed preset has been added to a video',
      description:
        'This method determines whether the specified video uses a particular embed preset.',
      operationId: 'get_video_embed_preset',
      tags: ['Embed Presets\\Videos'],
      responses: {
        '204': { description: 'The embed preset has been added to the video.' },
        '404': {
          description: 'No such video or embed preset exists.',
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        preset_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/presets/:preset_id',
    describeRoute({
      summary: 'Add an embed preset to a video',
      description: 'This method assigns an embed preset to the specified video.',
      operationId: 'add_video_embed_preset',
      tags: ['Embed Presets\\Videos'],
      responses: { '204': { description: 'The embed preset was assigned.' } },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        preset_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/presets/:preset_id',
    describeRoute({
      summary: 'Remove an embed preset from a video',
      description: 'This method removes the embed preset from the specified video.',
      operationId: 'delete_video_embed_preset',
      tags: ['Embed Presets\\Videos'],
      responses: {
        '204': { description: 'The embed preset was removed.' },
        '404': {
          description: 'No such video or embed preset exists.',
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        preset_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/privacy/domains',
    describeRoute({
      summary: "Get all the domains on a video's whitelist",
      description: "This method returns all the domains on the specified video's whitelist.",
      operationId: 'get_video_privacy_domains',
      tags: ['Videos\\Embed privacy'],
      responses: {
        '200': {
          description: 'The domains were returned.',
          content: {
            'application/vnd.vimeo.domain+json': { schema: resolver(z.array(DomainSchema)) },
          },
        },
        '403': {
          description: 'There are no domains on which the video can be embedded.',
          content: { 'application/vnd.vimeo.domain+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/privacy/domains/:domain',
    describeRoute({
      summary: "Add a domain to a video's whitelist",
      description: "This method adds the specified domain to a video's whitelist.",
      operationId: 'add_video_privacy_domain',
      tags: ['Videos\\Embed privacy'],
      responses: {
        '204': { description: 'The video is now embeddable on the domain.' },
        '403': {
          description: "The video doesn't have a user-defined access list.",
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        domain: z.string().meta({ examples: ['example.com'] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/privacy/domains/:domain',
    describeRoute({
      summary: "Remove a domain from a video's whitelist",
      description: "This method removes the specified domain from a video's whitelist.",
      operationId: 'delete_video_privacy_domain',
      tags: ['Videos\\Embed privacy'],
      responses: {
        '204': { description: 'The domain was removed.' },
        '403': {
          description: "The video's embed privacy setting isn't `whitelist`.",
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
        '404': {
          description: 'No such domain exists.',
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        domain: z.string().meta({ examples: ['example.com'] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/privacy/users',
    describeRoute({
      summary: 'Get all the users who can view a private video',
      description:
        'This method returns all the users who have access to the specified private video.',
      operationId: 'get_video_privacy_users',
      tags: ['Videos\\Viewing privacy'],
      responses: {
        '200': {
          description: 'The users were returned.',
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(z.array(UserSchema)) } },
        },
        '400': {
          description: 'No users can view this private video by default.',
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/privacy/users',
    describeRoute({
      summary: 'Permit a list of users to view a private video',
      description:
        'This method gives multiple users permission to view the specified private video. The body of the request should\nfollow our [batch request format](https://developer.vimeo.com/api/common-formats#working-with-batch-requests): each\nobject must contain a single uri field whose value is the URI of the user who can view the video.',
      operationId: 'add_video_privacy_users',
      tags: ['Videos\\Viewing privacy'],
      responses: {
        '200': {
          description: 'The users can now view the private video.',
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(z.array(UserSchema)) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/privacy/users/:user_id',
    describeRoute({
      summary: 'Permit a specific user to view a private video',
      description:
        'This method gives a single user permission to view the specified private video.',
      operationId: 'add_video_privacy_user',
      tags: ['Videos\\Viewing privacy'],
      responses: {
        '200': {
          description: 'The user can now view the private video.',
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(UserSchema) } },
        },
        '204': { description: 'The user can already view this private video.' },
        '403': {
          description: "The video doesn't have a user-defined access list.",
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/privacy/users/:user_id',
    describeRoute({
      summary: 'Restrict a user from viewing a private video',
      description:
        'This method prevents a user from being able to view the specified private video.',
      operationId: 'delete_video_privacy_user',
      tags: ['Videos\\Viewing privacy'],
      responses: {
        '204': { description: 'The user was disallowed from viewing the private video.' },
        '403': {
          description: "The video isn't set to a user-defined access list.",
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
        '404': {
          description: 'No such user exists.',
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/tags',
    describeRoute({
      summary: 'Get all the tags of a video',
      description: 'This method returns all the tags associated with a video.',
      operationId: 'get_video_tags',
      tags: ['Videos\\Tags'],
      responses: {
        '200': {
          description: 'The tags were returned.',
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(z.array(TagSchema)) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/tags',
    describeRoute({
      summary: 'Add a list of tags to a video',
      description: 'This method adds multiple tags to the specified video.',
      operationId: 'add_video_tags',
      tags: ['Videos\\Tags'],
      responses: {
        '200': {
          description: 'The tags were added.',
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(z.array(TagSchema)) } },
        },
        '400': {
          description:
            "* The request body wasn't supplied.\n* A parameter is invalid.\n* The request body doesn't contain a JSON-encoded list of tags..",
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
        },
        '403': {
          description:
            "* The authenticated user can't add tags to a video.\n* The total number of tags can't exceed 20.",
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'The name of the tag to apply. Specify multiple tag names as a batch request; see [Using Common Formats and Parameters](https://developer.vimeo.com/api/common-formats#working-with-batch-requests) for details.',
            examples: ['awesome'],
          }),
        page: z
          .number()
          .meta({ description: 'The page number of the results to show.', examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({
            description:
              'The number of items to show on each page of results, up to a maximum of 100.',
            examples: [10],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/tags/:word',
    describeRoute({
      summary: 'Check if a tag has been added to a video',
      description: 'This method determines whether a particular tag has been added to a video.',
      operationId: 'check_video_for_tag',
      tags: ['Videos\\Tags'],
      responses: {
        '200': {
          description: 'The tag has been added to the video.',
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(TagSchema) } },
        },
        '400': {
          description: '* A parameter is invalid.\n* The tag is invalid.',
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
        },
        '404': {
          description: 'No such tag exists within the video.',
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
        word: z.string().meta({ examples: ['awesome'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/videos/:video_id/tags/:word',
    describeRoute({
      summary: 'Add a specific tag to a video',
      description: 'This method adds a single tag to the specified video.',
      operationId: 'add_video_tag',
      tags: ['Videos\\Tags'],
      responses: {
        '200': {
          description: 'The tag was added.',
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(TagSchema) } },
        },
        '400': {
          description: '* The tag is invalid.\n* An unsupported parameter was supplied.',
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
        },
        '403': {
          description: "The total number of tags can't exceed 20.",
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
        word: z.string().meta({ examples: ['awesome'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/tags/:word',
    describeRoute({
      summary: 'Remove a tag from a video',
      description: 'This method removes the specified tag from a video.',
      operationId: 'delete_video_tag',
      tags: ['Videos\\Tags'],
      responses: {
        '204': { description: 'The tag was deleted.' },
        '400': {
          description: '* A parameter is invalid.\n* The tag is invalid.',
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
        word: z.string().meta({ examples: ['awesome'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/texttracks',
    describeRoute({
      summary: 'Get all the text tracks of a video',
      description: 'This method returns all the text tracks of the specified video.',
      operationId: 'get_text_tracks',
      tags: ['Videos\\Text tracks'],
      responses: {
        '200': {
          description: 'The text tracks were returned.',
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(z.array(TextTrackSchema)),
            },
          },
        },
        '404': {
          description: 'No such video exists.',
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/texttracks',
    describeRoute({
      summary: 'Add a text track to a video',
      description:
        'This method adds a text track to the specified video. For more information, see [Working with Text Track Uploads](https://developer.vimeo.com/api/upload/texttracks).',
      operationId: 'create_text_track',
      tags: ['Videos\\Text tracks'],
      responses: {
        '201': {
          description: 'The text track was added.',
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(TextTrackSchema) },
          },
        },
        '403': {
          description:
            "* The authenticated user can't add the text track.\n* Error code 2204: The request contains errors.",
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        active: z
          .boolean()
          .meta({
            description:
              'Whether the current text track is the *active text track*, or the one that appears in the player. Only one text track per language and type can be active.',
            examples: [true],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'The language of the text track. For a full list of supported language, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
            examples: ['en-US'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the text track.', examples: ['Commentary'] }),
        type: z
          .enum(['captions', 'chapters', 'descriptions', 'metadata', 'subtitles'])
          .meta({ description: 'The type of the text track.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/texttracks/:texttrack_id',
    describeRoute({
      summary: 'Get a specific text track',
      description: 'This method returns a single text track from the specified video.',
      operationId: 'get_text_track',
      tags: ['Videos\\Text tracks'],
      responses: {
        '200': {
          description: 'The text track was returned.',
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(TextTrackSchema) },
          },
        },
        '403': {
          description:
            "* Error code 3430: The authenticated user doesn't have permission to access the text track.\n* Error code 3431: This text track is disabled.",
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(ErrorSchema) },
          },
        },
        '404': {
          description:
            "* No such video or text track exists.\n* Error code 5014: The specified text track doesn't exist.\n* Error code 5015: The specified text track belongs to a different video.",
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        texttrack_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:video_id/texttracks/:texttrack_id',
    describeRoute({
      summary: 'Delete a text track',
      description: 'This method deletes the specified text track from a video.',
      operationId: 'delete_text_track',
      tags: ['Videos\\Text tracks'],
      responses: {
        '204': { description: 'The text track was deleted.' },
        '403': {
          description:
            "* Error code 3430: The authenticated user doesn't have permission to access the text track.\n* Error code 3431: This text track is disabled.",
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(ErrorSchema) },
          },
        },
        '404': {
          description:
            "* No such video or text track exists.\n* The authenticated user can't delete the text track.\n* Error code 5014: The specified text track doesn't exist.\n* Error code 5015: The specified text track belongs to a different video.",
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['delete'] }],
    }),
    validator(
      'param',
      z.object({
        texttrack_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:video_id/texttracks/:texttrack_id',
    describeRoute({
      summary: 'Edit a text track',
      description: 'This method edits the specified text track.',
      operationId: 'edit_text_track',
      tags: ['Videos\\Text tracks'],
      responses: {
        '200': {
          description: 'The text track was edited.',
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(TextTrackSchema) },
          },
        },
        '403': {
          description:
            "* The authenticated user can't edit the text track.\n* Error code 2204: There are errors in the request.\n* Error code 3430: The authenticated user doesn't have permission to access the text track.\n* Error code 3431: This text track is disabled.",
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description:
            "* No such video or text track exists.\n* Error code 5014: The specified text track doesn't exist.\n* Error code 5015: The specified text track belongs to a different video.",
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      z.object({
        texttrack_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        active: z
          .boolean()
          .meta({
            description:
              'Whether the current text track is the active text track, or the one that appears in the player. Only one text track per language and per type can be active.',
            examples: [true],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'The language of the text track. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
            examples: ['en-US'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the text track.', examples: ['Commentary'] })
          .exactOptional(),
        type: z
          .enum(['captions', 'chapters', 'descriptions', 'metadata', 'subtitles'])
          .meta({ description: 'The type of the text track.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/timelinethumbnails',
    describeRoute({
      summary: 'Add a new timeline event thumbnail to a video',
      description: 'This method adds a timeline event thumbnail to the specified video.',
      operationId: 'create_video_custom_logo',
      tags: ['Embed Presets\\Videos'],
      responses: {
        '201': {
          description: 'The timeline event thumbnail was created.',
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
        '403': {
          description: "The authenticated user can't upload pictures to another user's video.",
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
        '404': {
          description: 'No such video exists.',
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/timelinethumbnails/:thumbnail_id',
    describeRoute({
      summary: 'Get a timeline event thumbnail',
      description:
        'This method returns a single timeline event thumbnail that belongs to the specified video.',
      operationId: 'get_video_custom_logo',
      tags: ['Embed Presets\\Videos'],
      responses: {
        '200': {
          description: 'The timeline event thumbnail was returned.',
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
        },
        '403': {
          description: "The authenticated user can't view this timeline event thumbnail.",
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        thumbnail_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/versions',
    describeRoute({
      summary: 'Add a version to a video',
      description: 'This method adds a version to the specified video.',
      operationId: 'create_video_version',
      tags: ['Videos\\Versions'],
      responses: {
        '201': {
          description: 'The version was added.',
          content: {
            'application/vnd.vimeo.video.version+json': { schema: resolver(VideoVersionsSchema) },
          },
        },
        '400': {
          description: 'Error code 2204: The request input contains invalid versions data.',
          content: {
            'application/vnd.vimeo.video.version+json': { schema: resolver(ErrorSchema) },
          },
        },
        '403': {
          description: "Error code 3427: The authenticated user can't edit the video.",
          content: {
            'application/vnd.vimeo.video.version+json': { schema: resolver(ErrorSchema) },
          },
        },
        '404': {
          description:
            "* Error code 5011: An upload isn't associated with this version.\n* Error code 5012: A video isn't associated with this upload.\n* Error code 5013: The endpoint isn't available, because the specified version of the API is less than 3.4 and **upload.approach** isn't `tus`.",
          content: {
            'application/vnd.vimeo.video.version+json': { schema: resolver(ErrorSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'json',
      z.object({
        file_name: z
          .string()
          .meta({ description: 'The name of the version', examples: ['untitled.mp4'] }),
        upload: z.object({
          approach: z
            .enum(['post', 'pull', 'streaming', 'tus'])
            .meta({ description: 'The approach by which to upload the version.' }),
          link: z
            .string()
            .meta({
              description:
                'When **upload.approach** is `pull`, the public URL from which to download the version. This URL must be valid for at least 24 hours.',
              examples: ['https://example.com'],
            })
            .exactOptional(),
          redirect_url: z
            .string()
            .meta({
              description: "When **upload.approach** is `post`, the app's redirect URL.",
              examples: ['https://example.com'],
            })
            .exactOptional(),
          size: z
            .string()
            .meta({ description: 'The upload size of the version.', examples: ['13623861'] })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/videos',
    describeRoute({
      summary: 'Get all the related videos of a video',
      description: 'This method returns all the related videos of a particular video.',
      operationId: 'get_related_videos',
      tags: ['Videos\\Recommendations'],
      responses: {
        '200': {
          description: 'The related videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': { schema: resolver(z.array(VideoSchema)) },
          },
        },
        '400': {
          description: "The value of **filter** isn't `related`.",
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        video_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [258684937] }),
      }),
    ),
    validator(
      'query',
      z.object({
        filter: z.literal('related').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
