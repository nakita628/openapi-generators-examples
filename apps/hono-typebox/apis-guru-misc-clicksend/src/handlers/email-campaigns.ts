import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const emailCampaignsHandler = new Hono()
  .get('/email-campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/email-campaigns/price',
    tbValidator(
      'json',
      Type.Object(
        {
          from_email_address_id: Type.Number({ description: 'The allowed email address id.' }),
          from_name: Type.String({ description: 'The name that will appear on the email.' }),
          list_id: Type.Number({ description: 'The list id you want to access.' }),
          name: Type.String({ description: 'The name of the sender.' }),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          subject: Type.String({ description: 'The subject of the email campaign.' }),
          template_id: Type.Number({ description: 'The template id you want to use.' }),
        },
        {
          examples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email-campaigns/send',
    tbValidator(
      'json',
      Type.Object(
        {
          from_email_address_id: Type.Number({ description: 'The allowed email address id.' }),
          from_name: Type.String({ description: 'The name that will appear on the email.' }),
          list_id: Type.Number({ description: 'The list id you want to access.' }),
          name: Type.String({ description: 'The name of the sender.' }),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          subject: Type.String({ description: 'The subject of the email campaign.' }),
          template_id: Type.Number({ description: 'The template id you want to use.' }),
        },
        {
          examples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email-campaigns/:campaign_id/history',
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
    '/email-campaigns/:email_campaign_id',
    tbValidator(
      'param',
      Type.Object({
        email_campaign_id: Codec(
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
    '/email-campaigns/:email_campaign_id',
    tbValidator(
      'param',
      Type.Object({
        email_campaign_id: Codec(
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
          from_email_address_id: Type.Optional(
            Type.Number({ description: 'The allowed email address id.' }),
          ),
          from_name: Type.Optional(
            Type.String({ description: 'The name that will appear on the email.' }),
          ),
          list_id: Type.Optional(Type.Number({ description: 'The list id you want to access.' })),
          name: Type.Optional(Type.String({ description: 'The name of the sender.' })),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          subject: Type.Optional(
            Type.String({ description: 'The subject of the email campaign.' }),
          ),
          template_id: Type.Optional(
            Type.Number({ description: 'The template id you want to use.' }),
          ),
        },
        {
          examples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email-campaigns/:email_campaign_id/cancel',
    tbValidator(
      'param',
      Type.Object({
        email_campaign_id: Codec(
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
