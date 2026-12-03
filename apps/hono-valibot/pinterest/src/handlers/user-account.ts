import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics',
    sValidator(
      'query',
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        from_claimed_content: v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
        pin_format: v.optional(
          v.picklist([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]),
          'ALL',
        ),
        app_types: v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL'),
        content_type: v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL'),
        source: v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL'),
        metric_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QuerymetrictypesItemsSchema),
          ),
        ),
        split_field: v.optional(
          v.picklist(['NO_SPLIT', 'APP_TYPE', 'OWNED_CONTENT', 'SOURCE', 'PIN_FORMAT']),
          'NO_SPLIT',
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics/top_pins',
    sValidator(
      'query',
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        sort_by: TopPinsSortBySchema,
        from_claimed_content: v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
        pin_format: v.optional(
          v.picklist([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]),
          'ALL',
        ),
        app_types: v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL'),
        content_type: v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL'),
        source: v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL'),
        metric_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QuerymetrictypesItemsSchema),
          ),
        ),
        num_of_pins: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        created_in_last_n_days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [30] }),
            v.transform((input) => Number(input)),
            v.literal(30),
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/analytics/top_video_pins',
    sValidator(
      'query',
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        sort_by: TopVideoPinsSortBySchema,
        from_claimed_content: v.optional(v.picklist(['OTHER', 'CLAIMED', 'BOTH']), 'BOTH'),
        pin_format: v.optional(
          v.picklist([
            'ALL',
            'ORGANIC_IMAGE',
            'ORGANIC_PRODUCT',
            'ORGANIC_VIDEO',
            'ADS_STANDARD',
            'ADS_PRODUCT',
            'ADS_VIDEO',
            'ADS_IDEA',
          ]),
          'ALL',
        ),
        app_types: v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL'),
        content_type: v.optional(v.picklist(['ALL', 'PAID', 'ORGANIC']), 'ALL'),
        source: v.optional(v.picklist(['ALL', 'YOUR_PINS', 'OTHER_PINS']), 'ALL'),
        metric_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QueryvideopinmetrictypesItemsSchema),
          ),
        ),
        num_of_pins: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        created_in_last_n_days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [30] }),
            v.transform((input) => Number(input)),
            v.literal(30),
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user_account/businesses', (c) => { throw new Error('Not implemented') })
  .get(
    '/user_account/followers',
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/following',
    sValidator(
      'query',
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        explicit_following: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        feed_type: v.optional(UserFollowingFeedTypeSchema),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/following/boards',
    sValidator(
      'query',
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        explicit_following: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/following/:username',
    sValidator('param', v.object({ username: v.pipe(v.string(), v.regex(/(?!^\d+$)^.+$/)) })),
    sValidator('json', FollowUserCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/websites',
    sValidator(
      'query',
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_account/websites',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', UserWebsiteCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_account/websites',
    sValidator('query', v.object({ website: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_account/websites/verification',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
