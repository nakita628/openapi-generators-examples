import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const videosHandler = new Hono()
  .get(
    '/videos',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      z.object({
        text: z.string().meta({ description: 'The new comment text.', examples: ['I love this!'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:video_id/comments/:comment_id/replies',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
