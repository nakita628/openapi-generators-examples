import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SendReportSchema, UpdateCampaignStatusSchema } from '../components'

export const smsCampaignsHandler = new Hono()
  .get(
    '/smsCampaigns',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([
            Type.Literal('suspended'),
            Type.Literal('archive'),
            Type.Literal('sent'),
            Type.Literal('queued'),
            Type.Literal('draft'),
            Type.Literal('inProcess'),
          ]),
        ),
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns',
    tbValidator(
      'json',
      Type.Object({
        content: Type.String({
          description:
            'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
          examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
        }),
        name: Type.String({ description: 'Name of the campaign', examples: ['Spring Promo Code'] }),
        organisationPrefix: Type.Optional(
          Type.String({
            description:
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            examples: ['MyCompany'],
          }),
        ),
        recipients: Type.Optional(
          Type.Object({
            exclusionListIds: Type.Optional(
              Type.Array(
                Type.Integer({
                  description: 'List Id to exclude from the campaign',
                  examples: [15],
                }),
                { description: 'List ids which have to be excluded from a campaign' },
              ),
            ),
            listIds: Type.Array(
              Type.Integer({ description: 'List Id to send the campaign to', examples: [54] }),
              {
                description:
                  'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              },
            ),
          }),
        ),
        scheduledAt: Type.Optional(
          Type.String({
            description:
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            examples: ['2017-05-05T12:30:00+02:00'],
          }),
        ),
        sender: Type.String({
          maxLength: 15,
          description:
            'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
          examples: ['MyShop'],
        }),
        unicodeEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
            examples: [true],
            default: false,
          }),
        ),
        unsubscribeInstruction: Type.Optional(
          Type.String({
            description:
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            examples: ['send Stop if you want to unsubscribe.'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smsCampaigns/:campaignId',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smsCampaigns/:campaignId',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        content: Type.Optional(
          Type.String({
            description:
              'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
            examples: ['Get a discount by visiting our NY store and saying : Happy Spring!'],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Name of the campaign', examples: ['Spring Promo Code'] }),
        ),
        organisationPrefix: Type.Optional(
          Type.String({
            description:
              'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
            examples: ['MyCompany'],
          }),
        ),
        recipients: Type.Optional(
          Type.Object({
            exclusionListIds: Type.Optional(
              Type.Array(
                Type.Integer({
                  description: 'List Id to exclude from the campaign',
                  examples: [15],
                }),
                { description: 'List ids which have to be excluded from a campaign' },
              ),
            ),
            listIds: Type.Array(
              Type.Integer({ description: 'List Id to send the campaign to', examples: [54] }),
              {
                description:
                  'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              },
            ),
          }),
        ),
        scheduledAt: Type.Optional(
          Type.String({
            description:
              'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
            examples: ['2017-05-05T12:30:00+02:00'],
          }),
        ),
        sender: Type.Optional(
          Type.String({
            maxLength: 15,
            description:
              'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
            examples: ['MyShop'],
          }),
        ),
        unicodeEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
            examples: [true],
            default: false,
          }),
        ),
        unsubscribeInstruction: Type.Optional(
          Type.String({
            description:
              'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
            examples: ['send Stop if you want to unsubscribe.'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smsCampaigns/:campaignId',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/exportRecipients',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        notifyURL: Type.Optional(
          Type.String({
            description:
              'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            examples: ['http://requestb.in/173lyyx1'],
          }),
        ),
        recipientsType: Type.Union(
          [
            Type.Literal('all'),
            Type.Literal('delivered'),
            Type.Literal('answered'),
            Type.Literal('softBounces'),
            Type.Literal('hardBounces'),
            Type.Literal('unsubscribed'),
          ],
          {
            description: 'Filter the recipients based on how they interacted with the campaign',
            examples: ['answered'],
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendNow',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendReport',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SendReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendTest',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        phoneNumber: Type.Optional(
          Type.String({
            description:
              'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
            examples: ['33689965433'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smsCampaigns/:campaignId/status',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateCampaignStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
