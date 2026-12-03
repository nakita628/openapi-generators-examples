import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const videosHandler = new Hono()
  .get(
    '/videos',
    describeRoute({
      operationId: 'search_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': { schema: resolver(z.array(VideoSchema)) },
          },
          description: 'The search results were returned.',
        },
        '400': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(ErrorSchema) } },
          description:
            '* Error code 2101: Either the `uris` or `links` parameter has filtering or sorting arguments.\n* Error code 2204: There is a problem with the batch request.',
        },
        '503': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
          description:
            '* Search is disabled.\n* Error code 7300: There was an internal search error.',
        },
      },
      summary: 'Search for videos',
      tags: ['Videos\\Essentials'],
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
      operationId: 'get_video',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(VideoSchema) } },
          description: 'The video was returned.',
        },
        '404': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such video exists.',
        },
      },
      summary: 'Get a specific video',
      tags: ['Videos\\Essentials'],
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
      operationId: 'delete_video',
      responses: {
        '204': { description: 'The video was deleted.' },
        '403': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: "The authenticated user doesn't own the video and can't delete it.",
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a video',
      tags: ['Videos\\Essentials'],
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
      operationId: 'edit_video',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(VideoSchema) } },
          description: 'The video was edited.',
        },
        '400': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'A parameter is invalid.',
        },
        '403': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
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
              'A list of values describing the content in this video. You can find the full list in the [`/contentratings`](https://developer.vimeo.com/api/endpoints/videos#GET/contentratings) endpoint.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The new description of the video.',
            examples: ['A celebration of 10 years of Staff Picks.'],
          })
          .exactOptional(),
        embed: z
          .object({
            buttons: z
              .object({
                embed: z
                  .boolean()
                  .meta({ description: 'Show or hide the Embed button.', examples: ['true'] })
                  .exactOptional(),
                fullscreen: z
                  .boolean()
                  .meta({ description: 'Show or hide the Fullscreen button.', examples: ['true'] })
                  .exactOptional(),
                hd: z
                  .boolean()
                  .meta({ description: 'Show or hide the HD button.', examples: ['true'] })
                  .exactOptional(),
                like: z
                  .boolean()
                  .meta({ description: 'Show or hide the Like button.', examples: ['true'] })
                  .exactOptional(),
                scaling: z
                  .boolean()
                  .meta({
                    description: 'Show or hide the Scaling button (shown only in Fullscreen mode).',
                    examples: ['true'],
                  })
                  .exactOptional(),
                share: z
                  .boolean()
                  .meta({ description: 'Show or hide the Share button.', examples: ['true'] })
                  .exactOptional(),
                watchlater: z
                  .boolean()
                  .meta({ description: 'Show or hide the Watch Later button.', examples: ['true'] })
                  .exactOptional(),
              })
              .exactOptional(),
            color: z
              .string()
              .meta({ description: 'The main color of the embed player.', examples: ['#1ab7ea'] })
              .exactOptional(),
            logos: z
              .object({
                custom: z
                  .object({
                    active: z
                      .boolean()
                      .meta({ description: 'Show or hide your custom logo.', examples: ['true'] })
                      .exactOptional(),
                    link: z
                      .string()
                      .meta({
                        description: 'The URL that loads when the user clicks your custom logo.',
                        examples: ['https://example.com'],
                      })
                      .exactOptional(),
                    sticky: z
                      .boolean()
                      .meta({
                        description:
                          'Whether always to show the custom logo or to hide it after time with the rest of the UI.',
                        examples: ['true'],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                vimeo: z
                  .boolean()
                  .meta({ description: 'Show or hide the Vimeo logo.', examples: ['true'] })
                  .exactOptional(),
              })
              .exactOptional(),
            playbar: z
              .boolean()
              .meta({ description: 'Show or hide the playbar.', examples: ['true'] })
              .exactOptional(),
            title: z
              .object({
                name: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'Show or hide the video title, or enable the user to determine whether the video title appears.',
                  })
                  .exactOptional(),
                owner: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'Show or hide the owner information, or enable the user to determine whether the owner information appears.',
                  })
                  .exactOptional(),
                portrait: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'Show or hide the owner portrait, or enable the user to determine whether the owner portrait appears.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            volume: z
              .boolean()
              .meta({ description: 'Show or hide the volume selector.', examples: ['true'] })
              .exactOptional(),
          })
          .exactOptional(),
        license: z
          .enum(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0'])
          .meta({ description: 'The Creative Commons license.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              "The video's default language. For a full list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.",
            examples: ['en-US'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The new title for the video.',
            examples: ['Celebrating 10 Years of Staff Picks'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password. When you set `privacy.view` to `password`, you must provide the password as an additional parameter.',
            examples: ['hunter1'],
          })
          .exactOptional(),
        privacy: z
          .object({
            add: z
              .boolean()
              .meta({
                description: 'Whether a user can add the video to an album, channel, or group.',
                examples: ['true'],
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
                  'Whether a user can download the video. Not available to users with a Basic membership.',
                examples: ['true'],
              })
              .exactOptional(),
            embed: z
              .enum(['private', 'public', 'whitelist'])
              .meta({
                description:
                  "The video's new embed settings. The `whitelist` value enables you to define all valid embed domains. See our [documentation](https://developer.vimeo.com/api/endpoints/videos#/{video_id}/privacy/domains) for details on adding and removing domains.",
              })
              .exactOptional(),
            view: z
              .enum(['anybody', 'contacts', 'disable', 'nobody', 'password', 'unlisted', 'users'])
              .meta({
                description:
                  "The video's new privacy setting. When privacy is `users`, `application/json` is the only valid content type. Basic users can't set privacy to `unlisted`.",
              })
              .exactOptional(),
          })
          .exactOptional(),
        ratings: z
          .object({
            mpaa: z
              .object({
                reason: z
                  .enum(['at', 'bn', 'n', 'sl', 'ss', 'v'])
                  .meta({
                    description:
                      "The reason for the video's MPAA rating.\n\nOption descriptions:\n * `at` - Adult themes\n * `bn` - Brief nudity\n * `n` - Nudity\n * `sl` - Strong language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            tv: z
              .object({
                reason: z
                  .enum(['d', 'fv', 'l', 'ss', 'v'])
                  .meta({
                    description:
                      "The reason for the video's TV rating.\n\nOption descriptions:\n * `d` - Suggestive dialogue\n * `fv` - Fantasy violence\n * `l` - Language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        review_page: z
          .object({
            active: z
              .boolean()
              .meta({ description: 'Enable or disable video review.', examples: ['true'] })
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
                      description: 'The timeline pitch. This value must be between -90 and 90.',
                      examples: [70],
                    }),
                  roll: z.number().meta({ description: 'The timeline roll.' }).exactOptional(),
                  time_code: z
                    .number()
                    .meta({ description: 'The 360 director timeline time code.', examples: [5] }),
                  yaw: z
                    .number()
                    .meta({
                      description: 'The timeline yaw. This value must be between 0 and 360.',
                      examples: [125],
                    }),
                }),
              )
              .meta({ description: 'The 360 director timeline.' })
              .exactOptional(),
            field_of_view: z
              .number()
              .meta({
                description: 'The 360 field of view: default 50, minimum 30, maximum 90.',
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
    '/videos/:video_id/available_channels',
    describeRoute({
      operationId: 'get_available_video_channels',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.channel+json': { schema: resolver(z.array(ChannelSchema)) },
          },
          description: 'The channels were returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.channel+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "The authenticated user can't add or remove this video from any channel.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.channel+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "The authenticated user can't moderate channels.",
        },
      },
      summary: 'Get all the channels to which a user can add or remove a specific video',
      tags: ['Channels\\Videos'],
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
      operationId: 'get_video_categories',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.category+json': { schema: resolver(z.array(CategorySchema)) },
          },
          description: 'The categories were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.category+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such video exists.',
        },
      },
      summary: 'Get all the categories to which a video belongs',
      tags: ['Categories\\Videos'],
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
      description:
        'With this method, you can suggest up to two categories and one subcategory for a video. Vimeo makes the final determination about whether the video\nbelongs in these categories.',
      operationId: 'suggest_video_category',
      responses: {
        '201': {
          content: { 'application/vnd.vimeo.category+json': { schema: resolver(CategorySchema) } },
          description: 'The categories were suggested.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.category+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "You don't own this video.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.category+json': { schema: resolver(LegacyErrorSchema) },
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
      operationId: 'get_comments',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.comment+json': { schema: resolver(z.array(CommentSchema)) },
          },
          description: 'The comments were returned.',
        },
      },
      summary: 'Get all the comments on a video',
      tags: ['Videos\\Comments'],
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
      operationId: 'create_comment',
      responses: {
        '201': {
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(CommentSchema) } },
          description: 'The comment was added.',
        },
        '400': {
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
          description: 'Error code 2207: The comment text is missing.',
        },
        '401': {
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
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
      operationId: 'get_comment',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(CommentSchema) } },
          description: 'The comment was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.comment+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such video or comment exists.',
        },
      },
      summary: 'Get a specific video comment',
      tags: ['Videos\\Comments'],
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
      operationId: 'delete_comment',
      responses: {
        '204': { description: 'The comment was deleted.' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            "Error code 3415: The authenticated user didn't write this comment and can't delete it.",
        },
        '404': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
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
      operationId: 'edit_comment',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(CommentSchema) } },
          description: 'The comment was edited.',
        },
        '400': {
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
          description: 'Error code 2207: The comment text is missing.',
        },
        '403': {
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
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
          .meta({ description: 'The next text of the comment.', examples: ['I love this!'] }),
      }),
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
            'application/vnd.vimeo.comment+json': { schema: resolver(z.array(CommentSchema)) },
          },
          description: 'The replies were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.comment+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such video or comment exists.',
        },
      },
      summary: 'Get all the replies to a video comment',
      tags: ['Videos\\Comments'],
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
      operationId: 'create_comment_reply',
      responses: {
        '201': {
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(CommentSchema) } },
          description: 'The reply was added.',
        },
        '400': {
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
          description: 'Error code 2207: The comment text is missing.',
        },
        '403': {
          content: { 'application/vnd.vimeo.comment+json': { schema: resolver(ErrorSchema) } },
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
      operationId: 'get_video_credits',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.credit+json': { schema: resolver(z.array(CreditSchema)) },
          },
          description: 'The users were returned.',
        },
      },
      summary: 'Get all the credited users in a video',
      tags: ['Videos\\Credits'],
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
      operationId: 'add_video_credit',
      responses: {
        '201': {
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(CreditSchema) } },
          description: 'The credit was added.',
        },
        '400': {
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(LegacyErrorSchema) } },
          description:
            '* The credit was added.\n* A parameter is invalid.\n* The authenticated user has an unverified email address.\n* There is a user block between the video owner and the person receiving credit.',
        },
        '403': {
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(LegacyErrorSchema) } },
          description: "The authenticated user doesn't own the video.",
        },
      },
      summary: 'Credit a user in a video',
      tags: ['Videos\\Credits'],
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
            description: 'The URI of the Vimeo user who should be given credit in this video.',
            examples: ['/users/152184'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/credits/:credit_id',
    describeRoute({
      operationId: 'get_video_credit',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(CreditSchema) } },
          description: 'The credit was returned.',
        },
        '404': {
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such video or credit exists.',
        },
      },
      summary: 'Get a specific credited user in a video',
      tags: ['Videos\\Credits'],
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
      operationId: 'delete_video_credit',
      responses: {
        '204': { description: 'The credit was deleted.' },
        '400': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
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
      operationId: 'edit_video_credit',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(CreditSchema) } },
          description: 'The credit was edited.',
        },
        '400': {
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'A parameter is invalid.',
        },
        '404': {
          content: { 'application/vnd.vimeo.credit+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such video or credit exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a credit for a user in a video',
      tags: ['Videos\\Credits'],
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
          .meta({ description: 'The name of the person being credited.', examples: ['Sam Doe'] })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The role of the person being credited.', examples: ['Producer'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/likes',
    describeRoute({
      operationId: 'get_video_likes',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(z.array(UserSchema)) } },
          description: 'The users were returned.',
        },
      },
      summary: 'Get all the users who have liked a video',
      tags: ['Likes\\Essentials'],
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
      operationId: 'get_video_thumbnails',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(z.array(PictureSchema)) },
          },
          description: 'The thumbnails were returned.',
        },
      },
      summary: 'Get all the thumbnails of a video',
      tags: ['Videos\\Thumbnails'],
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
      operationId: 'create_video_thumbnail',
      responses: {
        '201': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'The thumbnail was created.',
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a video thumbnail',
      tags: ['Videos\\Thumbnails'],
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
              'Whether the image created by the `time` field should be the default thumbnail for the video.',
            examples: ['true'],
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
      operationId: 'get_video_thumbnail',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'The thumbnail was returned.',
        },
      },
      summary: 'Get a video thumbnail',
      tags: ['Videos\\Thumbnails'],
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
      operationId: 'delete_video_thumbnail',
      responses: { '204': { description: 'The thumbnail was deleted.' } },
      security: [{ oauth2: ['edit'] }],
      summary: 'Delete a video thumbnail',
      tags: ['Videos\\Thumbnails'],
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
      operationId: 'edit_video_thumbnail',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'The thumbnail was edited.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a video thumbnail',
      tags: ['Videos\\Thumbnails'],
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
          .meta({ description: 'Whether this thumbnail is the default.', examples: ['true'] })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such video or embed preset exists.',
        },
      },
      summary: 'Check if an embed preset has been added to a video',
      tags: ['Embed Presets\\Videos'],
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
      operationId: 'add_video_embed_preset',
      responses: { '204': { description: 'The embed preset was assigned.' } },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add an embed preset to a video',
      tags: ['Embed Presets\\Videos'],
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
      operationId: 'delete_video_embed_preset',
      responses: {
        '204': { description: 'The embed preset was unassigned.' },
        '404': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such video or embed preset exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove an embed preset from a video',
      tags: ['Embed Presets\\Videos'],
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
      operationId: 'get_video_privacy_domains',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.domain+json': { schema: resolver(z.array(DomainSchema)) },
          },
          description: 'The domains were returned.',
        },
        '403': {
          content: { 'application/vnd.vimeo.domain+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'There are no domains on which the video can be embedded.',
        },
      },
      summary: 'Get all the domains on which a video can be embedded',
      tags: ['Videos\\Embed Privacy'],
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
      description:
        'If domain privacy is enabled for this video, this method permits the video to be embedded on the specified domain.',
      operationId: 'add_video_privacy_domain',
      responses: {
        '204': { description: 'The video is now embeddable on the domain.' },
        '403': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: "The video doesn't have a user-defined access list.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Permit a video to be embedded on a domain',
      tags: ['Videos\\Embed Privacy'],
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
      operationId: 'delete_video_privacy_domain',
      responses: {
        '204': { description: 'The video was disallowed from being embedded on the domain.' },
        '403': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: "The video isn't set to a user-defined access list.",
        },
        '404': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such domain exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Restrict a video from being embedded on a domain',
      tags: ['Videos\\Embed Privacy'],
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
      operationId: 'get_video_privacy_users',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(z.array(UserSchema)) } },
          description: 'The users were returned.',
        },
        '400': {
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No users can view the private video.',
        },
      },
      summary: "Get all the users who can view a user's private videos by default",
      tags: ['Videos\\Viewing Privacy'],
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
      description:
        'The body of this request should follow our\n[batch request format](https://developer.vimeo.com/api/common-formats#batch-requests). Each object must contain\na single `URI` field, and the value of this field must be the URI of the user who can view this video.',
      operationId: 'add_video_privacy_users',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(z.array(UserSchema)) } },
          description: 'The users can now view the private video.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Permit a list of users to view a private video',
      tags: ['Videos\\Viewing Privacy'],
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
      operationId: 'add_video_privacy_user',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(UserSchema) } },
          description: 'The user can now view the private video.',
        },
        '204': { description: 'The user can already view this private video.' },
        '403': {
          content: { 'application/vnd.vimeo.user+json': { schema: resolver(LegacyErrorSchema) } },
          description: "The video doesn't have a user-defined access list.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Permit a specific user to view a private video',
      tags: ['Videos\\Viewing Privacy'],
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
      operationId: 'delete_video_privacy_user',
      responses: {
        '204': { description: 'The user was disallowed from viewing the private video.' },
        '403': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: "The video isn't set to a user-defined access list.",
        },
        '404': {
          content: { 'application/json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such user exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Restrict a user from viewing a private video',
      tags: ['Videos\\Viewing Privacy'],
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
      operationId: 'get_video_tags',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(z.array(TagSchema)) } },
          description: 'The tags were returned.',
        },
      },
      summary: 'Get all the tags of a video',
      tags: ['Videos\\Tags'],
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
      operationId: 'add_video_tags',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(z.array(TagSchema)) } },
          description: 'The tags that were added.',
        },
        '400': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
          description:
            "* The request body wasn't supplied.\n* A parameter is invalid.\n* The request body isn't a JSON-encoded list of tags.",
        },
        '403': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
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
              'The name of the tag to apply. See our documentation on [batch requests](https://developer.vimeo.com/api/common-formats#batch-requests) for more information.',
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
      operationId: 'check_video_for_tag',
      responses: {
        '204': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(TagSchema) } },
          description: 'The tag has been added.',
        },
        '400': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
          description: '* A parameter is invalid.\n* The tag is invalid.',
        },
        '404': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'No such tag exists within the video.',
        },
      },
      summary: 'Check if a tag has been added to a video',
      tags: ['Videos\\Tags'],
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
      operationId: 'add_video_tag',
      responses: {
        '204': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(TagSchema) } },
          description: 'The tag was added.',
        },
        '400': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
          description: '* The tag is invalid.\n* An unsupported parameter was supplied.',
        },
        '403': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
          description: 'The number of tags on the video would exceed 20.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a specific tag to a video',
      tags: ['Videos\\Tags'],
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
      operationId: 'delete_video_tag',
      responses: {
        '204': { description: 'The tag was deleted.' },
        '400': {
          content: { 'application/vnd.vimeo.tag+json': { schema: resolver(LegacyErrorSchema) } },
          description: '* A parameter is invalid.\n* The tag is invalid.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a tag from a video',
      tags: ['Videos\\Tags'],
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
      operationId: 'get_text_tracks',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(z.array(TextTrackSchema)),
            },
          },
          description: 'The text tracks were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: 'No such video exists.',
        },
      },
      summary: 'Get all the text tracks of a video',
      tags: ['Videos\\Text Tracks'],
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
      description:
        'For additional information, see our [text track upload guide](https://developer.vimeo.com/api/upload/texttracks).',
      operationId: 'create_text_track',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(TextTrackSchema) },
          },
          description: 'The text track was added.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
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
              'Active text tracks appear in the player and are visible to other users. Only one text track per language can be active.',
            examples: ['true'],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'The language of the text track. For a complete list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.',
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
      operationId: 'get_text_track',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(TextTrackSchema) },
          },
          description: 'The text track was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(ErrorSchema) },
          },
          description:
            "* Error code 3430: You don't have permission to access this text track.\n* Error code 3431: This text track is disabled.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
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
      operationId: 'delete_text_track',
      responses: {
        '204': { description: 'The text track was deleted.' },
        '403': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(ErrorSchema) },
          },
          description:
            "* Error code 3430: You don't have permission to access this text track.\n* Error code 3431: This text track is disabled.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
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
      operationId: 'edit_text_track',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(TextTrackSchema) },
          },
          description: 'The text track was edited.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
          },
          description:
            "* The authenticated user can't edit the text track.\n* Error code 2204: There are errors in the request.\n* Error code 3430: You don't have permission to access this text track.\n* Error code 3431: This text track is disabled.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': { schema: resolver(LegacyErrorSchema) },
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
              'Whether the text track is active, meaning that it appears in the player. Only one text track per language, and type, can be active.',
            examples: ['true'],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'The language of the text track. For a full list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.',
            examples: ['en-US'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the text track.', examples: ['Commentary'] })
          .exactOptional(),
        type: z
          .enum(['captions', 'chapters', 'descriptions', 'metadata', 'subtitles'])
          .meta({ description: 'The text track type.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:video_id/timelinethumbnails',
    describeRoute({
      operationId: 'create_video_custom_logo',
      responses: {
        '201': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'Standard request.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "If the user is attempting to upload pictures for another user's videos.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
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
      operationId: 'get_video_custom_logo',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.picture+json': { schema: resolver(PictureSchema) } },
          description: 'The custom logo was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': { schema: resolver(LegacyErrorSchema) },
          },
          description: "If the user isn't permitted to view this custom logo.",
        },
      },
      summary: 'Get a custom video logo',
      tags: ['Embed Presets\\Videos'],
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
      operationId: 'create_video_version',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.video.version+json': { schema: resolver(VideoVersionsSchema) },
          },
          description: 'Standard request.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.video.version+json': { schema: resolver(ErrorSchema) },
          },
          description:
            '* Error code 2204: If the request input contains invalid upload data.\n* Error code 2204: If the request input contains invalid versions data.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video.version+json': { schema: resolver(ErrorSchema) },
          },
          description: "Error code 3427: If a user isn't permitted to edit the video",
        },
        '404': {
          content: {
            'application/vnd.vimeo.video.version+json': { schema: resolver(ErrorSchema) },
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
            .meta({ description: 'Upload approach' }),
          link: z
            .string()
            .meta({
              description:
                'If your upload approach is pull, Vimeo will download the video hosted at this public URL. This URL must be valid for at least 24 hours.',
              examples: ['https://example.com'],
            })
            .exactOptional(),
          redirect_url: z
            .string()
            .meta({
              description: "The app's redirect URL. Use this parameter when `approach` is `post`.",
              examples: ['https://example.com'],
            })
            .exactOptional(),
          size: z
            .string()
            .meta({ description: 'Upload size', examples: ['13623861'] })
            .exactOptional(),
        }),
      }),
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
            'application/vnd.vimeo.video+json': { schema: resolver(z.array(VideoSchema)) },
          },
          description: 'The related videos were returned.',
        },
        '400': {
          content: { 'application/vnd.vimeo.video+json': { schema: resolver(LegacyErrorSchema) } },
          description: "The value of `filter` isn' `related`.",
        },
      },
      summary: 'Get all the related videos of a video',
      tags: ['Videos\\Recommendations'],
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
