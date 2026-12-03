import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SendReportSchema, UpdateCampaignStatusSchema } from '../components'

export const smsCampaignsHandler = new Hono()
  .get(
    '/smsCampaigns',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['suspended', 'archive', 'sent', 'queued', 'draft', 'inProcess']),
          ),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(500n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.String.annotate({
            description:
              'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
            jsonSchemaExamples: [
              'Get a discount by visiting our NY store and saying : Happy Spring!',
            ],
          }),
          name: Schema.String.annotate({
            description: 'Name of the campaign',
            jsonSchemaExamples: ['Spring Promo Code'],
          }),
          organisationPrefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
              jsonSchemaExamples: ['MyCompany'],
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Struct({
              exclusionListIds: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({
                      description: 'List Id to exclude from the campaign',
                      jsonSchemaExamples: [15],
                    }),
                ).annotate({ description: 'List ids which have to be excluded from a campaign' }),
              ),
              listIds: Schema.Array(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'List Id to send the campaign to',
                    jsonSchemaExamples: [54],
                  }),
              ).annotate({
                description:
                  'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              }),
            }),
          ),
          scheduledAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
              jsonSchemaExamples: ['2017-05-05T12:30:00+02:00'],
            }),
          ),
          sender: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 15, {
              expected: 'a string of at most 15 characters',
            }),
          ).annotate({
            description:
              'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
            jsonSchemaExamples: ['MyShop'],
          }),
          unicodeEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
            jsonSchemaExamples: [true],
          }),
          unsubscribeInstruction: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
              jsonSchemaExamples: ['send Stop if you want to unsubscribe.'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smsCampaigns/:campaignId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smsCampaigns/:campaignId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
              jsonSchemaExamples: [
                'Get a discount by visiting our NY store and saying : Happy Spring!',
              ],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the campaign',
              jsonSchemaExamples: ['Spring Promo Code'],
            }),
          ),
          organisationPrefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
              jsonSchemaExamples: ['MyCompany'],
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Struct({
              exclusionListIds: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({
                      description: 'List Id to exclude from the campaign',
                      jsonSchemaExamples: [15],
                    }),
                ).annotate({ description: 'List ids which have to be excluded from a campaign' }),
              ),
              listIds: Schema.Array(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'List Id to send the campaign to',
                    jsonSchemaExamples: [54],
                  }),
              ).annotate({
                description:
                  'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
              }),
            }),
          ),
          scheduledAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
              jsonSchemaExamples: ['2017-05-05T12:30:00+02:00'],
            }),
          ),
          sender: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 15, {
                expected: 'a string of at most 15 characters',
              }),
            ).annotate({
              description:
                'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
              jsonSchemaExamples: ['MyShop'],
            }),
          ),
          unicodeEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
            jsonSchemaExamples: [true],
          }),
          unsubscribeInstruction: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
              jsonSchemaExamples: ['send Stop if you want to unsubscribe.'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smsCampaigns/:campaignId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/exportRecipients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notifyURL: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
              jsonSchemaExamples: ['http://requestb.in/173lyyx1'],
            }),
          ),
          recipientsType: Schema.Literals([
            'all',
            'delivered',
            'answered',
            'softBounces',
            'hardBounces',
            'unsubscribed',
          ]).annotate({
            description: 'Filter the recipients based on how they interacted with the campaign',
            jsonSchemaExamples: ['answered'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendNow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendReport',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SendReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendTest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
              jsonSchemaExamples: ['33689965433'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCampaignStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
