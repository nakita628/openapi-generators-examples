import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetCampaignRecipientsSchema,
  GetSmsCampaignOverviewSchema,
  GetSmsCampaignStatsSchema,
} from '../components'

const t = initTRPC.create()

export const smsCampaignsRouter = t.router({
  getSmsCampaigns: t.procedure
    .input(
      type({
        'status?': "'suspended' | 'archive' | 'sent' | 'queued' | 'draft' | 'inProcess'",
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
      }),
    )
    .output(
      type({
        'campaigns?': type(
          type(GetSmsCampaignOverviewSchema).and(
            type({
              recipients: GetCampaignRecipientsSchema,
              statistics: GetSmsCampaignStatsSchema,
            }),
          ),
        ).array(),
        'count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of SMS campaigns retrieved'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaigns: t.procedure
    .input(
      type({
        content: type('string').describe(
          'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
        ),
        name: type('string').describe('Name of the campaign'),
        'organisationPrefix?': type('string').describe(
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
        ),
        'recipients?': type({
          'exclusionListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to exclude from the campaign'),
          )
            .array()
            .describe('List ids which have to be excluded from a campaign'),
          listIds: type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to send the campaign to'),
          )
            .array()
            .describe(
              'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
            ),
        }),
        'scheduledAt?': type('string').describe(
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
        ),
        sender: type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe(
            'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
          ),
        'unicodeEnabled?': type('boolean').describe(
          'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
        ),
        'unsubscribeInstruction?': type('string').describe(
          'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
        ),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsCampaignsCampaignId: t.procedure
    .input(
      type({
        campaignId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type(GetSmsCampaignOverviewSchema).and(
        type({
          recipients: type({
            'exclusionLists?': type(
              type({
                'id?': type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the exclusion list'),
                'name?': type('string').describe('Name of the exclusion list'),
              }),
            ).array(),
            'lists?': type(
              type({
                'id?': type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the list'),
                'name?': type('string').describe('Name of the list'),
              }),
            ).array(),
          }).describe(
            'Recipients of the SMS campaign. For a single campaign, lists and exclusion lists are returned as objects with id and name.',
          ),
          statistics: GetSmsCampaignStatsSchema,
          'tags?': type(type('string').describe('Tag name'))
            .array()
            .describe(
              'Tags (labels) associated with the SMS campaign. Only available when retrieving a single campaign.',
            ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsCampaignId: t.procedure
    .input(
      type({
        campaignId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'content?': type('string').describe(
          'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
        ),
        'name?': type('string').describe('Name of the campaign'),
        'organisationPrefix?': type('string').describe(
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
        ),
        'recipients?': type({
          'exclusionListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to exclude from the campaign'),
          )
            .array()
            .describe('List ids which have to be excluded from a campaign'),
          listIds: type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to send the campaign to'),
          )
            .array()
            .describe(
              'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
            ),
        }),
        'scheduledAt?': type('string').describe(
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
        ),
        'sender?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe(
            'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
          ),
        'unicodeEnabled?': type('boolean').describe(
          'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
        ),
        'unsubscribeInstruction?': type('string').describe(
          'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmsCampaignsCampaignId: t.procedure
    .input(
      type({
        campaignId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdExportRecipients: t.procedure
    .input(
      type({
        campaignId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'notifyURL?': type('string.url').describe(
          'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        ),
        recipientsType: type(
          "'all' | 'delivered' | 'answered' | 'softBounces' | 'hardBounces' | 'unsubscribed'",
        ).describe('Filter the recipients based on how they interacted with the campaign'),
      }),
    )
    .output(
      type({
        processId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the process created'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdSendNow: t.procedure
    .input(
      type({
        campaignId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdSendReport: t.procedure
    .input(
      type({
        campaignId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        email: type({
          body: type('string').describe('Custom text message to be presented in the report email.'),
          to: type(type('string.email').describe('Email address of the recipient'))
            .array()
            .describe('Email addresses of the recipients'),
        }).describe('Custom attributes for the report email.'),
        'language?': type("'fr' | 'es' | 'pt' | 'it' | 'de' | 'en'").describe(
          'Language of email content for campaign report sending.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsCampaignsCampaignIdSendTest: t.procedure
    .input(
      type({
        campaignId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'phoneNumber?': type('string').describe(
          'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmsCampaignsCampaignIdStatus: t.procedure
    .input(
      type({
        campaignId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status?': type(
          "'suspended' | 'archive' | 'darchive' | 'sent' | 'queued' | 'replicate' | 'replicateTemplate' | 'cancel' | 'draft'",
        ).describe(
          'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
