import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SendReportSchema, UpdateCampaignStatusSchema } from '../components'

export const smsCampaignsHandler = new Hono()
  .get(
    '/smsCampaigns',
    sValidator(
      'query',
      v.object({
        status: v.optional(
          v.picklist(['suspended', 'archive', 'sent', 'queued', 'draft', 'inProcess']),
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '500',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns',
    sValidator(
      'json',
      v.object({
        content: v.pipe(
          v.string(),
          v.description(
            'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
          ),
          v.metadata({
            examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
          }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the campaign'),
          v.metadata({ examples: ['Spring Promo Code'] }),
        ),
        organisationPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            ),
            v.metadata({ examples: ['MyCompany'] }),
          ),
        ),
        recipients: v.optional(
          v.object({
            exclusionListIds: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('List Id to exclude from the campaign'),
                    v.metadata({ examples: [15] }),
                  ),
                ),
                v.description('List ids which have to be excluded from a campaign'),
              ),
            ),
            listIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('List Id to send the campaign to'),
                  v.metadata({ examples: [54] }),
                ),
              ),
              v.description(
                'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              ),
            ),
          }),
        ),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            ),
            v.metadata({ examples: ['2017-05-05T12:30:00+02:00'] }),
          ),
        ),
        sender: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(15)),
          v.description(
            'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
          ),
          v.metadata({ examples: ['MyShop'] }),
        ),
        unicodeEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
          ),
          v.metadata({ examples: [true] }),
        ),
        unsubscribeInstruction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            ),
            v.metadata({ examples: ['send Stop if you want to unsubscribe.'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smsCampaigns/:campaignId',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smsCampaigns/:campaignId',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        content: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
            ),
            v.metadata({
              examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the campaign'),
            v.metadata({ examples: ['Spring Promo Code'] }),
          ),
        ),
        organisationPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            ),
            v.metadata({ examples: ['MyCompany'] }),
          ),
        ),
        recipients: v.optional(
          v.object({
            exclusionListIds: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('List Id to exclude from the campaign'),
                    v.metadata({ examples: [15] }),
                  ),
                ),
                v.description('List ids which have to be excluded from a campaign'),
              ),
            ),
            listIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('List Id to send the campaign to'),
                  v.metadata({ examples: [54] }),
                ),
              ),
              v.description(
                'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              ),
            ),
          }),
        ),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            ),
            v.metadata({ examples: ['2017-05-05T12:30:00+02:00'] }),
          ),
        ),
        sender: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(15)),
            v.description(
              'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
            ),
            v.metadata({ examples: ['MyShop'] }),
          ),
        ),
        unicodeEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
          ),
          v.metadata({ examples: [true] }),
        ),
        unsubscribeInstruction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            ),
            v.metadata({ examples: ['send Stop if you want to unsubscribe.'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smsCampaigns/:campaignId',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/exportRecipients',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        notifyURL: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            ),
            v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
          ),
        ),
        recipientsType: v.pipe(
          v.picklist([
            'all',
            'delivered',
            'answered',
            'softBounces',
            'hardBounces',
            'unsubscribed',
          ]),
          v.description('Filter the recipients based on how they interacted with the campaign'),
          v.metadata({ examples: ['answered'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendNow',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendReport',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', SendReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendTest',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          phoneNumber: v.pipe(
            v.string(),
            v.description(
              'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
            ),
            v.metadata({ examples: ['33689965433'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smsCampaigns/:campaignId/status',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UpdateCampaignStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
