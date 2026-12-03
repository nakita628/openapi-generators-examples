import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const smsCampaignsHandler = new Hono()
  .get('/sms-campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms-campaigns/price',
    sValidator(
      'json',
      z
        .object({
          body: z.string().meta({ description: 'Your campaign message.' }),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          list_id: z.number().meta({ description: 'Your list id.' }),
          name: z.string().meta({ description: 'Your campaign name.' }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms-campaigns/send',
    sValidator(
      'json',
      z
        .object({
          body: z.string().meta({ description: 'Your campaign message.' }),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          list_id: z.number().meta({ description: 'Your list id.' }),
          name: z.string().meta({ description: 'Your campaign name.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          url_to_shorten: z
            .string()
            .meta({
              description:
                'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
            }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-export?filename=:filename',
    sValidator(
      'param',
      z.object({
        campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        filename: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-statistics',
    sValidator(
      'param',
      z.object({
        campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-tracking',
    sValidator(
      'param',
      z.object({
        campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:sms_campaign_id',
    sValidator(
      'param',
      z.object({
        sms_campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms-campaigns/:sms_campaign_id',
    sValidator(
      'param',
      z.object({
        sms_campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          body: z.string().meta({ description: 'Your campaign message.' }),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          list_id: z.number().meta({ description: 'Your list id.' }),
          name: z.string().meta({ description: 'Your campaign name.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms-campaigns/:sms_campaign_id/cancel',
    sValidator(
      'param',
      z.object({
        sms_campaign_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
