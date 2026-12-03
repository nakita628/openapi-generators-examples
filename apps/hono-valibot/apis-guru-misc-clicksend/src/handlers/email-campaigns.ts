import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const emailCampaignsHandler = new Hono()
  .get('/email-campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/email-campaigns/price',
    sValidator(
      'json',
      v.pipe(
        v.object({
          from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
          from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
          list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
          name: v.pipe(v.string(), v.description('The name of the sender.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
          template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email-campaigns/send',
    sValidator(
      'json',
      v.pipe(
        v.object({
          from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
          from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
          list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
          name: v.pipe(v.string(), v.description('The name of the sender.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
          template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email-campaigns/:campaign_id/history',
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
    '/email-campaigns/:email_campaign_id',
    sValidator(
      'param',
      v.object({
        email_campaign_id: v.pipe(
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
    '/email-campaigns/:email_campaign_id',
    sValidator(
      'param',
      v.object({
        email_campaign_id: v.pipe(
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
        v.partial(
          v.object({
            from_email_address_id: v.pipe(
              v.number(),
              v.description('The allowed email address id.'),
            ),
            from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
            list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
            name: v.pipe(v.string(), v.description('The name of the sender.')),
            schedule: v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
            subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
            template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email-campaigns/:email_campaign_id/cancel',
    sValidator(
      'param',
      v.object({
        email_campaign_id: v.pipe(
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
