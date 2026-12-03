import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  FollowUserCreateSchema,
  QuerymetrictypesItemsSchema,
  QueryvideopinmetrictypesItemsSchema,
  TopPinsSortBySchema,
  TopVideoPinsSortBySchema,
  UserFollowingFeedTypeSchema,
  UserWebsiteCreateSchema,
} from '../components'

export const userAccountHandler = new Hono()
  .get(
    '/user_account',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics',
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        from_claimed_content: z.enum(['OTHER', 'CLAIMED', 'BOTH']).default('BOTH').exactOptional(),
        pin_format: z
          .enum([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ])
          .default('ALL')
          .exactOptional(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        content_type: z.enum(['ALL', 'PAID', 'ORGANIC']).default('ALL').exactOptional(),
        source: z.enum(['ALL', 'YOUR_PINS', 'OTHER_PINS']).default('ALL').exactOptional(),
        metric_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QuerymetrictypesItemsSchema),
          )
          .exactOptional(),
        split_field: z
          .enum(['NO_SPLIT', 'APP_TYPE', 'OWNED_CONTENT', 'SOURCE', 'PIN_FORMAT'])
          .default('NO_SPLIT')
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics/top_pins',
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        sort_by: TopPinsSortBySchema,
        from_claimed_content: z.enum(['OTHER', 'CLAIMED', 'BOTH']).default('BOTH').exactOptional(),
        pin_format: z
          .enum([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ])
          .default('ALL')
          .exactOptional(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        content_type: z.enum(['ALL', 'PAID', 'ORGANIC']).default('ALL').exactOptional(),
        source: z.enum(['ALL', 'YOUR_PINS', 'OTHER_PINS']).default('ALL').exactOptional(),
        metric_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QuerymetrictypesItemsSchema),
          )
          .exactOptional(),
        num_of_pins: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(10)
          .exactOptional(),
        created_in_last_n_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(30),
          )
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics/top_video_pins',
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        sort_by: TopVideoPinsSortBySchema,
        from_claimed_content: z.enum(['OTHER', 'CLAIMED', 'BOTH']).default('BOTH').exactOptional(),
        pin_format: z
          .enum([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ])
          .default('ALL')
          .exactOptional(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        content_type: z.enum(['ALL', 'PAID', 'ORGANIC']).default('ALL').exactOptional(),
        source: z.enum(['ALL', 'YOUR_PINS', 'OTHER_PINS']).default('ALL').exactOptional(),
        metric_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QueryvideopinmetrictypesItemsSchema),
          )
          .exactOptional(),
        num_of_pins: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(10)
          .exactOptional(),
        created_in_last_n_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(30),
          )
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user_account/businesses', (c) => { throw new Error('Not implemented') })
  .get(
    '/user_account/followers',
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/following',
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        explicit_following: z.stringbool().default(false).exactOptional(),
        feed_type: UserFollowingFeedTypeSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/following/boards',
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        explicit_following: z.stringbool().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/following/:username',
    sValidator('param', z.object({ username: z.string().regex(/(?!^\d+$)^.+$/) })),
    sValidator('json', FollowUserCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/websites',
    sValidator(
      'query',
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/websites',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', UserWebsiteCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_account/websites',
    sValidator('query', z.object({ website: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/websites/verification',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
