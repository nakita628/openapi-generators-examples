import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ArticleSchema, PageSchema, UserInviteParamSchema } from '../components'

export const apiHandler = new Hono()
  .post('/api/admin/users', sValidator('json', UserInviteParamSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/articles',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(30)
          .exactOptional(),
        tag: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        tags_exclude: z.string().exactOptional(),
        username: z.string().exactOptional(),
        state: z.enum(['fresh', 'rising', 'all']).exactOptional(),
        top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/articles', sValidator('json', ArticleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/articles/latest',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me/all',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me/published',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me/unpublished',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/articles/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    sValidator('json', ArticleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/articles/:id/unpublish',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    sValidator('query', z.object({ note: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/:username/:slug',
    sValidator('param', z.object({ username: z.string(), slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments',
    sValidator(
      'query',
      z.object({ a_id: z.string().exactOptional(), p_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/display_ads', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/display_ads',
    sValidator(
      'json',
      z.object({
        approved: z
          .boolean()
          .meta({ description: 'Ad must be both published and approved to be in rotation' })
          .exactOptional(),
        body_markdown: z
          .string()
          .meta({ description: 'The text (in markdown) of the ad (required)' }),
        creator_id: z
          .int()
          .meta({ description: 'Identifies the user who created the ad.' })
          .exactOptional(),
        display_to: z
          .enum(['all', 'logged_in', 'logged_out'])
          .default('all')
          .meta({ description: 'Potentially limits visitors to whom the ad is visible' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'For internal use, helps distinguish ads from one another' }),
        organization_id: z
          .int()
          .meta({ description: 'Identifies the organization to which the ad belongs' })
          .exactOptional(),
        placement_area: z
          .enum([
            'sidebar_left',
            'sidebar_left_2',
            'sidebar_right',
            'post_sidebar',
            'post_comments',
          ])
          .meta({ description: 'Identifies which area of site layout the ad can appear in' }),
        published: z
          .boolean()
          .meta({ description: 'Ad must be both published and approved to be in rotation' })
          .exactOptional(),
        tag_list: z
          .string()
          .meta({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' })
          .exactOptional(),
        type_of: z
          .enum(['in_house', 'community', 'external'])
          .default('in_house')
          .meta({
            description:
              "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/display_ads/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/display_ads/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        approved: z
          .boolean()
          .meta({ description: 'Ad must be both published and approved to be in rotation' })
          .exactOptional(),
        body_markdown: z
          .string()
          .meta({ description: 'The text (in markdown) of the ad (required)' }),
        creator_id: z
          .int()
          .meta({ description: 'Identifies the user who created the ad.' })
          .exactOptional(),
        display_to: z
          .enum(['all', 'logged_in', 'logged_out'])
          .default('all')
          .meta({ description: 'Potentially limits visitors to whom the ad is visible' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'For internal use, helps distinguish ads from one another' }),
        organization_id: z
          .int()
          .meta({
            description:
              "Identifies the organization to which the ad belongs, required for 'community' type ads",
          })
          .exactOptional(),
        placement_area: z
          .enum([
            'sidebar_left',
            'sidebar_left_2',
            'sidebar_right',
            'post_sidebar',
            'post_comments',
          ])
          .meta({ description: 'Identifies which area of site layout the ad can appear in' }),
        published: z
          .boolean()
          .meta({ description: 'Ad must be both published and approved to be in rotation' })
          .exactOptional(),
        tag_list: z
          .string()
          .meta({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/display_ads/:id/unpublish',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/followers/users',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(30)
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/follows/tags', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/organizations/:username',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:username/articles',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:username/users',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pages', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pages',
    sValidator(
      'json',
      z.object({
        body_json: z
          .string()
          .meta({ description: 'For JSON pages, the JSON body' })
          .exactOptional(),
        body_markdown: z
          .string()
          .meta({ description: 'The text (in markdown) of the ad (required)' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'For internal use, helps similar pages from one another' })
          .exactOptional(),
        is_top_level_path: z
          .boolean()
          .meta({
            description:
              "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
          })
          .exactOptional(),
        slug: z
          .string()
          .meta({ description: 'Used to link to this page in URLs, must be unique and URL-safe' })
          .exactOptional(),
        template: z
          .enum(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
          .default('contained')
          .meta({ description: 'Controls what kind of layout the page is rendered in' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the page' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pages/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pages/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    sValidator('json', PageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pages/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcast_episodes',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(30)
          .exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/profile_images/:username',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reactions',
    sValidator(
      'query',
      z.object({
        category: z.enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
        reactable_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reactable_type: z.enum(['Comment', 'Article', 'User']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reactions/toggle',
    sValidator(
      'query',
      z.object({
        category: z.enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
        reactable_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reactable_type: z.enum(['Comment', 'Article', 'User']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/readinglist',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/users/me', (c) => { throw new Error('Not implemented') })
  .get('/api/users/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/users/:id/suspend',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/users/:id/unpublish',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/videos',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(24)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
