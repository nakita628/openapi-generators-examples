import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SendReportSchema, UpdateCampaignStatusSchema } from '../components'

export const smsCampaignsHandler = new Hono()
  .get(
    '/smsCampaigns',
    sValidator(
      'query',
      z.object({
        status: z
          .enum(['suspended', 'archive', 'sent', 'queued', 'draft', 'inProcess'])
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(500n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns',
    sValidator(
      'json',
      z.object({
        content: z
          .string()
          .meta({
            description:
              'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
            examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the campaign', examples: ['Spring Promo Code'] }),
        organisationPrefix: z
          .string()
          .meta({
            description:
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            examples: ['MyCompany'],
          })
          .exactOptional(),
        recipients: z
          .object({
            exclusionListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to exclude from the campaign', examples: [15] }),
              )
              .meta({ description: 'List ids which have to be excluded from a campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to send the campaign to', examples: [54] }),
              )
              .meta({
                description:
                  'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              }),
          })
          .exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            examples: ['2017-05-05T12:30:00+02:00'],
          })
          .exactOptional(),
        sender: z
          .string()
          .max(15)
          .meta({
            description:
              'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
            examples: ['MyShop'],
          }),
        unicodeEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
            examples: [true],
          })
          .exactOptional(),
        unsubscribeInstruction: z
          .string()
          .meta({
            description:
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            examples: ['send Stop if you want to unsubscribe.'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smsCampaigns/:campaignId',
    sValidator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smsCampaigns/:campaignId',
    sValidator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        content: z
          .string()
          .meta({
            description:
              'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
            examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the campaign', examples: ['Spring Promo Code'] })
          .exactOptional(),
        organisationPrefix: z
          .string()
          .meta({
            description:
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            examples: ['MyCompany'],
          })
          .exactOptional(),
        recipients: z
          .object({
            exclusionListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to exclude from the campaign', examples: [15] }),
              )
              .meta({ description: 'List ids which have to be excluded from a campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'List Id to send the campaign to', examples: [54] }),
              )
              .meta({
                description:
                  'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              }),
          })
          .exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            examples: ['2017-05-05T12:30:00+02:00'],
          })
          .exactOptional(),
        sender: z
          .string()
          .max(15)
          .meta({
            description:
              'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
            examples: ['MyShop'],
          })
          .exactOptional(),
        unicodeEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
            examples: [true],
          })
          .exactOptional(),
        unsubscribeInstruction: z
          .string()
          .meta({
            description:
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            examples: ['send Stop if you want to unsubscribe.'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smsCampaigns/:campaignId',
    sValidator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/exportRecipients',
    sValidator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        notifyURL: z
          .url()
          .meta({
            description:
              'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            examples: ['http://requestb.in/173lyyx1'],
          })
          .exactOptional(),
        recipientsType: z
          .enum(['all', 'delivered', 'answered', 'softBounces', 'hardBounces', 'unsubscribed'])
          .meta({
            description: 'Filter the recipients based on how they interacted with the campaign',
            examples: ['answered'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendNow',
    sValidator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendReport',
    sValidator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SendReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendTest',
    sValidator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z.object({
        phoneNumber: z
          .string()
          .meta({
            description:
              'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
            examples: ['33689965433'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smsCampaigns/:campaignId/status',
    sValidator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdateCampaignStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
