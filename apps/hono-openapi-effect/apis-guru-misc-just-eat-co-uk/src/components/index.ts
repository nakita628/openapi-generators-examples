import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const _400ConnectTokenResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the error that occurred.' }),
  ),
}).annotate({ identifier: '400ConnectTokenResponse' })

export type _400ConnectTokenResponse = Schema.Schema.Type<typeof _400ConnectTokenResponseSchema>

export const _400CourierSyncErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error Title', jsonSchemaExamples: ['Invalid Request'] }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Invalid Request'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '400CourierSyncErrorResponse' })

export type _400CourierSyncErrorResponse = Schema.Schema.Type<
  typeof _400CourierSyncErrorResponseSchema
>

export const _400LiveMetricsErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error Title', jsonSchemaExamples: ['Invalid Request'] }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Invalid Request'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '400LiveMetricsErrorResponse' })

export type _400LiveMetricsErrorResponse = Schema.Schema.Type<
  typeof _400LiveMetricsErrorResponseSchema
>

export const _400MarketplaceRankingErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error Title', jsonSchemaExamples: ['Invalid Request'] }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Invalid Request'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '400MarketplaceRankingErrorResponse' })

export type _400MarketplaceRankingErrorResponse = Schema.Schema.Type<
  typeof _400MarketplaceRankingErrorResponseSchema
>

export const _400ZoneProfileErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error Title', jsonSchemaExamples: ['Invalid Request'] }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Invalid Request'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '400ZoneProfileErrorResponse' })

export type _400ZoneProfileErrorResponse = Schema.Schema.Type<
  typeof _400ZoneProfileErrorResponseSchema
>

export const _401CourierSyncErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '401CourierSyncErrorResponse' })

export type _401CourierSyncErrorResponse = Schema.Schema.Type<
  typeof _401CourierSyncErrorResponseSchema
>

export const _401LiveMetricsErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '401LiveMetricsErrorResponse' })

export type _401LiveMetricsErrorResponse = Schema.Schema.Type<
  typeof _401LiveMetricsErrorResponseSchema
>

export const _401MarketplaceRankingErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '401MarketplaceRankingErrorResponse' })

export type _401MarketplaceRankingErrorResponse = Schema.Schema.Type<
  typeof _401MarketplaceRankingErrorResponseSchema
>

export const _401ZoneProfileErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '401ZoneProfileErrorResponse' })

export type _401ZoneProfileErrorResponse = Schema.Schema.Type<
  typeof _401ZoneProfileErrorResponseSchema
>

export const _404CourierSyncErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Courier Sync not found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Courier Sync not found'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '404CourierSyncErrorResponse' })

export type _404CourierSyncErrorResponse = Schema.Schema.Type<
  typeof _404CourierSyncErrorResponseSchema
>

export const _404LiveMetricsErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Live Metrics not found for delivery zone'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Live Metrics not found for delivery zone'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '404LiveMetricsErrorResponse' })

export type _404LiveMetricsErrorResponse = Schema.Schema.Type<
  typeof _404LiveMetricsErrorResponseSchema
>

export const _404MarketplaceRankingErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Marketplace Ranking Settings not found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Marketplace Ranking Settings not found'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '404MarketplaceRankingErrorResponse' })

export type _404MarketplaceRankingErrorResponse = Schema.Schema.Type<
  typeof _404MarketplaceRankingErrorResponseSchema
>

export const _404ZoneProfileErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Zone Profile Settings not found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Zone Profile Settings not found'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '404ZoneProfileErrorResponse' })

export type _404ZoneProfileErrorResponse = Schema.Schema.Type<
  typeof _404ZoneProfileErrorResponseSchema
>

export const _4XXErrorSchemaSchema = Schema.Struct({
  fault: Schema.optionalKey(
    Schema.Struct({
      errors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specific details about the error that may assist you in resolving the issue',
              }),
            ),
            errorCode: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
              }),
            ),
          }),
        ),
      ),
      faultId: Schema.String.annotate({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      }),
      traceId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
        }),
      ),
    }),
  ),
})
  .annotate({ description: 'A HTTP 4xx error response' })
  .annotate({ identifier: '4XXErrorSchema' })

export type _4XXErrorSchema = Schema.Schema.Type<typeof _4XXErrorSchemaSchema>

export const _500CourierSyncErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Internal Server Error'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Internal Server Error'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '500CourierSyncErrorResponse' })

export type _500CourierSyncErrorResponse = Schema.Schema.Type<
  typeof _500CourierSyncErrorResponseSchema
>

export const _500ErrorSchemaSchema = Schema.Struct({
  fault: Schema.optionalKey(
    Schema.Struct({
      errors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.Literal('Internal Server Error').annotate({
                description: 'If returned, the only value returned will be Internal Server Error"',
              }),
            ),
          }),
        ),
      ),
      faultId: Schema.String.annotate({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      }),
      traceId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
        }),
      ),
    }),
  ),
})
  .annotate({ description: 'A HTTP 500 error response' })
  .annotate({ identifier: '500ErrorSchema' })

export type _500ErrorSchema = Schema.Schema.Type<typeof _500ErrorSchemaSchema>

export const _500LiveMetricsErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Internal Server Error'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Internal Server Error'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '500LiveMetricsErrorResponse' })

export type _500LiveMetricsErrorResponse = Schema.Schema.Type<
  typeof _500LiveMetricsErrorResponseSchema
>

export const _500MarketplaceRankingErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Internal Server Error'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Internal Server Error'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '500MarketplaceRankingErrorResponse' })

export type _500MarketplaceRankingErrorResponse = Schema.Schema.Type<
  typeof _500MarketplaceRankingErrorResponseSchema
>

export const _500ZoneProfileErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Title',
      jsonSchemaExamples: ['Internal Server Error'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error Message Text',
      jsonSchemaExamples: ['Internal Server Error'],
    }),
  ),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: '500ZoneProfileErrorResponse' })

export type _500ZoneProfileErrorResponse = Schema.Schema.Type<
  typeof _500ZoneProfileErrorResponseSchema
>

export const _5XXErrorSchemaSchema = Schema.Struct({
  fault: Schema.optionalKey(
    Schema.Struct({
      errors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specific details about the error that may assist you in resolving the issue',
              }),
            ),
            errorCode: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
              }),
            ),
          }),
        ).annotate({ description: 'The list of errors.' }),
      ),
      faultId: Schema.String.annotate({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      }),
      traceId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
        }),
      ),
    }).annotate({ description: 'An object representing the nature of the failure.' }),
  ),
})
  .annotate({ description: 'A HTTP 5xx error response' })
  .annotate({ identifier: '5XXErrorSchema' })

export type _5XXErrorSchema = Schema.Schema.Type<typeof _5XXErrorSchemaSchema>

export const AccountBalanceResponseSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'AccountBalanceResponse' })

export type AccountBalanceResponse = Schema.Schema.Type<typeof AccountBalanceResponseSchema>

export const ActiveConsumerOfferSchema = Schema.StructWithRest(
  Schema.Struct({
    Type: Schema.String.annotate({ description: 'Contains the offer data type name' }),
    offerId: Schema.String.annotate({ description: 'Unique Identifier for Offer' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Type', 'offerId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ActiveConsumerOffer' })

export type ActiveConsumerOffer = Schema.Schema.Type<typeof ActiveConsumerOfferSchema>

export const PercentSchema = (() => {
  const M0 = ActiveConsumerOfferSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The percentage value discount' }),
      ),
      maxQualifyingValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The maximum order value required to be eligible for the offer',
        }),
      ),
      qualifyingValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The minimum order value required to be eligible for the Offer',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['amount', 'maxQualifyingValue', 'qualifyingValue'].includes(key),
      ),
    ),
  )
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'Percent' })

export type Percent = Schema.Schema.Type<typeof PercentSchema>

export const ActiveConsumerOffersByRestaurantSchema = Schema.StructWithRest(
  Schema.Struct({
    offers: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Union([
            (() => {
              const M0 = ActiveConsumerOfferSchema
              const M1 = Schema.Struct({ Type: Schema.Literal('ActiveConsumerOffer') })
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            (() => {
              const M0 = PercentSchema
              const M1 = Schema.Struct({ Type: Schema.Literal('Percent') })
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
          ]),
        ),
      ).annotate({ description: 'A Collection of Active Offers for `RestaurantId`' }),
    ),
    restaurantId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The `RestaurantId` applicable to the Offer',
        jsonSchemaExamples: ['1234567ds'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['offers', 'restaurantId'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        offers: [
          {
            Type: 'Percent',
            amount: 20,
            maxQualifyingValue: 45000,
            offerId: '12345sd',
            qualifyingValue: 15000,
          },
          {
            Type: 'Percent',
            amount: 15,
            maxQualifyingValue: 70000,
            offerId: '45sd345',
            qualifyingValue: 35000,
          },
        ],
        restaurantId: '1234sd',
      },
    ],
  })
  .annotate({ identifier: 'ActiveConsumerOffersByRestaurant' })

export type ActiveConsumerOffersByRestaurant = Schema.Schema.Type<
  typeof ActiveConsumerOffersByRestaurantSchema
>

export const ActiveConsumerOffersRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    applicableDateTimeUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'This is to support the basket use case, where\nan Offer may be active and displayed in Search or Menu\nbut could become inactive by the time the consumer\ncompletes the order.',
      }),
    ),
    consumerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Global Consumer Id' }),
    ),
    restaurantIds: Schema.Array(Schema.String)
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['applicableDateTimeUtc', 'consumerId', 'restaurantIds'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        applicableDateTimeUtc: '2021-01-20T19:35:13.643Z',
        consumerId: '1050450174',
        restaurantIds: ['12879', '450174'],
      },
    ],
  })
  .annotate({ identifier: 'ActiveConsumerOffersRequest' })

export type ActiveConsumerOffersRequest = Schema.Schema.Type<
  typeof ActiveConsumerOffersRequestSchema
>

export const ActiveConsumerOffersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    activeConsumerOffersByRestaurants: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ActiveConsumerOffersByRestaurantSchema)).annotate({
        description: 'A Collection of Active Offers by Restaurant',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['activeConsumerOffersByRestaurants'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ActiveConsumerOffersResponse' })

export type ActiveConsumerOffersResponse = Schema.Schema.Type<
  typeof ActiveConsumerOffersResponseSchema
>

export const AddCommentToTicketModelSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: 'Comment to add to the ticket.',
    jsonSchemaExamples: ['Happy to help!'],
  }),
  externalId: Schema.String.annotate({
    description: 'Scoober job reference, or similar ID used by Scoober to identify this ticket.',
    jsonSchemaExamples: ['slack:1'],
  }),
  requesterEmail: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'E-Mail address of the ticket requester.',
      jsonSchemaExamples: ['requester@scoober.com'],
    }),
  ),
  responseUrl: Schema.String.annotate({
    description: 'Where should we respond to with progress on this request?',
    jsonSchemaExamples: ['https://zenbox-api.bob.external.tkwy-staging.io/ticket/reply/response'],
  }),
  status: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'What status should we set the ticket to: Open, pending or solved.',
      jsonSchemaExamples: ['pending'],
    }),
  ),
  ticketId: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ticket ID to add the comment to.', jsonSchemaExamples: [1234] }),
})
  .annotate({
    description:
      'Used when Scoober sends a reply about a support incident, to add to a Just Eat Zendesk ticket',
  })
  .annotate({ identifier: 'AddCommentToTicketModel' })

export type AddCommentToTicketModel = Schema.Schema.Type<typeof AddCommentToTicketModelSchema>

export const AddMenuViewSchema = Schema.Struct({
  anonymousUserId: Schema.optionalKey(Schema.String),
  app: Schema.optionalKey(Schema.String),
  gaUserId: Schema.optionalKey(Schema.String),
  globalUserId: Schema.optionalKey(Schema.String),
  isSponsored: Schema.optionalKey(Schema.Boolean),
  latitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  longitude: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  menuDisplayedTimestampUtc: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  outcode: Schema.optionalKey(Schema.String),
  searchDisplayedTimestampUtc: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ identifier: 'AddMenuView' })

export type AddMenuView = Schema.Schema.Type<typeof AddMenuViewSchema>

export const AddReplyMessageModelSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'City this order is located in.',
      jsonSchemaExamples: ['london'],
      jsonSchemaDeprecated: true,
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '2 letter ISO code this ticket is about.',
      jsonSchemaExamples: ['gb'],
    }),
  ),
  description: Schema.String.annotate({
    description: 'Description, i.e.: main body, of the message.',
    jsonSchemaExamples: ['Happy to help!'],
  }),
  externalId: Schema.String.annotate({
    description: 'External ID for this ticket, e.g. Scoober job ID (assigned by them).',
    jsonSchemaExamples: ['slack:1'],
  }),
  reason: Schema.String.annotate({
    description: 'Scoober contact reason for this ticket.',
    jsonSchemaExamples: ['front_line_reason_food_quality_cold_crushed_spilled'],
  }),
  restaurantId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Restaurant Id of the order.',
      jsonSchemaExamples: ['1234567'],
    }),
  ),
  scooberJobId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Scoober job ID for this order.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  status: Schema.String.annotate({
    description: 'Status of the ticket. Can be: New, pending, solved.',
    jsonSchemaExamples: ['pending'],
  }),
  subject: Schema.String.annotate({
    description: 'Subject of the message.',
    jsonSchemaExamples: ['Scoober Test'],
  }),
  ticketId: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Zendesk ticket ID this message is about.',
      jsonSchemaExamples: [1234],
    }),
})
  .annotate({
    description:
      'Information sent when a Just Eat agent sends a follow up message about a Scoober support ticket to Scoober',
  })
  .annotate({ identifier: 'AddReplyMessageModel' })

export type AddReplyMessageModel = Schema.Schema.Type<typeof AddReplyMessageModelSchema>

export const AdditiveSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additive code of Takeaway Standard from TMS' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))))
  .annotate({ description: 'List of Additives', jsonSchemaExamples: [{ code: '10.2' }] })
  .annotate({ identifier: 'Additive' })

export type Additive = Schema.Schema.Type<typeof AdditiveSchema>

export const AddressSchema = Schema.Struct({
  address1: Schema.optionalKey(
    Schema.String.annotate({
      description: "Site's complete street address",
      jsonSchemaExamples: ['121 17 Ave SW #405'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: "City's name", jsonSchemaExamples: ['Calgary'] }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The address latitude coordinate.',
      jsonSchemaExamples: [51.048615],
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The address longitude coordinate.',
      jsonSchemaExamples: [-114.070847],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Site's institution name or commercial name.",
      jsonSchemaExamples: ['Clinic Hospital'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: "Customer's phone number",
      jsonSchemaExamples: ['+1 (222) 2222-2222'],
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code.', jsonSchemaExamples: ['T0R 0X1'] }),
  ),
  province: Schema.optionalKey(
    Schema.String.annotate({ description: "Province's name", jsonSchemaExamples: ['Alberta'] }),
  ),
  specialInstructions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Special instructions for delivery',
      jsonSchemaExamples: ['Contactless Delivery Please'],
    }),
  ),
  useLatLongAddress: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'When enabled use latitude and longitude address.' }),
  ),
})
  .annotate({ description: 'Address information.' })
  .annotate({ identifier: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AddressGeocodingRequestSchema = Schema.Struct({
  addressLines: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Lines of the consumers address, a minimum of 3 is preferred but only 1 is required.',
    }),
})
  .annotate({
    jsonSchemaExamples: [{ addressLines: ['2 Fleet Place', 'Fleet Place', 'London', 'EC4M 7RF'] }],
  })
  .annotate({ identifier: 'AddressGeocodingRequest' })

export type AddressGeocodingRequest = Schema.Schema.Type<typeof AddressGeocodingRequestSchema>

export const AllergenSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({ description: 'Allergen code of Takeaway Standard from TMS' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))))
  .annotate({ description: 'List of  Allergens', jsonSchemaExamples: [{ code: 'A' }] })
  .annotate({ identifier: 'Allergen' })

export type Allergen = Schema.Schema.Type<typeof AllergenSchema>

export const AppTypeSchema = Schema.Literals([
  'Orderpad',
  'OrdertrackerDroid',
  'OrdertrackerTouch',
  'Orderbox',
  'OrderDeliveryService',
  'OrderpadDroid',
  'OrderpadTouch',
  'None',
])
  .annotate({ description: 'Application type' })
  .annotate({ identifier: 'AppType' })

export type AppType = Schema.Schema.Type<typeof AppTypeSchema>

export const ApproveCancellationQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    fee: Schema.optionalKey(Schema.NullOr(Schema.Number).annotate({ description: 'Approved fee' })),
    notes: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Notes about this cancellation' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['fee', 'notes'].includes(key))),
  )
  .annotate({ identifier: 'ApproveCancellationQuery' })

export type ApproveCancellationQuery = Schema.Schema.Type<typeof ApproveCancellationQuerySchema>

export const AttemptedDeliveryResolutionSchema = Schema.StructWithRest(
  Schema.Struct({
    cancellationReason: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'new_address_not_within_area',
          'unable_to_reprepare',
          'driver_not_available',
          'area_unsafe',
          'customer_doesnt_want_anymore',
        ]),
      ).annotate({ description: 'Reason for cancelling order' }),
    ),
    hasBeenMarkedAsOnItsWay: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Flag to indicate whether redelivery is on it's way",
      }),
    ),
    redeliveryStatus: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['driver_at_address', 'repreparing'])).annotate({
        description: 'Status of the redelivery request',
      }),
    ),
    redeliveryTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Estimated redelivery time in ISO 8601 format' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'cancellationReason',
          'hasBeenMarkedAsOnItsWay',
          'redeliveryStatus',
          'redeliveryTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AttemptedDeliveryResolution' })

export type AttemptedDeliveryResolution = Schema.Schema.Type<
  typeof AttemptedDeliveryResolutionSchema
>

export const AttemptedDeliveryResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    isViewed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Has the response been viewed' }),
    ),
    message: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Response message from customer' }),
    ),
    responseType: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['response', 'already_delivered'])).annotate({
        description: 'Response code from the customer for attempted delivery',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['isViewed', 'message', 'responseType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AttemptedDeliveryResponse' })

export type AttemptedDeliveryResponse = Schema.Schema.Type<typeof AttemptedDeliveryResponseSchema>

export const AttemptedDeliveryQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    requestType: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['problem_with_address', 'no_answer'])).annotate({
        description: 'Type of attempted delivery request',
      }),
    ),
    resolution: Schema.optionalKey(
      Schema.NullOr(AttemptedDeliveryResolutionSchema).annotate({
        description: 'The restaurants resolution to the query',
      }),
    ),
    response: Schema.optionalKey(
      Schema.NullOr(AttemptedDeliveryResponseSchema).annotate({
        description: 'The customers reponse to the query',
      }),
    ),
    timeStamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'DateTime that the query was created in ISO 8601 format' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['requestType', 'resolution', 'response', 'timeStamp'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AttemptedDeliveryQuery' })

export type AttemptedDeliveryQuery = Schema.Schema.Type<typeof AttemptedDeliveryQuerySchema>

export const AttemptedDeliveryRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    reasonCode: Schema.optionalKey(
      Schema.Literals(['problem_with_address', 'no_answer']).annotate({
        description: 'Reason for requesting attempted delivery',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['reasonCode'].includes(key))),
  )
  .annotate({ identifier: 'AttemptedDeliveryRequest' })

export type AttemptedDeliveryRequest = Schema.Schema.Type<typeof AttemptedDeliveryRequestSchema>

export const AttemptedDeliveryResolutionCancellationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    reasonCode: Schema.optionalKey(
      Schema.Literals([
        'new_address_not_within_area',
        'unable_to_reprepare',
        'driver_not_available',
        'area_unsafe',
        'customer_doesnt_want_anymore',
      ]).annotate({ description: 'The reason the order has been cancelled' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['reasonCode'].includes(key))),
  )
  .annotate({ identifier: 'AttemptedDeliveryResolutionCancellationRequest' })

export type AttemptedDeliveryResolutionCancellationRequest = Schema.Schema.Type<
  typeof AttemptedDeliveryResolutionCancellationRequestSchema
>

export const AttemptedDeliveryResolutionRedeliveryRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    newDueDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'New date and time in ISO 8601 format the order is due to be delivered',
      }),
    ),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['driver_at_address', 'repreparing'])).annotate({
        description: 'New status of attempted delivery',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['newDueDate', 'status'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AttemptedDeliveryResolutionRedeliveryRequest' })

export type AttemptedDeliveryResolutionRedeliveryRequest = Schema.Schema.Type<
  typeof AttemptedDeliveryResolutionRedeliveryRequestSchema
>

export const AuthorizeResponseSchema = Schema.Struct({})
  .annotate({ description: 'The response object for the `authorize` endpoint.' })
  .annotate({ identifier: 'AuthorizeResponse' })

export type AuthorizeResponse = Schema.Schema.Type<typeof AuthorizeResponseSchema>

export const AutoCompleteSearchResponseItemSchema = Schema.Struct({
  classification: Schema.optionalKey(
    Schema.Literals(['Restaurant', 'Cuisine', 'Dish']).annotate({
      description: 'Grouping to which term belongs',
    }),
  ),
  term: Schema.optionalKey(Schema.String.annotate({ description: 'Auto-completed search term' })),
})
  .annotate({ jsonSchemaExamples: [{ classification: 'Restaurant', term: 'Pizza Palace' }] })
  .annotate({ identifier: 'AutoCompleteSearchResponseItem' })

export type AutoCompleteSearchResponseItem = Schema.Schema.Type<
  typeof AutoCompleteSearchResponseItemSchema
>

export const AutoCompleteSearchResponseSchema = Schema.Struct({
  terms: Schema.optionalKey(
    Schema.Array(AutoCompleteSearchResponseItemSchema)
      .check(Schema.isMaxLength(10))
      .annotate({ description: 'Ordered list of suggested term completions' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        terms: [
          { classification: 'Restaurant', term: 'Pizza Palace' },
          { classification: 'Cuisine', term: 'Pizza' },
          { classification: 'Dish', term: 'Large Hawaiian' },
        ],
      },
    ],
  })
  .annotate({ identifier: 'AutoCompleteSearchResponse' })

export type AutoCompleteSearchResponse = Schema.Schema.Type<typeof AutoCompleteSearchResponseSchema>

export const TimeSchema = Schema.Struct({
  daysOfTheWeek: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'monday',
        'tuesday',
        'wednesday',
        'thursday',
        'friday',
        'saturday',
        'sunday',
      ]),
    ).annotate({ description: 'The days of the week.' }),
  ),
  fromDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
    }),
  ),
  toDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        daysOfTheWeek: [
          'monday',
          'tuesday',
          'wednesday',
          'thursday',
          'friday',
          'saturday',
          'sunday',
        ],
        fromDateTime: '11:30:00',
        toDateTime: '14:30:00',
      },
    ],
  })
  .annotate({ identifier: 'Time' })

export type Time = Schema.Schema.Type<typeof TimeSchema>

export const AvailabilitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the availability.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier at menu level for a given availability.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name for the availability.' }),
  ),
  serviceTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['collection', 'delivery'])).annotate({
      description:
        'Values can be "collection" or "delivery" and are used to denote what types of service apply to the availability.',
    }),
  ),
  times: Schema.optionalKey(
    Schema.Array(TimeSchema).annotate({
      description: 'An array of times when the availability is active.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        description: 'Menu items available for delivery during weekdays for lunch.',
        id: '1-lunch-delivery',
        name: 'Delivery Lunch',
        serviceTypes: ['delivery'],
        times: [
          {
            daysOfTheWeek: [
              'monday',
              'tuesday',
              'wednesday',
              'thursday',
              'friday',
              'saturday',
              'sunday',
            ],
            fromDateTime: '11:30:00',
            toDateTime: '14:30:00',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'Availability' })

export type Availability = Schema.Schema.Type<typeof AvailabilitySchema>

export const AvailableFulfilmentTimes409ErrorSchema = Schema.Struct({
  fault: Schema.optionalKey(
    Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          errors: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.String.annotate({
                  description:
                    'Specific details about the error that may assist you in resolving the issue.',
                }),
                errorCode: Schema.Literals([
                  'FULFILMENT_TIME_BANDS_INVALID',
                  'FULFILMENT_TIME_BANDS_NOT_FOUND',
                ]).annotate({
                  description:
                    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['description', 'errorCode'].includes(key)),
                ),
              )
              .annotate({
                description: 'Details about the error that may assist you in resolving the issue.',
              }),
          ).annotate({
            description: 'List of errors that may assist you in resolving the issues.',
          }),
          faultId: Schema.String.annotate({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
          traceId: Schema.String.annotate({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['errors', 'faultId', 'traceId'].includes(key)),
        ),
      ),
    ).annotate({
      description:
        'A list of values that helps identify this response back to logs, so we can easily find faults.',
    }),
  ),
})
  .annotate({ description: 'An HTTP 409 error response' })
  .annotate({ identifier: 'AvailableFulfilmentTimes409Error' })

export type AvailableFulfilmentTimes409Error = Schema.Schema.Type<
  typeof AvailableFulfilmentTimes409ErrorSchema
>

export const AvailableTimeSlotsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    available: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
              ),
            ).annotate({ description: 'The available offer start time' }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
              ),
            ).annotate({ description: 'The available offer end time' }),
          ),
        }).annotate({
          description: 'Pair of start and end time of available period to create offer',
        }),
      ).annotate({
        description: 'The collection of available time slots in restaurant local time',
      }),
    ),
    overlappingOfferIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The collection of overlapped offer ids for same date',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['available', 'overlappingOfferIds'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        available: [
          { from: '12:00:00', to: '12:30:00' },
          { from: '12:30:00', to: '13:00:00' },
        ],
        overlappingOfferIds: ['1', '2'],
      },
    ],
  })
  .annotate({ identifier: 'AvailableTimeSlotsResponse' })

export type AvailableTimeSlotsResponse = Schema.Schema.Type<typeof AvailableTimeSlotsResponseSchema>

export const BadItemSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the item' }),
    ),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Quantity of bad items' }),
    ),
    totalCost: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total cost of all bad items' }),
    ),
    unitPrice: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Price of a single item in local currency' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'quantity', 'totalCost', 'unitPrice'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BadItem' })

export type BadItem = Schema.Schema.Type<typeof BadItemSchema>

export const BadItemsGroupedByIssueSchema = Schema.StructWithRest(
  Schema.Struct({
    issue: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['Missing', 'Cold', 'Damaged'])).annotate({
        description: 'Bad item issue type',
      }),
    ),
    items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BadItemSchema)).annotate({
        description: 'Group of items which have the same issue type',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['issue', 'items'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BadItemsGroupedByIssue' })

export type BadItemsGroupedByIssue = Schema.Schema.Type<typeof BadItemsGroupedByIssueSchema>

export const BadItemClaimStatusSchema = Schema.Literals([
  'Pending',
  'Viewed',
  'RefundAccepted',
  'RefundRefused',
])
  .annotate({ description: 'Current status of a bad item claim' })
  .annotate({ identifier: 'BadItemClaimStatus' })

export type BadItemClaimStatus = Schema.Schema.Type<typeof BadItemClaimStatusSchema>

export const BadItemClaimSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the claim' }),
    ),
    issues: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BadItemsGroupedByIssueSchema)).annotate({
        description: 'Bad item issues',
      }),
    ),
    refundRefusedReasonCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'If claim is refused, the reason for refusal',
      }),
    ),
    status: Schema.optionalKey(
      BadItemClaimStatusSchema.annotate({ description: 'Current status of the claim' }),
    ),
    totalCost: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total cost of the claim in local currency' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'issues', 'refundRefusedReasonCode', 'status', 'totalCost'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BadItemClaim' })

export type BadItemClaim = Schema.Schema.Type<typeof BadItemClaimSchema>

export const BadItemClaimUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Additional comment' }),
    ),
    newStatus: Schema.optionalKey(
      BadItemClaimStatusSchema.annotate({ description: 'New status of claim' }),
    ),
    refundRejectedReasonCode: Schema.optionalKey(
      Schema.Literals([
        'AlreadyRefunded',
        'ItemReplaced',
        'PartialRefundRequired',
        'WasNotMissing',
        'WillRedeliver',
        'OrderWasHot',
        'OrderWasOnTime',
        'OrderWasPacked',
        'FoodWasIntact',
        'AddExtraItem',
        'Other',
      ]).annotate({ description: 'If claim is refused, the reason for refusal' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['comment', 'newStatus', 'refundRejectedReasonCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BadItemClaimUpdate' })

export type BadItemClaimUpdate = Schema.Schema.Type<typeof BadItemClaimUpdateSchema>

export const HelpActionSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The specific action a button tap invokes.  Content depends on type.',
    }),
  ),
  buttonEvent: Schema.optionalKey(
    Schema.Struct({
      action: Schema.optionalKey(
        Schema.String.annotate({ description: 'Google Analytics action' }),
      ),
      category: Schema.optionalKey(
        Schema.String.annotate({ description: 'Google Analytics category' }),
      ),
      label: Schema.optionalKey(
        Schema.String.annotate({ description: 'Google Analytics label (if any)' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Google Analytics value (if any)' }),
      ),
    }).annotate({ description: 'The analytics event to send on tap' }),
  ),
  buttonType: Schema.optionalKey(
    Schema.Literals([
      'Primary',
      'Secondary',
      'TextOnly',
      'CloseButton',
      'Option',
      'OptionExtra',
      'FoodSafety',
    ]).annotate({ description: 'Display type of button' }),
  ),
  data: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Data to post back (for use with type: ChapiPost).' }),
  ),
  department: Schema.optionalKey(
    Schema.String.annotate({ description: 'LiveChat department (for use with type: LiveChat)' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique but meaningful id for the action' }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes to pass to LiveChat (for use with type: LiveChat)',
    }),
  ),
  postText: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Paragraphs to display after button' }),
  ),
  preText: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Paragraphs to display before button' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Caption for the button' })),
  type: Schema.optionalKey(
    Schema.Literals([
      'LogIn',
      'Call',
      'Chatbot',
      'LiveChat',
      'ChapiGet',
      'ChapiPost',
      'Link',
      'HelpArticleLink',
      'EndFlow',
      'Email',
      'Deferred',
      'OpenModal',
      'CloseModal',
      'NoAction',
    ]).annotate({ description: 'The type of action a button tap invokes' }),
  ),
})
  .annotate({
    description:
      'Represents a possible action (i.e. button) on personalised help home page or as part of a flow',
  })
  .annotate({ identifier: 'HelpAction' })

export type HelpAction = Schema.Schema.Type<typeof HelpActionSchema>

export const ExperimentEventSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique but meaningful id for the experiment' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'A name that describes the experiment' }),
  ),
  parentId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The parent experiment id of the current experiment' }),
  ),
  platform: Schema.optionalKey(
    Schema.String.annotate({ description: 'The platform where the experiment comes from' }),
  ),
  variantName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the variant the user is bucketed into' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the running experiment' }),
  ),
})
  .annotate({
    description:
      'Represents a possible experiment event on personalised help attached to customisation or to a Help Action. This will be sent from the client as an ExperimentV2 Google Analytics event',
  })
  .annotate({ identifier: 'ExperimentEvent' })

export type ExperimentEvent = Schema.Schema.Type<typeof ExperimentEventSchema>

export const FlowStepBaseSchema = Schema.Struct({
  closeButton: Schema.optionalKey(HelpActionSchema),
  experimentEvents: Schema.optionalKey(
    Schema.Array(ExperimentEventSchema).annotate({
      description: 'list of experiments running for this client',
    }),
  ),
  screenEvent: Schema.optionalKey(
    Schema.Struct({
      dataLayer: Schema.optionalKey(
        Schema.Struct({ screenName: Schema.optionalKey(Schema.String) }),
      ),
    }),
  ),
  title: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Abstract base schema for flow steps.' })
  .annotate({ identifier: 'FlowStepBase' })

export type FlowStepBase = Schema.Schema.Type<typeof FlowStepBaseSchema>

export const BadItemIssueSelectionStepSchema = (() => {
  const M0 = FlowStepBaseSchema
  const M1 = Schema.Struct({
    actions: Schema.optionalKey(
      Schema.Array(HelpActionSchema).annotate({ description: 'Array of actions (i.e. buttons)' }),
    ),
    body: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Array of paragraphs for body text' }),
    ),
    foodSafetyAction: Schema.optionalKey(
      HelpActionSchema.annotate({ description: 'Action that opens Food Safety info' }),
    ),
    header: Schema.optionalKey(Schema.String.annotate({ description: 'Display header' })),
    issueOptionActions: Schema.optionalKey(
      Schema.Array(HelpActionSchema.annotate({ description: 'Array of items to choose' })).annotate(
        { description: 'Array of actions that select the issue' },
      ),
    ),
    leaveReviewAction: Schema.optionalKey(
      HelpActionSchema.annotate({ description: 'Action to leave a review' }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      'Flow step used for selecting the issue (e.g. missing / cold) when complaining about order items',
  })
  .annotate({ identifier: 'BadItemIssueSelectionStep' })

export type BadItemIssueSelectionStep = Schema.Schema.Type<typeof BadItemIssueSelectionStepSchema>

export const BadRequestMarketingResponseSchema = Schema.Unknown.annotate({
  description: '400 Bad Request Returned',
  jsonSchemaExamples: [
    {
      errors: [{ description: 'Bad Request', errorCode: '400' }],
      faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
      message: 'Unable to process the request.',
    },
  ],
}).annotate({ identifier: 'BadRequestMarketingResponse' })

export type BadRequestMarketingResponse = Schema.Schema.Type<
  typeof BadRequestMarketingResponseSchema
>

export const BasketErrorTypeSchema = Schema.Literals([
  'Unknown',
  'MenuNotFound',
  'BasketNotRetrieved',
  'BasketNotMapped',
  'BasketNotDeserialised',
  'BasketErrorsNotDeserialised',
  'InvalidBasketItems',
  'BasketNotCreated',
  'InvalidBasketUpdateRequest',
  'ProductNotFound',
  'ProductNotUpdated',
  'ZipcodeNotUpdated',
  'ServiceTypeNotUpdated',
  'ProductNotAdded',
  'ProductsNotAdded',
  'MaximumBasketSizeReached',
  'MinimumBasketSizeReached',
  'OrderItemNotRemoved',
  'NoAvailableMenu',
  'RestaurantDoesNotDeliverToLocation',
  'InvalidLocation',
  'OrderItemNotFound',
  'PartialProductsUpdate',
  'AllProductsUpdateFailed',
  'ProductsNotRemoved',
  'InvalidCreateBasketRequest',
  'BasketNotFound',
]).annotate({ identifier: 'BasketErrorType' })

export type BasketErrorType = Schema.Schema.Type<typeof BasketErrorTypeSchema>

export const BasketErrorResponseSchema = Schema.Struct({
  ErrorType: Schema.optionalKey(BasketErrorTypeSchema),
  InnerErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ErrorType: Schema.optionalKey(BasketErrorTypeSchema),
        Message: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  Message: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: 'BasketErrorResponse' })

export type BasketErrorResponse = Schema.Schema.Type<typeof BasketErrorResponseSchema>

export const BasketGeoLocationSchema = Schema.Struct({
  Latitude: Schema.optionalKey(Schema.Number),
  Longitude: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'BasketGeoLocation' })

export type BasketGeoLocation = Schema.Schema.Type<typeof BasketGeoLocationSchema>

export const BasketLocationSchema = Schema.Struct({
  GeoLocation: Schema.optionalKey(
    Schema.NullOr(BasketGeoLocationSchema).annotate({
      description: 'Not available across platform yet, but applied for future proofing.',
    }),
  ),
  ZipCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BasketLocation' })

export type BasketLocation = Schema.Schema.Type<typeof BasketLocationSchema>

export const ExperimentValueSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the experiment.' }),
  variant: Schema.String.annotate({
    description:
      'The value that the user has been bucketed into, also known as the variant. For\r\nexample in an A/B test, this would be "A" or "B".',
  }),
})
  .annotate({ description: 'Defines data related to an experiment.' })
  .annotate({ identifier: 'ExperimentValue' })

export type ExperimentValue = Schema.Schema.Type<typeof ExperimentValueSchema>

export const BasketProductsRequestSchema = Schema.Struct({
  productIds: Schema.Array(Schema.String).annotate({
    description: "An array of product ids that are in the user's basket.",
  }),
  restaurantId: Schema.String.annotate({
    description: 'The id of the restaurant that the recommendations are for.',
  }),
  userExperimentValues: Schema.Array(ExperimentValueSchema).annotate({
    description:
      'An array of experiment name/variant values that the user is part of.\r\nIf none of these match the experiment names that the Cross Sell API\r\nknows about, an error will be thrown.',
  }),
})
  .annotate({
    description:
      "Describes a request for product recommendations based on products in a user's basket.",
  })
  .annotate({ identifier: 'BasketProductsRequest' })

export type BasketProductsRequest = Schema.Schema.Type<typeof BasketProductsRequestSchema>

export const BasketTotalsSchema = Schema.Struct({
  SubTotal: Schema.optionalKey(Schema.Number),
  Total: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'BasketTotals' })

export type BasketTotals = Schema.Schema.Type<typeof BasketTotalsSchema>

export const CategoryOfferSchema = Schema.Struct({
  CategoryId: Schema.optionalKey(Schema.String),
  DiscountType: Schema.optionalKey(Schema.String.annotate({ description: 'The type of discount' })),
  DiscountValue: Schema.optionalKey(Schema.Number),
  OfferId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The unique identifier of underlying consumer offers, if applicable',
    }),
  ),
  ProductId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of product qualified for discount',
    }),
  ),
}).annotate({ identifier: 'CategoryOffer' })

export type CategoryOffer = Schema.Schema.Type<typeof CategoryOfferSchema>

export const ModifierSchema = Schema.Struct({
  MaximumAdditionalModifiers: Schema.Number,
  ModifierId: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
  TotalPrice: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'Modifier' })

export type Modifier = Schema.Schema.Type<typeof ModifierSchema>

export const ModifierGroupSchema = Schema.Struct({
  MinimumChoices: Schema.Number,
  ModifierGroupId: Schema.optionalKey(Schema.String),
  Modifiers: Schema.optionalKey(Schema.Array(ModifierSchema)),
}).annotate({ identifier: 'ModifierGroup' })

export type ModifierGroup = Schema.Schema.Type<typeof ModifierGroupSchema>

export const RemovedIngredientSchema = Schema.Struct({
  Details: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RemovedIngredient' })

export type RemovedIngredient = Schema.Schema.Type<typeof RemovedIngredientSchema>

export const DealProductSchema = Schema.Struct({
  ModifierGroups: Schema.optionalKey(Schema.NullOr(Schema.Array(ModifierGroupSchema))),
  Name: Schema.optionalKey(Schema.String),
  ProductId: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
  RemovedIngredients: Schema.optionalKey(Schema.NullOr(Schema.Array(RemovedIngredientSchema))),
  TotalPrice: Schema.optionalKey(Schema.Number),
  Variation: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'DealProduct' })

export type DealProduct = Schema.Schema.Type<typeof DealProductSchema>

export const DealGroupSchema = Schema.Struct({
  DealGroupId: Schema.optionalKey(Schema.String),
  Products: Schema.optionalKey(Schema.Array(DealProductSchema)),
}).annotate({ identifier: 'DealGroup' })

export type DealGroup = Schema.Schema.Type<typeof DealGroupSchema>

export const DealSchema = Schema.Struct({
  BasketProductIds: Schema.optionalKey(Schema.Array(Schema.String)),
  CategoryId: Schema.optionalKey(Schema.String),
  DealGroups: Schema.optionalKey(Schema.Array(DealGroupSchema)),
  Name: Schema.optionalKey(Schema.String),
  ProductId: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
  TotalPrice: Schema.optionalKey(Schema.Number),
  Variation: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Deal' })

export type Deal = Schema.Schema.Type<typeof DealSchema>

export const PaymentDirectivesSchema = Schema.Struct({
  DisableCashPayment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if cash payment option should be disabled' }),
  ),
})
  .annotate({ description: 'The directives for payment component' })
  .annotate({ identifier: 'PaymentDirectives' })

export type PaymentDirectives = Schema.Schema.Type<typeof PaymentDirectivesSchema>

export const ProductSchema = Schema.Struct({
  BasketProductIds: Schema.optionalKey(Schema.Array(Schema.String)),
  CategoryId: Schema.optionalKey(Schema.String),
  ModifierGroups: Schema.optionalKey(Schema.NullOr(Schema.Array(ModifierGroupSchema))),
  Name: Schema.optionalKey(Schema.String),
  ProductId: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
  RemovedIngredients: Schema.optionalKey(Schema.NullOr(Schema.Array(RemovedIngredientSchema))),
  TotalPrice: Schema.optionalKey(Schema.Number),
  Variation: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Product' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const InvalidProductSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  ProductId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'InvalidProduct' })

export type InvalidProduct = Schema.Schema.Type<typeof InvalidProductSchema>

export const ItemDiscountSchema = Schema.StructWithRest(
  Schema.Struct({
    discountPercentage: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The discount percentage applied.' }),
    ),
    modifierGroups: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ModifierGroupSchema)).annotate({
        description: 'The collection of preselected modifier groups for the item.',
      }),
    ),
    productId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the discounted product item.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['discountPercentage', 'modifierGroups', 'productId'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        discountPercentage: 100,
        modifierGroups: [
          {
            MinimumChoices: 1,
            ModifierGroupId: 'modifier111',
            Modifiers: [
              {
                MaximumAdditionalModifiers: 0,
                ModifierId: 'NoSugar11',
                Quantity: 1,
                TotalPrice: 0,
              },
            ],
          },
        ],
        productId: 'Lemonade1234',
      },
    ],
  })
  .annotate({ identifier: 'ItemDiscount' })

export type ItemDiscount = Schema.Schema.Type<typeof ItemDiscountSchema>

export const ItemDiscountPromptSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of offer to show in prompt for customer',
      }),
    ),
    header: Schema.optionalKey(
      Schema.String.annotate({ description: 'The header to show in prompt for customer' }),
    ),
    itemDiscounts: Schema.optionalKey(
      Schema.Array(ItemDiscountSchema).annotate({
        description: 'The array of items with discounts',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'The title to show in prompt for customer' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'header', 'itemDiscounts', 'title'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        description: 'Get free lemonade with Super Burger',
        header: 'Free item!',
        itemDiscounts: [
          {
            discountPercentage: 100,
            modifierGroups: [
              {
                MinimumChoices: 1,
                ModifierGroupId: 'modifier111',
                Modifiers: [
                  {
                    MaximumAdditionalModifiers: 0,
                    ModifierId: 'NoSugar11',
                    Quantity: 1,
                    TotalPrice: 0,
                  },
                ],
              },
            ],
            productId: 'Lemonade1234',
          },
        ],
        title: 'Get free lemonade',
      },
    ],
  })
  .annotate({ identifier: 'ItemDiscountPrompt' })

export type ItemDiscountPrompt = Schema.Schema.Type<typeof ItemDiscountPromptSchema>

export const OfflineProductSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  ProductId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OfflineProduct' })

export type OfflineProduct = Schema.Schema.Type<typeof OfflineProductSchema>

export const PromptsSchema = Schema.Struct({
  DiscountApplied: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({ Amount: Schema.optionalKey(Schema.Number) })),
  ),
  InvalidProducts: Schema.optionalKey(Schema.Array(InvalidProductSchema)),
  ItemDiscounts: Schema.optionalKey(
    Schema.Array(ItemDiscountPromptSchema).annotate({
      description: 'Collection of item discount prompts to be shown customer',
    }),
  ),
  Offers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        DiscountValue: Schema.optionalKey(Schema.Number),
        OfferType: Schema.optionalKey(Schema.String),
        QualifyingValue: Schema.optionalKey(Schema.Number),
        ToSpendValue: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  OfflineProducts: Schema.optionalKey(Schema.Array(OfflineProductSchema)),
  RequiresOther: Schema.optionalKey(Schema.Boolean),
  SpendMore: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        MinimumOrderAmount: Schema.optionalKey(Schema.Number),
        ToSpend: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
}).annotate({ identifier: 'Prompts' })

export type Prompts = Schema.Schema.Type<typeof PromptsSchema>

export const RestaurantOfferSchema = Schema.Struct({
  ConsumerSegment: Schema.String.annotate({
    description: 'Consumer Segment to which offer applies',
    jsonSchemaExamples: ['NewToRestaurant'],
  }),
  DiscountApplied: Schema.Number.annotate({ description: 'The money value discount' }),
  DiscountCode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The unique code of the discount, acts as a lock object at payment stage',
    }),
  ),
  DiscountValue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The percentage value discount. Returned 0 when offer is not of Percent type',
    }),
  ),
  OfferId: Schema.String.annotate({ description: 'The unique identifier of the offer' }),
  OfferType: Schema.String.annotate({ description: 'The type of the offer' }),
}).annotate({ identifier: 'RestaurantOffer' })

export type RestaurantOffer = Schema.Schema.Type<typeof RestaurantOfferSchema>

export const BasketSummarySchema = Schema.Struct({
  BasketTotals: Schema.optionalKey(Schema.Struct({})),
  CategoryOffers: Schema.optionalKey(Schema.Array(CategoryOfferSchema)),
  Deals: Schema.optionalKey(Schema.Array(DealSchema)),
  DeliveryCharge: Schema.optionalKey(Schema.Number),
  MaximumAdditionalOrderItems: Schema.Number,
  PaymentDirectives: Schema.optionalKey(
    PaymentDirectivesSchema.annotate({
      description: 'The directives to payment component',
      jsonSchemaExamples: [{ DisableCashPayment: true }],
    }),
  ),
  Products: Schema.optionalKey(Schema.Array(ProductSchema)),
  Prompts: Schema.optionalKey(Schema.NullOr(PromptsSchema)),
  RestaurantOffers: Schema.optionalKey(
    Schema.Array(RestaurantOfferSchema).annotate({
      description: 'The list of restaurant offers',
      jsonSchemaExamples: [
        [
          {
            ConsumerSegment: 'NewToRestaurant',
            DiscountApplied: 8.37,
            DiscountValue: 20,
            OfferId: 'ftcOfferId75',
            OfferType: 'Percent',
          },
          {
            ConsumerSegment: 'All',
            DiscountApplied: 28.37,
            DiscountCode: 'mgt36rtp8VoucherCode',
            DiscountValue: 0,
            OfferId: 'stampCardLoyaltyCampaignOfferId287',
            OfferType: 'StampCard',
          },
        ],
      ],
    }),
  ),
}).annotate({ identifier: 'BasketSummary' })

export type BasketSummary = Schema.Schema.Type<typeof BasketSummarySchema>

export const BasketResponseSchema = Schema.Struct({
  BasketId: Schema.optionalKey(Schema.String),
  BasketSummary: Schema.optionalKey(
    BasketSummarySchema.annotate({
      description: 'Information for displaying the basket to the user.',
    }),
  ),
  CreateDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' }),
  ),
  IsOrderable: Schema.optionalKey(Schema.Boolean),
  MenuGroupId: Schema.optionalKey(Schema.String),
  RestaurantSeoName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A unique per tenant identifier for a restaurant used for external operations.',
    }),
  ),
  ServiceType: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'The response object for all basket endpoints.' })
  .annotate({ identifier: 'BasketResponse' })

export type BasketResponse = Schema.Schema.Type<typeof BasketResponseSchema>

export const BenderErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'Error Title' })),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error Message Text' })),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: 'BenderErrorResponse' })

export type BenderErrorResponse = Schema.Schema.Type<typeof BenderErrorResponseSchema>

export const BenderFlexStateTypeSchema = Schema.Literals([
  'CODE_RED',
  'OPEN',
  'SEEKING',
  'CLOSED',
  'Off',
])
  .annotate({
    description:
      '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
  })
  .annotate({ identifier: 'BenderFlexStateType' })

export type BenderFlexStateType = Schema.Schema.Type<typeof BenderFlexStateTypeSchema>

export const FlexStateTypeSchema = Schema.Literals(['CODE_RED', 'OPEN', 'SEEKING']).annotate({
  identifier: 'FlexStateType',
})

export type FlexStateType = Schema.Schema.Type<typeof FlexStateTypeSchema>

export const SettingsFlexStatesSchema = Schema.Struct({
  averageAssignableJobLoad: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Average assignable Job load for given state type',
    }),
  ),
  flexStateType: Schema.optionalKey(
    FlexStateTypeSchema.annotate({ description: 'Flex State Type Options' }),
  ),
  triggerUsage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Usage percentage for given state type' }),
  ),
}).annotate({ identifier: 'SettingsFlexStates' })

export type SettingsFlexStates = Schema.Schema.Type<typeof SettingsFlexStatesSchema>

export const BenderSettingsSchema = Schema.Struct({
  benderStatus: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Bender On/Off Status' }),
  ),
  deliveryZoneId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bender Settings Delivery Zone Id' }),
  ),
  protectionThreshold: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of hours of Threshold protection' }),
  ),
  settingsFlexStates: Schema.optionalKey(
    SettingsFlexStatesSchema.annotate({
      description: 'Flex states information for given Delivery Zone Id',
    }),
  ),
  targetUsage: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Minimum target Usage Percentage' }),
  ),
})
  .annotate({ description: 'The bender settings object for all endpoints.' })
  .annotate({ identifier: 'BenderSettings' })

export type BenderSettings = Schema.Schema.Type<typeof BenderSettingsSchema>

export const BenderSettingsListSchema = Schema.Struct({
  benderSettingsList: Schema.optionalKey(
    Schema.Array(BenderSettingsSchema).annotate({ description: 'List of Bender Settings' }),
  ),
})
  .annotate({ description: 'Bender Settings List' })
  .annotate({ identifier: 'BenderSettingsList' })

export type BenderSettingsList = Schema.Schema.Type<typeof BenderSettingsListSchema>

export const BonusTypeSchema = Schema.Literal('TOP_UP_PROMOTION')
  .annotate({
    description:
      "Types of bonuses that may be granted to the courier. <p>TOP_UP_PROMOTION - In order to calculate top up promotion skip has a database table containing required acceptance rate and top up value for each existing delivery zone, when the courier's order acceptance rate is greater than the required acceptance rate and the total value is lower than top up value for that given delivery zone, the courier will be granted the difference between the top up value and total order value, know as top up promotion.</p>",
  })
  .annotate({ identifier: 'BonusType' })

export type BonusType = Schema.Schema.Type<typeof BonusTypeSchema>

export const BonusSummarySchema = Schema.Struct({
  type: Schema.optionalKey(
    BonusTypeSchema.annotate({
      description: 'Types of bonuses that may be granted to the courier.',
    }),
  ),
  value: Schema.optionalKey(Schema.Number.annotate({ description: 'Bonus value' })),
})
  .annotate({ description: 'The zone profile object for a given delivery zone.' })
  .annotate({ identifier: 'BonusSummary' })

export type BonusSummary = Schema.Schema.Type<typeof BonusSummarySchema>

export const BringOnlineRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Any additional information' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['comment'].includes(key))))
  .annotate({ identifier: 'BringOnlineRequest' })

export type BringOnlineRequest = Schema.Schema.Type<typeof BringOnlineRequestSchema>

export const CallReceivedOrUpdatedModelSchema = Schema.Struct({
  callSid: Schema.optionalKey(
    Schema.String.annotate({ description: 'UID used by Twilio, identifying a phone call' }),
  ),
  callStep: Schema.optionalKey(Schema.String.annotate({ description: 'CallStep' })),
  callerId: Schema.optionalKey(Schema.String.annotate({ description: "Caller's phone number" })),
  orderId: Schema.optionalKey(Schema.String.annotate({ description: 'Legacy/friendly Order ID' })),
  queryType: Schema.optionalKey(Schema.String.annotate({ description: 'QueryType' })),
  resolution: Schema.optionalKey(Schema.String.annotate({ description: 'Resolution' })),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contains the status of the order, if known' }),
  ),
  tags: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Open-ended tag collection, for on-the-fly adjustment of data slicing; comma separated.',
    }),
  ),
}).annotate({ identifier: 'CallReceivedOrUpdatedModel' })

export type CallReceivedOrUpdatedModel = Schema.Schema.Type<typeof CallReceivedOrUpdatedModelSchema>

export const CallerInformationCallRequestSchema = Schema.Struct({
  accountSid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The SID of the Twilio Account that created the Call resource',
    }),
  ),
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Twilio API version used to start a new TwiML session',
    }),
  ),
  callSid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the call, generated by Twilio',
    }),
  ),
  callStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'A descriptive status for the call' }),
  ),
  called: Schema.optionalKey(Schema.String.annotate({ description: 'The caller identifier' })),
  calledCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the called sender' }),
  ),
  calledState: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state of the called sender' }),
  ),
  caller: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name or phone number of the caller' }),
  ),
  callerCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the called sender' }),
  ),
  digits: Schema.optionalKey(
    Schema.String.annotate({ description: 'The digits that caller entered on their keypad' }),
  ),
  direction: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string describing the direction of the call' }),
  ),
  finishedOnKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Gets or sets a value that caller pressed to submit their digits input',
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number or client identifier to use as the caller id',
    }),
  ),
  fromCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the called sender' }),
  ),
  to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number, SIP address, or client identifier to call',
    }),
  ),
  toCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the recipient' }),
  ),
}).annotate({ identifier: 'CallerInformationCallRequest' })

export type CallerInformationCallRequest = Schema.Schema.Type<
  typeof CallerInformationCallRequestSchema
>

export const CancelOrderResolutionSchema = Schema.Struct({
  ReasonCode: Schema.optionalKey(
    Schema.Literals([
      'NewAddressNotWithinDeliveryArea',
      'UnableToReprepare',
      'DriverNoLongerAvailable',
      'AreaIsUnsafe',
      'CustomerDoesnotWantOrderAnymore',
    ]).annotate({ description: 'The reason the order has been cancelled' }),
  ),
}).annotate({ identifier: 'CancelOrderResolution' })

export type CancelOrderResolution = Schema.Schema.Type<typeof CancelOrderResolutionSchema>

export const CancellationInitiatedBySchema = Schema.Literals([
  'Unknown',
  'Restaurant',
  'Customer',
  'System',
])
  .annotate({ description: 'Who initiated the cancellation' })
  .annotate({ identifier: 'CancellationInitiatedBy' })

export type CancellationInitiatedBy = Schema.Schema.Type<typeof CancellationInitiatedBySchema>

export const CancellationReasonSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'rest_cancelled_out_of_stock',
          'rest_cancelled_drivers_unavailable',
          'rest_cancelled_customer_requested',
          'rest_cancelled_customer_absent',
          'rest_cancelled_fake_order',
          'rest_cancelled_other',
          'cust_cancelled_delivery_too_long',
          'cust_cancelled_made_mistake',
          'cust_cancelled_other',
          'cust_cancelled_changed_mind',
          'deleted_system_error',
          'deleted_test_order',
          'deleted_rejected_by_restaurant',
        ]),
      ).annotate({ description: 'Reason for order cancellation' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Any additional comments' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['code', 'description'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CancellationReason' })

export type CancellationReason = Schema.Schema.Type<typeof CancellationReasonSchema>

export const CancellationRestaurantTransactionTypeSchema = Schema.Literals([
  'Unknown',
  'Compensation',
  'Fee',
])
  .annotate({ description: 'The transaction type' })
  .annotate({ identifier: 'CancellationRestaurantTransactionType' })

export type CancellationRestaurantTransactionType = Schema.Schema.Type<
  typeof CancellationRestaurantTransactionTypeSchema
>

export const CancellationRestaurantTransactionSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The total amount of the transaction' }),
    ),
    percentage: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The percentage of the order value of the transaction',
      }),
    ),
    type: Schema.optionalKey(
      CancellationRestaurantTransactionTypeSchema.annotate({
        description: 'The type of cancellation transaction',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['amount', 'percentage', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CancellationRestaurantTransaction' })

export type CancellationRestaurantTransaction = Schema.Schema.Type<
  typeof CancellationRestaurantTransactionSchema
>

export const CancellationInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    canRequestCompensation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Can the restaurant claim compensation for this cancellation',
      }),
    ),
    hasRequestedCompensation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Has the restaurant claimed compensation for this cancellation',
      }),
    ),
    initiatedBy: Schema.optionalKey(
      CancellationInitiatedBySchema.annotate({
        description: 'Whether cancellation has been initiated by restaurant or consumer',
      }),
    ),
    reason: Schema.optionalKey(
      Schema.NullOr(CancellationReasonSchema).annotate({ description: 'Reason for cancellation' }),
    ),
    restaurantAware: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is restaurant already aware of the cancellation' }),
    ),
    restaurantTransaction: Schema.optionalKey(
      Schema.NullOr(CancellationRestaurantTransactionSchema).annotate({
        description: 'Potential compensation or fee applied to the restaurant for the cancellation',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'canRequestCompensation',
          'hasRequestedCompensation',
          'initiatedBy',
          'reason',
          'restaurantAware',
          'restaurantTransaction',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CancellationInfo' })

export type CancellationInfo = Schema.Schema.Type<typeof CancellationInfoSchema>

export const PolicyEligibilitySchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'BlockBlacklistedRestaurants',
          'BlockCashCancellationBlacklistedRestaurants',
          'BlockCashOrders',
          'CashCancellationsAreWithinAllowedThreshold',
          'CashOrderInTheWindowAfterAcceptance',
          'MaxCancellationsPerCustomer',
          'MaxCancellationsPerRestaurant',
          'EvaluateMaxOrderValue',
          'NotInTheWindowAfterAcceptance',
          'OrderCancelledStatePolicy',
          'IsRestaurantCancellationCapable',
        ]),
      ).annotate({ description: 'Policy rule name' }),
    ),
    passed: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Passed or not' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['code', 'passed'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PolicyEligibility' })

export type PolicyEligibility = Schema.Schema.Type<typeof PolicyEligibilitySchema>

export const PolicyFeeSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Amount to be returned in local currency' }),
    ),
    justificationCode: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'CancellationOutsideWindow',
          'UnChargeableReason',
          'EmptyAcceptedAt',
          'CancellationInsideWindow',
        ]),
      ).annotate({ description: 'Justification code' }),
    ),
    percentage: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Percentage to be returned' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['amount', 'justificationCode', 'percentage'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PolicyFee' })

export type PolicyFee = Schema.Schema.Type<typeof PolicyFeeSchema>

export const PolicyOutcomeSchema = Schema.StructWithRest(
  Schema.Struct({
    decision: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['Offered', 'Declined'])).annotate({
        description: 'Decision after policy run',
      }),
    ),
    fee: Schema.optionalKey(
      PolicyFeeSchema.annotate({ description: 'Fee details after the policy run' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['decision', 'fee'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PolicyOutcome' })

export type PolicyOutcome = Schema.Schema.Type<typeof PolicyOutcomeSchema>

export const PolicyResultSchema = Schema.StructWithRest(
  Schema.Struct({
    eligibility: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PolicyEligibilitySchema)).annotate({
        description: 'Eligibility details',
      }),
    ),
    outcome: Schema.optionalKey(
      PolicyOutcomeSchema.annotate({ description: 'Result of the policy run' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['eligibility', 'outcome'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PolicyResult' })

export type PolicyResult = Schema.Schema.Type<typeof PolicyResultSchema>

export const CancellationResolutionSchema = Schema.StructWithRest(
  Schema.Struct({
    at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Creation date and time of the cancellation in ISO 8601 format' }),
    ),
    by: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['Agent', 'Restaurant', 'System'])).annotate({
        description: 'Role of cancellation requester',
      }),
    ),
    feeApplied: Schema.optionalKey(Schema.Number.annotate({ description: 'Approved amount' })),
    notes: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Additional notes' }),
    ),
    state: Schema.optionalKey(
      Schema.NullOr(Schema.Literal('Approved')).annotate({
        description: 'State of the cancellation resolution',
      }),
    ),
    userName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'User name who created this cancellation',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['at', 'by', 'feeApplied', 'notes', 'state', 'userName'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CancellationResolution' })

export type CancellationResolution = Schema.Schema.Type<typeof CancellationResolutionSchema>

export const CancellationQueryResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    comments: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Additional comments' }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Cancellation query creation date and time in ISO 8601 format' }),
    ),
    orderId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The id of the order' }),
    ),
    policyResult: Schema.optionalKey(
      PolicyResultSchema.annotate({ description: 'Result of the policy run' }),
    ),
    reasonCode: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'rest_cancelled_customer_requested',
          'rest_cancelled_customer_absent',
          'rest_cancelled_out_of_stock',
          'rest_cancelled_drivers_unavailable',
          'rest_cancelled_fake_order',
          'rest_cancelled_too_busy',
          'rest_cancelled_other',
        ]),
      ).annotate({ description: 'Reason for order cancellation' }),
    ),
    resolution: Schema.optionalKey(
      CancellationResolutionSchema.annotate({
        description: 'Resolution of this cancellation querry',
      }),
    ),
    state: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['New', 'Offered', 'Declined', 'Approved'])).annotate({
        description: 'Cancellation query outcome',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'comments',
          'createdAt',
          'orderId',
          'policyResult',
          'reasonCode',
          'resolution',
          'state',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CancellationQueryResponse' })

export type CancellationQueryResponse = Schema.Schema.Type<typeof CancellationQueryResponseSchema>

export const CategoriesResponseSchema = Schema.Array(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Category description.' }),
    ),
    Id: Schema.optionalKey(Schema.String.annotate({ description: 'Category identifier.' })),
    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Category name.' })),
  }),
)
  .annotate({ description: 'Categories of products for given restaurant.' })
  .annotate({ identifier: 'CategoriesResponse' })

export type CategoriesResponse = Schema.Schema.Type<typeof CategoriesResponseSchema>

export const CategoryBaseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the category.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier at menu level for a given category.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the category.' })),
})
  .annotate({ jsonSchemaExamples: [{ description: '', id: '3', name: 'Starters' }] })
  .annotate({ identifier: 'CategoryBase' })

export type CategoryBase = Schema.Schema.Type<typeof CategoryBaseSchema>

export const CategorySchema = (() => {
  const M0 = CategoryBaseSchema
  const M1 = Schema.Struct({
    itemIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The ids of the menu items that are within the category. Each id must be unique within the category.',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        description: '',
        id: '3',
        itemIds: ['65143901', '65143902', '65143903', '65143904', '65143905'],
        name: 'Starters',
      },
    ],
  })
  .annotate({ identifier: 'Category' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const CategoryRequestSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the Category' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Category' })),
})
  .annotate({ jsonSchemaExamples: [{ Id: '21', Name: 'Pizzas' }] })
  .annotate({ identifier: 'CategoryRequest' })

export type CategoryRequest = Schema.Schema.Type<typeof CategoryRequestSchema>

export const CategoryResponseSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the Category' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Category' })),
})
  .annotate({ jsonSchemaExamples: [{ Id: '21', Name: 'Pizzas' }] })
  .annotate({ identifier: 'CategoryResponse' })

export type CategoryResponse = Schema.Schema.Type<typeof CategoryResponseSchema>

export const ChangeRestaurantContactsRequestSchema = Schema.Struct({
  ownerMobileNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Restaurant owner mobile phone number in E.164 format.',
    }),
  ),
  restaurantEmailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Restaurant email address' }),
  ),
  restaurantPhoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Restaurant phone number in E.164 format.' }),
  ),
})
  .annotate({
    description: 'Request containing new restaurant and owner contact details',
    jsonSchemaExamples: [
      {
        ownerMobileNumber: '+14151231234',
        restaurantEmailAddress: 'super-kebab@gmail.com',
        restaurantPhoneNumber: '+14151231234',
      },
    ],
  })
  .annotate({ identifier: 'ChangeRestaurantContactsRequest' })

export type ChangeRestaurantContactsRequest = Schema.Schema.Type<
  typeof ChangeRestaurantContactsRequestSchema
>

export const ChangeRestaurantLogoRequestSchema = Schema.Struct({
  fileKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to the file that was uploaded to the AWS S3 bucket',
    }),
  ),
})
  .annotate({
    description: 'Request containing path to new logo file that was  uploaded to AWS S3 bucket',
    jsonSchemaExamples: [{ fileKey: 'ASIASJNB7IVSWQWRLQEQ_logo.jpeg' }],
  })
  .annotate({ identifier: 'ChangeRestaurantLogoRequest' })

export type ChangeRestaurantLogoRequest = Schema.Schema.Type<
  typeof ChangeRestaurantLogoRequestSchema
>

export const ChangeRestaurantMenuItemsRequestSchema = Schema.Struct({
  containsAllergensInfomation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The value indicating whether request has changes of allergen information',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The message with the details of what needs to be changed in the menu (item/section/category)',
    }),
  ),
})
  .annotate({
    description:
      'Request containing information about what to change in the restaurant menu (item/section/category)',
    jsonSchemaExamples: [
      {
        containsAllergensInfomation: true,
        message: 'Change name from "Meat burger" to "Vegan burger"',
      },
    ],
  })
  .annotate({ identifier: 'ChangeRestaurantMenuItemsRequest' })

export type ChangeRestaurantMenuItemsRequest = Schema.Schema.Type<
  typeof ChangeRestaurantMenuItemsRequestSchema
>

export const ChangeRestaurantMenuPricesRequestSchema = Schema.Struct({
  fileKeys: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Path to the file that was uploaded to the certain AWS S3 bucket',
      }),
    ).annotate({
      description:
        'Array of paths to the updated menu files that Were uploaded to the AWS S3 bucket',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The message with the details of what prices need to be changed',
    }),
  ),
})
  .annotate({
    description: 'Request containing information about restaurant menu price changes',
    jsonSchemaExamples: [
      {
        fileKeys: ['3c81dq0k9bhj1bn_menu_1.pdf', '1rhj7qhr6fhjgbm_menu_2.pdf'],
        message: 'Change the price of "Meat burger" from 5$ to 7$',
      },
    ],
  })
  .annotate({ identifier: 'ChangeRestaurantMenuPricesRequest' })

export type ChangeRestaurantMenuPricesRequest = Schema.Schema.Type<
  typeof ChangeRestaurantMenuPricesRequestSchema
>

export const CommunicationChannelsSchema = Schema.Literals(['email', 'sms', 'push']).annotate({
  identifier: 'CommunicationChannels',
})

export type CommunicationChannels = Schema.Schema.Type<typeof CommunicationChannelsSchema>

export const ChannelSubscriptionsSchema = Schema.Struct({
  subscribedChannels: Schema.optionalKey(
    Schema.Array(CommunicationChannelsSchema).annotate({
      description: 'The list of channels that the consumer should only be subscribed to.',
    }),
  ),
}).annotate({ identifier: 'ChannelSubscriptions' })

export type ChannelSubscriptions = Schema.Schema.Type<typeof ChannelSubscriptionsSchema>

export const ChannelSubscriptionsWithDerivedFieldSchema = Schema.Struct({
  isDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Are these channel subscriptions the default or have they been set elsewhere. This is a read-only derived field.',
    }),
  ),
  subscribedChannels: Schema.optionalKey(
    Schema.Array(CommunicationChannelsSchema).annotate({
      description: 'The list of channels that are subscribed',
    }),
  ),
}).annotate({ identifier: 'ChannelSubscriptionsWithDerivedField' })

export type ChannelSubscriptionsWithDerivedField = Schema.Schema.Type<
  typeof ChannelSubscriptionsWithDerivedFieldSchema
>

export const CheckedInStateSchema = Schema.Literals(['CHECKED_IN', 'NOT_CHECKED_IN'])
  .annotate({
    description: 'The state of a courier on a shift. A courier might be checked in or not.',
  })
  .annotate({ identifier: 'CheckedInState' })

export type CheckedInState = Schema.Schema.Type<typeof CheckedInStateSchema>

export const Checkout404ErrorSchema = Schema.Struct({
  fault: Schema.optionalKey(
    Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          errors: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.String.annotate({
                  description:
                    'Specific details about the error that may assist you in resolving the issue.',
                }),
                errorCode: Schema.Literals(['TENANT_NOT_SUPPORTED', 'CHECKOUT_NOT_FOUND']).annotate(
                  {
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                  },
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['description', 'errorCode'].includes(key)),
                ),
              )
              .annotate({
                description: 'Details about the error that may assist you in resolving the issue.',
              }),
          ).annotate({
            description: 'List of errors that may assist you in resolving the issues.',
          }),
          faultId: Schema.String.annotate({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
          traceId: Schema.String.annotate({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['errors', 'faultId', 'traceId'].includes(key)),
        ),
      ),
    ).annotate({
      description:
        'A list of values that helps identify this response back to logs, so we can easily find faults.',
    }),
  ),
})
  .annotate({ description: 'An HTTP 404 error response' })
  .annotate({ identifier: 'Checkout404Error' })

export type Checkout404Error = Schema.Schema.Type<typeof Checkout404ErrorSchema>

export const Checkout409ErrorSchema = Schema.Struct({
  fault: Schema.optionalKey(
    Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          errors: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.String.annotate({
                  description:
                    'Specific details about the error that may assist you in resolving the issue.',
                }),
                errorCode: Schema.Literal('CHECKOUT_INVALID').annotate({
                  description:
                    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['description', 'errorCode'].includes(key)),
                ),
              )
              .annotate({
                description: 'Details about the error that may assist you in resolving the issue.',
              }),
          ).annotate({
            description: 'List of errors that may assist you in resolving the issues.',
          }),
          faultId: Schema.String.annotate({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
          traceId: Schema.String.annotate({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['errors', 'faultId', 'traceId'].includes(key)),
        ),
      ),
    ).annotate({
      description:
        'A list of values that helps identify this response back to logs, so we can easily find faults .',
    }),
  ),
})
  .annotate({ description: 'An HTTP 409 error response' })
  .annotate({ identifier: 'Checkout409Error' })

export type Checkout409Error = Schema.Schema.Type<typeof Checkout409ErrorSchema>

export const CheckoutActionSchema = Schema.Struct({
  data: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Action data dictionary. Key value pairs required to make payment.',
    jsonSchemaExamples: [
      {
        braintreeDeviceData: 'someescapedjson',
        deviceId: 'somedeviceid',
        nonce: 'acbd2334',
        payerEmail: 'someemail@paypal.com',
        payerId: 'somepaypalpayerid12345',
      },
    ],
  }),
  type: Schema.String.annotate({
    description:
      'Identifier for the type of action data for the payment method dependant on paymentOptionType.',
  }),
})
  .annotate({
    description:
      'Action data needed to make payment for payment method in use. This data is dependant on the Payment Service Provider and payment method. When used for checkout where fraud-check is required, device-id, payer email and payer identifier should be provided.',
  })
  .annotate({ identifier: 'CheckoutAction' })

export type CheckoutAction = Schema.Schema.Type<typeof CheckoutActionSchema>

export const CheckoutDefaultErrorSchema = Schema.Struct({
  fault: Schema.optionalKey(
    Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          errors: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.String.annotate({
                  description:
                    'Specific details about the error that may assist you in resolving the issue.',
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['description'].includes(key)),
              ),
            ),
          ).annotate({
            description: 'List of errors that may assist you in resolving the issues.',
          }),
          faultId: Schema.String.annotate({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
          traceId: Schema.String.annotate({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['errors', 'faultId', 'traceId'].includes(key)),
        ),
      ),
    ).annotate({
      description:
        'A list of values that helps identify this response back to logs, so we can easily find faults.',
    }),
  ),
})
  .annotate({ description: 'A default HTTP error response' })
  .annotate({ identifier: 'CheckoutDefaultError' })

export type CheckoutDefaultError = Schema.Schema.Type<typeof CheckoutDefaultErrorSchema>

export const CheckoutGet400ErrorSchema = Schema.Struct({
  fault: Schema.optionalKey(
    Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          errors: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.String.annotate({
                  description:
                    'Specific details about the error that may assist you in resolving the issue.',
                }),
                errorCode: Schema.Literals(['TENANT_INVALID', 'CHECKOUT_ID_INVALID']).annotate({
                  description:
                    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['description', 'errorCode'].includes(key)),
                ),
              )
              .annotate({
                description: 'Details about the error that may assist you in resolving the issue.',
              }),
          ).annotate({
            description: 'List of errors that may assist you in resolving the issues.',
          }),
          faultId: Schema.String.annotate({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
          traceId: Schema.String.annotate({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['errors', 'faultId', 'traceId'].includes(key)),
        ),
      ),
    ).annotate({
      description:
        'A list of values that helps identify this response back to logs, so we can easily find faults.',
    }),
  ),
})
  .annotate({ description: 'An HTTP 400 error response' })
  .annotate({ identifier: 'CheckoutGet400Error' })

export type CheckoutGet400Error = Schema.Schema.Type<typeof CheckoutGet400ErrorSchema>

export const CheckoutIssueSchema = Schema.Struct({
  code: Schema.Literals([
    'RESTAURANT_NOT_TAKING_ORDERS',
    'SERVICE_TYPE_UNAVAILABLE',
    'ITEMS_UNORDERABLE',
    'ADDITIONAL_ITEMS_REQUIRED',
    'MINIMUM_ORDER_VALUE_NOT_MET',
    'FULFILMENT_TIME_UNAVAILABLE',
    'LOCATION_UNDELIVERABLE',
    'AGE_VERIFICATION_FAILED',
    'FIRST_NAME_REQUIRED',
    'PHONE_NUMBER_REQUIRED',
    'DATE_OF_BIRTH_REQUIRED',
    'FULFILMENT_TIME_REQUIRED',
    'ADDRESS_LINES_REQUIRED',
    'LOCALITY_REQUIRED',
    'ADMINISTRATIVE_AREA_REQUIRED',
    'POSTAL_CODE_REQUIRED',
    'GEOLOCATION_REQUIRED',
  ]).annotate({ description: 'The issue code' }),
}).annotate({ identifier: 'CheckoutIssue' })

export type CheckoutIssue = Schema.Schema.Type<typeof CheckoutIssueSchema>

export const CheckoutGetResponseSchema = Schema.Struct({
  customer: Schema.Struct({
    firstName: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ description: "Customer's first name. \n\nAlso known as Given Name(s).\n" }),
    ),
    lastName: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({
        description: "Customer's last name (Optional).\n\nAlso known as Family Name.\n",
      }),
    ),
    phoneNumber: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 16, {
            expected: 'a string of at most 16 characters',
          }),
        ),
      ).annotate({
        description:
          "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
      }),
    ),
  }).annotate({
    description:
      'Details of the customer making the purchase.\n\nDetails of the customer will need to be submitted to the service. No default values will be set.\n',
  }),
  fulfilment: Schema.Struct({
    location: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                administrativeArea: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ),
                  ).annotate({
                    description:
                      'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                  }),
                ),
                lines: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ description: 'Represents part of a street address.' }),
                  )
                    .check(Schema.isMinLength(0), Schema.isMaxLength(4))
                    .annotate({
                      description: 'One or more lines representing the street address.',
                    }),
                ),
                locality: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ),
                  ).annotate({
                    description: 'The locality of this address.\n\nAlso known as Town or City.\n',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ),
                  ).annotate({ description: 'Postal code of this address.' }),
                ),
              }),
            ).annotate({
              description: 'The postal address where the customer wants to receive the order.',
            }),
          ),
          geolocation: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                latitude: Schema.Number.annotate({
                  description: 'The latitude of the geographical location.',
                }),
                longitude: Schema.Number.annotate({
                  description: 'The longitude of the geographical location.',
                }),
              }),
            ).annotate({
              description:
                'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
            }),
          ),
        }),
      ).annotate({
        description:
          'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
      }),
    ),
    time: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          asap: Schema.Boolean.annotate({
            description:
              'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
          }),
          scheduled: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                from: Schema.String.annotate({
                  description:
                    'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                }),
                to: Schema.String.annotate({
                  description:
                    'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                }),
              }),
            ).annotate({
              description:
                'Scheduled time the customer wants the order to be fulfilled.\n\nIf ASAP is selected and fulfillable, this will be set to the next available fulfilment time.\n',
            }),
          ),
        }),
      ).annotate({
        description: 'Time the customer wants to receive the order i.e. when order is fulfilled.',
      }),
    ),
  }).annotate({ description: 'How and when the items will be received by the customer.' }),
  isFulfillable: Schema.Boolean.annotate({
    description: 'Whether the proposed order can be placed.',
  }),
  issues: Schema.Array(
    CheckoutIssueSchema.annotate({
      description: 'Represents a single issue associated with the proposed order.',
    }),
  )
    .check(Schema.isMinLength(0), Schema.isMaxLength(18))
    .annotate({
      description:
        'One or more issues associated the proposed order, that may impact whether it can be placed.',
    }),
  restaurant: Schema.Struct({
    availabilityId: Schema.String.annotate({
      description: 'Unique identifier to identify when item(s) are available for ordering.\n',
      jsonSchemaDeprecated: true,
    }),
    id: Schema.String.annotate({ description: 'Unique identifier for the restaurant.' }),
  }).annotate({ description: 'The restaurant selling the items to be purchased.' }),
  serviceType: Schema.Literals(['delivery', 'collection']).annotate({
    description: 'How the order will be dispatched.',
  }),
})
  .annotate({
    description: 'Properties apply to all supported country codes, except where specified.',
  })
  .annotate({ identifier: 'CheckoutGetResponse' })

export type CheckoutGetResponse = Schema.Schema.Type<typeof CheckoutGetResponseSchema>

export const CheckoutIssueAdditionalItemsRequiredSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_AdditionalItemsRequired' })

export type CheckoutIssueAdditionalItemsRequired = Schema.Schema.Type<
  typeof CheckoutIssueAdditionalItemsRequiredSchema
>

export const CheckoutIssueAddressLinesRequiredSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_AddressLinesRequired' })

export type CheckoutIssueAddressLinesRequired = Schema.Schema.Type<
  typeof CheckoutIssueAddressLinesRequiredSchema
>

export const CheckoutIssueAdministrativeAreaRequiredSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_AdministrativeAreaRequired' })

export type CheckoutIssueAdministrativeAreaRequired = Schema.Schema.Type<
  typeof CheckoutIssueAdministrativeAreaRequiredSchema
>

export const CheckoutIssueAgeVerificationFailedSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_AgeVerificationFailed' })

export type CheckoutIssueAgeVerificationFailed = Schema.Schema.Type<
  typeof CheckoutIssueAgeVerificationFailedSchema
>

export const CheckoutIssueDateOfBirthRequiredSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_DateOfBirthRequired' })

export type CheckoutIssueDateOfBirthRequired = Schema.Schema.Type<
  typeof CheckoutIssueDateOfBirthRequiredSchema
>

export const CheckoutIssueFirstNameRequiredSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_FirstNameRequired' })

export type CheckoutIssueFirstNameRequired = Schema.Schema.Type<
  typeof CheckoutIssueFirstNameRequiredSchema
>

export const CheckoutIssueFulfilmentTimeRequiredSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_FulfilmentTimeRequired' })

export type CheckoutIssueFulfilmentTimeRequired = Schema.Schema.Type<
  typeof CheckoutIssueFulfilmentTimeRequiredSchema
>

export const CheckoutIssueFulfilmentTimeUnavailableSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_FulfilmentTimeUnavailable' })

export type CheckoutIssueFulfilmentTimeUnavailable = Schema.Schema.Type<
  typeof CheckoutIssueFulfilmentTimeUnavailableSchema
>

export const CheckoutIssueGeolocationRequiredSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_GeolocationRequired' })

export type CheckoutIssueGeolocationRequired = Schema.Schema.Type<
  typeof CheckoutIssueGeolocationRequiredSchema
>

export const CheckoutIssueItemsUnorderableSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_ItemsUnorderable' })

export type CheckoutIssueItemsUnorderable = Schema.Schema.Type<
  typeof CheckoutIssueItemsUnorderableSchema
>

export const CheckoutIssueLocalityRequiredSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_LocalityRequired' })

export type CheckoutIssueLocalityRequired = Schema.Schema.Type<
  typeof CheckoutIssueLocalityRequiredSchema
>

export const CheckoutIssueLocationUndeliverableSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_LocationUndeliverable' })

export type CheckoutIssueLocationUndeliverable = Schema.Schema.Type<
  typeof CheckoutIssueLocationUndeliverableSchema
>

export const CheckoutIssueMinimumOrderValueNotMetSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      additionalSpendRequired: Schema.Number.annotate({
        description:
          'The amount the customer needs to spend to meet minimum order value. This is in the smallest unit of local currency e.g. pence.',
      }),
      currency: Schema.String.annotate({
        description:
          'The currency in which the value amounts are returned represented in ISO 4217 format.',
      }),
      minimumOrderValue: Schema.Number.annotate({
        description:
          'The minimum order value required to complete an order. This is in the smallest unit of local currency e.g. pence.',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['additionalSpendRequired', 'currency', 'minimumOrderValue'].includes(key),
      ),
    ),
  )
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_MinimumOrderValueNotMet' })

export type CheckoutIssueMinimumOrderValueNotMet = Schema.Schema.Type<
  typeof CheckoutIssueMinimumOrderValueNotMetSchema
>

export const CheckoutIssuePhoneNumberRequiredSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_PhoneNumberRequired' })

export type CheckoutIssuePhoneNumberRequired = Schema.Schema.Type<
  typeof CheckoutIssuePhoneNumberRequiredSchema
>

export const CheckoutIssuePostalCodeRequiredSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_PostalCodeRequired' })

export type CheckoutIssuePostalCodeRequired = Schema.Schema.Type<
  typeof CheckoutIssuePostalCodeRequiredSchema
>

export const CheckoutIssueRestaurantNotTakingOrdersSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_RestaurantNotTakingOrders' })

export type CheckoutIssueRestaurantNotTakingOrders = Schema.Schema.Type<
  typeof CheckoutIssueRestaurantNotTakingOrdersSchema
>

export const CheckoutIssueServiceTypeUnavailableSchema = (() => {
  const M0 = CheckoutIssueSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'CheckoutIssue_ServiceTypeUnavailable' })

export type CheckoutIssueServiceTypeUnavailable = Schema.Schema.Type<
  typeof CheckoutIssueServiceTypeUnavailableSchema
>

export const CheckoutRequestSchema = Schema.Struct({
  action: Schema.optionalKey(
    CheckoutActionSchema.annotate({
      description:
        'Action data needed to make payment for payment method in use. This data is dependant on the Payment Service Provider and payment method. When used for checkout where fraud-check is required, device-id, payer email and payer identifier should be provided.',
    }),
  ),
  paymentOptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to use for saved card payment. Tokens retrieved from order payment options or basket payment options calls on Public API.',
    }),
  ),
  paymentOptionType: Schema.Literals([
    'AccountCredit',
    'AndroidPay',
    'ApplePay',
    'Card',
    'Cash',
    'GooglePay',
    'PayPal',
    'SavedCard',
    'VCO',
  ]).annotate({ description: 'Identifier used to determine method of payment.' }),
  voucherCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Voucher code to apply to order.' }),
  ),
})
  .annotate({ description: 'Details needed to make a payment.' })
  .annotate({ identifier: 'CheckoutRequest' })

export type CheckoutRequest = Schema.Schema.Type<typeof CheckoutRequestSchema>

export const CheckoutResponseSchema = Schema.Struct({
  orderId: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the order.' })),
  result: Schema.optionalKey(
    Schema.Literals(['20000', '40000', '50000']).annotate({
      description:
        'The result of payment attempt. 2xxxx = successful payment. 4xxxxx = validation error, 5xxxx = server error',
    }),
  ),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tenant associated with the consumer.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The UTC timestamp of the date and time that the response was generated at.',
    }),
  ),
})
  .annotate({ description: 'The result of a payment attempt.' })
  .annotate({ identifier: 'CheckoutResponse' })

export type CheckoutResponse = Schema.Schema.Type<typeof CheckoutResponseSchema>

export const CheckoutUpdate400ErrorSchema = Schema.Struct({
  fault: Schema.optionalKey(
    Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          errors: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.String.annotate({
                  description:
                    'Specific details about the error that may assist you in resolving the issue.',
                }),
                errorCode: Schema.Literals([
                  'TENANT_INVALID',
                  'CHECKOUT_ID_INVALID',
                  'INVALID_REQUEST',
                  'FIRST_NAME_INVALID',
                  'LAST_NAME_INVALID',
                  'PHONE_NUMBER_INVALID',
                  'DATE_OF_BIRTH_INVALID',
                  'FULFILMENT_TIME_INVALID',
                  'ADDRESS_LINES_INVALID',
                  'LOCALITY_INVALID',
                  'ADMINISTRATIVE_AREA_INVALID',
                  'POSTAL_CODE_INVALID',
                  'GEOLOCATION_INVALID',
                  'DELIVERY_NOTE_INVALID',
                ]).annotate({
                  description:
                    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['description', 'errorCode'].includes(key)),
                ),
              )
              .annotate({
                description: 'Details about the error that may assist you in resolving the issue.',
              }),
          ).annotate({
            description: 'List of errors that may assist you in resolving the issues.',
          }),
          faultId: Schema.String.annotate({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          }),
          traceId: Schema.String.annotate({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['errors', 'faultId', 'traceId'].includes(key)),
        ),
      ),
    ).annotate({
      description:
        'A list of values that helps identify this response back to logs, so we can easily find faults.',
    }),
  ),
})
  .annotate({ description: 'An HTTP 400 error response' })
  .annotate({ identifier: 'CheckoutUpdate400Error' })

export type CheckoutUpdate400Error = Schema.Schema.Type<typeof CheckoutUpdate400ErrorSchema>

export const CheckoutUpdateRequestSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        dateOfBirth: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "Customer's date of birth represented in ISO 8601 format. If a time is submitted, it will be ignored.\n\nRequired in Australia (AU) and New Zealand (NZ) only for fulfilling an order that contain items being purchased that require age verification.\n",
          }),
        ),
        firstName: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({ description: "Customer's first name. \n\nAlso known as Given Name(s).\n" }),
        ),
        lastName: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({
            description: "Customer's last name (Optional). \n\nAlso known as Family Name.\n",
          }),
        ),
        phoneNumber: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 16, {
                expected: 'a string of at most 16 characters',
              }),
            ),
          ).annotate({
            description:
              "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
          }),
        ),
      }),
    ).annotate({ description: 'Details of the customer making the purchase.' }),
  ),
  fulfilment: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        location: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              address: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    administrativeArea: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ),
                      ).annotate({
                        description:
                          'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                      }),
                    ),
                    lines: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Array(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ).annotate({ description: 'Represents part of a street address.' }),
                        ).check(Schema.isMinLength(1), Schema.isMaxLength(4)),
                      ).annotate({
                        description: 'One or more lines representing the street address.',
                      }),
                    ),
                    locality: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ),
                      ).annotate({
                        description:
                          'The locality of this address.\n\nAlso known as Town or City.\n',
                      }),
                    ),
                    postalCode: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ),
                      ).annotate({ description: 'Postal code of this address.' }),
                    ),
                  }),
                ).annotate({
                  description: 'The postal address where the customer wants to receive the order.',
                }),
              ),
              geolocation: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    latitude: Schema.Number.annotate({
                      description: 'The latitude of the geographical location.',
                    }),
                    longitude: Schema.Number.annotate({
                      description: 'The longitude of the geographical location.',
                    }),
                  }),
                ).annotate({
                  description:
                    'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
                }),
              ),
            }),
          ).annotate({
            description:
              'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
          }),
        ),
        time: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              asap: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
                }),
              ),
              scheduled: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    from: Schema.String.annotate({
                      description:
                        'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                    }),
                    to: Schema.String.annotate({
                      description:
                        'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                    }),
                  }),
                ).annotate({
                  description:
                    'Scheduled time the customer wants the order to be fulfilled.\n\nThe scheduled time will be ignored if ASAP is selected.\n',
                }),
              ),
            }),
          ).annotate({
            description:
              'Time the customer wants to receive the order i.e. when order is fulfilled.',
          }),
        ),
      }),
    ).annotate({ description: 'How and when the items will be received by the customer.' }),
  ),
  notes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          note: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ description: 'The contents of the note.' }),
          type: Schema.Literal('delivery').annotate({ description: 'The type of note.' }),
        }).annotate({
          description: 'Instructions about the order that the customer wants to submit.',
        }),
      ).check(Schema.isMinLength(0), Schema.isMaxLength(1)),
    ).annotate({ description: 'Instructions about the order that the customer wants to submit.' }),
  ),
})
  .annotate({
    description:
      'Properties apply to all supported country codes, except where specified.\n\nWe do not support a PATCH request on the root path and a 400 status code will be returned.\n',
  })
  .annotate({ identifier: 'CheckoutUpdateRequest' })

export type CheckoutUpdateRequest = Schema.Schema.Type<typeof CheckoutUpdateRequestSchema>

export const CheckoutUpdateResponseSchema = Schema.Struct({
  isFulfillable: Schema.Boolean.annotate({
    description: 'Whether the proposed order can be placed.',
  }),
  issues: Schema.Array(
    CheckoutIssueSchema.annotate({
      description: 'Represents a single issue associated with the proposed order.',
    }),
  )
    .check(Schema.isMinLength(0), Schema.isMaxLength(18))
    .annotate({
      description:
        'One or more issues associated the proposed order, that may impact whether it can be placed.',
    }),
}).annotate({ identifier: 'CheckoutUpdateResponse' })

export type CheckoutUpdateResponse = Schema.Schema.Type<typeof CheckoutUpdateResponseSchema>

export const ClaimResolutionSchema = Schema.NullOr(
  Schema.Struct({
    decision: Schema.optionalKey(
      Schema.Literals(['Accepted', 'PartiallyAccepted', 'Rejected']).annotate({
        description:
          'Indicates whether the claim is accepted, partially accepted or rejected - claim is partially accepted if at least one of the claimed items is accepted',
      }),
    ),
    resolvedChannel: Schema.optionalKey(
      Schema.String.annotate({ description: 'Channel which was used to resolved the claim' }),
    ),
    resolvedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date when decision on the claim was submitted' }),
    ),
    totalClaimedAccepted: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Total claimed money accepted by the restaurant in smallest unit of relevant currency',
      }),
    ),
  }),
)
  .annotate({
    description: 'Representation of the decision made about a claim',
    jsonSchemaExamples: [
      {
        decision: 'Accepted',
        resolvedChannel: 'PartnerCentre',
        resolvedDate: '2020-05-28T06:40:48.1053368+00:00',
        totalClaimedAccepted: 1900,
      },
    ],
  })
  .annotate({ identifier: 'ClaimResolution' })

export type ClaimResolution = Schema.Schema.Type<typeof ClaimResolutionSchema>

export const ItemSchema = Schema.Struct({
  additionalContext: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Comment giving additional context' }),
  ),
  decision: Schema.optionalKey(
    Schema.Literals(['NotDecided', 'Accepted', 'Rejected']).annotate({
      description:
        'Indicates whether decision on the claimed item was made and what was that decision',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Item identifier' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Item name' })),
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: 'Quantity of items' })),
  totalClaimed: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total claimed money in smallest unit of relevant currency',
    }),
  ),
  unitPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Price of a single unit in smallest unit of relevant currency',
    }),
  ),
})
  .annotate({
    description: 'Information about an item in the claim',
    jsonSchemaExamples: [
      {
        additionalContext: 'Potato skin was damaged',
        decision: 'Rejected',
        id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
        name: 'Potato skin',
        quantity: 1,
        totalClaimed: 1900,
        unitPrice: 2000,
      },
    ],
  })
  .annotate({ identifier: 'Item' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const ItemDecisionSchema = Schema.Struct({
  decision: Schema.optionalKey(
    Schema.Literals(['Accepted', 'Rejected']).annotate({
      description: 'Decision made about the item',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Item identifier' })),
})
  .annotate({
    description: 'Decision on the item',
    jsonSchemaExamples: [
      {
        decision: 'Accepted',
        id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
      },
    ],
  })
  .annotate({ identifier: 'ItemDecision' })

export type ItemDecision = Schema.Schema.Type<typeof ItemDecisionSchema>

export const JustificationSchema = Schema.NullOr(
  Schema.Struct({
    comments: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
      }),
    ),
    reason: Schema.optionalKey(
      Schema.Literals([
        'AlreadyRefunded',
        'ItemReplaced',
        'PartialRefundRequired',
        'WasNotMissing',
        'WillRedeliver',
        'OrderWasHot',
        'OrderWasOnTime',
        'OrderWasPacked',
        'FoodWasIntact',
        'AddExtraItem',
        'Other',
      ]).annotate({ description: 'One of the predefined reasons' }),
    ),
  }),
)
  .annotate({
    description: 'The reason of the claim rejection and optional comments from the restaurant',
    jsonSchemaExamples: [{ comments: 'The food was packed properly', reason: 'Other' }],
  })
  .annotate({ identifier: 'Justification' })

export type Justification = Schema.Schema.Type<typeof JustificationSchema>

export const OrderClaimRestaurantResponseSchema = Schema.NullOr(
  Schema.Struct({
    decision: Schema.optionalKey(
      Schema.Literals(['Accepted', 'Rejected', 'PartiallyAccepted']).annotate({
        description: 'Decision on the claim',
      }),
    ),
    items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ItemDecisionSchema)).annotate({
        description: 'Decisions on the items of a claim',
      }),
    ),
    justification: Schema.optionalKey(
      JustificationSchema.annotate({ description: 'Reasons why of the decision for the claim' }),
    ),
  }),
)
  .annotate({
    description: 'Restaurant response for the claim',
    jsonSchemaExamples: [
      {
        decision: 'PartiallyAccepted',
        items: [
          {
            decision: 'Accepted',
            id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
          },
          {
            decision: 'Rejected',
            id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc3',
          },
        ],
        justification: { comments: 'The food was packed properly', reason: 'Other' },
      },
    ],
  })
  .annotate({ identifier: 'OrderClaimRestaurantResponse' })

export type OrderClaimRestaurantResponse = Schema.Schema.Type<
  typeof OrderClaimRestaurantResponseSchema
>

export const OrderClaimSchema = Schema.Struct({
  affectedItems: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ItemSchema)).annotate({
      description: 'Information about the claimed items',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of currency in ISO 4217 format' }),
  ),
  expirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date when the claim will be accepted automatically in case the owner of the restaurant ignores it',
    }),
  ),
  friendlyOrderReference: Schema.optionalKey(
    Schema.String.annotate({ description: 'Just Eat friendly order reference' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Claim identifier' })),
  issueType: Schema.optionalKey(
    Schema.Literals(['Missing', 'Damaged', 'Cold', 'LateOrder', 'FoodNotArrived']).annotate({
      description: 'Type of claim',
    }),
  ),
  orderId: Schema.optionalKey(Schema.String.annotate({ description: 'Just Eat order identifier' })),
  resolution: Schema.optionalKey(
    ClaimResolutionSchema.annotate({ description: 'Representation of the claim resolution' }),
  ),
  restaurantResponse: Schema.optionalKey(
    OrderClaimRestaurantResponseSchema.annotate({
      description: 'Restaurant response on the claim',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['Open', 'Closed']).annotate({
      description: 'Indicates whether a decision about the claim was made',
    }),
  ),
  submittedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date when the claim was submitted' }),
  ),
  totalClaimed: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total claimed money in smallest unit of relevant currency',
    }),
  ),
})
  .annotate({
    description: 'Claim information',
    jsonSchemaExamples: [
      {
        affectedItems: [
          {
            additionalContext: 'Potato skin was damaged',
            decision: 'Rejected',
            id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
            name: 'Potato skin',
            quantity: 1,
            reference: 'productid%4t56574596',
            totalClaimed: 1900,
            unitPrice: 2000,
          },
          {
            additionalContext: 'Pizza was damaged too',
            decision: 'Accepted',
            id: '123iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
            name: 'Pizza',
            quantity: 1,
            reference: 'productid%t5y6574596',
            totalClaimed: 1900,
            unitPrice: 2000,
          },
        ],
        currency: 'GBP',
        expirationDate: '2020-05-22T14:22:11.1053368+00:00',
        friendlyOrderReference: '451226580',
        id: '2f749442-a62a-abcd-8623-04202878e034',
        issueType: 'Damaged',
        orderId: 'r23tqoxdoeupdx9w8evorw',
        resolution: {
          decision: 'PartiallyAccepted',
          resolvedChannel: 'PartnerCentre',
          resolvedDate: '2020-05-28T06:40:48.1053368+00:00',
          totalClaimedAccepted: 1900,
        },
        restaurantResponse: {
          decision: 'PartiallyAccepted',
          items: [
            {
              decision: 'Rejected',
              id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
            },
            {
              decision: 'Accepted',
              id: '123iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
            },
          ],
          justification: { comments: 'The food was packed properly', reason: 'Other' },
        },
        state: 'Closed',
        submittedDate: '2020-05-20T14:22:11.1053368+00:00',
        totalClaimed: 3800,
      },
    ],
  })
  .annotate({ identifier: 'OrderClaim' })

export type OrderClaim = Schema.Schema.Type<typeof OrderClaimSchema>

export const ClaimResponseSchema = OrderClaimSchema.annotate({
  description: 'Response containing a single claim',
  jsonSchemaExamples: [
    {
      affectedItems: [
        {
          additionalContext: 'Potato skin was damaged',
          decision: 'Rejected',
          id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
          name: 'Potato skin',
          quantity: 1,
          reference: 'productid%4t56574596',
          totalClaimed: 1900,
          unitPrice: 2000,
        },
        {
          additionalContext: 'Pizza was damaged too',
          decision: 'Accepted',
          id: '123iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
          name: 'Pizza',
          quantity: 1,
          reference: 'productid%t5y6574596',
          totalClaimed: 1900,
          unitPrice: 2000,
        },
      ],
      currency: 'GBP',
      expirationDate: '2020-05-22T14:22:11.1053368+00:00',
      friendlyOrderReference: '451226580',
      id: '2f749442-a62a-abcd-8623-04202878e034',
      issueType: 'Damaged',
      orderId: 'r23tqoxdoeupdx9w8evorw',
      resolution: {
        decision: 'PartiallyAccepted',
        resolvedChannel: 'PartnerCentre',
        resolvedDate: '2020-05-28T06:40:48.1053368+00:00',
        totalClaimedAccepted: 1900,
      },
      restaurantResponse: {
        items: [
          {
            decision: 'Rejected',
            id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
          },
          {
            decision: 'Accepted',
            id: '123iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
          },
        ],
        justification: { comments: 'Not our fault at all', reason: 'Other' },
      },
      state: 'Closed',
      submittedDate: '2020-05-20T14:22:11.1053368+00:00',
      totalClaimed: 3800,
    },
  ],
}).annotate({ identifier: 'ClaimResponse' })

export type ClaimResponse = Schema.Schema.Type<typeof ClaimResponseSchema>

export const ClaimsResponseSchema = Schema.Struct({
  claims: Schema.optionalKey(
    Schema.Array(OrderClaimSchema).annotate({ description: 'Array with claims' }),
  ),
})
  .annotate({
    description: 'Response containing claims for a restaurant which match the given filter',
    jsonSchemaExamples: [
      {
        claims: [
          {
            currency: 'GBP',
            expirationDate: '2020-05-22T14:22:11.1053368+00:00',
            friendlyOrderReference: '954226580',
            id: 'z2749442-a62a-abcd-8623-04202878e034',
            issueType: 'LateOrder',
            orderId: 'z27tqoxdoeupdx9w8evorw',
            resolution: {
              decision: 'Accepted',
              resolvedChannel: 'OrderPad',
              resolvedDate: '2020-05-28T06:40:48.1053368+00:00',
              totalClaimedAccepted: 4000,
            },
            restaurantResponse: { decision: 'Accepted', justification: null },
            state: 'Closed',
            submittedDate: '2020-05-20T14:22:11.1053368+00:00',
            totalClaimed: 4000,
          },
          {
            affectedItems: [
              {
                additionalContext: null,
                decision: 'NotDecided',
                id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
                name: 'Potato skin',
                quantity: 1,
                reference: 'productid%4t56574596',
                totalClaimed: 1900,
                unitPrice: 2000,
              },
              {
                additionalContext: null,
                decision: 'NotDecided',
                id: '123iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
                name: 'Pizza',
                quantity: 1,
                reference: 'productid%t5y6574596',
                totalClaimed: 1900,
                unitPrice: 2000,
              },
            ],
            currency: 'GBP',
            expirationDate: '2020-05-22T14:22:11.1053368+00:00',
            friendlyOrderReference: '451226580',
            id: '2f749442-a62a-abcd-8623-04202878e034',
            issueType: 'Damaged',
            orderId: 'r23tqoxdoeupdx9w8evorw',
            resolution: null,
            restaurantResponse: null,
            state: 'Open',
            submittedDate: '2020-05-20T14:22:11.1053368+00:00',
            totalClaimed: 3800,
          },
          {
            affectedItems: [
              {
                additionalContext: 'Potato skin was cold',
                decision: 'Rejected',
                id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
                name: 'Potato skin',
                quantity: 1,
                reference: 'productid%4t56574596',
                totalClaimed: 1900,
                unitPrice: 2000,
              },
            ],
            currency: 'GBP',
            expirationDate: '2020-05-22T14:22:11.1053368+00:00',
            friendlyOrderReference: '151226580',
            id: '1f749442-a62a-abcd-8623-04202878e034',
            issueType: 'Cold',
            orderId: 'a23tqoxdoeupdx9w8evorw',
            resolution: {
              decision: 'Rejected',
              resolvedChannel: 'PartnerCentre',
              resolvedDate: '2020-05-28T06:40:48.1053368+00:00',
              totalClaimedAccepted: 0,
            },
            restaurantResponse: {
              items: [
                {
                  decision: 'Rejected',
                  id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
                },
              ],
              justification: { comments: null, reason: 'OrderWasHot' },
            },
            state: 'Closed',
            submittedDate: '2020-05-20T14:22:11.1053368+00:00',
            totalClaimed: 1900,
          },
          {
            affectedItems: [
              {
                additionalContext: 'Potato skin was cold',
                decision: 'Accepted',
                id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
                name: 'Potato skin',
                quantity: 1,
                reference: 'productid%4t56574596',
                totalClaimed: 1900,
                unitPrice: 2000,
              },
            ],
            currency: 'GBP',
            expirationDate: '2020-05-22T14:22:11.1053368+00:00',
            friendlyOrderReference: '951226580',
            id: 'zf749442-a62a-abcd-8623-04202878e034',
            issueType: 'Cold',
            orderId: 'z23tqoxdoeupdx9w8evorw',
            resolution: {
              decision: 'Accepted',
              resolvedChannel: 'OrderPad',
              resolvedDate: '2020-05-28T06:40:48.1053368+00:00',
              totalClaimedAccepted: 1900,
            },
            restaurantResponse: {
              items: [
                {
                  decision: 'Accepted',
                  id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
                },
              ],
              justification: null,
            },
            state: 'Closed',
            submittedDate: '2020-05-20T14:22:11.1053368+00:00',
            totalClaimed: 1900,
          },
          {
            affectedItems: [
              {
                additionalContext: 'Potato skin was cold',
                decision: 'Accepted',
                id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
                name: 'Potato skin',
                quantity: 1,
                reference: 'productid%4t56574596',
                totalClaimed: 1900,
                unitPrice: 2000,
              },
              {
                additionalContext: 'Meat was terribly cold',
                decision: 'Rejected',
                id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc3',
                name: 'Meat',
                quantity: 1,
                reference: 'productid%4t56574593',
                totalClaimed: 2900,
                unitPrice: 3000,
              },
            ],
            currency: 'GBP',
            expirationDate: '2020-05-22T14:22:11.1053368+00:00',
            friendlyOrderReference: '951226588',
            id: 'zf749442-a62a-abcd-8623-04202878e038',
            issueType: 'Cold',
            orderId: 'z23tqoxdoeupdx9w8evorz',
            resolution: {
              decision: 'PartiallyAccepted',
              resolvedChannel: 'OrderPad',
              resolvedDate: '2020-05-28T06:40:48.1053368+00:00',
              totalClaimedAccepted: 1900,
            },
            restaurantResponse: {
              items: [
                {
                  decision: 'Accepted',
                  id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
                },
                {
                  decision: 'Rejected',
                  id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc3',
                },
              ],
              justification: null,
            },
            state: 'Closed',
            submittedDate: '2020-05-20T14:22:11.1053368+00:00',
            totalClaimed: 1900,
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'ClaimsResponse' })

export type ClaimsResponse = Schema.Schema.Type<typeof ClaimsResponseSchema>

export const ClientOrderStateSchema = Schema.Literals([
  'AtCounter',
  'InKitchen',
  'Ready',
  'Collected',
  'WithDriver',
  'Delivered',
  'RejectedTooBusy',
  'RejectedTooFar',
  'Cancelled',
  'Received',
  'RejectedNoDriverAvailable',
  'RejectedMenuItemsOutOfStock',
  'RejectedOther',
  'TestOrderDelete',
  'CancelledAcknowledged',
  'CancelledUnacknowledged',
  'CancelledDismissed',
  'Complete',
])
  .annotate({ description: 'The state of the client order' })
  .annotate({ identifier: 'ClientOrderState' })

export type ClientOrderState = Schema.Schema.Type<typeof ClientOrderStateSchema>

export const CodeTypeSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: '' })
  .annotate({ identifier: 'CodeType' })

export type CodeType = Schema.Schema.Type<typeof CodeTypeSchema>

export const CollectionActionTypeSchema = Schema.Literals([
  'REPLACE',
  'APPEND',
  'PREPEND',
  'REMOVE',
]).annotate({ identifier: 'CollectionActionType' })

export type CollectionActionType = Schema.Schema.Type<typeof CollectionActionTypeSchema>

export const CommunicationPreferencesSchema = Schema.Struct({
  marketing: Schema.optionalKey(
    ChannelSubscriptionsWithDerivedFieldSchema.annotate({
      description: 'The marketing communication preferences.',
    }),
  ),
}).annotate({ identifier: 'CommunicationPreferences' })

export type CommunicationPreferences = Schema.Schema.Type<typeof CommunicationPreferencesSchema>

export const CommunicationTypesSchema = Schema.Literal('marketing').annotate({
  identifier: 'CommunicationTypes',
})

export type CommunicationTypes = Schema.Schema.Type<typeof CommunicationTypesSchema>

export const CompensationReasonCodeSchema = Schema.Literals([
  'Unknown',
  'NotSet',
  'BeingPrepared',
  'OnItsWay',
  'Delivered',
])
  .annotate({ description: 'Compensation reason code' })
  .annotate({ identifier: 'CompensationReasonCode' })

export type CompensationReasonCode = Schema.Schema.Type<typeof CompensationReasonCodeSchema>

export const CompensationReasonSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      CompensationReasonCodeSchema.annotate({ description: 'Compensation reason code' }),
    ),
    comments: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Additional comments' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Additional description' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['code', 'comments', 'description'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CompensationReason' })

export type CompensationReason = Schema.Schema.Type<typeof CompensationReasonSchema>

export const MarketingErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specific details about the error that may assist the you in resolving the issue',
      }),
    ),
    errorCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'errorCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MarketingError' })

export type MarketingError = Schema.Schema.Type<typeof MarketingErrorSchema>

export const MarketingErrorResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    errors: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MarketingErrorSchema)).annotate({
        description: 'Underlying errors associated with the error',
      }),
    ),
    faultId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specific details about the error that may assist the you in resolving the issue',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['errors', 'faultId', 'message'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MarketingErrorResponse' })

export type MarketingErrorResponse = Schema.Schema.Type<typeof MarketingErrorResponseSchema>

export const ConflictMarketingResponseSchema = MarketingErrorResponseSchema.annotate({
  description: '409 Conflict Returned',
  jsonSchemaExamples: [
    {
      faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
      message: 'A marketing campaign already exists with this configuration',
    },
  ],
}).annotate({ identifier: 'ConflictMarketingResponse' })

export type ConflictMarketingResponse = Schema.Schema.Type<typeof ConflictMarketingResponseSchema>

export const ConnectTokenRequestSchema = Schema.Struct({
  acr_values: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Allows passing in additional authentication related information for the `password` grant type - the following  are special proprietary `acr_values`:\n- `idp:name_of_idp` bypasses the login/home realm screen and forwards the user directly to the selected identity provider (if allowed per client configuration)\n- `tenant:name_of_tenant` can be used to pass a tenant name to the token endpoint',
    }),
  ),
  client_id: Schema.String.annotate({ description: 'client identifier' }),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client secret - either in the post body, or as a basic authentication header.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The authorization code (required for `authorization_code` grant type)',
    }),
  ),
  code_verifier: Schema.optionalKey(Schema.String.annotate({ description: 'PKCE proof key' })),
  device_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The device code (required for `urn:ietf:params:oauth:grant-type:device_code` grant type)',
    }),
  ),
  grant_type: Schema.Literals([
    'authorization_code',
    'client_credentials',
    'password',
    'refresh_token',
    'urn:ietf:params:oauth:grant-type:device_code',
  ]).annotate({
    description:
      'The grant type which determines the type of flow. A custom value is also allowed.',
  }),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource owner password (required for `password` grant type)',
    }),
  ),
  redirect_uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required for the `authorization_code` grant type' }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The refresh token (required for `refresh_token` grant type)',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One or more registered scopes. If not specified, a token for all explicitly  allowed scopes will be issued.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource owner username (required for `password` grant type)',
    }),
  ),
}).annotate({ identifier: 'ConnectTokenRequest' })

export type ConnectTokenRequest = Schema.Schema.Type<typeof ConnectTokenRequestSchema>

export const ConnectTokenResponseSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The access token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. This is returned if the `response_type` included `token`.',
    }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of seconds until the access token expires.',
    }),
  ),
  id_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ID token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. \nThis is returned if the `response_type` included `id_token`.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({ description: 'The original scopes you provided.' }),
  ),
  token_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is always `bearer`, and is returned only  when `token` is specified as a `response_type`.',
    }),
  ),
}).annotate({ identifier: 'ConnectTokenResponse' })

export type ConnectTokenResponse = Schema.Schema.Type<typeof ConnectTokenResponseSchema>

export const ConsumerMarketingPreferenceSchema = Schema.Array(
  Schema.Struct({
    channelName: Schema.optionalKey(
      Schema.Literals(['Email', 'Push', 'Sms']).annotate({ description: 'The channel name.' }),
    ),
    dateUpdated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date of the marketing preference change' }),
    ),
    isSubscribed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Should the channel be subscribed to?' }),
    ),
  }),
).annotate({ identifier: 'consumerMarketingPreference' })

export type ConsumerMarketingPreference = Schema.Schema.Type<
  typeof ConsumerMarketingPreferenceSchema
>

export const ConsumerCreateSchema = Schema.Struct({
  emailAddress: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length <= 160, {
      expected: 'a string of at most 160 characters',
    }),
  ).annotate({ description: "The consumer's email address" }),
  firstName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 160, {
      expected: 'a string of at most 160 characters',
    }),
  ).annotate({ description: "The consumer's first name" }),
  lastName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 160, {
      expected: 'a string of at most 160 characters',
    }),
  ).annotate({ description: "The consumer's last name" }),
  marketingPreferences: Schema.optionalKey(
    ConsumerMarketingPreferenceSchema.annotate({
      description: 'The selected marketing preferences for the consumer',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 160, {
        expected: 'a string of at most 160 characters',
      }),
    ).annotate({ description: "The consumer's password" }),
  ),
  registrationSource: Schema.Literals(['Native', 'Guest'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('Native')))
    .annotate({
      description:
        'The registration source of the consumer. Australia and New Zealand only support Guest',
    }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        emailAddress: 'consumer@just-eat.com',
        firstName: 'Bob',
        lastName: 'Smith',
        password: 'Pa55word',
        registrationSource: 'Native',
      },
    ],
  })
  .annotate({ identifier: 'ConsumerCreate' })

export type ConsumerCreate = Schema.Schema.Type<typeof ConsumerCreateSchema>

export const ConsumerCreateResponseSchema = Schema.Struct({
  token: Schema.String.annotate({ description: 'The One Time Access Code (OTAC)' }),
  type: Schema.Literal('otac').annotate({
    description:
      'The type of token. At the moment, this will only ever be a One Time Access Code (OTAC)\n',
  }),
})
  .annotate({
    jsonSchemaExamples: [{ token: 'SKgaDl0wZxnwjNgLxBnU646PDTquWLHOyPuyzidIZIg=', type: 'otac' }],
  })
  .annotate({ identifier: 'ConsumerCreateResponse' })

export type ConsumerCreateResponse = Schema.Schema.Type<typeof ConsumerCreateResponseSchema>

export const ConsumerErrorResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  codeText: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConsumerErrorResponse' })

export type ConsumerErrorResponse = Schema.Schema.Type<typeof ConsumerErrorResponseSchema>

export const ConsumerSegmentSchema = Schema.Literals(['All', 'NewToRestaurant']).annotate({
  identifier: 'ConsumerSegment',
})

export type ConsumerSegment = Schema.Schema.Type<typeof ConsumerSegmentSchema>

export const ConsumerOfferTypeSchema = Schema.Literals([
  'Percent',
  'FreeItem',
  'Bogof',
  'StampCard',
]).annotate({ identifier: 'ConsumerOfferType' })

export type ConsumerOfferType = Schema.Schema.Type<typeof ConsumerOfferTypeSchema>

export const ConsumerOffersPrioritySchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['Exclusive', 'Stackable', 'Universal']).annotate({
      description:
        'All offers are evaluated based on type and priority value in descending order.\nUniversal offers are always executed. Exclusive offers are evaluated after Universal offers, the first Exclusive offer triggered will return effects\nIf an Exclusive offer is triggered, the Stackable offers will be skipped.',
    }),
    value: Schema.Number.annotate({
      description:
        'The offers are evaluated based on priority in descending order. The first triggered will return effects',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'value'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ type: 'Stackable', value: 1 }] })
  .annotate({ identifier: 'ConsumerOffersPriority' })

export type ConsumerOffersPriority = Schema.Schema.Type<typeof ConsumerOffersPrioritySchema>

export const ConsumerOffersProductCategorySchema = Schema.StructWithRest(
  Schema.Struct({
    categoryId: Schema.String.annotate({
      description: 'The unique identifier of the product category.',
    }),
    categoryName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the product category.' }),
    ),
    preferableModifierIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'The collection of preselected modifiers for the items in category.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['categoryId', 'categoryName', 'preferableModifierIds'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ categoryId: 'Pizza1234', categoryName: 'Pizza' }] })
  .annotate({ identifier: 'ConsumerOffersProductCategory' })

export type ConsumerOffersProductCategory = Schema.Schema.Type<
  typeof ConsumerOffersProductCategorySchema
>

export const ConsumerOffersProductSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier of the product.' }),
    preferableModifierIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'The collection of preselected modifiers for the item.',
      }),
    ),
    showModifiersSelectionDialog: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Determinate if modifiers selection dialogue will be shown to customer.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'preferableModifierIds', 'showModifiersSelectionDialog'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [{ id: '6 Chicken Nuggets', preferableModifierIds: ['ketchupModifierId'] }],
  })
  .annotate({ identifier: 'ConsumerOffersProduct' })

export type ConsumerOffersProduct = Schema.Schema.Type<typeof ConsumerOffersProductSchema>

export const ConsumerOfferQualifyingConditionsSchema = Schema.StructWithRest(
  Schema.Struct({
    minimumOrderValue: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency.',
      }),
    ),
    qualifyingProductCategories: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(ConsumerOffersProductCategorySchema).check(Schema.isMinLength(1)),
      ).annotate({
        description:
          'One of the products from category needed to be included in the basket to make offer applicable',
      }),
    ),
    qualifyingProducts: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(ConsumerOffersProductSchema).check(Schema.isMinLength(1)),
      ).annotate({
        description:
          'One of those products needed to be included in the basket to make offer applicable',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['minimumOrderValue', 'qualifyingProductCategories', 'qualifyingProducts'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        minimumOrderValue: 1000,
        qualifyingProductCategories: [{ categoryId: 'Sides111' }],
        qualifyingProducts: [{ id: 'FrenchFriesBig1' }],
      },
    ],
  })
  .annotate({ identifier: 'ConsumerOfferQualifyingConditions' })

export type ConsumerOfferQualifyingConditions = Schema.Schema.Type<
  typeof ConsumerOfferQualifyingConditionsSchema
>

export const ConsumerOfferSchema = Schema.StructWithRest(
  Schema.Struct({
    campaignId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the offer campaign.',
      }),
    ),
    consumerSegment: ConsumerSegmentSchema.annotate({
      description: 'Consumer Segment to which offer applies',
    }),
    offerId: Schema.String.annotate({ description: 'The unique identifier of the offer.' }),
    offerType: ConsumerOfferTypeSchema.annotate({ description: 'The type of the offer.' }),
    priority: ConsumerOffersPrioritySchema.annotate({
      description:
        'The offers priority dictates the order and combination approach when multiple offers are executed together.',
    }),
    qualifyingConditions: Schema.optionalKey(
      Schema.NullOr(ConsumerOfferQualifyingConditionsSchema).annotate({
        description: 'Conditions that must be met in order to get the offer.',
      }),
    ),
    restaurantId: Schema.String.annotate({
      description: 'The unique identifier of the restaurant providing the offers.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'campaignId',
          'consumerSegment',
          'offerId',
          'offerType',
          'priority',
          'qualifyingConditions',
          'restaurantId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ConsumerOffer' })

export type ConsumerOffer = Schema.Schema.Type<typeof ConsumerOfferSchema>

export const ConsumerOfferNotificationSchema = Schema.Struct({
  campaignId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The unique identifier of the offer campaign.',
    }),
  ),
  consumerSegment: ConsumerSegmentSchema.annotate({
    description: 'Consumer Segment to which offer applies',
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The description of the offer.' }),
  ),
  offerId: Schema.String.annotate({ description: 'The unique identifier of the offer.' }),
  offerType: ConsumerOfferTypeSchema.annotate({ description: 'The type of the offer.' }),
  restaurantId: Schema.String.annotate({
    description: 'The unique identifier of the restaurant providing the offers.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        campaignId: 'CheekyTuesday',
        consumerSegment: 'All',
        description: 'Get one free',
        offerId: '12345c',
        offerType: 'Percent',
        restaurantId: '1234567ds',
      },
    ],
  })
  .annotate({ identifier: 'ConsumerOfferNotification' })

export type ConsumerOfferNotification = Schema.Schema.Type<typeof ConsumerOfferNotificationSchema>

export const ConsumerOfferPromptSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of offer to show in prompt for customer',
      }),
    ),
    header: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The header to show in prompt for customer',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'The title to show in prompt for customer' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'header', 'title'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        description: 'We�ll apply the discount at checkout',
        header: 'Free item',
        title: 'Nice! You get this free with your order',
      },
    ],
  })
  .annotate({ identifier: 'ConsumerOfferPrompt' })

export type ConsumerOfferPrompt = Schema.Schema.Type<typeof ConsumerOfferPromptSchema>

export const ConsumerOfferStampCardDiscountSchema = Schema.StructWithRest(
  Schema.Struct({
    discountCode: Schema.String.annotate({
      description: 'The unique code of the discount, acts as a lock object at payment stage',
    }),
    discountValue: Schema.Number.annotate({
      description: 'The discount value in smallest unit of relevant currency.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['discountCode', 'discountValue'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ConsumerOfferStampCardDiscount' })

export type ConsumerOfferStampCardDiscount = Schema.Schema.Type<
  typeof ConsumerOfferStampCardDiscountSchema
>

export const ConsumerOfferBogofSchema = (() => {
  const M0 = ConsumerOfferSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      productCategories: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(ConsumerOffersProductCategorySchema).check(Schema.isMinLength(1)),
        ).annotate({
          description:
            'One of the products from category needed to be included in the basket to make offer applicable.\nThe second occurrence of such product gets 100% discount',
        }),
      ),
      products: Schema.Array(ConsumerOffersProductSchema)
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'One of those products needed to be included in the basket to make offer applicable.\nThe second occurrence of such product gets 100% discount',
        }),
      prompt: ConsumerOfferPromptSchema.annotate({ description: 'A prompt displayed to consumer' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['productCategories', 'products', 'prompt'].includes(key)),
    ),
  )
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        campaignId: 'freeIceCream',
        consumerSegment: 'All',
        offerId: '12345sd',
        offerType: 'Bogof',
        products: [{ id: 'iceCreamA' }, { id: 'iceCreamB' }, { id: 'iceCreamC' }],
        prompt: {
          description: 'Ice Cream for free when you order Ice Cream',
          title: 'Nice! You get this free with your order',
        },
        restaurantId: '1234sd',
      },
    ],
  })
  .annotate({ identifier: 'ConsumerOffer_Bogof' })

export type ConsumerOfferBogof = Schema.Schema.Type<typeof ConsumerOfferBogofSchema>

export const ConsumerOfferFreeItemSchema = (() => {
  const M0 = ConsumerOfferSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      freeProduct: ConsumerOffersProductSchema.annotate({
        description:
          'The product that gets 100% discount applied [Deprecated - use freeProducts instead]',
        jsonSchemaDeprecated: true,
      }),
      freeProducts: Schema.optionalKey(
        Schema.Array(ConsumerOffersProductSchema)
          .check(Schema.isMinLength(1))
          .annotate({ description: 'One or more of those products gets 100% discount applied' }),
      ),
      maximumRedemptions: Schema.optionalKey(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
          description: 'The maximum number of discounted items for this offer',
        }),
      ),
      prompt: ConsumerOfferPromptSchema.annotate({ description: 'A prompt displayed to consumer' }),
      qualifyingProducts: Schema.Array(ConsumerOffersProductSchema)
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'One of those products needed to be included in the collection of products to make offer applicable [Deprecated - use `qualifyingConditions` instead]',
          jsonSchemaDeprecated: true,
        }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'freeProduct',
          'freeProducts',
          'maximumRedemptions',
          'prompt',
          'qualifyingProducts',
        ].includes(key),
      ),
    ),
  )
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        campaignId: 'freePotato',
        consumerSegment: 'All',
        freeProducts: [{ id: 'PotatoId', preferableModifierIds: ['ketchupModifierId'] }],
        maximumRedemptions: 1,
        offerId: '12345sd',
        offerType: 'FreeItem',
        prompt: {
          description: 'Potato for free when you order Ice Cream',
          title: 'Nice! You get this free with your order',
        },
        qualifyingConditions: {
          qualifyingProducts: [
            { id: 'BigMacId' },
            { id: 'DoubleBigMacId' },
            { id: 'BigMacMenuId' },
          ],
        },
        restaurantId: '1234sd',
      },
    ],
  })
  .annotate({ identifier: 'ConsumerOffer_FreeItem' })

export type ConsumerOfferFreeItem = Schema.Schema.Type<typeof ConsumerOfferFreeItemSchema>

export const ConsumerOfferPercentSchema = (() => {
  const M0 = ConsumerOfferSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.Number.annotate({ description: 'The percentage value discount' }),
      qualifyingValue: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({
          description:
            'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency. [Deprecated - use `qualifyingConditions` instead]',
          jsonSchemaDeprecated: true,
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['amount', 'qualifyingValue'].includes(key)),
    ),
  )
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [{ amount: 10, qualifyingConditions: { minimumOrderValue: 1500 } }],
  })
  .annotate({ identifier: 'ConsumerOffer_Percent' })

export type ConsumerOfferPercent = Schema.Schema.Type<typeof ConsumerOfferPercentSchema>

export const ConsumerOfferStampCardSchema = (() => {
  const M0 = ConsumerOfferSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      discounts: Schema.Array(ConsumerOfferStampCardDiscountSchema).annotate({
        description: 'The list of completed stamp card discounts',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['discounts'].includes(key))),
  )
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'ConsumerOffer_StampCard' })

export type ConsumerOfferStampCard = Schema.Schema.Type<typeof ConsumerOfferStampCardSchema>

export const ConsumerOffersBasketItemSchema = Schema.StructWithRest(
  Schema.Struct({
    productId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The `ProductId` of basket item.' }),
    ),
    quantity: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'The quantity of basket item.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['productId', 'quantity'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ productId: 'BRGR123', quantity: 1 }] })
  .annotate({ identifier: 'ConsumerOffersBasketItem' })

export type ConsumerOffersBasketItem = Schema.Schema.Type<typeof ConsumerOffersBasketItemSchema>

export const ConsumerOffersBasketSchema = Schema.StructWithRest(
  Schema.Struct({
    basketItems: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ConsumerOffersBasketItemSchema)).annotate({
        description: 'The collection of the basket items.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['basketItems'].includes(key))),
  )
  .annotate({ identifier: 'ConsumerOffersBasket' })

export type ConsumerOffersBasket = Schema.Schema.Type<typeof ConsumerOffersBasketSchema>

export const ConsumerOffersNotificationsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    applicableDateTimeUtc: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          "Overrides the current time for determining whether offers are active.\nEnables offers to be returned that have become\ninactive after the order was added to a consumer's basket.",
        jsonSchemaExamples: ['2021-01-20T19:35:13.643Z'],
      }),
    ),
    restaurantIds: Schema.Array(Schema.String)
      .check(Schema.isMinLength(11), Schema.isMaxLength(150))
      .annotate({
        description:
          'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['applicableDateTimeUtc', 'restaurantIds'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        applicableDateTimeUtc: '2020-04-20T16:20:00.000Z',
        restaurantIds: [
          '123456cc',
          '123456aa',
          '12335bb',
          '12335dd',
          '12335ee',
          '12335ff',
          '12335gg',
          '12335hh',
          '12335ii',
          '12335jj',
          '12335kk',
        ],
      },
    ],
  })
  .annotate({ identifier: 'ConsumerOffersNotificationsRequest' })

export type ConsumerOffersNotificationsRequest = Schema.Schema.Type<
  typeof ConsumerOffersNotificationsRequestSchema
>

export const ConsumerOffersNotificationsResponseSchema = Schema.Struct({
  offerNotifications: Schema.optionalKey(
    Schema.Array(ConsumerOfferNotificationSchema).annotate({
      description:
        'Provide consumer offer notifications for given restaurants, containing offer description but not exact details like discount etc.',
    }),
  ),
})
  .annotate({ description: 'Holder of Consumer Offer Notifications' })
  .annotate({ identifier: 'ConsumerOffersNotificationsResponse' })

export type ConsumerOffersNotificationsResponse = Schema.Schema.Type<
  typeof ConsumerOffersNotificationsResponseSchema
>

export const ConsumerOffersRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    applicableDateTimeUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Overrides the current time for determining whether offers are active.\nEnables offers to be returned that for the time in future (e.g. Pre-order)',
        jsonSchemaExamples: ['2021-01-20T19:35:13.643Z'],
      }),
    ),
    consumerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Global Consumer Id' }),
    ),
    consumerOffersBasket: ConsumerOffersBasketSchema.annotate({
      description: 'The consumer basket content',
    }),
    restaurantId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The identifier of the restaurant.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['applicableDateTimeUtc', 'consumerId', 'consumerOffersBasket', 'restaurantId'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        applicableDateTimeUtc: '2020-04-20T16:20:00.000Z',
        consumerOffersBasket: { basketItems: [{ productId: 'BRGR123', quantity: 1 }] },
        restaurantId: 'asd12345',
      },
    ],
  })
  .annotate({ identifier: 'ConsumerOffersRequest' })

export type ConsumerOffersRequest = Schema.Schema.Type<typeof ConsumerOffersRequestSchema>

export const ConsumerOffersResponseSchema = Schema.Struct({
  offers: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        (() => {
          const M0 = ConsumerOfferFreeItemSchema
          const M1 = Schema.Struct({ offerType: Schema.Literal('FreeItem') })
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        (() => {
          const M0 = ConsumerOfferPercentSchema
          const M1 = Schema.Struct({ offerType: Schema.Literal('Percent') })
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        (() => {
          const M0 = ConsumerOfferStampCardSchema
          const M1 = Schema.Struct({ offerType: Schema.Literal('StampCard') })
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        (() => {
          const M0 = ConsumerOfferBogofSchema
          const M1 = Schema.Struct({ offerType: Schema.Literal('Bogof') })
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
      ]),
    ).annotate({
      description:
        'Provide applicable consumer offers based on provided `restaurantId` and basket content.',
    }),
  ),
})
  .annotate({
    description: 'Holder of consumer offers',
    jsonSchemaExamples: [
      {
        offers: [
          {
            campaignId: 'CheekyTuesday',
            consumerSegment: 'All',
            offerId: '12345sd',
            offerType: 'Percent',
            priority: { type: 'Stackable', value: 1 },
            qualifyingConditions: { minimumOrderValue: 15000 },
            restaurantId: '1234sd',
          },
          {
            consumerSegment: 'All',
            freeProducts: [
              { id: '6 Chicken Nuggets', preferableModifierIds: ['ketchupModifierId'] },
            ],
            offerId: '345sd',
            offerType: 'FreeItem',
            priority: { type: 'Stackable', value: 1 },
            prompt: {
              description: '6 Nuggets for free when you order Big Mac',
              title: 'Nice! You get this free with your order',
            },
            qualifyingConditions: {
              qualifyingProducts: [
                { id: 'BigMacId' },
                { id: 'DoubleBigMacId' },
                { id: 'BigMacMenuId' },
              ],
            },
            restaurantId: '1234sd',
          },
          {
            campaignId: 'freeIceCream',
            consumerSegment: 'All',
            offerId: '345345sd',
            offerType: 'Bogof',
            priority: { type: 'Stackable', value: 1 },
            products: [{ id: 'CookieDoughId' }, { id: 'FishFoodId' }, { id: 'ChocFudgeBrownieId' }],
            prompt: {
              description: "Get 2 for 1 on Any Ice Cream Company's 465ml",
              title: 'Nice! You get this free with your order',
            },
            restaurantId: '1234sd',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'ConsumerOffersResponse' })

export type ConsumerOffersResponse = Schema.Schema.Type<typeof ConsumerOffersResponseSchema>

export const ConsumerOrderGeopositionSchema = Schema.Struct({
  latitude: Schema.optionalKey(Schema.Number.annotate({ description: 'The latitude.' })),
  longitude: Schema.optionalKey(Schema.Number.annotate({ description: 'The longitude.' })),
})
  .annotate({ description: 'A geoposition.' })
  .annotate({ identifier: 'ConsumerOrderGeoposition' })

export type ConsumerOrderGeoposition = Schema.Schema.Type<typeof ConsumerOrderGeopositionSchema>

export const ConsumerOrderAddressSchema = Schema.Struct({
  addressLines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The lines of the address.' }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'The city or town.' })),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ISO 3166-1 alpha-2 country code.' }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({ description: 'The locality, such as a district or suburb, if any.' }),
  ),
  location: Schema.optionalKey(ConsumerOrderGeopositionSchema),
  postalCode: Schema.optionalKey(Schema.String.annotate({ description: 'The postal code.' })),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'The region, such as a county, province or state.' }),
  ),
})
  .annotate({ description: 'A postal address.' })
  .annotate({ identifier: 'ConsumerOrderAddress' })

export type ConsumerOrderAddress = Schema.Schema.Type<typeof ConsumerOrderAddressSchema>

export const ConsumerOrderApplicationInfoSchema = Schema.Struct({
  clientIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client identifier associated with the order, if any, such as a device Id or IP address.',
    }),
  ),
  feature: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the Just Eat feature that placed the order.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the application that placed the order.' }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({ description: 'The User Agent of the client that placed the order.' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the application that placed the order.',
    }),
  ),
})
  .annotate({ description: 'Information about an application used to place an order.' })
  .annotate({ identifier: 'ConsumerOrderApplicationInfo' })

export type ConsumerOrderApplicationInfo = Schema.Schema.Type<
  typeof ConsumerOrderApplicationInfoSchema
>

export const ConsumerOrderBulkDiscountSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the bulk discount.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the bulk discount.' }),
  ),
  productTypeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of the product type the discount applies to.' }),
  ),
})
  .annotate({ description: 'A bulk discount.' })
  .annotate({ identifier: 'ConsumerOrderBulkDiscount' })

export type ConsumerOrderBulkDiscount = Schema.Schema.Type<typeof ConsumerOrderBulkDiscountSchema>

export const ConsumerOrderDiscountSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the discount.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the discount.' })),
})
  .annotate({ description: 'A discount.' })
  .annotate({ identifier: 'ConsumerOrderDiscount' })

export type ConsumerOrderDiscount = Schema.Schema.Type<typeof ConsumerOrderDiscountSchema>

export const ConsumerOrderMealAccessorySchema = Schema.Struct({
  accessoryId: Schema.optionalKey(Schema.String.annotate({ description: 'The accessory Id.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the accessory.' })),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The quantity of the accessory.',
    }),
  ),
  unitPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The unit price of the accessory.' }),
  ),
})
  .annotate({ description: 'An accessory for a meal.' })
  .annotate({ identifier: 'ConsumerOrderMealAccessory' })

export type ConsumerOrderMealAccessory = Schema.Schema.Type<typeof ConsumerOrderMealAccessorySchema>

export const ConsumerOrderMealPartSchema = Schema.Struct({
  groupId: Schema.optionalKey(Schema.String.annotate({ description: 'The group Id.' })),
  mealPartId: Schema.optionalKey(Schema.String.annotate({ description: 'The meal part Id.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the meal part.' })),
  optionalAccessories: Schema.optionalKey(
    Schema.Array(ConsumerOrderMealAccessorySchema).annotate({
      description: 'The optional meal part accessories, if any.',
    }),
  ),
  requiredAccessories: Schema.optionalKey(
    Schema.Array(ConsumerOrderMealAccessorySchema).annotate({
      description: 'The required meal part accessories, if any.',
    }),
  ),
  synonym: Schema.optionalKey(
    Schema.String.annotate({ description: 'The synonym of the meal part.' }),
  ),
})
  .annotate({ description: 'A part of a meal.' })
  .annotate({ identifier: 'ConsumerOrderMealPart' })

export type ConsumerOrderMealPart = Schema.Schema.Type<typeof ConsumerOrderMealPartSchema>

export const ConsumerOrderBasketItemSchema = Schema.Struct({
  bulkDiscounts: Schema.optionalKey(
    Schema.Array(ConsumerOrderBulkDiscountSchema).annotate({
      description: 'The bulk discounts, if any.',
    }),
  ),
  combinedPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The combined price for the item, including any accessories and/or discounts.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description for the item.' }),
  ),
  discounts: Schema.optionalKey(
    Schema.Array(ConsumerOrderDiscountSchema).annotate({ description: 'The discounts, if any.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the item.' })),
  optionalAccessories: Schema.optionalKey(
    Schema.Array(ConsumerOrderMealAccessorySchema).annotate({
      description: 'The optional meal part accessories, if any.',
    }),
  ),
  parts: Schema.optionalKey(
    Schema.Array(ConsumerOrderMealPartSchema).annotate({
      description: 'The parts of the meal, if any.',
    }),
  ),
  productId: Schema.optionalKey(Schema.String.annotate({ description: 'The product Id.' })),
  requiredAccessories: Schema.optionalKey(
    Schema.Array(ConsumerOrderMealAccessorySchema).annotate({
      description: 'The required meal part accessories, if any.',
    }),
  ),
  synonym: Schema.optionalKey(Schema.String.annotate({ description: 'The synonym of the item.' })),
  unitPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The unit price for the item.' }),
  ),
})
  .annotate({ description: 'An item in a basket.' })
  .annotate({ identifier: 'ConsumerOrderBasketItem' })

export type ConsumerOrderBasketItem = Schema.Schema.Type<typeof ConsumerOrderBasketItemSchema>

export const ConsumerOrderOfferSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The offer Id.' })),
  offerAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The value of the offer.' }),
  ),
  offerType: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the offer.' })),
  qualifyingValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The qualifying value for the offer.' }),
  ),
})
  .annotate({ description: 'An offer applied to a basket.' })
  .annotate({ identifier: 'ConsumerOrderOffer' })

export type ConsumerOrderOffer = Schema.Schema.Type<typeof ConsumerOrderOfferSchema>

type ConsumerOrderBasketSummaryItemType = {
  accessories?: readonly Schema.Schema.Type<typeof ConsumerOrderMealAccessorySchema>[]
  id?: string
  items?: readonly ConsumerOrderBasketSummaryItemType[]
  name?: string
  price?: number
  quantity?: number
  synonym?: string
  unitPrice?: number
}

export const ConsumerOrderBasketSummaryItemSchema: Schema.Codec<
  ConsumerOrderBasketSummaryItemType,
  unknown
> = Schema.Struct({
  accessories: Schema.optionalKey(
    Schema.Array(ConsumerOrderMealAccessorySchema).annotate({
      description: 'The accessories in the basket summary item.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Id of the item, such as a product Id or meal part Id.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ConsumerOrderBasketSummaryItemSchema)).annotate({
      description: 'The items in the basket summary item.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the item.' })),
  price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The price of the item for the associated quantity.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The quantity of the item.' }),
  ),
  synonym: Schema.optionalKey(Schema.String.annotate({ description: 'The synonym of the item.' })),
  unitPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The unit price of the item.' }),
  ),
})
  .annotate({ description: 'A summarised item in a basket.' })
  .annotate({ identifier: 'ConsumerOrderBasketSummaryItem' })

export type ConsumerOrderBasketSummaryItem = Schema.Schema.Type<
  typeof ConsumerOrderBasketSummaryItemSchema
>

export const ConsumerOrderBasketSummarySchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(ConsumerOrderBasketSummaryItemSchema).annotate({
      description: 'The items in the basket summary.',
    }),
  ),
})
  .annotate({ description: 'A summary of the items in the basket for an order.' })
  .annotate({ identifier: 'ConsumerOrderBasketSummary' })

export type ConsumerOrderBasketSummary = Schema.Schema.Type<typeof ConsumerOrderBasketSummarySchema>

export const ConsumerOrderTipItemSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'The cash value of the tip.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the type of the tip.' }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The value of the tip relative to its type, such as the percentage.',
    }),
  ),
})
  .annotate({ description: 'A tip.' })
  .annotate({ identifier: 'ConsumerOrderTipItem' })

export type ConsumerOrderTipItem = Schema.Schema.Type<typeof ConsumerOrderTipItemSchema>

export const ConsumerOrderBasketInfoSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ISO-4217 currency code associated with the basket.',
    }),
  ),
  discounts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description: 'The discounts applied to the basket, if any.',
    }),
  ),
  fees: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description: 'The fees applied to the basket, if any.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(ConsumerOrderBasketItemSchema).annotate({
      description: 'The items in the basket.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Arbitrary metadata about the basket.',
    }),
  ),
  offers: Schema.optionalKey(
    Schema.Array(ConsumerOrderOfferSchema).annotate({
      description: 'The offer discounts applied to the basket.',
    }),
  ),
  subtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The subtotal for the basket before any discounts or fees.',
    }),
  ),
  summary: Schema.optionalKey(ConsumerOrderBasketSummarySchema),
  tips: Schema.optionalKey(
    Schema.Record(Schema.String, ConsumerOrderTipItemSchema).annotate({
      description: 'The tips associated with the basket.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total value of the basket.' }),
  ),
})
  .annotate({ description: 'Information about the items in the basket for an order.' })
  .annotate({ identifier: 'ConsumerOrderBasketInfo' })

export type ConsumerOrderBasketInfo = Schema.Schema.Type<typeof ConsumerOrderBasketInfoSchema>

export const ConsumerOrderConsumerInfoSchema = Schema.Struct({
  contactNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "The consumer's contact number." }),
  ),
  deliveryAddress: Schema.optionalKey(ConsumerOrderAddressSchema),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: "The consumer's email address." }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The consumer Id.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The consumer's name." })),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The IANA time zone Id the consumer is located in.' }),
  ),
})
  .annotate({ description: 'Information about a consumer.' })
  .annotate({ identifier: 'ConsumerOrderConsumerInfo' })

export type ConsumerOrderConsumerInfo = Schema.Schema.Type<typeof ConsumerOrderConsumerInfoSchema>

export const ConsumerOrderConsumerReviewSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: 'Any comments left by the consumer in the review.' }),
  ),
  scores: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description: 'The scores given for the scored attributes of the review by the consumer.',
    }),
  ),
})
  .annotate({ description: "A consumer's review of an order." })
  .annotate({ identifier: 'ConsumerOrderConsumerReview' })

export type ConsumerOrderConsumerReview = Schema.Schema.Type<
  typeof ConsumerOrderConsumerReviewSchema
>

export const ConsumerOrderCuisineInfoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the cuisine.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the cuisine.' })),
  rank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The ranking for the cuisine.' }),
  ),
})
  .annotate({ description: 'Information about a restaurant cuisine.' })
  .annotate({ identifier: 'ConsumerOrderCuisineInfo' })

export type ConsumerOrderCuisineInfo = Schema.Schema.Type<typeof ConsumerOrderCuisineInfoSchema>

export const ConsumerOrderDateTimeRangeSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end of the range.' }),
  ),
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start of the range.' }),
  ),
})
  .annotate({ description: 'A range of date and time values.' })
  .annotate({ identifier: 'ConsumerOrderDateTimeRange' })

export type ConsumerOrderDateTimeRange = Schema.Schema.Type<typeof ConsumerOrderDateTimeRangeSchema>

export const ConsumerOrderLinkSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the link.' })),
  templated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'A value indicating whether the URL is templated.' }),
  ),
})
  .annotate({ description: 'A link to an API resource.' })
  .annotate({ identifier: 'ConsumerOrderLink' })

export type ConsumerOrderLink = Schema.Schema.Type<typeof ConsumerOrderLinkSchema>

export const ConsumerOrderErrorResponseSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Record(Schema.String, ConsumerOrderLinkSchema).annotate({
      description: 'The links information, if any.',
    }),
  ),
  detail: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The optional error detail.' }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The API error code, if any.' }),
  ),
  errorId: Schema.optionalKey(Schema.String.annotate({ description: 'The error Id.' })),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error fingerprint, if available.' }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'The error message.' })),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The request Id, if available.' }),
  ),
  statusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of the error.' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the API that generated the error.' }),
  ),
})
  .annotate({ description: 'An error response.' })
  .annotate({ identifier: 'ConsumerOrderErrorResponse' })

export type ConsumerOrderErrorResponse = Schema.Schema.Type<typeof ConsumerOrderErrorResponseSchema>

export const ConsumerOrderImageSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'The optional height of the image, in pixels.',
    }),
  ),
  imageType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the image, such as a logo.' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'The URI of the image.' })),
  width: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'The optional width of the image, in pixels.',
    }),
  ),
})
  .annotate({ description: 'An image.' })
  .annotate({ identifier: 'ConsumerOrderImage' })

export type ConsumerOrderImage = Schema.Schema.Type<typeof ConsumerOrderImageSchema>

export const ConsumerOrderOrderInfoSchema = Schema.Struct({
  canReorder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value indicating whether the order can be re-ordered.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the order was created.' }),
  ),
  isAsap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value indicating whether the order should be fulfilled as soon as possible.',
    }),
  ),
  isForDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value indicating whether the order is for delivery.',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Any notes associated with the order given by the consumer.',
    }),
  ),
})
  .annotate({ description: 'Additional information about an order.' })
  .annotate({ identifier: 'ConsumerOrderOrderInfo' })

export type ConsumerOrderOrderInfo = Schema.Schema.Type<typeof ConsumerOrderOrderInfoSchema>

export const ConsumerOrderPaymentItemSchema = Schema.Struct({
  cardType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The card type, such as VISA, if used.' }),
  ),
  deferredFee: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The deferred fee value, if any.' }),
  ),
  fee: Schema.optionalKey(Schema.Number.annotate({ description: 'The payment fee, if any.' })),
  lastCardDigits: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last digits of a payment card, if used.' }),
  ),
  paymentMethod: Schema.optionalKey(
    Schema.Literals([
      'None',
      'Cash',
      'Card',
      'AccountCredit',
      'Voucher',
      'PayPal',
      'Interac',
      'ApplePay',
    ]).annotate({ description: 'The payment method, such as cash or card.' }),
  ),
  pspName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Payment Service Provider, if any.' }),
  ),
  transactionReference: Schema.optionalKey(
    Schema.String.annotate({ description: 'The transaction reference, if any.' }),
  ),
  value: Schema.optionalKey(Schema.Number.annotate({ description: 'The payment value.' })),
  voucherCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The voucher code used, if any.' }),
  ),
})
  .annotate({ description: 'An individual payment.' })
  .annotate({ identifier: 'ConsumerOrderPaymentItem' })

export type ConsumerOrderPaymentItem = Schema.Schema.Type<typeof ConsumerOrderPaymentItemSchema>

export const ConsumerOrderTaxItemSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the tax.' })),
  rate: Schema.optionalKey(Schema.Number.annotate({ description: 'The tax rate.' })),
  value: Schema.optionalKey(Schema.Number.annotate({ description: 'The value of the tax due.' })),
})
  .annotate({ description: 'A tax item.' })
  .annotate({ identifier: 'ConsumerOrderTaxItem' })

export type ConsumerOrderTaxItem = Schema.Schema.Type<typeof ConsumerOrderTaxItemSchema>

export const ConsumerOrderTotalsSchema = Schema.Struct({
  accountCredits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount of account credit(s) applied to the order.',
    }),
  ),
  complimentary: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount of promotional credit(s) applied to the order.',
    }),
  ),
  discounts: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount of discount(s) applied to the order.',
    }),
  ),
  fees: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total amount of fees applied to the order.' }),
  ),
  subtotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The subtotal for the order.' }),
  ),
  taxes: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total amount of taxes applied to the order.' }),
  ),
  tips: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total amount of tips applied to the order.' }),
  ),
  totalPaid: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total paid for the order, after taking into account credit, vouchers etc.',
    }),
  ),
  totalToPay: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total to pay for the order.' }),
  ),
  vouchers: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount of any voucher(s) applied to the order.',
    }),
  ),
})
  .annotate({ description: 'A class containing payment totals.' })
  .annotate({ identifier: 'ConsumerOrderTotals' })

export type ConsumerOrderTotals = Schema.Schema.Type<typeof ConsumerOrderTotalsSchema>

export const ConsumerOrderPaymentInfoSchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ISO-4217 currency code associated with the payment.',
    }),
  ),
  fees: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description: 'The amount of fees applied to the order.',
    }),
  ),
  paidAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time the order was paid for, if known.' }),
  ),
  payments: Schema.optionalKey(
    Schema.Array(ConsumerOrderPaymentItemSchema).annotate({
      description: 'The individual payment(s).',
    }),
  ),
  taxes: Schema.optionalKey(
    Schema.Record(Schema.String, ConsumerOrderTaxItemSchema).annotate({
      description: 'The taxes applied to the order.',
    }),
  ),
  totals: Schema.optionalKey(ConsumerOrderTotalsSchema),
})
  .annotate({ description: 'Information about a payment.' })
  .annotate({ identifier: 'ConsumerOrderPaymentInfo' })

export type ConsumerOrderPaymentInfo = Schema.Schema.Type<typeof ConsumerOrderPaymentInfoSchema>

export const ConsumerOrderRestaurantCapabilitySchema = Schema.Struct({
  isCapable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A value indicating whether the restaurant is capable of fulfilling the capability.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Arbitrary metadata about the capability.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the capability.' })),
})
  .annotate({ description: 'A capability of a restaurant.' })
  .annotate({ identifier: 'ConsumerOrderRestaurantCapability' })

export type ConsumerOrderRestaurantCapability = Schema.Schema.Type<
  typeof ConsumerOrderRestaurantCapabilitySchema
>

export const ConsumerOrderRestaurantInfoSchema = Schema.Struct({
  capabilities: Schema.optionalKey(
    Schema.Record(Schema.String, ConsumerOrderRestaurantCapabilitySchema).annotate({
      description: 'The capabilities of the restaurant.',
    }),
  ),
  contactNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The contact telephone number for the restaurant.' }),
  ),
  cuisines: Schema.optionalKey(
    Schema.Array(ConsumerOrderCuisineInfoSchema).annotate({
      description: 'The cuisines associated with the restaurant.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the restaurant.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the restaurant.' })),
  images: Schema.optionalKey(
    Schema.Record(Schema.String, ConsumerOrderImageSchema).annotate({
      description: 'The images associated with the restaurant.',
    }),
  ),
  isClosed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value indicating whether the restaurant is currently closed.',
    }),
  ),
  isOffline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value indicating whether the restaurant is currently offline.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Arbitrary metadata about the restaurant.',
    }),
  ),
  nextClosesAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time the restaurant next closes, if open.' }),
  ),
  nextOpensAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time the restaurant next opens, if closed.' }),
  ),
  postalAddress: Schema.optionalKey(ConsumerOrderAddressSchema),
  seoName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SEO name of the restaurant.' }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({ description: 'IANA time zone Id the restaurant is located in.' }),
  ),
})
  .annotate({ description: 'Information about a restaurant.' })
  .annotate({ identifier: 'ConsumerOrderRestaurantInfo' })

export type ConsumerOrderRestaurantInfo = Schema.Schema.Type<
  typeof ConsumerOrderRestaurantInfoSchema
>

export const ConsumerOrderReviewInfoSchema = Schema.Struct({
  averageScore: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The average score for the attributes of the review.',
    }),
  ),
  canReview: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value indicating whether the order can be reviewed.',
    }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: 'Any comments left by the consumer in the review.' }),
  ),
  isReviewed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value indicating whether the order has been reviewed.',
    }),
  ),
  maximumScore: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The maximum score that can be given to an attribute of the review.',
    }),
  ),
  ratingCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The rating code for the review.' }),
  ),
  scores: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number).annotate({
      description: 'The scores given for the scored attributes of the review.',
    }),
  ),
})
  .annotate({ description: 'Information about the review for an order.' })
  .annotate({ identifier: 'ConsumerOrderReviewInfo' })

export type ConsumerOrderReviewInfo = Schema.Schema.Type<typeof ConsumerOrderReviewInfoSchema>

export const ConsumerOrderStatusHistoryItemSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.String.annotate({ description: 'The confidence level of the status.' }),
  ),
  dueDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The due date at the date and time associated with the timestamp, if any.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason for the order's status, if known.\nIf your client does not understand this reason, assume that it has no value.",
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp associated with this order status.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The order status at the date and time associated with the timestamp.',
    }),
  ),
})
  .annotate({
    description: 'Information about the status of an order at a specific point in time.',
  })
  .annotate({ identifier: 'ConsumerOrderStatusHistoryItem' })

export type ConsumerOrderStatusHistoryItem = Schema.Schema.Type<
  typeof ConsumerOrderStatusHistoryItemSchema
>

export const ConsumerOrderStatusNotificationsInfoSchema = Schema.Struct({
  channelKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key for the status updates notification channel, if any.',
    }),
  ),
  channelName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the status updates notification channel.' }),
  ),
  providerName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the status updates notification provider, such as PubNub.',
    }),
  ),
})
  .annotate({ description: 'Status updates notification information for an order.' })
  .annotate({ identifier: 'ConsumerOrderStatusNotificationsInfo' })

export type ConsumerOrderStatusNotificationsInfo = Schema.Schema.Type<
  typeof ConsumerOrderStatusNotificationsInfoSchema
>

export const ConsumerOrderTrackingInfoSchema = Schema.Struct({
  channelKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The key for the tracking channel, if any.' }),
  ),
  channelName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the tracking channel.' }),
  ),
  providerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the tracking provider, such as PubNub.' }),
  ),
})
  .annotate({ description: 'Tracking information for an order.' })
  .annotate({ identifier: 'ConsumerOrderTrackingInfo' })

export type ConsumerOrderTrackingInfo = Schema.Schema.Type<typeof ConsumerOrderTrackingInfoSchema>

export const ConsumerOrderUpcomingStatusItemSchema = Schema.Struct({
  sortOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The sort order of the upcoming status.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The upcoming status for the order.' }),
  ),
})
  .annotate({ description: 'Information about an upcoming status an order is expected to reach.' })
  .annotate({ identifier: 'ConsumerOrderUpcomingStatusItem' })

export type ConsumerOrderUpcomingStatusItem = Schema.Schema.Type<
  typeof ConsumerOrderUpcomingStatusItemSchema
>

export const ConsumerOrderStatusInfoSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.String.annotate({ description: "The confidence level of the order's status." }),
  ),
  currentDueDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The current due date of the order, if any.' }),
  ),
  delay: Schema.optionalKey(Schema.String.annotate({ description: 'How delayed the order is.' })),
  estimatedCompletion: Schema.optionalKey(ConsumerOrderDateTimeRangeSchema),
  expectPreorderNotificationAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time the restaurant is expected to accept a preorder, if any.',
    }),
  ),
  finishedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date and time the order was finished, if completed successfully.',
    }),
  ),
  history: Schema.optionalKey(
    Schema.Array(ConsumerOrderStatusHistoryItemSchema).annotate({
      description: "The history of the order's statuses, if available.",
    }),
  ),
  initialDueDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The initial due date of the order, if any.' }),
  ),
  isActive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value indicating whether the status of the order may change further.',
    }),
  ),
  isDelayed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'A value indicating whether the order is delayed.' }),
  ),
  isDueDateDynamic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A value indicating whether the current due date was determined\ndynamically, for example from the current location of a delivery driver.',
    }),
  ),
  isRecent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value indicating whether the order is a recent order.',
    }),
  ),
  notifications: Schema.optionalKey(ConsumerOrderStatusNotificationsInfoSchema),
  statusReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the status of the order, if known.\nIf your client does not understand this status reason, assume that it has no value.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({ description: 'IANA time zone Id associated with the order.' }),
  ),
  tracking: Schema.optionalKey(ConsumerOrderTrackingInfoSchema),
  upcoming: Schema.optionalKey(
    Schema.Array(ConsumerOrderUpcomingStatusItemSchema).annotate({
      description: 'The expected upcoming order statuses for the order, if known.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current status of the order.' }),
  ),
})
  .annotate({ description: 'Information about the status of an order.' })
  .annotate({ identifier: 'ConsumerOrderStatusInfo' })

export type ConsumerOrderStatusInfo = Schema.Schema.Type<typeof ConsumerOrderStatusInfoSchema>

export const ConsumerOrderOrderSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Record(Schema.String, ConsumerOrderLinkSchema).annotate({
      description: 'The links information, if any.',
    }),
  ),
  application: Schema.optionalKey(ConsumerOrderApplicationInfoSchema),
  basket: Schema.optionalKey(ConsumerOrderBasketInfoSchema),
  consumer: Schema.optionalKey(ConsumerOrderConsumerInfoSchema),
  friendlyId: Schema.optionalKey(Schema.String.annotate({ description: 'The friendly order Id.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the order.' })),
  information: Schema.optionalKey(ConsumerOrderOrderInfoSchema),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Arbitrary metadata about the order.',
    }),
  ),
  payment: Schema.optionalKey(ConsumerOrderPaymentInfoSchema),
  restaurant: Schema.optionalKey(ConsumerOrderRestaurantInfoSchema),
  review: Schema.optionalKey(ConsumerOrderReviewInfoSchema),
  status: Schema.optionalKey(ConsumerOrderStatusInfoSchema),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tenant associated with the order.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The UTC timestamp of the date and time that the response was generated at.',
    }),
  ),
})
  .annotate({ description: 'An order.' })
  .annotate({ identifier: 'ConsumerOrderOrder' })

export type ConsumerOrderOrder = Schema.Schema.Type<typeof ConsumerOrderOrderSchema>

export const ConsumerOrderPaginationInfoSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The current number of results.' }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, ConsumerOrderLinkSchema).annotate({
      description: 'The pagination links.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The pagination token for the next page of results, if any.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.NullOr(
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'The total number of results, if known.' }),
  ),
})
  .annotate({ description: 'Pagination information for a request.' })
  .annotate({ identifier: 'ConsumerOrderPaginationInfo' })

export type ConsumerOrderPaginationInfo = Schema.Schema.Type<
  typeof ConsumerOrderPaginationInfoSchema
>

export const ConsumerOrderOrderHistorySchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Record(Schema.String, ConsumerOrderLinkSchema).annotate({
      description: 'The links information, if any.',
    }),
  ),
  _pagination: Schema.optionalKey(ConsumerOrderPaginationInfoSchema),
  consumerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of the consumer.' }),
  ),
  orders: Schema.optionalKey(
    Schema.Array(ConsumerOrderOrderSchema).annotate({ description: "The consumer's orders." }),
  ),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tenant associated with the consumer.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The UTC timestamp of the date and time that the response was generated at.',
    }),
  ),
})
  .annotate({ description: 'The order history of a consumer.' })
  .annotate({ identifier: 'ConsumerOrderOrderHistory' })

export type ConsumerOrderOrderHistory = Schema.Schema.Type<typeof ConsumerOrderOrderHistorySchema>

export const ConsumerOrderOrderStatusSchema = Schema.Struct({
  consumerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of consumer associated with the order.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the order.' })),
  isForDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A value indicating whether the order is for delivery.',
    }),
  ),
  restaurantName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the restaurant associated with the order.',
    }),
  ),
  status: Schema.optionalKey(ConsumerOrderStatusInfoSchema),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tenant associated with the order.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The UTC timestamp of the date and time that the response was generated at.',
    }),
  ),
})
  .annotate({ description: 'The status of an order.' })
  .annotate({ identifier: 'ConsumerOrderOrderStatus' })

export type ConsumerOrderOrderStatus = Schema.Schema.Type<typeof ConsumerOrderOrderStatusSchema>

export const ConsumerOrderReorderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    basketId: Schema.optionalKey(Schema.String.annotate({ description: 'The basket Id.' })),
    menuId: Schema.optionalKey(Schema.String.annotate({ description: 'The menu Id.' })),
    restaurantId: Schema.optionalKey(Schema.String.annotate({ description: 'The restaurant Id.' })),
    restaurantSeoName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The restaurant SEO name.' }),
    ),
    serviceType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The service type, such as collection or delivery.' }),
    ),
    tenant: Schema.optionalKey(Schema.String.annotate({ description: 'The tenant.' })),
    unavailableProductIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'The unavailable product Ids.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'basketId',
          'menuId',
          'restaurantId',
          'restaurantSeoName',
          'serviceType',
          'tenant',
          'unavailableProductIds',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A reorder response.' })
  .annotate({ identifier: 'ConsumerOrderReorderResponse' })

export type ConsumerOrderReorderResponse = Schema.Schema.Type<
  typeof ConsumerOrderReorderResponseSchema
>

export const ConsumerOrdersPlacementLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the link.' })),
    templated: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'A value indicating whether the URL is templated.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['href', 'templated'].includes(key)),
    ),
  )
  .annotate({ description: 'A link to an API resource.' })
  .annotate({ identifier: 'ConsumerOrdersPlacementLink' })

export type ConsumerOrdersPlacementLink = Schema.Schema.Type<
  typeof ConsumerOrdersPlacementLinkSchema
>

export const ConsumerOrdersPlacementErrorResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      Schema.Record(Schema.String, ConsumerOrdersPlacementLinkSchema).annotate({
        description: 'The links information, if any.',
      }),
    ),
    detail: Schema.optionalKey(
      Schema.NullOr(Schema.Unknown).annotate({ description: 'The optional error detail.' }),
    ),
    errorCode: Schema.optionalKey(Schema.String.annotate({ description: 'The API error code.' })),
    errorId: Schema.optionalKey(Schema.String.annotate({ description: 'The API error Id.' })),
    fingerprint: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The error fingerprint, if available.',
      }),
    ),
    message: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The error message.' }),
    ),
    requestId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The request Id, if available.' }),
    ),
    statusCode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
    ),
    timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp of the error.' }),
    ),
    version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The version of the API that generated the error.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          '_links',
          'detail',
          'errorCode',
          'errorId',
          'fingerprint',
          'message',
          'requestId',
          'statusCode',
          'timestamp',
          'version',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'An error response.',
    jsonSchemaExamples: [
      {
        _links: {},
        errorCode: 'ErrorCode',
        errorId: 'c9e62582-4dbe-4eac-a982-b3fa2cb04fa0',
        message: 'An error occurred.',
        requestId: '8000024c-0002-fe00-b63f-84710c7967bb',
        statusCode: 500,
        timestamp: '2019-04-16T17:52:50.000Z',
        version: '1.0.1012 (377c04c)',
      },
    ],
  })
  .annotate({ identifier: 'ConsumerOrdersPlacementErrorResponse' })

export type ConsumerOrdersPlacementErrorResponse = Schema.Schema.Type<
  typeof ConsumerOrdersPlacementErrorResponseSchema
>

export const ConsumerOrdersPlacementReferralStateSchema = Schema.Literals(['None', 'ReferredByWeb'])
  .annotate({ description: 'Order referral source' })
  .annotate({ identifier: 'ConsumerOrdersPlacementReferralState' })

export type ConsumerOrdersPlacementReferralState = Schema.Schema.Type<
  typeof ConsumerOrdersPlacementReferralStateSchema
>

export const ConsumerOrdersPlacementRequestV1Schema = Schema.StructWithRest(
  Schema.Struct({
    applicationId: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Id of application that is placing the order.',
    }),
    applicationName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of application that is placing the order.',
      }),
    ),
    applicationVersion: Schema.String.annotate({
      description: 'The version of application that is placing the order.',
    }),
    basketId: Schema.String.annotate({ description: 'The basket Id.' }),
    customerNotes: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description:
          'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
      }),
    ),
    deviceId: Schema.String.annotate({
      description: 'The identifier/ip of the device that is placing the order.',
    }),
    deviceName: Schema.String.annotate({
      description: 'The name of the device that is placing the order.',
    }),
    referralState: Schema.optionalKey(
      ConsumerOrdersPlacementReferralStateSchema.annotate({ description: 'Order referral source' }),
    ),
    removedIngredientsEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'A value indicating whether the basket contains removed ingredients.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'applicationId',
          'applicationName',
          'applicationVersion',
          'basketId',
          'customerNotes',
          'deviceId',
          'deviceName',
          'referralState',
          'removedIngredientsEnabled',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'An object representing the request to place an order for a given basket Id.',
    jsonSchemaExamples: [
      {
        applicationId: 4,
        applicationVersion: 'android-test-version',
        basketId: 'basket_gh23i_PS4_',
        customerNotes: {
          NoteForDriver: 'Call me when you get here',
          NoteForRestaurant: 'No mayonnaise',
        },
        deviceId: 'Swagger-DeviceId',
        deviceName: 'Swagger-DeviceName',
        referralState: 'ReferredByWeb',
        removedIngredientsEnabled: false,
      },
    ],
  })
  .annotate({ identifier: 'ConsumerOrdersPlacementRequestV1' })

export type ConsumerOrdersPlacementRequestV1 = Schema.Schema.Type<
  typeof ConsumerOrdersPlacementRequestV1Schema
>

export const ConsumerOrdersPlacementRequestV2Schema = Schema.StructWithRest(
  Schema.Struct({
    basketId: Schema.String.annotate({ description: 'The basket Id.' }),
    customerNotes: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description:
          'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
      }),
    ),
    referralState: Schema.optionalKey(
      ConsumerOrdersPlacementReferralStateSchema.annotate({ description: 'Order referral source' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['basketId', 'customerNotes', 'referralState'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'An object representing the request to place an order for a given basket Id.',
    jsonSchemaExamples: [
      {
        basketId: 'basket_gh23i_PS4_',
        customerNotes: {
          NoteForDriver: 'Call me when you get here',
          NoteForRestaurant: 'No mayonnaise',
        },
        referralState: 'ReferredByWeb',
      },
    ],
  })
  .annotate({ identifier: 'ConsumerOrdersPlacementRequestV2' })

export type ConsumerOrdersPlacementRequestV2 = Schema.Schema.Type<
  typeof ConsumerOrdersPlacementRequestV2Schema
>

export const ConsumerOrdersPlacementResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    friendlyOrderId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The friendly order Id.' }),
    ),
    orderId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the order.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['friendlyOrderId', 'orderId'].includes(key)),
    ),
  )
  .annotate({ description: 'An order placement response.' })
  .annotate({ identifier: 'ConsumerOrdersPlacementResponse' })

export type ConsumerOrdersPlacementResponse = Schema.Schema.Type<
  typeof ConsumerOrdersPlacementResponseSchema
>

export const ConsumerStatusSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: '' })
  .annotate({ identifier: 'ConsumerStatus' })

export type ConsumerStatus = Schema.Schema.Type<typeof ConsumerStatusSchema>

export const CourierFeedbackRequestSchema = Schema.Struct({
  additionalComment: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 210, {
          expected: 'a string of at most 210 characters',
        }),
      ),
    ).annotate({ description: 'An additional free form comment accompanying the feedback' }),
  ),
  isPositiveFeedback: Schema.Boolean.annotate({
    description: 'A flag to determine if the feedback is overall positive',
  }),
  reasons: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of reasons describing the feedback',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        additionalComment: 'Went above and beyond',
        isPositiveFeedback: true,
        reasons: ['had thermal bag', 'friendly'],
      },
    ],
  })
  .annotate({ identifier: 'CourierFeedbackRequest' })

export type CourierFeedbackRequest = Schema.Schema.Type<typeof CourierFeedbackRequestSchema>

export const CourierStatusSchema = Schema.Literals([
  'ONBOARDING',
  'STALLED',
  'SURPLUS',
  'ACTIVE',
  'INACTIVE',
  'RELIABILITY_ISSUES',
  'VEHICLE_ISSUES',
  'INCIDENT_ISSUES',
  'OTHER_ACCOUNT_ISSUES',
  'EXPIRED_DOCUMENTS',
  'REJECTED',
  'WITHDRAWN',
  'BANNED',
  'LEFT_NETWORK',
])
  .annotate({
    description:
      'The courier application status. A courier could have one of these status associated with their application, here is a brief example of each status. <p>`ON-BOARDING` - Courier is actively trying to be on-boarded and will progress through the courier on-boarding program</p><p>`STALLED` - Courier has not proceeded with a step inside the courier on-boarding program for 14 days and will not to proceed further</p><p>`SURPLUS` - Zone has been closed for On-boarding; courier cannot proceed until zone on-boarding re-opens</p><p>`ACTIVE` - Courier has interacted with the app within the last two weeks and will be automatically scheduled based on their availability, receive notifications and may complete orders</p><p>`INACTIVE` - Courier has not interacted with the app for at least two weeks, and will not be scheduled for shifts. May interact with the app to convert their status to active, and be eligible for shifts and deliveries</p><p>`RELIABILITY_ISSUES` - No longer in use, historically account was suspended due to frequent flakes or rejected orders</p><p>`VEHICLE_ISSUES` - Account suspended due to reported vehicle problems, but may reactivate by contacting courier support</p><p>`INCIDENT_ISSUES` - Account suspended indefinitely due to significant concern (used exclusively by Incidents team)</p><p>`OTHER_ACCOUNT_ISSUES` - General account suspension, usually in connection with problems not categorised under regular courier status</p><p>`EXPIRED_DOCUMENTS` - General account suspension, typically for expired right to work documentation</p><p>`REJECTED` - Applicant did not meet minimum requirements for access to the network</p><p>`WITHDRAWN` - Applicant decided not to proceed with onboarding</p><p>`BANNED` - Courier’s access to the network was revoked following escalation</p><p>`LEFT_NETWORK` - Courier voluntarily left the network</p>',
  })
  .annotate({ identifier: 'CourierStatus' })

export type CourierStatus = Schema.Schema.Type<typeof CourierStatusSchema>

export const JobStatusSchema = Schema.Literals([
  'UNASSIGNED',
  'ASSIGNED_PENDING_ACCEPTED',
  'ASSIGNED',
  'ACCEPTED',
  'PARKING',
  'ARRIVED',
  'ENTERED',
  'COMPLETED',
])
  .annotate({ description: 'All possible job status during a delivery process.' })
  .annotate({ identifier: 'JobStatus' })

export type JobStatus = Schema.Schema.Type<typeof JobStatusSchema>

export const OrderCancelledSchema = Schema.Struct({
  cancellationTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current timestamp for the cancelled order.',
      jsonSchemaExamples: [1593444834],
    }),
  ),
  collectJobStatus: Schema.optionalKey(
    JobStatusSchema.annotate({ description: 'The collect job status for the cancelled order.' }),
  ),
  courierId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Courier identifier for the cancelled order.',
      jsonSchemaExamples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
    }),
  ),
  deliveryId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deliver identifier for the cancelled order.',
      jsonSchemaExamples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
    }),
  ),
  isAlcoholDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The cancelled order contains alcoholic products when true.',
    }),
  ),
  isCashPayment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The cancelled order was cash payment when true.' }),
  ),
  orderNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Order number for the cancelled order.',
      jsonSchemaExamples: ['10113445'],
    }),
  ),
  restaurantName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Restaurant name for the cancelled order.',
      jsonSchemaExamples: ['MacDonalds'],
    }),
  ),
})
  .annotate({ description: 'The order cancelled object holds the details of a cancelled order.' })
  .annotate({ identifier: 'OrderCancelled' })

export type OrderCancelled = Schema.Schema.Type<typeof OrderCancelledSchema>

export const DoNotUseStatusSchema = Schema.Literals([
  'IN_USE',
  'NOT_IN_USE',
  'UNRESPONSIVE',
  'PAUSE_ORDERS',
  'CANCELLATION',
])
  .annotate({ description: 'The usability status of a courier' })
  .annotate({ identifier: 'DoNotUseStatus' })

export type DoNotUseStatus = Schema.Schema.Type<typeof DoNotUseStatusSchema>

export const SyncFlexStateTypeSchema = Schema.Literals(['CODE_RED', 'OPEN', 'SEEKING', 'CLOSED'])
  .annotate({
    description:
      '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
  })
  .annotate({ identifier: 'SyncFlexStateType' })

export type SyncFlexStateType = Schema.Schema.Type<typeof SyncFlexStateTypeSchema>

export const CourierZoneFlexStateSchema = Schema.Struct({
  deliveryZoneId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Delivery zone identifier for flex state.',
      jsonSchemaExamples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
    }),
  ),
  deliveryZoneName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Delivery zone name for flex state.',
      jsonSchemaExamples: ['Winnipeg SW'],
    }),
  ),
  flexAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flex states are enabled when true' }),
  ),
  flexStateType: Schema.optionalKey(
    SyncFlexStateTypeSchema.annotate({
      description:
        '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
    }),
  ),
})
  .annotate({
    description:
      'The courier zone flex state object, contains the flex state type and the flex availability status for a given delivery zone.',
  })
  .annotate({ identifier: 'CourierZoneFlexState' })

export type CourierZoneFlexState = Schema.Schema.Type<typeof CourierZoneFlexStateSchema>

export const FeesSchema = Schema.Struct({
  bonuses: Schema.optionalKey(
    Schema.Array(BonusSummarySchema)
      .check(Schema.isBetweenLength(1, 1))
      .annotate({
        description:
          'List of bonuses that may be granted to the courier under specific situations.',
      }),
  ),
  deliveryFee: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Delivery fee paid by the customer',
      jsonSchemaExamples: [500],
    }),
  ),
  driveScoreSubsidy: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Drive score subsidy paid to courier',
      jsonSchemaExamples: [200],
    }),
  ),
  jobPay: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Job pay is the sum of the pay components subsidy, drive score subsidy and delivery fee.',
      jsonSchemaExamples: [100],
    }),
  ),
  reimbursements: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Reimbursements paid to courier. This might occur in the event of an order cancellation, order other refundable reasons.',
      jsonSchemaExamples: [100],
    }),
  ),
  subsidy: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Skip subsidy paid to courier',
      jsonSchemaExamples: [90],
    }),
  ),
  tip: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Tip the courier might get from customers when an order is placed',
      jsonSchemaExamples: [180],
    }),
  ),
})
  .annotate({ description: 'The calculated courier payment components.' })
  .annotate({ identifier: 'Fees' })

export type Fees = Schema.Schema.Type<typeof FeesSchema>

export const JobTypeSchema = Schema.Literals(['COLLECT', 'DELIVER'])
  .annotate({
    description:
      'The job type classifies the type of job assigned to the courier. When an order is placed by the customer, two jobs are created for the courier, a collect job and a deliver job, basically the courier have to complete both jobs, first the collect job, which is the one where the order is collected from the restaurant and the deliver job as the job of delivering the order to the customer.',
  })
  .annotate({ identifier: 'JobType' })

export type JobType = Schema.Schema.Type<typeof JobTypeSchema>

export const SyncPaymentTypeSchema = Schema.Literals(['PAID', 'UNPAID'])
  .annotate({ description: 'The order payment status.' })
  .annotate({ identifier: 'SyncPaymentType' })

export type SyncPaymentType = Schema.Schema.Type<typeof SyncPaymentTypeSchema>

export const JobDetailsSchema = Schema.Struct({
  alcoholDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The order contains alcoholic products when true.' }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The courier's balance regarding the job. When cash orders happen usually the courier pays out of his pocket, that would add credit to him until he's paid in full.",
      jsonSchemaExamples: [0],
    }),
  ),
  courierId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Courier identifier for the job details',
      jsonSchemaExamples: ['61376a78-12e1-4f11-bba2-2097a65s2d75'],
    }),
  ),
  deliveryId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Delivery identifier for the job.',
      jsonSchemaExamples: ['61376a78-12e1-4f11-bba2-2097a65s2d75'],
    }),
  ),
  destination: Schema.optionalKey(
    AddressSchema.annotate({ description: 'The job address complete information.' }),
  ),
  distance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The distance between the courier location and the job destination.',
    }),
  ),
  fees: Schema.optionalKey(
    FeesSchema.annotate({
      description: 'The calculated components of the courier payment for the job.',
    }),
  ),
  groceryDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The order contains grocery delivery when true.' }),
  ),
  jobType: Schema.optionalKey(
    JobTypeSchema.annotate({
      description:
        'The job type classifies the type of job assigned to the courier. When an order is placed by the customer, two jobs are created for the courier, a collect job and a deliver job, basically the courier have to complete both jobs, first the collect job, which is the one where the order is collected from the restaurant, finally the deliver job as the job of delivering the order to the customer.',
    }),
  ),
  orderNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Incrementing number generated for each particular order.',
      jsonSchemaExamples: ['10113045'],
    }),
  ),
  paymentType: Schema.optionalKey(
    SyncPaymentTypeSchema.annotate({
      description: 'The order payment status associated with the job.',
    }),
  ),
  restaurantName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Restaurant's name.",
      jsonSchemaExamples: ['MacDonalds'],
    }),
  ),
  status: Schema.optionalKey(
    JobStatusSchema.annotate({
      description: 'All the possible job status that might occur during a delivery process.',
    }),
  ),
  time: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Job creation time stamp.',
      jsonSchemaExamples: [1593444834],
    }),
  ),
})
  .annotate({
    description: 'The details of a job which may be assigned to a courier for delivery.',
  })
  .annotate({ identifier: 'JobDetails' })

export type JobDetails = Schema.Schema.Type<typeof JobDetailsSchema>

export const OrderAcceptanceTimesSchema = Schema.Struct({
  currentSystemTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The time the delivery offer was made to the courier.',
      jsonSchemaExamples: [1593444834],
    }),
  ),
  expirationTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The time when the offer to the courier will expire. Usually the courier has 60 seconds to accept a new offer.',
      jsonSchemaExamples: [1593444834],
    }),
  ),
  viewedTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The time the delivery offer was viewed by the courier',
      jsonSchemaExamples: [1593444834],
    }),
  ),
})
  .annotate({ description: 'The acceptance times used to present the offer to the courier.' })
  .annotate({ identifier: 'OrderAcceptanceTimes' })

export type OrderAcceptanceTimes = Schema.Schema.Type<typeof OrderAcceptanceTimesSchema>

export const ShiftTypeSchema = Schema.Literals([
  'REGULAR',
  'ON_CALL',
  'OVERFLOW',
  'ALCOHOL_ELIGIBLE',
  'UNKNOWN',
])
  .annotate({ description: 'The types of shifts available for the couriers.' })
  .annotate({ identifier: 'ShiftType' })

export type ShiftType = Schema.Schema.Type<typeof ShiftTypeSchema>

export const VehicleSchema = Schema.Literals(['CAR', 'BICYCLE', 'TRICYCLE', 'VAN', 'TRUCK'])
  .annotate({ description: 'All The types of vehicle available.' })
  .annotate({ identifier: 'Vehicle' })

export type Vehicle = Schema.Schema.Type<typeof VehicleSchema>

export const ShiftSchema = Schema.Struct({
  deliveryZoneId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Delivery zone id the shift was created for.',
      jsonSchemaExamples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Timestamp for when the shift was ended.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shift identifier.',
      jsonSchemaExamples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
    }),
  ),
  shiftType: Schema.optionalKey(
    ShiftTypeSchema.annotate({ description: 'Type of shift the courier is on' }),
  ),
  startDate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Timestamp for when the shift was started.' }),
  ),
  vehicle: Schema.optionalKey(VehicleSchema.annotate({ description: 'Type of vehicle on shift' })),
})
  .annotate({
    description: 'The shift object associated with a courier on a courier sync payload update.',
  })
  .annotate({ identifier: 'Shift' })

export type Shift = Schema.Schema.Type<typeof ShiftSchema>

export const TopUpPromotionSchema = Schema.Struct({
  currentAcceptanceRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The current order acceptance rate calculated for the courier.',
      jsonSchemaExamples: [9500],
    }),
  ),
  requiredAcceptanceRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The required acceptance rate the courier should have to be eligible for top up bonus subsidy.',
      jsonSchemaExamples: [8000],
    }),
  ),
  showAcceptanceRate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enables showing the courier acceptance rate when true',
    }),
  ),
})
  .annotate({ description: 'The zone profile object for a given delivery zone.' })
  .annotate({ identifier: 'TopUpPromotion' })

export type TopUpPromotion = Schema.Schema.Type<typeof TopUpPromotionSchema>

export const CourierSyncSchema = Schema.Struct({
  cancelledOrderSummaries: Schema.optionalKey(
    Schema.Array(OrderCancelledSchema)
      .check(Schema.isBetweenLength(1, 1))
      .annotate({
        description: 'List with a summary of all the cancelled orders associated with the courier.',
      }),
  ),
  checkedInState: Schema.optionalKey(
    CheckedInStateSchema.annotate({
      description: 'The state of a courier on a shift. A courier might be checked in or not.',
    }),
  ),
  doNotUseStatus: Schema.optionalKey(
    DoNotUseStatusSchema.annotate({ description: 'The courier usability status.' }),
  ),
  earlyCheckoutAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The possibility of an early checkout of the shift is available when true.',
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'First name of the courier in which the updated sync payload was requested for.',
      jsonSchemaExamples: ['John'],
    }),
  ),
  flexStateForAssignedZones: Schema.optionalKey(
    Schema.Array(CourierZoneFlexStateSchema)
      .check(Schema.isBetweenLength(2, 2))
      .annotate({
        description:
          'List of flex state types for each delivery zone the courier is currently on a delivery process or have already delivered orders.',
      }),
  ),
  isLiveFlexStatesAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The live flex states are enabled when true.' }),
  ),
  jobs: Schema.optionalKey(
    Schema.Array(JobDetailsSchema)
      .check(Schema.isBetweenLength(2, 2))
      .annotate({ description: 'The list of jobs assigned to the courier.' }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last name of the courier in which the updated sync payload was requested for.',
      jsonSchemaExamples: ['Doe'],
    }),
  ),
  localSaveSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Static value with the amount of seconds the application is supposed to save a fresh courier location. The logic implemented expects the application to save a new location when the elapsed seconds is greater equal than local send seconds.',
      jsonSchemaExamples: [5],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the courier in which the updated sync payload was requested for.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  orderAcceptanceTimes: Schema.optionalKey(
    OrderAcceptanceTimesSchema.annotate({
      description: 'The acceptance times used to present the offer to the courier.',
    }),
  ),
  remainingJobs: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Amount of remaining jobs assignable to the courier.',
      jsonSchemaExamples: [2],
    }),
  ),
  serverGateMeters: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Static value with the distance in meters the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the distance to the previous location is greater equal than server gate meters.',
      jsonSchemaExamples: [0],
    }),
  ),
  serverSendSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Static value with the amount of seconds the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the elapsed seconds is greater equal than server send seconds.',
      jsonSchemaExamples: [60],
    }),
  ),
  shift: Schema.optionalKey(
    ShiftSchema.annotate({
      description: 'The shift details in which the courier is signed up for.',
    }),
  ),
  status: Schema.optionalKey(
    CourierStatusSchema.annotate({ description: 'The courier application status.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current timestamp for the courier sync updated payload.',
      jsonSchemaExamples: [1593444834],
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time zone in which the courier shift was started.',
      jsonSchemaExamples: ['GMT-6'],
    }),
  ),
  topUpPromotion: Schema.optionalKey(
    TopUpPromotionSchema.annotate({
      description: 'Calculated top up promotion settings for the courier.',
    }),
  ),
  totalDeliveries: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Number of deliveries completed by the courier.',
      jsonSchemaExamples: [11],
    }),
  ),
})
  .annotate({
    description:
      'The courier sync payload holds the updated values for deliveries, personal information, location and shifts associated with a particular courier.',
  })
  .annotate({ identifier: 'CourierSync' })

export type CourierSync = Schema.Schema.Type<typeof CourierSyncSchema>

export const CreateAttemptedDeliveryQuerySchema = Schema.Struct({
  ReasonCode: Schema.optionalKey(
    Schema.Literals(['ProblemWithAddress', 'NoAnswer']).annotate({
      description: 'The reason the attempted delivery event was created',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ ReasonCode: 'ProblemWithAddress' }] })
  .annotate({ identifier: 'CreateAttemptedDeliveryQuery' })

export type CreateAttemptedDeliveryQuery = Schema.Schema.Type<
  typeof CreateAttemptedDeliveryQuerySchema
>

export const CreateCancellationQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    comments: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Additional comments' }),
    ),
    reasonCode: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'rest_cancelled_customer_requested',
          'rest_cancelled_customer_absent',
          'rest_cancelled_out_of_stock',
          'rest_cancelled_drivers_unavailable',
          'rest_cancelled_fake_order',
          'rest_cancelled_too_busy',
          'rest_cancelled_other',
        ]),
      ).annotate({ description: 'Reason for order cancellation' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['comments', 'reasonCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateCancellationQuery' })

export type CreateCancellationQuery = Schema.Schema.Type<typeof CreateCancellationQuerySchema>

export const CreateModifierSchema = Schema.Struct({
  ModifierId: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'CreateModifier' })

export type CreateModifier = Schema.Schema.Type<typeof CreateModifierSchema>

export const CreateModifierGroupSchema = Schema.Struct({
  ModifierGroupId: Schema.optionalKey(Schema.String),
  Modifiers: Schema.optionalKey(Schema.Array(CreateModifierSchema)),
}).annotate({ identifier: 'CreateModifierGroup' })

export type CreateModifierGroup = Schema.Schema.Type<typeof CreateModifierGroupSchema>

export const CreateRemovedIngredientSchema = Schema.Struct({
  Details: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CreateRemovedIngredient' })

export type CreateRemovedIngredient = Schema.Schema.Type<typeof CreateRemovedIngredientSchema>

export const CreateProductSchema = Schema.Struct({
  Date: Schema.optionalKey(Schema.String.annotate({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  ModifierGroups: Schema.optionalKey(Schema.NullOr(Schema.Array(CreateModifierGroupSchema))),
  ProductId: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
  RemovedIngredients: Schema.optionalKey(
    Schema.NullOr(Schema.Array(CreateRemovedIngredientSchema)),
  ),
}).annotate({ identifier: 'CreateProduct' })

export type CreateProduct = Schema.Schema.Type<typeof CreateProductSchema>

export const CreateDealGroupSchema = Schema.Struct({
  DealGroupId: Schema.optionalKey(Schema.String),
  Products: Schema.optionalKey(Schema.Array(CreateProductSchema)),
}).annotate({ identifier: 'CreateDealGroup' })

export type CreateDealGroup = Schema.Schema.Type<typeof CreateDealGroupSchema>

export const CreateDealSchema = Schema.Struct({
  Date: Schema.optionalKey(Schema.String.annotate({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  DealGroups: Schema.optionalKey(Schema.Array(CreateDealGroupSchema)),
  ProductId: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'CreateDeal' })

export type CreateDeal = Schema.Schema.Type<typeof CreateDealSchema>

export const CreateGeoLocationSchema = Schema.Struct({
  Latitude: Schema.optionalKey(Schema.Number),
  Longitude: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'CreateGeoLocation' })

export type CreateGeoLocation = Schema.Schema.Type<typeof CreateGeoLocationSchema>

export const CreateLocationSchema = Schema.Struct({
  GeoLocation: Schema.optionalKey(
    Schema.NullOr(CreateGeoLocationSchema).annotate({
      description: 'Not available across platform yet, but applied for future proofing.',
    }),
  ),
  ZipCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CreateLocation' })

export type CreateLocation = Schema.Schema.Type<typeof CreateLocationSchema>

export const VariationModifierResponseSchema = Schema.Struct({
  AdditionalPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The additional price' }),
  ),
  ModifierGroupId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of the modifier group' }),
  ),
  Selected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this modifier is permitted on this variation',
    }),
  ),
  VariationId: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the variation' })),
  VariationName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the variation' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        AdditionPrice: 12.34,
        ModifierGroupId: '2',
        Selected: true,
        VariationId: '3',
        VariationName: 'Large',
      },
    ],
  })
  .annotate({ identifier: 'VariationModifierResponse' })

export type VariationModifierResponse = Schema.Schema.Type<typeof VariationModifierResponseSchema>

export const UpdateModifierRequestSchema = Schema.Struct({
  AdditionPrice: Schema.optionalKey(Schema.Number.annotate({ description: 'Additional price' })),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  Variations: Schema.optionalKey(
    Schema.Array(VariationModifierResponseSchema).annotate({ description: 'Variations permitted' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Id: '1',
        Name: 'Green',
        Variations: [
          {
            AdditionPrice: 0.3,
            ModifierGroupId: '2',
            Selected: true,
            VariationId: '3',
            VariationName: 'Standard',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'UpdateModifierRequest' })

export type UpdateModifierRequest = Schema.Schema.Type<typeof UpdateModifierRequestSchema>

export const UpdateModifierGroupRequestSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id' })),
  Modifiers: Schema.optionalKey(
    Schema.Array(UpdateModifierRequestSchema).annotate({
      description: 'Modifiers within this group',
    }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Id: '13',
        Modifiers: [
          {
            Id: '1',
            Name: 'Green',
            Variations: [
              {
                AdditionPrice: 0.3,
                ModifierGroupId: '2',
                Selected: true,
                VariationId: '3',
                VariationName: 'Standard',
              },
            ],
          },
          {
            Id: '2',
            Name: 'Medium',
            Variations: [
              {
                AdditionPrice: 0.3,
                ModifierGroupId: '2',
                Selected: true,
                VariationId: '3',
                VariationName: 'Standard',
              },
            ],
          },
          {
            Id: '3',
            Name: 'Spicy',
            Variations: [
              {
                AdditionPrice: 0.3,
                ModifierGroupId: '2',
                Selected: true,
                VariationId: '3',
                VariationName: 'Standard',
              },
            ],
          },
        ],
        Name: 'Salsas',
      },
    ],
  })
  .annotate({ identifier: 'UpdateModifierGroupRequest' })

export type UpdateModifierGroupRequest = Schema.Schema.Type<typeof UpdateModifierGroupRequestSchema>

export const UpdateMenuItemVariationRequestSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  Price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price' })),
})
  .annotate({ jsonSchemaExamples: [{ Id: '12', Name: 'Extra-mega-large', Price: 50 }] })
  .annotate({ identifier: 'UpdateMenuItemVariationRequest' })

export type UpdateMenuItemVariationRequest = Schema.Schema.Type<
  typeof UpdateMenuItemVariationRequestSchema
>

export const CreateMenuItemRequestSchema = Schema.Struct({
  Category: Schema.optionalKey(
    CategoryRequestSchema.annotate({ description: 'Category of the Menu Item' }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the Menu Item' }),
  ),
  HasAllergens: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the menu item has any allergens' }),
  ),
  Labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Labels of the Menu Item' }),
  ),
  Name: Schema.String.annotate({ description: 'Name of the Menu Item' }),
  OptionGroups: Schema.optionalKey(
    Schema.Array(UpdateModifierGroupRequestSchema).annotate({
      description: 'A list of options groups of the Menu Item',
    }),
  ),
  PreferenceGroups: Schema.optionalKey(
    Schema.Array(UpdateModifierGroupRequestSchema).annotate({
      description: 'A list of preference groups of the Menu Item',
    }),
  ),
  ReceiptNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Receipt number or kitchen number of the Menu Item',
    }),
  ),
  Variations: Schema.optionalKey(
    Schema.Array(UpdateMenuItemVariationRequestSchema).annotate({
      description: 'Any variations of the Menu Item',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Category: { Id: '12', Name: 'Pizzas' },
        Description: 'A cheesy pizza, covered in cheese, with extra cheesy bits',
        HasAllergens: false,
        Labels: ['Vegetarian'],
        Name: 'Cheese Pizza',
        OptionGroups: [
          {
            Id: '1',
            Modifiers: [
              {
                AdditionPrice: 0.51,
                Id: '123',
                Name: 'Garlic',
                Variations: [
                  {
                    AdditionalPrice: 0.12,
                    ModifierGroupId: '123',
                    Selected: true,
                    VariationId: '1',
                    VariationName: 'Small',
                  },
                  {
                    AdditionalPrice: 0.23,
                    ModifierGroupId: '123',
                    Selected: true,
                    VariationId: '2',
                    VariationName: 'Large',
                  },
                ],
              },
            ],
            Name: 'Crusts',
          },
        ],
        PreferenceGroups: [
          {
            Id: '1',
            Modifiers: [
              {
                AdditionPrice: 0.51,
                Id: '123',
                Name: 'More cheese',
                Variations: [
                  {
                    AdditionalPrice: 0.12,
                    ModifierGroupId: '123',
                    Selected: true,
                    VariationId: '1',
                    VariationName: 'Small',
                  },
                  {
                    AdditionalPrice: 0.23,
                    ModifierGroupId: '123',
                    Selected: true,
                    VariationId: '2',
                    VariationName: 'Large',
                  },
                ],
              },
            ],
            Name: 'Toppings',
          },
        ],
        ReceiptNumber: '123a',
        Variations: [
          { Id: '1', Name: 'Small', Price: 1 },
          { Id: '2', Name: 'Large', Price: 2.5 },
        ],
      },
    ],
  })
  .annotate({ identifier: 'CreateMenuItemRequest' })

export type CreateMenuItemRequest = Schema.Schema.Type<typeof CreateMenuItemRequestSchema>

export const CreateMessageModelSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'City this order is located in.',
      jsonSchemaExamples: ['london'],
      jsonSchemaDeprecated: true,
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '2 letter ISO code for the country this ticket is about.',
      jsonSchemaExamples: ['gb'],
    }),
  ),
  description: Schema.String.annotate({
    description: 'Description, main body, of the message to send.',
    jsonSchemaExamples: ['Scoober Test'],
  }),
  reason: Schema.String.annotate({
    description: 'Scoober contact reason for this ticket.',
    jsonSchemaExamples: ['front_line_reason_food_quality_cold_crushed_spilled'],
  }),
  restaurantId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Restaurant Id of the order.',
      jsonSchemaExamples: ['1234567'],
    }),
  ),
  scooberJobId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Scoober job ID, if known.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  status: Schema.String.annotate({
    description: 'Status of the Zendesk ticket.',
    jsonSchemaExamples: ['new'],
  }),
  subject: Schema.String.annotate({
    description: 'Subject of the message to send.',
    jsonSchemaExamples: ['Scoober Test'],
  }),
  ticketId: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Zendesk ticket ID this message is about.',
      jsonSchemaExamples: [1234],
    }),
})
  .annotate({ description: 'Information needed to create a message for the Scoober ops team' })
  .annotate({ identifier: 'CreateMessageModel' })

export type CreateMessageModel = Schema.Schema.Type<typeof CreateMessageModelSchema>

export const CreateOffersRequestSchema = Schema.Struct({
  daysOfWeek: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ]),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'Days of week to run the offer' }),
  ),
  endDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The date when offer ends' }),
  ),
  endTime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when offer ends during the day' }),
  ),
  freeProducts: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique identifier of the product.' }),
          ),
          modifiers: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  modifierId: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The unique identifier of the modifier.',
                    }),
                  ),
                  quantity: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'The required quantity of the modifier.',
                    }),
                  ),
                }),
              ),
            ).annotate({ description: 'The collection of preselected modifiers for the item.' }),
          ),
        }),
      ),
    ).annotate({ description: 'The product that gets 100% discount applied' }),
  ),
  offerDescription: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The description of the offer.' }),
  ),
  offerTemplateId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Internal id of offer template',
    }),
  ),
  qualifyingProductIds: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'One of those products needed to be included in the collection of products to make offer applicable',
    }),
  ),
  qualifyingValue: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        currency: Schema.optionalKey(
          Schema.String.annotate({ description: 'Currency code in ISO 4217 format' }),
        ),
        value: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Smallest unit of local currency',
          }),
        ),
      }),
    ).annotate({ description: 'Minimum qualifying value for offer to be applied' }),
  ),
  startDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The date when offer starts' }),
  ),
  startTime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when offer starts during the day' }),
  ),
})
  .annotate({
    description: 'The request object for creating of new offer group.',
    jsonSchemaExamples: [
      {
        daysOfWeek: ['Monday', 'Friday'],
        endDate: '2019-09-03',
        endTime: '13:00:00',
        offerDescription: 'This is offer description',
        offerTemplateId: 333,
        qualifyingValue: { currency: 'GBP', value: 1000 },
        startDate: '2019-08-06',
        startTime: '12:00:00',
      },
    ],
  })
  .annotate({ identifier: 'CreateOffersRequest' })

export type CreateOffersRequest = Schema.Schema.Type<typeof CreateOffersRequestSchema>

export const CreateOrderDetailsSchema = Schema.Struct({
  Location: Schema.optionalKey(CreateLocationSchema),
}).annotate({ identifier: 'CreateOrderDetails' })

export type CreateOrderDetails = Schema.Schema.Type<typeof CreateOrderDetailsSchema>

export const CreateRequestSchema = Schema.Struct({
  Deals: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        CreateDealSchema.annotate({ description: 'Individual deal to added to new basket.' }),
      ),
    ).annotate({ description: 'All deals to added to new basket.' }),
  ),
  MenuGroupId: Schema.optionalKey(Schema.String),
  OrderDetails: Schema.optionalKey(
    CreateOrderDetailsSchema.annotate({
      description: 'Information needed to allow an order to be placed on a basket.',
    }),
  ),
  Products: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        CreateProductSchema.annotate({ description: 'Individual product to added to new basket.' }),
      ),
    ).annotate({ description: 'All products to added to new basket.' }),
  ),
  RestaurantSeoName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A unique per tenant identifier for a restaurant used for external operations.',
    }),
  ),
})
  .annotate({ description: 'The request object for creating a basket.' })
  .annotate({ identifier: 'CreateRequest' })

export type CreateRequest = Schema.Schema.Type<typeof CreateRequestSchema>

export const CreateRestaurantCompensationQuerySchema = Schema.Struct({
  Comments: Schema.optionalKey(
    Schema.String.annotate({ description: 'Any other comments to add to the request' }),
  ),
  ReasonCode: Schema.optionalKey(
    Schema.Literals(['NotSet', 'BeingPrepared', 'OnItsWay', 'Delivered', 'Unknown']).annotate({
      description: 'The reason why compensation is due',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      { Comments: 'Driver had just left the restaurant', ReasonCode: 'OnItsWay' },
    ],
  })
  .annotate({ identifier: 'CreateRestaurantCompensationQuery' })

export type CreateRestaurantCompensationQuery = Schema.Schema.Type<
  typeof CreateRestaurantCompensationQuerySchema
>

export const CreateSupportTicketRequestSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message with the support details' }),
  ),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'Subject of the ticket' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type the ticket belongs to' })),
})
  .annotate({
    description: 'Request containing support ticket information',
    jsonSchemaExamples: [
      {
        message: 'Change weekly budget',
        subject: 'Top Placement - Interest',
        type: 'top_placement__interest',
      },
    ],
  })
  .annotate({ identifier: 'CreateSupportTicketRequest' })

export type CreateSupportTicketRequest = Schema.Schema.Type<typeof CreateSupportTicketRequestSchema>

export const CreateTicketModelSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'City of the delivery in question of this ticket.',
      jsonSchemaExamples: ['london'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '2 letter ISO code of the country this pertains to. Will be inferred from queried API.',
      jsonSchemaExamples: ['gb'],
    }),
  ),
  courier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Courier who created this query.',
      jsonSchemaExamples: ['scoober'],
    }),
  ),
  description: Schema.String.annotate({
    description: 'Description (main body) of the ticket.',
    jsonSchemaExamples: ['Scoober Test'],
  }),
  externalId: Schema.String.annotate({
    description:
      'We will note this as incident/ticket/query ID used by the calling party and include it for their future reference.',
    jsonSchemaExamples: ['slack:1'],
  }),
  language: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '2 letter ISO code of the language for the ticket. Will be inferred from queried API.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  reason: Schema.String.annotate({
    description: 'Scoober reason code for the creation of this ticket.',
    jsonSchemaExamples: ['delivery__spilled_food'],
  }),
  requesterEmail: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Ticket requester e-mail address.',
      jsonSchemaExamples: ['requester@scoober.com'],
    }),
  ),
  requesterName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Ticket requester name.',
      jsonSchemaExamples: ['scoober'],
    }),
  ),
  responseUrl: Schema.String.annotate({
    description: 'Where should we respond to with progress on this request?',
    jsonSchemaExamples: ['https://zenbox-api.bob.external.tkwy-staging.io/ticket/response'],
  }),
  scooberJobId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Scoober job ID for this order.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  senderType: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Scoober transmits a sender type value.',
      jsonSchemaExamples: [['internal']],
    }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Ticket status to set on creation of this ticket. Possible values: New, pending, solved.',
      jsonSchemaExamples: ['new'],
    }),
  ),
  subject: Schema.String.annotate({
    description: 'Subject of the ticket.',
    jsonSchemaExamples: ['Scoober Test'],
  }),
})
  .annotate({
    description:
      'Information needed to create a ticket on the Just Eat Zendesk instance for a Scoober delivery support incident',
  })
  .annotate({ identifier: 'CreateTicketModel' })

export type CreateTicketModel = Schema.Schema.Type<typeof CreateTicketModelSchema>

export const CurrentUserResponseSchema = Schema.Struct({
  accountType: Schema.optionalKey(
    Schema.Literals(['Registered', 'Guest']).annotate({
      description: 'The account type of the consumer.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ description: "The consumer's email address." }),
  ),
  firstName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The consumer's first name." }),
  ),
  globalUserId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Global identifier for consumer and tenant.',
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The consumer's last name." }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        accountType: 'Registered',
        email: 'example@just-eat.com',
        firstName: 'Bob',
        globalUserId: '8It2lEaJjG82nJtxO00Iab0CoF0=',
        lastName: 'Smith',
      },
    ],
  })
  .annotate({ identifier: 'CurrentUserResponse' })

export type CurrentUserResponse = Schema.Schema.Type<typeof CurrentUserResponseSchema>

export const CustomerOrderDetailsErrorTypeSchema = Schema.Literals([
  'None',
  'Unknown',
  'OrderTimeNotFound',
  'OrderAddressNotFound',
  'BasketNotFound',
  'AvailabilityNotFound',
  'Unauthorized',
  'UpdateOrderAddressError',
  'UpdateOrderTimeError',
  'DependencyError',
  'InvalidZipcode',
  'InvalidMenuId',
]).annotate({ identifier: 'CustomerOrderDetailsErrorType' })

export type CustomerOrderDetailsErrorType = Schema.Schema.Type<
  typeof CustomerOrderDetailsErrorTypeSchema
>

export const CustomerOrderDetailsErrorResponseSchema = Schema.Struct({
  ErrorType: Schema.optionalKey(
    CustomerOrderDetailsErrorTypeSchema.annotate({ description: 'Value of the error thrown' }),
  ),
  Exceptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of exceptions thrown during the request',
    }),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed message on the error thrown' }),
  ),
})
  .annotate({
    description: 'The error object returned when an operation fails',
    jsonSchemaExamples: [
      {
        ErrorType: 'OrderTimeNotFound',
        Exceptions: [],
        Message: 'Order Time not found for Basket example-basket-id',
      },
    ],
  })
  .annotate({ identifier: 'CustomerOrderDetailsErrorResponse' })

export type CustomerOrderDetailsErrorResponse = Schema.Schema.Type<
  typeof CustomerOrderDetailsErrorResponseSchema
>

export const CustomisationResponseSchema = Schema.Struct({
  config: Schema.optionalKey(
    Schema.Struct({
      liveChatEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Should we enable Live Chat' }),
      ),
      personalisedHelpEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Should we show Personalised Help' }),
      ),
    }),
  ),
  experimentEvents: Schema.optionalKey(
    Schema.Array(ExperimentEventSchema).annotate({
      description: 'list of experiments running for this client',
    }),
  ),
  helpSessionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique id for this help session' }),
  ),
  personalisation: Schema.optionalKey(
    Schema.Struct({
      callRestaurantAction: Schema.optionalKey(HelpActionSchema),
      dataLayer: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'Key/values to be passed to analytics' }),
      ),
      orderActions: Schema.optionalKey(
        Schema.Array(HelpActionSchema).annotate({ description: 'Actions pertaining to the order' }),
      ),
      topLevelActions: Schema.optionalKey(
        Schema.Array(HelpActionSchema).annotate({
          description: 'Top-level actions not necessarily pertaining to the order',
        }),
      ),
    }),
  ),
})
  .annotate({
    description: 'Information about initial options to show to user',
    jsonSchemaExamples: [
      {
        config: { liveChatEnabled: true, personalisedHelpEnabled: true },
        dataLayer: {
          helpData_features:
            'o:cancel_order|o:bad_item|o:call_restaurant|t:open_chatbot|t:email_justeat|t:call_justeat',
          helpData_helpSessionId: 'helpsessionid',
          helpData_isPilot: 32,
          trData_menuType: 'collection',
          trData_trId: null,
          transactionData_dateDiff: -1800,
          transactionData_nTotalItems: 0,
          transactionData_newTransactionId: 'orderid',
          transactionData_orderDelay: null,
          transactionData_orderStatus: 'Accepted',
        },
        experimentEvents: [
          {
            id: 'EX-1742',
            name: 'bandit_exp_new_carousels_2',
            parentId: '1234567890',
            platform: 'optimizely_fullstack',
            variantName: 'variant_d',
            version: '1',
          },
        ],
        helpSessionId: 'helpsessionid',
        personalisation: {
          callRestaurantAction: {
            action: '01234567890',
            buttonEvent: {
              action: 'click_call_restaurant',
              category: 'engagement',
              label: 'call restaurant',
              value: 0,
            },
            buttonType: 'Primary',
            data: {},
            department: 'LiveChat',
            id: 'CallRestaurant',
            notes: 'note',
            postText: [],
            preText: [],
            title: 'Call the restaurant',
            type: 'Call',
          },
          orderActions: [
            {
              action: '/applications/consumerhelp/flows/cancellation/uk/orderid/start',
              buttonEvent: {
                action: 'click_cancel_order',
                category: 'engagement',
                label: 'helpflow',
                value: 0,
              },
              buttonType: 'Secondary',
              data: {},
              department: 'LiveChat',
              id: 'Cancel',
              notes: 'note',
              postText: [],
              preText: [],
              title: 'I want to cancel my order',
              type: 'ChapiGet',
            },
            {
              action: '/applications/consumerhelp/flows/baditems/uk/orderid/start',
              buttonEvent: {
                action: 'click_bad_item',
                category: 'engagement',
                label: 'helpflow',
                value: 0,
              },
              buttonType: 'Secondary',
              data: {},
              department: 'LiveChat',
              id: 'BadItem',
              notes: 'note',
              postText: [],
              preText: [],
              title: "I'm unhappy with my order",
              type: 'ChapiGet',
            },
          ],
        },
        topLevelActions: [
          {
            action: null,
            buttonEvent: {
              action: 'click_open_chatbot',
              category: 'engagement',
              label: 'open chatbot',
              value: 0,
            },
            buttonType: 'Primary',
            data: {},
            department: 'LiveChat',
            id: 'StartChatBot',
            notes: 'note',
            postText: [],
            preText: [],
            title: 'Chat to us',
            type: 'Chatbot',
          },
          {
            action: 'info@just-eat.co.uk',
            buttonEvent: {
              action: 'click_email_justeat',
              category: 'engagement',
              label: 'email justeat',
              value: 0,
            },
            buttonType: 'Secondary',
            data: {},
            department: 'LiveChat',
            id: 'EmailJustEat',
            notes: 'note',
            postText: [],
            preText: [],
            title: 'Email our happy helpers',
            type: 'Email',
          },
          {
            action: '0344 243 7777',
            buttonEvent: {
              action: 'click_call_justeat',
              category: 'engagement',
              label: 'call justeat',
              value: 0,
            },
            buttonType: 'Secondary',
            data: {},
            department: 'LiveChat',
            id: 'PhoneJustEat',
            notes: 'note',
            postText: [],
            preText: [],
            title: 'Phone a human',
            type: 'Call',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'CustomisationResponse' })

export type CustomisationResponse = Schema.Schema.Type<typeof CustomisationResponseSchema>

export const CustomisationResponseWebSchema = Schema.Struct({
  config: Schema.optionalKey(
    Schema.Struct({
      liveChatEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Should we enable Live Chat' }),
      ),
      personalisedHelpEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Should we show Personalised Help' }),
      ),
    }).annotate({ description: 'General config / feature toggles' }),
  ),
  helpSessionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique id for this help session' }),
  ),
  order: Schema.optionalKey(
    Schema.Struct({
      friendlyReference: Schema.optionalKey(
        Schema.String.annotate({ description: 'Friendly order id.  Usually numeric' }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'Alphanumeric order id' })),
      status: Schema.optionalKey(
        Schema.Struct({
          dateText: Schema.optionalKey(
            Schema.String.annotate({ description: 'The date / time to display to the customer' }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is this an active order?' }),
          ),
          isFinishedWithNegativeOutcome: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Is this order in a final, unhappy (e.g. Cancelled) state?',
            }),
          ),
          isFinishedWithPositiveOutcome: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is this order in a final, happy, state?' }),
          ),
          isForDelivery: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Is this a delivery order (as opposed to collection)?',
            }),
          ),
          preAcceptance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Is this order still awaiting acceptance from a restaurant?',
            }),
          ),
          preamble: Schema.optionalKey(
            Schema.String.annotate({
              description: "Friendly 'preamble' text to display to the customer",
            }),
          ),
          statusText: Schema.optionalKey(
            Schema.String.annotate({ description: 'Friendly text to display to the customer' }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The consumer status of the order' }),
          ),
        }).annotate({ description: 'Information related to the status of the order' }),
      ),
    }).annotate({ description: "The customer's most recent or specified order" }),
  ),
  personalisation: Schema.optionalKey(
    Schema.Struct({
      callRestaurantAction: Schema.optionalKey(
        HelpActionSchema.annotate({
          description: 'Action to call the restaurant, if possible at this time',
        }),
      ),
      dataLayer: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'Key/values to be passed to analytics' }),
      ),
      orderActions: Schema.optionalKey(
        Schema.Array(HelpActionSchema).annotate({ description: 'Actions pertaining to the order' }),
      ),
      topLevelActions: Schema.optionalKey(
        Schema.Array(HelpActionSchema).annotate({
          description: 'Top-level actions not necessarily pertaining to the order',
        }),
      ),
    }).annotate({ description: 'The actions that are relevant to this customer / order' }),
  ),
  restaurant: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the restaurant' })),
      telephone: Schema.optionalKey(
        Schema.String.annotate({ description: "Restaurant's telephone number" }),
      ),
      thumbnail: Schema.optionalKey(
        Schema.String.annotate({ description: "URI for the restaurant's thumbnail image" }),
      ),
    }).annotate({ description: 'The restaurant of the most recent or specified order' }),
  ),
  user: Schema.optionalKey(
    Schema.Struct({
      isLoggedIn: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Is the user currently logged in?' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: "The user's name" })),
    }).annotate({ description: 'The current user' }),
  ),
})
  .annotate({
    description: 'Information about initial options to show to user',
    jsonSchemaExamples: [
      {
        config: { liveChatEnabled: true, personalisedHelpEnabled: true },
        dataLayer: {
          helpData_features:
            'o:cancel_order|o:bad_item|o:call_restaurant|t:open_chatbot|t:email_justeat|t:call_justeat',
          helpData_helpSessionId: 'helpsessionid',
          helpData_isPilot: 32,
          trData_menuType: 'collection',
          trData_trId: null,
          transactionData_dateDiff: -1800,
          transactionData_nTotalItems: 0,
          transactionData_newTransactionId: 'orderid',
          transactionData_orderDelay: null,
          transactionData_orderStatus: 'Accepted',
        },
        helpSessionId: 'helpsessionid',
        order: {
          friendlyReference: '1234567890',
          id: 'alphanumericid',
          status: {
            dateText: '11:48',
            isActive: true,
            isFinishedWithNegativeOutcome: false,
            isFinishedWithPositiveOutcome: false,
            isForDelivery: true,
            preAcceptance: false,
            preamble: 'Delivering around',
            statusText:
              'The restaurant has confirmed the delivery time. The countdown to your first bite has begun...',
            value: 'Accepted',
          },
        },
        personalisation: {
          callRestaurantAction: {
            action: '01234567890',
            buttonEvent: {
              action: 'click_call_restaurant',
              category: 'engagement',
              label: 'call restaurant',
              value: 0,
            },
            buttonType: 'Primary',
            data: {},
            department: 'LiveChat',
            id: 'CallRestaurant',
            notes: 'note',
            postText: [],
            preText: [],
            title: 'Call the restaurant',
            type: 'Call',
          },
          orderActions: [
            {
              action: '/applications/consumerhelp/flows/cancellation/uk/orderid/start',
              buttonEvent: {
                action: 'click_cancel_order',
                category: 'engagement',
                label: 'helpflow',
                value: 0,
              },
              buttonType: 'Secondary',
              data: {},
              department: 'LiveChat',
              id: 'Cancel',
              notes: 'note',
              postText: [],
              preText: [],
              title: 'I want to cancel my order',
              type: 'ChapiGet',
            },
            {
              action: '/applications/consumerhelp/flows/baditems/uk/orderid/start',
              buttonEvent: {
                action: 'click_bad_item',
                category: 'engagement',
                label: 'helpflow',
                value: 0,
              },
              buttonType: 'Secondary',
              data: {},
              department: 'LiveChat',
              id: 'BadItem',
              notes: 'note',
              postText: [],
              preText: [],
              title: "I'm unhappy with my order",
              type: 'ChapiGet',
            },
          ],
        },
        restaurant: {
          name: "Bob's kebabs",
          telephone: '+44 1234 123123',
          thumbnail:
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRnTQ8sfP8yxicqMBoAymdKzrpjhtwSeCIXdpqhZ7Hrj8FLBfB',
        },
        topLevelActions: [
          {
            action: null,
            buttonEvent: {
              action: 'click_open_chatbot',
              category: 'engagement',
              label: null,
              value: null,
            },
            buttonType: 'Primary',
            data: null,
            department: 'LiveChat',
            id: 'StartChatBot',
            notes: 'note',
            postText: [],
            preText: [],
            title: 'Chat to us',
            type: 'Chatbot',
          },
          {
            action: 'info@just-eat.co.uk',
            buttonEvent: {
              action: 'click_email_justeat',
              category: 'engagement',
              label: null,
              value: null,
            },
            buttonType: 'Secondary',
            data: null,
            department: 'LiveChat',
            id: 'EmailJustEat',
            notes: 'note',
            postText: [],
            preText: [],
            title: 'Email our happy helpers',
            type: 'Email',
          },
          {
            action: '0344 243 7777',
            buttonEvent: {
              action: 'click_call_justeat',
              category: 'engagement',
              label: null,
              value: null,
            },
            buttonType: 'Secondary',
            data: null,
            department: 'LiveChat',
            id: 'PhoneJustEat',
            notes: 'note',
            postText: [],
            preText: [],
            title: 'Phone a human',
            type: 'Call',
          },
        ],
        user: { isLoggedIn: true, name: 'John' },
      },
    ],
  })
  .annotate({ identifier: 'CustomisationResponseWeb' })

export type CustomisationResponseWeb = Schema.Schema.Type<typeof CustomisationResponseWebSchema>

export const DayOfWeekSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6])
  .annotate({ description: '' })
  .annotate({ identifier: 'DayOfWeek' })

export type DayOfWeek = Schema.Schema.Type<typeof DayOfWeekSchema>

export const DealItemVariationSchema = Schema.Struct({
  additionPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
    }),
  ),
  dealItemVariationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A referenced variation id that can be a part of a deal group.',
    }),
  ),
  maxChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of times this deal item variation can be chosen within a given deal group.',
    }),
  ),
  minChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum number of times this deal item variation can be chosen within a given deal group.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      { additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 },
    ],
  })
  .annotate({ identifier: 'DealItemVariation' })

export type DealItemVariation = Schema.Schema.Type<typeof DealItemVariationSchema>

export const DeliveryDriverInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    arrivalTimeAtRestaurant: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'The ISO-8601 datetime arrival time of the driver' }),
    ),
    deliveryState: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['Accepted', 'TransmissionFailed'])).annotate({
        description: 'Current state of the delivery',
      }),
    ),
    driverContactNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The driver's contact telephone number",
      }),
    ),
    driverName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: "The driver's first name" }),
    ),
    dynamicArrivalEstimate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'The ISO-8601 datetime dynamic estimated arrival of the driver' }),
    ),
    estimatedArrivalTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'The ISO-8601 datetime estimated arrival of the driver' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'arrivalTimeAtRestaurant',
          'deliveryState',
          'driverContactNumber',
          'driverName',
          'dynamicArrivalEstimate',
          'estimatedArrivalTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DeliveryDriverInfo' })

export type DeliveryDriverInfo = Schema.Schema.Type<typeof DeliveryDriverInfoSchema>

export const DeliveryFeeSchema = Schema.Struct({
  deliveryCharge: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.String.annotate({ description: 'Currency code in ISO 4217 format' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Smallest unit of local currency',
        }),
      ),
    }).annotate({ description: 'base delivery charge for a given zone' }),
  ),
  freeDelivery: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.String.annotate({ description: 'Currency code in ISO 4217 format' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Smallest unit of local currency',
        }),
      ),
    }).annotate({ description: 'Free delivery over order price' }),
  ),
  minimumOrder: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.String.annotate({ description: 'Currency code in ISO 4217 format' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Smallest unit of local currency',
        }),
      ),
    }).annotate({ description: 'Minimum order value' }),
  ),
  smallOrderCharge: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.String.annotate({ description: 'Currency code in ISO 4217 format' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Smallest unit of local currency',
        }),
      ),
    }).annotate({
      description: 'delivery charge for orders that has order value less then `minimumOrder`',
    }),
  ),
  zoneId: Schema.optionalKey(Schema.String.annotate({ description: 'Id of assigned zone' })),
  zoneName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of assigned zone' })),
}).annotate({ identifier: 'DeliveryFee' })

export type DeliveryFee = Schema.Schema.Type<typeof DeliveryFeeSchema>

export const DeliveryZoneSchema = Schema.Struct({
  deliveryMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'geographical zone generated by SKIP, based on delivery minutes.',
    }),
  ),
  unboundedZone: Schema.optionalKey(
    Schema.Struct({
      coordinates: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            coordinates: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  latitude: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'geographical point latitude' }),
                  ),
                  longitude: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'geographical point longitude' }),
                  ),
                }),
              ).annotate({ description: 'geographical coordinates of linear ring' }),
            ),
          }),
        ).annotate({
          description:
            'geographical polygon https://tools.ietf.org/html/rfc7946#section-3.1.4. It might consist from multiple linear rings',
        }),
      ),
    }).annotate({ description: 'json representation of delivery zone' }),
  ),
  zoneId: Schema.optionalKey(Schema.String.annotate({ description: 'id of the zone' })),
})
  .annotate({
    jsonSchemaExamples: [
      {
        deliveryMinutes: 5,
        unboundedZone: {
          items: [
            {
              coordinates: null,
              items: [
                { latitude: 57.159200668, longitude: -2.08593559299993 },
                { latitude: 57.459200668, longitude: -2.18593559299993 },
                { latitude: 57.159200668, longitude: -2.28593559299993 },
                { latitude: 57.159200668, longitude: -2.08593559299993 },
              ],
            },
          ],
        },
        zoneId: '1',
      },
    ],
  })
  .annotate({ identifier: 'DeliveryZone' })

export type DeliveryZone = Schema.Schema.Type<typeof DeliveryZoneSchema>

export const VoucherTypeSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: 'Type of voucher' })
  .annotate({ identifier: 'VoucherType' })

export type VoucherType = Schema.Schema.Type<typeof VoucherTypeSchema>

export const DiscountSchema = Schema.StructWithRest(
  Schema.Struct({
    Amount: Schema.optionalKey(Schema.Number.annotate({ description: 'The amount of discount' })),
    VoucherType: Schema.optionalKey(
      VoucherTypeSchema.annotate({ description: 'The type of discount' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Amount', 'VoucherType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Discount' })

export type Discount = Schema.Schema.Type<typeof DiscountSchema>

export const DiscoveryResponseAvailabilitySchema = Schema.Struct({
  availableFrom: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Date and time the restaurant is available from. Format - 'yyyy-dd-MMTHH:mm:ssZ'",
    }),
  ),
}).annotate({ identifier: 'DiscoveryResponseAvailability' })

export type DiscoveryResponseAvailability = Schema.Schema.Type<
  typeof DiscoveryResponseAvailabilitySchema
>

export const DiscoveryResponseAvailabilitiesSchema = Schema.Struct({
  canPreOrder: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the restaurant is in a pre order state' }),
  ),
  isOpen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the restaurant is in an open state. This also assumes it is accepting orders',
    }),
  ),
  nextAvailability: Schema.optionalKey(
    DiscoveryResponseAvailabilitySchema.annotate({
      description: 'When the restaurant is next available',
    }),
  ),
  serviceType: Schema.optionalKey(
    Schema.Literals(['Unknown', 'Delivery', 'Collection']).annotate({
      description: 'The type of service the restaurant availability is',
    }),
  ),
}).annotate({ identifier: 'DiscoveryResponseAvailabilities' })

export type DiscoveryResponseAvailabilities = Schema.Schema.Type<
  typeof DiscoveryResponseAvailabilitiesSchema
>

export const DiscoveryResponseCuisineSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Display name of the cuisine' })),
  seoName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sanitized name of the cuisine, compatible with URLs' }),
  ),
}).annotate({ identifier: 'DiscoveryResponseCuisine' })

export type DiscoveryResponseCuisine = Schema.Schema.Type<typeof DiscoveryResponseCuisineSchema>

export const DiscoveryResponseItemSchema = Schema.Struct({
  availabilities: Schema.optionalKey(
    Schema.Array(DiscoveryResponseAvailabilitiesSchema).annotate({
      description: 'Availabilities of the restaurant',
    }),
  ),
  cuisines: Schema.optionalKey(
    Schema.Array(DiscoveryResponseCuisineSchema).annotate({
      description: 'Cuisines of the restaurant',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the restaurant' }),
  ),
  restaurantId: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the restaurant' })),
})
  .annotate({
    jsonSchemaExamples: [
      {
        availabilities: [
          {
            canPreOrder: false,
            isOpen: true,
            nextAvailability: { AvailableFrom: '2020-01-01T07:20:00Z' },
            serviceType: 'Delivery',
          },
        ],
        cuisines: [
          { name: 'Pizza', seoName: 'pizza' },
          { name: 'fish-and-chips', seoName: 'Fish & Chips' },
          { name: 'Halal', seoName: 'halal' },
        ],
        name: 'Example Restaurant',
        restaurantId: '12345',
      },
    ],
  })
  .annotate({ identifier: 'DiscoveryResponseItem' })

export type DiscoveryResponseItem = Schema.Schema.Type<typeof DiscoveryResponseItemSchema>

export const DiscoveryResponseSchema = Schema.Struct({
  searchResults: Schema.optionalKey(
    Schema.Array(DiscoveryResponseItemSchema).annotate({
      description: 'Restaurants serving the requested area',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        searchResults: [
          {
            availabilities: [
              {
                canPreOrder: false,
                isOpen: true,
                nextAvailability: { AvailableFrom: '2020-01-01T07:20:00Z' },
                serviceType: 'Delivery',
              },
            ],
            cuisines: [
              { name: 'Pizza', seoName: 'pizza' },
              { name: 'fish-and-chips', seoName: 'Fish & Chips' },
              { name: 'Halal', seoName: 'halal' },
            ],
            name: 'Example Restaurant',
            restaurantId: '12345',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'DiscoveryResponse' })

export type DiscoveryResponse = Schema.Schema.Type<typeof DiscoveryResponseSchema>

export const DueTimeChangeSchema = Schema.StructWithRest(
  Schema.Struct({
    newTimeDue: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'New DateTime of the order due in ISO 8601 format' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['newTimeDue'].includes(key))),
  )
  .annotate({ identifier: 'DueTimeChange' })

export type DueTimeChange = Schema.Schema.Type<typeof DueTimeChangeSchema>

export const EposStateSchema = Schema.Literals([
  'None',
  'Failed',
  'FailedAcknowledged',
  'FailedDismissed',
])
  .annotate({ description: 'Current state of sending Order to EPOS system' })
  .annotate({ identifier: 'EposState' })

export type EposState = Schema.Schema.Type<typeof EposStateSchema>

export const ExperimentContextSchema = Schema.Struct({
  Client: Schema.optionalKey(
    Schema.Literals(['Web', 'Android', 'iOS', 'Mobile', 'All', 'Test']).annotate({
      description: 'Type of client making the request.',
    }),
  ),
  ClientVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the experiment client.' }),
  ),
  Culture: Schema.optionalKey(Schema.String.annotate({ description: 'Culture of the request.' })),
  IsBetaClient: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Client is a beta instance.' }),
  ),
  UserAgent: Schema.optionalKey(Schema.String.annotate({ description: 'Browser user agent.' })),
  UserBucket: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Representation of how the user has been partitioned into experiments.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Client: 'Web',
        ClientVersion: '2.0.0.1390',
        Culture: 'en-GB',
        IsBetaClient: false,
        UserAgent: 'Mozilla/5.0 (Windows NT 6.1; Win64; x64; rv:47.0) Gecko/20100101 Firefox/47.0',
        UserBucket: '047850da-ccb3-491f-b5a5-43f186e4344b',
      },
    ],
  })
  .annotate({ identifier: 'ExperimentContext' })

export type ExperimentContext = Schema.Schema.Type<typeof ExperimentContextSchema>

export const ExperimentErrorResponseSchema = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'The error object returned when an operation fails' })
  .annotate({ identifier: 'ExperimentErrorResponse' })

export type ExperimentErrorResponse = Schema.Schema.Type<typeof ExperimentErrorResponseSchema>

export const ExperimentResultResponseSchema = Schema.Struct({
  AssociatedTicket: Schema.optionalKey(
    Schema.String.annotate({ description: 'Associated jira experiment ticket.' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The experiment name.' })),
  ParentTicket: Schema.optionalKey(
    Schema.String.annotate({ description: 'Parent jira experiment ticket.' }),
  ),
  Partition: Schema.optionalKey(Schema.String.annotate({ description: 'Experiment partition.' })),
  Version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Version number of the experiment.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        AssociatedTicket: 'EX-1234',
        Name: 'webexperiment',
        ParentTicket: 'EX-123',
        Partition: 'variant1',
        Version: 2,
      },
    ],
  })
  .annotate({ identifier: 'ExperimentResultResponse' })

export type ExperimentResultResponse = Schema.Schema.Type<typeof ExperimentResultResponseSchema>

export const ExperimentResultsResponseSchema = Schema.Struct({
  Active: Schema.optionalKey(
    Schema.Record(Schema.String, ExperimentResultResponseSchema).annotate({
      description: 'The active (enabled) experiments.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        iosexperiment: {
          AssociatedTicket: 'EX-8888',
          Name: 'iosexperiment',
          ParentTicket: 'EX-777',
          Partition: 'variant5',
          Version: 3,
        },
        webexperiment: {
          AssociatedTicket: 'EX-1234',
          Name: 'webexperiment',
          ParentTicket: 'EX-123',
          Partition: 'variant1',
          Version: 2,
        },
      },
    ],
  })
  .annotate({ identifier: 'ExperimentResultsResponse' })

export type ExperimentResultsResponse = Schema.Schema.Type<typeof ExperimentResultsResponseSchema>

export const ExternalSearchResponseSchema = Schema.Struct({
  Restaurants: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Address: Schema.optionalKey(
          Schema.Struct({
            City: Schema.optionalKey(Schema.String),
            FirstLine: Schema.optionalKey(Schema.String),
            Latitude: Schema.optionalKey(Schema.Number),
            Longitude: Schema.optionalKey(Schema.Number),
            Postcode: Schema.optionalKey(Schema.String),
          }),
        ),
        DeliveryEtaMinutes: Schema.optionalKey(
          Schema.Struct({
            Approximate: Schema.optionalKey(Schema.Number),
            RangeLower: Schema.optionalKey(Schema.Number),
            RangeUpper: Schema.optionalKey(Schema.Number),
          }),
        ),
        DriveDistance: Schema.optionalKey(Schema.Number),
        DriveInfoCalculated: Schema.optionalKey(Schema.Boolean),
        Id: Schema.optionalKey(Schema.Number),
        IsOpenNow: Schema.optionalKey(Schema.Boolean),
        IsOpenNowForDelivery: Schema.optionalKey(Schema.Boolean),
        Name: Schema.optionalKey(Schema.String),
        UniqueName: Schema.optionalKey(Schema.String),
        Url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'ExternalSearchResponse' })

export type ExternalSearchResponse = Schema.Schema.Type<typeof ExternalSearchResponseSchema>

export const ServiceTypeFeeConfigurationSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The value to apply to the basket for this Fee in the smallest unit of currency',
    }),
  ),
})
  .annotate({
    description: 'Distinct values which are configured for a particular service type',
    jsonSchemaExamples: [{ amount: 5 }],
  })
  .annotate({ identifier: 'ServiceTypeFeeConfiguration' })

export type ServiceTypeFeeConfiguration = Schema.Schema.Type<
  typeof ServiceTypeFeeConfigurationSchema
>

export const FeeSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of what the Fee is' }),
  ),
  serviceTypes: Schema.optionalKey(
    Schema.Struct({
      collection: Schema.optionalKey(
        ServiceTypeFeeConfigurationSchema.annotate({
          description: 'Configuration of the fee for the collection service type',
        }),
      ),
      default: Schema.optionalKey(
        ServiceTypeFeeConfigurationSchema.annotate({
          description:
            'Configuration of the fee for any service type which is not explicitly configured',
        }),
      ),
      delivery: Schema.optionalKey(
        ServiceTypeFeeConfigurationSchema.annotate({
          description: 'Configuration of the fee for the delivery service type',
        }),
      ),
    }).annotate({
      description:
        'Contains Service type specific fee values. If set, default can be used to apply a fee to as yet unspecified service types',
    }),
  ),
})
  .annotate({
    description: 'The object which encapsulates a Fee',
    jsonSchemaExamples: [
      {
        description: 'A charge for bags in delivery',
        serviceTypes: {
          collection: { amount: 5 },
          default: { amount: 0 },
          delivery: { amount: 10 },
        },
      },
    ],
  })
  .annotate({ identifier: 'Fee' })

export type Fee = Schema.Schema.Type<typeof FeeSchema>

export const TextAndActionsStepSchema = (() => {
  const M0 = FlowStepBaseSchema
  const M1 = Schema.Struct({
    actions: Schema.optionalKey(
      Schema.Array(HelpActionSchema).annotate({ description: 'Array of actions (i.e. buttons)' }),
    ),
    body: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Array of paragraphs for body text' }),
    ),
    header: Schema.optionalKey(Schema.String.annotate({ description: 'Display header' })),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: "'Default' flow step, consisting of text and next-step actions" })
  .annotate({ identifier: 'TextAndActionsStep' })

export type TextAndActionsStep = Schema.Schema.Type<typeof TextAndActionsStepSchema>

export const ItemSelectionStepSchema = (() => {
  const M0 = FlowStepBaseSchema
  const M1 = Schema.Struct({
    actions: Schema.optionalKey(
      Schema.Array(HelpActionSchema).annotate({ description: 'Array of actions (i.e. buttons)' }),
    ),
    body: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Array of paragraphs for body text' }),
    ),
    header: Schema.optionalKey(Schema.String.annotate({ description: 'Display header' })),
    items: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique id of item' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of item' })),
          price: Schema.optionalKey(
            Schema.String.annotate({ description: 'Formatted price of item' }),
          ),
        }),
      ).annotate({ description: 'Array of items in order to choose from' }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'Flow step used for selecting problematic items' })
  .annotate({ identifier: 'ItemSelectionStep' })

export type ItemSelectionStep = Schema.Schema.Type<typeof ItemSelectionStepSchema>

export const RequestCsatStepSchema = (() => {
  const M0 = FlowStepBaseSchema
  const M1 = Schema.Struct({
    quitFlowAction: Schema.optionalKey(
      HelpActionSchema.annotate({ description: 'Action to close flow without giving CSAT' }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'Flow step used for asking if customer was satisfied with flow' })
  .annotate({ identifier: 'RequestCsatStep' })

export type RequestCsatStep = Schema.Schema.Type<typeof RequestCsatStepSchema>

export const LateOrderUpdateReceivedStepSchema = (() => {
  const M0 = FlowStepBaseSchema
  const M1 = Schema.Struct({
    actions: Schema.optionalKey(
      Schema.Array(HelpActionSchema).annotate({ description: 'Array of actions (i.e. buttons)' }),
    ),
    header: Schema.optionalKey(Schema.String.annotate({ description: 'Display header' })),
    message: Schema.optionalKey(Schema.String.annotate({ description: 'Message from restaurant' })),
    messageHeader: Schema.optionalKey(
      Schema.String.annotate({ description: 'Header for the message from restaurant' }),
    ),
    newDueDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'New expected due date' }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description:
      "Flow step used to display the restaurant's response to a customer's Late Order update request",
  })
  .annotate({ identifier: 'LateOrderUpdateReceivedStep' })

export type LateOrderUpdateReceivedStep = Schema.Schema.Type<
  typeof LateOrderUpdateReceivedStepSchema
>

export const FlowStepSchema = Schema.Union([
  TextAndActionsStepSchema,
  ItemSelectionStepSchema,
  BadItemIssueSelectionStepSchema,
  RequestCsatStepSchema,
  LateOrderUpdateReceivedStepSchema,
])
  .annotate({ description: 'The possible steps that can be returned as part of flows' })
  .annotate({ identifier: 'FlowStep' })

export type FlowStep = Schema.Schema.Type<typeof FlowStepSchema>

export const FlowResponseSchema = Schema.Struct({
  modals: Schema.optionalKey(
    Schema.Record(Schema.String, FlowStepSchema).annotate({
      description: 'Dictionary of strings to `FlowStepResponses`',
    }),
  ),
  stepResponse: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(FlowStepSchema),
      type: Schema.optionalKey(
        Schema.Literals([
          'TextAndActions',
          'ItemSelection',
          'BadItemIssueSelection',
          'RequestCsat',
          'LateOrderUpdateReceived',
        ]),
      ),
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        modals: {},
        stepResponse: {
          closeButton: {
            action: '/uk/flows/close',
            buttonEvent: {
              action: 'form_cancel_order',
              category: 'engagement',
              label: 'close',
              value: 0,
            },
            buttonType: 'CloseButton',
            data: {},
            department: 'LiveChat',
            event: {
              dataLayer: {
                screenName: '/cancel-order/self-cancel-charged',
                transactionData_dateDiff: -3600,
                transactionData_delay: -1800,
              },
            },
            id: 'EndFlow',
            notes: 'note',
            postText: [],
            preText: [],
            title: 'Close',
            type: 'EndFlow',
          },
          data: {
            actions: [
              {
                action:
                  '/uk/flows/cancellation/1234/confirm?reasonCode=cust_cancelled_changed_mind&flowId=XXX',
                buttonEvent: {
                  action: 'form_cancel_order',
                  category: 'engagement',
                  label: 'confirm_charged',
                  value: 550,
                },
                buttonType: 'Primary',
                data: null,
                department: 'LiveChat',
                id: 'ConfirmCancel',
                notes: null,
                postText: [],
                preText: [],
                title: 'Cancel order - pay £5.50',
                type: 'ChapiPost',
              },
              {
                action: null,
                buttonEvent: {
                  action: 'form_cancel_order',
                  category: 'engagement',
                  label: 'close',
                  value: 0,
                },
                buttonType: 'Secondary',
                data: {},
                department: 'LiveChat',
                id: 'EndFlow',
                notes: null,
                postText: [],
                preText: [],
                title: 'Keep my order',
                type: 'EndFlow',
              },
            ],
            body: [
              'You will need to pay for 50% of your order. This charge will come to £5.50.',
              'We are unable to offer a full refund because the restaurant has already started preparing your food.',
            ],
            header: 'Are you sure you want to cancel this order?',
            iconType: null,
            title: 'Cancel order',
          },
          type: 'TextAndActions',
        },
      },
    ],
  })
  .annotate({ identifier: 'FlowResponse' })

export type FlowResponse = Schema.Schema.Type<typeof FlowResponseSchema>

export const GeneratePresignedFIleUploadUrlRequestSchema = Schema.Struct({
  fileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of file that will be uploaded to the AWS S3 bucket',
    }),
  ),
  fileSizeInBytes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The size of file that will be uploaded to the AWS S3 bucket, in bytes',
    }),
  ),
})
  .annotate({
    description:
      'Request that contains information about file that will be uploaded to an AWS S3 bucket',
    jsonSchemaExamples: [{ fileName: 'menu.pdf', fileSizeInBytes: 4574745 }],
  })
  .annotate({ identifier: 'GeneratePresignedFIleUploadUrlRequest' })

export type GeneratePresignedFIleUploadUrlRequest = Schema.Schema.Type<
  typeof GeneratePresignedFIleUploadUrlRequestSchema
>

export const GeneratePresignedFIleUploadUrlResponseSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Struct({
      'Content-Type': Schema.optionalKey(
        Schema.String.annotate({ description: 'Content-Type of uploaded file' }),
      ),
      Policy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The Base64 encoded security policy that describes what is permitted in the request',
        }),
      ),
      'X-Amz-Algorithm': Schema.optionalKey(
        Schema.String.annotate({
          description: 'The signing algorithm that you used to calculate the signature.',
        }),
      ),
      'X-Amz-Credential': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'a string of the following form `<aws-access-key-id>/<date>/<aws-region>/<aws-service>/aws4_request`',
        }),
      ),
      'X-Amz-Date': Schema.optionalKey(
        Schema.String.annotate({
          description: 'The date value specified in the ISO8601 formatted string.',
        }),
      ),
      'X-Amz-Security-Token': Schema.optionalKey(
        Schema.String.annotate({ description: 'AWS account token' }),
      ),
      'X-Amz-Signature': Schema.optionalKey(
        Schema.String.annotate({ description: 'The HMACSHA256 hash of the security policy' }),
      ),
      bucket: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the bucket in which file will be uploaded',
        }),
      ),
      key: Schema.optionalKey(
        Schema.String.annotate({ description: 'File name that will be obtained after uploading' }),
      ),
    }).annotate({ description: 'Request metadata to make upload to S3 bucket' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the bucket in which file will be uploaded' }),
  ),
})
  .annotate({
    description:
      'Response that provides all needed metadata to build signed request to upload file to AWS S3 bucket from a client application',
    jsonSchemaExamples: [
      {
        fields: {
          'Content-Type': 'application/pdf',
          Policy: '...redacted...',
          'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
          'X-Amz-Credential': '...redacted...',
          'X-Amz-Date': '20200423T120247Z',
          'X-Amz-Security-Token': '...redacted...',
          'X-Amz-Signature': '...redacted...',
          bucket: 'qa28-presigned-post-data',
          key: '3c816agk9cpvahl_menu.pdf',
        },
        url: 'https://s3.eu-west-1.amazonaws.com/qa28-presigned-post-data',
      },
    ],
  })
  .annotate({ identifier: 'GeneratePresignedFIleUploadUrlResponse' })

export type GeneratePresignedFIleUploadUrlResponse = Schema.Schema.Type<
  typeof GeneratePresignedFIleUploadUrlResponseSchema
>

export const GeoLocationSchema = Schema.StructWithRest(
  Schema.Struct({
    accuracy: Schema.optionalKey(
      Schema.Number.annotate({ description: 'How accurate the location is' }),
    ),
    heading: Schema.optionalKey(Schema.Number.annotate({ description: 'The direction of travel' })),
    latitude: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'The latitude component of the location',
      }),
    ),
    longitude: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'The longitude component of the location',
      }),
    ),
    speed: Schema.optionalKey(Schema.Number.annotate({ description: 'The speed of travel' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accuracy', 'heading', 'latitude', 'longitude', 'speed'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GeoLocation' })

export type GeoLocation = Schema.Schema.Type<typeof GeoLocationSchema>

export const GeometrySchema = Schema.Struct({
  coordinates: Schema.optionalKey(
    Schema.Array(Schema.Number)
      .check(Schema.isBetweenLength(2, 2))
      .annotate({
        description: 'first element of the array represents longitude, second latitude',
      }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'type of primitive' })),
})
  .annotate({
    description: 'Geometry information for consumers location',
    jsonSchemaExamples: [{ coordinates: [-0.10358, 51.51469], type: 'Point' }],
  })
  .annotate({ identifier: 'Geometry' })

export type Geometry = Schema.Schema.Type<typeof GeometrySchema>

export const GetAvailableFulfilmentTimesResponseSchema = Schema.Struct({
  asapAvailable: Schema.Boolean.annotate({
    description: 'If the option to fulfil an order as soon as possible is available.',
  }),
  times: Schema.Array(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Start time represented in ISO 8601 UTC (Zulu Time).' }),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'End time represented in ISO 8601 UTC (Zulu Time).\n\nThis time can be equal to the from time.\n',
      }),
    }).annotate({ description: 'A time band for when an order can be fulfilled.' }),
  )
    .check(Schema.isMinLength(0), Schema.isMaxLength(576))
    .annotate({ description: 'Collection of time bands for when an order can be fulfilled.' }),
}).annotate({ identifier: 'GetAvailableFulfilmentTimesResponse' })

export type GetAvailableFulfilmentTimesResponse = Schema.Schema.Type<
  typeof GetAvailableFulfilmentTimesResponseSchema
>

export const GetDeliveryFeesResponseSchema = Schema.Struct({
  deliveryFees: Schema.optionalKey(
    Schema.Array(DeliveryFeeSchema).annotate({ description: 'restaurant delivery fees' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        deliveryFees: [
          {
            deliveryCharge: { currency: 'GBP', value: 100 },
            freeDelivery: { currency: 'GBP', value: 1000 },
            minimumOrder: { currency: 'GBP', value: 500 },
            smallOrderCharge: { currency: 'GBP', value: 200 },
            zoneId: '1',
            zoneName: 'Zone 1',
          },
          {
            deliveryCharge: { currency: 'GBP', value: 200 },
            freeDelivery: { currency: 'GBP', value: 2000 },
            minimumOrder: { currency: 'GBP', value: 500 },
            smallOrderCharge: { currency: 'GBP', value: 300 },
            zoneId: '2',
            zoneName: 'Zone 2',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'GetDeliveryFeesResponse' })

export type GetDeliveryFeesResponse = Schema.Schema.Type<typeof GetDeliveryFeesResponseSchema>

export const GetDeliveryZonesResponseSchema = Schema.Struct({
  deliveryZones: Schema.optionalKey(
    Schema.Array(DeliveryZoneSchema)
      .check(Schema.isMaxLength(5), Schema.isUnique())
      .annotate({
        description:
          'restaurant delivery zones. Maximum `deliveryZones` response size should be less than 20KB',
      }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        deliveryZones: [
          {
            deliveryMinutes: 5,
            unboundedZone: {
              items: [
                {
                  coordinates: null,
                  items: [
                    { latitude: 57.159200668, longitude: -2.08593559299993 },
                    { latitude: 57.459200668, longitude: -2.18593559299993 },
                    { latitude: 57.159200668, longitude: -2.28593559299993 },
                    { latitude: 57.159200668, longitude: -2.08593559299993 },
                  ],
                },
              ],
            },
            zoneId: '1',
          },
          {
            deliveryMinutes: 7,
            unboundedZone: {
              items: [
                {
                  coordinates: null,
                  items: [
                    { latitude: 57.159200668, longitude: -2.08593559299993 },
                    { latitude: 57.459200668, longitude: -2.18593559299993 },
                    { latitude: 57.159200668, longitude: -2.28593559299993 },
                    { latitude: 57.159200668, longitude: -2.08593559299993 },
                  ],
                },
              ],
            },
            zoneId: '2',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'GetDeliveryZonesResponse' })

export type GetDeliveryZonesResponse = Schema.Schema.Type<typeof GetDeliveryZonesResponseSchema>

export const GetSettingsResponseSchema = Schema.Struct({
  deliveryAreaFeatureState: Schema.optionalKey(
    Schema.Literals(['Unreleased', 'Disabled', 'Enabled']).annotate({
      description: 'Delivery area feature state.',
    }),
  ),
  deliveryFeesFeatureState: Schema.optionalKey(
    Schema.Literals(['Unreleased', 'Disabled', 'Enabled']).annotate({
      description: 'Delivery fees feature state.',
    }),
  ),
  isRestaurantWhiteListed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "We are going to use smooth 'delivery fees' feature rollout. So, in the first iteration feature will be available for a several restaurants.",
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        deliveryAreaFeatureState: 'Enabled',
        deliveryFeesFeatureState: 'Unreleased',
        isRestaurantWhiteListed: true,
      },
    ],
  })
  .annotate({ identifier: 'GetSettingsResponse' })

export type GetSettingsResponse = Schema.Schema.Type<typeof GetSettingsResponseSchema>

type SupportRequestTypeType = {
  name?: string
  subTypes?: readonly SupportRequestTypeType[]
  value?: string
}

export const SupportRequestTypeSchema: Schema.Codec<SupportRequestTypeType, unknown> =
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Human readable name' })),
    subTypes: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => SupportRequestTypeSchema)).annotate({
        description: 'Possible sub-types of request',
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Type value which will be used for Zendesk ticket as a tag',
      }),
    ),
  })
    .annotate({ description: 'Object that represents type/sub-type of request' })
    .annotate({ identifier: 'SupportRequestType' })

export type SupportRequestType = Schema.Schema.Type<typeof SupportRequestTypeSchema>

export const GetSupportRequestTypesResponseSchema = Schema.Array(SupportRequestTypeSchema)
  .annotate({
    description: 'Array of types request belongs to',
    jsonSchemaExamples: [
      [
        {
          name: 'Top Placement',
          subtype: [
            { name: 'Interest', subtype: [], value: 'top_placement__interest' },
            { name: 'Issue', subtype: [], value: 'top_placement__issue' },
          ],
          value: 'top_placement',
        },
        { name: 'Menu update', subtypes: [], value: 'menu_update' },
      ],
    ],
  })
  .annotate({ identifier: 'GetSupportRequestTypesResponse' })

export type GetSupportRequestTypesResponse = Schema.Schema.Type<
  typeof GetSupportRequestTypesResponseSchema
>

export const SupportRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the request' })),
  status: Schema.optionalKey(
    Schema.Literals(['new', 'open', 'closed', 'pending', 'solved', 'hold', 'deleted']).annotate({
      description: 'Request status',
    }),
  ),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'Request subject' })),
  submittedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Request placed date' }),
  ),
})
  .annotate({ description: 'Object that represents support request' })
  .annotate({ identifier: 'SupportRequest' })

export type SupportRequest = Schema.Schema.Type<typeof SupportRequestSchema>

export const GetSupportRequestsResponseSchema = Schema.Struct({
  paging: Schema.optionalKey(
    Schema.Struct({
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
          .annotate({ description: 'The total number of results' }),
      ),
    }).annotate({ description: 'Consists of pagination information' }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(SupportRequestSchema).annotate({
      description: 'List of restaurant support requests',
    }),
  ),
})
  .annotate({
    description: 'Response representing support requests from restaurant',
    jsonSchemaExamples: [
      {
        paging: { count: 35 },
        requests: [
          {
            id: '5646645',
            status: 'open',
            subject: 'Top Placement',
            submittedDate: '2020-01-01T09:30:00.000Z',
          },
          {
            id: '235253',
            status: 'closed',
            subject: 'Change Logo Request',
            submittedDate: '2020-01-01T09:30:00.000Z',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'GetSupportRequestsResponse' })

export type GetSupportRequestsResponse = Schema.Schema.Type<typeof GetSupportRequestsResponseSchema>

export const GiftCardsErrorResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  codeText: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'GiftCardsErrorResponse' })

export type GiftCardsErrorResponse = Schema.Schema.Type<typeof GiftCardsErrorResponseSchema>

export const GroupTypeSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: '' })
  .annotate({ identifier: 'GroupType' })

export type GroupType = Schema.Schema.Type<typeof GroupTypeSchema>

export const IgnoredRestaurantIdsSchema = Schema.Struct({
  ignoredRestaurantIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of restaurant ids that were present in a request but were ignored.',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ ignoredRestaurantIds: ['123', '456'] }] })
  .annotate({ identifier: 'IgnoredRestaurantIds' })

export type IgnoredRestaurantIds = Schema.Schema.Type<typeof IgnoredRestaurantIdsSchema>

export const IngredientsSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of ingredient' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ description: 'List of ingredients', jsonSchemaExamples: [{ name: 'wasser' }] })
  .annotate({ identifier: 'Ingredients' })

export type Ingredients = Schema.Schema.Type<typeof IngredientsSchema>

export const InternalServerErrorMarketingResponseSchema = MarketingErrorResponseSchema.annotate({
  description: '500 Internal Server Error Returned',
  jsonSchemaExamples: [
    {
      errors: [{ description: 'Internal Server Error', errorCode: '500' }],
      faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
      message: 'Something has gone wrong, please try again later.',
    },
  ],
}).annotate({ identifier: 'InternalServerErrorMarketingResponse' })

export type InternalServerErrorMarketingResponse = Schema.Schema.Type<
  typeof InternalServerErrorMarketingResponseSchema
>

export const LateOrderCompensationOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Cost of the option in local currency' }),
    ),
    isRecommended: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this option is the recommended option' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['amount', 'isRecommended'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LateOrderCompensationOption' })

export type LateOrderCompensationOption = Schema.Schema.Type<
  typeof LateOrderCompensationOptionSchema
>

export const LateOrderCompensationResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptedAmount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'The amount of compensation if accepted',
      }),
    ),
    isAccepted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Has the late order compensation request been accepted',
      }),
    ),
    rejectedReasonCode: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'ExtraItem',
          'StuckInTraffic',
          'BusierThanExpected',
          'BadWeather',
          'UnexpectedProblems',
        ]),
      ).annotate({ description: 'The rejection reason if not accepted' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['acceptedAmount', 'isAccepted', 'rejectedReasonCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LateOrderCompensationResponse' })

export type LateOrderCompensationResponse = Schema.Schema.Type<
  typeof LateOrderCompensationResponseSchema
>

export const LateOrderCompensationQuerySchema = Schema.StructWithRest(
  Schema.Struct({
    compensationOptions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LateOrderCompensationOptionSchema)).annotate({
        description: 'List of possible options for compensation',
      }),
    ),
    isViewed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Has this compensation query been viewed' }),
    ),
    queryId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The ID of the late order compensation query',
      }),
    ),
    response: Schema.optionalKey(
      Schema.NullOr(LateOrderCompensationResponseSchema).annotate({
        description: 'The restaurants response to the late order compensation query',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['compensationOptions', 'isViewed', 'queryId', 'response'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LateOrderCompensationQuery' })

export type LateOrderCompensationQuery = Schema.Schema.Type<typeof LateOrderCompensationQuerySchema>

export const LateOrderCompensationResolutionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptedAmount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ description: 'Accepted compensation amount' }),
    ),
    isAccepted: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is compensation accepted' }),
    ),
    rejectedReasonCode: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'ExtraItem',
          'StuckInTraffic',
          'BusierThanExpected',
          'BadWeather',
          'UnexpectedProblems',
        ]),
      ).annotate({ description: 'Reason code for rejection' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['acceptedAmount', 'isAccepted', 'rejectedReasonCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LateOrderCompensationResolutionRequest' })

export type LateOrderCompensationResolutionRequest = Schema.Schema.Type<
  typeof LateOrderCompensationResolutionRequestSchema
>

export const LateOrderCompensationRestaurantResolutionSchema = Schema.Struct({
  acceptedAmount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The monetary amount of compensation granted, in cents/pence. Required when `isAccepted = true`.',
    }),
  ),
  isAccepted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to indicate whether a compensation request has been accepted or rejected.',
    }),
  ),
  orderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the late order compensation request that this response relates to.',
    }),
  ),
  rejectedReasonCode: Schema.optionalKey(
    Schema.Literals([
      'BadTraffic',
      'BadWeather',
      'BusierThanExpected',
      'CompensatedWithItem',
      'NoReason',
    ]).annotate({
      description:
        "\n- `BadTraffic` : The driver was stuck in heavy traffic, sorry.\n- `BadWeather` : The bad weather was delaying our deliveries, sorry.\n- `BusierThanExpected` : Our restaurant was busier than we expected.\n- `CompensatedWithItem` : We gave you something from the menu free of charge to make up for it.\n- `NoReason` : We're really sorry your order was late. We hope you enjoyed your food.",
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      { acceptedAmount: 500, isAccepted: true, orderId: '69rqfxyfze2gjzf5nusdcw' },
    ],
  })
  .annotate({ identifier: 'LateOrderCompensationRestaurantResolution' })

export type LateOrderCompensationRestaurantResolution = Schema.Schema.Type<
  typeof LateOrderCompensationRestaurantResolutionSchema
>

export const LateOrderInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    isLateOrder: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is there a late order request' }),
    ),
    lateOrderProcessed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Has the late order request been processed by the restaurant',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['isLateOrder', 'lateOrderProcessed'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LateOrderInfo' })

export type LateOrderInfo = Schema.Schema.Type<typeof LateOrderInfoSchema>

export const LateOrderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalMinutesToAdd: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Amount of minutes added',
      }),
    ),
    lateOrderStatus: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['None', 'Preparing', 'OnItsWay', 'Delivered'])).annotate({
        description: 'Reason to adding minutes',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['additionalMinutesToAdd', 'lateOrderStatus'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LateOrderRequest' })

export type LateOrderRequest = Schema.Schema.Type<typeof LateOrderRequestSchema>

export const LateOrderRestaurantResponseSchema = Schema.Struct({
  additionalDeliveryTimeToAddMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The amount of time to add to the current delivery estimate in minutes',
    }),
  ),
  lateOrderStatus: Schema.optionalKey(
    Schema.Literals(['Preparing', 'OnItsWay', 'Delivered']).annotate({
      description: 'The updated later order query status',
    }),
  ),
}).annotate({ identifier: 'LateOrderRestaurantResponse' })

export type LateOrderRestaurantResponse = Schema.Schema.Type<
  typeof LateOrderRestaurantResponseSchema
>

export const LegacyTempOfflineStatusSchema = Schema.Literals([
  'Unset',
  'None',
  'TempOffline',
  'ClosedToday',
  'ClosedDueToEvent',
  'FailedJctConnection',
  'NoTrOverride',
  'IgnoredOrders',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('ClosedDueToEvent')))
  .annotate({
    description:
      '\n- `Unset` : Legacy value meaning online.\n- `None` : Legacy value meaning online.\n- `TempOffline` : The restaurant will go temporarily offline, typically for an undetermined amount of time (no end date).\n- `ClosedToday` : The restaurant will closed for the day and the event will end the next morning.\n- `ClosedDueToEvent` : The restaurant will go offline for an event (e.g. a holiday), these events will typically have an end time.\n- `FailedJctConnection` : The restaurant will go offline due to the POS device losing connection.\n- `NoTrOverride` : The restaurant will go offline for another reason that the restaurant cannot override.\n- `IgnoredOrders` : The restaurant will go offline due to ignoring orders.',
  })
  .annotate({ identifier: 'LegacyTempOfflineStatus' })

export type LegacyTempOfflineStatus = Schema.Schema.Type<typeof LegacyTempOfflineStatusSchema>

export const OfflineItemsResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Item identifier.' })),
  nextAvailableAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time when item(s) will be brought back online (ISO-8601 Date Time UTC).',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Item type identifier.' })),
})
  .annotate({
    jsonSchemaExamples: [
      { id: '111', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'variation' },
    ],
  })
  .annotate({ identifier: 'OfflineItemsResponse' })

export type OfflineItemsResponse = Schema.Schema.Type<typeof OfflineItemsResponseSchema>

export const ListOfOfflineItemsResponseSchema = Schema.Struct({
  offlineItems: Schema.optionalKey(
    Schema.Array(OfflineItemsResponseSchema).annotate({
      description: 'List of offline items for a given restaurant.',
    }),
  ),
  paging: Schema.optionalKey(
    Schema.Struct({
      cursors: Schema.optionalKey(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached.',
            }),
          ),
        }).annotate({ description: 'Consists of cursors markers used in pagination.' }),
      ),
    }).annotate({ description: 'Consists of pagination information.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        offlineItems: [
          { id: '111', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'variation' },
          { id: '222', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'variation' },
          { id: '888', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'modifier' },
          { id: '999', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'modifier' },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .annotate({ identifier: 'ListOfOfflineItemsResponse' })

export type ListOfOfflineItemsResponse = Schema.Schema.Type<typeof ListOfOfflineItemsResponseSchema>

export const LiveMetricsSchema = Schema.Struct({
  aajlTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Timestamp for the average assignable job load retrieved for a given delivery zone.',
      jsonSchemaExamples: [1585260360000],
    }),
  ),
  currentAajl: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Average assignable job load retrieved for a given delivery zone.',
      jsonSchemaExamples: [0.7],
    }),
  ),
  marketplaceRank: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current marketplace rank value retrieved for a given delivery zone.',
      jsonSchemaExamples: [-2],
    }),
  ),
  marketplaceRankStatus: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Marketplace On/Off status' }),
  ),
  throttlingStatus: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Zone Throttling On/Off status' }),
  ),
  zoneThrottling: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current zone throttling value retrieved for a given delivery zone.',
      jsonSchemaExamples: [15],
    }),
  ),
})
  .annotate({ description: 'The live metrics object for a given delivery zone.' })
  .annotate({ identifier: 'LiveMetrics' })

export type LiveMetrics = Schema.Schema.Type<typeof LiveMetricsSchema>

export const ManufacturerSchema = Schema.Struct({
  brand: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Brand name' })),
  city: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'City' })),
  manufacturer: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Manufacturer name' }),
  ),
  origin: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Country' })),
  postalCode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Postal Code' }),
  ),
  streetAddress: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Street Address' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        brand: 'Coca-Cola Zero',
        city: 'Anderlecht',
        manufacturer: 'Coca-Cola Erfrischungsgetränke AG, Postfach 67 01 56, 10207 Berlin',
        origin: 'Deutschland',
        postalCode: '1070',
        streetAddress: 'Bergense Steenweg 1424',
      },
    ],
  })
  .annotate({ identifier: 'Manufacturer' })

export type Manufacturer = Schema.Schema.Type<typeof ManufacturerSchema>

export const MarketingContentResponseSchema = Schema.Struct({
  selected: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The set of 'select' properties from the request that meet the following criteria: \n  1) The user has data for the property\n  2) The data for the given user is present in the 'accepted values' specified in the request.",
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        anotherField: 'another value',
        selected: ['subjectLine', 'anotherField'],
        subjectLine: 'humor',
      },
    ],
  })
  .annotate({ identifier: 'MarketingContentResponse' })

export type MarketingContentResponse = Schema.Schema.Type<typeof MarketingContentResponseSchema>

export const MarketingReportResponseSchema = Schema.Record(
  Schema.String,
  Schema.Struct({
    dataExtractionDateUTC: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The UTC datetime that the report data was extracted from BigQuery',
      }),
    ),
    reportData: Schema.optionalKey(
      Schema.NullOr(Schema.Unknown).annotate({ description: 'Report data as JSON object' }),
    ),
  }),
)
  .annotate({
    description: 'The report data and the extraction date',
    jsonSchemaExamples: [
      {
        'orders-per-month': {
          dataExtractionDateUTC: '2019-09-03T13:10:05Z',
          reportData:
            "[{'month':3,'year':2019,'order_count':630},{'month':4,'year':2019,'order_count':583}]",
        },
        'potential-orders-per-month': {
          dataExtractionDateUTC: '2019-09-03T13:10:05Z',
          reportData:
            "[{'month':3,'year':2019,'potential_monthly_order_count':630},{'month':4,'year':2019,'potential_monthly_order_count':583}]",
        },
        'unique-customers': {
          dataExtractionDateUTC: '2019-09-03T13:10:05Z',
          reportData:
            "[{'month':3,'year':2019,'unique_customer_count':630},{'month':4,'year':2019,'unique_customer_count':583}]",
        },
      },
    ],
  })
  .annotate({ identifier: 'MarketingReportResponse' })

export type MarketingReportResponse = Schema.Schema.Type<typeof MarketingReportResponseSchema>

export const MarketplaceRankSchema = Schema.Struct({
  aajl: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Average Assignable Job Load', jsonSchemaExamples: [1] }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Status of the corresponding rank' }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Rank position of Average Assignable Job Load',
      jsonSchemaExamples: [-20],
    }),
  ),
})
  .annotate({
    description: 'The marketplace rank object used to build a Ranking for a given delivery zone.',
  })
  .annotate({ identifier: 'MarketplaceRank' })

export type MarketplaceRank = Schema.Schema.Type<typeof MarketplaceRankSchema>

export const MarketplaceRankingSettingsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Delivery Zone Id',
      jsonSchemaExamples: ['fc71ee27-608f-4223-b2ea-2774eb83c6b4'],
    }),
  ),
  marketplaceRankingStatus: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Marketplace On/Off Status' }),
  ),
  ranks: Schema.optionalKey(
    Schema.Array(MarketplaceRankSchema)
      .check(Schema.isBetweenLength(9, 9))
      .annotate({
        description:
          'Array of marketplace rank objects used to build a Ranking for a given delivery zone.',
      }),
  ),
})
  .annotate({ description: 'The marketplace ranking settings object for all endpoints.' })
  .annotate({ identifier: 'MarketplaceRankingSettings' })

export type MarketplaceRankingSettings = Schema.Schema.Type<typeof MarketplaceRankingSettingsSchema>

export const MarketplaceRankingSettingsListSchema = Schema.Struct({
  marketplaceRankSettingsList: Schema.optionalKey(
    Schema.Array(MarketplaceRankingSettingsSchema)
      .check(Schema.isBetweenLength(3, 3))
      .annotate({ description: 'List of Marketplace Ranking Settings' }),
  ),
})
  .annotate({ description: 'Marketplace Ranking Settings List' })
  .annotate({ identifier: 'MarketplaceRankingSettingsList' })

export type MarketplaceRankingSettingsList = Schema.Schema.Type<
  typeof MarketplaceRankingSettingsListSchema
>

export const MenuBaseSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the items on the menu in ISO 4217 format, i.e. GBP, EUR or AUD',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A top level description for the menu.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the restaurant.' })),
  restaurantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier at tenant level for a given restaurant.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        currency: 'GBP',
        description: 'My excellent menu',
        name: 'My Restaurant',
        restaurantId: '100059',
      },
    ],
  })
  .annotate({ identifier: 'MenuBase' })

export type MenuBase = Schema.Schema.Type<typeof MenuBaseSchema>

export const MenuItemBaseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the menu item.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique identifier at menu level for a menu item.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.Literals(['hot', 'vegetarian', 'alcohol']))
      .check(Schema.isMinLength(0), Schema.isMaxLength(3))
      .annotate({ description: 'Used to toggle front end icons for the available labels.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the menu item.' })),
  requireOtherProducts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Cannot be selected as a stand alone item, it has to be ordered with other items. Typically this will apply to menu items within drinks and dessert categories.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['menuItem', 'deal']).annotate({
      description: 'Indicates whether this is a regular meal item or a deal item.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        description: '',
        id: '65143901',
        labels: [],
        name: 'Flat Bread and Dips (Pick any 2 Dips)',
        requireOtherProducts: false,
        type: 'menuItem',
      },
    ],
  })
  .annotate({ identifier: 'MenuItemBase' })

export type MenuItemBase = Schema.Schema.Type<typeof MenuItemBaseSchema>

export const MenuDealGroupBaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique identifier at menu level for a deal group.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the deal group.' })),
  numberOfChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many deal item variations must be selected to satisfy this deal group.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [{ id: '23435309-2', name: 'Choose your pizzas', numberOfChoices: 2 }],
  })
  .annotate({ identifier: 'MenuDealGroupBase' })

export type MenuDealGroupBase = Schema.Schema.Type<typeof MenuDealGroupBaseSchema>

export const MenuDealGroupSchema = (() => {
  const M0 = MenuDealGroupBaseSchema
  const M1 = Schema.Struct({
    dealItemVariations: Schema.optionalKey(
      Schema.Array(DealItemVariationSchema).annotate({
        description:
          'The ids of the variations that can be selected in order to satisfy this deal group.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique identifier at menu level for a deal group.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the deal group.' }),
    ),
    numberOfChoices: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'How many deal item variations must be selected to satisfy this deal group.',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        dealItemVariations: [
          { additionPrice: 0, dealItemVariationId: '8547121', maxChoices: 1, minChoices: 0 },
          { additionPrice: 0, dealItemVariationId: '3547157', maxChoices: 1, minChoices: 0 },
          { additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 },
        ],
        id: '23435309-2',
        name: 'Choose your pizzas',
        numberOfChoices: 2,
      },
    ],
  })
  .annotate({ identifier: 'MenuDealGroup' })

export type MenuDealGroup = Schema.Schema.Type<typeof MenuDealGroupSchema>

export const MenuModifierSchema = Schema.Struct({
  additionPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier relative to the menu for a modifier.',
    }),
  ),
  maxChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of times this modifier can be chosen within a given modifier group.',
    }),
  ),
  minChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum number of times this modifier can be chosen within a given modifier group.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the modifier.' })),
})
  .annotate({
    jsonSchemaExamples: [
      { additionPrice: 200, id: '854600', maxChoices: 1, minChoices: 0, name: 'Stuffed Crust' },
    ],
  })
  .annotate({ identifier: 'MenuModifier' })

export type MenuModifier = Schema.Schema.Type<typeof MenuModifierSchema>

export const MenuModifierGroupSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier relative to the menu for a modifier group.',
    }),
  ),
  maxChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of modifiers that must be selected to satisfy this modifier group.',
    }),
  ),
  minChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum number of modifiers that must be selected to satisfy this modifier group.',
    }),
  ),
  modifiers: Schema.optionalKey(
    Schema.Array(MenuModifierSchema).annotate({
      description: 'The modifiers that can be selected to satisfy this modifier group.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A name for the modifier group, usually phrased as a question, e.g. Would you like any extras?',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        id: '8547130-req-1',
        maxChoices: 1,
        minChoices: 1,
        modifiers: [
          { additionPrice: 0, id: '854500', maxChoices: 1, minChoices: 0, name: 'Classic Crust' },
          { additionPrice: 200, id: '854600', maxChoices: 1, minChoices: 0, name: 'Stuffed Crust' },
        ],
        name: 'Choose your crust',
      },
    ],
  })
  .annotate({ identifier: 'MenuModifierGroup' })

export type MenuModifierGroup = Schema.Schema.Type<typeof MenuModifierGroupSchema>

export const VariationSchema = Schema.Struct({
  availabilityIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Maps to an availability item, availabilities determines which days and times the item can be sold.',
    }),
  ),
  basePrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The base price of this variation in the minor unit of the currency.',
    }),
  ),
  dealGroupsIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Maps to the deal groups that are applicable to this variation.',
    }),
  ),
  dealOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This flag indicates the variation is only available as part of a deal, the item will not be displayed as a stand alone menu item.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier at menu level for a variation, can be shared with parent menu item id.',
    }),
  ),
  kitchenNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies the item with a number on the physical menu that the kitchen understand e.g. on a Chinese menu number 16 could correspond to "BBQ ribs"',
    }),
  ),
  modifierGroupsIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Maps to the modifier groups that are applicable to this variation.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the variation.' })),
  type: Schema.optionalKey(
    Schema.Literals(['noVariation', 'variation']).annotate({
      description:
        "Denotes the type of variation, `Variation` if there's multiple variations of the parent `menuitem`, `NoVariation` if there's only one",
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        availabilityIds: [
          '1-lunch-delivery',
          '2-lunch-collection',
          '3-dinner-delivery',
          '4-dinner-collection',
        ],
        basePrice: 1000,
        dealGroupsIds: [],
        dealOnly: false,
        id: '8547130',
        kitchenNumber: '100',
        modifierGroupsIds: ['8547130-req-1', '8547130-opt-1'],
        name: '12 inch',
        type: 'variation',
      },
    ],
  })
  .annotate({ identifier: 'Variation' })

export type Variation = Schema.Schema.Type<typeof VariationSchema>

export const MenuItemSchema = (() => {
  const M0 = MenuItemBaseSchema
  const M1 = Schema.Struct({
    dealGroups: Schema.optionalKey(
      Schema.Array(MenuDealGroupSchema).annotate({
        description: 'A set of deal groups for this menu item.',
      }),
    ),
    imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'A menu item image URL.' })),
    modifierGroups: Schema.optionalKey(
      Schema.Array(MenuModifierGroupSchema).annotate({
        description: 'A set of modifier groups for this menu item.',
      }),
    ),
    variations: Schema.optionalKey(
      Schema.Array(VariationSchema).annotate({
        description: 'A set of variations of this menu item.',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        dealGroups: [],
        description: '',
        id: '65143901',
        imageUrl: 'http://cdn.images/flat_bread_dips.png',
        labels: [],
        modifierGroups: [
          {
            id: '65143901-req-1',
            maxChoices: 1,
            minChoices: 1,
            modifiers: [
              { additionPrice: 0, id: '834502', maxChoices: 1, minChoices: 0, name: 'Pitta Bread' },
              { additionPrice: 0, id: '835700', maxChoices: 1, minChoices: 0, name: 'Sourdough' },
              { additionPrice: 50, id: '835601', maxChoices: 1, minChoices: 0, name: 'Wholemeal' },
            ],
            name: 'Bread',
          },
          {
            id: '65143901-req-2',
            maxChoices: 2,
            minChoices: 2,
            modifiers: [
              { additionPrice: 0, id: '835340', maxChoices: 2, minChoices: 0, name: 'Tzatziki' },
              {
                additionPrice: 0,
                id: '835341',
                maxChoices: 2,
                minChoices: 0,
                name: 'Taramasalata',
              },
              { additionPrice: 0, id: '825344', maxChoices: 2, minChoices: 0, name: 'Hummus' },
              { additionPrice: 0, id: '825346', maxChoices: 2, minChoices: 0, name: 'Onion' },
            ],
            name: 'Dips',
          },
        ],
        name: 'Flat Bread and Dips (Pick any 2 Dips)',
        requireOtherProducts: false,
        type: 'menuItem',
        variations: [
          {
            availabilityIds: [
              '1-lunch-delivery',
              '2-lunch-collection',
              '3-dinner-delivery',
              '4-dinner-collection',
            ],
            basePrice: 650,
            dealGroupsIds: [],
            dealOnly: false,
            id: '65143901',
            kitchenNumber: '90',
            modifierGroupsIds: ['65143901-req-1', '65143901-req-2'],
            name: '',
            type: 'noVariation',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'MenuItem' })

export type MenuItem = Schema.Schema.Type<typeof MenuItemSchema>

export const MenuSchema = (() => {
  const M0 = MenuBaseSchema
  const M1 = Schema.Struct({
    availabilities: Schema.optionalKey(
      Schema.Array(AvailabilitySchema).annotate({
        description:
          'A set of availabilities that can later be referenced by individual menu items.',
      }),
    ),
    categories: Schema.optionalKey(
      Schema.Array(CategorySchema).annotate({
        description: 'A set of categories that appear on the menu.',
      }),
    ),
    items: Schema.optionalKey(
      Schema.Array(MenuItemSchema).annotate({
        description: 'All of the menu items within the menu.',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        categories: [
          { description: '', id: '3', itemIds: ['65143901'], name: 'Starters' },
          { description: '', id: '4', itemIds: ['23435309', '33445308'], name: 'Deals' },
          { description: '', id: '5', itemIds: ['8547130', '8547140'], name: 'Pizzas' },
          { description: '', id: '6', itemIds: ['6537130', '6537140'], name: 'Drinks' },
        ],
        currency: 'GBP',
        description: 'My excellent menu',
        items: [
          {
            dealGroups: [
              {
                dealItemVariations: [
                  {
                    additionPrice: 0,
                    dealItemVariationId: '1577341',
                    maxChoices: 1,
                    minChoices: 0,
                  },
                ],
                id: '23435309-1',
                name: 'Choose your base',
                numberOfChoices: 1,
              },
              {
                dealItemVariations: [
                  {
                    additionPrice: 0,
                    dealItemVariationId: '8547121',
                    maxChoices: 1,
                    minChoices: 0,
                  },
                  {
                    additionPrice: 0,
                    dealItemVariationId: '3547157',
                    maxChoices: 1,
                    minChoices: 0,
                  },
                  {
                    additionPrice: 50,
                    dealItemVariationId: '8548153',
                    maxChoices: 1,
                    minChoices: 0,
                  },
                ],
                id: '23435309-2',
                name: 'Choose your halves',
                numberOfChoices: 2,
              },
            ],
            description: 'Choose each half.',
            id: '23435309',
            labels: [],
            modifierGroups: [],
            name: 'Half-and-half Pizza',
            type: 'deal',
            variations: [
              {
                availabilityIds: ['1-lunch-delivery', '2-lunch-collection', '3-dinner-delivery'],
                basePrice: 3099,
                dealGroupsIds: ['23435309-1', '23435309-2'],
                dealOnly: false,
                id: '23435309',
                modifierGroupsIds: [],
                name: '',
                type: 'noVariation',
              },
            ],
          },
          {
            dealGroups: [
              {
                dealItemVariations: [
                  {
                    additionPrice: 0,
                    dealItemVariationId: '9750011',
                    maxChoices: 1,
                    minChoices: 0,
                  },
                  {
                    additionPrice: 0,
                    dealItemVariationId: '9750021',
                    maxChoices: 1,
                    minChoices: 0,
                  },
                  {
                    additionPrice: 0,
                    dealItemVariationId: '23435309',
                    maxChoices: 1,
                    minChoices: 0,
                  },
                ],
                id: '33445308-1',
                name: 'Choose your pizza',
                numberOfChoices: 1,
              },
              {
                dealItemVariations: [
                  {
                    additionPrice: 13,
                    dealItemVariationId: '6537130',
                    maxChoices: 1,
                    minChoices: 0,
                  },
                  {
                    additionPrice: 0,
                    dealItemVariationId: '6537140',
                    maxChoices: 1,
                    minChoices: 0,
                  },
                  {
                    additionPrice: 0,
                    dealItemVariationId: '7739164',
                    maxChoices: 1,
                    minChoices: 0,
                  },
                ],
                id: '33445308-2',
                name: 'Choose your drink',
                numberOfChoices: 1,
              },
            ],
            description:
              'Choose a 14 inch Pizza (including half-and-half) and any drink. Note: Alcohol is only available for collection.',
            id: '33445308',
            labels: [],
            modifierGroups: [],
            name: '14 inch Pizza & A Drink For 1',
            type: 'deal',
            variations: [
              {
                availabilityIds: ['1-lunch-delivery', '2-lunch-collection', '3-dinner-delivery'],
                basePrice: 3099,
                dealGroupsIds: ['33445308-1', '33445308-2'],
                dealOnly: false,
                id: '33445308',
                modifierGroupsIds: [],
                name: '',
                type: 'noVariation',
              },
            ],
          },
          {
            dealGroups: [],
            description: '',
            id: '65143901',
            labels: [],
            modifierGroups: [
              {
                id: '65143901-req-1',
                maxChoices: 1,
                minChoices: 1,
                modifiers: [
                  {
                    additionPrice: 0,
                    id: '834502',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Pitta Bread',
                  },
                  {
                    additionPrice: 0,
                    id: '835700',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Sourdough',
                  },
                  {
                    additionPrice: 50,
                    id: '835601',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Wholemeal',
                  },
                ],
                name: 'Choose your bread',
              },
              {
                id: '65143901-req-2',
                maxChoices: 2,
                minChoices: 2,
                modifiers: [
                  {
                    additionPrice: 0,
                    id: '835340',
                    maxChoices: 2,
                    minChoices: 0,
                    name: 'Tzatziki',
                  },
                  {
                    additionPrice: 0,
                    id: '835341',
                    maxChoices: 2,
                    minChoices: 0,
                    name: 'Taramasalata',
                  },
                  { additionPrice: 0, id: '825344', maxChoices: 2, minChoices: 0, name: 'Hummus' },
                  { additionPrice: 0, id: '825346', maxChoices: 2, minChoices: 0, name: 'Onion' },
                ],
                name: 'Choose your dips',
              },
            ],
            name: 'Flat Bread and Dips (Pick any 2 Dips)',
            requireOtherProducts: false,
            type: 'menuItem',
            variations: [
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 650,
                dealGroupsIds: [],
                dealOnly: false,
                id: '65143901',
                kitchenNumber: '90',
                modifierGroupsIds: ['65143901-req-1', '65143901-req-2'],
                name: '',
                type: 'noVariation',
              },
            ],
          },
          {
            dealGroups: [],
            description: '',
            id: '1577341',
            labels: [],
            modifierGroups: [
              {
                id: '1577341-req-1',
                maxChoices: 1,
                minChoices: 1,
                modifiers: [
                  {
                    additionPrice: 0,
                    id: '854500',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Classic Crust',
                  },
                  {
                    additionPrice: 200,
                    id: '854600',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Stuffed Crust',
                  },
                ],
                name: 'Crust',
              },
            ],
            name: 'Base',
            requireOtherProducts: true,
            type: 'menuItem',
            variations: [
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 200,
                dealGroupsIds: [],
                dealOnly: true,
                id: '1577341',
                modifierGroupsIds: ['1577341-req-1'],
                name: '',
                type: 'noVariation',
              },
            ],
          },
          {
            dealGroups: [],
            description: '',
            id: '8547130',
            labels: [],
            modifierGroups: [
              {
                id: '8547130-req-1',
                maxChoices: 1,
                minChoices: 1,
                modifiers: [
                  {
                    additionPrice: 0,
                    id: '854500',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Classic Crust',
                  },
                  {
                    additionPrice: 200,
                    id: '854600',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Stuffed Crust',
                  },
                ],
                name: 'Choose your crust',
              },
              {
                id: '8547130-opt-1',
                maxChoices: 10,
                minChoices: 0,
                modifiers: [
                  {
                    additionPrice: 50,
                    id: '1000',
                    maxChoices: 2,
                    minChoices: 0,
                    name: 'Mozzarella Cheese',
                  },
                  { additionPrice: 50, id: '1001', maxChoices: 1, minChoices: 0, name: 'Ham' },
                  {
                    additionPrice: 50,
                    id: '1002',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Red Onion',
                  },
                  {
                    additionPrice: 50,
                    id: '1003',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Pepperoni',
                  },
                  { additionPrice: 50, id: '1004', maxChoices: 1, minChoices: 0, name: 'Olives' },
                ],
                name: 'Any extra toppings?',
              },
            ],
            name: 'Margherita',
            requireOtherProducts: true,
            type: 'menuItem',
            variations: [
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 500,
                dealGroupsIds: [],
                dealOnly: true,
                id: '8547121',
                kitchenNumber: '100',
                modifierGroupsIds: ['8547130-opt-1'],
                name: 'Half',
                type: 'variation',
              },
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 1000,
                dealGroupsIds: [],
                dealOnly: false,
                id: '8547130',
                kitchenNumber: '100',
                modifierGroupsIds: ['8547130-req-1', '8547130-opt-1'],
                name: '12 inch',
                type: 'variation',
              },
              {
                availabilityIds: [
                  '1-lunch-delivery-weekday',
                  '2-lunch-collection-weekday',
                  '3-dinner-delivery-weekday',
                  '4-dinner-collection-weekday',
                ],
                basePrice: 1200,
                dealGroupsIds: [],
                dealOnly: true,
                id: '8543123',
                kitchenNumber: '200',
                modifierGroupsIds: ['8547130-req-1', '8547130-opt-1'],
                name: '14 inch',
                type: 'variation',
              },
            ],
          },
          {
            dealGroups: [],
            description: '',
            id: '8547140',
            labels: [],
            modifierGroups: [
              {
                id: '8547140-req-1',
                maxChoices: 1,
                minChoices: 1,
                modifiers: [
                  {
                    additionPrice: 0,
                    id: '854500',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Classic Crust',
                  },
                  {
                    additionPrice: 200,
                    id: '854600',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Stuffed Crust',
                  },
                ],
                name: 'Choose your crust',
              },
              {
                id: '8547140-opt-1',
                maxChoices: 10,
                minChoices: 0,
                modifiers: [
                  {
                    additionPrice: 50,
                    id: '1000',
                    maxChoices: 2,
                    minChoices: 0,
                    name: 'Mozzarella Cheese',
                  },
                  { additionPrice: 50, id: '1001', maxChoices: 2, minChoices: 0, name: 'Ham' },
                  {
                    additionPrice: 50,
                    id: '1002',
                    maxChoices: 2,
                    minChoices: 0,
                    name: 'Red Onion',
                  },
                  {
                    additionPrice: 50,
                    id: '1003',
                    maxChoices: 4,
                    minChoices: 2,
                    name: 'Pepperoni',
                  },
                  { additionPrice: 50, id: '1004', maxChoices: 2, minChoices: 0, name: 'Olives' },
                ],
                name: 'Any extra toppings?',
              },
              {
                id: '9755052-req-1',
                maxChoices: 1,
                minChoices: 1,
                modifiers: [
                  {
                    additionPrice: 0,
                    id: '854500',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Classic Crust',
                  },
                  {
                    additionPrice: 250,
                    id: '854600',
                    maxChoices: 1,
                    minChoices: 0,
                    name: 'Stuffed Crust',
                  },
                ],
                name: 'Choose your crust',
              },
              {
                id: '9755052-opt-1',
                maxChoices: 10,
                minChoices: 0,
                modifiers: [
                  {
                    additionPrice: 70,
                    id: '1000',
                    maxChoices: 2,
                    minChoices: 0,
                    name: 'Mozzarella Cheese',
                  },
                  { additionPrice: 70, id: '1001', maxChoices: 2, minChoices: 0, name: 'Ham' },
                  {
                    additionPrice: 70,
                    id: '1002',
                    maxChoices: 2,
                    minChoices: 0,
                    name: 'Red Onion',
                  },
                  {
                    additionPrice: 70,
                    id: '1003',
                    maxChoices: 2,
                    minChoices: 0,
                    name: 'Pepperoni',
                  },
                  { additionPrice: 70, id: '1004', maxChoices: 2, minChoices: 0, name: 'Olives' },
                ],
                name: 'Any extra toppings?',
              },
            ],
            name: 'Double Pepperoni',
            requireOtherProducts: false,
            type: 'menuItem',
            variations: [
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 500,
                dealGroupsIds: [],
                dealOnly: true,
                id: '8548153',
                kitchenNumber: '100',
                modifierGroupsIds: ['8547140-opt-1'],
                name: 'Half',
                type: 'variation',
              },
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 1000,
                dealGroupsIds: [],
                dealOnly: false,
                id: '8547140',
                kitchenNumber: '100',
                modifierGroupsIds: ['8547140-req-1', '8547140-opt-1'],
                name: '12 inch',
                type: 'variation',
              },
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 1200,
                dealGroupsIds: [],
                dealOnly: true,
                id: '9750021',
                kitchenNumber: '200',
                modifierGroupsIds: ['8547140-req-1', '8547140-opt-1'],
                name: '14 inch',
                type: 'variation',
              },
              {
                availabilityIds: ['2-lunch-collection', '4-dinner-collection'],
                basePrice: 1200,
                dealGroupsIds: [],
                dealOnly: false,
                id: '9755052',
                kitchenNumber: '200',
                modifierGroupsIds: ['9755052-req-1', '9755052-opt-1'],
                name: '18 inch',
                type: 'variation',
              },
            ],
          },
          {
            dealGroups: [],
            description: '',
            id: '3547157',
            labels: ['vegetarian'],
            modifierGroups: [
              {
                id: '8547140-opt-1',
                maxChoices: 10,
                minChoices: 0,
                modifiers: [
                  {
                    additionPrice: 50,
                    id: '1000',
                    maxChoices: 2,
                    minChoices: 0,
                    name: 'Mozzarella Cheese',
                  },
                  { additionPrice: 50, id: '1001', maxChoices: 2, minChoices: 0, name: 'Ham' },
                  {
                    additionPrice: 50,
                    id: '1002',
                    maxChoices: 2,
                    minChoices: 1,
                    name: 'Red Onion',
                  },
                  {
                    additionPrice: 50,
                    id: '1003',
                    maxChoices: 2,
                    minChoices: 0,
                    name: 'Pepperoni',
                  },
                  { additionPrice: 50, id: '1004', maxChoices: 2, minChoices: 1, name: 'Olives' },
                ],
                name: 'Any extra toppings?',
              },
            ],
            name: 'Vegetarian',
            requireOtherProducts: false,
            type: 'menuItem',
            variations: [
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 500,
                dealGroupsIds: [],
                dealOnly: true,
                id: '3547157',
                kitchenNumber: '121',
                modifierGroupsIds: ['8547140-opt-1'],
                name: '',
                type: 'noVariation',
              },
            ],
          },
          {
            dealGroups: [],
            description: '',
            id: '6537130',
            labels: [],
            modifierGroups: [],
            name: 'Coca-Cola',
            requireOtherProducts: true,
            type: 'menuItem',
            variations: [
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 100,
                dealGroupsIds: [],
                dealOnly: false,
                id: '6537130',
                kitchenNumber: '300',
                modifierGroupsIds: [],
                name: '0.33L',
                type: 'variation',
              },
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 300,
                dealGroupsIds: [],
                dealOnly: false,
                id: '9750011',
                kitchenNumber: '400',
                modifierGroupsIds: [],
                name: '1.5L',
                type: 'variation',
              },
            ],
          },
          {
            dealGroups: [],
            description: '',
            id: '6537140',
            labels: [],
            modifierGroups: [],
            name: 'Diet Coke',
            requireOtherProducts: true,
            type: 'menuItem',
            variations: [
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 100,
                dealGroupsIds: [],
                dealOnly: false,
                id: '6537140',
                kitchenNumber: '300',
                modifierGroupsIds: [],
                name: '0.33L',
                type: 'variation',
              },
              {
                availabilityIds: [
                  '1-lunch-delivery',
                  '2-lunch-collection',
                  '3-dinner-delivery',
                  '4-dinner-collection',
                ],
                basePrice: 300,
                dealGroupsIds: [],
                dealOnly: false,
                id: '9750312',
                kitchenNumber: '400',
                modifierGroupsIds: [],
                name: '1.5L',
                type: 'variation',
              },
            ],
          },
          {
            dealGroups: [],
            description: '',
            id: '7739164',
            labels: [],
            modifierGroups: [],
            name: 'Bottle of Lager',
            requireOtherProducts: true,
            type: 'menuItem',
            variations: [
              {
                availabilityIds: ['2-lunch-collection', '4-dinner-collection'],
                basePrice: 300,
                dealGroupsIds: [],
                dealOnly: false,
                id: '7739164',
                kitchenNumber: '700',
                modifierGroupsIds: [],
                name: '',
                type: 'noVariation',
              },
            ],
          },
        ],
        name: 'My Restaurant',
        restaurantId: '100059',
      },
    ],
  })
  .annotate({ identifier: 'Menu' })

export type Menu = Schema.Schema.Type<typeof MenuSchema>

export const ModifierResponseSchema = Schema.Struct({
  AdditionPrice: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The additional price' }),
  ),
  DefaultChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The default number of options allowed to be selected',
    }),
  ),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the modifier' })),
  MaxChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of options allowed to be selected',
    }),
  ),
  MinChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum number of options allowed to be selected',
    }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the modifier' })),
  RemovePrice: Schema.optionalKey(Schema.Number.annotate({ description: 'The cost to remove' })),
  Variations: Schema.optionalKey(
    Schema.Array(VariationModifierResponseSchema).annotate({
      description: 'The variations to which this modifiers applies',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Id: '9',
        Name: 'Ham',
        Variations: [
          {
            AdditionPrice: 0.5,
            ModifierGroupId: '1',
            Selected: true,
            VariationId: '4',
            VariationName: 'Large',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'ModifierResponse' })

export type ModifierResponse = Schema.Schema.Type<typeof ModifierResponseSchema>

export const ModifierGroupResponseSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of Modifier Group' })),
  MaxChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of options allowed to be selected',
    }),
  ),
  MinChoices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum number of options allowed to be selected',
    }),
  ),
  Modifiers: Schema.optionalKey(
    Schema.Array(ModifierResponseSchema).annotate({
      description: 'A list of modifiers within the group',
    }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of Modifier Group' })),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Id: '1',
        MaxChoices: 3,
        MinChoices: 0,
        Modifiers: [
          {
            Id: '9',
            Name: 'Ham',
            Variations: [
              {
                AdditionPrice: 0.5,
                ModifierGroupId: '1',
                Selected: true,
                VariationId: '4',
                VariationName: 'Large',
              },
            ],
          },
          {
            Id: '10',
            Name: 'Sausage',
            Variations: [
              {
                AdditionPrice: 0.5,
                ModifierGroupId: '1',
                Selected: true,
                VariationId: '4',
                VariationName: 'Large',
              },
            ],
          },
        ],
        Name: 'Toppings',
      },
    ],
  })
  .annotate({ identifier: 'ModifierGroupResponse' })

export type ModifierGroupResponse = Schema.Schema.Type<typeof ModifierGroupResponseSchema>

export const VariationResponseSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  OptionGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of option group ids applicable to this variation',
    }),
  ),
  PreferenceGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of preference group ids applicable to this variation',
    }),
  ),
  Price: Schema.optionalKey(Schema.Number.annotate({ description: 'Price' })),
  Type: Schema.optionalKey(Schema.String.annotate({ description: 'Type' })),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Id: '32',
        Name: 'Large',
        OptionGroupIds: ['1'],
        PreferenceGroupIds: ['12', '32'],
        Price: 12.32,
      },
    ],
  })
  .annotate({ identifier: 'VariationResponse' })

export type VariationResponse = Schema.Schema.Type<typeof VariationResponseSchema>

export const MenuEditResponseSchema = Schema.Struct({
  CategoryId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of the category of the menu item' }),
  ),
  CategoryName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the category of the menu item' }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the menu item' }),
  ),
  EditType: Schema.optionalKey(
    Schema.Literals(['Add', 'Edit', 'Delete', 'None']).annotate({
      description: 'Action being applied to the menu item',
    }),
  ),
  Labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Labels for the menu item' }),
  ),
  MenuItemId: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the menu item' })),
  MenuItemName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the menu item' }),
  ),
  OptionGroups: Schema.optionalKey(
    Schema.Array(ModifierGroupResponseSchema).annotate({
      description: 'Option groups available for the menu item',
    }),
  ),
  PreferenceGroups: Schema.optionalKey(
    Schema.Array(ModifierGroupResponseSchema).annotate({
      description: 'Preference groups available for the menu item',
    }),
  ),
  ReceiptNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Receipt or kitchen number of the menu item' }),
  ),
  Variations: Schema.optionalKey(
    Schema.Array(VariationResponseSchema).annotate({
      description: 'Variations applicable to the menu item',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        CategoryId: '1',
        CategoryName: 'Pizzas',
        Description: 'Cheesy pizza',
        EditType: 'Add',
        Labels: ['Vegetarian'],
        MenuItemId: '12',
        MenuItemName: 'Cheese pizza',
        OptionGroups: [
          {
            Id: '1',
            MaxChoices: 1,
            MinChoices: 1,
            Modifiers: [
              {
                Id: '9',
                Name: 'Gluten-free',
                Variations: [
                  {
                    AdditionPrice: 1.5,
                    ModifierGroupId: '1',
                    Selected: true,
                    VariationId: '4',
                    VariationName: 'Large',
                  },
                  {
                    AdditionPrice: 1.3,
                    ModifierGroupId: '1',
                    Selected: true,
                    VariationId: '5',
                    VariationName: 'Small',
                  },
                ],
              },
            ],
            Name: 'Bases',
          },
        ],
        PreferenceGroups: [
          {
            Id: '12',
            MaxChoices: 1,
            MinChoices: 0,
            Modifiers: [
              {
                Id: '9',
                Name: 'Ham',
                Variations: [
                  {
                    AdditionPrice: 0.5,
                    ModifierGroupId: '12',
                    Selected: true,
                    VariationId: '4',
                    VariationName: 'Large',
                  },
                ],
              },
            ],
            Name: 'Meats',
          },
          {
            Id: '32',
            MaxChoices: 1,
            MinChoices: 0,
            Modifiers: [
              {
                Id: '7',
                Name: 'Pineapple',
                Variations: [
                  {
                    AdditionPrice: 0.5,
                    ModifierGroupId: '32',
                    Selected: true,
                    VariationId: '4',
                    VariationName: 'Large',
                  },
                  {
                    AdditionPrice: 0.3,
                    ModifierGroupId: '32',
                    Selected: true,
                    VariationId: '5',
                    VariationName: 'Small',
                  },
                ],
              },
            ],
            Name: 'Veggies',
          },
        ],
        ReceiptNumber: '123',
        Variations: [
          {
            Id: '4',
            Name: 'Large',
            OptionGroupIds: ['1'],
            PreferenceGroupIds: ['12', '32'],
            Price: 12.32,
          },
          {
            Id: '5',
            Name: 'Small',
            OptionGroupIds: ['1'],
            PreferenceGroupIds: ['32'],
            Price: 8.99,
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'MenuEditResponse' })

export type MenuEditResponse = Schema.Schema.Type<typeof MenuEditResponseSchema>

export const MenuAllEditsResponseSchema = Schema.Array(MenuEditResponseSchema)
  .annotate({
    description: 'All pending changes',
    jsonSchemaExamples: [
      [
        {
          CategoryId: '1',
          CategoryName: 'Pizzas',
          Description: "It's a pizza",
          EditType: 'Add',
          Labels: ['Vegetarian'],
          MenuItemId: '123',
          MenuItemName: 'Cheese Pizza',
          OptionGroups: [
            {
              Id: '1',
              MaxChoices: 1,
              MinChoices: 1,
              Modifiers: [
                {
                  Id: '9',
                  Name: 'Gluten-free',
                  Variations: [
                    {
                      AdditionPrice: 1.5,
                      ModifierGroupId: '1',
                      Selected: true,
                      VariationId: '4',
                      VariationName: 'Large',
                    },
                    {
                      AdditionPrice: 1.3,
                      ModifierGroupId: '1',
                      Selected: true,
                      VariationId: '5',
                      VariationName: 'Small',
                    },
                  ],
                },
              ],
              Name: 'Bases',
            },
          ],
          PreferenceGroups: [
            {
              Id: '12',
              MaxChoices: 1,
              MinChoices: 0,
              Modifiers: [
                {
                  Id: '9',
                  Name: 'Ham',
                  Variations: [
                    {
                      AdditionPrice: 0.5,
                      ModifierGroupId: '12',
                      Selected: true,
                      VariationId: '4',
                      VariationName: 'Large',
                    },
                  ],
                },
              ],
              Name: 'Meats',
            },
          ],
          ReceiptNumber: '321a',
          Variations: [
            {
              Id: '32',
              Name: 'Large',
              OptionGroupIds: ['1'],
              PreferenceGroupIds: ['12', '32'],
              Price: 12.32,
              Type: '???',
            },
          ],
        },
      ],
    ],
  })
  .annotate({ identifier: 'MenuAllEditsResponse' })

export type MenuAllEditsResponse = Schema.Schema.Type<typeof MenuAllEditsResponseSchema>

export const MergedProductSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The id of the product' }),
    ),
    ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
        description: 'Deprecated, not in use',
        jsonSchemaDeprecated: true,
      }),
    ),
    isOffline: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is this product offline?' }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Product name' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'ids', 'isOffline', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MergedProduct' })

export type MergedProduct = Schema.Schema.Type<typeof MergedProductSchema>

export const ProductGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    products: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MergedProductSchema)).annotate({
        description: 'List of products',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['products'].includes(key))),
  )
  .annotate({ identifier: 'ProductGroup' })

export type ProductGroup = Schema.Schema.Type<typeof ProductGroupSchema>

export const MenuCategorySchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Description of category',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of category', readOnly: true }),
    ),
    productGroups: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ProductGroupSchema)).annotate({
        description: 'Product group',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'productGroups'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MenuCategory' })

export type MenuCategory = Schema.Schema.Type<typeof MenuCategorySchema>

export const MenuIngestionResponseSchema = Schema.Struct({
  correlationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An ID for the asynchronous operation to ingest the menu',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ correlationId: '64bef5ee-7265-47f8-9aee-28bc74f00b13' }] })
  .annotate({ identifier: 'MenuIngestionResponse' })

export type MenuIngestionResponse = Schema.Schema.Type<typeof MenuIngestionResponseSchema>

export const MenuItemDetailsResponseSchema = Schema.Struct({
  Category: Schema.optionalKey(
    CategoryResponseSchema.annotate({ description: 'Category of the menu item' }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the menu item' }),
  ),
  HasPendingChange: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the item has pending changes' }),
  ),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the menu item' })),
  IsDeal: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is a deal' })),
  Labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Labels of the menu item' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the menu item' })),
  OptionGroups: Schema.optionalKey(
    Schema.Array(ModifierGroupResponseSchema).annotate({
      description: 'Option groups of the menu item',
    }),
  ),
  PreferenceGroups: Schema.optionalKey(
    Schema.Array(ModifierGroupResponseSchema).annotate({
      description: 'Preference groups of the menu item',
    }),
  ),
  ReceiptNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The receipt or kitchen number of the menu item' }),
  ),
  Variations: Schema.optionalKey(
    Schema.Array(VariationResponseSchema).annotate({
      description: 'Variations applicable to the menu item',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Category: { Id: '21', Name: 'Pizzas' },
        Description: 'Boring pizza',
        HasPendingChange: true,
        Id: '1',
        IsDeal: false,
        Labels: ['Vegetarian'],
        Name: 'Pizza',
        OptionGroups: [
          {
            Id: '1',
            MaxChoices: 1,
            MinChoices: 1,
            Modifiers: [
              {
                Id: '9',
                Name: 'Gluten-free',
                Variations: [
                  {
                    AdditionPrice: 1.5,
                    ModifierGroupId: '1',
                    Selected: true,
                    VariationId: '4',
                    VariationName: 'Large',
                  },
                  {
                    AdditionPrice: 1.3,
                    ModifierGroupId: '1',
                    Selected: true,
                    VariationId: '5',
                    VariationName: 'Small',
                  },
                ],
              },
            ],
            Name: 'Bases',
          },
        ],
        PreferenceGroups: [
          {
            Id: '12',
            MaxChoices: 1,
            MinChoices: 0,
            Modifiers: [
              {
                Id: '9',
                Name: 'Ham',
                Variations: [
                  {
                    AdditionPrice: 0.5,
                    ModifierGroupId: '12',
                    Selected: true,
                    VariationId: '4',
                    VariationName: 'Large',
                  },
                ],
              },
            ],
            Name: 'Meats',
          },
          {
            Id: '32',
            MaxChoices: 1,
            MinChoices: 0,
            Modifiers: [
              {
                Id: '7',
                Name: 'Pineapple',
                Variations: [
                  {
                    AdditionPrice: 0.5,
                    ModifierGroupId: '32',
                    Selected: true,
                    VariationId: '4',
                    VariationName: 'Large',
                  },
                  {
                    AdditionPrice: 0.3,
                    ModifierGroupId: '32',
                    Selected: true,
                    VariationId: '5',
                    VariationName: 'Small',
                  },
                ],
              },
            ],
            Name: 'Veggies',
          },
        ],
        ReceiptNumber: '987',
        Variations: [
          {
            Id: '4',
            Name: 'Large',
            OptionGroupIds: ['1'],
            PreferenceGroupIds: ['12', '32'],
            Price: 12.32,
          },
          {
            Id: '5',
            Name: 'Small',
            OptionGroupIds: ['1'],
            PreferenceGroupIds: ['32'],
            Price: 8.99,
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'MenuItemDetailsResponse' })

export type MenuItemDetailsResponse = Schema.Schema.Type<typeof MenuItemDetailsResponseSchema>

export const MenuItemResponseSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the menu item' }),
  ),
  HasPendingChange: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the item has pending changes' }),
  ),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the menu item' })),
  IsDeal: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is a deal' })),
  Labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Labels of the menu item' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the menu item' })),
  ReceiptNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The receipt or kitchen number of the menu item' }),
  ),
  Variations: Schema.optionalKey(
    Schema.Array(VariationResponseSchema).annotate({
      description: 'Variations applicable to the menu item',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Description: "It's a pizza",
        HasPendingChange: true,
        Id: '1',
        IsDeal: false,
        Labels: ['Vegetarian'],
        Name: 'Pizza',
        ReceiptNumber: '123',
        Variations: [
          {
            Id: '4',
            Name: 'Large',
            OptionGroupIds: ['1'],
            PreferenceGroupIds: ['12', '32'],
            Price: 12.32,
          },
          {
            Id: '5',
            Name: 'Small',
            OptionGroupIds: ['1'],
            PreferenceGroupIds: ['32'],
            Price: 8.99,
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'MenuItemResponse' })

export type MenuItemResponse = Schema.Schema.Type<typeof MenuItemResponseSchema>

export const MenuItemVariationResponseSchema = Schema.Struct({
  MenuItemId: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the menu item' })),
  PreferenceGroupsIds: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'List of Preference Group Ids',
    }),
  ),
  UnitsOfferedInDealGroup: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Units offered in deal group' }),
  ),
  VariationId: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the variation' })),
})
  .annotate({
    jsonSchemaExamples: [
      {
        MenuItemId: '1',
        PreferenceGroupsIds: [4, 5],
        UnitsOfferedInDealGroup: 3,
        VariationId: '9',
      },
    ],
  })
  .annotate({ identifier: 'MenuItemVariationResponse' })

export type MenuItemVariationResponse = Schema.Schema.Type<typeof MenuItemVariationResponseSchema>

export const MenuRecommendationsRequestSchema = Schema.Struct({
  orderRequestDetails: Schema.Struct({
    dayOfWeek: Schema.optionalKey(
      Schema.Literals([
        'sunday',
        'monday',
        'tuesday',
        'wednesday',
        'thursday',
        'friday',
        'saturday',
      ]).annotate({ description: 'The day of the week that the order is placed for.' }),
    ),
    orderedForTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ).annotate({
        description:
          'The time, local to restaurant, in ISO 8601 format, that the order is requested for. If the ordered for time is not known at the point of this request then the time should be the current local time.\n',
      }),
    ),
    serviceType: Schema.optionalKey(
      Schema.Literals(['collection', 'delivery']).annotate({
        description: 'The service type, "collection" or "delivery".',
      }),
    ),
  }).annotate({
    description: 'Defines the time and service type for which the order is requested.',
  }),
  restaurantId: Schema.String.annotate({
    description: 'The id of the restaurant that the recommendations are for.',
  }),
})
  .annotate({
    description: 'Describes a request for dish recommendations for a particular restaurant menu.',
  })
  .annotate({ identifier: 'MenuRecommendationsRequest' })

export type MenuRecommendationsRequest = Schema.Schema.Type<typeof MenuRecommendationsRequestSchema>

export const MenuRecommendationsResponseSchema = Schema.Struct({
  themes: Schema.Array(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique identifier for the theme.' }),
      ),
      recommendations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            confidence: Schema.optionalKey(
              Schema.Number.annotate({ description: 'Recommendation confidence score.' }),
            ),
            productId: Schema.optionalKey(
              Schema.String.annotate({ description: 'ID of a product/dish being recommended.' }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Describes the type of recommendation, i.e. popular, healthy.',
              }),
            ),
          }),
        )
          .check(Schema.isMinLength(0), Schema.isMaxLength(20))
          .annotate({ description: 'List of dish recommendations for the theme.' }),
      ),
    }),
  )
    .check(Schema.isMinLength(0), Schema.isMaxLength(10))
    .annotate({
      description:
        'List of the themes of the recommendations, i.e. personal favourites, most popular, etc.',
    }),
})
  .annotate({ description: 'Contains menu dish recommendations.' })
  .annotate({ identifier: 'MenuRecommendationsResponse' })

export type MenuRecommendationsResponse = Schema.Schema.Type<
  typeof MenuRecommendationsResponseSchema
>

export const MergedMenuCardSchema = Schema.StructWithRest(
  Schema.Struct({
    categories: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, MenuCategorySchema)).annotate({
        description:
          'Menu items of the restaurant with offline/online statuses grouped by category',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['categories'].includes(key))),
  )
  .annotate({ identifier: 'MergedMenuCard' })

export type MergedMenuCard = Schema.Schema.Type<typeof MergedMenuCardSchema>

export const MergedMenuResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    menuCard: Schema.optionalKey(
      MergedMenuCardSchema.annotate({
        description:
          'Menu items of the restaurant with offline/online statuses grouped by category',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['menuCard'].includes(key))),
  )
  .annotate({ identifier: 'MergedMenuResponse' })

export type MergedMenuResponse = Schema.Schema.Type<typeof MergedMenuResponseSchema>

export const MissingItemSchema = Schema.StructWithRest(
  Schema.Struct({
    itemReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Product reference of missing item' }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the missing item' }),
    ),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of items missing' }),
    ),
    refundAmount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total cost of missing item' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['itemReference', 'name', 'quantity', 'refundAmount'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MissingItem' })

export type MissingItem = Schema.Schema.Type<typeof MissingItemSchema>

export const MissingItemClaimStatusSchema = Schema.Literals([
  'Unknown',
  'Pending',
  'Viewed',
  'RefundAccepted',
  'RefundRefused',
])
  .annotate({ description: 'Status of missing item claim' })
  .annotate({ identifier: 'MissingItemClaimStatus' })

export type MissingItemClaimStatus = Schema.Schema.Type<typeof MissingItemClaimStatusSchema>

export const MissingItemClaimSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the missing item claim' }),
    ),
    missingItems: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MissingItemSchema)).annotate({
        description: 'Items that are missing',
      }),
    ),
    refundRefusedReasonCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Reason for refusing if status is refused',
      }),
    ),
    status: Schema.optionalKey(
      MissingItemClaimStatusSchema.annotate({
        description: 'Current status of the missing item claim',
      }),
    ),
    totalAmount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total cost of the claim' }),
    ),
    totalNumberItems: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Total quantity of items in the claim',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'missingItems',
          'refundRefusedReasonCode',
          'status',
          'totalAmount',
          'totalNumberItems',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MissingItemClaim' })

export type MissingItemClaim = Schema.Schema.Type<typeof MissingItemClaimSchema>

export const NotFoundMarketingResponseSchema = MarketingErrorResponseSchema.annotate({
  description: '404 Not Found Returned',
  jsonSchemaExamples: [
    {
      errors: [{ description: 'Campaign Not found', errorCode: '404' }],
      faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
      message: 'The requested resource could not found.',
    },
  ],
}).annotate({ identifier: 'NotFoundMarketingResponse' })

export type NotFoundMarketingResponse = Schema.Schema.Type<typeof NotFoundMarketingResponseSchema>

export const NutritionalSchema = Schema.Struct({
  alcohol: Schema.optionalKey(
    Schema.Struct({
      unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of the item' })),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Value of the item' }),
      ),
    }).annotate({ description: 'Alcohol by volume value for product' }),
  ),
  caffeine: Schema.optionalKey(
    Schema.Struct({
      unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of the item' })),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Value of the item' }),
      ),
    }).annotate({ description: 'Caffeine milligram value for product' }),
  ),
  calories: Schema.optionalKey(
    Schema.Struct({
      unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of the item' })),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Value of the item' }),
      ),
    }).annotate({ description: 'Calories value for product' }),
  ),
  carbohydrate: Schema.optionalKey(
    Schema.Struct({
      unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of the item' })),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Value of the item' }),
      ),
    }).annotate({ description: 'Carbohydrate value for product' }),
  ),
  energy: Schema.optionalKey(
    Schema.Struct({
      unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of the item' })),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Value of the item' }),
      ),
    }).annotate({ description: 'Energy value for product' }),
  ),
  fat: Schema.optionalKey(
    Schema.Struct({
      unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of the item' })),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Value of the item' }),
      ),
    }).annotate({ description: 'Fat value for product' }),
  ),
  fattyAcidTotal: Schema.optionalKey(
    Schema.Struct({
      unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of the item' })),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Value of the item' }),
      ),
    }).annotate({ description: 'Fatty Acid value for product' }),
  ),
  protein: Schema.optionalKey(
    Schema.Struct({
      unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of the item' })),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Value of the item' }),
      ),
    }).annotate({ description: 'Protein value for product' }),
  ),
  salt: Schema.optionalKey(
    Schema.Struct({
      unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of the item' })),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Value of the item' }),
      ),
    }).annotate({ description: 'Salt value for product' }),
  ),
  sodium: Schema.optionalKey(
    Schema.Struct({
      unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of the item' })),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Value of the item' }),
      ),
    }).annotate({ description: 'Sodium value for product' }),
  ),
  sugar: Schema.optionalKey(
    Schema.Struct({
      unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of the item' })),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Value of the item' }),
      ),
    }).annotate({ description: 'Sugar value for product' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        alcohol: { unit: '%', value: 7.5 },
        caffeine: { unit: 'mg', value: 10 },
        calories: { unit: 'kcal', value: 42 },
        carbohydrate: { unit: 'mg', value: 22000 },
        energy: { unit: 'kJ', value: 175.5 },
        fat: { unit: 'mg', value: 16000 },
        fattyAcidTotal: { unit: 'mg', value: 100 },
        protein: { unit: 'mg', value: 4000.01 },
        salt: { unit: 'mg', value: 20 },
        sodium: { unit: 'mg', value: 10 },
        sugar: { unit: 'mg', value: 9100 },
      },
    ],
  })
  .annotate({ identifier: 'Nutritional' })

export type Nutritional = Schema.Schema.Type<typeof NutritionalSchema>

export const PartnerConsumerSegmentSchema = Schema.Literals(['All', 'NewToRestaurant']).annotate({
  identifier: 'PartnerConsumerSegment',
})

export type PartnerConsumerSegment = Schema.Schema.Type<typeof PartnerConsumerSegmentSchema>

export const PartnerOfferTypeSchema = Schema.Literals([
  'Percent',
  'FreeItem',
  'Bogof',
  'StampCard',
]).annotate({ identifier: 'PartnerOfferType' })

export type PartnerOfferType = Schema.Schema.Type<typeof PartnerOfferTypeSchema>

export const OfferSchema = Schema.Struct({
  campaignId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Campaign id' }),
  ),
  consumerSegment: Schema.optionalKey(
    PartnerConsumerSegmentSchema.annotate({
      description: 'Consumer Segment to which offer applies',
    }),
  ),
  dayOfWeek: Schema.optionalKey(
    Schema.Literals([
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ]).annotate({ description: 'Day of week to run the offer' }),
  ),
  discountAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount of the discount' }),
  ),
  endTime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when offer ends during the day' }),
  ),
  freeProducts: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique identifier of the product.' }),
          ),
          modifiers: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  modifierId: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The unique identifier of the modifier.',
                    }),
                  ),
                  quantity: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description: 'The required quantity of the modifier.',
                    }),
                  ),
                }),
              ),
            ).annotate({ description: 'The collection of preselected modifiers for the item.' }),
          ),
        }),
      ),
    ).annotate({ description: 'The product that gets 100% discount applied' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Internal id of the offer' })),
  offerDescription: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The description of the offer.' }),
  ),
  offerType: Schema.optionalKey(
    PartnerOfferTypeSchema.annotate({ description: 'Type of the offer' }),
  ),
  qualifyingProductIds: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'One of those products needed to be included in the collection of products to make offer applicable',
    }),
  ),
  qualifyingValue: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        currency: Schema.optionalKey(
          Schema.String.annotate({ description: 'Currency code in ISO 4217 format' }),
        ),
        value: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Smallest unit of local currency',
          }),
        ),
      }),
    ).annotate({ description: 'Minimum qualifying value for offer to be applied' }),
  ),
  startTime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when offer starts during the day' }),
  ),
  validFrom: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when offer starts' }),
  ),
  validTo: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date when offer ends' }),
  ),
})
  .annotate({
    description: 'The object representing offer entry',
    jsonSchemaExamples: [
      {
        consumerSegment: 'All',
        dayOfWeek: 'Monday',
        discountAmount: 15,
        discountType: 'Percent',
        endTime: '09:00:00',
        id: '1',
        offerType: 'Percent',
        qualifyingValue: { currency: 'GBP', value: 1000 },
        startTime: '06:00:00',
        validFrom: '2019-08-06T09:01:12.970Z',
        validTo: '2019-09-03T00:00:00.000Z',
      },
    ],
  })
  .annotate({ identifier: 'Offer' })

export type Offer = Schema.Schema.Type<typeof OfferSchema>

export const OfferCampaignSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Calculated, is the campaign enabled and within start and end date',
      readOnly: true,
    }),
  ),
  daysOfWeek: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ]),
    )
      .check(Schema.isUnique())
      .annotate({ description: 'Days of week to run the campaign' }),
  ),
  discountAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount of the discount' }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is the offer campaign allowed to be active',
      readOnly: false,
    }),
  ),
  end: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date when offer campaign ends', readOnly: false }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal id of the offer campaign' }),
  ),
  qualifyingValue: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.String.annotate({ description: 'Currency code in ISO 4217 format' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Smallest unit of local currency',
        }),
      ),
    }).annotate({ description: 'qualifying value for a given offer template' }),
  ),
  start: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date when offer campaign starts', readOnly: false }),
  ),
  subscribed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is restaurant subscribed to this campaign',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['CheekyCampaign', 'DonationCampaign', 'FastMovingGoodsCampaign']).annotate({
      description: 'Type of the offer campaign',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        active: true,
        daysOfWeek: ['Monday', 'Friday'],
        discountAmount: 15,
        enabled: true,
        end: '2019-09-03T00:00:00.000Z',
        id: '1',
        qualifyingValue: { currency: 'GBP', value: 5000 },
        start: '2019-08-06T09:01:12.970Z',
        subscribed: true,
        type: 'CheekyCampaign',
      },
    ],
  })
  .annotate({ identifier: 'OfferCampaign' })

export type OfferCampaign = Schema.Schema.Type<typeof OfferCampaignSchema>

export const OfferTemplateSchema = Schema.Struct({
  consumerSegment: Schema.optionalKey(
    PartnerConsumerSegmentSchema.annotate({ description: 'Consumer Segment that offer applies' }),
  ),
  discountValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount of the discount' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Internal id of the offer template',
    }),
  ),
  maxQualifyingValue: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.String.annotate({ description: 'Currency code in ISO 4217 format' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Smallest unit of local currency',
        }),
      ),
    }).annotate({ description: 'Maximum qualifying value for a given offer template' }),
  ),
  offerType: Schema.optionalKey(
    PartnerOfferTypeSchema.annotate({ description: 'Type of the offer' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        consumerSegment: 'All',
        discountValue: 15,
        id: 333,
        maxQualifyingValue: { currency: 'GBP', value: 5000 },
        offerType: 'Percent',
      },
    ],
  })
  .annotate({ identifier: 'OfferTemplate' })

export type OfferTemplate = Schema.Schema.Type<typeof OfferTemplateSchema>

export const OfflineItemsRequestSchema = Schema.Struct({
  modifierIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0), Schema.isMaxLength(25))
      .annotate({
        description: 'Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
  ),
  nextAvailableAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time when items will be brought back online (ISO-8601 Date Time UTC).',
    }),
  ),
  variationIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0), Schema.isMaxLength(25))
      .annotate({
        description: 'Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        modifierIds: ['777', '888', '999'],
        nextAvailableAt: '2021-01-01T05:00:00.0000000Z',
        variationIds: ['111', '222', '333'],
      },
    ],
  })
  .annotate({ identifier: 'OfflineItemsRequest' })

export type OfflineItemsRequest = Schema.Schema.Type<typeof OfflineItemsRequestSchema>

export const OrderpadOfflineProductSchema = Schema.StructWithRest(
  Schema.Struct({
    createdBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Application which requested operation e.g. Orderpad, RestaurantApp',
      }),
    ),
    createdOn: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date and time in ISO 8601 format taken offline' }),
    ),
    nextAvailableAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'Date and time in ISO 8601 format when item will be brought back online',
      }),
    ),
    productId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The id of the menu item' }),
    ),
    restaurantId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The Id of the restaurant' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['createdBy', 'createdOn', 'nextAvailableAt', 'productId', 'restaurantId'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OrderpadOfflineProduct' })

export type OrderpadOfflineProduct = Schema.Schema.Type<typeof OrderpadOfflineProductSchema>

export const OfflineProductsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    offlineProducts: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OrderpadOfflineProductSchema)).annotate({
        description: 'Array of men items which are offline currently',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['offlineProducts'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OfflineProductsResponse' })

export type OfflineProductsResponse = Schema.Schema.Type<typeof OfflineProductsResponseSchema>

export const OfflineRestaurantsRequestModelSchema = Schema.StructWithRest(
  Schema.Struct({
    allowRestaurantOverride: Schema.Boolean.annotate({
      description:
        'Whether a restaurant should be allowed to delete this event, regardless of who raised it.',
    }),
    category: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A free text category used to group multiple events. This field is not intended to be used by clients.',
        jsonSchemaDeprecated: true,
      }),
    ),
    duration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Either a timespan in the HH:mm format or `untilTomorrow` (this will be the next day at 4:30 am +/- 10 minutes local time). Note if both duration and `endDate` are specified duration takes precedence.',
      }),
    ),
    endDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ).annotate({ description: 'ISO 8601 format of the end datetime of the offline event.' }),
    ),
    legacyTempOfflineType: Schema.optionalKey(LegacyTempOfflineStatusSchema),
    name: Schema.String.annotate({ description: 'Name of the offline event to be created.' }),
    reason: Schema.String.annotate({ description: 'The reason for creating the offline event.' }),
    restaurantIds: Schema.String.annotate({
      description:
        'A comma separated list of the IDs of the restaurants to include in the offline event. No limit to the number accepted by the endpoint, but unexpected behaviour mat occur at more than 500 IDs.',
    }),
    startDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'ISO 8601 format of the start datetime of the offline event.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowRestaurantOverride',
          'category',
          'duration',
          'endDate',
          'legacyTempOfflineType',
          'name',
          'reason',
          'restaurantIds',
          'startDate',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        allowRestaurantOverride: true,
        duration: '1:00:00',
        name: 'Out of Chicken',
        reason: 'No more chicken in stock.',
        restaurantIds: '12345',
        startDate: '2020-01-16T09:00:00Z',
      },
    ],
  })
  .annotate({ identifier: 'OfflineRestaurantsRequestModel' })

export type OfflineRestaurantsRequestModel = Schema.Schema.Type<
  typeof OfflineRestaurantsRequestModelSchema
>

export const OnlineItemsRequestSchema = Schema.Struct({
  modifierIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0), Schema.isMaxLength(25))
      .annotate({
        description: 'Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
  ),
  variationIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0), Schema.isMaxLength(25))
      .annotate({
        description: 'Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      { modifierIds: ['777', '888', '999'], variationIds: ['111', '222', '333'] },
    ],
  })
  .annotate({ identifier: 'OnlineItemsRequest' })

export type OnlineItemsRequest = Schema.Schema.Type<typeof OnlineItemsRequestSchema>

export const OptimizelyDataSchema = Schema.StructWithRest(
  Schema.Struct({
    cdnUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Location of the Optimizely data file',
      }),
    ),
    dataFileRevision: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the Optimizely revision',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['cdnUrl', 'dataFileRevision'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OptimizelyData' })

export type OptimizelyData = Schema.Schema.Type<typeof OptimizelyDataSchema>

export const OrderGeoPositionSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.annotate({ description: "The latitude value of the customer's Geoposition." }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({ description: "The longitude value of the customer's Geoposition." }),
  ),
})
  .annotate({ description: 'Geoposition object containing latitude and longitude values.' })
  .annotate({ identifier: 'OrderGeoPosition' })

export type OrderGeoPosition = Schema.Schema.Type<typeof OrderGeoPositionSchema>

export const OrderAddressSuccessResponseSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "An array of strings containing lines of the customer's order address.",
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: "String value containing the city name of the customer's order address.",
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's email address." }),
  ),
  geoPosition: Schema.optionalKey(
    Schema.NullOr(OrderGeoPositionSchema).annotate({
      description:
        "Geoposition object containing latitude and longitude values for the customer's order address",
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The customer's name." })),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's phone number." }),
  ),
  polygonName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
    }),
  ),
  postCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "String value containing the postcode of the customer's order address.",
    }),
  ),
  serviceType: Schema.optionalKey(
    Schema.Literals(['delivery', 'collection']).annotate({
      description: 'Service Type associated with the order details.',
    }),
  ),
})
  .annotate({
    description: 'The response object after successfully updating an order address.',
    jsonSchemaExamples: [
      {
        address: ['123 Wye Avenue, Eaton'],
        city: 'Bristol',
        email: 'user@email.com',
        geoPosition: { latitude: 456.123, longitude: 123.456 },
        name: 'J.E.Hungerton',
        orderable: true,
        phoneNumber: '0123456789',
        polygonName: 'BS1 1AA',
        postCode: 'BS1 1AA',
        serviceType: 'delivery',
      },
    ],
  })
  .annotate({ identifier: 'OrderAddressSuccessResponse' })

export type OrderAddressSuccessResponse = Schema.Schema.Type<
  typeof OrderAddressSuccessResponseSchema
>

export const OrderEligibleForRestaurantCompensationSchema = Schema.Struct({
  IsEligible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag that informs if the cancelled order is eligible for compensation',
    }),
  ),
  OrderId: Schema.optionalKey(Schema.String.annotate({ description: 'Id for the order' })),
})
  .annotate({
    jsonSchemaExamples: [{ IsEligible: true, OrderId: 'c9639af6-04a3-4376-bb4b-5e95cc8b80eb' }],
  })
  .annotate({ identifier: 'OrderEligibleForRestaurantCompensation' })

export type OrderEligibleForRestaurantCompensation = Schema.Schema.Type<
  typeof OrderEligibleForRestaurantCompensationSchema
>

export const OrderHistoryItemSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Additional information about status update',
      }),
    ),
    occurredAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ISO 8601 Date/Time of status update' }),
    ),
    orderState: Schema.optionalKey(
      ClientOrderStateSchema.annotate({ description: 'State order was set to' }),
    ),
    updatedBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'User who made the status update' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['detail', 'occurredAt', 'orderState', 'updatedBy'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OrderHistoryItem' })

export type OrderHistoryItem = Schema.Schema.Type<typeof OrderHistoryItemSchema>

export const OrderItemAccessorySchema = Schema.StructWithRest(
  Schema.Struct({
    accessoryName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the accessory' }),
    ),
    groupId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Group id of the accessory' }),
    ),
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Id of the accessory' }),
    ),
    itemReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Item reference uniquely identifying a product on the menu but not basket instance of a product',
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the accessory' }),
    ),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Quantity of accessories' }),
    ),
    totalPrice: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total price of the accessory' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accessoryName',
          'groupId',
          'id',
          'itemReference',
          'name',
          'quantity',
          'totalPrice',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OrderItemAccessory' })

export type OrderItemAccessory = Schema.Schema.Type<typeof OrderItemAccessorySchema>

type OrderItemType = {
  basketIds?: readonly string[] | null
  comment?: string | null
  id?: string | null
  itemReference?: string | null
  menuIdentifier?: string | null
  menuNumber?: string | null
  name?: string | null
  orderItemAccessories?: readonly Schema.Schema.Type<typeof OrderItemAccessorySchema>[] | null
  orderItems?: readonly OrderItemType[] | null
  productCategory?: string | null
  productTypeId?: number
  quantity?: number
  totalPrice?: number
}

export const OrderItemSchema: Schema.Codec<OrderItemType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    basketIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          "Array of basket id's that make up the item. Can be multiple due to Zeus' grouping of items",
      }),
    ),
    comment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Additional comments' }),
    ),
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Basket Id of the order item' }),
    ),
    itemReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Item reference uniquely identifying a product on the menu but not basket instance of a product',
      }),
    ),
    menuIdentifier: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Just Eat menu identifier' }),
    ),
    menuNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Just Eat menu number' }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the item' }),
    ),
    orderItemAccessories: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OrderItemAccessorySchema)).annotate({
        description: 'Array of accessories for this item',
      }),
    ),
    orderItems: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => OrderItemSchema))).annotate({
        description: 'Array of sub items for this item',
      }),
    ),
    productCategory: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Just Eat product category' }),
    ),
    productTypeId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Just Eat product type id' }),
    ),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'Quantity of the item' }),
    ),
    totalPrice: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total price of this item' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'basketIds',
          'comment',
          'id',
          'itemReference',
          'menuIdentifier',
          'menuNumber',
          'name',
          'orderItemAccessories',
          'orderItems',
          'productCategory',
          'productTypeId',
          'quantity',
          'totalPrice',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OrderItem' })

export type OrderItem = Schema.Schema.Type<typeof OrderItemSchema>

export const OrderNumberValiditySchema = Schema.StructWithRest(
  Schema.Struct({
    ComparisonOperator: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The comparison operator (e.g. >, <, ==)',
      }),
    ),
    NumberOfOrders: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of orders for the comparison',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ComparisonOperator', 'NumberOfOrders'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OrderNumberValidity' })

export type OrderNumberValidity = Schema.Schema.Type<typeof OrderNumberValiditySchema>

export const OrderTypeSchema = Schema.Literals(['Collection', 'Delivery', 'Unknown'])
  .annotate({ description: 'Type of order' })
  .annotate({ identifier: 'OrderType' })

export type OrderType = Schema.Schema.Type<typeof OrderTypeSchema>

export const PaymentInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCreditAmount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total amount paid for with account credit' }),
    ),
    cardAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount paid by card' })),
    cardFee: Schema.optionalKey(Schema.Number.annotate({ description: 'Card fee for the order' })),
    cardNumberLast4Digits: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Last 4 digits of the payment card' }),
    ),
    currency: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of the currency used for the order',
      }),
    ),
    deliveryCharge: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Amount of cost that comes from delivery' }),
    ),
    discount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total amount of discount' }),
    ),
    discountSource: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Source of discount (i.e. Just Eat or restaurant funded)',
      }),
    ),
    feeText: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Type of fee (`spanner`, `card`, `servicecharge`)',
      }),
    ),
    isCashPayment: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is it a cash order' }),
    ),
    leftToPay: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Amount left for customer to pay in cash after all vouchers and discounts removed from total',
      }),
    ),
    taxes: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.Number)).annotate({
        description: 'Tax information for the order',
      }),
    ),
    totalPrice: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total price of the order' }),
    ),
    voucherAmount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total amount paid for with a voucher' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountCreditAmount',
          'cardAmount',
          'cardFee',
          'cardNumberLast4Digits',
          'currency',
          'deliveryCharge',
          'discount',
          'discountSource',
          'feeText',
          'isCashPayment',
          'leftToPay',
          'taxes',
          'totalPrice',
          'voucherAmount',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PaymentInfo' })

export type PaymentInfo = Schema.Schema.Type<typeof PaymentInfoSchema>

export const RestaurantInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    addressCity: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Restaurant address city' }),
    ),
    addressLine1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Restaurant address line 1' }),
    ),
    geoLocation: Schema.optionalKey(
      Schema.NullOr(Schema.Union([GeoLocationSchema])).annotate({
        description: 'Restaurant geolocation',
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Restaurant name' }),
    ),
    phoneNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Restaurant phone number' }),
    ),
    postalCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Restaurant name' }),
    ),
    vatRegistrationNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Restaurant VAT registration number' }),
    ),
    website: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Restaurant website' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'addressCity',
          'addressLine1',
          'geoLocation',
          'name',
          'phoneNumber',
          'postalCode',
          'vatRegistrationNumber',
          'website',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RestaurantInfo' })

export type RestaurantInfo = Schema.Schema.Type<typeof RestaurantInfoSchema>

export const PartnerInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    friendlyOrderReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Friendly order reference' }),
    ),
    orderReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Reference that partner uses to identify the order',
      }),
    ),
    partnerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Partner id of the source' }),
    ),
    partnerName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Partner name of the source' }),
    ),
    source: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Where did the order originate (Just Eat, third party etc.)',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['friendlyOrderReference', 'orderReference', 'partnerId', 'partnerName', 'source'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'PartnerInfo' })

export type PartnerInfo = Schema.Schema.Type<typeof PartnerInfoSchema>

export const OrderPadClientOrderSchema = Schema.StructWithRest(
  Schema.Struct({
    acceptedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ISO 8601 Date/Time order was accepted by the restaurant' }),
    ),
    acceptedFor: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ISO 8601 Date/Time time due at the point of acceptance' }),
    ),
    addressLines: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({ description: 'Customer address' }),
    ),
    asSoonAsPossible: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Will be false if order was a preorder' }),
    ),
    attemptedDeliveryQuery: Schema.optionalKey(
      Schema.NullOr(AttemptedDeliveryQuerySchema).annotate({
        description: 'Details of any attempted delivery query attached to the order',
      }),
    ),
    badItemClaims: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BadItemClaimSchema)).annotate({
        description: 'A list of bad item claims attached to the order',
      }),
    ),
    cancellationInfo: Schema.optionalKey(
      Schema.NullOr(CancellationInfoSchema).annotate({
        description: 'Details of any cancellation attached to the order',
      }),
    ),
    cancelledAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ISO 8601 Date/Time order was cancelled' }),
    ),
    city: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Customer city' }),
    ),
    customerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Platform customer id' }),
    ),
    customerNote: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Customer added notes' }),
    ),
    deliveredAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'ISO 8601 Date/Time order was delivered' }),
    ),
    deliveryDriverInfo: Schema.optionalKey(
      Schema.NullOr(DeliveryDriverInfoSchema).annotate({
        description: 'Delivery driver information',
      }),
    ),
    deliveryDriverUsername: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Delivery drivers user name (usually their phone number)',
      }),
    ),
    deliveryNote: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Delivery specific notes' }),
    ),
    eposState: Schema.optionalKey(
      EposStateSchema.annotate({
        description: 'Current state of sending the order to the restaurants EPOS system',
      }),
    ),
    estimatedDeliveryTimeInSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'How long until order will be delivered in seconds (RDS only)',
      }),
    ),
    estimatedHandoverTimeInSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'How long until order needs to be handed over to driver in seconds (RDS only)',
      }),
    ),
    externalCustomerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Customer id restaurants can use to identify customer',
      }),
    ),
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Id used to identify the order in Zeus',
      }),
    ),
    isPreorder: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether order is a preorder' }),
    ),
    isRdsOrder: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Will be true if delivery is being arranged by Just Eat',
      }),
    ),
    lateOrderCompensationQuery: Schema.optionalKey(
      Schema.NullOr(LateOrderCompensationQuerySchema).annotate({
        description: 'Details of any late order compensation query attached to the order',
      }),
    ),
    lateOrderInfo: Schema.optionalKey(
      Schema.NullOr(LateOrderInfoSchema).annotate({
        description: 'Details of any late order query attached to the order',
      }),
    ),
    location: Schema.optionalKey(
      Schema.NullOr(GeoLocationSchema).annotate({
        description: 'Geo location of the customers address',
      }),
    ),
    missingItemClaims: Schema.optionalKey(
      Schema.NullOr(Schema.Array(MissingItemClaimSchema)).annotate({
        description: 'A list of missing item claims attached to the order',
      }),
    ),
    modernId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Just Eat modern order id' }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Customer name' }),
    ),
    notes: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'General order notes' }),
    ),
    orderHistory: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OrderHistoryItemSchema)).annotate({
        description: 'Ordered history of status updates to the order and when they happened',
      }),
    ),
    orderItems: Schema.optionalKey(
      Schema.NullOr(Schema.Array(OrderItemSchema)).annotate({
        description: 'A list of order items',
      }),
    ),
    orderState: Schema.optionalKey(
      ClientOrderStateSchema.annotate({ description: 'Current state of the order' }),
    ),
    orderType: Schema.optionalKey(
      OrderTypeSchema.annotate({ description: 'Type of order (collection or delivery)' }),
    ),
    paymentInfo: Schema.optionalKey(
      Schema.NullOr(PaymentInfoSchema).annotate({ description: 'Payment details for the order' }),
    ),
    phone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Customer phone number (will be phone masking number in markets when enabled)',
      }),
    ),
    phoneMaskingCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Code to use when calling customer phone masking number about this order',
      }),
    ),
    postcode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Customer postcode' }),
    ),
    preferredTimeDue: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Current agreed delivery time of the order' }),
    ),
    prepareOrderFor: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'ISO 8601 Date/Time when order should be prepared for' }),
    ),
    previousOrders: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Number of previous Just Eat orders by the customer',
      }),
    ),
    previousOrdersToRestaurant: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Number of previous orders by the customer to this restaurant',
      }),
    ),
    rdsPickupTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'ISO 8601 Date/Time when order will be picked up by RDS partner' }),
    ),
    receivedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'ISO 8601 Date/Time order was paid' }),
    ),
    restaurantId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Restaurant Id of the order' }),
    ),
    restaurantInformation: Schema.optionalKey(
      Schema.NullOr(RestaurantInfoSchema).annotate({
        description: 'Restaurant information for the order',
      }),
    ),
    sourcePartner: Schema.optionalKey(
      Schema.NullOr(PartnerInfoSchema).annotate({
        description: 'Information about the source of the order (Just Eat, Third Party etc.)',
      }),
    ),
    startOrderPreparationAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'ISO 8601 Date/Time for restaurant to start preparing the order' }),
    ),
    timeDue: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Current agreed delivery time of the order' }),
    ),
    withDriverAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'ISO 8601 Date/Time order was handed over to driver' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'acceptedAt',
          'acceptedFor',
          'addressLines',
          'asSoonAsPossible',
          'attemptedDeliveryQuery',
          'badItemClaims',
          'cancellationInfo',
          'cancelledAt',
          'city',
          'customerId',
          'customerNote',
          'deliveredAt',
          'deliveryDriverInfo',
          'deliveryDriverUsername',
          'deliveryNote',
          'eposState',
          'estimatedDeliveryTimeInSeconds',
          'estimatedHandoverTimeInSeconds',
          'externalCustomerId',
          'id',
          'isPreorder',
          'isRdsOrder',
          'lateOrderCompensationQuery',
          'lateOrderInfo',
          'location',
          'missingItemClaims',
          'modernId',
          'name',
          'notes',
          'orderHistory',
          'orderItems',
          'orderState',
          'orderType',
          'paymentInfo',
          'phone',
          'phoneMaskingCode',
          'postcode',
          'preferredTimeDue',
          'prepareOrderFor',
          'previousOrders',
          'previousOrdersToRestaurant',
          'rdsPickupTime',
          'receivedAt',
          'restaurantId',
          'restaurantInformation',
          'sourcePartner',
          'startOrderPreparationAt',
          'timeDue',
          'withDriverAt',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OrderPadClientOrder' })

export type OrderPadClientOrder = Schema.Schema.Type<typeof OrderPadClientOrderSchema>

export const OrderStateChangeSchema = Schema.StructWithRest(
  Schema.Struct({
    newState: ClientOrderStateSchema.annotate({ description: 'New order state' }),
    timeAcceptedFor: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'If accepting order what date time (with offset) are you accepting it for',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['newState', 'timeAcceptedFor'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OrderStateChange' })

export type OrderStateChange = Schema.Schema.Type<typeof OrderStateChangeSchema>

export const OrderTimeSuccessResponseSchema = Schema.Struct({
  asap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the user has selected as soon as possible on the order, else false',
    }),
  ),
  dateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the customer has requested their order for.' }),
  ),
  orderable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean value indicating whether the current basket is orderable.',
    }),
  ),
  utcOrderTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time (in UTC) the customer has requested their order for',
    }),
  ),
})
  .annotate({
    description: 'The response object for successful updates to order time.',
    jsonSchemaExamples: [
      {
        asap: true,
        dateTime: '2020-02-05T16:26:30+0000',
        orderable: true,
        utcOrderTime: '2020-02-05T16:26:30+0000',
      },
    ],
  })
  .annotate({ identifier: 'OrderTimeSuccessResponse' })

export type OrderTimeSuccessResponse = Schema.Schema.Type<typeof OrderTimeSuccessResponseSchema>

export const OrderpadMenuItemSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The id of the menu item' }),
    ),
    isOutOfStock: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is this menu item out of stock' }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the menu item' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'isOutOfStock', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OrderpadMenuItem' })

export type OrderpadMenuItem = Schema.Schema.Type<typeof OrderpadMenuItemSchema>

export const OrderpadSetupTypeSchema = Schema.Literals(['Unknown', 'SignUp', 'Upgrade', 'Swap'])
  .annotate({ description: 'Type of order pad set up' })
  .annotate({ identifier: 'OrderpadSetupType' })

export type OrderpadSetupType = Schema.Schema.Type<typeof OrderpadSetupTypeSchema>

export const OrdersDataSchema = Schema.StructWithRest(
  Schema.Struct({
    unreceivedOrders: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of all changed orders for a restaurant',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['unreceivedOrders'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OrdersData' })

export type OrdersData = Schema.Schema.Type<typeof OrdersDataSchema>

export const PagedAfterOnlyCursorResponseSchema = Schema.Struct({
  paging: Schema.optionalKey(
    Schema.Struct({
      cursors: Schema.optionalKey(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Cursor parameter to use in the next request to the resource to fetch the next page of data.',
            }),
          ),
        }).annotate({
          description: 'Consists of cursors markers used in forward only pagination.',
        }),
      ),
    }).annotate({ description: 'Consists of pagination information.' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } } }] })
  .annotate({ identifier: 'PagedAfterOnlyCursorResponse' })

export type PagedAfterOnlyCursorResponse = Schema.Schema.Type<
  typeof PagedAfterOnlyCursorResponseSchema
>

export const PagedAvailabilitiesResponseSchema = (() => {
  const M0 = PagedAfterOnlyCursorResponseSchema
  const M1 = Schema.Struct({
    availabilities: Schema.optionalKey(
      Schema.Array(AvailabilitySchema).annotate({
        description: "List of availabilities for a given restaurant's menu.",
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        availabilities: [
          {
            description: 'Menu items available for delivery during weekdays for lunch.',
            id: '1-lunch-delivery',
            name: 'Delivery Lunch',
            serviceTypes: ['delivery'],
            times: [
              {
                daysOfTheWeek: [
                  'monday',
                  'tuesday',
                  'wednesday',
                  'thursday',
                  'friday',
                  'saturday',
                  'sunday',
                ],
                fromDateTime: '11:30:00',
                toDateTime: '14:30:00',
              },
            ],
          },
          {
            description: 'Menu items available for delivery during weekdays for dinner.',
            id: '1-dinner-delivery',
            name: 'Delivery Dinner',
            serviceTypes: ['delivery'],
            times: [
              {
                daysOfTheWeek: [
                  'monday',
                  'tuesday',
                  'wednesday',
                  'thursday',
                  'friday',
                  'saturday',
                  'sunday',
                ],
                fromDateTime: '16:30:00',
                toDateTime: '22:00:00',
              },
            ],
          },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .annotate({ identifier: 'PagedAvailabilitiesResponse' })

export type PagedAvailabilitiesResponse = Schema.Schema.Type<
  typeof PagedAvailabilitiesResponseSchema
>

export const PagedCategoriesResponseSchema = (() => {
  const M0 = PagedAfterOnlyCursorResponseSchema
  const M1 = Schema.Struct({
    categories: Schema.optionalKey(
      Schema.Array(CategoryBaseSchema).annotate({
        description: "List of categories for a given restaurant's menu.",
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        categories: [
          { description: 'Sumptuous starters', id: '3', name: 'Starters' },
          { description: 'Magnificent mains', id: '4', name: 'Mains' },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .annotate({ identifier: 'PagedCategoriesResponse' })

export type PagedCategoriesResponse = Schema.Schema.Type<typeof PagedCategoriesResponseSchema>

export const PagedCategoryItemsResponseSchema = (() => {
  const M0 = PagedAfterOnlyCursorResponseSchema
  const M1 = Schema.Struct({
    itemIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of item IDs which are assigned to the specified category',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        itemIds: ['65143901', '65143902', '65143903', '65143904', '65143905'],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .annotate({ identifier: 'PagedCategoryItemsResponse' })

export type PagedCategoryItemsResponse = Schema.Schema.Type<typeof PagedCategoryItemsResponseSchema>

export const PagedDealItemVariationResponseSchema = (() => {
  const M0 = PagedAfterOnlyCursorResponseSchema
  const M1 = Schema.Struct({
    dealItemVariations: Schema.optionalKey(
      Schema.Array(DealItemVariationSchema).annotate({
        description: 'List of deal item variations which form the specified deal group',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        dealItemVariations: [
          { additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 },
          { additionPrice: 100, dealItemVariationId: '8548153', maxChoices: 2, minChoices: 1 },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .annotate({ identifier: 'PagedDealItemVariationResponse' })

export type PagedDealItemVariationResponse = Schema.Schema.Type<
  typeof PagedDealItemVariationResponseSchema
>

export const StorageSchema = Schema.Struct({
  stgInstruction: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Storage/Usage instructions' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ stgInstruction: 'Example' }] })
  .annotate({ identifier: 'Storage' })

export type Storage = Schema.Schema.Type<typeof StorageSchema>

export const ProductFoodSafetySchema = Schema.StructWithRest(
  Schema.Struct({
    additives: Schema.optionalKey(
      Schema.Array(AdditiveSchema)
        .check(Schema.isMinLength(0), Schema.isMaxLength(26))
        .annotate({ description: 'List of additives' }),
    ),
    allergens: Schema.optionalKey(
      Schema.Array(AllergenSchema)
        .check(Schema.isMinLength(0), Schema.isMaxLength(29))
        .annotate({ description: 'List of allergens' }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'Encrypted Product/Addon Id' })),
    ingredients: Schema.optionalKey(
      Schema.Array(IngredientsSchema)
        .check(Schema.isMinLength(0), Schema.isMaxLength(80))
        .annotate({ description: 'List of ingredients' }),
    ),
    manufacturer: Schema.optionalKey(
      ManufacturerSchema.annotate({ description: 'Object for manufacturer data' }),
    ),
    nutritional: Schema.optionalKey(
      NutritionalSchema.annotate({ description: 'Object for nutritional data' }),
    ),
    storage: Schema.optionalKey(StorageSchema.annotate({ description: 'Object for storage data' })),
    type: Schema.optionalKey(Schema.String.annotate({ description: 'Product or Addon' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additives',
          'allergens',
          'id',
          'ingredients',
          'manufacturer',
          'nutritional',
          'storage',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ProductFoodSafety' })

export type ProductFoodSafety = Schema.Schema.Type<typeof ProductFoodSafetySchema>

export const PagedFoodSafetyResponseSchema = (() => {
  const M0 = PagedAfterOnlyCursorResponseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(ProductFoodSafetySchema)
        .check(Schema.isMinLength(0), Schema.isMaxLength(500))
        .annotate({ description: 'List of Products with food safety data.' }),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        data: [
          {
            additives: [{ code: '10.2' }],
            allergens: [{ code: 'A' }],
            id: 'RRR3PRE',
            ingredients: ['wasser'],
            manufacturer: {
              brand: 'Coca-Cola Zero',
              city: 'Anderlecht',
              manufacturer: 'Coca-Cola Erfrischungsgetränke AG, Postfach 67 01 56, 10207 Berlin',
              origin: 'Deutschland',
              postalCode: '1070',
              streetAddress: 'Bergense Steenweg 1424',
            },
            nutritional: {
              alcohol: { unit: '%', value: 7.5 },
              caffeine: { unit: 'mg', value: 10 },
              calories: { unit: 'kcal', value: 42 },
              carbohydrate: { unit: 'mg', value: 22000 },
              energy: { unit: 'kJ', value: 175.5 },
              fat: { unit: 'mg', value: 16000 },
              fattyAcidTotal: { unit: 'mg', value: 100 },
              protein: { unit: 'mg', value: 4000.01 },
              salt: { unit: 'mg', value: 20 },
              sodium: { unit: 'mg', value: 10 },
              sugar: { unit: 'mg', value: 9100 },
            },
            storage: { stgInstruction: 'Example' },
            type: 'product',
          },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw==' } },
      },
    ],
  })
  .annotate({ identifier: 'PagedFoodSafetyResponse' })

export type PagedFoodSafetyResponse = Schema.Schema.Type<typeof PagedFoodSafetyResponseSchema>

export const PagedMenuDealGroupsResponseSchema = (() => {
  const M0 = PagedAfterOnlyCursorResponseSchema
  const M1 = Schema.Struct({
    dealGroups: Schema.optionalKey(
      Schema.Array(MenuDealGroupBaseSchema).annotate({
        description: "List of deal groups for the given menu item on the given restaurant's menu",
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        dealGroups: [
          { id: '23435309-1', name: 'Choose your base', numberOfChoices: 1 },
          { id: '23435309-2', name: 'Choose your halves', numberOfChoices: 2 },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .annotate({ identifier: 'PagedMenuDealGroupsResponse' })

export type PagedMenuDealGroupsResponse = Schema.Schema.Type<
  typeof PagedMenuDealGroupsResponseSchema
>

export const PagedMenuItemsResponseSchema = (() => {
  const M0 = PagedAfterOnlyCursorResponseSchema
  const M1 = Schema.Struct({
    items: Schema.optionalKey(
      Schema.Array(MenuItemBaseSchema).annotate({
        description: "List of menu items for a given restaurant's menu.",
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        items: [
          {
            description: '',
            id: '65143901',
            labels: [],
            name: 'Flat Bread and Dips (Pick any 2 Dips)',
            requireOtherProducts: false,
            type: 'menuItem',
          },
          {
            description: '',
            id: '8547130',
            labels: [],
            name: 'Margherita',
            requireOtherProducts: true,
            type: 'menuItem',
          },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .annotate({ identifier: 'PagedMenuItemsResponse' })

export type PagedMenuItemsResponse = Schema.Schema.Type<typeof PagedMenuItemsResponseSchema>

export const PagedMenuModifierGroupsResponseSchema = (() => {
  const M0 = PagedAfterOnlyCursorResponseSchema
  const M1 = Schema.Struct({
    modifierGroups: Schema.optionalKey(
      Schema.Array(MenuModifierGroupSchema).annotate({
        description:
          "List of modifier groups for the given menu item on the given restaurant's menu",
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        modifierGroups: [
          {
            id: '8547130-req-1',
            maxChoices: 1,
            minChoices: 1,
            modifiers: [
              {
                additionPrice: 0,
                id: '854500',
                maxChoices: 1,
                minChoices: 0,
                name: 'Classic Crust',
              },
              {
                additionPrice: 200,
                id: '854600',
                maxChoices: 1,
                minChoices: 0,
                name: 'Stuffed Crust',
              },
            ],
            name: 'Choose your crust',
          },
          {
            id: '8547130-opt-1',
            maxChoices: 10,
            minChoices: 0,
            modifiers: [
              {
                additionPrice: 50,
                id: '1000',
                maxChoices: 2,
                minChoices: 0,
                name: 'Mozzarella Cheese',
              },
              { additionPrice: 50, id: '1001', maxChoices: 1, minChoices: 0, name: 'Ham' },
              { additionPrice: 50, id: '1002', maxChoices: 1, minChoices: 0, name: 'Red Onion' },
              { additionPrice: 50, id: '1003', maxChoices: 1, minChoices: 0, name: 'Pepperoni' },
              { additionPrice: 50, id: '1004', maxChoices: 1, minChoices: 0, name: 'Olives' },
            ],
            name: 'Any extra toppings?',
          },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .annotate({ identifier: 'PagedMenuModifierGroupsResponse' })

export type PagedMenuModifierGroupsResponse = Schema.Schema.Type<
  typeof PagedMenuModifierGroupsResponseSchema
>

export const PagedVariationsResponseSchema = (() => {
  const M0 = PagedAfterOnlyCursorResponseSchema
  const M1 = Schema.Struct({
    variations: Schema.optionalKey(
      Schema.Array(VariationSchema).annotate({
        description: "List of variations for the given menu item on the given restaurant's menu",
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
        variations: [
          {
            availabilityIds: [
              '1-lunch-delivery',
              '2-lunch-collection',
              '3-dinner-delivery',
              '4-dinner-collection',
            ],
            basePrice: 500,
            dealGroupsIds: [],
            dealOnly: true,
            id: '8547121',
            kitchenNumber: '100',
            modifierGroupsIds: ['8547130-opt-1'],
            name: 'Half',
            type: 'variation',
          },
          {
            availabilityIds: [
              '1-lunch-delivery',
              '2-lunch-collection',
              '3-dinner-delivery',
              '4-dinner-collection',
            ],
            basePrice: 1000,
            dealGroupsIds: [],
            dealOnly: false,
            id: '8547130',
            kitchenNumber: '100',
            modifierGroupsIds: ['8547130-req-1', '8547130-opt-1'],
            name: '12 inch',
            type: 'variation',
          },
          {
            availabilityIds: [
              '1-lunch-delivery-weekday',
              '2-lunch-collection-weekday',
              '3-dinner-delivery-weekday',
              '4-dinner-collection-weekday',
            ],
            basePrice: 1200,
            dealGroupsIds: [],
            dealOnly: true,
            id: '8543123',
            kitchenNumber: '200',
            modifierGroupsIds: ['8547130-req-1', '8547130-opt-1'],
            name: '14 inch',
            type: 'variation',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'PagedVariationsResponse' })

export type PagedVariationsResponse = Schema.Schema.Type<typeof PagedVariationsResponseSchema>

export const PasswordResetFlowResponseSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: "The consumer's email address." }),
  ),
  globalUserId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Global identifier for consumer and tenant.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      { email: 'example@just-eat.com', globalUserId: '8It2lEaJjG82nJtxO00Iab0CoF0=' },
    ],
  })
  .annotate({ identifier: 'PasswordResetFlowResponse' })

export type PasswordResetFlowResponse = Schema.Schema.Type<typeof PasswordResetFlowResponseSchema>

export const RequestRestaurantSchema = Schema.Struct({
  menuId: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the restaurant's menu" }),
  ),
  restaurantId: Schema.String.annotate({ description: 'Id of the restaurant' }),
}).annotate({ identifier: 'RequestRestaurant' })

export type RequestRestaurant = Schema.Schema.Type<typeof RequestRestaurantSchema>

export const PredictiveSearchRequestSchema = Schema.Struct({
  location: Schema.optionalKey(Schema.String.annotate({ description: "User's location" })),
  restaurants: Schema.Array(RequestRestaurantSchema)
    .check(Schema.isMaxLength(2000), Schema.isUnique())
    .annotate({ description: 'Restaurants that can be included in the search' }),
  searchTerm: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: "User's search term - at least one character required" }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        location: 'BS1',
        restaurants: [{ restaurantId: '1234' }, { menuId: '678', restaurantId: '1235' }],
        searchTerm: 'Pizza',
      },
    ],
  })
  .annotate({ identifier: 'PredictiveSearchRequest' })

export type PredictiveSearchRequest = Schema.Schema.Type<typeof PredictiveSearchRequestSchema>

export const PredictiveSearchResponseItemSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals(['Restaurant', 'Cuisine', 'Dish']).annotate({
      description: 'Grouping to which term belongs',
    }),
  ),
  suggestedTerm: Schema.optionalKey(
    Schema.String.annotate({ description: 'Suggested search term' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ category: 'Restaurant', suggestedTerm: 'Pizza Palace' }] })
  .annotate({ identifier: 'PredictiveSearchResponseItem' })

export type PredictiveSearchResponseItem = Schema.Schema.Type<
  typeof PredictiveSearchResponseItemSchema
>

export const PredictiveSearchResponseSchema = Schema.Struct({
  suggestions: Schema.optionalKey(
    Schema.Array(PredictiveSearchResponseItemSchema)
      .check(Schema.isMaxLength(10))
      .annotate({ description: 'Ordered list of suggested term completions' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        suggestions: [
          { category: 'Restaurant', suggestedTerm: 'Pizza Palace' },
          { category: 'Cuisine', suggestedTerm: 'Pizza' },
          { category: 'Dish', suggestedTerm: 'Large Hawaiian' },
        ],
      },
    ],
  })
  .annotate({ identifier: 'PredictiveSearchResponse' })

export type PredictiveSearchResponse = Schema.Schema.Type<typeof PredictiveSearchResponseSchema>

export const ProductRecommendationsResponseSchema = Schema.Struct({
  recommendations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        confidence: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Gets or sets the confidence level of this recommendation (between 0 and 1).',
          }),
        ),
        imageUrl: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL of the image, if available, to display with the view',
          }),
        ),
        productId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Gets or sets the id of the product that is being recommended.',
          }),
        ),
      }).annotate({ description: 'Contains information for a single recommended product.' }),
    ).annotate({
      description: 'Gets or sets an array of products that are recommended for the source product.',
    }),
  ),
  renderWithView: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Gets or sets the name of the UI component that the client should use to display the recommendations,\r\nwhich is taken from the experiment data for the user.',
    }),
  ),
  restaurantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gets or sets the restaurant id' }),
  ),
})
  .annotate({ description: 'Contains all recommendations for a product.' })
  .annotate({ identifier: 'ProductRecommendationsResponse' })

export type ProductRecommendationsResponse = Schema.Schema.Type<
  typeof ProductRecommendationsResponseSchema
>

export const ProductWithOfflineStatusSchema = Schema.Struct({
  CategoryIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of Category IDs this product belongs to.',
    }),
  ),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Product description.' })),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Product identifier.' })),
  IsOffline: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if this Product is not available to purchase.' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Product name.' })),
  NextAvailableAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Time when product will be brought back online.' }),
  ),
  Price: Schema.optionalKey(
    Schema.Struct({
      CurrencyCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'The currency of this Price in ISO 4217 format.' }),
      ),
      Value: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The value of this Price in the minor unit of the currency.',
        }),
      ),
    }).annotate({ description: 'The price of this Product.' }),
  ),
})
  .annotate({
    description: 'Product.',
    jsonSchemaExamples: [
      {
        CategoryIds: ['1'],
        Description: '',
        Id: '111',
        IsOffline: false,
        Name: 'Coca-Cola 0.33L',
        NextAvailableAt: null,
        Price: { CurrencyCode: 'GBP', Value: 99 },
      },
    ],
  })
  .annotate({ identifier: 'ProductWithOfflineStatus' })

export type ProductWithOfflineStatus = Schema.Schema.Type<typeof ProductWithOfflineStatusSchema>

export const ProductsResponseSchema = Schema.Struct({
  Paging: Schema.optionalKey(
    Schema.Struct({
      Cursors: Schema.optionalKey(
        Schema.Struct({
          After: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached.',
            }),
          ),
        }).annotate({ description: 'Consists of cursors markers used in pagination.' }),
      ),
    }).annotate({ description: 'Consists of pagination information.' }),
  ),
  Products: Schema.optionalKey(
    Schema.Array(ProductWithOfflineStatusSchema).annotate({
      description: 'List of products for a given restaurant.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Paging: { Cursors: { After: 'NDMyNzQyODI3OTQw' } },
        Products: [
          {
            CategoryIds: ['1'],
            Description: '',
            Id: '111',
            IsOffline: false,
            Name: 'Coca-Cola 0.33L',
            NextAvailableAt: null,
            Price: { CurrencyCode: 'GBP', Value: 99 },
          },
          {
            CategoryIds: ['1'],
            Description: '',
            Id: '112',
            IsOffline: false,
            Name: 'Coca-Cola 1.5L',
            NextAvailableAt: null,
            Price: { CurrencyCode: 'GBP', Value: 199 },
          },
          {
            CategoryIds: ['2'],
            Description: '',
            Id: '222',
            IsOffline: true,
            Name: 'Chicken & Sweetcorn Soup',
            NextAvailableAt: '2019-11-23T11:00:00+01:00',
            Price: { CurrencyCode: 'GBP', Value: 299 },
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'ProductsResponse' })

export type ProductsResponse = Schema.Schema.Type<typeof ProductsResponseSchema>

export const PromotedPlacementActivePlacementSchema = Schema.Struct({
  availableActions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['adjustBudget', 'cancel', 'pause', 'resume', 'undoCancel']),
    ).annotate({ description: 'A list of the currently supported actions for this placement.' }),
  ),
  deliveryArea: Schema.String.annotate({
    description: 'The postcode or location that the placement applies to.',
  }),
  placementId: Schema.String.annotate({ description: 'The unique identifier of the placement.' }),
  purchaseDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The UTC date and time at which this placement was purchased.' }),
  status: Schema.Struct({
    budget: Schema.optionalKey(
      Schema.Struct({
        code: Schema.Literals(['budgetLow', 'budgetExhausted']).annotate({
          description: "The status code that describes this placement's current budget status.",
        }),
      }).annotate({ description: 'The budget status of this placement.' }),
    ),
    contract: Schema.optionalKey(
      Schema.Struct({
        cancellableAfterDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The UTC date and time after which this placement may be cancelled. Available if the status code is `inNonCancellablePeriod`.',
          }),
        ),
        code: Schema.Literals(['inNonCancellablePeriod', 'cancelled']).annotate({
          description: "The status code that describes this placement's contract status.",
        }),
        endDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The UTC date and time at which this placement will end. Available if the status code is "cancelled".',
          }),
        ),
      }).annotate({ description: "The status of this placement's contract." }),
    ),
    pause: Schema.optionalKey(
      Schema.Struct({
        code: Schema.Literal('paused').annotate({
          description: "The status code that describes this placement's pause status.",
        }),
        pauseDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The UTC date and time at which this placement was paused as a result of a manual action. Available if the status code is "paused".',
          }),
        ),
        resumeDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The UTC date and time at which this placement is scheduled to be resumed. Available if the status code is "paused" and a resume date was specified.',
          }),
        ),
      }).annotate({ description: 'The pause status of this placement.' }),
    ),
  }).annotate({
    description:
      "Contains status information for different aspects of this placement. 'normal' status is assumed if no additional status information is available.",
  }),
  weeklyBudget: Schema.Struct({
    maximumAllowable: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
    }),
    minimumAllowable: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
    }),
    recommended: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The recommended budget for this week so that the budget does not run out in the smallest unit of local currency (e.g., pence).',
    }),
    remaining: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The remaining budget for this week in the smallest unit of local currency (e.g., pence).',
    }),
    total: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total budget for this week in the smallest unit of local currency (e.g., pence).',
    }),
  }).annotate({ description: 'Contains information about the weekly budget for this placement.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        availableActions: ['adjustBudget', 'resume', 'cancel'],
        deliveryArea: 'NW6',
        placementId: '100005',
        purchaseDate: '2021-01-01T14:45:00Z',
        status: {
          pause: {
            code: 'paused',
            pauseDate: '2021-01-14T12:02:32Z',
            resumeDate: '2021-02-12T00:00:00Z',
          },
        },
        weeklyBudget: {
          maximumAllowable: 100000,
          minimumAllowable: 500,
          recommended: 13000,
          remaining: 5000,
          total: 13000,
        },
      },
    ],
  })
  .annotate({ identifier: 'PromotedPlacementActivePlacement' })

export type PromotedPlacementActivePlacement = Schema.Schema.Type<
  typeof PromotedPlacementActivePlacementSchema
>

export const PromotedPlacementActivePlacementsForRestaurantResponseSchema = Schema.Struct({
  contract: Schema.optionalKey(
    Schema.Struct({
      nonCancellablePeriodEndDate: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The UTC time after which the non-cancellable period ends for this restaurant. If not specified, this restaurant has week-by-week rolling contracts.',
        }),
      ),
    }).annotate({ description: 'Information about the contract for this restaurant.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
        }),
      ),
      effectiveDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The UTC time at which the request was processed for relative time calculations.',
        }),
      ),
    }).annotate({
      description: 'Additional metadata that may assist the rendering of the response.',
    }),
  ),
  placements: Schema.Array(PromotedPlacementActivePlacementSchema).annotate({
    description: 'List of promoted placements active for a given restaurant.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        metadata: { currency: 'GBP', effectiveDate: '2021-01-14T17:30:00Z' },
        placements: [
          {
            availableActions: ['adjustBudget', 'resume', 'cancel'],
            deliveryArea: 'NW6',
            placementId: '100001',
            purchaseDate: '2021-01-01T14:45:00Z',
            status: {
              pause: {
                code: 'paused',
                pauseDate: '2021-01-14T12:02:32Z',
                resumeDate: '2021-02-12T00:00:00Z',
              },
              placement: { code: 'cancelled', endDate: '2021-01-17T23:59:59Z' },
            },
            weeklyBudget: {
              maximumAllowable: 100000,
              minimumAllowable: 500,
              recommended: 13000,
              remaining: 5000,
              total: 13000,
            },
          },
          {
            availableActions: ['adjustBudget', 'pause', 'cancel'],
            deliveryArea: 'NW5',
            placementId: '100002',
            purchaseDate: '2021-01-01T14:47:34Z',
            status: { budget: { code: 'budgetLow' } },
            weeklyBudget: {
              maximumAllowable: 110000,
              minimumAllowable: 500,
              recommended: 14000,
              remaining: 210,
              total: 13000,
            },
          },
          {
            availableActions: ['adjustBudget', 'undoCancel'],
            deliveryArea: 'NW4',
            placementId: '100003',
            purchaseDate: '2021-01-01T14:51:12Z',
            status: { placement: { code: 'cancelled', endDate: '2021-01-17T23:59:59Z' } },
            weeklyBudget: {
              maximumAllowable: 100000,
              minimumAllowable: 500,
              recommended: 14000,
              remaining: 3200,
              total: 13000,
            },
          },
          {
            availableActions: ['adjustBudget', 'pause', 'cancel'],
            deliveryArea: 'NW3',
            placementId: '100004',
            purchaseDate: '2021-01-01T14:51:12Z',
            status: { budget: { code: 'budgetExhausted' } },
            weeklyBudget: {
              maximumAllowable: 100000,
              minimumAllowable: 500,
              recommended: 14000,
              remaining: 0,
              total: 13000,
            },
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'PromotedPlacementActivePlacementsForRestaurantResponse' })

export type PromotedPlacementActivePlacementsForRestaurantResponse = Schema.Schema.Type<
  typeof PromotedPlacementActivePlacementsForRestaurantResponseSchema
>

export const PromotedPlacementAvailablePlacementSchema = Schema.Struct({
  deliveryArea: Schema.String.annotate({
    description: 'The postcode or location that is available for starting a placement.',
  }),
  inAllowList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether this placement is in the allow list for self-service purchase by the restaurant partner.',
    }),
  ),
  weeklyBudget: Schema.Struct({
    maximumAllowable: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
    }),
    minimumAllowable: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
    }),
    recommended: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The recommended budget for this week so that the budget does not run out in the smallest unit of local currency (e.g., pence).',
    }),
  }).annotate({
    description:
      'Contains information about the required weekly budget for this placement location.',
  }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        deliveryArea: 'NW6',
        inAllowList: true,
        weeklyBudget: { maximumAllowable: 100000, minimumAllowable: 500, recommended: 13000 },
      },
    ],
  })
  .annotate({ identifier: 'PromotedPlacementAvailablePlacement' })

export type PromotedPlacementAvailablePlacement = Schema.Schema.Type<
  typeof PromotedPlacementAvailablePlacementSchema
>

export const PromotedPlacementAvailablePlacementsForRestaurantResponseSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
        }),
      ),
      effectiveDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The UTC time at which the request was processed for relative time calculations.',
        }),
      ),
      timeZone: Schema.optionalKey(
        Schema.String.annotate({
          description: "The restaurant's timezone in IANA format, e.g., Europe/London.",
        }),
      ),
    }).annotate({
      description: 'Additional metadata that may assist the rendering of the response.',
    }),
  ),
  placements: Schema.optionalKey(
    Schema.Array(PromotedPlacementAvailablePlacementSchema).annotate({
      description: 'List of promoted placements available for purchase for a given restaurant.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        metadata: { currency: 'GBP', effectiveDate: '2021-01-14T17:30:00Z' },
        placements: [
          {
            deliveryArea: 'NW6',
            weeklyBudget: {
              maximumAllowable: 100000,
              minimumAllowable: 500,
              minimumRecommended: 1000,
              recommended: 13000,
            },
          },
          {
            deliveryArea: 'NW5',
            weeklyBudget: {
              maximumAllowable: 100000,
              minimumAllowable: 500,
              minimumRecommended: 1000,
              recommended: 14000,
            },
          },
          {
            deliveryArea: 'NW4',
            weeklyBudget: {
              maximumAllowable: 100000,
              minimumAllowable: 500,
              minimumRecommended: 1000,
              recommended: 14000,
            },
          },
          {
            deliveryArea: 'NW3',
            weeklyBudget: {
              maximumAllowable: 100000,
              minimumAllowable: 500,
              minimumRecommended: 1000,
              recommended: 14000,
            },
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'PromotedPlacementAvailablePlacementsForRestaurantResponse' })

export type PromotedPlacementAvailablePlacementsForRestaurantResponse = Schema.Schema.Type<
  typeof PromotedPlacementAvailablePlacementsForRestaurantResponseSchema
>

export const PromotedPlacementCancelPlacementRequestSchema = Schema.Union([
  Schema.Struct({
    cancellationEffective: Schema.Literal('atEndOfWeek').annotate({
      description: 'When the cancellation should take effect.',
    }),
  }),
  Schema.Struct({
    cancellationEffective: Schema.Literal('atSpecifiedTime').annotate({
      description: 'When the cancellation should take effect.',
    }),
    cancellationTime: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The UTC time at which the cancellation should take effect.' }),
  }),
])
  .annotate({ jsonSchemaExamples: [{ cancellationEffective: 'atEndOfWeek' }] })
  .annotate({ identifier: 'PromotedPlacementCancelPlacementRequest' })

export type PromotedPlacementCancelPlacementRequest = Schema.Schema.Type<
  typeof PromotedPlacementCancelPlacementRequestSchema
>

export const PromotedPlacementCandidateRestaurantSchema = Schema.Struct({
  rank: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The relative rank of this candidate restaurant in relation to others in the response. A smaller number indicates that this restaurant should be shown closer to the beginning of the list.',
    }),
  ),
  restaurantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the candidate restaurant.' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ metadata: { key: 'value' }, rank: 1, restaurantId: '1234' }] })
  .annotate({ identifier: 'PromotedPlacementCandidateRestaurant' })

export type PromotedPlacementCandidateRestaurant = Schema.Schema.Type<
  typeof PromotedPlacementCandidateRestaurantSchema
>

export const PromotedPlacementCandidateRestaurantsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    candidateRestaurants: Schema.optionalKey(
      Schema.Array(PromotedPlacementCandidateRestaurantSchema).annotate({
        description: 'An array of candidate restaurants that are available for Promoted Placement.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Struct({
        availableFilteredPositions: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The number of Promoted Placement positions available in this location when displaying a filtered list of restaurants.',
          }),
        ),
        availableUnfilteredPositions: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The number of Promoted Placement positions available in this location when displaying the full list of restaurants.',
          }),
        ),
      }).annotate({
        description:
          'Contains additional metadata that may affect the rendering of Promoted Placement candidate restaurants.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['candidateRestaurants', 'metadata'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        candidateRestaurants: [
          { rank: 1, restaurantId: '1234' },
          { rank: 2, restaurantId: '4567' },
          { rank: 3, restaurantId: '3245' },
        ],
        metadata: { availableFilteredPositions: 2, availableUnfilteredPositions: 5 },
      },
    ],
  })
  .annotate({ identifier: 'PromotedPlacementCandidateRestaurantsResponse' })

export type PromotedPlacementCandidateRestaurantsResponse = Schema.Schema.Type<
  typeof PromotedPlacementCandidateRestaurantsResponseSchema
>

export const PromotedPlacementPlacementInsightsSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The currency used in the reports in ISO 4217 format, e.g., GBP, EUR or AUD.',
        }),
      ),
    }).annotate({
      description: 'Additional metadata that may assist the rendering of the response.',
    }),
  ),
  reports: Schema.Record(
    Schema.String,
    Schema.Struct({
      data: Schema.Struct({
        overall: Schema.optionalKey(
          Schema.Struct({
            menuViews: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The total number of menu views.',
            }),
            newCustomers: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The total number of new customers.',
            }),
            orderValue: Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The total order value in the smallest unit of local currency (e.g., pence).',
            }),
            orders: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The total number of orders.',
            }),
          }).annotate({ description: 'Total values for this period.' }),
        ),
        promotedPlacement: Schema.optionalKey(
          Schema.Struct({
            menuViews: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The total number of promoted menu views.',
            }),
            newCustomers: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The total number of new customers as a result of promoted placement.',
            }),
            orderValue: Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The total order value resulting from promoted placement orders in the smallest unit of local currency (e.g., pence).',
            }),
            orders: Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The total number of orders resulting from promoted placement menu views.',
            }),
            placementSpend: Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The total amount spent on promoted placement in the smallest unit of local currency (e.g., pence).',
            }),
          }).annotate({ description: 'Total values for promoted placement in this period.' }),
        ),
      }).annotate({ description: 'The placement insights data for this report period.' }),
      period: Schema.Struct({
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The UTC time at which this report was generated.' }),
        endDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'The end date of this report period.' }),
        startDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'The start date of this report period.' }),
      }).annotate({ description: 'Describes the time period for this report.' }),
    }).annotate({ description: 'A report for a given time period.' }),
  ).annotate({ description: 'Reports keyed by the name of specific time periods.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        metadata: { currency: 'GBP' },
        reports: {
          'last-28-days': {
            data: {
              overall: { menuViews: 1236, newCustomers: 198, orderValue: 1137241, orders: 660 },
              promotedPlacement: {
                menuViews: 922,
                newCustomers: 67,
                orderValue: 403212,
                orders: 250,
                placementSpend: 60630,
              },
            },
            period: {
              createdAt: '2021-01-22T08:06:14.278Z',
              endDate: '2021-01-21',
              startDate: '2020-12-25',
            },
          },
          'last-7-days': {
            data: {
              overall: { menuViews: 309, newCustomers: 50, orderValue: 315910, orders: 165 },
              promotedPlacement: {
                menuViews: 225,
                newCustomers: 17,
                orderValue: 96090,
                orders: 48,
                placementSpend: 14190,
              },
            },
            period: {
              createdAt: '2021-01-22T08:06:14.199Z',
              endDate: '2021-01-21',
              startDate: '2021-01-15',
            },
          },
        },
      },
    ],
  })
  .annotate({ identifier: 'PromotedPlacementPlacementInsights' })

export type PromotedPlacementPlacementInsights = Schema.Schema.Type<
  typeof PromotedPlacementPlacementInsightsSchema
>

export const PropertiesSchema = Schema.Struct({
  accuracyScore: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(80)))
    .annotate({ description: 'Just Eat Takeaway address accuracy score' }),
  geocodingProvider: Schema.optionalKey(
    Schema.String.annotate({ description: 'the geocoding provider' }),
  ),
  matchScore: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({ description: 'Just Eat Takeaway address match score' }),
})
  .annotate({
    description: 'Geometry information for consumers location',
    jsonSchemaExamples: [{ accuracyScore: 100, geocodingProvider: 'Google', matchScore: 100 }],
  })
  .annotate({ identifier: 'Properties' })

export type Properties = Schema.Schema.Type<typeof PropertiesSchema>

export const PushNotificationRegistrationUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    appType: Schema.optionalKey(AppTypeSchema.annotate({ description: 'Application type' })),
    pushNotificationToken: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Push notification token' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['appType', 'pushNotificationToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PushNotificationRegistrationUpdate' })

export type PushNotificationRegistrationUpdate = Schema.Schema.Type<
  typeof PushNotificationRegistrationUpdateSchema
>

export const PutProductBackOnTheMenuCommandSchema = Schema.StructWithRest(
  Schema.Struct({
    deletedBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Application which requested operation e.g. Orderpad, RestaurantApp',
      }),
    ),
    productIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of product Ids to be brought back online',
      }),
    ),
    requestedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Request date and time in ISO 8601 format' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['deletedBy', 'productIds', 'requestedAt'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PutProductBackOnTheMenuCommand' })

export type PutProductBackOnTheMenuCommand = Schema.Schema.Type<
  typeof PutProductBackOnTheMenuCommandSchema
>

export const RedeemCommandSchema = Schema.Struct({
  pin: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RedeemCommand' })

export type RedeemCommand = Schema.Schema.Type<typeof RedeemCommandSchema>

export const RedeemCommandResponseSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'RedeemCommandResponse' })

export type RedeemCommandResponse = Schema.Schema.Type<typeof RedeemCommandResponseSchema>

export const RedeemPaycodeCommandSchema = Schema.Struct({
  paycode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RedeemPaycodeCommand' })

export type RedeemPaycodeCommand = Schema.Schema.Type<typeof RedeemPaycodeCommandSchema>

export const RedeemPaycodeResponseSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'RedeemPaycodeResponse' })

export type RedeemPaycodeResponse = Schema.Schema.Type<typeof RedeemPaycodeResponseSchema>

export const RedeliverOrderResolutionSchema = Schema.Struct({
  NewDueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Updated due date for delivery of the order' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['DriverAtAddress', 'Repreparing']).annotate({
      description: 'The current status of the order',
    }),
  ),
}).annotate({ identifier: 'RedeliverOrderResolution' })

export type RedeliverOrderResolution = Schema.Schema.Type<typeof RedeliverOrderResolutionSchema>

export const RegistrationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    appType: Schema.optionalKey(AppTypeSchema.annotate({ description: 'Application type' })),
    password: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Password' }),
    ),
    pushNotificationId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The id used in push notification registration',
      }),
    ),
    username: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Username' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['appType', 'password', 'pushNotificationId', 'username'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RegistrationRequest' })

export type RegistrationRequest = Schema.Schema.Type<typeof RegistrationRequestSchema>

export const RegistrationResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    appType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Application type' }),
    ),
    restaurantId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The Id of the restaurant' }),
    ),
    token: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Created authentication token' }),
    ),
    userId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The Id of the user' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['appType', 'restaurantId', 'token', 'userId'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RegistrationResponse' })

export type RegistrationResponse = Schema.Schema.Type<typeof RegistrationResponseSchema>

export const ReplaceRestaurantMenuRequestSchema = Schema.Struct({
  fileKeys: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'path to the new menu file that Was uploaded to the certain AWS s3 bucket',
      }),
    ).annotate({
      description:
        'Array of paths to the new menu files that were uploaded to the certain AWS s3 bucket',
    }),
  ),
})
  .annotate({
    description: 'request containing links in s3 to new menu files',
    jsonSchemaExamples: [
      { fileKeys: ['3c81dq0k9bhj1bn_menu_1.pdf', '1rhj7qhr6fhjgbm_menu_2.pdf'] },
    ],
  })
  .annotate({ identifier: 'ReplaceRestaurantMenuRequest' })

export type ReplaceRestaurantMenuRequest = Schema.Schema.Type<
  typeof ReplaceRestaurantMenuRequestSchema
>

export const RestaurantCapabilitiesPaymentTypeItemSchema = Schema.Struct({
  cardTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['AMEX', 'DK', 'MASTERCARD', 'VISA', 'VISADK'])).annotate({
      description: 'List of card types (only applies to `Card` payment type)',
    }),
  ),
  maxOrderValueCents: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Max order value in smallest unit of relevant currency (only applies to `Cash` payment type)',
    }),
  ),
  paymentType: Schema.optionalKey(
    Schema.Literals(['ApplePay', 'Card', 'Cash', 'GooglePay', 'PayPal', 'VCO']).annotate({
      description: 'The payment type',
    }),
  ),
  selected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to indicate if the payment type has been selected',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token to be used with the payment type (only applies to `PayPal` payment type)',
    }),
  ),
  voucherAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to indicate if vouchers are available for the payment type',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      { cardTypes: ['VISA', 'MASTERCARD', 'AMEX'], paymentType: 'Card', selected: false },
    ],
  })
  .annotate({ identifier: 'RestaurantCapabilitiesPaymentTypeItem' })

export type RestaurantCapabilitiesPaymentTypeItem = Schema.Schema.Type<
  typeof RestaurantCapabilitiesPaymentTypeItemSchema
>

export const RestaurantCapabilitiesResponseSchema = Schema.Struct({
  availablePaymentTypes: Schema.optionalKey(
    Schema.Array(RestaurantCapabilitiesPaymentTypeItemSchema).annotate({
      description: 'List of available payment types',
    }),
  ),
  feeConfig: Schema.optionalKey(
    Schema.Struct({
      amountCents: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The fee amount in smallest unit of relevant currency',
        }),
      ),
    }).annotate({ description: 'Details of any additional fees' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        availablePaymentTypes: [
          { paymentType: 'ApplePay', selected: true, voucherAvailable: true },
          { paymentType: 'GooglePay', selected: false },
          { paymentType: 'PayPal', selected: false, token: 'token123' },
          { paymentType: 'VCO', selected: false },
          { maxOrderValueCents: 5000, paymentType: 'Cash', selected: false },
          { cardTypes: ['VISA', 'MASTERCARD', 'AMEX'], paymentType: 'Card', selected: false },
        ],
        feeConfig: { amountCents: 1000 },
      },
    ],
  })
  .annotate({ identifier: 'RestaurantCapabilitiesResponse' })

export type RestaurantCapabilitiesResponse = Schema.Schema.Type<
  typeof RestaurantCapabilitiesResponseSchema
>

export const RestaurantCommentsOnReviewSchema = Schema.Struct({
  restaurantComments: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Restaurant comments in response on the customer review',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [{ restaurantComments: 'Thank you very much for positive feedback' }],
  })
  .annotate({ identifier: 'RestaurantCommentsOnReview' })

export type RestaurantCommentsOnReview = Schema.Schema.Type<typeof RestaurantCommentsOnReviewSchema>

export const RestaurantFinanceDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    paymentMode: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['CardOnly', 'CardAndCash'])).annotate({
        description: 'Current payment mode',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['paymentMode'].includes(key))),
  )
  .annotate({ identifier: 'RestaurantFinanceDetails' })

export type RestaurantFinanceDetails = Schema.Schema.Type<typeof RestaurantFinanceDetailsSchema>

export const RestaurantSupportDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    phoneNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Phone number of the restaurant' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['phoneNumber'].includes(key))),
  )
  .annotate({ identifier: 'RestaurantSupportDetails' })

export type RestaurantSupportDetails = Schema.Schema.Type<typeof RestaurantSupportDetailsSchema>

export const RestaurantTempOfflineSchema = Schema.StructWithRest(
  Schema.Struct({
    categories: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of current temp offline categories',
      }),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'CancellationOutsideWindow',
          'Unset',
          'TempOffline',
          'ClosedToday',
          'ClosedDueTo',
          'OnVacationOpens',
          'OnVacationClosed',
          'None',
          'ClosedDueToEvent',
          'ClosedDueToEmergency',
          'FailedJctConnection',
          'NoTrOverride',
          'IgnoredOrders',
          'ClosedByTempOfflineTool',
        ]),
      ).annotate({ description: 'Temp offline type' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['categories', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RestaurantTempOffline' })

export type RestaurantTempOffline = Schema.Schema.Type<typeof RestaurantTempOfflineSchema>

export const RestaurantConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    addressCity: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Address city' }),
    ),
    addressLine1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Address line 1' }),
    ),
    brandName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of the brand this restaurant belongs to',
      }),
    ),
    financeDetails: Schema.optionalKey(
      RestaurantFinanceDetailsSchema.annotate({ description: 'Restaurant finance details' }),
    ),
    geoLocation: Schema.optionalKey(
      GeoLocationSchema.annotate({ description: 'Geo location details' }),
    ),
    isDmsEnabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is DMS enabled' })),
    isFlypayEposEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is Flypay enabled' }),
    ),
    isRdsRestaurant: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Is it RDS restaurant' }),
    ),
    logoUrl: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Logo URL' })),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Name of the restaurant' }),
    ),
    phoneNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Phone number' }),
    ),
    postalCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Post code of the restaurant' }),
    ),
    supportDetails: Schema.optionalKey(
      RestaurantSupportDetailsSchema.annotate({ description: 'Restaurant support details' }),
    ),
    tempOffline: Schema.optionalKey(
      RestaurantTempOfflineSchema.annotate({ description: 'Details of temp offline' }),
    ),
    website: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Web site address of the restaurant' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'addressCity',
          'addressLine1',
          'brandName',
          'financeDetails',
          'geoLocation',
          'isDmsEnabled',
          'isFlypayEposEnabled',
          'isRdsRestaurant',
          'logoUrl',
          'name',
          'phoneNumber',
          'postalCode',
          'supportDetails',
          'tempOffline',
          'website',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RestaurantConfiguration' })

export type RestaurantConfiguration = Schema.Schema.Type<typeof RestaurantConfigurationSchema>

export const RestaurantDeliveryFeesSchema = Schema.Struct({
  bands: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        fee: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The delivery fee, in the smallest unit of local currency (e.g. pence).',
          }),
        ),
        minimumAmount: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The minimum order value (excluding fees) when this fee band applies. The fee with the highest `minimumAmount` that is less than or equal to order value applies. This is in the smallest unit of local currency (e.g. pence).',
          }),
        ),
      }),
    ).annotate({ description: 'Collection of delivery fee bands' }),
  ),
  minimumOrderValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum order value (excluding fees) required, in the smallest unit of local currency (e.g. pence).',
    }),
  ),
  restaurantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier of the restaurant' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        bands: [
          { fee: 250, minimumAmount: 1000 },
          { fee: 0, minimumAmount: 2000 },
        ],
        minimumOrderValue: 1000,
        restaurantId: '5678',
      },
    ],
  })
  .annotate({ identifier: 'RestaurantDeliveryFees' })

export type RestaurantDeliveryFees = Schema.Schema.Type<typeof RestaurantDeliveryFeesSchema>

export const RestaurantDetailsLocationPositionSchema = Schema.Struct({
  coordinates: Schema.optionalKey(
    Schema.Array(Schema.Number)
      .check(Schema.isBetweenLength(2, 2))
      .annotate({ description: 'longitude and latitude' }),
  ),
  type: Schema.optionalKey(Schema.Literal('Point').annotate({ description: 'type of primitive' })),
})
  .annotate({ description: 'Geoposition of the restaurant in GeoJSON format' })
  .annotate({ identifier: 'RestaurantDetailsLocationPosition' })

export type RestaurantDetailsLocationPosition = Schema.Schema.Type<
  typeof RestaurantDetailsLocationPositionSchema
>

export const RestaurantDetailsLocationSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the restaurant' })),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'Country of the restaurant' })),
  geoPosition: Schema.optionalKey(
    RestaurantDetailsLocationPositionSchema.annotate({
      description: 'Geoposition of the restaurant',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Post code of the restaurant' }),
  ),
  region: Schema.optionalKey(Schema.String.annotate({ description: 'Region of the restaurant' })),
  streetAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Street address of the restaurant' }),
  ),
})
  .annotate({ description: 'Location of the restaurant' })
  .annotate({ identifier: 'RestaurantDetailsLocation' })

export type RestaurantDetailsLocation = Schema.Schema.Type<typeof RestaurantDetailsLocationSchema>

export const RestaurantDetailsResponseSchema = Schema.Struct({
  allergenInformation: Schema.optionalKey(
    Schema.Struct({
      phoneNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Phone number to contact restaurant about allergens',
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ description: 'Page with information about allergens' }),
      ),
    }).annotate({ description: 'Allergen details of the restaurant' }),
  ),
  contactOptions: Schema.optionalKey(
    Schema.Struct({
      emails: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            email: Schema.optionalKey(Schema.String.annotate({ description: 'Email contact' })),
            usedFor: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['Default', 'Invoice']).annotate({
                  description: 'Array containing labels specifying email',
                }),
              )
                .check(Schema.isMaxLength(3))
                .annotate({ description: 'Type of email contacts' }),
            ),
          }).annotate({ description: 'An item in emails array containing an email with label' }),
        ).annotate({ description: 'Array containing an email with label items' }),
      ),
      phoneNumbers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            phoneNumber: Schema.optionalKey(
              Schema.String.annotate({ description: 'Phone number' }),
            ),
            usedFor: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['Default', 'Owner', 'Alternative']).annotate({
                  description: 'Array containing labels specifying phone number',
                }),
              )
                .check(Schema.isMaxLength(3))
                .annotate({ description: 'Type of phone number contacts' }),
            ),
          }).annotate({ description: 'An item in emails array containing an email with label' }),
        )
          .check(Schema.isMaxLength(3))
          .annotate({ description: 'Array containing a phone number with label items' }),
      ),
    }).annotate({ description: 'Contact details of the restaurant' }),
  ),
  cuisines: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Cuisine name' })).annotate({
      description: 'Array of cuisines of restaurant',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier at tenant level for a given restaurant',
    }),
  ),
  legalInformation: Schema.optionalKey(
    Schema.Struct({
      companyNumber: Schema.optionalKey(
        Schema.String.annotate({ description: 'Company number of the restaurant' }),
      ),
      registeredName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Legal company name of the restaurant' }),
      ),
    }).annotate({ description: 'Legal information of the restaurant' }),
  ),
  location: Schema.optionalKey(
    RestaurantDetailsLocationSchema.annotate({ description: 'Location of the restaurant' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the restaurant.' })),
})
  .annotate({
    description: 'response containing details of the restaurant',
    jsonSchemaExamples: [
      {
        allergenInformation: { phoneNumber: '+44 7911 123456', url: 'http://test.com' },
        contactOptions: {
          emails: [{ email: 'test@mcdonalds.com' }, { usedFor: ['Invoice', 'Default'] }],
          phoneNumbers: [
            { phoneNumber: '+44 7911 123456' },
            { usedFor: ['Default', 'Owner', 'Alternative'] },
          ],
        },
        cuisines: ['Italian', 'American'],
        id: '108308',
        legalInformation: { companyNumber: '12345', registeredName: "Mc Donald's" },
        location: {
          city: 'London',
          country: 'United Kingdom',
          geoPosition: { coordinates: [51.509865, -0.118092], type: 'Point' },
          postalCode: 'EC4M 7RF',
          region: 'Farringdon',
          streetAddress: 'Fleet Place House, Fleet Place',
        },
        name: "McDonald's Test",
      },
    ],
  })
  .annotate({ identifier: 'RestaurantDetailsResponse' })

export type RestaurantDetailsResponse = Schema.Schema.Type<typeof RestaurantDetailsResponseSchema>

export const RestaurantETAsSchema = Schema.Array(
  Schema.Struct({
    etaAtRestaurant: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Your best estimation in minutes' }),
    ),
    restaurantId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the restaurant.' }),
    ),
  }).annotate({ jsonSchemaExamples: [{ etaAtRestaurant: 1, restaurantId: '1' }] }),
).annotate({ identifier: 'RestaurantETAs' })

export type RestaurantETAs = Schema.Schema.Type<typeof RestaurantETAsSchema>

export const RestaurantErrorResponseSchema = Schema.Struct({
  errorCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
    }),
  ),
  errorId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A value that helps identify this response back to logs, so we can easily find this specific fault',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specific details about the error that may assist the you in resolving the issue',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Http response status code' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date-time when this request was processed' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        errorCode: 'InvalidCountryCode',
        errorId: '6947c692-ca24-434d-8166-d4d54ef8d74e',
        message: "The country code 'zzz' is not supported.",
        requestId: '8000324e-0000-f400-b63f-84710c7967bb',
        statusCode: '400',
        timestamp: '2019-10-02T12:34:53.1214447+00:00',
      },
    ],
  })
  .annotate({ identifier: 'RestaurantErrorResponse' })

export type RestaurantErrorResponse = Schema.Schema.Type<typeof RestaurantErrorResponseSchema>

export const RestaurantFeesSchema = Schema.Struct({
  bagFee: Schema.optionalKey(
    FeeSchema.annotate({
      description: 'A fee applied for bags used for delivery and collection orders',
    }),
  ),
})
  .annotate({
    description: 'An object encapsulating all possible fees which a restaurant can apply to itself',
    jsonSchemaExamples: [
      {
        bagFee: {
          description: 'A charge for bags in delivery',
          serviceTypes: {
            collection: { amount: 5 },
            default: { amount: 0 },
            delivery: { amount: 10 },
          },
        },
      },
    ],
  })
  .annotate({ identifier: 'RestaurantFees' })

export type RestaurantFees = Schema.Schema.Type<typeof RestaurantFeesSchema>

export const RestaurantInvoiceDownloadInformationSchema = Schema.Struct({
  downloadUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to download invoice content' }),
  ),
  expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time when the download URL expires and becomes invalid to download invoice content',
    }),
  ),
})
  .annotate({
    description: 'An information to download invoice content',
    jsonSchemaExamples: [
      {
        downloadUrl:
          'https://invoicesbucket.s3.eu-west-1.amazonaws.com/123456.html?X-Amz-Expires=60&x-amz-security-token=qw12qw12&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ABABABABAB/20201007/eu-west-1/s3/aws4_request&X-Amz-Date=20201007T162255Z&X-Amz-SignedHeaders=host;x-amz-security-token&X-Amz-Signature=34rt34rt',
        expires: '2020-10-07T16:23:55.000Z',
      },
    ],
  })
  .annotate({ identifier: 'RestaurantInvoiceDownloadInformation' })

export type RestaurantInvoiceDownloadInformation = Schema.Schema.Type<
  typeof RestaurantInvoiceDownloadInformationSchema
>

export const RestaurantInvoiceSummarySchema = Schema.Struct({
  accountBalance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Restaurant account balance at the end of the invoice period in smallest unit of relevant currency',
    }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The invoice created date' }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ISO-4217 currency code associated with the invoice',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The end date of the invoice period' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the invoice' })),
  invoiceAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Invoice amount for the invoice period in smallest unit of relevant currency',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The start date of the invoice period' }),
  ),
})
  .annotate({ description: 'An invoice summary for the invoice period' })
  .annotate({ identifier: 'RestaurantInvoiceSummary' })

export type RestaurantInvoiceSummary = Schema.Schema.Type<typeof RestaurantInvoiceSummarySchema>

export const RestaurantInvoicesSchema = Schema.Struct({
  invoices: Schema.optionalKey(
    Schema.Array(RestaurantInvoiceSummarySchema).annotate({
      description: 'List of restaurant invoice summaries',
    }),
  ),
  paging: Schema.optionalKey(
    Schema.Struct({
      cursors: Schema.optionalKey(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached',
            }),
          ),
        }).annotate({ description: 'Consists of cursor markers used in pagination' }),
      ),
    }).annotate({ description: 'Consists of pagination information' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        invoices: [
          {
            accountBalance: 123540,
            createdDate: '2020-09-29T09:26:09.930Z',
            currencyCode: 'GBP',
            endDate: '2020-09-27',
            id: 'i9999999',
            invoiceAmount: 5421,
            startDate: '2020-09-21',
          },
          {
            accountBalance: 167980,
            createdDate: '2020-09-22T11:00:32.800Z',
            currencyCode: 'GBP',
            endDate: '2020-09-20',
            id: 'i8888888',
            invoiceAmount: 6798,
            startDate: '2020-09-14',
          },
        ],
        paging: { cursors: { after: 'fewyNzQyOGI3OHYt' } },
      },
    ],
  })
  .annotate({ identifier: 'RestaurantInvoices' })

export type RestaurantInvoices = Schema.Schema.Type<typeof RestaurantInvoicesSchema>

export const RestaurantOfflineStatusSchema = Schema.Struct({
  AllowRestaurantOverride: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether a restaurant should be allowed to reverse this offline status change through calls to the Restaurant Events endpoints.',
    }),
  ),
  IsOffline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Represents the current offline status of the restaurant.',
    }),
  ),
  RestaurantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the restaurant that has their offline status changed.',
    }),
  ),
  Tenant: Schema.optionalKey(
    Schema.Literals(['au', 'dk', 'es', 'ie', 'it', 'no', 'uk', 'nz']).annotate({
      description: 'The two letter country code for the market in which the restaurant operates.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      { AllowRestaurantOverride: false, IsOffline: true, RestaurantId: '123456', Tenant: 'uk' },
    ],
  })
  .annotate({ identifier: 'RestaurantOfflineStatus' })

export type RestaurantOfflineStatus = Schema.Schema.Type<typeof RestaurantOfflineStatusSchema>

export const RestaurantOrderAppliedDiscountSchema = Schema.Struct({
  discountAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The discount value in smallest unit of relevant currency',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['Percent', 'FirstTimeCustomer', 'StampCard']).annotate({
      description: 'The type of discount',
    }),
  ),
})
  .annotate({ description: 'A discount item in an order' })
  .annotate({ identifier: 'RestaurantOrderAppliedDiscount' })

export type RestaurantOrderAppliedDiscount = Schema.Schema.Type<
  typeof RestaurantOrderAppliedDiscountSchema
>

export const RestaurantOrderCustomerInfoSchema = Schema.Struct({
  deliveryAddress: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(Schema.String.annotate({ description: 'The address line' })),
    ).annotate({ description: 'The delivery address of the order' }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The customer name' }),
  ),
})
  .annotate({ description: 'Information about a customer' })
  .annotate({ identifier: 'RestaurantOrderCustomerInfo' })

export type RestaurantOrderCustomerInfo = Schema.Schema.Type<
  typeof RestaurantOrderCustomerInfoSchema
>

type RestaurantOrderItemType = {
  description?: string
  itemId?: string
  itemType?: 'Product' | 'MealPart' | 'Accessory'
  name?: string
  quantity?: number
  subItems?: readonly RestaurantOrderItemType[]
  synonym?: string
  unitPrice?: number
}

export const RestaurantOrderItemSchema: Schema.Codec<RestaurantOrderItemType, unknown> =
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description for the item' }),
    ),
    itemId: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the item' })),
    itemType: Schema.optionalKey(
      Schema.Literals(['Product', 'MealPart', 'Accessory']).annotate({
        description: 'The type of item',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the item' })),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The quantity of the item' }),
    ),
    subItems: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => RestaurantOrderItemSchema)).annotate({
        description: 'The sub items of item, such as meal parts of the meal or accessories',
      }),
    ),
    synonym: Schema.optionalKey(Schema.String.annotate({ description: 'The synonym of the item' })),
    unitPrice: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The unit price for the item' }),
    ),
  })
    .annotate({ description: 'An item in an order' })
    .annotate({ identifier: 'RestaurantOrderItem' })

export type RestaurantOrderItem = Schema.Schema.Type<typeof RestaurantOrderItemSchema>

export const RestaurantOrderPriceBreakdownSchema = Schema.Struct({
  accountCredits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount of account credit(s) applied to the order',
    }),
  ),
  discounts: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total amount of discount(s) applied to the order' }),
  ),
  fees: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total amount of fees applied to the order' }),
  ),
  items: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total amount of order items' }),
  ),
  vouchers: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total amount of voucher(s) applied to the order' }),
  ),
})
  .annotate({
    description: 'The order price breakdown (all amounts in smallest unit of relevant currency)',
  })
  .annotate({ identifier: 'RestaurantOrderPriceBreakdown' })

export type RestaurantOrderPriceBreakdown = Schema.Schema.Type<
  typeof RestaurantOrderPriceBreakdownSchema
>

export const RestaurantOrderPaymentInfoSchema = Schema.Struct({
  fees: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'The type of fee, such as delivery or card' }),
        ),
        value: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The fee value in smallest unit of relevant currency',
          }),
        ),
      }),
    ).annotate({ description: 'The fees applied to the order' }),
  ),
  paidDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time the order was paid for, if known' }),
  ),
  paymentLines: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        fee: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The payment fee in smallest unit of relevant currency',
          }),
        ),
        paymentMethod: Schema.optionalKey(
          Schema.String.annotate({ description: 'The payment method, such as cash or card' }),
        ),
        value: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The payment value in smallest unit of relevant currency',
          }),
        ),
      }).annotate({ description: 'An individual payment line' }),
    ).annotate({ description: 'The payment lines' }),
  ),
})
  .annotate({ description: 'Information about a payment' })
  .annotate({ identifier: 'RestaurantOrderPaymentInfo' })

export type RestaurantOrderPaymentInfo = Schema.Schema.Type<typeof RestaurantOrderPaymentInfoSchema>

export const RestaurantOrderDetailsSchema = Schema.Struct({
  appliedDiscounts: Schema.optionalKey(
    Schema.Array(RestaurantOrderAppliedDiscountSchema).annotate({
      description: 'List of restaurant applied discounts',
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ISO-4217 currency code associated with the all prices and money amounts in order details',
    }),
  ),
  customerInfo: Schema.optionalKey(
    RestaurantOrderCustomerInfoSchema.annotate({ description: 'Information about a customer' }),
  ),
  deliveryPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The order delivery price in smallest unit of relevant currency',
    }),
  ),
  dueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The due date of the order' }),
  ),
  friendlyId: Schema.optionalKey(Schema.String.annotate({ description: 'The friendly order Id' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the order' })),
  orderItems: Schema.optionalKey(
    Schema.Array(RestaurantOrderItemSchema).annotate({
      description: 'List of restaurant order items',
    }),
  ),
  orderNote: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The customer note to the order' }),
  ),
  orderPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The order price in smallest unit of relevant currency',
    }),
  ),
  orderPriceBreakdown: Schema.optionalKey(
    RestaurantOrderPriceBreakdownSchema.annotate({
      description: 'The order price breakdown (all amounts in smallest unit of relevant currency)',
    }),
  ),
  orderStatus: Schema.optionalKey(
    Schema.Literals(['Completed', 'Cancelled']).annotate({
      description: 'Status of completed order',
    }),
  ),
  paymentInfo: Schema.optionalKey(
    RestaurantOrderPaymentInfoSchema.annotate({ description: 'Information about a payment' }),
  ),
  paymentType: Schema.optionalKey(
    Schema.Literals(['Card', 'Cash']).annotate({ description: 'The payment type (cash or card)' }),
  ),
  placedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The order placed date' }),
  ),
  previousRestaurantOrderCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The customer's previous total number of orders made to this restaurant",
    }),
  ),
  previousTotalOrderCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The customer's previous total number of orders made to all restaurants",
    }),
  ),
  promptAsap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The flag that shows whether the customer awaits an order as soon as possible',
    }),
  ),
  serviceType: Schema.optionalKey(
    Schema.Literals(['Delivery', 'Collection', 'DineIn']).annotate({
      description: 'Type of service (collection, delivery or dine-in)',
    }),
  ),
  statusReason: Schema.optionalKey(
    Schema.Literals([
      'TooFar',
      'FakeDelivered',
      'FakeNotDelivered',
      'FaxNotReceived',
      'IncorrectOrder',
      'NoAnswerFromRestaurant',
      'MissedByRestaurant',
      'FakeNotCollected',
      'RestaurantCannotDeliver',
      'RejectedByRestaurant',
      'NewTimeRejected',
      'SystemError',
      'RestaurantIsBusy',
      'TestOrder',
    ]).annotate({ description: "The reason for the order's status, if known" }),
  ),
  transactionReference: Schema.optionalKey(
    Schema.String.annotate({ description: 'The payment transaction reference, if known' }),
  ),
})
  .annotate({
    description: 'An order details',
    jsonSchemaExamples: [
      {
        appliedDiscounts: [{ discountAmount: 2550, type: 'StampCard' }],
        currencyCode: 'GBP',
        customerInfo: {
          deliveryAddress: ['13 Moon road', 'Mars', 'BS5 1KG', 'Bristol'],
          name: 'Simon Moon',
        },
        deliveryPrice: 200,
        dueDate: '2020-01-01T10:15:00.000Z',
        friendlyId: 821367535,
        id: 'rtvtgo0wwugmiiikdpzvsg',
        orderItems: [
          {
            description: 'one pizza and one drink from choices',
            itemId: 'p1',
            itemType: 'Product',
            name: 'Pizza and drink',
            quantity: 1,
            subItems: [
              {
                description: 'classic pizza Margherita',
                itemId: 'mp1',
                itemType: 'MealPart',
                name: 'Margherita',
                quantity: 1,
                subItems: [],
                synonym: 'Medium',
                unitPrice: 0,
              },
              {
                description: '',
                itemId: 'mp2',
                itemType: 'MealPart',
                name: 'Coca-Cola',
                quantity: 1,
                subItems: [],
                synonym: '1L',
                unitPrice: 0,
              },
              {
                itemId: 'a1',
                itemType: 'Accessory',
                name: 'Double Cheese',
                quantity: 1,
                subItems: [],
                synonym: '',
                unitPrice: 100,
              },
            ],
            synonym: 'Medium',
            unitPrice: 999,
          },
          {
            description:
              'Romaine lettuce, croutons, Parmesan cheese, lemon juice, olive oil, egg, Worcestershire sauce, anchovies, Dijon mustard, black pepper',
            itemId: 'p2',
            itemType: 'Product',
            name: 'Cesar Salad',
            quantity: 2,
            subItems: [],
            synonym: '',
            unitPrice: 533,
          },
        ],
        orderNote: 'Contact-free delivery',
        orderPrice: 2099,
        orderPriceBreakdown: {
          accountCredits: 500,
          discounts: 207,
          fees: 250,
          items: 2066,
          vouchers: 0,
        },
        orderStatus: 'Cancelled',
        paymentInfo: {
          fees: [
            { type: 'Card', value: 50 },
            { type: 'Delivery', value: 200 },
          ],
          paidDate: '2020-01-01T09:31:00.000Z',
          paymentLines: [
            { fee: 0, paymentMethod: 'AccountCredit', value: 500 },
            { fee: 50, paymentMethod: 'Card', value: 1549 },
          ],
        },
        paymentType: 'Card',
        placedDate: '2020-01-01T09:30:00.000Z',
        previousJustEatOrderCount: 3,
        previousRestaurantOrderCount: 1,
        promptAsap: false,
        serviceType: 'Delivery',
        statusReason: 'RejectedByRestaurant',
        transactionReference: 123334567667989,
      },
    ],
  })
  .annotate({ identifier: 'RestaurantOrderDetails' })

export type RestaurantOrderDetails = Schema.Schema.Type<typeof RestaurantOrderDetailsSchema>

export const RestaurantOrderSummarySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ISO-4217 currency code associated with the order price',
    }),
  ),
  deliveryPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The order delivery price in smallest unit of relevant currency',
    }),
  ),
  friendlyId: Schema.optionalKey(Schema.String.annotate({ description: 'The friendly order Id' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the order' })),
  orderPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The order price in smallest unit of relevant currency',
    }),
  ),
  orderStatus: Schema.optionalKey(
    Schema.Literals(['Completed', 'Cancelled']).annotate({
      description: 'Status of completed order',
    }),
  ),
  paymentType: Schema.optionalKey(
    Schema.Literals(['Card', 'Cash']).annotate({ description: 'The payment type (cash or card)' }),
  ),
  placedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The order placed date' }),
  ),
  serviceType: Schema.optionalKey(
    Schema.Literals(['Collection', 'Delivery', 'DineIn']).annotate({
      description: 'Type of service (collection, delivery or dine-in)',
    }),
  ),
})
  .annotate({ description: 'An order summary' })
  .annotate({ identifier: 'RestaurantOrderSummary' })

export type RestaurantOrderSummary = Schema.Schema.Type<typeof RestaurantOrderSummarySchema>

export const RestaurantOrderHistorySchema = Schema.Struct({
  orders: Schema.optionalKey(
    Schema.Array(RestaurantOrderSummarySchema).annotate({
      description: 'List of restaurant order summaries',
    }),
  ),
  paging: Schema.optionalKey(
    Schema.Struct({
      cursors: Schema.optionalKey(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached',
            }),
          ),
        }).annotate({ description: 'Consists of cursors markers used in pagination' }),
      ),
    }).annotate({ description: 'Consists of pagination information' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        orders: [
          {
            currencyCode: 'GBP',
            deliveryPrice: 200,
            friendlyId: '821367535',
            id: 'rtvtgo0wwugmiiikdpzvsg',
            orderPrice: 2099,
            orderStatus: 'Completed',
            paymentType: 'Card',
            placedDate: '2020-01-01T09:30:00.000Z',
            serviceType: 'Delivery',
          },
          {
            currencyCode: 'GBP',
            deliveryPrice: 0,
            friendlyId: '829022736',
            id: 'uerbbymdfkxdecduuerbby',
            orderPrice: 99900,
            orderStatus: 'Cancelled',
            paymentType: 'Cash',
            placedDate: '2020-01-02T19:20:00.000Z',
            serviceType: 'Collection',
          },
          {
            currencyCode: 'GBP',
            deliveryPrice: 0,
            friendlyId: '829022737',
            id: 'dfssd3efsferr4rgfdgf',
            orderPrice: 54400,
            orderStatus: 'Completed',
            paymentType: 'Cash',
            placedDate: '2020-01-02T20:45:00.000Z',
            serviceType: 'DineIn',
          },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  })
  .annotate({ identifier: 'RestaurantOrderHistory' })

export type RestaurantOrderHistory = Schema.Schema.Type<typeof RestaurantOrderHistorySchema>

export const RestaurantOrderSummariesSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of all orders for date range',
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ISO-4217 currency code associated with the total values',
    }),
  ),
  totalCardOrderValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total value of card orders for date range' }),
  ),
  totalCashOrderValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total value of cash orders for date range' }),
  ),
  totalCollectionOrderValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total value of collection orders for date range' }),
  ),
  totalDeliveryOrderValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total value of delivery orders for date range' }),
  ),
  totalDeliveryPriceValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total delivery price value for date range' }),
  ),
  totalDineInOrderValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total value of dine-in orders for date range' }),
  ),
  totalOrderValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total value of all orders for date range' }),
  ),
})
  .annotate({
    description:
      'An orders summary for date range (all total values in smallest unit of relevant currency)',
    jsonSchemaExamples: [
      {
        count: 27,
        currencyCode: 'GBP',
        totalCardOrderValue: 92059,
        totalCashOrderValue: 7934,
        totalCollectionOrderValue: 22241,
        totalDeliveryOrderValue: 66621,
        totalDeliveryPriceValue: 70,
        totalDineInOrderValue: 11131,
        totalOrderValue: 99993,
      },
    ],
  })
  .annotate({ identifier: 'RestaurantOrderSummaries' })

export type RestaurantOrderSummaries = Schema.Schema.Type<typeof RestaurantOrderSummariesSchema>

export const RestaurantPromotedPlacementInfoSchema = Schema.Struct({
  defaultPromoted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should be promoted by default' }),
  ),
  restaurantId: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the restaurant' })),
})
  .annotate({ jsonSchemaExamples: [{ defaultPromoted: true, restaurantId: '84335' }] })
  .annotate({ identifier: 'RestaurantPromotedPlacementInfo' })

export type RestaurantPromotedPlacementInfo = Schema.Schema.Type<
  typeof RestaurantPromotedPlacementInfoSchema
>

export const RestaurantReviewsSchema = Schema.Struct({
  reviews: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        approvedRestaurantComments: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Any comments left by the restaurant in response to the review approved by a moderator',
          }),
        ),
        customerComments: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Any comments left by the customer in their review',
          }),
        ),
        customerName: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The (first) name of the customer who left the review',
          }),
        ),
        friendlyOrderId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The friendly order Id the review is associated with',
          }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the review' })),
        rateDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time on which the order was made' }),
        ),
        ratingAverage: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The average score left by the customer' }),
        ),
        restaurantComments: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Any comments left by the restaurant in response to the review',
          }),
        ),
      }),
    ).annotate({ description: 'List of restaurant reviews' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        reviews: [
          {
            approvedRestaurantComments: 'Thank you very much for positive feedback',
            customerComments: 'Extremely good food and service',
            customerName: 'Steve',
            friendlyOrderId: '123456789',
            id: 'uimpewidbrjyxcweiqtoe',
            rateDate: '2020-10-18T17:42:38.000Z',
            ratingAverage: 5.66,
            restaurantComments: 'Thank u very much for positive feedback',
          },
          {
            approvedRestaurantComments: 'We are sorry',
            customerComments: 'Coffee poured all over my food',
            customerName: 'Lucy',
            friendlyOrderId: '123456790',
            id: 'tytyhjdbrhgjfxcweigfht',
            rateDate: '2020-10-19T18:00:45.000Z',
            ratingAverage: 2.33,
            restaurantComments: 'We are sorry, but it is your fault',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'RestaurantReviews' })

export type RestaurantReviews = Schema.Schema.Type<typeof RestaurantReviewsSchema>

export const RestaurantReviewsRatingBreakdownSchema = Schema.Struct({
  badRatingsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The count of bad (1,2 stars) ratings across all reviews',
    }),
  ),
  goodRatingsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The count of good (5,6 stars) ratings across all reviews',
    }),
  ),
  neutralRatingsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The count of neutral (3,4 stars) ratings across all reviews',
    }),
  ),
}).annotate({ identifier: 'RestaurantReviewsRatingBreakdown' })

export type RestaurantReviewsRatingBreakdown = Schema.Schema.Type<
  typeof RestaurantReviewsRatingBreakdownSchema
>

export const RestaurantReviewsSummarySchema = Schema.Struct({
  ratingAverage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The average score of all reviews' }),
  ),
  ratingsBreakdown: Schema.optionalKey(
    Schema.Struct({
      delivery: Schema.optionalKey(
        RestaurantReviewsRatingBreakdownSchema.annotate({
          description:
            'The breakdown of good/neutral/bad delivery experience ratings across all reviews',
        }),
      ),
      overall: Schema.optionalKey(
        RestaurantReviewsRatingBreakdownSchema.annotate({
          description:
            'The breakdown of good/neutral/bad overall experience ratings across all reviews',
        }),
      ),
      quality: Schema.optionalKey(
        RestaurantReviewsRatingBreakdownSchema.annotate({
          description:
            'The breakdown of good/neutral/bad quality experience ratings across all reviews',
        }),
      ),
      service: Schema.optionalKey(
        RestaurantReviewsRatingBreakdownSchema.annotate({
          description:
            'The breakdown of good/neutral/bad service experience ratings across all reviews',
        }),
      ),
    }).annotate({
      description: 'The breakdown of good/neutral/bad reviews for different types of ratings',
    }),
  ),
  reviewsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The count of all reviews' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        ratingAverage: 4.7,
        ratingsBreakdown: {
          delivery: { badRatingsCount: 10, goodRatingsCount: 46, neutralRatingsCount: 10 },
          overall: { badRatingsCount: 8, goodRatingsCount: 44, neutralRatingsCount: 14 },
          quality: { badRatingsCount: 10, goodRatingsCount: 44, neutralRatingsCount: 12 },
          service: { badRatingsCount: 15, goodRatingsCount: 45, neutralRatingsCount: 6 },
        },
        reviewsCount: 66,
      },
    ],
  })
  .annotate({ identifier: 'RestaurantReviewsSummary' })

export type RestaurantReviewsSummary = Schema.Schema.Type<typeof RestaurantReviewsSummarySchema>

export const RestaurantSearchProductSchema = Schema.Struct({
  fullName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full name of the product' }),
  ),
  price: Schema.optionalKey(Schema.Number.annotate({ description: 'The price of the product' })),
  productId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the product' })),
})
  .annotate({
    jsonSchemaExamples: [{ fullName: 'Chicken Korma', price: 799, productId: '289347' }],
  })
  .annotate({ identifier: 'RestaurantSearchProduct' })

export type RestaurantSearchProduct = Schema.Schema.Type<typeof RestaurantSearchProductSchema>

export const RestaurantSearchResponseItemSchema = Schema.Struct({
  isSponsored: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag to indicate if the restaurant is sponsored, so has been promoted to the top of the results',
    }),
  ),
  products: Schema.optionalKey(
    Schema.Array(RestaurantSearchProductSchema).annotate({
      description:
        'Ordered list of products available from the restaurant which matched the search term',
    }),
  ),
  restaurantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the restaurant' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        isSponsored: false,
        products: [
          { fullName: 'Chicken Korma', price: 799, productId: '289347' },
          { fullName: 'Chicken Madras', price: 699, productId: '563454' },
        ],
        restaurantId: '110230',
      },
    ],
  })
  .annotate({ identifier: 'RestaurantSearchResponseItem' })

export type RestaurantSearchResponseItem = Schema.Schema.Type<
  typeof RestaurantSearchResponseItemSchema
>

export const RestaurantSearchResponseSchema = Schema.Struct({
  restaurants: Schema.optionalKey(
    Schema.Array(RestaurantSearchResponseItemSchema).annotate({
      description: 'Ordered list of restaurants',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        restaurants: [
          {
            isSponsored: true,
            products: [
              { fullName: 'Chicken Korma', price: 799, productId: '289347' },
              { fullName: 'Chicken Madras', price: 699, productId: '563454' },
            ],
            restaurantId: '110230',
          },
          {
            isSponsored: false,
            products: [
              { fullName: 'BBQ Chicken Pizza', price: 1099, productId: '67832' },
              { fullName: 'Chicken Burger', price: 899, productId: '23567' },
            ],
            restaurantId: '229390',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'RestaurantSearchResponse' })

export type RestaurantSearchResponse = Schema.Schema.Type<typeof RestaurantSearchResponseSchema>

export const RestaurantSettingsResponseSchema = Schema.Struct({
  isMenuManagementTeaserVisible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A value indicated whether menu management teaser should be shown on restaurant edit menu page',
    }),
  ),
})
  .annotate({
    description: 'response containing settings of the restaurant in partner centre',
    jsonSchemaExamples: [{ isMenuManagementTeaserVisible: false }],
  })
  .annotate({ identifier: 'RestaurantSettingsResponse' })

export type RestaurantSettingsResponse = Schema.Schema.Type<typeof RestaurantSettingsResponseSchema>

export const RestaurantSmileyRatingsInspectionSchema = Schema.Struct({
  inspectionDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Date of the inspection (dd-mm-yyyy). It can be nullable if no inspection was done in the restaurant.',
    }),
  ),
  rate: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(4),
      ),
    ).annotate({
      description:
        'Smiley Rating of this inspection (4 - lower, 1 - higher). It can be nullable if no inspection was done in the restaurant.',
    }),
  ),
}).annotate({ identifier: 'RestaurantSmileyRatingsInspection' })

export type RestaurantSmileyRatingsInspection = Schema.Schema.Type<
  typeof RestaurantSmileyRatingsInspectionSchema
>

export const RestaurantSmileyRatingsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    inspections: Schema.optionalKey(
      Schema.Struct({
        first: Schema.optionalKey(
          RestaurantSmileyRatingsInspectionSchema.annotate({
            description: 'First most recent inspection',
          }),
        ),
        fourth: Schema.optionalKey(
          RestaurantSmileyRatingsInspectionSchema.annotate({
            description: 'Fourth most recent inspection',
          }),
        ),
        second: Schema.optionalKey(
          RestaurantSmileyRatingsInspectionSchema.annotate({
            description: 'Second most recent inspection',
          }),
        ),
        third: Schema.optionalKey(
          RestaurantSmileyRatingsInspectionSchema.annotate({
            description: 'Third most recent inspection',
          }),
        ),
      }).annotate({
        description: 'Object with the last four inspections from most recent to older',
      }),
    ),
    isElite: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Flag that ensures a restaurant is rated as Elite' }),
    ),
    restaurantSmileyId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Restaurant Smiley Id' }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'URL for complete info of this restaurant at https://www.findsmiley.dk',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['inspections', 'isElite', 'restaurantSmileyId', 'url'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        inspections: {
          first: { inspectionDate: '02-01-2021', rate: 1 },
          fourth: { inspectionDate: null, rate: null },
          second: { inspectionDate: '02-01-2021', rate: 1 },
          third: { inspectionDate: '02-01-2021', rate: 2 },
        },
        isElite: false,
        restaurantSmileyId: '111111',
        url: 'https://www.findsmiley.dk/111111',
      },
    ],
  })
  .annotate({ identifier: 'RestaurantSmileyRatingsResponse' })

export type RestaurantSmileyRatingsResponse = Schema.Schema.Type<
  typeof RestaurantSmileyRatingsResponseSchema
>

export const RestaurantUpdateResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    optimizelyData: Schema.optionalKey(
      Schema.NullOr(Schema.Union([OptimizelyDataSchema])).annotate({
        description: 'Details of current Optimizely data file and location',
      }),
    ),
    ordersData: Schema.optionalKey(
      Schema.NullOr(Schema.Union([OrdersDataSchema])).annotate({
        description: 'Data containing all changed orders for a restaurant since last call',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['optimizelyData', 'ordersData'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RestaurantUpdateResponse' })

export type RestaurantUpdateResponse = Schema.Schema.Type<typeof RestaurantUpdateResponseSchema>

export const ReverseGeocodingResponseSchema = Schema.Struct({
  geometry: Schema.optionalKey(
    Schema.Struct({
      coordinates: Schema.optionalKey(
        Schema.Array(Schema.Number)
          .check(Schema.isBetweenLength(2, 2))
          .annotate({ description: 'longitude and latitude' }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ description: 'type of primitive' })),
    }).annotate({ description: 'Geometry information for consumers location' }),
  ),
  properties: Schema.optionalKey(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'list of address chunks' }),
      ),
    }).annotate({ description: 'feature metadata' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'type of primitive' })),
})
  .annotate({
    description: 'Best guess address for passed lat-long',
    jsonSchemaExamples: [
      {
        geometry: { coordinates: [-0.01938, 51.10234], type: 'Point' },
        properties: {
          address: [
            'Flat 3',
            'Greystoke House',
            '127 High Street',
            'Chelmsford',
            'Essex',
            'CM1 4QQ',
          ],
        },
        type: 'Feature',
      },
    ],
  })
  .annotate({ identifier: 'ReverseGeocodingResponse' })

export type ReverseGeocodingResponse = Schema.Schema.Type<typeof ReverseGeocodingResponseSchema>

export const ReviewCommentSchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Comment left by customer/restaurant' }),
    ),
    processed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Will be false until processed by an agent/automation',
      }),
    ),
    showText: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Text for the review comment will be hidden until it has been passed as OK. E.g. ensuring it doesn't contains swear words",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['comment', 'processed', 'showText'].includes(key)),
    ),
  )
  .annotate({
    description: 'Details for a review comment',
    jsonSchemaExamples: [{ comment: 'Yum!', processed: true, showText: false }],
  })
  .annotate({ identifier: 'ReviewComment' })

export type ReviewComment = Schema.Schema.Type<typeof ReviewCommentSchema>

export const ReviewScoresSchema = Schema.StructWithRest(
  Schema.Struct({
    delivery: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The delivery rating' }),
    ),
    quality: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The food quality rating' }),
    ),
    service: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The restaurant service rating',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['delivery', 'quality', 'service'].includes(key)),
    ),
  )
  .annotate({
    description: 'The star ratings given by a customer',
    jsonSchemaExamples: [{ delivery: 4, quality: 2, service: 3 }],
  })
  .annotate({ identifier: 'ReviewScores' })

export type ReviewScores = Schema.Schema.Type<typeof ReviewScoresSchema>

export const ReviewManagementDataSchema = Schema.StructWithRest(
  Schema.Struct({
    customerCity: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The customers city' }),
    ),
    customerComment: Schema.optionalKey(ReviewCommentSchema),
    customerDisplayName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Customer name shown on the public site. Forename only to avoid disclosing PII',
      }),
    ),
    customerEmail: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ).annotate({ description: 'The customers email' }),
    ),
    hideFromSite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "This review is suspect (e.g. a restaurant self-reviewing) so don't display it on the public site",
      }),
    ),
    orderDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'When order was placed' }),
    ),
    orderNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The user friendly order number' }),
    ),
    processed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Flag used to indicate that this review has passed through the validation process.',
      }),
    ),
    ratings: Schema.optionalKey(ReviewScoresSchema),
    restaurantComment: Schema.optionalKey(ReviewCommentSchema),
    restaurantId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The restaurant partner Id' }),
    ),
    restaurantName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The display name for the restaurant' }),
    ),
    reviewDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'When the review was submitted' }),
    ),
    reviewId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Identifier for ratings - will be equivalent to `RatingCode`',
      }),
    ),
    tenant: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'A valid country code, e.g. "uk"' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'customerCity',
          'customerComment',
          'customerDisplayName',
          'customerEmail',
          'hideFromSite',
          'orderDate',
          'orderNumber',
          'processed',
          'ratings',
          'restaurantComment',
          'restaurantId',
          'restaurantName',
          'reviewDate',
          'reviewId',
          'tenant',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A customer review for an order',
    jsonSchemaExamples: [
      {
        customerCity: 'London',
        customerComment: { comment: 'Very tasty!', processed: true, showText: true },
        customerDisplayName: 'John',
        customerEmail: 'example@example.com',
        hideFromSite: false,
        orderDate: '2021-05-14T12:00:00.000Z',
        orderNumber: '1234',
        processed: true,
        ratings: { delivery: 6, quality: 6, service: 6 },
        restaurantComment: { comment: 'Thank you :-)', processed: true, showText: true },
        restaurantId: '1234',
        restaurantName: 'Tasty Snacks',
        reviewDate: '2021-05-14T17:00:00.000Z',
        reviewId: 'abc1234',
        tenant: 'uk',
      },
    ],
  })
  .annotate({ identifier: 'ReviewManagementData' })

export type ReviewManagementData = Schema.Schema.Type<typeof ReviewManagementDataSchema>

export const ReviewManagementPagingSchema = Schema.StructWithRest(
  Schema.Struct({
    total: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total number of reviews for the current search',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['total'].includes(key))))
  .annotate({ description: 'Meta data for a set of reviews', jsonSchemaExamples: [{ total: 77 }] })
  .annotate({ identifier: 'ReviewManagementPaging' })

export type ReviewManagementPaging = Schema.Schema.Type<typeof ReviewManagementPagingSchema>

export const ReviewManagementPagedListSchema = Schema.StructWithRest(
  Schema.Struct({
    paging: Schema.optionalKey(ReviewManagementPagingSchema),
    reviews: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReviewManagementDataSchema)).annotate({
        description: 'The current page of reviews',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['paging', 'reviews'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Represents a page of reviews plus data about the overall result set. E.g. total number of results for the search.',
    jsonSchemaExamples: [
      {
        paging: { total: 555 },
        reviews: [
          {
            customerCity: 'London',
            customerComment: { comment: 'Very tasty!', processed: true, showText: true },
            customerDisplayName: 'John',
            customerEmail: 'example@example.com',
            hideFromSite: false,
            orderDate: '2021-05-14T12:00:00.000Z',
            orderNumber: '1234',
            processed: true,
            ratings: { delivery: 6, quality: 6, service: 6 },
            restaurantComment: { comment: 'Thank you :-)', processed: true, showText: true },
            restaurantId: '1234',
            restaurantName: 'Tasty Snacks',
            reviewDate: '2021-05-14T17:00:00.000Z',
            reviewId: 'abc1234',
            tenant: 'uk',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'ReviewManagementPagedList' })

export type ReviewManagementPagedList = Schema.Schema.Type<typeof ReviewManagementPagedListSchema>

export const RichMediaImageBatchResponseSchema = Schema.Struct({
  batchStatus: Schema.Literals([
    'Queued',
    'Running',
    'Succeeded',
    'PartiallySucceeded',
    'Failed',
    'Cancelled',
  ]).annotate({ description: 'The status of batch request' }),
  images: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        failureReason: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Can contain additional information about image publishing failure',
          }),
        ),
        imageContext: Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
        }),
        imageStatus: Schema.Literals(['Succeeded', 'Failed']).annotate({
          description: 'The status of individual image',
        }),
        sourceImageUrl: Schema.String.annotate({
          description:
            'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
        }),
        urlTemplate: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Image URL template that can be used to access the image. Mandatory transformations are already baked in the URL template. The {transformations} placeholder can be replaced with additional Cloudinary transformations that suit your need (e.g. height, width etc). For more details see https://cloudinary.com/documentation/image_transformations',
          }),
        ),
      }),
    )
      .check(Schema.isMaxLength(500))
      .annotate({ description: 'The array of images in the batch' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        batchStatus: 'PartiallySucceeded',
        images: [
          {
            imageContext: { dishKey: 'pizza', restaurantKey: 'burgers&pizza', tenant: 'uk' },
            imageStatus: 'Succeeded',
            sourceImageUrl: 'https://test.test/image01.jpg',
            urlTemplate:
              'https://cloudinary.test/image/upload/c_fill,q_auto,{transformations}/v1/uk/dishes/burgers_pizza/image01',
          },
          {
            failureReason: 'Source image exeeds maximum size of 10 MB.',
            imageContext: { dishKey: 'burger', restaurantKey: 'burgers&pizza', tenant: 'uk' },
            imageStatus: 'Failed',
            sourceImageUrl: 'https://test.test/image02.jpg',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'RichMediaImageBatchResponse' })

export type RichMediaImageBatchResponse = Schema.Schema.Type<
  typeof RichMediaImageBatchResponseSchema
>

export const RichMediaImagePublishRequestSchema = Schema.Struct({
  imageType: Schema.String.annotate({
    description:
      'Image type of published images. Must match an image type defined in the metadata for your client.',
  }),
  images: Schema.Array(
    Schema.Struct({
      imageContext: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
        }),
      ),
      sourceImageUrl: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
        }),
      ),
    }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(500))
    .annotate({ description: 'The array of images to publish.' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        imageType: 'DishImage',
        images: [
          {
            imageContext: { dishKey: 'pizza', restaurantKey: 'burgers&pizza', tenant: 'uk' },
            sourceImageUrl: 'https://test.test/image01.jpg',
          },
          {
            imageContext: { dishKey: 'burger', restaurantKey: 'burgers&pizza', tenant: 'uk' },
            sourceImageUrl: 'https://test.test/image02.jpg',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'RichMediaImagePublishRequest' })

export type RichMediaImagePublishRequest = Schema.Schema.Type<
  typeof RichMediaImagePublishRequestSchema
>

export const SearchByConsumerResponseSchema = Schema.Struct({
  cards: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        amount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        pan: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'SearchByConsumerResponse' })

export type SearchByConsumerResponse = Schema.Schema.Type<typeof SearchByConsumerResponseSchema>

export const SearchByPanResponseSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pan: Schema.optionalKey(Schema.String),
  redemptionHistory: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        consumerId: Schema.optionalKey(Schema.String),
        redeemedOn: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: Schema.optionalKey(Schema.Literals(['Redeemed', 'Failed'])),
        statusDetails: Schema.optionalKey(Schema.String),
        transactionId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'SearchByPanResponse' })

export type SearchByPanResponse = Schema.Schema.Type<typeof SearchByPanResponseSchema>

export const LocalDateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[01]|0[1-9]|[12][0-9])T(2[0-3]|[01][0-9]):([0-5][0-9]):([0-5][0-9])(\.[0-9]+)?$/,
  ),
)
  .annotate({
    description:
      'A local date time object, conforming to `ISO-8601`, but with only a partial time representation and no time offset.',
  })
  .annotate({ identifier: 'local-date-time' })

export type LocalDateTime = Schema.Schema.Type<typeof LocalDateTimeSchema>

export const SearchRestaurantSchema = Schema.Struct({
  Address: Schema.optionalKey(
    Schema.Struct({
      City: Schema.optionalKey(Schema.String),
      FirstLine: Schema.optionalKey(Schema.String),
      Latitude: Schema.optionalKey(Schema.Number),
      Longitude: Schema.optionalKey(Schema.Number),
      Postcode: Schema.optionalKey(Schema.String),
    }),
  ),
  Badges: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  BrandName: Schema.optionalKey(Schema.String),
  City: Schema.optionalKey(Schema.String),
  CollectionMenuId: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  CuisineTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.Number),
        IsTopCuisine: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
  Cuisines: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Name: Schema.optionalKey(Schema.String),
        SeoName: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  Deals: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Description: Schema.optionalKey(Schema.String),
        DiscountPercent: Schema.optionalKey(Schema.Number),
        OfferType: Schema.optionalKey(Schema.String),
        QualifyingPrice: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  DefaultDisplayRank: Schema.optionalKey(Schema.Number),
  DeliveryChargeBands: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        BasketThresholdPrice: Schema.optionalKey(Schema.Number),
        DeliveryChargeBelowThreshold: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  DeliveryCost: Schema.optionalKey(Schema.Number),
  DeliveryEtaMinutes: Schema.optionalKey(
    Schema.Struct({
      Approximate: Schema.optionalKey(Schema.NullOr(Schema.Number)),
      RangeLower: Schema.optionalKey(Schema.Number),
      RangeUpper: Schema.optionalKey(Schema.Number),
    }),
  ),
  DeliveryMenuId: Schema.optionalKey(Schema.Number),
  DeliveryOpeningTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  DeliveryOpeningTimeLocal: Schema.optionalKey(LocalDateTimeSchema),
  DeliveryOpeningTimeUtc: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  DeliveryStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  DeliveryTime: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DeliveryTimeMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DeliveryWorkingTimeMinutes: Schema.optionalKey(Schema.Number),
  DeliveryZipcode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Description: Schema.optionalKey(Schema.String),
  DriveDistance: Schema.optionalKey(Schema.Number),
  DriveInfoCalculated: Schema.optionalKey(Schema.Boolean),
  HygieneRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Id: Schema.optionalKey(Schema.Number),
  IsBrand: Schema.optionalKey(Schema.Boolean),
  IsCloseBy: Schema.optionalKey(Schema.Boolean),
  IsCollection: Schema.optionalKey(Schema.Boolean),
  IsDelivery: Schema.optionalKey(Schema.Boolean),
  IsFreeDelivery: Schema.optionalKey(Schema.Boolean),
  IsHalal: Schema.optionalKey(Schema.Boolean),
  IsNew: Schema.optionalKey(Schema.Boolean),
  IsOpenNow: Schema.optionalKey(Schema.Boolean),
  IsOpenNowForCollection: Schema.optionalKey(Schema.Boolean),
  IsOpenNowForDelivery: Schema.optionalKey(Schema.Boolean),
  IsOpenNowForPreorder: Schema.optionalKey(Schema.Boolean),
  IsPremier: Schema.optionalKey(Schema.Boolean),
  IsSponsored: Schema.optionalKey(Schema.Boolean),
  IsTemporarilyOffline: Schema.optionalKey(Schema.Boolean),
  IsTemporaryBoost: Schema.optionalKey(Schema.Boolean),
  IsTestRestaurant: Schema.optionalKey(Schema.Boolean),
  LastUpdated: Schema.optionalKey(LocalDateTimeSchema),
  Latitude: Schema.optionalKey(Schema.Number),
  Logo: Schema.optionalKey(
    Schema.Array(Schema.Struct({ StandardResolutionURL: Schema.optionalKey(Schema.String) })),
  ),
  LogoUrl: Schema.optionalKey(Schema.String),
  Longitude: Schema.optionalKey(Schema.Number),
  MinimumDeliveryValue: Schema.optionalKey(Schema.Number),
  Name: Schema.optionalKey(Schema.String),
  NewnessDate: Schema.optionalKey(LocalDateTimeSchema),
  NumberOfRatings: Schema.optionalKey(Schema.Number),
  OfferPercent: Schema.optionalKey(Schema.Number),
  Offers: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  OpeningTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  OpeningTimeIso: Schema.optionalKey(LocalDateTimeSchema),
  OpeningTimeLocal: Schema.optionalKey(LocalDateTimeSchema),
  OpeningTimeUtc: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  OpeningTimes: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  Postcode: Schema.optionalKey(Schema.String),
  Rating: Schema.optionalKey(
    Schema.Struct({
      Average: Schema.optionalKey(Schema.Number),
      Count: Schema.optionalKey(Schema.Number),
      StarRating: Schema.optionalKey(Schema.Number),
    }),
  ),
  RatingAverage: Schema.optionalKey(Schema.Number),
  RatingStars: Schema.optionalKey(Schema.Number),
  ReasonWhyTemporarilyOffline: Schema.optionalKey(Schema.String),
  Score: Schema.optionalKey(Schema.Number),
  ScoreMetaData: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Key: Schema.optionalKey(Schema.String),
        Value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  SecondDateRank: Schema.optionalKey(Schema.Number),
  SecondDateRanking: Schema.optionalKey(Schema.Number),
  SendsOnItsWayNotifications: Schema.optionalKey(Schema.Boolean),
  ServiceableAreas: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  ShowSmiley: Schema.optionalKey(Schema.Boolean),
  SmileyDate: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  SmileyElite: Schema.optionalKey(Schema.Boolean),
  SmileyResult: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  SmileyUrl: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  SponsoredPosition: Schema.optionalKey(Schema.Number),
  Tags: Schema.optionalKey(Schema.Array(Schema.String)),
  UniqueName: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SearchRestaurant' })

export type SearchRestaurant = Schema.Schema.Type<typeof SearchRestaurantSchema>

export const SearchResponseSchema = Schema.Struct({
  CuisineSets: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Cuisines: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              Name: Schema.optionalKey(Schema.String),
              SeoName: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
        Id: Schema.optionalKey(Schema.String),
        Name: Schema.optionalKey(Schema.String),
        Type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  Dishes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Best: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              FullName: Schema.optionalKey(
                Schema.String.annotate({ description: 'The full name of the product' }),
              ),
              Price: Schema.optionalKey(
                Schema.Number.annotate({ description: 'The price of the product' }),
              ),
              ProductId: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'Deprecated field no longer populated, but retained for backwards compatibility with clients',
                }),
              ),
              StrProductId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The id of the product' }),
              ),
            }),
          ),
        ),
        RestaurantId: Schema.optionalKey(Schema.Number),
        Similar: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              FullName: Schema.optionalKey(Schema.String),
              Price: Schema.optionalKey(Schema.Number),
              ProductId: Schema.optionalKey(Schema.Number),
            }),
          ),
        ),
      }),
    ),
  ),
  MetaData: Schema.optionalKey(
    Schema.Struct({
      Area: Schema.optionalKey(Schema.String),
      CanonicalName: Schema.optionalKey(Schema.String),
      CuisineDetails: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Name: Schema.optionalKey(Schema.String),
            SeoName: Schema.optionalKey(Schema.String),
            Total: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
      District: Schema.optionalKey(Schema.String),
      Latitude: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The latitude of the search location' }),
      ),
      Longitude: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The longitude of the search location' }),
      ),
      Postcode: Schema.optionalKey(Schema.String),
      ResultCount: Schema.optionalKey(Schema.Number),
      SearchedTerms: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
      TagDetails: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            BackgroundColour: Schema.optionalKey(Schema.String),
            Colour: Schema.optionalKey(Schema.String),
            DisplayName: Schema.optionalKey(Schema.String),
            Key: Schema.optionalKey(Schema.String),
            Priority: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
    }),
  ),
  RestaurantSets: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String),
        Name: Schema.optionalKey(Schema.String),
        Restaurants: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              Id: Schema.optionalKey(Schema.Number),
              Metadata: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    Key: Schema.optionalKey(Schema.String),
                    Value: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            }),
          ),
        ),
        Type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  Restaurants: Schema.optionalKey(Schema.Array(SearchRestaurantSchema)),
  ShortResultText: Schema.optionalKey(Schema.String),
  Views: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Components: Schema.optionalKey(
          Schema.Struct({
            Id: Schema.optionalKey(Schema.String),
            TemplateName: Schema.optionalKey(Schema.String),
            TrackingId: Schema.optionalKey(Schema.String),
            Type: Schema.optionalKey(Schema.String),
            ViewData: Schema.optionalKey(Schema.Struct({})),
          }),
        ),
        Target: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  area: Schema.optionalKey(Schema.String),
  deliveryFees: Schema.optionalKey(
    Schema.Struct({
      restaurants: Schema.optionalKey(
        Schema.Record(Schema.String, RestaurantDeliveryFeesSchema).annotate({
          description: 'Dictionary of `restaurantIds` to delivery fees.',
        }),
      ),
    }).annotate({ description: 'Information related to delivery fees.' }),
  ),
  promotedPlacement: Schema.optionalKey(
    Schema.Struct({
      filteredSearchPromotedLimit: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'How many restaurants to promote when search is filtered',
        }),
      ),
      rankedIds: Schema.optionalKey(
        Schema.Array(Schema.Number).annotate({
          description: 'Restaurants that can be promoted, in preferred order',
        }),
      ),
      restaurants: Schema.optionalKey(
        Schema.Record(Schema.String, RestaurantPromotedPlacementInfoSchema).annotate({
          description: 'Dictionary of `restaurantIds` to promoted placement info.',
        }),
      ),
    }).annotate({ description: 'Information related to promoted placement restaurants.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Area: 'Fleet Street',
        CuisineSets: [
          {
            Cuisines: [{ Name: 'Pizza', SeoName: 'pizza' }],
            Id: 'user_and_local_cuisines',
            Name: '',
            Type: 'area_cuisines',
          },
        ],
        Dishes: [],
        MetaData: {
          Area: 'Fleet Street',
          CanonicalName: 'ec4-fleetstreet',
          CuisineDetails: [{ Name: 'Danish', SeoName: 'danish', Total: 171 }],
          District: 'EC4',
          Latitude: 0,
          Longitude: 0,
          Postcode: 'EC4',
          ResultCount: 1,
          SearchedTerms: null,
          TagDetails: [
            {
              BackgroundColour: '#E6F6C5',
              Colour: '#04822C',
              DisplayName: 'Tried and Tasted',
              Key: 'tried-and-tasted',
              Priority: 300,
            },
          ],
        },
        RestaurantSets: [],
        Restaurants: [
          {
            Address: {
              City: 'London',
              FirstLine: 'London',
              Latitude: 51.516454,
              Longitude: -0.103137,
              Postcode: 'EC4M 7RF',
            },
            Badges: [],
            BrandName: '',
            City: 'London',
            CollectionMenuId: null,
            CuisineTypes: [{ Id: 2, IsTopCuisine: false, Name: 'English', SeoName: 'english' }],
            Cuisines: [{ Name: 'English', SeoName: 'english' }],
            Deals: [
              {
                Description: '20% off when you spend £20',
                DiscountPercent: 20,
                OfferType: 'Percent',
                QualifyingPrice: 20,
              },
            ],
            DefaultDisplayRank: 0,
            DeliveryChargeBands: [],
            DeliveryCost: 0.12,
            DeliveryEtaMinutes: { Approximate: null, RangeLower: 10, RangeUpper: 25 },
            DeliveryMenuId: 224651,
            DeliveryOpeningTime: '2019-11-18T01:00:00Z',
            DeliveryOpeningTimeLocal: '2019-11-18T01:00:00',
            DeliveryOpeningTimeUtc: null,
            DeliveryStartTime: '2019-11-18T01:00:00Z',
            DeliveryTime: null,
            DeliveryTimeMinutes: null,
            DeliveryWorkingTimeMinutes: 10,
            DeliveryZipcode: null,
            Description: '',
            DriveDistance: 0,
            DriveInfoCalculated: true,
            HygieneRating: null,
            Id: 102215,
            IsBrand: false,
            IsCloseBy: true,
            IsCollection: false,
            IsDelivery: true,
            IsFreeDelivery: false,
            IsHalal: false,
            IsNew: false,
            IsOpenNow: true,
            IsOpenNowForCollection: false,
            IsOpenNowForDelivery: true,
            IsOpenNowForPreorder: false,
            IsPremier: false,
            IsSponsored: false,
            IsTemporarilyOffline: false,
            IsTemporaryBoost: false,
            IsTestRestaurant: false,
            LastUpdated: '2019-09-10T10:55:58.199397',
            Latitude: 0,
            Logo: [
              {
                StandardResolutionURL:
                  'http://d30v2pzvrfyzpo.cloudfront.net/uk/images/restaurants/102215.gif',
              },
            ],
            LogoUrl: 'http://d30v2pzvrfyzpo.cloudfront.net/uk/images/restaurants/102215.gif',
            Longitude: 0,
            MinimumDeliveryValue: 0,
            Name: 'TEST_DP_1',
            NewnessDate: '2017-05-02T14:30:21',
            NumberOfRatings: 0,
            OfferPercent: 0,
            Offers: [
              {
                Amount: 20,
                MaxQualifyingValue: 50,
                OfferId: '136149',
                QualifyingValue: 20,
                Type: 'Percent',
              },
            ],
            OpeningTime: '2019-11-19T01:00:00Z',
            OpeningTimeIso: '2019-11-19T01:00:00',
            OpeningTimeLocal: '2019-11-19T01:00:00',
            OpeningTimeUtc: null,
            OpeningTimes: [],
            Postcode: 'EC4M 7RF',
            Rating: { Average: 0, Count: 0, StarRating: 0 },
            RatingAverage: 0,
            RatingStars: 0,
            ReasonWhyTemporarilyOffline: '',
            Score: 502,
            ScoreMetaData: [
              { Key: 'Distance', Value: '0' },
              { Key: 'SetName', Value: 'Default' },
            ],
            SecondDateRank: 0,
            SecondDateRanking: 0,
            SendsOnItsWayNotifications: false,
            ServiceableAreas: [],
            ShowSmiley: false,
            SmileyDate: null,
            SmileyElite: false,
            SmileyResult: null,
            SmileyUrl: null,
            SponsoredPosition: 0,
            Tags: [],
            UniqueName: 'test_dp-london-london',
            Url: 'https://www.just-eat.co.uk/restaurants-test_dp-london-london',
          },
        ],
        ShortResultText: 'EC4',
        Views: [],
        deliveryFees: {
          restaurants: {
            '102215': {
              bands: [{ fee: 100, minimumAmount: 0 }],
              minimumOrderValue: 0,
              restaurantId: '102215',
            },
          },
        },
        promotedPlacement: {
          filteredSearchPromotedLimit: 5,
          rankedIds: [84335],
          restaurants: { '84335': { defaultPromoted: true, restaurantId: '84335' } },
        },
      },
    ],
  })
  .annotate({ identifier: 'SearchResponse' })

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const SearchWebResponseSchema = Schema.Struct({
  Closed: Schema.optionalKey(Schema.Array(SearchRestaurantSchema)),
  Offline: Schema.optionalKey(Schema.Array(SearchRestaurantSchema)),
  Open: Schema.optionalKey(Schema.Array(SearchRestaurantSchema)),
}).annotate({ identifier: 'SearchWebResponse' })

export type SearchWebResponse = Schema.Schema.Type<typeof SearchWebResponseSchema>

export const SecretsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    secrets: Schema.optionalKey(
      Schema.NullOr(
        Schema.Record(
          Schema.String,
          Schema.Record(
            Schema.String,
            Schema.String.annotate({ description: 'Secret value' }),
          ).annotate({ description: 'Key of a single secret' }),
        ),
      ).annotate({ description: 'Dictionary of secrets providers available' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['secrets'].includes(key))))
  .annotate({ identifier: 'SecretsResponse' })

export type SecretsResponse = Schema.Schema.Type<typeof SecretsResponseSchema>

export const SendSmsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Message to send' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ identifier: 'SendSmsRequest' })

export type SendSmsRequest = Schema.Schema.Type<typeof SendSmsRequestSchema>

export const SendSmsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    mobileNumberUsed: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Mobile number to which message were sent',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['mobileNumberUsed'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SendSmsResponse' })

export type SendSmsResponse = Schema.Schema.Type<typeof SendSmsResponseSchema>

export const ServiceTimesCollectionSchema = Schema.Array(
  Schema.Struct({
    end: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^([0-1]\d|2[0-3]):[0-5]\d$:[0-5]\d$/)).annotate({
        description:
          "Local end time of the slot in hh:mm:ss format. The end time occurs on the next day if less than or equal to the start time. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
      }),
    ),
    start: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^([0-1]\d|2[0-3]):[0-5]\d$:[0-5]\d$/)).annotate({
        description:
          "Start time of the slot in hh:mm:ss format. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
      }),
    ),
  }),
).annotate({ identifier: 'ServiceTimesCollection' })

export type ServiceTimesCollection = Schema.Schema.Type<typeof ServiceTimesCollectionSchema>

export const ServiceTimesServicesSchema = Schema.Struct({
  collection: Schema.optionalKey(
    ServiceTimesCollectionSchema.annotate({
      description: 'The times at which customers can collect from the restaurant',
    }),
  ),
  delivery: Schema.optionalKey(
    ServiceTimesCollectionSchema.annotate({
      description: 'The times at which the restaurant can provide delivery',
    }),
  ),
}).annotate({ identifier: 'ServiceTimesServices' })

export type ServiceTimesServices = Schema.Schema.Type<typeof ServiceTimesServicesSchema>

export const ServiceTimesDaysSchema = Schema.Struct({
  friday: Schema.optionalKey(
    ServiceTimesServicesSchema.annotate({ description: 'Service times for Fridays' }),
  ),
  monday: Schema.optionalKey(
    ServiceTimesServicesSchema.annotate({ description: 'Service times for Mondays' }),
  ),
  saturday: Schema.optionalKey(
    ServiceTimesServicesSchema.annotate({ description: 'Service times for Saturdays' }),
  ),
  sunday: Schema.optionalKey(
    ServiceTimesServicesSchema.annotate({ description: 'Service times for Sundays' }),
  ),
  thursday: Schema.optionalKey(
    ServiceTimesServicesSchema.annotate({ description: 'Service times for Thursdays' }),
  ),
  tuesday: Schema.optionalKey(
    ServiceTimesServicesSchema.annotate({ description: 'Service times for Tuesdays' }),
  ),
  wednesday: Schema.optionalKey(
    ServiceTimesServicesSchema.annotate({ description: 'Service times for Wednesdays' }),
  ),
})
  .annotate({ description: 'The desired times at which a restaurant is in service' })
  .annotate({ identifier: 'ServiceTimesDays' })

export type ServiceTimesDays = Schema.Schema.Type<typeof ServiceTimesDaysSchema>

export const ServiceTimesSchema = Schema.Struct({
  serviceTimes: Schema.optionalKey(
    ServiceTimesDaysSchema.annotate({
      description: 'The desired times at which a restaurant is in service',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        desiredServiceTimes: {
          friday: {
            collection: [
              { end: '14:00:00', start: '12:00:00' },
              { end: '23:00:00', start: '17:00:00' },
            ],
            delivery: [
              { end: '13:30:00', start: '12:00:00' },
              { end: '00:00:00', start: '18:00:00' },
            ],
          },
          monday: {
            collection: [
              { end: '14:00:00', start: '12:00:00' },
              { end: '23:00:00', start: '17:00:00' },
            ],
            delivery: [
              { end: '13:30:00', start: '12:00:00' },
              { end: '00:00:00', start: '18:00:00' },
            ],
          },
          saturday: {
            collection: [{ end: '23:00:00', start: '12:00:00' }],
            delivery: [{ end: '00:00:00', start: '12:00:00' }],
          },
          sunday: {
            collection: [{ end: '23:00:00', start: '12:00:00' }],
            delivery: [{ end: '00:00:00', start: '12:00:00' }],
          },
          thursday: {
            collection: [
              { end: '14:00:00', start: '12:00:00' },
              { end: '23:00:00', start: '17:00:00' },
            ],
            delivery: [
              { end: '13:30:00', start: '12:00:00' },
              { end: '00:00:00', start: '18:00:00' },
            ],
          },
          tuesday: {
            collection: [
              { end: '14:00:00', start: '12:00:00' },
              { end: '23:00:00', start: '17:00:00' },
            ],
            delivery: [
              { end: '13:30:00', start: '12:00:00' },
              { end: '00:00:00', start: '18:00:00' },
            ],
          },
          wednesday: {
            collection: [
              { end: '14:00:00', start: '12:00:00' },
              { end: '23:00:00', start: '17:00:00' },
            ],
            delivery: [
              { end: '13:30:00', start: '12:00:00' },
              { end: '00:00:00', start: '18:00:00' },
            ],
          },
        },
      },
    ],
  })
  .annotate({ identifier: 'ServiceTimes' })

export type ServiceTimes = Schema.Schema.Type<typeof ServiceTimesSchema>

export const ServiceTypeSchema = Schema.Literals([1, 2])
  .annotate({ description: '' })
  .annotate({ identifier: 'ServiceType' })

export type ServiceType = Schema.Schema.Type<typeof ServiceTypeSchema>

export const SetPaymentModeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    paymentMode: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['CardOnly', 'CardAndCash'])).annotate({
        description: 'New payment mode',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['paymentMode'].includes(key))),
  )
  .annotate({ identifier: 'SetPaymentModeRequest' })

export type SetPaymentModeRequest = Schema.Schema.Type<typeof SetPaymentModeRequestSchema>

export const SetProductsOfflineRequestSchema = Schema.Struct({
  NextAvailableAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The time when products should be brought back online. This may be delayed by up to 5 minutes. There is no upper time limit.',
  }),
  ProductIds: Schema.Array(Schema.String).annotate({ description: 'Product ids to set offline.' }),
  RequestedBy: Schema.String.annotate({
    description: 'Consists of information about who requested changes.',
  }),
}).annotate({ identifier: 'SetProductsOfflineRequest' })

export type SetProductsOfflineRequest = Schema.Schema.Type<typeof SetProductsOfflineRequestSchema>

export const SetProductsOnlineRequestSchema = Schema.Struct({
  ProductIds: Schema.Array(Schema.String).annotate({ description: 'Product IDs to set online.' }),
  RequestedBy: Schema.String.annotate({
    description: 'Consists of information about who requested changes.',
  }),
}).annotate({ identifier: 'SetProductsOnlineRequest' })

export type SetProductsOnlineRequest = Schema.Schema.Type<typeof SetProductsOnlineRequestSchema>

export const SetupOrderpadRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    phoneNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Callback phone number' }),
    ),
    postCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Set up postcode' }),
    ),
    setupType: Schema.optionalKey(
      OrderpadSetupTypeSchema.annotate({ description: 'Orderpad set up type' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['phoneNumber', 'postCode', 'setupType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SetupOrderpadRequest' })

export type SetupOrderpadRequest = Schema.Schema.Type<typeof SetupOrderpadRequestSchema>

export const SkipMenuEditorGatewayRequestSchema = Schema.Struct({
  query: Schema.optionalKey(Schema.String.annotate({ description: 'GraphQL statement' })),
  variables: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'variables used in query' }),
  ),
})
  .annotate({ description: 'GraphQL request' })
  .annotate({ identifier: 'SkipMenuEditorGatewayRequest' })

export type SkipMenuEditorGatewayRequest = Schema.Schema.Type<
  typeof SkipMenuEditorGatewayRequestSchema
>

export const SkipMenuEditorGatewayResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'GraphQL data response' })),
  errors: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'GraphQL errors response' }),
  ),
})
  .annotate({ description: 'GraphQL response' })
  .annotate({ identifier: 'SkipMenuEditorGatewayResponse' })

export type SkipMenuEditorGatewayResponse = Schema.Schema.Type<
  typeof SkipMenuEditorGatewayResponseSchema
>

export const TakeOfflineRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Any additional information' }),
    ),
    tempOfflineType: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['TempOffline', 'ClosedToday'])).annotate({
        description: 'Identifier of the reason for taking the restaurant offline',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['comment', 'tempOfflineType'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TakeOfflineRequest' })

export type TakeOfflineRequest = Schema.Schema.Type<typeof TakeOfflineRequestSchema>

export const TakeProductOffTheMenuCommandSchema = Schema.StructWithRest(
  Schema.Struct({
    createdBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Application which requested operation e.g. Orderpad, RestaurantApp',
      }),
    ),
    productIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'List of product Ids to be taken offline',
      }),
    ),
    requestedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Request date and time in ISO 8601 format' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['createdBy', 'productIds', 'requestedAt'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TakeProductOffTheMenuCommand' })

export type TakeProductOffTheMenuCommand = Schema.Schema.Type<
  typeof TakeProductOffTheMenuCommandSchema
>

export const Takeaway400ErrorResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the error.' }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A value that helps identify this response back to logs, so we can easily find this specific fault.',
    }),
  ),
  validationErrors: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        errors: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ description: 'Error explanation.' }),
        ),
      }).annotate({ description: 'Field name that contains error.' }),
    ).annotate({ description: 'Validation error messages for each field.' }),
  ),
})
  .annotate({ description: 'A HTTP 400 error response' })
  .annotate({ identifier: 'Takeaway400ErrorResponse' })

export type Takeaway400ErrorResponse = Schema.Schema.Type<typeof Takeaway400ErrorResponseSchema>

export const Takeaway4XXErrorResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the error.' }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A value that helps identify this response back to logs, so we can easily find this specific fault.',
    }),
  ),
})
  .annotate({ description: 'A HTTP 4xx error response' })
  .annotate({ identifier: 'Takeaway4XXErrorResponse' })

export type Takeaway4XXErrorResponse = Schema.Schema.Type<typeof Takeaway4XXErrorResponseSchema>

export const Takeaway500ErrorResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the error.' }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A value that helps identify this response back to logs, so we can easily find this specific fault.',
    }),
  ),
})
  .annotate({ description: 'A HTTP 500 error response' })
  .annotate({ identifier: 'Takeaway500ErrorResponse' })

export type Takeaway500ErrorResponse = Schema.Schema.Type<typeof Takeaway500ErrorResponseSchema>

export const TokenRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Only required if the client is not authenticating with the same authorisation server.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The authorisation code received from the authorisation server.',
    }),
  ),
  code_verifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'High-entropy cryptographic random string with a minimum length of 43 characters and a maximum length of 128 characters.',
    }),
  ),
  grant_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'OAuth grant type. Value MUST be set to `authorization_code`.',
    }),
  ),
  redirect_uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI to form the path for a redirect response.' }),
  ),
})
  .annotate({
    description: 'The request object for retrieving an access token.',
    jsonSchemaExamples: [
      {
        client_id: 'example_clientid',
        code: 'D4DE0039-8193-48A1-BA2D-49E6F0C8ADFF',
        code_verifier: 'kPjhpIVnKGBq3YvnjLDBo65pi91YI4ReJoRV1WMryJa',
        grant_type: 'authorization_code',
        redirect_uri: 'example.com',
      },
    ],
  })
  .annotate({ identifier: 'TokenRequest' })

export type TokenRequest = Schema.Schema.Type<typeof TokenRequestSchema>

export const TokenRequestErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Error code. Can be one of: `invalid_request`, `invalid_client`, `invalid_grant`, `unauthorized_client`, `unsupported_grant_type`, `invalid_scope`.',
    }),
  ),
})
  .annotate({
    description: 'The error response object for token request endpoint.',
    jsonSchemaExamples: [{ error: 'invalid_request' }],
  })
  .annotate({ identifier: 'TokenRequestErrorResponse' })

export type TokenRequestErrorResponse = Schema.Schema.Type<typeof TokenRequestErrorResponseSchema>

export const TokenRequestSuccessResponseSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The JWT access token.' }),
  ),
})
  .annotate({
    description: 'The success response object for token request endpoint.',
    jsonSchemaExamples: [
      {
        access_token:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
      },
    ],
  })
  .annotate({ identifier: 'TokenRequestSuccessResponse' })

export type TokenRequestSuccessResponse = Schema.Schema.Type<
  typeof TokenRequestSuccessResponseSchema
>

export const TwiMLResultSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.String.annotate({
      description: 'set of special TwiML instructions defined by Twilio that will be executed',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'TwiMLResult' })

export type TwiMLResult = Schema.Schema.Type<typeof TwiMLResultSchema>

export const TwilioDebuggingEventRequestSchema = Schema.Struct({
  accountSid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the account that generated the Debugger event',
      jsonSchemaExamples: ['ACxxxxxxxxxxxxxxxxxxxxxxxx'],
    }),
  ),
  level: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Severity of the Debugger event. Possible values are Error and Warning',
      jsonSchemaExamples: ['Error'],
    }),
  ),
  parentAccountSid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of the Parent Account. This parameter only exists if the above account is a sub account',
      jsonSchemaExamples: ['ACxxxxxxxxxxxxxxxxxxxxxxxx'],
    }),
  ),
  payload: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSON data specific to the Debugging Event. More details - https://www.twilio.com/docs/usage/troubleshooting/debugging-event-webhooks#payload',
      jsonSchemaExamples: [
        '{resource_sid: CAxxxx, service_sid: SSxxxx, error_code: 13227 ,webhook: null, more_info: {  Msg : No International Permission. , ErrorCode : 13227 , LogLevel : WARN }}',
      ],
    }),
  ),
  payloadType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the payload',
      jsonSchemaExamples: ['application/json'],
    }),
  ),
  sid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the Debugger event',
      jsonSchemaExamples: ['NOxxxxx'],
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time of occurrence of the Debugger event',
      jsonSchemaExamples: ['2020-01-01T23:28:54.000Z'],
    }),
  ),
})
  .annotate({
    description: 'Information about errors and warnings which could occur on Twilio account',
  })
  .annotate({ identifier: 'TwilioDebuggingEventRequest' })

export type TwilioDebuggingEventRequest = Schema.Schema.Type<
  typeof TwilioDebuggingEventRequestSchema
>

export const TwilioIncomingMessageCallbackRequestSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The body of the text message being sent' }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of the sender in E.164 format' }),
  ),
}).annotate({ identifier: 'TwilioIncomingMessageCallbackRequest' })

export type TwilioIncomingMessageCallbackRequest = Schema.Schema.Type<
  typeof TwilioIncomingMessageCallbackRequestSchema
>

export const TwilioIncomingVoiceCallbackRequestSchema = Schema.Struct({
  digits: Schema.optionalKey(
    Schema.String.annotate({ description: 'Any digits the caller has entered on their phone' }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of the caller in E.164 format' }),
  ),
}).annotate({ identifier: 'TwilioIncomingVoiceCallbackRequest' })

export type TwilioIncomingVoiceCallbackRequest = Schema.Schema.Type<
  typeof TwilioIncomingVoiceCallbackRequestSchema
>

export const TwilioInteractionCallbackRequestSchema = Schema.Struct({
  inboundParticipantSid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SID of the inbound Participant resource' }),
  ),
  inboundResourceSid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SID of the inbound resource' }),
  ),
  inboundResourceStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'The inbound resource status of the Interaction' }),
  ),
  inboundResourceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The inbound resource type' }),
  ),
  inboundResourceUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the Twilio inbound resource' }),
  ),
  interactionAccountSid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The SID of the Account that created the Interaction resource',
    }),
  ),
  interactionData: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A JSON string that includes the message body of message interactions',
    }),
  ),
  interactionDateCreated: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date and time when the resource was created' }),
  ),
  interactionDateUpdated: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date and time when the resource was last updated' }),
  ),
  interactionServiceSid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SID of the parent Service resource' }),
  ),
  interactionSessionSid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SID of the parent Session resource' }),
  ),
  interactionSid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique string to identify the Interaction resource',
    }),
  ),
  interactionType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Type of the Interaction' }),
  ),
  outboundParticipantSid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SID of the outbound Participant' }),
  ),
  outboundResourceSid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SID of the outbound resource' }),
  ),
  outboundResourceStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'The outbound resource status of the Interaction' }),
  ),
  outboundResourceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The outbound resource type' }),
  ),
  outboundResourceUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the Twilio outbound resource' }),
  ),
}).annotate({ identifier: 'TwilioInteractionCallbackRequest' })

export type TwilioInteractionCallbackRequest = Schema.Schema.Type<
  typeof TwilioInteractionCallbackRequestSchema
>

export const TwilioProxyOutOfSessionCallbackRequestSchema = Schema.Struct({
  callSid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the call, generated by Twilio',
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number the call or text message is from in E.164 format',
    }),
  ),
  sessionDateEnded: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time in which the proxy session ended',
    }),
  ),
  sessionSid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the proxy session, generated by Twilio',
    }),
  ),
  smsSid: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique identifier for the sms, generated by Twilio' }),
  ),
}).annotate({ identifier: 'TwilioProxyOutOfSessionCallbackRequest' })

export type TwilioProxyOutOfSessionCallbackRequest = Schema.Schema.Type<
  typeof TwilioProxyOutOfSessionCallbackRequestSchema
>

export const UnauthorisedMarketingResponseSchema = (() => {
  const M0 = MarketingErrorResponseSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
    .annotate({ description: '401 Unauthorised Returned' })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    jsonSchemaExamples: [
      {
        errors: [{ description: 'Unauthorised', errorCode: '401' }],
        faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
        message: 'Unauthorised',
      },
    ],
  })
  .annotate({ identifier: 'UnauthorisedMarketingResponse' })

export type UnauthorisedMarketingResponse = Schema.Schema.Type<
  typeof UnauthorisedMarketingResponseSchema
>

export const UpdateModifierSchema = Schema.Struct({
  ModifierId: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'UpdateModifier' })

export type UpdateModifier = Schema.Schema.Type<typeof UpdateModifierSchema>

export const UpdateModifierGroupSchema = Schema.Struct({
  ModifierGroupId: Schema.optionalKey(Schema.String),
  Modifiers: Schema.optionalKey(Schema.Array(UpdateModifierSchema)),
}).annotate({ identifier: 'UpdateModifierGroup' })

export type UpdateModifierGroup = Schema.Schema.Type<typeof UpdateModifierGroupSchema>

export const UpdateRemovedIngredientSchema = Schema.Struct({
  Details: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UpdateRemovedIngredient' })

export type UpdateRemovedIngredient = Schema.Schema.Type<typeof UpdateRemovedIngredientSchema>

export const UpdateAddedProductSchema = Schema.Struct({
  Date: Schema.optionalKey(Schema.String.annotate({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  ModifierGroups: Schema.optionalKey(Schema.NullOr(Schema.Array(UpdateModifierGroupSchema))),
  ProductId: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
  RemovedIngredients: Schema.optionalKey(
    Schema.NullOr(Schema.Array(UpdateRemovedIngredientSchema)),
  ),
}).annotate({ identifier: 'UpdateAddedProduct' })

export type UpdateAddedProduct = Schema.Schema.Type<typeof UpdateAddedProductSchema>

export const UpdateDealGroupSchema = Schema.Struct({
  DealGroupId: Schema.optionalKey(Schema.String),
  Products: Schema.optionalKey(Schema.Array(UpdateAddedProductSchema)),
}).annotate({ identifier: 'UpdateDealGroup' })

export type UpdateDealGroup = Schema.Schema.Type<typeof UpdateDealGroupSchema>

export const UpdateAddedDealSchema = Schema.Struct({
  Date: Schema.optionalKey(Schema.String.annotate({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  DealGroups: Schema.optionalKey(Schema.Array(UpdateDealGroupSchema)),
  ProductId: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'UpdateAddedDeal' })

export type UpdateAddedDeal = Schema.Schema.Type<typeof UpdateAddedDealSchema>

export const UpdateRemovedSchema = Schema.Struct({
  BasketProductId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for a product in the basket. This is needed to support complex products to make sure remove/update is applied to the correct product.',
    }),
  ),
  Date: Schema.optionalKey(Schema.String.annotate({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
}).annotate({ identifier: 'UpdateRemoved' })

export type UpdateRemoved = Schema.Schema.Type<typeof UpdateRemovedSchema>

export const UpdateQuantitySchema = Schema.Struct({
  Change: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Value to apply to existing quantity.' }),
  ),
  Total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Value that replaces the current quantity.' }),
  ),
}).annotate({ identifier: 'UpdateQuantity' })

export type UpdateQuantity = Schema.Schema.Type<typeof UpdateQuantitySchema>

export const UpdateUpdatedDealSchema = Schema.Struct({
  BasketProductId: Schema.optionalKey(Schema.String),
  Date: Schema.optionalKey(Schema.String.annotate({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  DealGroups: Schema.optionalKey(Schema.Array(UpdateDealGroupSchema)),
  Quantity: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'UpdateUpdatedDeal' })

export type UpdateUpdatedDeal = Schema.Schema.Type<typeof UpdateUpdatedDealSchema>

export const UpdateDealSchema = Schema.Struct({
  Added: Schema.optionalKey(Schema.NullOr(Schema.Array(UpdateAddedDealSchema))),
  Removed: Schema.optionalKey(Schema.NullOr(Schema.Array(UpdateRemovedSchema))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.Array(UpdateUpdatedDealSchema))),
}).annotate({ identifier: 'UpdateDeal' })

export type UpdateDeal = Schema.Schema.Type<typeof UpdateDealSchema>

export const UpdateLocationSchema = Schema.Struct({
  GeoLocation: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        Date: Schema.optionalKey(Schema.String),
        Value: Schema.optionalKey(
          Schema.Struct({
            Latitude: Schema.optionalKey(Schema.Number),
            Longitude: Schema.optionalKey(Schema.Number),
          }).annotate({
            description: 'Not available across platform yet, but applied for future proofing.',
          }),
        ),
      }),
    ),
  ),
  ZipCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        Date: Schema.optionalKey(Schema.String),
        Value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({ identifier: 'UpdateLocation' })

export type UpdateLocation = Schema.Schema.Type<typeof UpdateLocationSchema>

export const UpdateMenuItemRequestSchema = Schema.Struct({
  Category: Schema.optionalKey(CategoryRequestSchema.annotate({ description: 'Category' })),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Description' })),
  HasAllergens: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this item has allergens' }),
  ),
  Id: Schema.optionalKey(Schema.String.annotate({ description: 'Id' })),
  Labels: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'Labels' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  OptionGroups: Schema.optionalKey(
    Schema.Array(UpdateModifierGroupRequestSchema).annotate({ description: 'Option Groups' }),
  ),
  PreferenceGroups: Schema.optionalKey(
    Schema.Array(UpdateModifierGroupRequestSchema).annotate({ description: 'Preference Groups' }),
  ),
  ReceiptNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The receipt or kitchen number' }),
  ),
  Variations: Schema.optionalKey(
    Schema.Array(UpdateMenuItemVariationRequestSchema).annotate({ description: 'Variations' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Category: { Id: '10', Name: 'Lunches' },
        Description: 'Tasty burrito',
        HasAllergens: false,
        Id: '1',
        Labels: ['Vegetarian'],
        Name: 'Burrito',
        OptionGroups: [
          {
            Id: '14',
            Modifiers: [
              {
                Id: '5',
                Name: 'Plain',
                Variations: [
                  {
                    AdditionPrice: 0,
                    ModifierGroupId: '2',
                    Selected: true,
                    VariationId: '3',
                    VariationName: 'Standard',
                  },
                ],
              },
              {
                Id: '6',
                Name: 'Pilau',
                Variations: [
                  {
                    AdditionPrice: 0,
                    ModifierGroupId: '2',
                    Selected: true,
                    VariationId: '3',
                    VariationName: 'Standard',
                  },
                ],
              },
            ],
            Name: 'Rice',
          },
        ],
        PreferenceGroups: [
          {
            Id: '13',
            Modifiers: [
              {
                Id: '1',
                Name: 'Green',
                Variations: [
                  {
                    AdditionPrice: 0.3,
                    ModifierGroupId: '2',
                    Selected: true,
                    VariationId: '3',
                    VariationName: 'Standard',
                  },
                ],
              },
              {
                Id: '2',
                Name: 'Medium',
                Variations: [
                  {
                    AdditionPrice: 0.3,
                    ModifierGroupId: '2',
                    Selected: true,
                    VariationId: '3',
                    VariationName: 'Standard',
                  },
                ],
              },
              {
                Id: '3',
                Name: 'Spicy',
                Variations: [
                  {
                    AdditionPrice: 0.3,
                    ModifierGroupId: '2',
                    Selected: true,
                    VariationId: '3',
                    VariationName: 'Standard',
                  },
                ],
              },
            ],
            Name: 'Salsas',
          },
        ],
        ReceiptNumber: '123',
        Variations: [{ Id: '3', Name: 'Standard', Price: 6.99 }],
      },
    ],
  })
  .annotate({ identifier: 'UpdateMenuItemRequest' })

export type UpdateMenuItemRequest = Schema.Schema.Type<typeof UpdateMenuItemRequestSchema>

export const UpdateOrderAddressRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.Array(Schema.String).annotate({
      description: "An array of strings containing lines of the customer's order address.",
    }),
    city: Schema.String.annotate({
      description: "String value containing the city name of the customer's order address.",
    }),
    email: Schema.String.annotate({ description: "The customer's email address." }),
    geoPosition: Schema.NullOr(OrderGeoPositionSchema).annotate({
      description:
        "Geoposition object containing latitude and longitude values for the customer's order address",
    }),
    name: Schema.optionalKey(Schema.String.annotate({ description: "The customer's name." })),
    phoneNumber: Schema.String.annotate({ description: "The customer's phone number." }),
    polygonName: Schema.String.annotate({
      description:
        "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
    }),
    postCode: Schema.String.annotate({
      description: "String value containing the postcode of the customer's order address.",
    }),
    serviceType: Schema.optionalKey(
      Schema.Literals(['delivery', 'collection']).annotate({
        description: 'Service Type associated with the order details.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['orderable'].every((key) => key in input)))
  .annotate({
    description: 'The request object for setting the order address of a basket.',
    jsonSchemaExamples: [
      {
        address: ['123 Wye Avenue, Eaton'],
        city: 'Bristol',
        email: 'user@email.com',
        geoPosition: { latitude: 456.123, longitude: 123.456 },
        name: 'J.E.Hungerton',
        orderable: true,
        phoneNumber: '0123456789',
        polygonName: 'BS1 1AA',
        postCode: 'BS1 1AA',
        serviceType: 'delivery',
      },
    ],
  })
  .annotate({ identifier: 'UpdateOrderAddressRequest' })

export type UpdateOrderAddressRequest = Schema.Schema.Type<typeof UpdateOrderAddressRequestSchema>

export const UpdateOrderDetailsSchema = Schema.Struct({
  Location: Schema.optionalKey(Schema.NullOr(UpdateLocationSchema)),
}).annotate({ identifier: 'UpdateOrderDetails' })

export type UpdateOrderDetails = Schema.Schema.Type<typeof UpdateOrderDetailsSchema>

export const UpdateOrderTimeRequestSchema = Schema.Struct({
  asap: Schema.Boolean.annotate({
    description: 'True if the user has selected as soon as possible on the order, else false',
  }),
  dateTime: Schema.String.annotate({ description: 'The order time to set for the basket.' }),
  menuId: Schema.String.annotate({
    description: 'The menu id that orderability of a basket is calculated against',
  }),
})
  .annotate({
    description: 'The request object for setting the order time for a basket.',
    jsonSchemaExamples: [{ asap: true, dateTime: '2020-02-05T16:26:30+0000', menuId: '12345' }],
  })
  .annotate({ identifier: 'UpdateOrderTimeRequest' })

export type UpdateOrderTimeRequest = Schema.Schema.Type<typeof UpdateOrderTimeRequestSchema>

export const UpdatePasswordResetFlowResponseSchema = Schema.Struct({
  accessCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The One Time Access Code (OTAC).' }),
  ),
  expiry: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The expiry of the OTAC.',
      jsonSchemaExamples: ['2021-01-20T19:35:13.643Z'],
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      { accessCode: '8It2lEaJjG82nJtxO00Iab0CoF0=', expiry: '2021-01-20T19:35:13.643Z' },
    ],
  })
  .annotate({ identifier: 'UpdatePasswordResetFlowResponse' })

export type UpdatePasswordResetFlowResponse = Schema.Schema.Type<
  typeof UpdatePasswordResetFlowResponseSchema
>

export const UpdateUpdatedProductSchema = Schema.Struct({
  BasketProductId: Schema.optionalKey(Schema.String),
  Date: Schema.optionalKey(Schema.String.annotate({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  ModifierGroups: Schema.optionalKey(Schema.NullOr(Schema.Array(UpdateModifierGroupSchema))),
  Quantity: Schema.optionalKey(Schema.Struct({})),
  RemovedIngredients: Schema.optionalKey(
    Schema.NullOr(Schema.Array(UpdateRemovedIngredientSchema)),
  ),
}).annotate({ identifier: 'UpdateUpdatedProduct' })

export type UpdateUpdatedProduct = Schema.Schema.Type<typeof UpdateUpdatedProductSchema>

export const UpdateProductSchema = Schema.Struct({
  Added: Schema.optionalKey(Schema.NullOr(Schema.Array(UpdateAddedProductSchema))),
  Removed: Schema.optionalKey(Schema.NullOr(Schema.Array(UpdateRemovedSchema))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.Array(UpdateUpdatedProductSchema))),
}).annotate({ identifier: 'UpdateProduct' })

export type UpdateProduct = Schema.Schema.Type<typeof UpdateProductSchema>

export const UpdateRequestSchema = Schema.Struct({
  BasketId: Schema.optionalKey(Schema.String),
  Deal: Schema.optionalKey(Schema.NullOr(UpdateDealSchema)),
  OrderDetails: Schema.optionalKey(
    Schema.NullOr(UpdateOrderDetailsSchema).annotate({
      description: 'Information needed to allow an order to be placed on a basket.',
    }),
  ),
  Product: Schema.optionalKey(Schema.NullOr(UpdateProductSchema)),
  SelectedServiceType: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        Date: Schema.optionalKey(Schema.String),
        Value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})
  .annotate({ description: 'The request object for updating a basket.' })
  .annotate({ identifier: 'UpdateRequest' })

export type UpdateRequest = Schema.Schema.Type<typeof UpdateRequestSchema>

export const UserRoleSchema = Schema.Literals(['System', 'Operations', 'Restaurant'])
  .annotate({
    description:
      '\n- `System` : Role for an automated process action.\n- `Operations` : Role for an operations user action.\n- `Restaurant` : Role for a restaurant owner/employee user action.',
  })
  .annotate({ identifier: 'UserRole' })

export type UserRole = Schema.Schema.Type<typeof UserRoleSchema>

export const ValidationErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    attemptedValue: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The property value that caused the failure',
      }),
    ),
    customState: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Custom state associated with the failure',
      }),
    ),
    errorCode: Schema.optionalKey(Schema.String.annotate({ description: 'The error code' })),
    errorMessage: Schema.optionalKey(Schema.String.annotate({ description: 'The error message' })),
    formattedMessageArguments: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Custom formatted validator messages with placeholders',
      }),
    ),
    formattedMessagePlaceHolderValues: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'The values for placeholders in the formatted messages',
      }),
    ),
    propertyName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the property causing the failure' }),
    ),
    resourceName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The resource name used for building the message',
      }),
    ),
    severity: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Severity of a validation rule. Will always be 0 (Error).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'attemptedValue',
          'customState',
          'errorCode',
          'errorMessage',
          'formattedMessageArguments',
          'formattedMessagePlaceHolderValues',
          'propertyName',
          'resourceName',
          'severity',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        attemptedValue: null,
        customState: null,
        errorCode: 'NotEmptyValidator',
        errorMessage: 'TestProperty is empty',
        formattedMessageArguments: [],
        formattedMessagePlaceHolderValues: { PropertyName: 'User Role', PropertyValue: null },
        propertyName: 'TestProperty',
        resourceName: null,
        severity: 0,
      },
    ],
  })
  .annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const ValiditySchema = Schema.StructWithRest(
  Schema.Struct({
    CuisineIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'The cuisine ids the voucher is valid for',
      }),
    ),
    EndDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'The end date of the voucher' }),
    ),
    MinimumSpend: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'The minimum spend to use the voucher',
      }),
    ),
    OrderNumberValidity: Schema.optionalKey(
      Schema.NullOr(Schema.Union([OrderNumberValiditySchema])).annotate({
        description:
          'The number of orders a customer has placed to satisfy the requirements of the voucher',
      }),
    ),
    PaymentOptionTypes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'The payment options the voucher is restricted to',
      }),
    ),
    Platform: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The order platform using the voucher',
      }),
    ),
    PostCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The post code applicable to the order',
      }),
    ),
    RestaurantIds: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A comma separate list of restaurant ids',
      }),
    ),
    RestrictedToConsumerStatus: Schema.optionalKey(
      Schema.NullOr(Schema.Union([ConsumerStatusSchema])).annotate({
        description: 'Whether the voucher is restricted to new customers, returning customers etc',
      }),
    ),
    ServiceType: Schema.optionalKey(
      Schema.NullOr(Schema.Union([ServiceTypeSchema])).annotate({
        description: 'The service type for the voucher (e.g. Delivery, collection)',
      }),
    ),
    StartDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'The start date of the voucher' }),
    ),
    ValidFromHour: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Whether time the voucher is valid from',
      }),
    ),
    ValidOnDays: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DayOfWeekSchema)).annotate({
        description: 'The days of the week the voucher is valid on',
      }),
    ),
    ValidToHour: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Whether time the voucher is valid to',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'CuisineIds',
          'EndDate',
          'MinimumSpend',
          'OrderNumberValidity',
          'PaymentOptionTypes',
          'Platform',
          'PostCode',
          'RestaurantIds',
          'RestrictedToConsumerStatus',
          'ServiceType',
          'StartDate',
          'ValidFromHour',
          'ValidOnDays',
          'ValidToHour',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Validity' })

export type Validity = Schema.Schema.Type<typeof ValiditySchema>

export const VariationReorderModifierSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.String.annotate({ description: 'A unique identifier for the variation modifier.' }),
    ),
    Quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'How many of the modifier were previously added to the variation.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'Quantity'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VariationReorderModifier' })

export type VariationReorderModifier = Schema.Schema.Type<typeof VariationReorderModifierSchema>

export const VariationReorderModifierGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier for a modifier group.' }),
    ),
    Modifiers: Schema.optionalKey(
      Schema.Array(VariationReorderModifierSchema).annotate({
        description: 'A list of modifiers applied in this modifier group. 20 items maximum.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'Modifiers'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VariationReorderModifierGroup' })

export type VariationReorderModifierGroup = Schema.Schema.Type<
  typeof VariationReorderModifierGroupSchema
>

export const VariationReorderVariationSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier for the variation.' }),
    ),
    ModifierGroups: Schema.optionalKey(
      Schema.Array(VariationReorderModifierGroupSchema).annotate({
        description:
          'A list of all the modifiers previously applied to the variation. 20 items maximum.',
      }),
    ),
    Quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'How many of the variation were previously ordered.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'ModifierGroups', 'Quantity'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VariationReorderVariation' })

export type VariationReorderVariation = Schema.Schema.Type<typeof VariationReorderVariationSchema>

export const VariationReorderDealGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier for a deal group.' }),
    ),
    Variations: Schema.optionalKey(
      Schema.Array(VariationReorderVariationSchema).annotate({
        description: 'A list of variations in the deal group. 20 items maximum.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Id', 'Variations'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VariationReorderDealGroup' })

export type VariationReorderDealGroup = Schema.Schema.Type<typeof VariationReorderDealGroupSchema>

export const VariationReorderDealSchema = Schema.StructWithRest(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          DealGroups: Schema.optionalKey(
            Schema.Array(VariationReorderDealGroupSchema).annotate({
              description: 'A list of all the deal groups attached to a deal. 20 items maximum.',
            }),
          ),
          Quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'How many of the deal were previously ordered. When re-adding to basket this is the number that should be added.',
            }),
          ),
          Rank: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The position in the deal in the list. The data list is ordered by this ascending.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['DealGroups', 'Quantity', 'Rank'].includes(key)),
          ),
        )
        .annotate({ description: 'An object containing all the attributes of a Deal' }),
    ),
    Id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier for the deal.' }),
    ),
    Type: Schema.optionalKey(
      Schema.String.annotate({
        description: "The type of the object. This will always be 'deal'.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Attributes', 'Id', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VariationReorderDeal' })

export type VariationReorderDeal = Schema.Schema.Type<typeof VariationReorderDealSchema>

export const VariationReorderRankedVariationSchema = Schema.StructWithRest(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          ModifierGroups: Schema.optionalKey(
            Schema.Array(VariationReorderModifierGroupSchema).annotate({
              description:
                'A list of all the modifiers previously applied to the variation. 20 items maximum.',
            }),
          ),
          Quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'How many of the variation were previously ordered. When re-adding to basket, this is the number that should be added.',
            }),
          ),
          Rank: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The position in the variation in the array. The data array is ordered by this ascending.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['ModifierGroups', 'Quantity', 'Rank'].includes(key)),
          ),
        )
        .annotate({ description: 'An object containing all the attributes of a Deal' }),
    ),
    Id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier for the variation.' }),
    ),
    Type: Schema.optionalKey(
      Schema.String.annotate({
        description: "The type of the object. This will always be 'variation'.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['Attributes', 'Id', 'Type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VariationReorderRankedVariation' })

export type VariationReorderRankedVariation = Schema.Schema.Type<
  typeof VariationReorderRankedVariationSchema
>

export const VoucherStatesSchema = Schema.Literals([0, 1, 2])
  .annotate({ description: '' })
  .annotate({ identifier: 'VoucherStates' })

export type VoucherStates = Schema.Schema.Type<typeof VoucherStatesSchema>

export const VoucherLockSchema = Schema.StructWithRest(
  Schema.Struct({
    Consumed: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'The UTC date it was consumed' }),
    ),
    ConsumerStatus: Schema.optionalKey(
      Schema.NullOr(Schema.Union([ConsumerStatusSchema])).annotate({
        description: 'The Customer Status (i.e. new customers, returning customers etc)',
      }),
    ),
    CuisinesIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({ description: 'The number of orders' }),
    ),
    CustomerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The Customer Id the voucher is locked to',
      }),
    ),
    DeliveryFee: Schema.optionalKey(Schema.Number.annotate({ description: 'The delivery fee' })),
    DiscountApplied: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The Discount Applied' }),
    ),
    Locked: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'The UTC date it was locked' }),
    ),
    NumberOfOrders: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'The number of orders',
      }),
    ),
    OrderAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'The order amount' })),
    OrderId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The Order Id the voucher is locked to',
      }),
    ),
    OrderPlacedDateWithUtcOffset: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'The order placed date' }),
    ),
    PaymentOptionType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The payment option' }),
    ),
    Platform: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The order platform' }),
    ),
    PostCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The post code' }),
    ),
    RestaurantId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The restaurant id' }),
    ),
    ServiceType: Schema.optionalKey(
      Schema.NullOr(Schema.Union([ServiceTypeSchema])).annotate({
        description: 'The service type (i.e. Delivery, Collection)',
      }),
    ),
    State: Schema.optionalKey(VoucherStatesSchema.annotate({ description: 'The current state' })),
    VoucherId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The voucher id' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Consumed',
          'ConsumerStatus',
          'CuisinesIds',
          'CustomerId',
          'DeliveryFee',
          'DiscountApplied',
          'Locked',
          'NumberOfOrders',
          'OrderAmount',
          'OrderId',
          'OrderPlacedDateWithUtcOffset',
          'PaymentOptionType',
          'Platform',
          'PostCode',
          'RestaurantId',
          'ServiceType',
          'State',
          'VoucherId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'VoucherLock' })

export type VoucherLock = Schema.Schema.Type<typeof VoucherLockSchema>

export const VoucherSchema = Schema.StructWithRest(
  Schema.Struct({
    Code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The voucher code' }),
    ),
    CodeType: Schema.optionalKey(
      CodeTypeSchema.annotate({ description: 'The type of voucher code' }),
    ),
    Created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The created time (UTC) of the voucher' }),
    ),
    CreatedBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The creator of the voucher' }),
    ),
    Id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The voucher id' }),
    ),
    Lock: Schema.optionalKey(
      Schema.NullOr(Schema.Union([VoucherLockSchema])).annotate({
        description: 'If the voucher is locked and what it is locked to',
      }),
    ),
    PaymentOptionTypes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'The payment options the voucher is restricted to',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['Code', 'CodeType', 'Created', 'CreatedBy', 'Id', 'Lock', 'PaymentOptionTypes'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'Voucher' })

export type Voucher = Schema.Schema.Type<typeof VoucherSchema>

export const VoucherGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    Archived: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the voucher group is flagged as archived' }),
    ),
    Created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The created time (UTC) of the voucher group' }),
    ),
    CreatedBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The creator of the voucher group' }),
    ),
    Discount: Schema.optionalKey(
      Schema.NullOr(Schema.Union([DiscountSchema])).annotate({
        description: 'The details of the discount (amount / type etc)',
      }),
    ),
    GroupType: Schema.optionalKey(
      GroupTypeSchema.annotate({
        description: 'The type of the voucher group (e.g. Dynamically Created Single Use)',
      }),
    ),
    Hidden: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the voucher group is flagged as hidden' }),
    ),
    Id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The Id of the voucher group',
      }),
    ),
    Name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The name of the voucher group' }),
    ),
    Source: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The source system creating the voucher group',
      }),
    ),
    StaticCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The static code of the voucher group (will be normalised as part of the creation)',
      }),
    ),
    Updated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The updated time (UTC) of the voucher group' }),
    ),
    Validity: Schema.optionalKey(
      Schema.NullOr(Schema.Union([ValiditySchema])).annotate({
        description: 'The parameters that determine the validity of the voucher group',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'Archived',
          'Created',
          'CreatedBy',
          'Discount',
          'GroupType',
          'Hidden',
          'Id',
          'Name',
          'Source',
          'StaticCode',
          'Updated',
          'Validity',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'VoucherGroup' })

export type VoucherGroup = Schema.Schema.Type<typeof VoucherGroupSchema>

export const WellKnownConfigurationResponseSchema = Schema.Struct({
  authorization_endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the authorisation endpoint.' }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL used to identify the issuer.' }),
  ),
  jwks_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL of the JSON Web Key Set. This contains the signing keys used to validate signatures.',
    }),
  ),
  response_types_supported: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'List containing the OAuth 2.0 `response_type` values which are supported.',
    }),
  ),
  scopes_supported: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'List containing the scope values that the server supports.',
    }),
  ),
  token_endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the token endpoint.' }),
  ),
  token_endpoint_auth_methods_supported: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'List containing the Client Authentication methods supported by this Token Endpoint.',
    }),
  ),
  userinfo_endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the user info endpoint.' }),
  ),
})
  .annotate({
    description: 'The success response object for the well-known endpoint.',
    jsonSchemaExamples: [
      {
        authorization_endpoint:
          'http://uk-tokenweb.cwa.je-labs.com/applications/tokenweb/authorize',
        issuer: 'http://uk-tokenweb.cwa.je-labs.com',
        jwks_uri: 'http://uk-tokenweb.cwa.je-labs.com/.well-known/jwks.json',
        response_types_supported: ['code'],
        scopes_supported: [''],
        token_endpoint: 'http://uk-tokenweb.cwa.je-labs.com/applications/tokenweb/token',
        token_endpoint_auth_methods_supported: ['client_secret_basic'],
        userinfo_endpoint: 'http://uk-tokenweb.cwa.je-labs.com/userinfo',
      },
    ],
  })
  .annotate({ identifier: 'WellKnownConfigurationResponse' })

export type WellKnownConfigurationResponse = Schema.Schema.Type<
  typeof WellKnownConfigurationResponseSchema
>

export const ZoneProfileSchema = Schema.Struct({
  averageAssignableJobLoad: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The burden over the couriers in a delivery zone. The average assignable job load is calculated by the sum of all jobs assigned to the couriers divided by the delivery zone's total assignable courier count.",
      jsonSchemaExamples: [0.7],
    }),
  ),
  bender: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Bender Enabled/Disabled status' }),
      ),
    }).annotate({ description: 'Bender On/Off object' }),
  ),
  ema: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The simple moving average is the usage for a given delivery zone, which is calculated by using the sum of all on-shift utilisation ( percentage of time a courier spends working on orders during their shift ) at the time, divided by the number of time periods gathered from all data points. Differently from simple moving average, exponential moving average also represents the usage however its equation places a greater weight on the most recent data points.',
      jsonSchemaExamples: [70],
    }),
  ),
  flexStateType: Schema.optionalKey(
    BenderFlexStateTypeSchema.annotate({
      description:
        'The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.',
    }),
  ),
  zoneId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Zone profile delivery zone id.',
      jsonSchemaExamples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
    }),
  ),
})
  .annotate({ description: 'The zone profile object for a given delivery zone.' })
  .annotate({ identifier: 'ZoneProfile' })

export type ZoneProfile = Schema.Schema.Type<typeof ZoneProfileSchema>

export const OrderAddressSchema = Schema.Struct({
  City: Schema.optionalKey(Schema.String),
  Geolocation: Schema.optionalKey(
    Schema.Struct({
      Latitude: Schema.optionalKey(Schema.Number),
      Longitude: Schema.optionalKey(Schema.Number),
    }),
  ),
  Lines: Schema.optionalKey(Schema.Array(Schema.String)),
  PostalCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'order-address' })

export type OrderAddress = Schema.Schema.Type<typeof OrderAddressSchema>

type OrderItem2Type = readonly {
  Items?: Schema.Schema.Type<typeof OrderItem2Schema>
  Name?: string
  Quantity?: number
  Reference?: string
  TotalPrice?: number
  UnitPrice?: number
}[]

export const OrderItem2Schema: Schema.Codec<OrderItem2Type, unknown> = Schema.Array(
  Schema.Struct({
    Items: Schema.optionalKey(Schema.suspend(() => OrderItem2Schema)),
    Name: Schema.optionalKey(Schema.String),
    Quantity: Schema.optionalKey(Schema.Number),
    Reference: Schema.optionalKey(Schema.String),
    TotalPrice: Schema.optionalKey(Schema.Number),
    UnitPrice: Schema.optionalKey(Schema.Number),
  }),
).annotate({ identifier: 'order-item' })

export type OrderItem2 = Schema.Schema.Type<typeof OrderItem2Schema>

export const OrderItemRestrictionSchema = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literal('Alcohol').annotate({
      description:
        "The type of restricted item contained in the order. The only supported value is 'Alcohol'.",
    }),
  ),
}).annotate({ identifier: 'order-item-restriction' })

export type OrderItemRestriction = Schema.Schema.Type<typeof OrderItemRestrictionSchema>

export const AcceptanceRequestedSchema = Schema.Struct({
  Currency: Schema.optionalKey(Schema.String),
  Customer: Schema.optionalKey(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.NullOr(Schema.Number)),
      Name: Schema.optionalKey(Schema.String),
      PreviousRestaurantOrderCount: Schema.optionalKey(
        Schema.Number.annotate({
          description: "The customer's previous total number of orders made to this restaurant",
        }),
      ),
      PreviousTotalOrderCount: Schema.optionalKey(
        Schema.Number.annotate({
          description: "The customer's previous total number of orders made to all restaurants",
        }),
      ),
    }),
  ),
  CustomerNotes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  FriendlyOrderReference: Schema.optionalKey(Schema.String),
  Fulfilment: Schema.optionalKey(
    Schema.Struct({
      Address: Schema.optionalKey(OrderAddressSchema),
      CustomerDueAsap: Schema.optionalKey(Schema.Boolean),
      CustomerDueDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Method: Schema.optionalKey(Schema.Literals(['Delivery', 'Collection'])),
      PhoneMaskingCode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Code to use when calling customer phone masking number about this order. null if phone masking not enabled',
        }),
      ),
      PhoneNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Customer phone number (will be phone masking number if enabled)',
        }),
      ),
      PreparationTime: Schema.optionalKey(Schema.String),
    }),
  ),
  IsTest: Schema.optionalKey(Schema.Boolean),
  Items: Schema.optionalKey(OrderItem2Schema),
  OrderId: Schema.optionalKey(Schema.String),
  Payment: Schema.optionalKey(
    Schema.Struct({
      Lines: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Paid: Schema.optionalKey(Schema.Boolean),
            Type: Schema.optionalKey(Schema.String),
            Value: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
    }),
  ),
  PlacedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  PriceBreakdown: Schema.optionalKey(
    Schema.Struct({
      Discount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
      Fees: Schema.optionalKey(
        Schema.Struct({
          Delivery: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          Other: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          ServiceCharge: Schema.optionalKey(Schema.NullOr(Schema.Number)),
        }),
      ),
      Items: Schema.optionalKey(Schema.NullOr(Schema.Number)),
      Taxes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
      Tips: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    }),
  ),
  Restaurant: Schema.optionalKey(
    Schema.Struct({
      Address: Schema.optionalKey(OrderAddressSchema),
      Id: Schema.optionalKey(Schema.String.annotate({ description: 'Restaurant Id' })),
      Name: Schema.optionalKey(Schema.String),
      PhoneNumber: Schema.optionalKey(Schema.String),
      Reference: Schema.optionalKey(Schema.String),
      TimeZone: Schema.optionalKey(Schema.String),
    }),
  ),
  Restrictions: Schema.optionalKey(
    Schema.Array(OrderItemRestrictionSchema).annotate({
      description: 'This is a list of types of restricted items contained in the order.',
    }),
  ),
  TotalPrice: Schema.optionalKey(Schema.Number),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Currency: 'GBP',
        Customer: {
          Id: 12345,
          Name: 'Bruce Wayne',
          PreviousRestaurantOrderCount: 5,
          PreviousTotalOrderCount: 83,
        },
        CustomerNotes: { noteForDelivery: 'delivery note', noteForRestaurant: 'restaurant note' },
        FriendlyOrderReference: 'REF0001',
        Fulfilment: {
          Address: {
            City: 'London',
            Geolocation: { Latitude: 51.51641, Longitude: -0.103198 },
            Lines: ['Fleet Place House', 'Fleet Pl'],
            PostalCode: 'EC4M 7RD',
          },
          CustomerDueAsap: false,
          CustomerDueDate: '2018-03-10T14:45:28Z',
          Method: 'Delivery',
          PhoneMaskingCode: '9999999',
          PhoneNumber: '+441234567890',
          PreparationTime: '0:23:32',
        },
        IsTest: true,
        Items: [
          {
            Items: [
              {
                Items: [],
                Name: 'Fries',
                Quantity: 1,
                Reference: '9876',
                Synonym: 'Regular',
                UnitPrice: 0,
              },
              {
                Items: [],
                Name: 'Pepsi',
                Quantity: 2,
                Reference: '6789',
                Synonym: '330ml',
                UnitPrice: 0,
              },
            ],
            Name: 'Chicken Box Meal',
            Quantity: 2,
            Reference: '1234',
            Synonym: '',
            TotalPrice: 10,
            UnitPrice: 5,
          },
          {
            Items: [],
            Name: 'Milkshake',
            Quantity: 1,
            Reference: '4321',
            Synonym: '',
            TotalPrice: 7.25,
            UnitPrice: 7.25,
          },
        ],
        OrderId: 'ABCD654321',
        Payment: {
          Lines: [
            { Paid: false, Type: 'AccountCredit', Value: 19.25 },
            { Paid: true, Type: 'CreditCard', Value: 19.25 },
          ],
        },
        PlacedDate: '2018-03-10T14:45:28Z',
        PriceBreakdown: {
          Discount: 0,
          Fees: { Delivery: 1, Other: 0, ServiceCharge: 0.5 },
          Items: 17.25,
          Taxes: 3.85,
          Tips: 0.5,
        },
        Restaurant: {
          Address: {
            City: 'London',
            Geolocation: { Latitude: 51.4484, Longitude: -0.1504 },
            Lines: ['Oldridge Road'],
            PostalCode: 'SW12 8PW',
          },
          Id: 'I12345',
          Name: 'Just Eat Test Restaurant',
          PhoneNumber: '+441200000000',
          Refererence: 'R99999',
          TimeZone: 'Australia/Sydney (IANA format)',
        },
        Restrictions: [{ Type: 'Alcohol' }],
        TotalPrice: 19.25,
      },
    ],
  })
  .annotate({ identifier: 'acceptance-requested' })

export type AcceptanceRequested = Schema.Schema.Type<typeof AcceptanceRequestedSchema>

export const Address2Schema = Schema.Struct({
  AddressLines: Schema.optionalKey(Schema.Array(Schema.String)),
  City: Schema.optionalKey(Schema.String),
  Postcode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'address' })

export type Address2 = Schema.Schema.Type<typeof Address2Schema>

export const LocationV2Schema = Schema.Struct({ Latitude: Schema.Number, Longitude: Schema.Number })
  .annotate({ jsonSchemaExamples: [{ Latitude: 51.51641, Longitude: -0.103198 }] })
  .annotate({ identifier: 'location-v2' })

export type LocationV2 = Schema.Schema.Type<typeof LocationV2Schema>

export const AddressV2Schema = Schema.StructWithRest(
  Schema.Struct({
    City: Schema.String,
    GeoLocation: Schema.optionalKey(LocationV2Schema),
    Lines: Schema.Array(Schema.String),
    PostalCode: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['Geolocation'].every((key) => key in input)))
  .annotate({ identifier: 'address-v2' })

export type AddressV2 = Schema.Schema.Type<typeof AddressV2Schema>

export const ApplicationStateSchema = Schema.Literals([
  'OpenApplication',
  'ManualInterventionRequired',
  'ReadyForInitialReview',
  'InitialReviewRejected',
  'ReadyForFinalReview',
  'FinalReviewRejected',
  'Approved',
])
  .annotate({ description: 'The application state i.e. Open, Approved etc.' })
  .annotate({ identifier: 'applicationState' })

export type ApplicationState = Schema.Schema.Type<typeof ApplicationStateSchema>

export const ApplicationSubmitResponseSchema = Schema.Struct({
  applicationState: Schema.optionalKey(
    ApplicationStateSchema.annotate({
      description: 'The current application state i.e. Open, Approved etc.',
    }),
  ),
}).annotate({ identifier: 'applicationSubmitResponse' })

export type ApplicationSubmitResponse = Schema.Schema.Type<typeof ApplicationSubmitResponseSchema>

export const AssessmentStatusTypesSchema = Schema.Literals([0, 1, 2, 3, 4])
  .annotate({
    description: 'Denotes the type of segmentation status that restaurant can have',
    jsonSchemaExamples: [1],
  })
  .annotate({ identifier: 'assessmentStatusTypes' })

export type AssessmentStatusTypes = Schema.Schema.Type<typeof AssessmentStatusTypesSchema>

export const AttemptedDeliveryCreatedSchema = Schema.Struct({
  OrderId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the order' })),
  Reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason for creating the attempted delivery' }),
  ),
  RestaurantId: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The id of the restaurant' }),
  ),
  Tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tenant associated with the order' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        OrderId: 'wiej234idf09i29jijgf4',
        Reason: 'Customer did not answer the door',
        RestaurantId: 110230,
        Tenant: 'uk',
      },
    ],
  })
  .annotate({ identifier: 'attempted-delivery-created' })

export type AttemptedDeliveryCreated = Schema.Schema.Type<typeof AttemptedDeliveryCreatedSchema>

export const AttemptedDeliveryResolvedSchema = Schema.Struct({
  OrderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the order for which an attempted delivery query has been resolved',
    }),
  ),
  Resolution: Schema.optionalKey(
    Schema.Struct({
      Cancellation: Schema.optionalKey(
        Schema.Struct({
          Reason: Schema.optionalKey(
            Schema.Literals([
              'new_address_not_within_area',
              'unable_to_reprepare',
              'driver_not_available',
              'area_unsafe',
              'customer_doesnt_want_anymore',
            ]).annotate({ description: 'The reason for cancelling the order' }),
          ),
        }).annotate({
          description:
            'The cancellation properties. Only required if the order has been cancelled, otherwise null',
        }),
      ),
      Redelivery: Schema.optionalKey(
        Schema.Struct({
          CustomerTimeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The IANA TZ database name of the time zone the customer that placed the order is in',
            }),
          ),
          NewDueDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Updated due date for delivery of the order in ISO 8601 format',
            }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['driver_at_address', 'repreparing']).annotate({
              description: 'The current status of the order',
            }),
          ),
        }).annotate({
          description:
            'The redelivery properties. Only required if the order is being redelivered, otherwise null',
        }),
      ),
      Type: Schema.optionalKey(
        Schema.Literals(['order_cancelled', 'redeliver_order']).annotate({
          description: 'The type of resolution to the query, either cancellation or redelivery',
        }),
      ),
    }).annotate({ description: 'Details of the resolution to the query' }),
  ),
  Tenant: Schema.optionalKey(
    Schema.Literals(['uk', 'dk', 'es', 'ie', 'it', 'no', 'au', 'nz']).annotate({
      description: 'The tenant of the restaurant the order was placed at',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        OrderId: 'wiej234idf09i29jijgf4',
        Resolution: {
          Redelivery: {
            CustomerTimeZone: 'Europe/London',
            NewDueDate: '2018-03-10T14:45:28Z',
            Status: 'repreparing',
          },
          Type: 'redeliver_order',
        },
        Tenant: 'uk',
      },
    ],
  })
  .annotate({ identifier: 'attempted-delivery-resolved' })

export type AttemptedDeliveryResolved = Schema.Schema.Type<typeof AttemptedDeliveryResolvedSchema>

export const AttemptedDeliveryResponseReceivedSchema = Schema.Struct({
  Notes: Schema.optionalKey(Schema.String),
  OrderId: Schema.optionalKey(Schema.String),
  Tenant: Schema.optionalKey(Schema.String),
  Update: Schema.optionalKey(Schema.String),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Notes: 'Please press 123 on the door',
        OrderId: 'wiej234idf09i29jijgf4',
        Tenant: 'uk',
        Update: 'Please redeliver',
      },
    ],
  })
  .annotate({ identifier: 'attempted-delivery-response-received' })

export type AttemptedDeliveryResponseReceived = Schema.Schema.Type<
  typeof AttemptedDeliveryResponseReceivedSchema
>

export const AvailabilityResultSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Error description when something went wrong or `unprocessedPartnerProductIds` any',
    }),
  ),
  processedPartnerProductIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of partner product identifiers that have been successfully processed',
    }),
  ),
  unprocessedPartnerProductIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of partner product identifiers that have not been processed',
    }),
  ),
}).annotate({ identifier: 'availability-result' })

export type AvailabilityResult = Schema.Schema.Type<typeof AvailabilityResultSchema>

export const AvailabilityResultErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Short error description' })),
}).annotate({ identifier: 'availability-result-error' })

export type AvailabilityResultError = Schema.Schema.Type<typeof AvailabilityResultErrorSchema>

export const BinaryObjectSchema = Schema.instanceOf(File).annotate({ identifier: 'binary-object' })

export type BinaryObject = Schema.Schema.Type<typeof BinaryObjectSchema>

export const LocationSchema = Schema.Struct({
  Accuracy: Schema.optionalKey(
    Schema.Number.annotate({
      description: "This should represent the accuracy of driver's location.",
    }),
  ),
  Heading: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'This should represent the degree of heading direction, for example, 0 is north, 90 is east.',
    }),
  ),
  Latitude: Schema.Number.annotate({
    description: "This should represent the latitude of the driver's location.",
  }),
  Longitude: Schema.Number.annotate({
    description: "This should represent the longitude of the driver's location.",
  }),
  Speed: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'This should represent the travel speed of the driver.',
    }),
  ),
})
  .annotate({
    description: 'GeoLocation object containing latitude and longitude values.',
    jsonSchemaExamples: [
      {
        Accuracy: 12.814,
        Heading: 357.10382,
        Latitude: 51.51641,
        Longitude: -0.103198,
        Speed: 8.68,
      },
    ],
  })
  .annotate({ identifier: 'location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const BulkDeliveryDetailsSchema = Schema.Struct({
  EtaAtDeliveryAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
      jsonSchemaExamples: ['2020-12-25T16:45:28.7537228+00:00'],
    }),
  ),
  EtaAtRestaurant: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
      jsonSchemaExamples: ['2020-12-25T16:30:28.7537228+00:00'],
    }),
  ),
  Location: Schema.optionalKey(LocationSchema),
  OrderId: Schema.optionalKey(Schema.String.annotate({ description: 'Just Eat order identifier' })),
  TimeStampWithUtcOffset: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'This should represent the bulk delivery updated timestamp.' }),
  ),
}).annotate({ identifier: 'bulk-delivery-details' })

export type BulkDeliveryDetails = Schema.Schema.Type<typeof BulkDeliveryDetailsSchema>

export const BulkDeliveryDetailsListSchema = Schema.Array(BulkDeliveryDetailsSchema).annotate({
  identifier: 'bulk-delivery-details-list',
})

export type BulkDeliveryDetailsList = Schema.Schema.Type<typeof BulkDeliveryDetailsListSchema>

export const CampaignIdSchema = Schema.Struct({
  campaignId: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the campaign' })),
}).annotate({ identifier: 'campaignId' })

export type CampaignId = Schema.Schema.Type<typeof CampaignIdSchema>

export const ConnectorderSchema = Schema.Struct({
  BasketInfo: Schema.optionalKey(
    Schema.Struct({
      BasketId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique Basket Id for the Order.',
          jsonSchemaExamples: ['ABCb8DzdnUy7G481b0JN5g'],
        }),
      ),
      DeliveryCharge: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Amount of cost that comes from delivery.',
          jsonSchemaExamples: [5],
        }),
      ),
      Discount: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The discount amount, used in conjunction with `DiscountType`.',
          jsonSchemaExamples: [4.78],
        }),
      ),
      Discounts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Discount: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The discount amount, used in conjunction with `DiscountType`.',
                jsonSchemaExamples: [10],
              }),
            ),
            DiscountType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The type of discount, e.g. a percentage or the order or fixed amount.',
                jsonSchemaExamples: ['Percent'],
              }),
            ),
            Id: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Basket item id.',
                jsonSchemaExamples: [21950],
              }),
            ),
            QualifyingValue: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The minimum order amount in order for this discount to be applicable.',
                jsonSchemaExamples: [4.78],
              }),
            ),
          }).annotate({ description: 'Discount data' }),
        ).annotate({ description: 'Any Discounts applied to the Order.' }),
      ),
      GroupedBasketItems: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            BasketItem: Schema.optionalKey(
              Schema.Struct({
                CombinedPrice: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Unit Price plus individual Meal Part item cost.',
                    jsonSchemaExamples: [3.58],
                  }),
                ),
                Discounts: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      Amount: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'Amount of the discount applied',
                          jsonSchemaExamples: [4.5],
                        }),
                      ),
                      DiscountType: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Type of the discount applied',
                          jsonSchemaExamples: ['Percent'],
                        }),
                      ),
                    }).annotate({ description: 'Discount data' }),
                  ).annotate({ description: 'Any discounts applied to this specific item.' }),
                ),
                MealParts: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      GroupId: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'The group Id.',
                          jsonSchemaExamples: [1],
                        }),
                      ),
                      MealPartId: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'The meal part Id.',
                          jsonSchemaExamples: [45822750],
                        }),
                      ),
                      Name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The name of the meal part.',
                          jsonSchemaExamples: ['Any Sides?'],
                        }),
                      ),
                      OptionalAccessories: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            Name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The name of the accessory.',
                                jsonSchemaExamples: ['Add Bacon'],
                              }),
                            ),
                            OptionalAccessoryId: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The accessory Id.',
                                jsonSchemaExamples: [56168],
                              }),
                            ),
                            Quantity: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The quantity of the accessory.',
                                jsonSchemaExamples: [1],
                              }),
                            ),
                            UnitPrice: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The unit price of the accessory.',
                                jsonSchemaExamples: [0.5],
                              }),
                            ),
                          }).annotate({ description: 'Optional accessory' }),
                        ).annotate({ description: 'Optional accessories' }),
                      ),
                      RequiredAccessories: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            GroupId: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The group Id of the accessory.',
                                jsonSchemaExamples: [3],
                              }),
                            ),
                            Name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The name of the accessory.',
                                jsonSchemaExamples: ['Coca-Cola Original Taste'],
                              }),
                            ),
                            RequiredAccessoryId: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The accessory Id.',
                                jsonSchemaExamples: [225025],
                              }),
                            ),
                            UnitPrice: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'The unit price of the accessory.',
                                jsonSchemaExamples: [0.16],
                              }),
                            ),
                          }).annotate({ description: 'Required accessory' }),
                        ).annotate({ description: 'Required accessories' }),
                      ),
                      Synonym: Schema.optionalKey(
                        Schema.String.annotate({ description: 'The synonym of the meal part.' }),
                      ),
                    }).annotate({ description: 'Meal part data' }),
                  ).annotate({ description: 'Represents sub-parts of a meal.' }),
                ),
                MenuCardNumber: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Menu card number.',
                    jsonSchemaExamples: ['1'],
                  }),
                ),
                MultiBuyDiscounts: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      Amount: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'Amount of the discount applied',
                          jsonSchemaExamples: [4.5],
                        }),
                      ),
                      DiscountType: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Type of the discount applied',
                          jsonSchemaExamples: ['Percent'],
                        }),
                      ),
                      OrderItemId: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Id of the Order item.' }),
                      ),
                      ProductTypeId: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'The Id of the product type the discount applies to.',
                        }),
                      ),
                    }).annotate({ description: 'Multi-purchase discount data' }),
                  ).annotate({ description: 'Any multi-purchase discounts applied to this item.' }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The Item name, e.g. Chicken Tikka Masala or Family Meal Deal 3.',
                    jsonSchemaExamples: ['Mini Fillet Burger'],
                  }),
                ),
                OptionalAccessories: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      Name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The name of the accessory.',
                          jsonSchemaExamples: ['Add Bacon'],
                        }),
                      ),
                      OptionalAccessoryId: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'The accessory Id.',
                          jsonSchemaExamples: [56168],
                        }),
                      ),
                      Quantity: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'The quantity of the accessory.',
                          jsonSchemaExamples: [1],
                        }),
                      ),
                      UnitPrice: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'The unit price of the accessory.',
                          jsonSchemaExamples: [0.5],
                        }),
                      ),
                    }).annotate({ description: 'Optional accessory' }),
                  ).annotate({
                    description:
                      'An option item added to the Basket Item, this may be options such as Garlic Bread or a bottle of Coke.',
                  }),
                ),
                ProductId: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Id of the Product.',
                    jsonSchemaExamples: [45858074],
                  }),
                ),
                ProductTypeId: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Id of the Product.',
                    jsonSchemaExamples: [428],
                  }),
                ),
                RequiredAccessories: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      GroupId: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'The group Id of the accessory.',
                          jsonSchemaExamples: [3],
                        }),
                      ),
                      Name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The name of the accessory.',
                          jsonSchemaExamples: ['Large Meal'],
                        }),
                      ),
                      RequiredAccessoryId: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'The accessory Id.',
                          jsonSchemaExamples: [225025],
                        }),
                      ),
                      UnitPrice: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'The unit price of the accessory.',
                          jsonSchemaExamples: [0.1],
                        }),
                      ),
                    }).annotate({ description: 'Required accessory' }),
                  ).annotate({
                    description:
                      'Items required as part of the Item, for example, Pizza base sauce.',
                  }),
                ),
                Synonym: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Legacy - ignore.' }),
                ),
                UnitPrice: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'The price of the item.',
                    jsonSchemaExamples: [1.79],
                  }),
                ),
              }).annotate({ description: 'An item in the Basket.' }),
            ),
            CombinedPrice: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The total price of the Basket Item (including discounts).',
                jsonSchemaExamples: [3.58],
              }),
            ),
            MenuCardNumber: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Menu card number.',
                jsonSchemaExamples: ['1'],
              }),
            ),
            OrderSubId: Schema.optionalKey(
              Schema.Number.annotate({ description: 'Order `SubId`', jsonSchemaExamples: [0] }),
            ),
            Quantity: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The quantity of Basket Items requested.',
                jsonSchemaExamples: [2],
              }),
            ),
          }).annotate({ description: 'An item in the Basket.' }),
        ).annotate({ description: 'Grouped basket items' }),
      ),
      MenuId: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Id of the Restaurant's menu.",
          jsonSchemaExamples: [777890],
        }),
      ),
      MultiBuyDiscount: Schema.optionalKey(
        Schema.Number.annotate({ description: 'MultiBuy discount.', jsonSchemaExamples: [0] }),
      ),
      SubTotal: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The Basket total cost, excluding any discounts.',
          jsonSchemaExamples: [47.75],
        }),
      ),
      ToSpend: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Amount to spend.', jsonSchemaExamples: [0] }),
      ),
      Total: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Total price of the Order.',
          jsonSchemaExamples: [47.97],
        }),
      ),
    }).annotate({ description: 'Basket data' }),
  ),
  CustomerInfo: Schema.optionalKey(
    Schema.Struct({
      Address: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Customer Address. Note that Address is comma delimited.',
          jsonSchemaExamples: ['Fleet Place House, 2 Fleet Place, London'],
        }),
      ),
      City: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the city where the Customer is located.',
          jsonSchemaExamples: ['London'],
        }),
      ),
      DisplayPhoneNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: "The customer's masked phone number.",
          jsonSchemaExamples: ['(01) 872 7863'],
        }),
      ),
      Email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Email address for the Customer.',
          jsonSchemaExamples: ['contact@just-eat.com'],
        }),
      ),
      Id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The JUST EAT Customer Id.',
          jsonSchemaExamples: ['123456'],
        }),
      ),
      Latitude: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Customer address latitude. Will be 0 if not provided.',
          jsonSchemaExamples: [51.50015],
        }),
      ),
      LocationAccuracyDescription: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Location accuracy description',
          jsonSchemaExamples: ['ROOFTOP'],
        }),
      ),
      LocationAccuracyInMeters: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Accuracy of the location data in meters.',
          jsonSchemaExamples: [0],
        }),
      ),
      LocationSource: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Provider of the location data.',
          jsonSchemaExamples: ['GeodataGeocoder'],
        }),
      ),
      Longitude: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Customer address longitude. Will be 0 if not provided.',
          jsonSchemaExamples: [-0.12624],
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the Customer.',
          jsonSchemaExamples: ['Just Eat'],
        }),
      ),
      PhoneMaskingCode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Code to use when calling customer phone masked number (`DisplayPhoneNumber`) about this order. Null if phone masking not enabled',
          jsonSchemaExamples: ['444333222'],
        }),
      ),
      PhoneNumber: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The customer's unmasked phone number. Please don't expose this to drivers, instead use this number to provide your own phone masking number or use the JustEat masked number `DisplayPhoneNumber` below",
          jsonSchemaExamples: ['018727863'],
        }),
      ),
      Postcode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The post code where Customer is located.',
          jsonSchemaExamples: ['EC4M 7RF'],
        }),
      ),
      PreviousRestuarantOrderCount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The number of Orders the Customer has placed at this Restaurant via JUST EAT',
        }),
      ),
      TimeZone: Schema.optionalKey(
        Schema.String.annotate({
          description: "Customer timezone, e.g. 'Central European Standard Time'.",
          jsonSchemaExamples: ['GMT Standard Time'],
        }),
      ),
    }).annotate({ description: 'Customer data' }),
  ),
  CustomerOrderId: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'This is a deprecated customer-facing ID that we maintain to support existing implementations.',
      jsonSchemaExamples: [348322088],
      jsonSchemaDeprecated: true,
    }),
  ),
  FriendlyOrderReference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The customer facing identifier for the order, which should be used in any UI or receipts to identify the order to the customer, driver or restaurant. This identifier is not guaranteed to be globally unique.',
      jsonSchemaExamples: ['348322088'],
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for an order within the country. You can provide this ID whenever sending requests related to the order. Note that further messages from Just Eat relating to this order may not use this same identifier, use `OrderId` for a more consistent identifier.',
      jsonSchemaExamples: ['348322088'],
      jsonSchemaDeprecated: true,
    }),
  ),
  IsAMiniFistPumpOrder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Legacy Promotion - Ignore.',
      jsonSchemaDeprecated: true,
    }),
  ),
  Order: Schema.optionalKey(
    Schema.Struct({
      DueDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'Ignore - use `DueDateWithUtcOffset`.',
          jsonSchemaDeprecated: true,
        }),
      ),
      DueDateWithUtcOffset: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The DateTime when the Customer has been told they will receive the Order.',
        }),
      ),
      InitialDueDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'Ignore - use `IntialDueDateWithUtcOffset`.',
          jsonSchemaDeprecated: true,
        }),
      ),
      InitialDueDateWithUtcOffset: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'When the Customer was originally told the order would be delivered (prior to Restaurant adjustment)',
        }),
      ),
      NoteToRestaurant: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Notes from the customer about their order. In addition to notes for the restaurant, this field can also delivery instructions - and should be displayed to the delivery driver.',
          jsonSchemaExamples: ['Contact-free delivery'],
        }),
      ),
      PickupNoticePeriod: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Desired minimum amount of notice needed before the driver arrives to pickup the order at the restaurant. This is to allow restaurant enough time to prepare the order. If less notice is given the driver may have to wait for the order to be prepared. Field is in the format "hh:mm:ss"',
          jsonSchemaExamples: ['00:10:00'],
        }),
      ),
      PlacedDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Date Customer placed the order. Note that JUST EAT accepts pre-orders therefore there may be a significant difference between Placed Date and Due Date This Date/Time is set as UTC without an offset, regardless of Country.',
        }),
      ),
      PromptAsap: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Did the Customer request the Order to ready ASAP',
        }),
      ),
      RdsPickupTimeWithUtcOffset: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'When the Delivery Partner needs to be at the Restaurant to pickup the Order.',
        }),
      ),
      ServiceType: Schema.optionalKey(
        Schema.Literals(['Collection', 'Delivery']).annotate({ description: 'Type of the Order.' }),
      ),
    }).annotate({ description: 'Order data' }),
  ),
  OrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Globally unique Identifier for the order. Please use this whenever sending requests related to this order. Just Eat will provide this same identifier on any further messages relating to this order.',
      jsonSchemaExamples: ['ijdhpy7bdusgtc28bapspa'],
    }),
  ),
  OrderReference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is used to store external references to the order. This is defined by either Just Eat or the partner that created the order.',
      jsonSchemaExamples: ['39cce3f0-0278-dd25-ae32-e8effe1ce4eb'],
      jsonSchemaDeprecated: true,
    }),
  ),
  PaymentInfo: Schema.optionalKey(
    Schema.Struct({
      CashOnDelivery: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Is the Customer paying on Delivery.' }),
      ),
      DriverTipValue: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The value of the tip given to the Driver.',
          jsonSchemaExamples: [0],
        }),
      ),
      PaidDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'DateTime when the Order was Paid (excludes UTC offset).' }),
      ),
      PaymentLines: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            CardFee: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Was there a fee for the payment mechanism.',
                jsonSchemaExamples: [0.5],
              }),
            ),
            Type: Schema.optionalKey(
              Schema.Literal('Card').annotate({ description: 'How was the order Paid.' }),
            ),
            Value: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The value of the payment.',
                jsonSchemaExamples: [22.05],
              }),
            ),
          }).annotate({ description: 'Payment line data' }),
        ).annotate({ description: 'How the Customer has paid for the Order.' }),
      ),
      Total: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The total order value.',
          jsonSchemaExamples: [22.55],
        }),
      ),
      TotalComplementary: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Order amount covered by JUST EAT.',
          jsonSchemaExamples: [0],
        }),
      ),
    }).annotate({ description: 'Payment data' }),
  ),
  RestaurantInfo: Schema.optionalKey(
    Schema.Struct({
      AddressLines: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Address line',
            jsonSchemaExamples: ['Fleet Place House 2, Fleet Place, London'],
          }),
        ).annotate({ description: 'Restaurant address.' }),
      ),
      City: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the city where the Restaurant is located',
          jsonSchemaExamples: ['London'],
        }),
      ),
      DispatchMethod: Schema.optionalKey(
        Schema.String.annotate({
          description: '`DispatchMethod` to use.',
          jsonSchemaExamples: ['Phone'],
        }),
      ),
      EmailAddress: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Email address for the Restaurant.',
          jsonSchemaExamples: ['contact@testrestaurant.com'],
        }),
      ),
      Id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique ID of the Restaurant.',
          jsonSchemaExamples: ['123456'],
        }),
      ),
      Latitude: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Restaurant address latitude. Will be 0 if not provided.',
          jsonSchemaExamples: [51.50015],
        }),
      ),
      Longitude: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Restaurant address longitude. Will be 0 if not provided.',
          jsonSchemaExamples: [-0.12624],
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the Restaurant.',
          jsonSchemaExamples: ['Test Restaurant'],
        }),
      ),
      PhoneNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Restaurant phone number.',
          jsonSchemaExamples: ['07123456789'],
        }),
      ),
      PickupNotes: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Order pickup instructions for the Delivery Partner.',
          jsonSchemaExamples: ['Use the back entrance'],
        }),
      ),
      Postcode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The post code where Restaurant is located',
          jsonSchemaExamples: ['EC4M 7RF'],
        }),
      ),
    }).annotate({ description: 'Restaurant data' }),
  ),
  Restrictions: Schema.optionalKey(
    Schema.Array(OrderItemRestrictionSchema).annotate({
      description: 'This is a list of types of restricted items contained in the order.',
    }),
  ),
}).annotate({ identifier: 'connectorder' })

export type Connectorder = Schema.Schema.Type<typeof ConnectorderSchema>

export const ConnectorderListSchema = Schema.Array(ConnectorderSchema).annotate({
  identifier: 'connectorder-list',
})

export type ConnectorderList = Schema.Schema.Type<typeof ConnectorderListSchema>

export const ConsumerMarketingPreferencev2Schema = Schema.Struct({
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the consumer' }),
  ),
  updates: Schema.optionalKey(
    ConsumerMarketingPreferenceSchema.annotate({
      description: 'Collection of marketing channel subscription updates',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        emailAddress: 'consumer@just-eat.com',
        updates: [
          { channelName: 'Email', dateUpdated: '2020-07-20T15:07:23.000Z', isSubscribed: true },
        ],
      },
    ],
  })
  .annotate({ identifier: 'consumerMarketingPreferencev2' })

export type ConsumerMarketingPreferencev2 = Schema.Schema.Type<
  typeof ConsumerMarketingPreferencev2Schema
>

export const CreateAttemptedDeliverySchema = Schema.Struct({
  ReasonCode: Schema.optionalKey(
    Schema.Literals(['problem_with_address', 'no_answer']).annotate({
      description: 'The reason the attempted delivery event was created',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ ReasonCode: 'problem_with_address' }] })
  .annotate({ identifier: 'create-attempted-delivery' })

export type CreateAttemptedDelivery = Schema.Schema.Type<typeof CreateAttemptedDeliverySchema>

export const CreateDeliveryPoolSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the pool, used by operations teams, in reports, etc.',
  }),
  restaurants: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'A list of Just Eat restaurant ids served by the delivery pool.',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ name: 'Toronto - West', restaurants: [123, 456] }] })
  .annotate({ identifier: 'create-delivery-pool' })

export type CreateDeliveryPool = Schema.Schema.Type<typeof CreateDeliveryPoolSchema>

export const CustomerSchema = Schema.Struct({
  Address: Schema.optionalKey(Address2Schema),
  CustomerReference: Schema.optionalKey(Schema.String),
  Email: Schema.optionalKey(Schema.String),
  Location: Schema.optionalKey(LocationSchema),
  Name: Schema.optionalKey(Schema.String),
  PhoneNumber: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'customer' })

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const CustomerV2Schema = Schema.Struct({
  Address: AddressV2Schema,
  DisplayPhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If you implement phone masking provide a masked number here',
    }),
  ),
  Email: Schema.optionalKey(Schema.String),
  Name: Schema.String,
  PhoneNumber: Schema.String.annotate({ description: "The customer's real phone number" }),
}).annotate({ identifier: 'customer-v2' })

export type CustomerV2 = Schema.Schema.Type<typeof CustomerV2Schema>

export const ScoreTypesSchema = Schema.Literals([0, 1, 2])
  .annotate({
    description:
      'Represent the type of score data. Value of this field will depend on the category.',
    jsonSchemaExamples: [2],
  })
  .annotate({ identifier: 'scoreTypes' })

export type ScoreTypes = Schema.Schema.Type<typeof ScoreTypesSchema>

export const CustomerExperienceScoreDetailSchema = Schema.Struct({
  hasPassed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Represent if the restaurant has passed the customer experience score criteria',
    }),
  ),
  maximumScore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represent the maximum customer experience score that can be achieved by the restaurant',
    }),
  ),
  requiredScore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Represent the customer experience score required to pass the customer experience score criteria',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represent the customer experience score achieved by the restaurant',
    }),
  ),
  scoreType: Schema.optionalKey(
    ScoreTypesSchema.annotate({
      description:
        'Represent the type of score data. It would always be number (0) customer experience score.',
    }),
  ),
})
  .annotate({
    description:
      'Details of how customer experience score has contributed to get the segmentation status',
    jsonSchemaExamples: [
      { hasPassed: false, maximumScore: 50, requiredScore: 40, score: 12, scoreType: 0 },
    ],
  })
  .annotate({ identifier: 'customerExperienceScoreDetail' })

export type CustomerExperienceScoreDetail = Schema.Schema.Type<
  typeof CustomerExperienceScoreDetailSchema
>

export const DeliveryAbortWithReasonSchema = Schema.Struct({
  deliveryPartnerReasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The original reason code from the delivery partner',
      jsonSchemaExamples: ['package_damaged'],
    }),
  ),
  reason: Schema.optionalKey(
    Schema.Literals([
      'cancelled_by_requester',
      'package_not_available',
      'restaurant_closed',
      'package_damaged',
      'address_error',
      'driver_problem',
      'could_not_reach_customer',
      'technical_problem',
      'incorrect_package',
      'other',
    ]).annotate({
      description: 'The detailed Just Eat delivery partner cancellation reason code',
      jsonSchemaExamples: ['incorrect_package'],
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [{ deliveryPartnerReasonCode: 'courier_issue', reason: 'driver_problem' }],
  })
  .annotate({ identifier: 'delivery-abort-with-reason' })

export type DeliveryAbortWithReason = Schema.Schema.Type<typeof DeliveryAbortWithReasonSchema>

export const DeliveryDetailsSchema = Schema.Struct({
  Location: Schema.optionalKey(LocationSchema),
  TimeStampWithUtcOffset: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'This should represent the delivery detailed updated timestamp.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [{ TimeStampWithUtcOffset: '2018-03-10T14:45:28.7537228+00:00' }],
  })
  .annotate({ identifier: 'delivery-details' })

export type DeliveryDetails = Schema.Schema.Type<typeof DeliveryDetailsSchema>

export const VehicleDetailsSchema = Schema.Struct({
  Vehicle: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Motorbike'] })),
  VehicleRegistration: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['JU51 SAY'] }),
  ),
}).annotate({ identifier: 'vehicle-details' })

export type VehicleDetails = Schema.Schema.Type<typeof VehicleDetailsSchema>

export const DeliveryDriverAssignedDetailsSchema = Schema.Struct({
  DriverContactNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "This should represent the driver's contact number.",
      jsonSchemaExamples: ['07123456789'],
    }),
  ),
  DriverName: Schema.optionalKey(
    Schema.String.annotate({
      description: "This should represent the driver's name.",
      jsonSchemaExamples: ['David'],
    }),
  ),
  EtaAtDeliveryAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
      jsonSchemaExamples: ['2020-12-25T16:45:28.7537228+00:00'],
    }),
  ),
  EtaAtRestaurant: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
      jsonSchemaExamples: ['2020-12-25T15:30:28.7537228+00:00'],
    }),
  ),
  Location: Schema.optionalKey(LocationSchema),
  TimeStampWithUtcOffset: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'This should represent the driver assigned timestamp.',
      jsonSchemaExamples: ['2020-12-25T15:45:28.7537228+00:00'],
    }),
  ),
  VehicleDetails: Schema.optionalKey(VehicleDetailsSchema),
}).annotate({ identifier: 'delivery-driver-assigned-details' })

export type DeliveryDriverAssignedDetails = Schema.Schema.Type<
  typeof DeliveryDriverAssignedDetailsSchema
>

export const DeliveryDriverDetailsWithEtaSchema = Schema.Struct({
  EtaAtDeliveryAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
    }),
  ),
  Location: Schema.optionalKey(LocationSchema),
  TimeStampWithUtcOffset: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'This should represent the Eta calculated timestamp.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        EtaAtDeliveryAddress: '2018-03-10T15:45:28.7537228+00:00',
        Location: {
          Accuracy: 12.814,
          Heading: 357.10382,
          Latitude: 51.51641,
          Longitude: -0.103198,
          Speed: 8.68,
        },
        TimeStampWithUtcOffset: '2018-03-10T14:45:28.7537228+00:00',
      },
    ],
  })
  .annotate({ identifier: 'delivery-driver-details-with-eta' })

export type DeliveryDriverDetailsWithEta = Schema.Schema.Type<
  typeof DeliveryDriverDetailsWithEtaSchema
>

export const DeliveryDriverLocationSchema = Schema.Struct({
  EtaAtDeliveryAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
      jsonSchemaExamples: ['2020-12-25T16:45:28.7537228+00:00'],
    }),
  ),
  EtaAtRestaurant: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
      jsonSchemaExamples: ['2020-12-25T16:30:28.7537228+00:00'],
    }),
  ),
  Location: Schema.optionalKey(
    LocationSchema.annotate({
      jsonSchemaExamples: [
        {
          Accuracy: 12.814,
          Heading: 357.10382,
          Latitude: 51.51641,
          Longitude: -0.103198,
          Speed: 8.68,
        },
      ],
    }),
  ),
  TimeStampWithUtcOffset: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'This should represent the location updated timestamp.',
      jsonSchemaExamples: ['2020-12-25T15:45:28.7537228+00:00'],
    }),
  ),
}).annotate({ identifier: 'delivery-driver-location' })

export type DeliveryDriverLocation = Schema.Schema.Type<typeof DeliveryDriverLocationSchema>

export const DeliveryDriverUnassignedDetailsSchema = Schema.Struct({
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This should represent the comment on the unassignment.',
      jsonSchemaExamples: ['Order was not ready'],
    }),
  ),
  DriverContactNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "This should represent the driver's contact number.",
      jsonSchemaExamples: ['07123456789'],
    }),
  ),
  DriverName: Schema.optionalKey(
    Schema.String.annotate({
      description: "This should represent the driver's name.",
      jsonSchemaExamples: ['David McDriverson'],
    }),
  ),
  EtaAtDeliveryAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
      jsonSchemaExamples: ['2020-12-25T16:45:28.7537228+00:00'],
    }),
  ),
  EtaAtRestaurant: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
      jsonSchemaExamples: ['2020-12-25T16:30:28.7537228+00:00'],
    }),
  ),
  'Location:': Schema.optionalKey(
    LocationSchema.annotate({
      description:
        "This should represent the driver's geographic location (longitude and latitude)",
    }),
  ),
  Reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This should represent the delivery partner's reason for unassigning themselves from the order.",
      jsonSchemaExamples: ['package_not_ready'],
    }),
  ),
  TimeStampWithUtcOffset: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'This should represent the driver unassigned timestamp.',
      jsonSchemaExamples: ['2020-12-25T15:30:28.7537228+00:00'],
    }),
  ),
  UnassignedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This should represent the actor who triggered unassignment.',
      jsonSchemaExamples: ['operation'],
    }),
  ),
}).annotate({ identifier: 'delivery-driver-unassigned-details' })

export type DeliveryDriverUnassignedDetails = Schema.Schema.Type<
  typeof DeliveryDriverUnassignedDetailsSchema
>

export const DeliveryEtaMinutesSchema = Schema.NullOr(
  Schema.Struct({
    Approximate: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Approximate delivery eta in minutes',
      }),
    ),
    RangeLower: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Lower bound of delivery eta in minutes',
      }),
    ),
    RangeUpper: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Upper bound of delivery eta in minutes',
      }),
    ),
  }),
)
  .annotate({ jsonSchemaExamples: [{ Approximate: null, RangeLower: 35, RangeUpper: 50 }] })
  .annotate({ identifier: 'delivery-eta-minutes' })

export type DeliveryEtaMinutes = Schema.Schema.Type<typeof DeliveryEtaMinutesSchema>

export const DeliveryPoolSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the pool, used by operations teams, in reports, etc.',
    }),
  ),
  restaurants: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'A list of Just Eat restaurant ids served by the delivery pool.',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ name: 'Toronto - West', restaurants: [123, 456] }] })
  .annotate({ identifier: 'delivery-pool' })

export type DeliveryPool = Schema.Schema.Type<typeof DeliveryPoolSchema>

export const DeliveryPoolHoursSchema = Schema.Struct({
  friday: Schema.Struct({
    closed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
    ),
    poolTimes: Schema.Array(
      Schema.Struct({
        endTime: Schema.String.annotate({ description: 'pool end time for Friday (HH:mm)' }),
        startTime: Schema.String.annotate({ description: 'pool start time for Friday (HH:mm)' }),
      }),
    ).annotate({ description: 'pool start and end times for the day' }),
  }),
  monday: Schema.Struct({
    closed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
    ),
    poolTimes: Schema.Array(
      Schema.Struct({
        endTime: Schema.String.annotate({ description: 'pool end time for Monday (HH:mm)' }),
        startTime: Schema.String.annotate({ description: 'pool start time for Monday (HH:mm)' }),
      }),
    ).annotate({ description: 'pool start and end times for the day' }),
  }),
  saturday: Schema.Struct({
    closed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
    ),
    poolTimes: Schema.Array(
      Schema.Struct({
        endTime: Schema.String.annotate({ description: 'pool end time for Saturday (HH:mm)' }),
        startTime: Schema.String.annotate({ description: 'pool start time for Saturday (HH:mm)' }),
      }),
    ).annotate({ description: 'pool start and end times for the day' }),
  }),
  sunday: Schema.Struct({
    closed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
    ),
    poolTimes: Schema.Array(
      Schema.Struct({
        endTime: Schema.String.annotate({ description: 'pool end time for Sunday (HH:mm)' }),
        startTime: Schema.String.annotate({ description: 'pool start time for Sunday (HH:mm)' }),
      }),
    ).annotate({ description: 'pool start and end times for the day' }),
  }),
  thursday: Schema.Struct({
    closed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
    ),
    poolTimes: Schema.Array(
      Schema.Struct({
        endTime: Schema.String.annotate({ description: 'pool end time for Thursday (HH:mm)' }),
        startTime: Schema.String.annotate({ description: 'pool start time for Thursday (HH:mm)' }),
      }),
    ).annotate({ description: 'pool start and end times for the day' }),
  }),
  tuesday: Schema.Struct({
    closed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
    ),
    poolTimes: Schema.Array(
      Schema.Struct({
        endTime: Schema.String.annotate({ description: 'pool end time for Tuesday (HH:mm)' }),
        startTime: Schema.String.annotate({ description: 'pool start time for Tuesday (HH:mm)' }),
      }),
    ).annotate({ description: 'pool start and end times for the day' }),
  }),
  wednesday: Schema.Struct({
    closed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'true if the pool is closed for the day' }),
    ),
    poolTimes: Schema.Array(
      Schema.Struct({
        endTime: Schema.String.annotate({ description: 'pool end time for Wednesday (HH:mm)' }),
        startTime: Schema.String.annotate({ description: 'pool start time for Wednesday (HH:mm)' }),
      }),
    ).annotate({ description: 'pool start and end times for the day' }),
  }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        friday: { closed: false, poolTimes: [{ endTime: '01:00', startTime: '12:00' }] },
        monday: { closed: false, poolTimes: [{ endTime: '21:00', startTime: '09:00' }] },
        saturday: { closed: false, poolTimes: [{ endTime: '23:00', startTime: '11:00' }] },
        sunday: { closed: false, poolTimes: [{ endTime: '19:00', startTime: '13:00' }] },
        thursday: { closed: false, poolTimes: [{ endTime: '03:00', startTime: '12:00' }] },
        tuesday: { closed: true, poolTimes: [{ endTime: '19:00', startTime: '10:00' }] },
        wednesday: { closed: false, poolTimes: [{ endTime: '18:00', startTime: '08:00' }] },
      },
    ],
  })
  .annotate({ identifier: 'delivery-pool-hours' })

export type DeliveryPoolHours = Schema.Schema.Type<typeof DeliveryPoolHoursSchema>

export const DeliveryRestaurantslistSchema = Schema.Struct({
  restaurants: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'A list of Just Eat restaurant ids served by the pool.',
      jsonSchemaExamples: [[10202, 10203]],
    }),
  ),
}).annotate({ identifier: 'delivery-restaurantslist' })

export type DeliveryRestaurantslist = Schema.Schema.Type<typeof DeliveryRestaurantslistSchema>

export const DocumentContentTypeSchema = Schema.Literals([
  'image/jpeg',
  'image/png',
  'application/pdf',
  'application/msword',
])
  .annotate({
    description:
      'The content type of this document. Can be used by the client to display the file correctly',
  })
  .annotate({ identifier: 'documentContentType' })

export type DocumentContentType = Schema.Schema.Type<typeof DocumentContentTypeSchema>

export const DocumentMetadataSchema = Schema.Struct({
  contentType: Schema.optionalKey(
    DocumentContentTypeSchema.annotate({ description: 'Content type of the document' }),
  ),
  dateAdded: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the document is added [YYYY-MM-DDThh:mm:ssZ (UTC)]' }),
  ),
  documentKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key of document being added. This is the s3 object key that you have already added',
      jsonSchemaExamples: ['images/signup/menu-1.jpg'],
    }),
  ),
}).annotate({ identifier: 'documentMetadata' })

export type DocumentMetadata = Schema.Schema.Type<typeof DocumentMetadataSchema>

export const DocumentTypeSchema = Schema.Literals([
  'Menu',
  'PhotoId',
  'AddressProof',
  'FsaCertificate',
  'Logo',
  'OwnershipInfo',
  'Shopfront',
])
  .annotate({ description: 'The type of the document' })
  .annotate({ identifier: 'documentType' })

export type DocumentType = Schema.Schema.Type<typeof DocumentTypeSchema>

export const DocumentSchema = Schema.Struct({
  documentMetadata: Schema.optionalKey(
    DocumentMetadataSchema.annotate({ description: 'Metadata of document being added' }),
  ),
  documentType: Schema.optionalKey(
    DocumentTypeSchema.annotate({ description: 'Type of document being added' }),
  ),
}).annotate({ identifier: 'document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentLinkResponseSchema = Schema.Struct({
  documentKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the document' }),
  ),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Headers that will be passed when calling S3',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The signed URL for S3. It includes the random generated file name which is usually a GUID.',
    }),
  ),
  method: Schema.optionalKey(
    Schema.Literals(['GET', 'PUT', 'DELETE']).annotate({
      description: 'The method the client should use when calling S3',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        headers: { 'x-amz-meta-documenttype': 'Menu', 'x-amz-server-side-encryption': 'AES256' },
        href: 'https://s3.eu-west-1.amazonaws.com/uk/restaurants/restaurantId/fileName?X-Amz-Expires=180',
      },
    ],
  })
  .annotate({ identifier: 'documentLinkResponse' })

export type DocumentLinkResponse = Schema.Schema.Type<typeof DocumentLinkResponseSchema>

export const DocumentRejectionTypeSchema = Schema.Literals([
  'Other',
  'IncorrectDocument',
  'NotClearEnough',
  'Outdated',
  'NoOwnersName',
  'NoOwnersPhoto',
  'NoBusinessAddress',
  'NoBusinessName',
  'MissingPages',
  'Handwritten',
  'MissingInformation',
  'NoAllergenKey',
  'LogoNameDoesNotMatch',
  'CopyrightInfringement',
  'PhotoFromInternet',
])
  .annotate({ description: 'The rejection reason of a document' })
  .annotate({ identifier: 'documentRejectionType' })

export type DocumentRejectionType = Schema.Schema.Type<typeof DocumentRejectionTypeSchema>

export const DocumentReviewsSchema = Schema.Struct({
  rejectionReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        comment: Schema.optionalKey(
          Schema.String.annotate({ description: 'Any other review comments' }),
        ),
        type: Schema.optionalKey(DocumentRejectionTypeSchema),
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(10))
      .annotate({ description: 'An array of rejection reasons' }),
  ),
}).annotate({ identifier: 'documentReviews' })

export type DocumentReviews = Schema.Schema.Type<typeof DocumentReviewsSchema>

export const DocumentStateSchema = Schema.Literals([
  'NotAvailable',
  'Received',
  'ReadyForInitialReview',
  'InitialToBeRejected',
  'InitialNoIssuesFound',
  'InitialReviewRejected',
  'ReadyForFinalReview',
  'FinalReviewNoIssuesFound',
  'FinalReviewToBeRejected',
  'FinalReviewRejected',
  'Approved',
])
  .annotate({ description: 'The state of a document' })
  .annotate({ identifier: 'documentState' })

export type DocumentState = Schema.Schema.Type<typeof DocumentStateSchema>

export const DocumentStateUpdateSchema = Schema.Struct({
  documentState: Schema.optionalKey(
    DocumentStateSchema.annotate({ description: 'The new state of the document' }),
  ),
}).annotate({ identifier: 'documentStateUpdate' })

export type DocumentStateUpdate = Schema.Schema.Type<typeof DocumentStateUpdateSchema>

export const DriverLocationSchema = Schema.Struct({
  Location: Schema.optionalKey(LocationV2Schema),
  OrderId: Schema.optionalKey(Schema.String),
  TimeStamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'driver-location' })

export type DriverLocation = Schema.Schema.Type<typeof DriverLocationSchema>

export const DriverStatusSchema = Schema.Struct({
  DriverContactNumber: Schema.optionalKey(Schema.String),
  DriverName: Schema.optionalKey(Schema.String),
  EstimatedDeliveryTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  EstimatedPickupTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Event: Schema.optionalKey(
    Schema.Literals([
      'DriverAssigned',
      'DriverAtRestaurant',
      'OnItsWay',
      'AtDeliveryAddress',
      'Delivered',
    ]),
  ),
  OrderId: Schema.optionalKey(Schema.String),
  TimeStamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'driver-status' })

export type DriverStatus = Schema.Schema.Type<typeof DriverStatusSchema>

export const EmailaddressSchema = Schema.Struct({
  EmailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'An email address for an account.' }),
  ),
}).annotate({ identifier: 'emailaddress' })

export type Emailaddress = Schema.Schema.Type<typeof EmailaddressSchema>

export const EstimatedDeliveryTimeSchema = Schema.Struct({
  DurationInMinutes: Schema.optionalKey(Schema.String),
  RestaurantReference: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'estimated-delivery-time' })

export type EstimatedDeliveryTime = Schema.Schema.Type<typeof EstimatedDeliveryTimeSchema>

export const EstimatedTimeSchema = Schema.Struct({
  bestGuess: Schema.optionalKey(
    Schema.String.annotate({ description: 'Your best estimation (hh:mm:ss)' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ bestGuess: '00:35:00' }] })
  .annotate({ identifier: 'estimated-time' })

export type EstimatedTime = Schema.Schema.Type<typeof EstimatedTimeSchema>

export const EtaEstimateSchema = Schema.Struct({
  bestGuess: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
    }),
  ),
  estimatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'This is the time at which you are doing the estimation' }),
  ),
}).annotate({ identifier: 'eta-estimate' })

export type EtaEstimate = Schema.Schema.Type<typeof EtaEstimateSchema>

export const ExtensibleObjectSchema = Schema.Unknown.annotate({ identifier: 'extensibleObject' })

export type ExtensibleObject = Schema.Schema.Type<typeof ExtensibleObjectSchema>

export const Fee2Schema = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'fee' })

export type Fee2 = Schema.Schema.Type<typeof Fee2Schema>

export const FulfillmentSchema = Schema.Struct({
  Method: Schema.optionalKey(Schema.String),
  PickupTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Table: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'fulfillment' })

export type Fulfillment = Schema.Schema.Type<typeof FulfillmentSchema>

export const FulfilmentV2Schema = Schema.Struct({
  DueAsap: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If food should be delivered ASAP' }),
  ),
  DueDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time the customer expects the food. Time must be in the future' }),
  Method: Schema.Literals(['Delivery', 'Collection']),
})
  .annotate({
    jsonSchemaExamples: [
      { DueAsap: false, DueDate: '2020-01-01T09:00:00.000Z', Method: 'Delivery' },
    ],
  })
  .annotate({ identifier: 'fulfilment-v2' })

export type FulfilmentV2 = Schema.Schema.Type<typeof FulfilmentV2Schema>

export const HygieneSchemeSchema = Schema.Literals([0, 1, 2])
  .annotate({
    description: 'Denotes the type of hygiene scheme supported',
    jsonSchemaExamples: [1],
  })
  .annotate({ identifier: 'hygieneScheme' })

export type HygieneScheme = Schema.Schema.Type<typeof HygieneSchemeSchema>

export const HygieneScoreDetailSchema = Schema.Struct({
  hasPassed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Represent if the restaurant has passed the hygiene score criteria',
    }),
  ),
  maximumScore: Schema.optionalKey(
    Schema.NullOr(Schema.Union([Schema.Number, Schema.String, Schema.Struct({})])).annotate({
      description:
        'Represent the maximum hygiene score that can be achieved. Based in the score type value, type of this field can be string or number of in future anything else',
    }),
  ),
  requiredScore: Schema.optionalKey(
    Schema.Union([Schema.Number, Schema.String, Schema.Struct({})]).annotate({
      description:
        'Represent the hygiene score required to pass hygiene criteria. Based in the score type value, type of this field can be string or number of in future anything else',
    }),
  ),
  scheme: Schema.optionalKey(
    HygieneSchemeSchema.annotate({
      description: 'Represent the hygiene scheme used by the restaurant',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Union([Schema.Number, Schema.String, Schema.Struct({})]).annotate({
      description:
        'Represent the hygiene score achieved by restaurant. Based in the score type value, type of this field can be string or number of in future anything else',
    }),
  ),
  scoreType: Schema.optionalKey(
    ScoreTypesSchema.annotate({
      description:
        'Represent the type of score data. Value of this field will depend which hygiene method is supported by restaurant.',
    }),
  ),
})
  .annotate({
    description:
      'Details of hygiene rating experience score has contributed to get the segmentation status',
    jsonSchemaExamples: [
      { hasPassed: true, maximumScore: 5, requiredScore: 3, scheme: 1, score: 5, scoreType: 0 },
    ],
  })
  .annotate({ identifier: 'hygieneScoreDetail' })

export type HygieneScoreDetail = Schema.Schema.Type<typeof HygieneScoreDetailSchema>

export const InitialRestaurantRequestSchema = Schema.Struct({
  address: Schema.Struct({
    city: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the city the restaurant is located' }),
    ),
    lines: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(3))
        .annotate({ description: 'The address lines the restaurant is located' }),
    ),
    postalCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The post code the restaurant is located' }),
    ),
  }).annotate({ description: 'The address of the restaurant' }),
  name: Schema.String.annotate({ description: 'The name of the restaurant' }),
  owner: Schema.Struct({
    emailAddress: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of the restaurant owner' }),
    ),
    familyName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The last name of the restaurant owner' }),
    ),
    givenName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The first name of the restaurant owner' }),
    ),
    phoneNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The phone number of the restaurant owner' }),
    ),
  }).annotate({ description: 'The owner of the restaurant' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        address: {
          city: 'London',
          lines: ['Fleet Place House', 'Fleet Place'],
          postalCode: 'EC4M 7RF',
        },
        name: 'Test Restaurant',
        owner: { emailAddress: 'restaurant@example.com', phoneNumber: '0791231234' },
      },
    ],
  })
  .annotate({ identifier: 'initialRestaurantRequest' })

export type InitialRestaurantRequest = Schema.Schema.Type<typeof InitialRestaurantRequestSchema>

type Item2Type = {
  Description?: string
  Items?: readonly Schema.Schema.Type<typeof Item2Schema>[]
  OptionReference?: string
  Quantity?: number
  Reference?: string
}

export const Item2Schema: Schema.Codec<Item2Type, unknown> = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  Items: Schema.optionalKey(Schema.Array(Schema.suspend(() => Item2Schema))),
  OptionReference: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number),
  Reference: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'item' })

export type Item2 = Schema.Schema.Type<typeof Item2Schema>

type ItemV2Type = {
  Items?: readonly ItemV2Type[]
  Name?: string
  Quantity?: number
  Reference?: string
  UnitPrice?: number
}

export const ItemV2Schema: Schema.Codec<ItemV2Type, unknown> = Schema.Struct({
  Items: Schema.optionalKey(Schema.Array(Schema.suspend(() => ItemV2Schema))),
  Name: Schema.optionalKey(Schema.String),
  Quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Reference: Schema.optionalKey(Schema.String),
  UnitPrice: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'item-v2' })

export type ItemV2 = Schema.Schema.Type<typeof ItemV2Schema>

export const ItemsV2Schema = Schema.Struct({
  Items: Schema.optionalKey(Schema.Array(ItemV2Schema)),
  Name: Schema.String,
  Quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  Reference: Schema.String.annotate({ description: "The item's ID that you hold" }),
  TotalPrice: Schema.Number.annotate({
    description: 'Price of this item x quantity and all sub items',
  }),
  UnitPrice: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'items-v2' })

export type ItemsV2 = Schema.Schema.Type<typeof ItemsV2Schema>

export const LateOrderCompensationOptionsSchema = Schema.Array(
  LateOrderCompensationOptionSchema,
).annotate({ identifier: 'late-order-compensation-options' })

export type LateOrderCompensationOptions = Schema.Schema.Type<
  typeof LateOrderCompensationOptionsSchema
>

export const LateOrderCompensationQuery2Schema = Schema.Struct({
  compensationOptions: Schema.optionalKey(
    LateOrderCompensationOptionsSchema.annotate({
      description: 'List of possible options for compensation',
    }),
  ),
  orderId: Schema.optionalKey(Schema.String.annotate({ description: 'Just Eat order identifier' })),
  restaurantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Just Eat restaurant identifier' }),
  ),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tenant (Country) of order restaurant.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        CompensationOptions: [
          { Amount: 200, IsRecommended: false },
          { Amount: 300, IsRecommended: true },
          { Amount: 400, IsRecommended: false },
        ],
        OrderId: 'wiej234idf09i29jijgf4',
        RestaurantId: '110230',
        Tenant: 'uk',
      },
    ],
  })
  .annotate({ identifier: 'late-order-compensation-query' })

export type LateOrderCompensationQuery2 = Schema.Schema.Type<
  typeof LateOrderCompensationQuery2Schema
>

export const LateOrderQuerySchema = Schema.Struct({
  orderId: Schema.optionalKey(Schema.String.annotate({ description: 'Just Eat order identifier' })),
  restaurantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Just Eat restaurant identifier' }),
  ),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tenant (Country) of order restaurant.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      { OrderId: 'wiej234idf09i29jijgf4', RestaurantId: '110230', Tenant: 'uk' },
    ],
  })
  .annotate({ identifier: 'late-order-query' })

export type LateOrderQuery = Schema.Schema.Type<typeof LateOrderQuerySchema>

export const LinesV2Schema = Schema.Struct({
  LastCardDigits: Schema.optionalKey(Schema.String),
  Paid: Schema.optionalKey(Schema.Boolean),
  ServiceFee: Schema.optionalKey(Schema.Number),
  Type: Schema.Literals(['Cash', 'Card', 'AccountCredit', 'Voucher']),
  Value: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'lines-v2' })

export type LinesV2 = Schema.Schema.Type<typeof LinesV2Schema>

export const MenuIngestionCompleteSchema = Schema.Struct({
  correlationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the execution which has been completed' }),
  ),
  fault: Schema.optionalKey(
    Schema.Struct({
      errors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            code: Schema.optionalKey(
              Schema.String.annotate({ description: 'An alphanumeric code for the error' }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A description of the error to help you resolve the issue',
              }),
            ),
          }),
        ).annotate({ description: 'Details of errors which caused the fault' }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'A unique ID for the fault' })),
    }).annotate({
      description:
        'Details of the fault which caused the menu ingestion to fail. This is only present if menu ingestion did not complete successfully',
    }),
  ),
  restaurantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Just Eat restaurant ID' }),
  ),
  result: Schema.optionalKey(
    Schema.Literals(['success', 'fail']).annotate({
      description: 'The result of the menu ingestion process',
    }),
  ),
  tenant: Schema.optionalKey(
    Schema.Literals(['au', 'dk', 'es', 'ie', 'it', 'no', 'uk', 'nz']).annotate({
      description: 'Country code for the market the restaurant is in',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The ISO-8601 datetime at which the menu ingestion completed' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        correlationId: '64bef5ee-7265-47f8-9aee-28bc74f00b13',
        fault: {
          errors: [
            {
              code: '123',
              description:
                'Invalid variation: 15237d6c-c866-55da-9e61-b4f59dcab9ae - variations must be associated with at least one availability',
            },
            {
              code: '145',
              description:
                'Invalid availability ID: menu-105369-availabilities - availability IDs must be integers',
            },
          ],
          id: '70e307df-0156-4d3c-ab92-dd57a103350b',
        },
        restaurantId: '123456',
        result: 'fail',
        tenant: 'uk',
        timestamp: '2020-01-01T00:00:00Z',
      },
    ],
  })
  .annotate({ identifier: 'menu-ingestion-complete' })

export type MenuIngestionComplete = Schema.Schema.Type<typeof MenuIngestionCompleteSchema>

export const ObjectSchema = Schema.Struct({}).annotate({ identifier: 'object' })

export type Object = Schema.Schema.Type<typeof ObjectSchema>

export const OnItsWayDetailsSchema = Schema.Struct({
  EstimatedArrivalTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "This should represent the delivery partner's best guess at when the driver will arrive at the customer's address. In other words, it should not just contain the delivery time initially requested by Just Eat.",
      jsonSchemaExamples: ['2020-12-25T16:45:28.7537228+00:00'],
    }),
  ),
  Location: Schema.optionalKey(LocationSchema),
  TimeStampWithUtcOffset: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'This should represent the driver on its ways timestamp.',
      jsonSchemaExamples: ['2020-12-25T15:30:28.7537228+00:00'],
    }),
  ),
}).annotate({ identifier: 'on-its-way-details' })

export type OnItsWayDetails = Schema.Schema.Type<typeof OnItsWayDetailsSchema>

export const OnItsWayPercentageSchema = Schema.Struct({
  hasPassed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Represent if the restaurant has passed the on-its-way threshold',
    }),
  ),
  requiredScore: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represent the on its way percentage required to pass the on-its-way threshold',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Represent the on-its-way percentage of restaurant' }),
  ),
  scoreType: Schema.optionalKey(
    ScoreTypesSchema.annotate({
      description:
        'Represent the type of score data. It would always be percentage (1) for on-its-way.',
    }),
  ),
})
  .annotate({
    description:
      'Details of how on its way experience score has contributed to get the segmentation status',
    jsonSchemaExamples: [{ hasPassed: true, requiredScore: 70, score: 84, scoreType: 1 }],
  })
  .annotate({ identifier: 'onItsWayPercentage' })

export type OnItsWayPercentage = Schema.Schema.Type<typeof OnItsWayPercentageSchema>

export const OrderAcceptRequestSchema = Schema.Struct({
  TimeAcceptedFor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})
  .annotate({ jsonSchemaExamples: [{ TimeAcceptedFor: '2018-03-10T14:45:28Z' }] })
  .annotate({ identifier: 'order-accept-request' })

export type OrderAcceptRequest = Schema.Schema.Type<typeof OrderAcceptRequestSchema>

export const OrderAcceptedSchema = Schema.Struct({
  AcceptedFor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Event: Schema.optionalKey(Schema.String),
  OrderId: Schema.optionalKey(Schema.String),
})
  .annotate({
    jsonSchemaExamples: [
      { AcceptedFor: '2018-03-10T14:45:28Z', Event: 'OrderAccepted', OrderId: '123456' },
    ],
  })
  .annotate({ identifier: 'order-accepted' })

export type OrderAccepted = Schema.Schema.Type<typeof OrderAcceptedSchema>

export const OrderCancelRequestSchema = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason why this order is being cancelled.' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ Message: 'Customer requested the order to be cancelled' }] })
  .annotate({ identifier: 'order-cancel-request' })

export type OrderCancelRequest = Schema.Schema.Type<typeof OrderCancelRequestSchema>

export const OrderCancelled2Schema = Schema.Struct({
  Event: Schema.optionalKey(Schema.String),
  OrderId: Schema.optionalKey(Schema.String),
  Reason: Schema.optionalKey(
    Schema.Literals([
      'cust_cancelled_changed_mind',
      'cust_cancelled_delivery_too_long',
      'cust_cancelled_made_mistake',
      'cust_cancelled_other',
      'delivery_partner_cancelled',
      'rest_cancelled_customer_absent',
      'rest_cancelled_customer_requested',
      'rest_cancelled_declined',
      'rest_cancelled_drivers_unavailable',
      'rest_cancelled_fake_order',
      'rest_cancelled_other',
      'rest_cancelled_out_of_stock',
      'rest_cancelled_too_busy',
      'system_cancelled_other',
      'system_cancelled_test_order',
    ]).annotate({ description: 'The reason the order was cancelled.' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Event: 'OrderCancelled',
        OrderId: 'ijdhpy7bdusgtc28bapspa',
        Reason: 'system_cancelled_other',
      },
    ],
  })
  .annotate({ identifier: 'order-cancelled' })

export type OrderCancelled2 = Schema.Schema.Type<typeof OrderCancelled2Schema>

export const OrderDueDateRequestSchema = Schema.Struct({
  DueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The updated ETA for the order' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ DueDate: '2019-12-25T14:45:28Z' }] })
  .annotate({ identifier: 'order-due-date-request' })

export type OrderDueDateRequest = Schema.Schema.Type<typeof OrderDueDateRequestSchema>

export const OrderReadyForPreparationSchema = Schema.Struct({
  Currency: Schema.optionalKey(Schema.String),
  Customer: Schema.optionalKey(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
    }),
  ),
  CustomerNotes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Fulfilment: Schema.optionalKey(
    Schema.Struct({
      Address: Schema.optionalKey(
        Schema.Struct({
          City: Schema.optionalKey(Schema.String),
          Geolocation: Schema.optionalKey(LocationSchema),
          Lines: Schema.optionalKey(Schema.Array(Schema.String)),
          PostalCode: Schema.optionalKey(Schema.String),
        }),
      ),
      CustomerDueAsap: Schema.optionalKey(Schema.Boolean),
      CustomerDueDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Method: Schema.optionalKey(Schema.Literals(['Delivery', 'Collection'])),
      PhoneNumber: Schema.optionalKey(Schema.String),
      PreparationTime: Schema.optionalKey(Schema.String),
      PrepareFor: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  IsTest: Schema.optionalKey(Schema.Boolean),
  Items: Schema.optionalKey(Schema.Array(ItemV2Schema)),
  OrderId: Schema.optionalKey(Schema.String),
  Payment: Schema.optionalKey(
    Schema.Struct({
      Lines: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Paid: Schema.optionalKey(Schema.Boolean),
            Type: Schema.optionalKey(Schema.Literals(['card', 'cash', 'credit', 'other'])),
            Value: Schema.optionalKey(Schema.Number),
          }),
        ),
      ),
    }),
  ),
  PlacedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  PriceBreakdown: Schema.optionalKey(
    Schema.Struct({
      Discount: Schema.optionalKey(Schema.Number),
      Fees: Schema.optionalKey(
        Schema.Struct({
          Delivery: Schema.optionalKey(Schema.Number),
          Other: Schema.optionalKey(Schema.Number),
          ServiceCharge: Schema.optionalKey(Schema.Number),
        }),
      ),
      Items: Schema.optionalKey(Schema.Number),
      Taxes: Schema.optionalKey(Schema.Number),
      Tips: Schema.optionalKey(Schema.Number),
    }),
  ),
  Restaurant: Schema.optionalKey(
    Schema.Struct({
      Address: Schema.optionalKey(
        Schema.Struct({
          City: Schema.optionalKey(Schema.String),
          Geolocation: Schema.optionalKey(LocationSchema),
          Lines: Schema.optionalKey(Schema.Array(Schema.String)),
          PostalCode: Schema.optionalKey(Schema.String),
        }),
      ),
      Id: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
      PhoneNumber: Schema.optionalKey(Schema.String),
      Reference: Schema.optionalKey(Schema.String),
    }),
  ),
  TotalPrice: Schema.optionalKey(Schema.Number),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Currency: 'GBP',
        Customer: { Id: 'Batman', Name: 'Bruce Wayne' },
        CustomerNotes: [
          { Key: 'Floor', Value: '5th floor' },
          { Key: 'Code', Value: 'Code 1234' },
        ],
        Fulfilment: {
          Address: {
            City: 'London',
            Geolocation: { Latitude: 51.51641, Longitude: -0.103198 },
            Lines: ['Fleet Place House', 'Fleet Pl'],
            PostalCode: 'EC4M 7RD',
          },
          CustomerDueAsap: false,
          CustomerDueDate: '2018-03-10T14:45:28Z',
          Method: 'Delivery',
          PhoneNumber: '+441234567890',
        },
        IsTest: true,
        Items: [
          {
            Items: [
              {
                Items: [],
                Name: 'Fries',
                Quantity: 1,
                Reference: '9876',
                Synonym: 'Regular',
                UnitPrice: 0,
              },
              {
                Items: [],
                Name: 'Pepsi',
                Quantity: 2,
                Reference: '6789',
                Synonym: '330ml',
                UnitPrice: 0,
              },
            ],
            Name: 'Chicken Box Meal',
            Quantity: 2,
            Reference: '1234',
            Synonym: '',
            TotalPrice: 10,
            UnitPrice: 5,
          },
          {
            Items: [],
            Name: 'Milkshake',
            Quantity: 1,
            Reference: '4321',
            Synonym: '',
            TotalPrice: 7.25,
            UnitPrice: 7.25,
          },
        ],
        OrderId: 'XYZ123456',
        Payment: { Lines: [{ Paid: false, Type: 'card', Value: 19.25 }] },
        PlacedDate: '2018-03-10T14:45:28Z',
        PriceBreakdown: {
          Discount: 0,
          Fees: { Delivery: 1, Other: 0, ServiceCharge: 0.5 },
          Items: 17.25,
          Taxes: 3.85,
          Tips: 0.5,
        },
        Restaurant: {
          Address: {
            City: 'London',
            Geolocation: { Latitude: 51.4484, Longitude: -0.1504 },
            Lines: ['Oldridge Road'],
            PostalCode: 'SW12 8PW',
          },
          Id: '99999',
          Name: 'Just Eat Test Restaurant',
          PhoneNumber: '+441200000000',
          Refererence: 'R99999',
        },
        TotalPrice: 19.25,
      },
    ],
  })
  .annotate({ identifier: 'order-ready-for-preparation' })

export type OrderReadyForPreparation = Schema.Schema.Type<typeof OrderReadyForPreparationSchema>

export const OrderRejectRequestSchema = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason why this order is being rejected.' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ Message: 'Kitchen overloaded' }] })
  .annotate({ identifier: 'order-reject-request' })

export type OrderRejectRequest = Schema.Schema.Type<typeof OrderRejectRequestSchema>

export const OrderRejectedSchema = Schema.Struct({
  Event: Schema.optionalKey(Schema.String),
  RejectedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  RejectedBy: Schema.optionalKey(Schema.String),
  RejectedReason: Schema.optionalKey(Schema.String),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Event: 'OrderRejected',
        RejectedAt: '2018-03-10T14:45:28Z',
        RejectedBy: '123456',
        RejectedReason: 'Kitchen overloaded',
      },
    ],
  })
  .annotate({ identifier: 'order-rejected' })

export type OrderRejected = Schema.Schema.Type<typeof OrderRejectedSchema>

export const PaymentSchema = Schema.Struct({
  CardCharges: Schema.optionalKey(Schema.Number),
  CashOnDelivery: Schema.optionalKey(Schema.Boolean),
  DeliveryCharge: Schema.optionalKey(Schema.Number),
  DriverTipValue: Schema.optionalKey(Schema.Number),
  Fees: Schema.optionalKey(Schema.Array(Fee2Schema)),
  RestaurantTipValue: Schema.optionalKey(Schema.Number),
  Total: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'payment' })

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const RestaurantDetailsSchema = Schema.Struct({
  Address: Schema.String,
  City: Schema.optionalKey(Schema.String),
  Email: Schema.String,
  Id: Schema.Number.check(Schema.isInt()),
  Location: LocationSchema,
  Name: Schema.String,
  PhoneNumber: Schema.optionalKey(Schema.String),
  Postcode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'restaurant-details' })

export type RestaurantDetails = Schema.Schema.Type<typeof RestaurantDetailsSchema>

export const OrderRequestSchema = Schema.Struct({
  Basket: Schema.String,
  Customer: CustomerSchema,
  CustomerNote: Schema.optionalKey(Schema.String),
  DueDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  EventUpdateUri: Schema.optionalKey(Schema.String),
  FriendlyOrderReference: Schema.optionalKey(Schema.String),
  Fulfillment: Schema.optionalKey(FulfillmentSchema),
  IsRds: Schema.optionalKey(Schema.Boolean),
  OrderReference: Schema.String,
  PartnerName: Schema.optionalKey(Schema.String),
  PartnerSubscriptionId: Schema.Number.check(Schema.isInt()),
  Payment: PaymentSchema,
  PlacedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  RestaurantDetails: RestaurantDetailsSchema,
  RestaurantReference: Schema.optionalKey(Schema.String),
  TimeStampAccepted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'order-request' })

export type OrderRequest = Schema.Schema.Type<typeof OrderRequestSchema>

export const TaxV2Schema = Schema.Struct({
  Percentage: Schema.Number,
  Type: Schema.String,
  Value: Schema.Number,
}).annotate({ identifier: 'tax-v2' })

export type TaxV2 = Schema.Schema.Type<typeof TaxV2Schema>

export const PaymentV2Schema = Schema.Struct({
  Fees: Schema.optionalKey(Schema.Array(Fee2Schema)),
  Lines: Schema.Array(LinesV2Schema),
  PaidDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Taxes: Schema.optionalKey(Schema.Array(TaxV2Schema)),
  Tips: Schema.optionalKey(Schema.Array(Fee2Schema)),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Fees: [
          { Type: 'card', Value: 0.25 },
          { Type: 'delivery', Value: 3.5 },
        ],
        Lines: [{ LastCardDigits: '1234', Paid: true, ServiceFee: 0, Type: 'Card', Value: 19.95 }],
        Tips: [{ Type: 'driver', Value: 2.5 }],
      },
    ],
  })
  .annotate({ identifier: 'payment-v2' })

export type PaymentV2 = Schema.Schema.Type<typeof PaymentV2Schema>

export const RestaurantV2Schema = Schema.Union([
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Our restaurant ID' }),
    ),
  }),
  Schema.Struct({
    Reference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'If we hold a mapping for your restaurant IDs to ours - use your ID here',
      }),
    ),
  }),
]).annotate({ identifier: 'restaurant-v2' })

export type RestaurantV2 = Schema.Schema.Type<typeof RestaurantV2Schema>

export const OrderRequestV2Schema = Schema.Struct({
  Customer: CustomerV2Schema,
  CustomerNotes: Schema.optionalKey(
    Schema.Struct({
      NoteForDelivery: Schema.optionalKey(Schema.String),
      NoteForRestaurant: Schema.optionalKey(Schema.String),
    }).annotate({
      jsonSchemaExamples: [{ NoteForDelivery: 'Red door', NoteForRestaurant: 'Make it spicy' }],
    }),
  ),
  FriendlyOrderReference: Schema.optionalKey(Schema.String),
  Fulfilment: FulfilmentV2Schema,
  IsTest: Schema.optionalKey(Schema.Boolean),
  Items: Schema.Array(ItemsV2Schema),
  OrderReference: Schema.String,
  Payment: PaymentV2Schema,
  Restaurant: RestaurantV2Schema,
  TotalPrice: Schema.Number,
}).annotate({ identifier: 'order-request-v2' })

export type OrderRequestV2 = Schema.Schema.Type<typeof OrderRequestV2Schema>

export const OrderStatusRequestSchema = Schema.Struct({
  Data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  Message: Schema.optionalKey(Schema.String),
  Status: Schema.Literals(['InKitchen', 'FailedToSendToKitchen', 'Accepted', 'Rejected']).annotate({
    description: 'The requested new state of the order',
  }),
  TimeAcceptedFor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  TimeStamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})
  .annotate({ jsonSchemaExamples: [{ Status: 'Accepted', TimeStamp: '2018-03-10T14:45:28Z' }] })
  .annotate({ identifier: 'order-status-request' })

export type OrderStatusRequest = Schema.Schema.Type<typeof OrderStatusRequestSchema>

export const OrderTimeUpdatedSchema = Schema.Struct({
  dayOfWeek: Schema.optionalKey(
    Schema.Literals([
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ]).annotate({ description: 'The day of the week that has been updated.' }),
  ),
  lowerBoundMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Order time lower bound value, in minutes.',
    }),
  ),
  restaurantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Just Eat restaurant ID' }),
  ),
  serviceType: Schema.optionalKey(
    Schema.Literals(['Delivery', 'Collection']).annotate({
      description: 'Service type of the order time.',
    }),
  ),
  upperBoundMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Order time upper bound value, in minutes.',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        dayOfWeek: 'Monday',
        lowerBoundMinutes: 35,
        restaurantId: '123456',
        serviceType: 'Delivery',
        upperBoundMinutes: 50,
      },
    ],
  })
  .annotate({ identifier: 'order-time-updated' })

export type OrderTimeUpdated = Schema.Schema.Type<typeof OrderTimeUpdatedSchema>

export const OrderScoreDetailSchema = Schema.Struct({
  hasPassed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Represent if the restaurant has passed the order score criteria',
    }),
  ),
  maximumScore: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represent the maximum order score that can be achieved by the restaurant',
    }),
  ),
  requiredScore: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Represent the order score required to pass the order score criteria',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Represent the order score achieved by the restaurant' }),
  ),
  scoreType: Schema.optionalKey(
    ScoreTypesSchema.annotate({
      description:
        'Represent the type of score data. It would always be number (0) customer experience score.',
    }),
  ),
})
  .annotate({
    description: 'Details of how order score has contributed to get the segmentation status',
    jsonSchemaExamples: [
      { hasPassed: true, maximumScore: 50, requiredScore: 20, score: 48, scoreType: 0 },
    ],
  })
  .annotate({ identifier: 'orderScoreDetail' })

export type OrderScoreDetail = Schema.Schema.Type<typeof OrderScoreDetailSchema>

export const OrderTimeSchema = Schema.Struct({
  dayOfWeek: Schema.optionalKey(
    Schema.Literals([
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ]).annotate({ description: 'Day of week for order time' }),
  ),
  lowerBoundMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Order time lower bound value, in minutes.',
    }),
  ),
  serviceType: Schema.optionalKey(
    Schema.Literals(['Delivery', 'Collection']).annotate({
      description: 'Service type of the order time',
    }),
  ),
  upperBoundMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Order time upper bound value, in minutes.',
    }),
  ),
})
  .annotate({
    description: 'The object representing order time entry',
    jsonSchemaExamples: [
      {
        dayOfWeek: 'Monday',
        lowerBoundMinutes: 35,
        serviceType: 'Delivery',
        upperBoundMinutes: 50,
      },
    ],
  })
  .annotate({ identifier: 'orderTime' })

export type OrderTime = Schema.Schema.Type<typeof OrderTimeSchema>

export const PartnerRestaurantTemporaryOfflineStatusSchema = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(Schema.Literals(['TempOffline', 'ClosedToday', 'None'])),
})
  .annotate({ jsonSchemaExamples: [{ Message: 'Too busy', Status: 'TempOffline' }] })
  .annotate({ identifier: 'partner-restaurant-temporary-offline-status' })

export type PartnerRestaurantTemporaryOfflineStatus = Schema.Schema.Type<
  typeof PartnerRestaurantTemporaryOfflineStatusSchema
>

export const PasswordSchema = Schema.Struct({
  Password: Schema.optionalKey(
    Schema.String.annotate({ description: 'A password for a consumers account.' }),
  ),
}).annotate({ identifier: 'password' })

export type Password = Schema.Schema.Type<typeof PasswordSchema>

export const PatchDeliveryPoolSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the pool, used by operations teams, in reports, etc.',
    }),
  ),
  restaurants: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'A list of Just Eat restaurant ids served by the delivery pool.',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ name: 'Toronto - North' }] })
  .annotate({ identifier: 'patch-delivery-pool' })

export type PatchDeliveryPool = Schema.Schema.Type<typeof PatchDeliveryPoolSchema>

export const ProductIdListSchema = Schema.Array(
  Schema.String.annotate({ description: 'Array of partner product identifiers' }),
).annotate({ identifier: 'product-id-list' })

export type ProductIdList = Schema.Schema.Type<typeof ProductIdListSchema>

export const ReadyForPickupSchema = Schema.Struct({
  Event: Schema.optionalKey(Schema.Literal('Ready for pickup')),
  Timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'ready-for-pickup' })

export type ReadyForPickup = Schema.Schema.Type<typeof ReadyForPickupSchema>

export const ResolveAttemptedDeliveryCancelSchema = Schema.Struct({
  ReasonCode: Schema.optionalKey(
    Schema.Literals([
      'new_address_not_within_area',
      'unable_to_reprepare',
      'driver_not_available',
      'area_unsafe',
      'customer_doesnt_want_anymore',
    ]).annotate({ description: 'The reason the order has been cancelled' }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ ReasonCode: 'new_address_not_within_area' }] })
  .annotate({ identifier: 'resolve-attempted-delivery-cancel' })

export type ResolveAttemptedDeliveryCancel = Schema.Schema.Type<
  typeof ResolveAttemptedDeliveryCancelSchema
>

export const ResolveAttemptedDeliveryRedeliverSchema = Schema.Struct({
  NewDueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Updated due date for delivery of the order' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['driver_at_address', 'repreparing']).annotate({
      description: 'The current status of the order',
    }),
  ),
})
  .annotate({
    jsonSchemaExamples: [{ NewDueDate: '2018-03-10T14:45:28Z', Status: 'driver_at_address' }],
  })
  .annotate({ identifier: 'resolve-attempted-delivery-redeliver' })

export type ResolveAttemptedDeliveryRedeliver = Schema.Schema.Type<
  typeof ResolveAttemptedDeliveryRedeliverSchema
>

export const RestaurantSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.Struct({
      city: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the city the restaurant is located' }),
      ),
      lines: Schema.optionalKey(
        Schema.Array(Schema.String)
          .check(Schema.isMinLength(1), Schema.isMaxLength(3))
          .annotate({ description: 'The address lines the restaurant is located' }),
      ),
      postalCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'The post code the restaurant is located' }),
      ),
    }).annotate({ description: 'The address of the restaurant' }),
  ),
  applicationMetadata: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        applicationType: Schema.optionalKey(
          Schema.NullOr(Schema.Literals(['Unknown', 'Standard', 'NonStandard'])).annotate({
            description: 'The type of sign up application i.e. Standard, Non-Standard.',
          }),
        ),
        occupancyType: Schema.optionalKey(
          Schema.NullOr(
            Schema.Literals([
              'Unknown',
              'Single',
              'MultipleBusinessSingleOwnership',
              'MultipleBusinessMultipleOwnership',
              'Other',
            ]),
          ).annotate({
            description:
              'The nature of occupancy that restaurant is using e.g Single, Multiple businesses under one ownership, Multiple businesses under multiple ownership etc...',
          }),
        ),
        premiseType: Schema.optionalKey(
          Schema.NullOr(
            Schema.Literals([
              'Unknown',
              'HighStreet',
              'GhostKitchen',
              'Residential',
              'PubOrHotelSameName',
              'PubOrHotelDifferentName',
              'PubOrHotelLeased',
              'PubOrHotelUnknown',
              'Unit',
              'Stall',
              'ShoppingCentre',
              'Van',
              'Other',
            ]),
          ).annotate({
            description:
              'The type of premises that restaurant is using e.g Pub, Hotel, Stall etc...',
          }),
        ),
      }),
    ).annotate({
      description: 'Extra information about the restaurant, like the premises and ownership status',
    }),
  ),
  applicationState: Schema.optionalKey(
    ApplicationStateSchema.annotate({
      description: 'The current application state of the restaurant',
    }),
  ),
  bankDetails: Schema.optionalKey(
    Schema.Struct({
      accountHolderName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name on the bank account' }),
      ),
      bankAccountNumber: Schema.optionalKey(
        Schema.String.annotate({ description: 'The bank account number' }),
      ),
      bankName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the bank' })),
      bankSortCode: Schema.optionalKey(Schema.String.annotate({ description: 'The sort code' })),
    }).annotate({ description: 'Account holder information for the restaurant' }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the restaurant was created [YYYY-MM-DDThh:mm:ssZ (UTC)]' }),
  ),
  fulfilment: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literals(['DeliveryAndCollection', 'CollectionOnly', 'JustEatDelivery']).annotate({
          description: 'The delivery type of the restaurant',
        }),
      ),
    }).annotate({ description: 'The delivery type of the restaurant' }),
  ),
  hygiene: Schema.optionalKey(
    Schema.Struct({
      rating: Schema.optionalKey(Schema.String.annotate({ description: 'The rating score' })),
    }).annotate({ description: 'The food hygiene rating for the restaurant' }),
  ),
  lastUpdatedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the restaurant was last updated [YYYY-MM-DDThh:mm:ssZ (UTC)]',
    }),
  ),
  menu: Schema.optionalKey(
    Schema.Struct({
      requestedCuisines: Schema.optionalKey(
        Schema.Array(Schema.String)
          .check(Schema.isMinLength(1), Schema.isMaxLength(2))
          .annotate({ description: 'The restaurant cuisines' }),
      ),
    }).annotate({ description: 'The restaurant menu' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the restaurant' })),
  owner: Schema.optionalKey(
    Schema.Struct({
      emailAddress: Schema.optionalKey(
        Schema.String.annotate({ description: 'The email address of the restaurant owner' }),
      ),
      familyName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The last name of the restaurant owner' }),
      ),
      givenName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The first name of the restaurant owner' }),
      ),
      phoneNumber: Schema.optionalKey(
        Schema.String.annotate({ description: 'The phone number of the restaurant owner' }),
      ),
    }).annotate({ description: 'The restaurant owner' }),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        address: {
          city: 'London',
          lines: ['Fleet Place House', 'Fleet Place'],
          postalCode: 'EC4M 7RF',
        },
        applicationMetadata: {
          applicationType: 'NonStandard',
          occupancyType: 'MultipleBusinessMultipleOwnership',
          premiseType: 'Van',
        },
        applicationState: 'OpenApplication',
        bankDetails: {
          accountHolderName: 'John Doe',
          bankAccountNumber: '12345678',
          bankName: 'Best Bank',
          bankSortCode: '12-34-56',
        },
        createdDate: '2019-10-16T12:18:34.000Z',
        fulfilment: {
          description: 'The fulfillment options for the restaurant',
          type: 'DeliveryAndCollection',
        },
        hygiene: { rating: '4' },
        lastUpdatedDate: '2019-10-16T12:18:34.000Z',
        menu: { requestedCuisines: ['Greek', 'European'] },
        name: 'Test Restaurant',
        owner: {
          emailAddress: 'restaurant@example.com',
          familyName: 'Doe',
          givenName: 'John',
          phoneNumber: '0791231234',
        },
      },
    ],
  })
  .annotate({ identifier: 'restaurant' })

export type Restaurant = Schema.Schema.Type<typeof RestaurantSchema>

export const RestaurantDetailsUpdatedSchema = Schema.Struct({
  event: Schema.optionalKey(Schema.Literal('RestaurantUpdated')),
  restaurants: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        city: Schema.optionalKey(Schema.String),
        firstLine: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The JUST EAT restaurant id' }),
        ),
        latitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        longitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ),
        name: Schema.optionalKey(Schema.String),
        postcode: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country the restaurant(s) exists in' }),
  ),
}).annotate({ identifier: 'restaurant-details-updated' })

export type RestaurantDetailsUpdated = Schema.Schema.Type<typeof RestaurantDetailsUpdatedSchema>

export const RestaurantHoursChangedSchema = Schema.Struct({
  Event: Schema.optionalKey(Schema.Literal('OpenHoursForRestaurantChanged')),
  OpenHours: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        CloseTime: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The close time (HH:mm) (Wide clock, i.e. if before start it is following day)',
          }),
        ),
        Closed: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'The restaurant is closed for the day' }),
        ),
        DayOfWeek: Schema.optionalKey(
          Schema.Literals([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
          ]).annotate({ description: 'The day of the week the times are for.' }),
        ),
        OpenTime: Schema.optionalKey(
          Schema.String.annotate({ description: 'The open time (HH:mm)' }),
        ),
      }),
    ),
  ),
  RestaurantReference: Schema.optionalKey(
    Schema.String.annotate({ description: 'The JUST EAT Restaurant Id' }),
  ),
  Tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country the restaurant exists in' }),
  ),
}).annotate({ identifier: 'restaurant-hours-changed' })

export type RestaurantHoursChanged = Schema.Schema.Type<typeof RestaurantHoursChangedSchema>

export const RestaurantInformationUpdatedSchema = Schema.Struct({
  RestaurantInformationUpdated: Schema.optionalKey(
    Schema.Struct({
      RestaurantId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The JUST EAT Restaurant Id' }),
      ),
      RestaurantInfo: Schema.optionalKey(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Struct({
              city: Schema.optionalKey(Schema.String),
              firstLine: Schema.optionalKey(Schema.String),
              location: Schema.optionalKey(
                Schema.Struct({
                  lat: Schema.optionalKey(Schema.Number),
                  lng: Schema.optionalKey(Schema.Number),
                }),
              ),
              postcode: Schema.optionalKey(Schema.String),
            }),
          ),
          allergenPhoneNumber: Schema.optionalKey(Schema.String),
          allergenUrl: Schema.optionalKey(Schema.String),
          alternativeOwnerName: Schema.optionalKey(Schema.String),
          alternativeOwnerNumber: Schema.optionalKey(Schema.String),
          brandName: Schema.optionalKey(Schema.String),
          companyNo: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          legalName: Schema.optionalKey(Schema.String),
          logoUrl: Schema.optionalKey(Schema.String),
          mobileNumber: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          openingClosingTimes: Schema.optionalKey(
            Schema.Struct({
              fridayClosed: Schema.optionalKey(Schema.Boolean),
              fridayClosingTimeOfDay: Schema.optionalKey(Schema.String),
              fridayOpeningTimeOfDay: Schema.optionalKey(Schema.String),
              mondayClosed: Schema.optionalKey(Schema.Boolean),
              mondayClosingTimeOfDay: Schema.optionalKey(Schema.String),
              mondayOpeningTimeOfDay: Schema.optionalKey(Schema.String),
              saturdayClosed: Schema.optionalKey(Schema.Boolean),
              saturdayClosingTimeOfDay: Schema.optionalKey(Schema.String),
              saturdayOpeningTimeOfDay: Schema.optionalKey(Schema.String),
              sundayClosed: Schema.optionalKey(Schema.Boolean),
              sundayClosingTimeOfDay: Schema.optionalKey(Schema.String),
              sundayOpeningTimeOfDay: Schema.optionalKey(Schema.String),
              thursdayClosed: Schema.optionalKey(Schema.Boolean),
              thursdayClosingTimeOfDay: Schema.optionalKey(Schema.String),
              thursdayOpeningTimeOfDay: Schema.optionalKey(Schema.String),
              tuesdayClosed: Schema.optionalKey(Schema.Boolean),
              tuesdayClosingTimeOfDay: Schema.optionalKey(Schema.String),
              tuesdayOpeningTimeOfDay: Schema.optionalKey(Schema.String),
              wednesdayClosed: Schema.optionalKey(Schema.Boolean),
              wednesdayClosingTimeOfDay: Schema.optionalKey(Schema.String),
              wednesdayOpeningTimeOfDay: Schema.optionalKey(Schema.String),
            }),
          ),
          ownerName: Schema.optionalKey(Schema.String),
          phoneNumber: Schema.optionalKey(Schema.String),
          seoName: Schema.optionalKey(Schema.String),
          signupReference: Schema.optionalKey(Schema.String),
        }),
      ),
      Tenant: Schema.optionalKey(
        Schema.String.annotate({ description: 'The country the restaurant exists in' }),
      ),
    }),
  ),
  event: Schema.optionalKey(Schema.Literal('RestaurantInformationUpdated')),
}).annotate({ identifier: 'restaurant-information-updated' })

export type RestaurantInformationUpdated = Schema.Schema.Type<
  typeof RestaurantInformationUpdatedSchema
>

export const RestaurantOfflineStatus2Schema = Schema.Struct({
  Event: Schema.optionalKey(Schema.Literal('RestaurantOfflineStatus')),
  RestaurantOfflineStatus: Schema.optionalKey(RestaurantOfflineStatusSchema),
  RestaurantReference: Schema.optionalKey(
    Schema.String.annotate({ description: 'The JUST EAT Restaurant Id' }),
  ),
}).annotate({ identifier: 'restaurant-offline-status' })

export type RestaurantOfflineStatus2 = Schema.Schema.Type<typeof RestaurantOfflineStatus2Schema>

export const RestaurantStatusSchema = Schema.Struct({
  Event: Schema.optionalKey(Schema.Literal('RestaurantStatusChange')),
  Message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field should not be used but has been left in the callback for backwards compatibility purposes',
      jsonSchemaDeprecated: true,
    }),
  ),
  RestaurantReference: Schema.optionalKey(
    Schema.String.annotate({ description: 'The JUST EAT Restaurant Id' }),
  ),
  Status: Schema.optionalKey(Schema.Literals(['online', 'offline'])),
}).annotate({ identifier: 'restaurant-status' })

export type RestaurantStatus = Schema.Schema.Type<typeof RestaurantStatusSchema>

export const RestaurantEmailAddressSchema = Schema.Struct({
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the restaurant that the login link will be sent to',
    }),
  ),
}).annotate({ identifier: 'restaurantEmailAddress' })

export type RestaurantEmailAddress = Schema.Schema.Type<typeof RestaurantEmailAddressSchema>

export const SearchAddressSchema = Schema.Struct({
  City: Schema.optionalKey(Schema.String.annotate({ description: 'City the restaurant is in' })),
  FirstLine: Schema.optionalKey(
    Schema.String.annotate({ description: "First line of the restaurant's address" }),
  ),
  Latitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latitude of the restaurant' }),
  ),
  Longitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude of the restaurant' }),
  ),
  Postcode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postcode of the restaurant' }),
  ),
})
  .annotate({ description: 'The address of the restaurant' })
  .annotate({ identifier: 'search-address' })

export type SearchAddress = Schema.Schema.Type<typeof SearchAddressSchema>

export const SearchRestaurant2Schema = Schema.Struct({
  Address: Schema.optionalKey(
    SearchAddressSchema.annotate({ description: "The restaurant's address" }),
  ),
  DeliveryEtaMinutes: Schema.optionalKey(
    DeliveryEtaMinutesSchema.annotate({
      description: 'Information about the approximate delivery time',
    }),
  ),
  DriveDistance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The distance to drive from restaurant to delivery location in miles',
    }),
  ),
  DriveInfoCalculated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating that the driving information has been calculated',
    }),
  ),
  Id: Schema.optionalKey(Schema.Number.annotate({ description: 'The id of the restaurant' })),
  IsOpenNowForDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates the restaurant is now open for delivery' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the restaurant' })),
  UniqueName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique name of the restaurant on Just Eat' }),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL of the restaurant's menu page" }),
  ),
}).annotate({ identifier: 'search-restaurant' })

export type SearchRestaurant2 = Schema.Schema.Type<typeof SearchRestaurant2Schema>

export const SearchRestaurantsSchema = Schema.Struct({
  Restaurants: Schema.optionalKey(
    Schema.Array(SearchRestaurant2Schema).annotate({
      description: 'A list of restaurants matching the search criteria',
    }),
  ),
}).annotate({ identifier: 'search-restaurants' })

export type SearchRestaurants = Schema.Schema.Type<typeof SearchRestaurantsSchema>

export const SegmentationHistorySchema = Schema.Struct({
  dateAssessed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when the segmentation assessment was made' }),
  ),
  hasLocalLegendCriteriaBeenMet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Represents if the restaurant achieved local legend status at that point or not',
    }),
  ),
  status: Schema.optionalKey(
    AssessmentStatusTypesSchema.annotate({ description: 'The segmentation status for restaurant' }),
  ),
})
  .annotate({
    description:
      'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
    jsonSchemaExamples: [
      { dateAssessed: '2019-12-31T00:00:00Z', hasLocalLegendCriteriaBeenMet: true, status: 1 },
    ],
  })
  .annotate({ identifier: 'segmentationHistory' })

export type SegmentationHistory = Schema.Schema.Type<typeof SegmentationHistorySchema>

export const SegmentationHistoryListSchema = Schema.Array(SegmentationHistorySchema)
  .annotate({
    description:
      'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
  })
  .annotate({ identifier: 'segmentationHistoryList' })

export type SegmentationHistoryList = Schema.Schema.Type<typeof SegmentationHistoryListSchema>

export const SegmentationStatusDetailSchema = Schema.Struct({
  customerExperienceScore: Schema.optionalKey(
    CustomerExperienceScoreDetailSchema.annotate({
      description:
        'Details of how customer experience score has contributed to get the segmentation status',
    }),
  ),
  hygiene: Schema.optionalKey(
    HygieneScoreDetailSchema.annotate({
      description:
        'Details of hygiene rating experience score has contributed to get the segmentation status',
    }),
  ),
  onItsWayPercentage: Schema.optionalKey(
    OnItsWayPercentageSchema.annotate({
      description:
        'Details of how on its way experience score has contributed to get the segmentation status',
    }),
  ),
  orderScore: Schema.optionalKey(
    OrderScoreDetailSchema.annotate({
      description: 'Details of how order score has contributed to get the segmentation status',
    }),
  ),
})
  .annotate({ description: 'Represent the details of segmentation status sub-scores' })
  .annotate({ identifier: 'segmentationStatusDetail' })

export type SegmentationStatusDetail = Schema.Schema.Type<typeof SegmentationStatusDetailSchema>

export const SegmentationStatusSchema = Schema.Struct({
  details: Schema.optionalKey(
    SegmentationStatusDetailSchema.annotate({
      description: 'Represent the details of segmentation status',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'The JUST EAT restaurant id' })),
  lastUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of last status change' }),
  ),
  status: Schema.optionalKey(
    AssessmentStatusTypesSchema.annotate({ description: 'The segmentation status for restaurant' }),
  ),
}).annotate({ identifier: 'segmentationStatus' })

export type SegmentationStatus = Schema.Schema.Type<typeof SegmentationStatusSchema>

export const SendToPosFailedSchema = Schema.Struct({
  OrderId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'send-to-pos-failed' })

export type SendToPosFailed = Schema.Schema.Type<typeof SendToPosFailedSchema>

export const SupportRequest2Schema = Schema.Struct({
  body: Schema.optionalKey(Schema.String.annotate({ description: 'Detail of the request' })),
  orderid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the order this request relates to' }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({ description: 'What is this request about?' }),
  ),
}).annotate({ identifier: 'supportRequest' })

export type SupportRequest2 = Schema.Schema.Type<typeof SupportRequest2Schema>

export const TenantsSchema = Schema.Literals([
  'au',
  'ca',
  'dk',
  'es',
  'ie',
  'it',
  'nz',
  'uk',
]).annotate({ identifier: 'tenants' })

export type Tenants = Schema.Schema.Type<typeof TenantsSchema>

export const UpdateOrderTimeRequest2Schema = Schema.Struct({
  lowerBoundMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Order time lower bound value, in minutes.',
    }),
  ),
  upperBoundMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Order time upper bound value, in minutes.',
    }),
  ),
})
  .annotate({
    description: 'Request object for order time update',
    jsonSchemaExamples: [{ lowerBoundMinutes: 35, upperBoundMinutes: 50 }],
  })
  .annotate({ identifier: 'updateOrderTimeRequest' })

export type UpdateOrderTimeRequest2 = Schema.Schema.Type<typeof UpdateOrderTimeRequest2Schema>

export const ExpiresAfterHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const RetryAfterHeaderSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'Bearer token authentication using a JSON Web Token (JWT).',
  scheme: 'bearer',
  type: 'http',
}
export const ApiKeySecurityScheme = {
  description: 'APIs for delivery partners require an API key that will have been issued to you.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const BasicAuthSecurityScheme = {
  description:
    "A few services allow the use of basic authentication when a partner doesn't support OAuth based authentication.",
  scheme: 'basic',
  type: 'http',
}
export const JusteatAdfsSecurityScheme = {
  description: 'ADFS authentication provider for internal Just Eat tools.',
  openIdConnectUrl: 'https://adfs.just-eat.com/adfs/.well-known/openid-configuration',
  type: 'openIdConnect',
}
export const RestaurantsignupJwtSecurityScheme = {
  bearerFormat:
    'JWT token with payload `RestaurantId` and Role `[RestaurantRead | VerifyEmail | RestaurantWrite | FullAccess | DocumentRead]`',
  description:
    'Bearer token authentication using a JSON Web Token (JWT), used by the restaurant sign up system',
  scheme: 'bearer',
  type: 'http',
}

export const _401UnauthorizedResponseResponse = {
  content: {
    'application/json': {
      example: {
        errors: [
          {
            description:
              'Unauthorized. The client did not provide an authentication token or the token was invalid.',
            errorCode: 'ERR401',
          },
        ],
        faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
        traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
      },
      schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
    },
  },
  description:
    'Unauthorized. The client did not provide an authentication token or the token was invalid',
}
export const _403ForbiddenResponseResponse = {
  content: {
    'application/json': {
      example: {
        errors: [{ description: 'Forbidden' }],
        faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
        traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
      },
      schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
    },
  },
  description: 'Forbidden. The client is not allowed to perform this action',
}
export const _500ErrorResponseResponse = {
  content: {
    'application/json': {
      example: {
        errors: [{ description: 'Internal Server Error' }],
        faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
        traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
      },
      schema: resolver(Schema.toStandardSchemaV1(_500ErrorSchemaSchema)),
    },
  },
  description: 'Internal Server Error',
}
export const _503ServiceUnavailableResponseResponse = {
  content: {
    'application/json': {
      example: {
        errors: [{ description: 'Service Unavailable' }],
        faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
        traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
      },
      schema: resolver(Schema.toStandardSchemaV1(_5XXErrorSchemaSchema)),
    },
  },
  description: 'Service Unavailable',
  headers: { 'Retry-After': { $ref: '#/components/headers/Retry-After' } },
}
