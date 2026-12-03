import { t, type UnwrapSchema } from 'elysia'

export const EmailCampaignsModel = {
  CalculatePriceBody: t.Object(
    {
      from_email_address_id: t.Number({ description: 'The allowed email address id.' }),
      from_name: t.String({ description: 'The name that will appear on the email.' }),
      list_id: t.Number({ description: 'The list id you want to access.' }),
      name: t.String({ description: 'The name of the sender.' }),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      subject: t.String({ description: 'The subject of the email campaign.' }),
      template_id: t.Number({ description: 'The template id you want to use.' }),
    },
    {
      example: {
        body: '<p>This is a test</p>',
        from_email_address_id: 2,
        from_name: 'From name',
        list_id: 456,
        name: 'John Doe',
        subject: 'Lorem Ipsum',
        template_id: 31,
      },
    },
  ),
  CreateEmailCampaignBody: t.Object(
    {
      from_email_address_id: t.Number({ description: 'The allowed email address id.' }),
      from_name: t.String({ description: 'The name that will appear on the email.' }),
      list_id: t.Number({ description: 'The list id you want to access.' }),
      name: t.String({ description: 'The name of the sender.' }),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      subject: t.String({ description: 'The subject of the email campaign.' }),
      template_id: t.Number({ description: 'The template id you want to use.' }),
    },
    {
      example: {
        body: '<p>This is a test</p>',
        from_email_address_id: 2,
        from_name: 'From name',
        list_id: 456,
        name: 'John Doe',
        subject: 'Lorem Ipsum',
        template_id: 31,
      },
    },
  ),
  GetSpecificEmailCampaignHistoryParams: t.Object({ email_campaign_id: t.Number() }),
  GetSpecificEmailCampaignParams: t.Object({ email_campaign_id: t.Number() }),
  UpdateEmailCampaignParams: t.Object({ email_campaign_id: t.Number() }),
  UpdateEmailCampaignBody: t.Object(
    {
      from_email_address_id: t.Optional(t.Number({ description: 'The allowed email address id.' })),
      from_name: t.Optional(t.String({ description: 'The name that will appear on the email.' })),
      list_id: t.Optional(t.Number({ description: 'The list id you want to access.' })),
      name: t.Optional(t.String({ description: 'The name of the sender.' })),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      subject: t.Optional(t.String({ description: 'The subject of the email campaign.' })),
      template_id: t.Optional(t.Number({ description: 'The template id you want to use.' })),
    },
    {
      example: {
        body: '<p>This is a test</p>',
        from_email_address_id: 2,
        from_name: 'From name',
        list_id: 456,
        name: 'John Doe',
        subject: 'Lorem Ipsum',
        template_id: 31,
      },
    },
  ),
  CancelEmailCampaignParams: t.Object({ email_campaign_id: t.Number() }),
} as const

export type EmailCampaignsModel = {
  [k in keyof typeof EmailCampaignsModel]: UnwrapSchema<(typeof EmailCampaignsModel)[k]>
}
