import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emailCampaignsHandler = new Hono()
  .get('/email-campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/email-campaigns/price',
    sValidator(
      'json',
      z
        .object({
          from_email_address_id: z.number().meta({ description: 'The allowed email address id.' }),
          from_name: z.string().meta({ description: 'The name that will appear on the email.' }),
          list_id: z.number().meta({ description: 'The list id you want to access.' }),
          name: z.string().meta({ description: 'The name of the sender.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          subject: z.string().meta({ description: 'The subject of the email campaign.' }),
          template_id: z.number().meta({ description: 'The template id you want to use.' }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email-campaigns/send',
    sValidator(
      'json',
      z
        .object({
          from_email_address_id: z.number().meta({ description: 'The allowed email address id.' }),
          from_name: z.string().meta({ description: 'The name that will appear on the email.' }),
          list_id: z.number().meta({ description: 'The list id you want to access.' }),
          name: z.string().meta({ description: 'The name of the sender.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          subject: z.string().meta({ description: 'The subject of the email campaign.' }),
          template_id: z.number().meta({ description: 'The template id you want to use.' }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email-campaigns/:campaign_id/history',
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
    '/email-campaigns/:email_campaign_id',
    sValidator(
      'param',
      z.object({
        email_campaign_id: z.preprocess(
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
    '/email-campaigns/:email_campaign_id',
    sValidator(
      'param',
      z.object({
        email_campaign_id: z.preprocess(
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
          from_email_address_id: z
            .number()
            .meta({ description: 'The allowed email address id.' })
            .exactOptional(),
          from_name: z
            .string()
            .meta({ description: 'The name that will appear on the email.' })
            .exactOptional(),
          list_id: z
            .number()
            .meta({ description: 'The list id you want to access.' })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the sender.' }).exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          subject: z
            .string()
            .meta({ description: 'The subject of the email campaign.' })
            .exactOptional(),
          template_id: z
            .number()
            .meta({ description: 'The template id you want to use.' })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email-campaigns/:email_campaign_id/cancel',
    sValidator(
      'param',
      z.object({
        email_campaign_id: z.preprocess(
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
