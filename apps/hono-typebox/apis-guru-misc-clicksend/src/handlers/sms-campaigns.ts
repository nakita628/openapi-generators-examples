import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const smsCampaignsHandler = new Hono()
  .get('/sms-campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms-campaigns/price',
    tbValidator(
      'json',
      Type.Object(
        {
          body: Type.String({ description: 'Your campaign message.' }),
          from: Type.Optional(
            Type.String({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
          list_id: Type.Number({ description: 'Your list id.' }),
          name: Type.String({ description: 'Your campaign name.' }),
        },
        {
          examples: [
            {
              body: '(First Name), this is your new campaign message.',
              from: '+61353787448',
              list_id: 428,
              name: 'My Campaign 1',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms-campaigns/send',
    tbValidator(
      'json',
      Type.Object(
        {
          body: Type.String({ description: 'Your campaign message.' }),
          from: Type.Optional(
            Type.String({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
          list_id: Type.Number({ description: 'Your list id.' }),
          name: Type.String({ description: 'Your campaign name.' }),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          url_to_shorten: Type.String({
            description:
              'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
          }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-export?filename=:filename',
    tbValidator(
      'param',
      Type.Object({
        campaign_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        filename: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-statistics',
    tbValidator(
      'param',
      Type.Object({
        campaign_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-tracking',
    tbValidator(
      'param',
      Type.Object({
        campaign_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:sms_campaign_id',
    tbValidator(
      'param',
      Type.Object({
        sms_campaign_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms-campaigns/:sms_campaign_id',
    tbValidator(
      'param',
      Type.Object({
        sms_campaign_id: Codec(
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
    tbValidator(
      'json',
      Type.Object(
        {
          body: Type.String({ description: 'Your campaign message.' }),
          from: Type.Optional(
            Type.String({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
          list_id: Type.Number({ description: 'Your list id.' }),
          name: Type.String({ description: 'Your campaign name.' }),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
        },
        {
          examples: [
            {
              body: 'his is an awesome message.',
              from: '+61353787447',
              list_id: 428,
              name: 'Awesome campaign.',
              schedule: 1444821615,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms-campaigns/:sms_campaign_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        sms_campaign_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
