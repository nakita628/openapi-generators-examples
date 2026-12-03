import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .get(
    '/users',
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
        sort: z.enum(['alphabetical', 'date', 'followers', 'relevant', 'videos']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id',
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        bio: z
          .string()
          .meta({
            description: "The user's bio.",
            examples: ['This is where you will find videos and news updates from the staff'],
          })
          .exactOptional(),
        content_filter: z
          .array(z.string())
          .meta({
            description:
              "A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. You must provide a comma-separated list if you're using a query string or an array if you're using JSON.",
          })
          .exactOptional(),
        link: z
          .string()
          .meta({ description: "The user's custom Vimeo URL.", examples: ['staff'] })
          .exactOptional(),
        location: z
          .string()
          .meta({ description: "The user's location.", examples: ['New York City'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: "The user's display name.", examples: ['Vimeo Staff'] })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The default password for all future videos that this user uploads. To use this field, the **videos.privacy.view** field must be `password`.',
            examples: ['hunter1'],
          })
          .exactOptional(),
        videos: z
          .object({
            privacy: z
              .object({
                add: z
                  .boolean()
                  .meta({
                    description:
                      'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos that this user uploads.',
                    examples: [true],
                  })
                  .exactOptional(),
                comments: z
                  .enum(['anybody', 'contacts', 'nobody'])
                  .meta({
                    description:
                      'Who can comment on the video. This value becomes the default comment setting for all future videos that this user uploads.',
                  })
                  .exactOptional(),
                download: z
                  .boolean()
                  .meta({
                    description:
                      'Whether a user can download the video. This value becomes the default download setting for all future videos that this user uploads.',
                    examples: [true],
                  })
                  .exactOptional(),
                embed: z
                  .enum(['private', 'public', 'whitelist'])
                  .meta({
                    description:
                      'The privacy for embedded videos. The whitelist value enables you to define all valid embeddable domains. See our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for details on adding and removing domains.',
                  })
                  .exactOptional(),
                view: z
                  .enum([
                    'anybody',
                    'contacts',
                    'disable',
                    'nobody',
                    'password',
                    'unlisted',
                    'users',
                  ])
                  .meta({
                    description:
                      'Who can view the video. This value becomes the default view setting for all future videos that this user uploads.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums',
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
        sort: z.enum(['alphabetical', 'date', 'duration', 'videos']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/albums',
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        brand_color: z
          .string()
          .meta({
            description: 'The hexadecimal code for the color of the player buttons.',
            examples: ['ff66ee'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the album.',
            examples: ['Vimeo holiday videos!'],
          })
          .exactOptional(),
        hide_nav: z
          .boolean()
          .meta({
            description: 'Whether to hide Vimeo navigation when displaying the album.',
            examples: [true],
          })
          .exactOptional(),
        layout: z
          .enum(['grid', 'player'])
          .meta({ description: 'The type of layout for presenting the album.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the album.', examples: ['Vimeo Holiday Videos!'] }),
        password: z
          .string()
          .meta({
            description: "The album's password. Required only if **privacy** is `password`.",
            examples: ['hunter1'],
          })
          .exactOptional(),
        privacy: z
          .enum(['anybody', 'embed_only', 'password'])
          .meta({ description: 'The privacy level of the album.' })
          .exactOptional(),
        review_mode: z
          .boolean()
          .meta({
            description: 'Whether album videos should use the review mode URL.',
            examples: [true],
          })
          .exactOptional(),
        sort: z
          .enum([
            'added_first',
            'added_last',
            'alphabetical',
            'arranged',
            'comments',
            'likes',
            'newest',
            'oldest',
            'plays',
          ])
          .meta({ description: "The default sort order of the album's videos." })
          .exactOptional(),
        theme: z
          .enum(['dark', 'standard'])
          .meta({ description: 'The color theme of the album.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/albums/:album_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/albums/:album_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        brand_color: z
          .string()
          .meta({
            description: 'The hexadecimal code for the color of the player buttons.',
            examples: ['ff66ee'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the album.',
            examples: ['Vimeo holiday videos!'],
          })
          .exactOptional(),
        domain: z
          .string()
          .nullable()
          .meta({
            description: 'The custom domain a user has selected for their album.',
            examples: ['mycustomdomain.com'],
          })
          .exactOptional(),
        hide_nav: z
          .boolean()
          .meta({
            description: 'Whether to hide Vimeo navigation when displaying the album.',
            examples: [true],
          })
          .exactOptional(),
        layout: z
          .enum(['grid', 'player'])
          .meta({ description: 'The type of layout for presenting the album.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the album.', examples: ['Vimeo Holiday Videos!'] })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description: "The album's password. Required only if **privacy** is `password`.",
            examples: ['hunter1'],
          })
          .exactOptional(),
        privacy: z
          .enum(['anybody', 'embed_only', 'password'])
          .meta({ description: 'The privacy level of the album.' })
          .exactOptional(),
        review_mode: z
          .boolean()
          .meta({
            description: 'Whether album videos should use the review mode URL.',
            examples: [true],
          })
          .exactOptional(),
        sort: z
          .enum([
            'added_first',
            'added_last',
            'alphabetical',
            'arranged',
            'comments',
            'likes',
            'newest',
            'oldest',
            'plays',
          ])
          .meta({ description: "The default sort order of the album's videos." })
          .exactOptional(),
        theme: z
          .enum(['dark', 'standard'])
          .meta({ description: 'The color theme of the album.' })
          .exactOptional(),
        url: z
          .string()
          .nullable()
          .meta({
            description: 'The custom Vimeo URL a user has selected for their album.',
            examples: ['my-custom-url'],
          })
          .exactOptional(),
        use_custom_domain: z
          .boolean()
          .meta({
            description: 'Whether the user has opted in to use a custom domain for their album.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/custom_thumbnails',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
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
    '/users/:user_id/albums/:album_id/custom_thumbnails',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        thumbnail_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        thumbnail_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        thumbnail_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        active: z
          .boolean()
          .meta({
            description: 'Whether to make this the active album thumbnail.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/logos',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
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
    '/users/:user_id/albums/:album_id/logos',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/logos/:logo_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        logo_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/albums/:album_id/logos/:logo_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        logo_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/albums/:album_id/logos/:logo_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        logo_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        active: z
          .boolean()
          .meta({ description: 'Whether to make this the active album logo.', examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/videos',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        containing_uri: z
          .string()
          .meta({ examples: ['/videos/258684937'] })
          .exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('embeddable').exactOptional(),
        filter_embeddable: z
          .stringbool()
          .meta({ examples: [true] })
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
        password: z
          .string()
          .meta({ examples: ['hunter1'] })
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
        sort: z
          .enum([
            'alphabetical',
            'comments',
            'date',
            'default',
            'duration',
            'likes',
            'manual',
            'modified_time',
            'plays',
          ])
          .exactOptional(),
        weak_search: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/albums/:album_id/videos',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        videos: z
          .string()
          .meta({
            description: 'A comma-separated list of video URIs.',
            examples: ['/videos/258684937,/videos/273576296'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/videos/:video_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3706071] }),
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
          .meta({ examples: [196367152] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        password: z
          .string()
          .meta({ examples: ['hunter1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/albums/:album_id/videos/:video_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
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
          .meta({ examples: [196367152] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/albums/:album_id/videos/:video_id',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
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
          .meta({ examples: [196367152] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/albums/:album_id/videos/:video_id/set_album_thumbnail',
    sValidator(
      'param',
      z.object({
        album_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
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
          .meta({ examples: [196367152] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        time_code: z
          .number()
          .meta({
            description: 'The video frame time in seconds to use as the album thumbnail.',
            examples: [300],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/appearances',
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
      }),
    ),
    sValidator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('embeddable').exactOptional(),
        filter_embeddable: z
          .stringbool()
          .meta({ examples: [true] })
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
        sort: z
          .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/categories',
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
        sort: z.enum(['alphabetical', 'date', 'name']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/categories/:category',
    sValidator(
      'param',
      z.object({
        category: z.string().meta({ examples: ['animation'] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/categories/:category',
    sValidator(
      'param',
      z.object({
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/categories/:category',
    sValidator(
      'param',
      z.object({
        category: z.string().meta({ examples: ['animation'] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/channels',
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
      }),
    ),
    sValidator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('moderated').exactOptional(),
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
        sort: z.enum(['alphabetical', 'date', 'followers', 'videos']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/channels/:channel_id',
    sValidator(
      'param',
      z.object({
        channel_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [927] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/channels/:channel_id',
    sValidator(
      'param',
      z.object({
        channel_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [927] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/channels/:channel_id',
    sValidator(
      'param',
      z.object({
        channel_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [927] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/customlogos',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/customlogos',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/customlogos/:logo_id',
    sValidator(
      'param',
      z.object({
        logo_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/feed',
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
      }),
    ),
    sValidator(
      'query',
      z.object({
        offset: z
          .string()
          .meta({ examples: ['280'] })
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
        type: z
          .enum([
            'appears',
            'category_featured',
            'channel',
            'facebook_feed',
            'following',
            'group',
            'likes',
            'ondemand_publish',
            'share',
            'tagged_with',
            'twitter_timeline',
            'uploads',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/followers',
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
  .get(
    '/users/:user_id/following',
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
      }),
    ),
    sValidator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('online').exactOptional(),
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
    '/users/:user_id/following',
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        users: z
          .array(z.string())
          .meta({ description: 'An array of user IDs for the authenticated user to follow.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/following/:follow_user_id',
    sValidator(
      'param',
      z.object({
        follow_user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3766357] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/following/:follow_user_id',
    sValidator(
      'param',
      z.object({
        follow_user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3766357] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/following/:follow_user_id',
    sValidator(
      'param',
      z.object({
        follow_user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [3766357] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/groups',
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
      }),
    ),
    sValidator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('moderated').exactOptional(),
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
        sort: z.enum(['alphabetical', 'date', 'members', 'videos']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/groups/:group_id',
    sValidator(
      'param',
      z.object({
        group_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1108] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/groups/:group_id',
    sValidator(
      'param',
      z.object({
        group_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1108] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/groups/:group_id',
    sValidator(
      'param',
      z.object({
        group_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1108] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/likes',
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
      }),
    ),
    sValidator(
      'query',
      z.object({
        filter: z.literal('embeddable').exactOptional(),
        filter_embeddable: z
          .stringbool()
          .meta({ examples: [true] })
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
        sort: z
          .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/likes/:video_id',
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
  .put(
    '/users/:user_id/likes/:video_id',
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
    '/users/:user_id/likes/:video_id',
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
    '/users/:user_id/ondemand/pages',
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
      }),
    ),
    sValidator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.enum(['film', 'series']).exactOptional(),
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
        sort: z
          .enum([
            'added',
            'alphabetical',
            'date',
            'modified_time',
            'name',
            'publish.time',
            'rating',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/ondemand/pages',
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        accepted_currencies: z
          .enum([
            'AUD',
            'CAD',
            'CHF',
            'DKK',
            'EUR',
            'GBP',
            'JPY',
            'KRW',
            'NOK',
            'PLN',
            'SEK',
            'USD',
          ])
          .meta({
            description:
              'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
          })
          .exactOptional(),
        buy: z
          .object({
            active: z
              .boolean()
              .meta({
                description:
                  'Whether the Buy action is active. *Required if `rent.active` is false.',
                examples: [true],
              })
              .exactOptional(),
            download: z
              .boolean()
              .meta({
                description:
                  'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
                examples: [true],
              })
              .exactOptional(),
            price: z
              .object({
                AUD: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in AUD.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                CAD: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in CAD.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                CHF: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in CHF.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                DKK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in DKK.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                EUR: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in EUR.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                GBP: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in GBP.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                JPY: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in JPY.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                KRW: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in KRW.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                NOK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in NOK.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                PLN: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in PLN.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                SEK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in SEK.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                USD: z
                  .number()
                  .meta({
                    description:
                      'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                    examples: [2.99],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        content_rating: z
          .enum(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence'])
          .meta({
            description:
              'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
          }),
        description: z
          .string()
          .meta({
            description: 'The description of the On Demand page.',
            examples: [
              'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
            ],
          }),
        domain_link: z
          .string()
          .meta({
            description: 'The custom domain of the On Demand page.',
            examples: ['https://example.com'],
          })
          .exactOptional(),
        episodes: z
          .object({
            buy: z
              .object({
                active: z
                  .boolean()
                  .meta({ description: 'Whether episodes can be bought.', examples: [true] })
                  .exactOptional(),
                download: z
                  .boolean()
                  .meta({
                    description:
                      'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                    examples: [true],
                  })
                  .exactOptional(),
                price: z
                  .object({
                    USD: z
                      .number()
                      .meta({
                        description:
                          'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                        examples: [1.99],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            rent: z
              .object({
                active: z
                  .boolean()
                  .meta({ description: 'Whether episodes can be rented', examples: [true] })
                  .exactOptional(),
                period: z
                  .enum([
                    '1 week',
                    '1 year',
                    '24 hour',
                    '3 month',
                    '30 day',
                    '48 hour',
                    '6 month',
                    '72 hour',
                  ])
                  .meta({ description: 'The period in which this episode can be rented for.' })
                  .exactOptional(),
                price: z
                  .object({
                    USD: z
                      .number()
                      .meta({
                        description:
                          'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                        examples: [0.99],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        link: z
          .string()
          .meta({
            description: "The custom string to use in this On Demand page's Vimeo URL.",
            examples: ['darbyforever'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the On Demand page.', examples: ['Darby Forever'] }),
        rent: z
          .object({
            active: z
              .boolean()
              .meta({
                description: 'Whether the video can be rented. *Required if `buy.active` is false.',
                examples: [true],
              })
              .exactOptional(),
            period: z
              .enum([
                '1 week',
                '1 year',
                '24 hour',
                '3 month',
                '30 day',
                '48 hour',
                '6 month',
                '72 hour',
              ])
              .meta({ description: 'The period in which this can be rented for.' })
              .exactOptional(),
            price: z
              .object({
                AUD: z
                  .number()
                  .meta({ description: 'The rental price of this video in AUD.', examples: [0.99] })
                  .exactOptional(),
                CAD: z
                  .number()
                  .meta({ description: 'The rental price of this video in CAD.', examples: [0.99] })
                  .exactOptional(),
                CHF: z
                  .number()
                  .meta({ description: 'The rental price of this video in CHF.', examples: [0.99] })
                  .exactOptional(),
                DKK: z
                  .number()
                  .meta({ description: 'The rental price of this video in DKK.', examples: [0.99] })
                  .exactOptional(),
                EUR: z
                  .number()
                  .meta({ description: 'The rental price of this video in EUR.', examples: [0.99] })
                  .exactOptional(),
                GBP: z
                  .number()
                  .meta({ description: 'The rental price of this video in GBP.', examples: [0.99] })
                  .exactOptional(),
                JPY: z
                  .number()
                  .meta({ description: 'The rental price of this video in JPY.', examples: [0.99] })
                  .exactOptional(),
                KRW: z
                  .number()
                  .meta({ description: 'The rental price of this video in KRW.', examples: [0.99] })
                  .exactOptional(),
                NOK: z
                  .number()
                  .meta({ description: 'The rental price of this video in NOK.', examples: [0.99] })
                  .exactOptional(),
                PLN: z
                  .number()
                  .meta({ description: 'The rental price of this video in PLN.', examples: [0.99] })
                  .exactOptional(),
                SEK: z
                  .number()
                  .meta({ description: 'The rental price of this video in SEK.', examples: [0.99] })
                  .exactOptional(),
                USD: z
                  .number()
                  .meta({
                    description:
                      'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                    examples: [0.99],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        subscription: z
          .object({
            monthly: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                    examples: [true],
                  })
                  .exactOptional(),
                price: z
                  .object({
                    USD: z
                      .number()
                      .meta({
                        description:
                          'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                        examples: [9.99],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z.enum(['film', 'series']).meta({ description: 'The type of On Demand page.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/ondemand/purchases',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/pictures',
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
    '/users/:user_id/pictures',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/pictures/:portraitset_id',
    sValidator(
      'param',
      z.object({
        portraitset_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/pictures/:portraitset_id',
    sValidator(
      'param',
      z.object({
        portraitset_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/pictures/:portraitset_id',
    sValidator(
      'param',
      z.object({
        portraitset_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        active: z
          .boolean()
          .meta({
            description: "Whether the picture is the authenticated user's active portrait.",
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/portfolios',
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
  .get(
    '/users/:user_id/portfolios/:portfolio_id',
    sValidator(
      'param',
      z.object({
        portfolio_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/portfolios/:portfolio_id/videos',
    sValidator(
      'param',
      z.object({
        portfolio_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        containing_uri: z
          .string()
          .meta({ examples: ['/videos/258684937'] })
          .exactOptional(),
        filter: z.literal('embeddable').exactOptional(),
        filter_embeddable: z
          .stringbool()
          .meta({ examples: [true] })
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
        sort: z
          .enum(['alphabetical', 'comments', 'date', 'default', 'likes', 'manual', 'plays'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/portfolios/:portfolio_id/videos/:video_id',
    sValidator(
      'param',
      z.object({
        portfolio_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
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
  .put(
    '/users/:user_id/portfolios/:portfolio_id/videos/:video_id',
    sValidator(
      'param',
      z.object({
        portfolio_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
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
    '/users/:user_id/portfolios/:portfolio_id/videos/:video_id',
    sValidator(
      'param',
      z.object({
        portfolio_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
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
    '/users/:user_id/presets',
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
    '/users/:user_id/presets/:preset_id',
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
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/presets/:preset_id',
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
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        outro: z.literal('nothing').meta({ description: 'Disable the outro.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/presets/:preset_id/videos',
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
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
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
    '/users/:user_id/projects',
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
        sort: z.enum(['date', 'default', 'modified_time', 'name']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/projects',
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the project.', examples: ['Rough cuts'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/projects/:project_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/projects/:project_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        should_delete_clips: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/projects/:project_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the project.', examples: ['Rough cuts'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/projects/:project_id/videos',
    sValidator(
      'param',
      z.object({
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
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
        sort: z
          .enum(['alphabetical', 'date', 'default', 'duration', 'last_user_action_event_date'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/projects/:project_id/videos',
    sValidator(
      'param',
      z.object({
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'query',
      z.object({ uris: z.string().meta({ examples: ['/videos/258684937,/videos/273576296'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/projects/:project_id/videos',
    sValidator(
      'param',
      z.object({
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        should_delete_clips: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        uris: z.string().meta({ examples: ['/videos/258684937,/videos/273576296'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/projects/:project_id/videos/:video_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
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
    '/users/:user_id/projects/:project_id/videos/:video_id',
    sValidator(
      'param',
      z.object({
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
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
    '/users/:user_id/uploads/:upload_id',
    sValidator(
      'param',
      z.object({
        upload_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/uploads/:upload_id',
    sValidator(
      'param',
      z.object({
        upload_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [12345] }),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [152184] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        signature: z.string().meta({ examples: ['cd89a20adde7a608f3331e71c37bdfa087bacbf3'] }),
        video_file_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1234] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/videos',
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
      }),
    ),
    sValidator(
      'query',
      z.object({
        containing_uri: z
          .string()
          .meta({ examples: ['/videos/258684937'] })
          .exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.enum(['app_only', 'embeddable', 'featured', 'playable']).exactOptional(),
        filter_embeddable: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        filter_playable: z
          .stringbool()
          .meta({ examples: [true] })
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
        sort: z
          .enum([
            'alphabetical',
            'comments',
            'date',
            'default',
            'duration',
            'last_user_action_event_date',
            'likes',
            'modified_time',
            'plays',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/videos',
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
                    description: 'Whether to show the HD button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
                like: z
                  .boolean()
                  .meta({ description: 'Show or hide the Like button.', examples: [true] })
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
            examples: ['en_US'],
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
        upload: z.object({
          approach: z
            .enum(['post', 'pull', 'streaming', 'tus'])
            .meta({ description: 'The upload approach.' }),
          link: z
            .string()
            .meta({
              description:
                'The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when `approach` is `pull`.',
              examples: ['https://example.com/video.mp4'],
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
            .meta({
              description: 'The size in bytes of the video to upload.',
              examples: ['13623861'],
            })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/videos/:video_id',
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
    '/users/:user_id/watchlater',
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
      }),
    ),
    sValidator(
      'query',
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('embeddable').exactOptional(),
        filter_embeddable: z
          .stringbool()
          .meta({ examples: [true] })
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
        sort: z
          .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/watchlater/:video_id',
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
  .put(
    '/users/:user_id/watchlater/:video_id',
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
    '/users/:user_id/watchlater/:video_id',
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
