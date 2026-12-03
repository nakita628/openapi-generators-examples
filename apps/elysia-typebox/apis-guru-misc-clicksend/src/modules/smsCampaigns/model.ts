import { t, type UnwrapSchema } from 'elysia'

export const SmsCampaignsModel = {
  CalculatePriceForSMSCampaignBody: t.Object(
    {
      body: t.String({ description: 'Your campaign message.' }),
      from: t.Optional(
        t.String({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
      list_id: t.Number({ description: 'Your list id.' }),
      name: t.String({ description: 'Your campaign name.' }),
    },
    {
      example: {
        body: '(First Name), this is your new campaign message.',
        from: '+61353787448',
        list_id: 428,
        name: 'My Campaign 1',
      },
    },
  ),
  UseShortURLBody: t.Object(
    {
      body: t.String({ description: 'Your campaign message.' }),
      from: t.Optional(
        t.String({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
      list_id: t.Number({ description: 'Your list id.' }),
      name: t.String({ description: 'Your campaign name.' }),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      url_to_shorten: t.String({
        description:
          'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
      }),
    },
    {
      example: {
        body: 'This is my new campaign message. Visit this url: smsg.us/xxxxx',
        from: '+61353787448',
        list_id: 428,
        name: 'My Campaign 1',
        schedule: 1444821615,
        url_to_shorten: 'http://yourdomain.com/',
      },
    },
  ),
  LinkTrackingExportParams: t.Object({ sms_campaign_id: t.Number(), filename: t.String() }),
  LinkStatisticsParams: t.Object({ sms_campaign_id: t.Number() }),
  LinkTrackingParams: t.Object({ sms_campaign_id: t.Number() }),
  GetSMSCampaignParams: t.Object({ sms_campaign_id: t.Number() }),
  UpdateAnSMSCampaignParams: t.Object({ sms_campaign_id: t.Number() }),
  UpdateAnSMSCampaignBody: t.Object(
    {
      body: t.String({ description: 'Your campaign message.' }),
      from: t.Optional(
        t.String({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
      list_id: t.Number({ description: 'Your list id.' }),
      name: t.String({ description: 'Your campaign name.' }),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
    },
    {
      example: {
        body: 'his is an awesome message.',
        from: '+61353787447',
        list_id: 428,
        name: 'Awesome campaign.',
        schedule: 1444821615,
      },
    },
  ),
  CancelAnSMSCampaignParams: t.Object({ sms_campaign_id: t.Number() }),
} as const

export type SmsCampaignsModel = {
  [k in keyof typeof SmsCampaignsModel]: UnwrapSchema<(typeof SmsCampaignsModel)[k]>
}
