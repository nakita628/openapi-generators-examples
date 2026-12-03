import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const smsCampaignsHandler = new Hono()
  .get('/sms-campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms-campaigns/price',
    sValidator(
      'json',
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your campaign message.')),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          list_id: v.pipe(v.number(), v.description('Your list id.')),
          name: v.pipe(v.string(), v.description('Your campaign name.')),
        }),
        v.metadata({
          examples: [
            {
              body: '(First Name), this is your new campaign message.',
              from: '+61353787448',
              list_id: 428,
              name: 'My Campaign 1',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms-campaigns/send',
    sValidator(
      'json',
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your campaign message.')),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          list_id: v.pipe(v.number(), v.description('Your list id.')),
          name: v.pipe(v.string(), v.description('Your campaign name.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          url_to_shorten: v.pipe(
            v.string(),
            v.description(
              'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              body: 'This is my new campaign message. Visit this url: smsg.us/xxxxx',
              from: '+61353787448',
              list_id: 428,
              name: 'My Campaign 1',
              schedule: 1444821615,
              url_to_shorten: 'http://yourdomain.com/',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-export?filename=:filename',
    sValidator(
      'param',
      v.object({
        campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        filename: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-statistics',
    sValidator(
      'param',
      v.object({
        campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-tracking',
    sValidator(
      'param',
      v.object({
        campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:sms_campaign_id',
    sValidator(
      'param',
      v.object({
        sms_campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms-campaigns/:sms_campaign_id',
    sValidator(
      'param',
      v.object({
        sms_campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your campaign message.')),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          list_id: v.pipe(v.number(), v.description('Your list id.')),
          name: v.pipe(v.string(), v.description('Your campaign name.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              body: 'his is an awesome message.',
              from: '+61353787447',
              list_id: 428,
              name: 'Awesome campaign.',
              schedule: 1444821615,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms-campaigns/:sms_campaign_id/cancel',
    sValidator(
      'param',
      v.object({
        sms_campaign_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
