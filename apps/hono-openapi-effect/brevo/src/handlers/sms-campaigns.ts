import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorModelSchema,
  GetCampaignRecipientsSchema,
  SendReportSchema,
  UpdateCampaignStatusSchema,
  GetSmsCampaignOverviewSchema,
  GetSmsCampaignStatsSchema,
  ErrorModelResponse,
  CreateModelResponse,
  CreatedProcessIdResponse,
} from '../components'

export const smsCampaignsHandler = new Hono()
  .get(
    '/smsCampaigns',
    describeRoute({
      operationId: 'getSmsCampaigns',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    campaigns: [
                      {
                        content: 'Visit our Store and get some discount !',
                        createdAt: '2017-06-01T12:30:00Z',
                        id: 2,
                        modifiedAt: '2017-05-01T12:30:00Z',
                        name: 'PROMO CODE',
                        organisationPrefix: 'MyCompany',
                        recipients: { exclusionLists: [13], lists: [21] },
                        scheduledAt: '2017-06-01T12:30:00Z',
                        sender: 'MyCompany',
                        sentDate: '2017-06-01T12:30:00Z',
                        statistics: {
                          answered: 2,
                          delivered: 2987,
                          hardBounces: 1,
                          processing: 0,
                          sent: 3000,
                          softBounces: 3,
                          unsubscriptions: 3,
                        },
                        status: 'sent',
                        unsubscribeInstruction: 'send Stop if you want to unsubscribe.',
                      },
                      {
                        content:
                          'Summer Sale is starting tomorrow. Get extra 10% with this code:SUM17',
                        createdAt: '2017-06-01T12:30:00Z',
                        id: 10,
                        modifiedAt: '2017-05-01T12:30:00Z',
                        name: 'SUMMER SALE',
                        organisationPrefix: '',
                        recipients: { exclusionLists: [13], lists: [21] },
                        scheduledAt: '2017-08-04T12:30:00Z',
                        sender: 'MyCompany',
                        statistics: {
                          answered: 2,
                          delivered: 2987,
                          hardBounces: 1,
                          processing: 0,
                          sent: 3000,
                          softBounces: 3,
                          unsubscriptions: 3,
                        },
                        status: 'draft',
                        unsubscribeInstruction: '',
                      },
                    ],
                    count: 12,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    campaigns: Schema.optionalKey(
                      Schema.Array(
                        (() => {
                          const M0 = GetSmsCampaignOverviewSchema
                          const M1 = Schema.Struct({
                            recipients: GetCampaignRecipientsSchema,
                            statistics: GetSmsCampaignStatsSchema,
                          })
                          const isAll = (
                            input: unknown,
                          ): input is typeof M0.Type & typeof M1.Type =>
                            Schema.is(M0)(input) && Schema.is(M1)(input)
                          return Schema.Unknown.pipe(
                            Schema.decodeTo(Schema.declare(isAll), {
                              decode: SchemaGetter.transformEffect((input) =>
                                Effect.all([
                                  Schema.decodeUnknownEffect(M0)(input),
                                  Schema.decodeUnknownEffect(M1)(input),
                                ]).pipe(
                                  Effect.mapError((error) => error.issue),
                                  Effect.flatMap((values) => {
                                    const merged = values.every(
                                      (value) =>
                                        typeof value === 'object' &&
                                        value !== null &&
                                        !Array.isArray(value),
                                    )
                                      ? Object.assign({}, ...values)
                                      : values[0]
                                    return isAll(merged)
                                      ? Effect.succeed(merged)
                                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                  }),
                                ),
                              ),
                              encode: SchemaGetter.passthrough({ strict: false }),
                            }),
                          )
                        })(),
                      ),
                    ),
                    count: Schema.optionalKey(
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
                          description: 'Number of SMS campaigns retrieved',
                          jsonSchemaExamples: [12],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'SMS campaigns information',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Returns the information for all your created SMS campaigns',
      description:
        'Retrieve a paginated list of all your SMS campaigns with their statistics and recipient information. Results can be filtered by status and date range, with a default limit of 500 and maximum of 1000 per page. The sort order defaults to descending by creation date; date filters are only available when status is not passed or is set to sent.',
      tags: ['SMS Campaigns'],
    }),
    validator(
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
    describeRoute({
      operationId: 'createSmsCampaign',
      responses: { '201': CreateModelResponse, '400': ErrorModelResponse },
      summary: 'Creates an SMS campaign',
      description:
        'Create a new SMS campaign with the required name, sender, and content fields. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the content should stay within 160 characters per SMS segment. If a scheduledAt date is provided, listIds in recipients become mandatory; accounts under validation are limited to 4 total campaigns and campaigns with more than 10 recipients will be saved as draft.',
      tags: ['SMS Campaigns'],
    }),
    validator(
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
    describeRoute({
      operationId: 'getSmsCampaign',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    content: 'Visit our Store and get some discount !',
                    createdAt: '2017-06-01T12:30:00Z',
                    id: 2,
                    modifiedAt: '2017-05-01T12:30:00Z',
                    name: 'PROMO CODE',
                    organisationPrefix: 'MyCompany',
                    recipients: {
                      exclusionLists: [{ id: 13, name: 'Exclusion List' }],
                      lists: [{ id: 21, name: 'Main List' }],
                    },
                    scheduledAt: '2017-06-01T12:30:00Z',
                    sender: 'MyCompany',
                    sentDate: '2017-06-01T12:30:00Z',
                    statistics: {
                      answered: 2,
                      delivered: 2987,
                      hardBounces: 1,
                      processing: 0,
                      sent: 3000,
                      softBounces: 3,
                      unsubscriptions: 3,
                    },
                    status: 'sent',
                    tags: [],
                    unsubscribeInstruction: 'send Stop if you want to unsubscribe.',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = GetSmsCampaignOverviewSchema
                    const M1 = Schema.Struct({
                      recipients: Schema.Struct({
                        exclusionLists: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(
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
                                    description: 'ID of the exclusion list',
                                    jsonSchemaExamples: [13],
                                  }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Name of the exclusion list',
                                  jsonSchemaExamples: ['Exclusion List'],
                                }),
                              ),
                            }),
                          ),
                        ),
                        lists: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(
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
                                    description: 'ID of the list',
                                    jsonSchemaExamples: [21],
                                  }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Name of the list',
                                  jsonSchemaExamples: ['Main List'],
                                }),
                              ),
                            }),
                          ),
                        ),
                      }).annotate({
                        description:
                          'Recipients of the SMS campaign. For a single campaign, lists and exclusion lists are returned as objects with id and name.',
                      }),
                      statistics: GetSmsCampaignStatsSchema,
                      tags: Schema.optionalKey(
                        Schema.Array(
                          Schema.String.annotate({
                            description: 'Tag name',
                            jsonSchemaExamples: ['promo'],
                          }),
                        ).annotate({
                          description:
                            'Tags (labels) associated with the SMS campaign. Only available when retrieving a single campaign.',
                        }),
                      ),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
          description: 'SMS campaign information',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Get an SMS campaign',
      description:
        'Retrieve detailed information about a specific SMS campaign by its ID, including campaign content, sender, recipients with list names, statistics (delivered, sent, bounces, unsubscriptions, answered), and tags. Unlike the list endpoint, recipients are returned as objects with id and name fields rather than plain IDs.',
      tags: ['SMS Campaigns'],
    }),
    validator(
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
    describeRoute({
      operationId: 'updateSmsCampaign',
      responses: {
        '204': { content: {}, description: 'SMS campaign updated' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Update an SMS campaign',
      description:
        "Update an existing SMS campaign''s properties such as name, sender, content, recipients, scheduled date, organisation prefix, and unsubscribe instructions. The request body must contain at least one valid field to update. The campaign must exist and must be of type SMS; if a scheduledAt is provided, valid recipients must be present either in the request or already configured on the campaign.",
      tags: ['SMS Campaigns'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'deleteSmsCampaign',
      responses: {
        '204': { content: {}, description: 'SMS campaign has been deleted' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Delete an SMS campaign',
      description:
        'Delete an SMS campaign by its campaign ID. Only campaigns that have not been scheduled or sent can be deleted; attempting to delete a campaign that is queued, in process, or has been sent with recipients will return a 403 permission denied error.',
      tags: ['SMS Campaigns'],
    }),
    validator(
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
    describeRoute({
      description:
        'It returns the background process ID which on completion calls the notify URL that you have set in the input.',
      operationId: 'requestSmsRecipientExport',
      responses: {
        '202': CreatedProcessIdResponse,
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: "Export an SMS campaign's recipients",
      tags: ['SMS Campaigns'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'sendSmsCampaignNow',
      responses: {
        '204': { content: {}, description: 'SMS campaign has been scheduled' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'SMS Campaign could not be sent',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            "You don't have enough credit to send your campaign. Please update your plan",
        },
        '404': ErrorModelResponse,
      },
      summary: 'Send your SMS campaign immediately',
      description:
        "Send an existing SMS campaign immediately by scheduling it for the current time. The system verifies your account''s SMS credit balance before dispatching; if credits are insufficient or the remaining credit is less than the number of recipients, a 402 error is returned. The campaign must have valid recipients and content already configured.",
      tags: ['SMS Campaigns'],
    }),
    validator(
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
    describeRoute({
      description:
        'Send report of Sent and Archived campaign, to the specified email addresses, with respective data and a pdf attachment in detail.',
      operationId: 'sendSmsReport',
      responses: {
        '204': {
          content: {},
          description: 'Report has been successfully sent to the defined recipients',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: "Send an SMS campaign's report",
      tags: ['SMS Campaigns'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(SendReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendTest',
    describeRoute({
      operationId: 'sendTestSms',
      responses: {
        '204': { content: {}, description: 'Test SMS has been sent successfully to the recipient' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.String.annotate({
                      description: 'Response code',
                      jsonSchemaExamples: ['invalid_parameter'],
                    }),
                    message: Schema.String.annotate({
                      description: 'Response message',
                      jsonSchemaExamples: ['The SMS could not be sent to all recipients'],
                    }),
                    unexistingSms: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(
                          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                        ).annotate({
                          description:
                            'Email addresses you tried to sent a SMS to, but not existing in your contacts',
                          jsonSchemaExamples: ['337699086644@mailin.com, 41778899954@mailin.com'],
                        }),
                      ),
                    ),
                    withoutListSms: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(
                          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                        ).annotate({
                          description: 'Email addresses you sent a SMS to, without a contact list',
                          jsonSchemaExamples: ['3542388988@mailin.com, 10976444477@mailin.com'],
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Test SMS could not be sent to the following email addresses',
        },
        '404': ErrorModelResponse,
      },
      summary: 'Send a test SMS campaign',
      description:
        'Send a test SMS to a specified phone number to preview the campaign before sending it to all recipients. The phone number must belong to one of your existing contacts in your Brevo account and must not be blacklisted. The number should include the country code (e.g. 33689965433).',
      tags: ['SMS Campaigns'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'updateSmsCampaignStatus',
      responses: {
        '204': { content: {}, description: 'The campaign status has been updated successfully' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: "Update a campaign's status",
      description:
        'Update the status of an SMS campaign, such as suspending, archiving, or replicating it. Available status values include suspended, archive, darchive, sent, queued, replicate, replicateTemplate, cancel, and draft. Note that the replicateTemplate status is only available for template type campaigns.',
      tags: ['SMS Campaigns'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(UpdateCampaignStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
