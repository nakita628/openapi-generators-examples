import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const _400ConnectTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(v.string(), v.description('A description of the error that occurred.')),
    }),
  ),
  v.metadata({ ref: '400ConnectTokenResponse' }),
)

export type _400ConnectTokenResponse = v.InferOutput<typeof _400ConnectTokenResponseSchema>

export const _400CourierSyncErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Invalid Request'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Invalid Request'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '400CourierSyncErrorResponse' }),
)

export type _400CourierSyncErrorResponse = v.InferOutput<typeof _400CourierSyncErrorResponseSchema>

export const _400LiveMetricsErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Invalid Request'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Invalid Request'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '400LiveMetricsErrorResponse' }),
)

export type _400LiveMetricsErrorResponse = v.InferOutput<typeof _400LiveMetricsErrorResponseSchema>

export const _400MarketplaceRankingErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Invalid Request'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Invalid Request'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '400MarketplaceRankingErrorResponse' }),
)

export type _400MarketplaceRankingErrorResponse = v.InferOutput<
  typeof _400MarketplaceRankingErrorResponseSchema
>

export const _400ZoneProfileErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Invalid Request'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Invalid Request'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '400ZoneProfileErrorResponse' }),
)

export type _400ZoneProfileErrorResponse = v.InferOutput<typeof _400ZoneProfileErrorResponseSchema>

export const _401CourierSyncErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Unauthorized Request'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Unauthorized Request'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '401CourierSyncErrorResponse' }),
)

export type _401CourierSyncErrorResponse = v.InferOutput<typeof _401CourierSyncErrorResponseSchema>

export const _401LiveMetricsErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Unauthorized Request'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Unauthorized Request'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '401LiveMetricsErrorResponse' }),
)

export type _401LiveMetricsErrorResponse = v.InferOutput<typeof _401LiveMetricsErrorResponseSchema>

export const _401MarketplaceRankingErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Unauthorized Request'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Unauthorized Request'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '401MarketplaceRankingErrorResponse' }),
)

export type _401MarketplaceRankingErrorResponse = v.InferOutput<
  typeof _401MarketplaceRankingErrorResponseSchema
>

export const _401ZoneProfileErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Unauthorized Request'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Unauthorized Request'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '401ZoneProfileErrorResponse' }),
)

export type _401ZoneProfileErrorResponse = v.InferOutput<typeof _401ZoneProfileErrorResponseSchema>

export const _404CourierSyncErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Courier Sync not found'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Courier Sync not found'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '404CourierSyncErrorResponse' }),
)

export type _404CourierSyncErrorResponse = v.InferOutput<typeof _404CourierSyncErrorResponseSchema>

export const _404LiveMetricsErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Live Metrics not found for delivery zone'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Live Metrics not found for delivery zone'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '404LiveMetricsErrorResponse' }),
)

export type _404LiveMetricsErrorResponse = v.InferOutput<typeof _404LiveMetricsErrorResponseSchema>

export const _404MarketplaceRankingErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Marketplace Ranking Settings not found'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Marketplace Ranking Settings not found'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '404MarketplaceRankingErrorResponse' }),
)

export type _404MarketplaceRankingErrorResponse = v.InferOutput<
  typeof _404MarketplaceRankingErrorResponseSchema
>

export const _404ZoneProfileErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Zone Profile Settings not found'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Zone Profile Settings not found'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '404ZoneProfileErrorResponse' }),
)

export type _404ZoneProfileErrorResponse = v.InferOutput<typeof _404ZoneProfileErrorResponseSchema>

export const _4XXErrorSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fault: v.object({
          errors: v.optional(
            v.array(
              v.partial(
                v.object({
                  description: v.pipe(
                    v.string(),
                    v.description(
                      'Specific details about the error that may assist you in resolving the issue',
                    ),
                  ),
                  errorCode: v.pipe(
                    v.string(),
                    v.description(
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                    ),
                  ),
                }),
              ),
            ),
          ),
          faultId: v.pipe(
            v.string(),
            v.description(
              'A value that helps identify this response back to logs, so we can easily find this specific fault',
            ),
          ),
          traceId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
              ),
            ),
          ),
        }),
      }),
    ),
    v.description('A HTTP 4xx error response'),
  ),
  v.metadata({ ref: '4XXErrorSchema' }),
)

export type _4XXErrorSchema = v.InferOutput<typeof _4XXErrorSchemaSchema>

export const _500CourierSyncErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Internal Server Error'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Internal Server Error'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '500CourierSyncErrorResponse' }),
)

export type _500CourierSyncErrorResponse = v.InferOutput<typeof _500CourierSyncErrorResponseSchema>

export const _500ErrorSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fault: v.object({
          errors: v.optional(
            v.array(
              v.partial(
                v.object({
                  description: v.pipe(
                    v.literal('Internal Server Error'),
                    v.description(
                      'If returned, the only value returned will be Internal Server Error"',
                    ),
                  ),
                }),
              ),
            ),
          ),
          faultId: v.pipe(
            v.string(),
            v.description(
              'A value that helps identify this response back to logs, so we can easily find this specific fault',
            ),
          ),
          traceId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
              ),
            ),
          ),
        }),
      }),
    ),
    v.description('A HTTP 500 error response'),
  ),
  v.metadata({ ref: '500ErrorSchema' }),
)

export type _500ErrorSchema = v.InferOutput<typeof _500ErrorSchemaSchema>

export const _500LiveMetricsErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Internal Server Error'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Internal Server Error'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '500LiveMetricsErrorResponse' }),
)

export type _500LiveMetricsErrorResponse = v.InferOutput<typeof _500LiveMetricsErrorResponseSchema>

export const _500MarketplaceRankingErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Internal Server Error'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Internal Server Error'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '500MarketplaceRankingErrorResponse' }),
)

export type _500MarketplaceRankingErrorResponse = v.InferOutput<
  typeof _500MarketplaceRankingErrorResponseSchema
>

export const _500ZoneProfileErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description('Error Title'),
          v.metadata({ examples: ['Internal Server Error'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Error Message Text'),
          v.metadata({ examples: ['Internal Server Error'] }),
        ),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: '500ZoneProfileErrorResponse' }),
)

export type _500ZoneProfileErrorResponse = v.InferOutput<typeof _500ZoneProfileErrorResponseSchema>

export const _5XXErrorSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fault: v.pipe(
          v.object({
            errors: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      description: v.pipe(
                        v.string(),
                        v.description(
                          'Specific details about the error that may assist you in resolving the issue',
                        ),
                      ),
                      errorCode: v.pipe(
                        v.string(),
                        v.description(
                          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('The list of errors.'),
              ),
            ),
            faultId: v.pipe(
              v.string(),
              v.description(
                'A value that helps identify this response back to logs, so we can easily find this specific fault',
              ),
            ),
            traceId: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                ),
              ),
            ),
          }),
          v.description('An object representing the nature of the failure.'),
        ),
      }),
    ),
    v.description('A HTTP 5xx error response'),
  ),
  v.metadata({ ref: '5XXErrorSchema' }),
)

export type _5XXErrorSchema = v.InferOutput<typeof _5XXErrorSchemaSchema>

export const AccountBalanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'AccountBalanceResponse' }),
)

export type AccountBalanceResponse = v.InferOutput<typeof AccountBalanceResponseSchema>

export const ActiveConsumerOfferSchema = v.pipe(
  v.strictObject({
    Type: v.pipe(v.string(), v.description('Contains the offer data type name')),
    offerId: v.pipe(v.string(), v.description('Unique Identifier for Offer')),
  }),
  v.metadata({ ref: 'ActiveConsumerOffer' }),
)

export type ActiveConsumerOffer = v.InferOutput<typeof ActiveConsumerOfferSchema>

export const PercentSchema = v.pipe(
  v.intersect([
    ActiveConsumerOfferSchema,
    v.partial(
      v.strictObject({
        amount: v.pipe(v.number(), v.description('The percentage value discount')),
        maxQualifyingValue: v.pipe(
          v.number(),
          v.description('The maximum order value required to be eligible for the offer'),
        ),
        qualifyingValue: v.pipe(
          v.number(),
          v.description('The minimum order value required to be eligible for the Offer'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'Percent' }),
)

export type Percent = v.InferOutput<typeof PercentSchema>

export const ActiveConsumerOffersByRestaurantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        offers: v.pipe(
          v.nullable(
            v.array(
              v.union([
                v.intersect([
                  ActiveConsumerOfferSchema,
                  v.object({ Type: v.literal('ActiveConsumerOffer') }),
                ]),
                v.intersect([PercentSchema, v.object({ Type: v.literal('Percent') })]),
              ]),
            ),
          ),
          v.description('A Collection of Active Offers for `RestaurantId`'),
        ),
        restaurantId: v.pipe(
          v.nullable(v.string()),
          v.description('The `RestaurantId` applicable to the Offer'),
          v.metadata({ examples: ['1234567ds'] }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ActiveConsumerOffersByRestaurant' }),
)

export type ActiveConsumerOffersByRestaurant = v.InferOutput<
  typeof ActiveConsumerOffersByRestaurantSchema
>

export const ActiveConsumerOffersRequestSchema = v.pipe(
  v.pipe(
    v.strictObject({
      applicableDateTimeUtc: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'This is to support the basket use case, where\nan Offer may be active and displayed in Search or Menu\nbut could become inactive by the time the consumer\ncompletes the order.',
          ),
        ),
      ),
      consumerId: v.optional(v.pipe(v.nullable(v.string()), v.description('Global Consumer Id'))),
      restaurantIds: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description(
          'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          applicableDateTimeUtc: '2021-01-20T19:35:13.643Z',
          consumerId: '1050450174',
          restaurantIds: ['12879', '450174'],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ActiveConsumerOffersRequest' }),
)

export type ActiveConsumerOffersRequest = v.InferOutput<typeof ActiveConsumerOffersRequestSchema>

export const ActiveConsumerOffersResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      activeConsumerOffersByRestaurants: v.pipe(
        v.nullable(v.array(ActiveConsumerOffersByRestaurantSchema)),
        v.description('A Collection of Active Offers by Restaurant'),
      ),
    }),
  ),
  v.metadata({ ref: 'ActiveConsumerOffersResponse' }),
)

export type ActiveConsumerOffersResponse = v.InferOutput<typeof ActiveConsumerOffersResponseSchema>

export const AddCommentToTicketModelSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Comment to add to the ticket.'),
        v.metadata({ examples: ['Happy to help!'] }),
      ),
      externalId: v.pipe(
        v.string(),
        v.description(
          'Scoober job reference, or similar ID used by Scoober to identify this ticket.',
        ),
        v.metadata({ examples: ['slack:1'] }),
      ),
      requesterEmail: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('E-Mail address of the ticket requester.'),
          v.metadata({ examples: ['requester@scoober.com'] }),
        ),
      ),
      responseUrl: v.pipe(
        v.string(),
        v.description('Where should we respond to with progress on this request?'),
        v.metadata({
          examples: ['https://zenbox-api.bob.external.tkwy-staging.io/ticket/reply/response'],
        }),
      ),
      status: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('What status should we set the ticket to: Open, pending or solved.'),
          v.metadata({ examples: ['pending'] }),
        ),
      ),
      ticketId: v.pipe(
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
        v.description('The ticket ID to add the comment to.'),
        v.metadata({ examples: [1234] }),
      ),
    }),
    v.description(
      'Used when Scoober sends a reply about a support incident, to add to a Just Eat Zendesk ticket',
    ),
  ),
  v.metadata({ ref: 'AddCommentToTicketModel' }),
)

export type AddCommentToTicketModel = v.InferOutput<typeof AddCommentToTicketModelSchema>

export const AddMenuViewSchema = v.pipe(
  v.partial(
    v.object({
      anonymousUserId: v.string(),
      app: v.string(),
      gaUserId: v.string(),
      globalUserId: v.string(),
      isSponsored: v.boolean(),
      latitude: v.nullable(v.number()),
      longitude: v.nullable(v.number()),
      menuDisplayedTimestampUtc: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcode: v.string(),
      searchDisplayedTimestampUtc: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AddMenuView' }),
)

export type AddMenuView = v.InferOutput<typeof AddMenuViewSchema>

export const AddReplyMessageModelSchema = v.pipe(
  v.pipe(
    v.object({
      city: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('City this order is located in.'),
          v.metadata({ examples: ['london'], deprecated: true }),
        ),
      ),
      countryCode: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('2 letter ISO code this ticket is about.'),
          v.metadata({ examples: ['gb'] }),
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description, i.e.: main body, of the message.'),
        v.metadata({ examples: ['Happy to help!'] }),
      ),
      externalId: v.pipe(
        v.string(),
        v.description('External ID for this ticket, e.g. Scoober job ID (assigned by them).'),
        v.metadata({ examples: ['slack:1'] }),
      ),
      reason: v.pipe(
        v.string(),
        v.description('Scoober contact reason for this ticket.'),
        v.metadata({ examples: ['front_line_reason_food_quality_cold_crushed_spilled'] }),
      ),
      restaurantId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Restaurant Id of the order.'),
          v.metadata({ examples: ['1234567'] }),
        ),
      ),
      scooberJobId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Scoober job ID for this order.'),
          v.metadata({ examples: ['1234'] }),
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status of the ticket. Can be: New, pending, solved.'),
        v.metadata({ examples: ['pending'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('Subject of the message.'),
        v.metadata({ examples: ['Scoober Test'] }),
      ),
      ticketId: v.pipe(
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
        v.description('Zendesk ticket ID this message is about.'),
        v.metadata({ examples: [1234] }),
      ),
    }),
    v.description(
      'Information sent when a Just Eat agent sends a follow up message about a Scoober support ticket to Scoober',
    ),
  ),
  v.metadata({ ref: 'AddReplyMessageModel' }),
)

export type AddReplyMessageModel = v.InferOutput<typeof AddReplyMessageModelSchema>

export const AdditiveSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        code: v.pipe(v.string(), v.description('Additive code of Takeaway Standard from TMS')),
      }),
    ),
    v.description('List of Additives'),
    v.metadata({ examples: [{ code: '10.2' }] }),
  ),
  v.metadata({ ref: 'Additive' }),
)

export type Additive = v.InferOutput<typeof AdditiveSchema>

export const AddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address1: v.pipe(
          v.string(),
          v.description("Site's complete street address"),
          v.metadata({ examples: ['121 17 Ave SW #405'] }),
        ),
        city: v.pipe(
          v.string(),
          v.description("City's name"),
          v.metadata({ examples: ['Calgary'] }),
        ),
        latitude: v.pipe(
          v.number(),
          v.description('The address latitude coordinate.'),
          v.metadata({ examples: [51.048615] }),
        ),
        longitude: v.pipe(
          v.number(),
          v.description('The address longitude coordinate.'),
          v.metadata({ examples: [-114.070847] }),
        ),
        name: v.pipe(
          v.string(),
          v.description("Site's institution name or commercial name."),
          v.metadata({ examples: ['Clinic Hospital'] }),
        ),
        phone: v.pipe(
          v.string(),
          v.description("Customer's phone number"),
          v.metadata({ examples: ['+1 (222) 2222-2222'] }),
        ),
        postalCode: v.pipe(
          v.string(),
          v.description('Postal code.'),
          v.metadata({ examples: ['T0R 0X1'] }),
        ),
        province: v.pipe(
          v.string(),
          v.description("Province's name"),
          v.metadata({ examples: ['Alberta'] }),
        ),
        specialInstructions: v.pipe(
          v.string(),
          v.description('Special instructions for delivery'),
          v.metadata({ examples: ['Contactless Delivery Please'] }),
        ),
        useLatLongAddress: v.pipe(
          v.boolean(),
          v.description('When enabled use latitude and longitude address.'),
        ),
      }),
    ),
    v.description('Address information.'),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AddressGeocodingRequestSchema = v.pipe(
  v.pipe(
    v.object({
      addressLines: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description(
          'Lines of the consumers address, a minimum of 3 is preferred but only 1 is required.',
        ),
      ),
    }),
    v.metadata({
      examples: [{ addressLines: ['2 Fleet Place', 'Fleet Place', 'London', 'EC4M 7RF'] }],
    }),
  ),
  v.metadata({ ref: 'AddressGeocodingRequest' }),
)

export type AddressGeocodingRequest = v.InferOutput<typeof AddressGeocodingRequestSchema>

export const AllergenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        code: v.pipe(v.string(), v.description('Allergen code of Takeaway Standard from TMS')),
      }),
    ),
    v.description('List of  Allergens'),
    v.metadata({ examples: [{ code: 'A' }] }),
  ),
  v.metadata({ ref: 'Allergen' }),
)

export type Allergen = v.InferOutput<typeof AllergenSchema>

export const AppTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Orderpad',
      'OrdertrackerDroid',
      'OrdertrackerTouch',
      'Orderbox',
      'OrderDeliveryService',
      'OrderpadDroid',
      'OrderpadTouch',
      'None',
    ]),
    v.description('Application type'),
  ),
  v.metadata({ ref: 'AppType' }),
)

export type AppType = v.InferOutput<typeof AppTypeSchema>

export const ApproveCancellationQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      fee: v.pipe(v.nullable(v.number()), v.description('Approved fee')),
      notes: v.pipe(v.nullable(v.string()), v.description('Notes about this cancellation')),
    }),
  ),
  v.metadata({ ref: 'ApproveCancellationQuery' }),
)

export type ApproveCancellationQuery = v.InferOutput<typeof ApproveCancellationQuerySchema>

export const AttemptedDeliveryResolutionSchema = v.pipe(
  v.partial(
    v.strictObject({
      cancellationReason: v.pipe(
        v.nullable(
          v.picklist([
            'new_address_not_within_area',
            'unable_to_reprepare',
            'driver_not_available',
            'area_unsafe',
            'customer_doesnt_want_anymore',
          ]),
        ),
        v.description('Reason for cancelling order'),
      ),
      hasBeenMarkedAsOnItsWay: v.pipe(
        v.boolean(),
        v.description("Flag to indicate whether redelivery is on it's way"),
      ),
      redeliveryStatus: v.pipe(
        v.nullable(v.picklist(['driver_at_address', 'repreparing'])),
        v.description('Status of the redelivery request'),
      ),
      redeliveryTime: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Estimated redelivery time in ISO 8601 format'),
      ),
    }),
  ),
  v.metadata({ ref: 'AttemptedDeliveryResolution' }),
)

export type AttemptedDeliveryResolution = v.InferOutput<typeof AttemptedDeliveryResolutionSchema>

export const AttemptedDeliveryResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      isViewed: v.pipe(v.boolean(), v.description('Has the response been viewed')),
      message: v.pipe(v.nullable(v.string()), v.description('Response message from customer')),
      responseType: v.pipe(
        v.nullable(v.picklist(['response', 'already_delivered'])),
        v.description('Response code from the customer for attempted delivery'),
      ),
    }),
  ),
  v.metadata({ ref: 'AttemptedDeliveryResponse' }),
)

export type AttemptedDeliveryResponse = v.InferOutput<typeof AttemptedDeliveryResponseSchema>

export const AttemptedDeliveryQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      requestType: v.pipe(
        v.nullable(v.picklist(['problem_with_address', 'no_answer'])),
        v.description('Type of attempted delivery request'),
      ),
      resolution: v.pipe(
        v.nullable(AttemptedDeliveryResolutionSchema),
        v.description('The restaurants resolution to the query'),
      ),
      response: v.pipe(
        v.nullable(AttemptedDeliveryResponseSchema),
        v.description('The customers reponse to the query'),
      ),
      timeStamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('DateTime that the query was created in ISO 8601 format'),
      ),
    }),
  ),
  v.metadata({ ref: 'AttemptedDeliveryQuery' }),
)

export type AttemptedDeliveryQuery = v.InferOutput<typeof AttemptedDeliveryQuerySchema>

export const AttemptedDeliveryRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      reasonCode: v.pipe(
        v.picklist(['problem_with_address', 'no_answer']),
        v.description('Reason for requesting attempted delivery'),
      ),
    }),
  ),
  v.metadata({ ref: 'AttemptedDeliveryRequest' }),
)

export type AttemptedDeliveryRequest = v.InferOutput<typeof AttemptedDeliveryRequestSchema>

export const AttemptedDeliveryResolutionCancellationRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      reasonCode: v.pipe(
        v.picklist([
          'new_address_not_within_area',
          'unable_to_reprepare',
          'driver_not_available',
          'area_unsafe',
          'customer_doesnt_want_anymore',
        ]),
        v.description('The reason the order has been cancelled'),
      ),
    }),
  ),
  v.metadata({ ref: 'AttemptedDeliveryResolutionCancellationRequest' }),
)

export type AttemptedDeliveryResolutionCancellationRequest = v.InferOutput<
  typeof AttemptedDeliveryResolutionCancellationRequestSchema
>

export const AttemptedDeliveryResolutionRedeliveryRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      newDueDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('New date and time in ISO 8601 format the order is due to be delivered'),
      ),
      status: v.pipe(
        v.nullable(v.picklist(['driver_at_address', 'repreparing'])),
        v.description('New status of attempted delivery'),
      ),
    }),
  ),
  v.metadata({ ref: 'AttemptedDeliveryResolutionRedeliveryRequest' }),
)

export type AttemptedDeliveryResolutionRedeliveryRequest = v.InferOutput<
  typeof AttemptedDeliveryResolutionRedeliveryRequestSchema
>

export const AuthorizeResponseSchema = v.pipe(
  v.pipe(v.object({}), v.description('The response object for the `authorize` endpoint.')),
  v.metadata({ ref: 'AuthorizeResponse' }),
)

export type AuthorizeResponse = v.InferOutput<typeof AuthorizeResponseSchema>

export const AutoCompleteSearchResponseItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        classification: v.pipe(
          v.picklist(['Restaurant', 'Cuisine', 'Dish']),
          v.description('Grouping to which term belongs'),
        ),
        term: v.pipe(v.string(), v.description('Auto-completed search term')),
      }),
    ),
    v.metadata({ examples: [{ classification: 'Restaurant', term: 'Pizza Palace' }] }),
  ),
  v.metadata({ ref: 'AutoCompleteSearchResponseItem' }),
)

export type AutoCompleteSearchResponseItem = v.InferOutput<
  typeof AutoCompleteSearchResponseItemSchema
>

export const AutoCompleteSearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        terms: v.pipe(
          v.pipe(v.array(AutoCompleteSearchResponseItemSchema), v.maxLength(10)),
          v.description('Ordered list of suggested term completions'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          terms: [
            { classification: 'Restaurant', term: 'Pizza Palace' },
            { classification: 'Cuisine', term: 'Pizza' },
            { classification: 'Dish', term: 'Large Hawaiian' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'AutoCompleteSearchResponse' }),
)

export type AutoCompleteSearchResponse = v.InferOutput<typeof AutoCompleteSearchResponseSchema>

export const TimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        daysOfTheWeek: v.pipe(
          v.array(
            v.picklist([
              'monday',
              'tuesday',
              'wednesday',
              'thursday',
              'friday',
              'saturday',
              'sunday',
            ]),
          ),
          v.description('The days of the week.'),
        ),
        fromDateTime: v.pipe(
          v.string(),
          v.description(
            'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
          ),
        ),
        toDateTime: v.pipe(
          v.string(),
          v.description(
            'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'Time' }),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const AvailabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('The description of the availability.')),
        id: v.pipe(
          v.string(),
          v.description('A unique identifier at menu level for a given availability.'),
        ),
        name: v.pipe(v.string(), v.description('The name for the availability.')),
        serviceTypes: v.pipe(
          v.array(v.picklist(['collection', 'delivery'])),
          v.description(
            'Values can be "collection" or "delivery" and are used to denote what types of service apply to the availability.',
          ),
        ),
        times: v.pipe(
          v.array(TimeSchema),
          v.description('An array of times when the availability is active.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'Availability' }),
)

export type Availability = v.InferOutput<typeof AvailabilitySchema>

export const AvailableFulfilmentTimes409ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fault: v.pipe(
          v.nullable(
            v.strictObject({
              errors: v.pipe(
                v.array(
                  v.pipe(
                    v.strictObject({
                      description: v.pipe(
                        v.string(),
                        v.description(
                          'Specific details about the error that may assist you in resolving the issue.',
                        ),
                      ),
                      errorCode: v.pipe(
                        v.picklist([
                          'FULFILMENT_TIME_BANDS_INVALID',
                          'FULFILMENT_TIME_BANDS_NOT_FOUND',
                        ]),
                        v.description(
                          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                        ),
                      ),
                    }),
                    v.description(
                      'Details about the error that may assist you in resolving the issue.',
                    ),
                  ),
                ),
                v.description('List of errors that may assist you in resolving the issues.'),
              ),
              faultId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify this response back to logs, so we can easily find this specific fault.',
                ),
              ),
              traceId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
                ),
              ),
            }),
          ),
          v.description(
            'A list of values that helps identify this response back to logs, so we can easily find faults.',
          ),
        ),
      }),
    ),
    v.description('An HTTP 409 error response'),
  ),
  v.metadata({ ref: 'AvailableFulfilmentTimes409Error' }),
)

export type AvailableFulfilmentTimes409Error = v.InferOutput<
  typeof AvailableFulfilmentTimes409ErrorSchema
>

export const AvailableTimeSlotsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        available: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  from: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                      ),
                    ),
                    v.description('The available offer start time'),
                  ),
                  to: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                      ),
                    ),
                    v.description('The available offer end time'),
                  ),
                }),
              ),
              v.description('Pair of start and end time of available period to create offer'),
            ),
          ),
          v.description('The collection of available time slots in restaurant local time'),
        ),
        overlappingOfferIds: v.pipe(
          v.array(v.string()),
          v.description('The collection of overlapped offer ids for same date'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          available: [
            { from: '12:00:00', to: '12:30:00' },
            { from: '12:30:00', to: '13:00:00' },
          ],
          overlappingOfferIds: ['1', '2'],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'AvailableTimeSlotsResponse' }),
)

export type AvailableTimeSlotsResponse = v.InferOutput<typeof AvailableTimeSlotsResponseSchema>

export const BadItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.nullable(v.string()), v.description('Name of the item')),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Quantity of bad items'),
      ),
      totalCost: v.pipe(v.number(), v.description('Total cost of all bad items')),
      unitPrice: v.pipe(v.number(), v.description('Price of a single item in local currency')),
    }),
  ),
  v.metadata({ ref: 'BadItem' }),
)

export type BadItem = v.InferOutput<typeof BadItemSchema>

export const BadItemsGroupedByIssueSchema = v.pipe(
  v.partial(
    v.strictObject({
      issue: v.pipe(
        v.nullable(v.picklist(['Missing', 'Cold', 'Damaged'])),
        v.description('Bad item issue type'),
      ),
      items: v.pipe(
        v.nullable(v.array(BadItemSchema)),
        v.description('Group of items which have the same issue type'),
      ),
    }),
  ),
  v.metadata({ ref: 'BadItemsGroupedByIssue' }),
)

export type BadItemsGroupedByIssue = v.InferOutput<typeof BadItemsGroupedByIssueSchema>

export const BadItemClaimStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['Pending', 'Viewed', 'RefundAccepted', 'RefundRefused']),
    v.description('Current status of a bad item claim'),
  ),
  v.metadata({ ref: 'BadItemClaimStatus' }),
)

export type BadItemClaimStatus = v.InferOutput<typeof BadItemClaimStatusSchema>

export const BadItemClaimSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.nullable(v.string()), v.description('Id of the claim')),
      issues: v.pipe(
        v.nullable(v.array(BadItemsGroupedByIssueSchema)),
        v.description('Bad item issues'),
      ),
      refundRefusedReasonCode: v.pipe(
        v.nullable(v.string()),
        v.description('If claim is refused, the reason for refusal'),
      ),
      status: v.pipe(BadItemClaimStatusSchema, v.description('Current status of the claim')),
      totalCost: v.pipe(v.number(), v.description('Total cost of the claim in local currency')),
    }),
  ),
  v.metadata({ ref: 'BadItemClaim' }),
)

export type BadItemClaim = v.InferOutput<typeof BadItemClaimSchema>

export const BadItemClaimUpdateSchema = v.pipe(
  v.partial(
    v.strictObject({
      comment: v.pipe(v.nullable(v.string()), v.description('Additional comment')),
      newStatus: v.pipe(BadItemClaimStatusSchema, v.description('New status of claim')),
      refundRejectedReasonCode: v.pipe(
        v.picklist([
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
        ]),
        v.description('If claim is refused, the reason for refusal'),
      ),
    }),
  ),
  v.metadata({ ref: 'BadItemClaimUpdate' }),
)

export type BadItemClaimUpdate = v.InferOutput<typeof BadItemClaimUpdateSchema>

export const HelpActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          v.string(),
          v.description('The specific action a button tap invokes.  Content depends on type.'),
        ),
        buttonEvent: v.pipe(
          v.partial(
            v.object({
              action: v.pipe(v.string(), v.description('Google Analytics action')),
              category: v.pipe(v.string(), v.description('Google Analytics category')),
              label: v.pipe(v.string(), v.description('Google Analytics label (if any)')),
              value: v.pipe(v.number(), v.description('Google Analytics value (if any)')),
            }),
          ),
          v.description('The analytics event to send on tap'),
        ),
        buttonType: v.pipe(
          v.picklist([
            'Primary',
            'Secondary',
            'TextOnly',
            'CloseButton',
            'Option',
            'OptionExtra',
            'FoodSafety',
          ]),
          v.description('Display type of button'),
        ),
        data: v.pipe(v.any(), v.description('Data to post back (for use with type: ChapiPost).')),
        department: v.pipe(
          v.string(),
          v.description('LiveChat department (for use with type: LiveChat)'),
        ),
        id: v.pipe(v.string(), v.description('Unique but meaningful id for the action')),
        notes: v.pipe(
          v.string(),
          v.description('Notes to pass to LiveChat (for use with type: LiveChat)'),
        ),
        postText: v.pipe(v.array(v.string()), v.description('Paragraphs to display after button')),
        preText: v.pipe(v.array(v.string()), v.description('Paragraphs to display before button')),
        title: v.pipe(v.string(), v.description('Caption for the button')),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of action a button tap invokes'),
        ),
      }),
    ),
    v.description(
      'Represents a possible action (i.e. button) on personalised help home page or as part of a flow',
    ),
  ),
  v.metadata({ ref: 'HelpAction' }),
)

export type HelpAction = v.InferOutput<typeof HelpActionSchema>

export const ExperimentEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Unique but meaningful id for the experiment')),
        name: v.pipe(v.string(), v.description('A name that describes the experiment')),
        parentId: v.pipe(
          v.string(),
          v.description('The parent experiment id of the current experiment'),
        ),
        platform: v.pipe(v.string(), v.description('The platform where the experiment comes from')),
        variantName: v.pipe(
          v.string(),
          v.description('The name of the variant the user is bucketed into'),
        ),
        version: v.pipe(v.string(), v.description('The version of the running experiment')),
      }),
    ),
    v.description(
      'Represents a possible experiment event on personalised help attached to customisation or to a Help Action. This will be sent from the client as an ExperimentV2 Google Analytics event',
    ),
  ),
  v.metadata({ ref: 'ExperimentEvent' }),
)

export type ExperimentEvent = v.InferOutput<typeof ExperimentEventSchema>

export const FlowStepBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        closeButton: HelpActionSchema,
        experimentEvents: v.pipe(
          v.array(ExperimentEventSchema),
          v.description('list of experiments running for this client'),
        ),
        screenEvent: v.partial(
          v.object({ dataLayer: v.partial(v.looseObject({ screenName: v.string() })) }),
        ),
        title: v.string(),
      }),
    ),
    v.description('Abstract base schema for flow steps.'),
  ),
  v.metadata({ ref: 'FlowStepBase' }),
)

export type FlowStepBase = v.InferOutput<typeof FlowStepBaseSchema>

export const BadItemIssueSelectionStepSchema = v.pipe(
  v.pipe(
    v.intersect([
      FlowStepBaseSchema,
      v.partial(
        v.object({
          actions: v.pipe(
            v.array(HelpActionSchema),
            v.description('Array of actions (i.e. buttons)'),
          ),
          body: v.pipe(v.array(v.string()), v.description('Array of paragraphs for body text')),
          foodSafetyAction: v.pipe(
            HelpActionSchema,
            v.description('Action that opens Food Safety info'),
          ),
          header: v.pipe(v.string(), v.description('Display header')),
          issueOptionActions: v.pipe(
            v.array(v.pipe(HelpActionSchema, v.description('Array of items to choose'))),
            v.description('Array of actions that select the issue'),
          ),
          leaveReviewAction: v.pipe(HelpActionSchema, v.description('Action to leave a review')),
        }),
      ),
    ]),
    v.description(
      'Flow step used for selecting the issue (e.g. missing / cold) when complaining about order items',
    ),
  ),
  v.metadata({ ref: 'BadItemIssueSelectionStep' }),
)

export type BadItemIssueSelectionStep = v.InferOutput<typeof BadItemIssueSelectionStepSchema>

export const BadRequestMarketingResponseSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description('400 Bad Request Returned'),
    v.metadata({
      examples: [
        {
          errors: [{ description: 'Bad Request', errorCode: '400' }],
          faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
          message: 'Unable to process the request.',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'BadRequestMarketingResponse' }),
)

export type BadRequestMarketingResponse = v.InferOutput<typeof BadRequestMarketingResponseSchema>

export const BasketErrorTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'BasketErrorType' }),
)

export type BasketErrorType = v.InferOutput<typeof BasketErrorTypeSchema>

export const BasketErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorType: BasketErrorTypeSchema,
        InnerErrors: v.array(
          v.partial(v.object({ ErrorType: BasketErrorTypeSchema, Message: v.string() })),
        ),
        Message: v.string(),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: 'BasketErrorResponse' }),
)

export type BasketErrorResponse = v.InferOutput<typeof BasketErrorResponseSchema>

export const BasketGeoLocationSchema = v.pipe(
  v.partial(v.object({ Latitude: v.number(), Longitude: v.number() })),
  v.metadata({ ref: 'BasketGeoLocation' }),
)

export type BasketGeoLocation = v.InferOutput<typeof BasketGeoLocationSchema>

export const BasketLocationSchema = v.pipe(
  v.partial(
    v.object({
      GeoLocation: v.pipe(
        v.nullable(BasketGeoLocationSchema),
        v.description('Not available across platform yet, but applied for future proofing.'),
      ),
      ZipCode: v.string(),
    }),
  ),
  v.metadata({ ref: 'BasketLocation' }),
)

export type BasketLocation = v.InferOutput<typeof BasketLocationSchema>

export const ExperimentValueSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the experiment.')),
      variant: v.pipe(
        v.string(),
        v.description(
          'The value that the user has been bucketed into, also known as the variant. For\r\nexample in an A/B test, this would be "A" or "B".',
        ),
      ),
    }),
    v.description('Defines data related to an experiment.'),
  ),
  v.metadata({ ref: 'ExperimentValue' }),
)

export type ExperimentValue = v.InferOutput<typeof ExperimentValueSchema>

export const BasketProductsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      productIds: v.pipe(
        v.array(v.string()),
        v.description("An array of product ids that are in the user's basket."),
      ),
      restaurantId: v.pipe(
        v.string(),
        v.description('The id of the restaurant that the recommendations are for.'),
      ),
      userExperimentValues: v.pipe(
        v.array(ExperimentValueSchema),
        v.description(
          'An array of experiment name/variant values that the user is part of.\r\nIf none of these match the experiment names that the Cross Sell API\r\nknows about, an error will be thrown.',
        ),
      ),
    }),
    v.description(
      "Describes a request for product recommendations based on products in a user's basket.",
    ),
  ),
  v.metadata({ ref: 'BasketProductsRequest' }),
)

export type BasketProductsRequest = v.InferOutput<typeof BasketProductsRequestSchema>

export const BasketTotalsSchema = v.pipe(
  v.partial(v.object({ SubTotal: v.number(), Total: v.number() })),
  v.metadata({ ref: 'BasketTotals' }),
)

export type BasketTotals = v.InferOutput<typeof BasketTotalsSchema>

export const CategoryOfferSchema = v.pipe(
  v.partial(
    v.object({
      CategoryId: v.string(),
      DiscountType: v.pipe(v.string(), v.description('The type of discount')),
      DiscountValue: v.number(),
      OfferId: v.pipe(
        v.nullable(v.string()),
        v.description('The unique identifier of underlying consumer offers, if applicable'),
      ),
      ProductId: v.pipe(
        v.string(),
        v.description('The unique identifier of product qualified for discount'),
      ),
    }),
  ),
  v.metadata({ ref: 'CategoryOffer' }),
)

export type CategoryOffer = v.InferOutput<typeof CategoryOfferSchema>

export const ModifierSchema = v.pipe(
  v.object({
    MaximumAdditionalModifiers: v.number(),
    ModifierId: v.optional(v.string()),
    Name: v.optional(v.string()),
    Quantity: v.optional(v.number()),
    TotalPrice: v.optional(v.number()),
  }),
  v.metadata({ ref: 'Modifier' }),
)

export type Modifier = v.InferOutput<typeof ModifierSchema>

export const ModifierGroupSchema = v.pipe(
  v.object({
    MinimumChoices: v.number(),
    ModifierGroupId: v.optional(v.string()),
    Modifiers: v.optional(v.array(ModifierSchema)),
  }),
  v.metadata({ ref: 'ModifierGroup' }),
)

export type ModifierGroup = v.InferOutput<typeof ModifierGroupSchema>

export const RemovedIngredientSchema = v.pipe(
  v.partial(v.object({ Details: v.string() })),
  v.metadata({ ref: 'RemovedIngredient' }),
)

export type RemovedIngredient = v.InferOutput<typeof RemovedIngredientSchema>

export const DealProductSchema = v.pipe(
  v.partial(
    v.object({
      ModifierGroups: v.nullable(v.array(ModifierGroupSchema)),
      Name: v.string(),
      ProductId: v.string(),
      Quantity: v.number(),
      RemovedIngredients: v.nullable(v.array(RemovedIngredientSchema)),
      TotalPrice: v.number(),
      Variation: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'DealProduct' }),
)

export type DealProduct = v.InferOutput<typeof DealProductSchema>

export const DealGroupSchema = v.pipe(
  v.partial(v.object({ DealGroupId: v.string(), Products: v.array(DealProductSchema) })),
  v.metadata({ ref: 'DealGroup' }),
)

export type DealGroup = v.InferOutput<typeof DealGroupSchema>

export const DealSchema = v.pipe(
  v.partial(
    v.object({
      BasketProductIds: v.array(v.string()),
      CategoryId: v.string(),
      DealGroups: v.array(DealGroupSchema),
      Name: v.string(),
      ProductId: v.string(),
      Quantity: v.number(),
      TotalPrice: v.number(),
      Variation: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Deal' }),
)

export type Deal = v.InferOutput<typeof DealSchema>

export const PaymentDirectivesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DisableCashPayment: v.pipe(
          v.boolean(),
          v.description('Indicates if cash payment option should be disabled'),
        ),
      }),
    ),
    v.description('The directives for payment component'),
  ),
  v.metadata({ ref: 'PaymentDirectives' }),
)

export type PaymentDirectives = v.InferOutput<typeof PaymentDirectivesSchema>

export const ProductSchema = v.pipe(
  v.partial(
    v.object({
      BasketProductIds: v.array(v.string()),
      CategoryId: v.string(),
      ModifierGroups: v.nullable(v.array(ModifierGroupSchema)),
      Name: v.string(),
      ProductId: v.string(),
      Quantity: v.number(),
      RemovedIngredients: v.nullable(v.array(RemovedIngredientSchema)),
      TotalPrice: v.number(),
      Variation: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const InvalidProductSchema = v.pipe(
  v.partial(v.object({ Name: v.string(), ProductId: v.string() })),
  v.metadata({ ref: 'InvalidProduct' }),
)

export type InvalidProduct = v.InferOutput<typeof InvalidProductSchema>

export const ItemDiscountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        discountPercentage: v.pipe(v.number(), v.description('The discount percentage applied.')),
        modifierGroups: v.pipe(
          v.nullable(v.array(ModifierGroupSchema)),
          v.description('The collection of preselected modifier groups for the item.'),
        ),
        productId: v.pipe(
          v.string(),
          v.description('The unique identifier of the discounted product item.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ItemDiscount' }),
)

export type ItemDiscount = v.InferOutput<typeof ItemDiscountSchema>

export const ItemDiscountPromptSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        description: v.pipe(
          v.string(),
          v.description('The description of offer to show in prompt for customer'),
        ),
        header: v.pipe(v.string(), v.description('The header to show in prompt for customer')),
        itemDiscounts: v.pipe(
          v.array(ItemDiscountSchema),
          v.description('The array of items with discounts'),
        ),
        title: v.pipe(v.string(), v.description('The title to show in prompt for customer')),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ItemDiscountPrompt' }),
)

export type ItemDiscountPrompt = v.InferOutput<typeof ItemDiscountPromptSchema>

export const OfflineProductSchema = v.pipe(
  v.partial(v.object({ Name: v.string(), ProductId: v.string() })),
  v.metadata({ ref: 'OfflineProduct' }),
)

export type OfflineProduct = v.InferOutput<typeof OfflineProductSchema>

export const PromptsSchema = v.pipe(
  v.partial(
    v.object({
      DiscountApplied: v.nullable(v.partial(v.object({ Amount: v.number() }))),
      InvalidProducts: v.array(InvalidProductSchema),
      ItemDiscounts: v.pipe(
        v.array(ItemDiscountPromptSchema),
        v.description('Collection of item discount prompts to be shown customer'),
      ),
      Offers: v.array(
        v.partial(
          v.object({
            DiscountValue: v.number(),
            OfferType: v.string(),
            QualifyingValue: v.number(),
            ToSpendValue: v.number(),
          }),
        ),
      ),
      OfflineProducts: v.array(OfflineProductSchema),
      RequiresOther: v.boolean(),
      SpendMore: v.nullable(
        v.partial(v.object({ MinimumOrderAmount: v.number(), ToSpend: v.number() })),
      ),
    }),
  ),
  v.metadata({ ref: 'Prompts' }),
)

export type Prompts = v.InferOutput<typeof PromptsSchema>

export const RestaurantOfferSchema = v.pipe(
  v.object({
    ConsumerSegment: v.pipe(
      v.string(),
      v.description('Consumer Segment to which offer applies'),
      v.metadata({ examples: ['NewToRestaurant'] }),
    ),
    DiscountApplied: v.pipe(v.number(), v.description('The money value discount')),
    DiscountCode: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The unique code of the discount, acts as a lock object at payment stage'),
      ),
    ),
    DiscountValue: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The percentage value discount. Returned 0 when offer is not of Percent type',
        ),
      ),
    ),
    OfferId: v.pipe(v.string(), v.description('The unique identifier of the offer')),
    OfferType: v.pipe(v.string(), v.description('The type of the offer')),
  }),
  v.metadata({ ref: 'RestaurantOffer' }),
)

export type RestaurantOffer = v.InferOutput<typeof RestaurantOfferSchema>

export const BasketSummarySchema = v.pipe(
  v.object({
    BasketTotals: v.optional(v.object({})),
    CategoryOffers: v.optional(v.array(CategoryOfferSchema)),
    Deals: v.optional(v.array(DealSchema)),
    DeliveryCharge: v.optional(v.number()),
    MaximumAdditionalOrderItems: v.number(),
    PaymentDirectives: v.optional(
      v.pipe(
        PaymentDirectivesSchema,
        v.description('The directives to payment component'),
        v.metadata({ examples: [{ DisableCashPayment: true }] }),
      ),
    ),
    Products: v.optional(v.array(ProductSchema)),
    Prompts: v.optional(v.nullable(PromptsSchema)),
    RestaurantOffers: v.optional(
      v.pipe(
        v.array(RestaurantOfferSchema),
        v.description('The list of restaurant offers'),
        v.metadata({
          examples: [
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
    ),
  }),
  v.metadata({ ref: 'BasketSummary' }),
)

export type BasketSummary = v.InferOutput<typeof BasketSummarySchema>

export const BasketResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BasketId: v.string(),
        BasketSummary: v.pipe(
          BasketSummarySchema,
          v.description('Information for displaying the basket to the user.'),
        ),
        CreateDate: v.pipe(v.nullable(v.string()), v.description('`YYYY-MM-DDThh:mm:ssZ (UTC)`')),
        IsOrderable: v.boolean(),
        MenuGroupId: v.string(),
        RestaurantSeoName: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A unique per tenant identifier for a restaurant used for external operations.',
          ),
        ),
        ServiceType: v.string(),
      }),
    ),
    v.description('The response object for all basket endpoints.'),
  ),
  v.metadata({ ref: 'BasketResponse' }),
)

export type BasketResponse = v.InferOutput<typeof BasketResponseSchema>

export const BenderErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(v.string(), v.description('Error Title')),
        message: v.pipe(v.string(), v.description('Error Message Text')),
      }),
    ),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: 'BenderErrorResponse' }),
)

export type BenderErrorResponse = v.InferOutput<typeof BenderErrorResponseSchema>

export const BenderFlexStateTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['CODE_RED', 'OPEN', 'SEEKING', 'CLOSED', 'Off']),
    v.description(
      '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
    ),
  ),
  v.metadata({ ref: 'BenderFlexStateType' }),
)

export type BenderFlexStateType = v.InferOutput<typeof BenderFlexStateTypeSchema>

export const FlexStateTypeSchema = v.pipe(
  v.picklist(['CODE_RED', 'OPEN', 'SEEKING']),
  v.metadata({ ref: 'FlexStateType' }),
)

export type FlexStateType = v.InferOutput<typeof FlexStateTypeSchema>

export const SettingsFlexStatesSchema = v.pipe(
  v.partial(
    v.object({
      averageAssignableJobLoad: v.pipe(
        v.nullable(v.number()),
        v.description('Average assignable Job load for given state type'),
      ),
      flexStateType: v.pipe(FlexStateTypeSchema, v.description('Flex State Type Options')),
      triggerUsage: v.pipe(v.number(), v.description('Usage percentage for given state type')),
    }),
  ),
  v.metadata({ ref: 'SettingsFlexStates' }),
)

export type SettingsFlexStates = v.InferOutput<typeof SettingsFlexStatesSchema>

export const BenderSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        benderStatus: v.pipe(v.boolean(), v.description('Bender On/Off Status')),
        deliveryZoneId: v.pipe(v.string(), v.description('Bender Settings Delivery Zone Id')),
        protectionThreshold: v.pipe(
          v.number(),
          v.description('Number of hours of Threshold protection'),
        ),
        settingsFlexStates: v.pipe(
          SettingsFlexStatesSchema,
          v.description('Flex states information for given Delivery Zone Id'),
        ),
        targetUsage: v.pipe(
          v.nullable(v.number()),
          v.description('Minimum target Usage Percentage'),
        ),
      }),
    ),
    v.description('The bender settings object for all endpoints.'),
  ),
  v.metadata({ ref: 'BenderSettings' }),
)

export type BenderSettings = v.InferOutput<typeof BenderSettingsSchema>

export const BenderSettingsListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        benderSettingsList: v.pipe(
          v.array(BenderSettingsSchema),
          v.description('List of Bender Settings'),
        ),
      }),
    ),
    v.description('Bender Settings List'),
  ),
  v.metadata({ ref: 'BenderSettingsList' }),
)

export type BenderSettingsList = v.InferOutput<typeof BenderSettingsListSchema>

export const BonusTypeSchema = v.pipe(
  v.pipe(
    v.literal('TOP_UP_PROMOTION'),
    v.description(
      "Types of bonuses that may be granted to the courier. <p>TOP_UP_PROMOTION - In order to calculate top up promotion skip has a database table containing required acceptance rate and top up value for each existing delivery zone, when the courier's order acceptance rate is greater than the required acceptance rate and the total value is lower than top up value for that given delivery zone, the courier will be granted the difference between the top up value and total order value, know as top up promotion.</p>",
    ),
  ),
  v.metadata({ ref: 'BonusType' }),
)

export type BonusType = v.InferOutput<typeof BonusTypeSchema>

export const BonusSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          BonusTypeSchema,
          v.description('Types of bonuses that may be granted to the courier.'),
        ),
        value: v.pipe(v.number(), v.description('Bonus value')),
      }),
    ),
    v.description('The zone profile object for a given delivery zone.'),
  ),
  v.metadata({ ref: 'BonusSummary' }),
)

export type BonusSummary = v.InferOutput<typeof BonusSummarySchema>

export const BringOnlineRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      comment: v.pipe(v.nullable(v.string()), v.description('Any additional information')),
    }),
  ),
  v.metadata({ ref: 'BringOnlineRequest' }),
)

export type BringOnlineRequest = v.InferOutput<typeof BringOnlineRequestSchema>

export const CallReceivedOrUpdatedModelSchema = v.pipe(
  v.partial(
    v.object({
      callSid: v.pipe(v.string(), v.description('UID used by Twilio, identifying a phone call')),
      callStep: v.pipe(v.string(), v.description('CallStep')),
      callerId: v.pipe(v.string(), v.description("Caller's phone number")),
      orderId: v.pipe(v.string(), v.description('Legacy/friendly Order ID')),
      queryType: v.pipe(v.string(), v.description('QueryType')),
      resolution: v.pipe(v.string(), v.description('Resolution')),
      status: v.pipe(v.string(), v.description('Contains the status of the order, if known')),
      tags: v.pipe(
        v.string(),
        v.description(
          'Open-ended tag collection, for on-the-fly adjustment of data slicing; comma separated.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CallReceivedOrUpdatedModel' }),
)

export type CallReceivedOrUpdatedModel = v.InferOutput<typeof CallReceivedOrUpdatedModelSchema>

export const CallerInformationCallRequestSchema = v.pipe(
  v.partial(
    v.object({
      accountSid: v.pipe(
        v.string(),
        v.description('The SID of the Twilio Account that created the Call resource'),
      ),
      apiVersion: v.pipe(
        v.string(),
        v.description('The Twilio API version used to start a new TwiML session'),
      ),
      callSid: v.pipe(
        v.string(),
        v.description('A unique identifier for the call, generated by Twilio'),
      ),
      callStatus: v.pipe(v.string(), v.description('A descriptive status for the call')),
      called: v.pipe(v.string(), v.description('The caller identifier')),
      calledCountry: v.pipe(v.string(), v.description('The country of the called sender')),
      calledState: v.pipe(v.string(), v.description('The state of the called sender')),
      caller: v.pipe(v.string(), v.description('The name or phone number of the caller')),
      callerCountry: v.pipe(v.string(), v.description('The country of the called sender')),
      digits: v.pipe(v.string(), v.description('The digits that caller entered on their keypad')),
      direction: v.pipe(v.string(), v.description('A string describing the direction of the call')),
      finishedOnKey: v.pipe(
        v.string(),
        v.description('Gets or sets a value that caller pressed to submit their digits input'),
      ),
      from: v.pipe(
        v.string(),
        v.description('The phone number or client identifier to use as the caller id'),
      ),
      fromCountry: v.pipe(v.string(), v.description('The country of the called sender')),
      to: v.pipe(
        v.string(),
        v.description('The phone number, SIP address, or client identifier to call'),
      ),
      toCountry: v.pipe(v.string(), v.description('The country of the recipient')),
    }),
  ),
  v.metadata({ ref: 'CallerInformationCallRequest' }),
)

export type CallerInformationCallRequest = v.InferOutput<typeof CallerInformationCallRequestSchema>

export const CancelOrderResolutionSchema = v.pipe(
  v.partial(
    v.object({
      ReasonCode: v.pipe(
        v.picklist([
          'NewAddressNotWithinDeliveryArea',
          'UnableToReprepare',
          'DriverNoLongerAvailable',
          'AreaIsUnsafe',
          'CustomerDoesnotWantOrderAnymore',
        ]),
        v.description('The reason the order has been cancelled'),
      ),
    }),
  ),
  v.metadata({ ref: 'CancelOrderResolution' }),
)

export type CancelOrderResolution = v.InferOutput<typeof CancelOrderResolutionSchema>

export const CancellationInitiatedBySchema = v.pipe(
  v.pipe(
    v.picklist(['Unknown', 'Restaurant', 'Customer', 'System']),
    v.description('Who initiated the cancellation'),
  ),
  v.metadata({ ref: 'CancellationInitiatedBy' }),
)

export type CancellationInitiatedBy = v.InferOutput<typeof CancellationInitiatedBySchema>

export const CancellationReasonSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(
        v.nullable(
          v.picklist([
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
        ),
        v.description('Reason for order cancellation'),
      ),
      description: v.pipe(v.nullable(v.string()), v.description('Any additional comments')),
    }),
  ),
  v.metadata({ ref: 'CancellationReason' }),
)

export type CancellationReason = v.InferOutput<typeof CancellationReasonSchema>

export const CancellationRestaurantTransactionTypeSchema = v.pipe(
  v.pipe(v.picklist(['Unknown', 'Compensation', 'Fee']), v.description('The transaction type')),
  v.metadata({ ref: 'CancellationRestaurantTransactionType' }),
)

export type CancellationRestaurantTransactionType = v.InferOutput<
  typeof CancellationRestaurantTransactionTypeSchema
>

export const CancellationRestaurantTransactionSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(v.number(), v.description('The total amount of the transaction')),
      percentage: v.pipe(
        v.number(),
        v.description('The percentage of the order value of the transaction'),
      ),
      type: v.pipe(
        CancellationRestaurantTransactionTypeSchema,
        v.description('The type of cancellation transaction'),
      ),
    }),
  ),
  v.metadata({ ref: 'CancellationRestaurantTransaction' }),
)

export type CancellationRestaurantTransaction = v.InferOutput<
  typeof CancellationRestaurantTransactionSchema
>

export const CancellationInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      canRequestCompensation: v.pipe(
        v.boolean(),
        v.description('Can the restaurant claim compensation for this cancellation'),
      ),
      hasRequestedCompensation: v.pipe(
        v.boolean(),
        v.description('Has the restaurant claimed compensation for this cancellation'),
      ),
      initiatedBy: v.pipe(
        CancellationInitiatedBySchema,
        v.description('Whether cancellation has been initiated by restaurant or consumer'),
      ),
      reason: v.pipe(
        v.nullable(CancellationReasonSchema),
        v.description('Reason for cancellation'),
      ),
      restaurantAware: v.pipe(
        v.boolean(),
        v.description('Is restaurant already aware of the cancellation'),
      ),
      restaurantTransaction: v.pipe(
        v.nullable(CancellationRestaurantTransactionSchema),
        v.description(
          'Potential compensation or fee applied to the restaurant for the cancellation',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CancellationInfo' }),
)

export type CancellationInfo = v.InferOutput<typeof CancellationInfoSchema>

export const PolicyEligibilitySchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(
        v.nullable(
          v.picklist([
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
        ),
        v.description('Policy rule name'),
      ),
      passed: v.pipe(v.boolean(), v.description('Passed or not')),
    }),
  ),
  v.metadata({ ref: 'PolicyEligibility' }),
)

export type PolicyEligibility = v.InferOutput<typeof PolicyEligibilitySchema>

export const PolicyFeeSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(v.number(), v.description('Amount to be returned in local currency')),
      justificationCode: v.pipe(
        v.nullable(
          v.picklist([
            'CancellationOutsideWindow',
            'UnChargeableReason',
            'EmptyAcceptedAt',
            'CancellationInsideWindow',
          ]),
        ),
        v.description('Justification code'),
      ),
      percentage: v.pipe(v.number(), v.description('Percentage to be returned')),
    }),
  ),
  v.metadata({ ref: 'PolicyFee' }),
)

export type PolicyFee = v.InferOutput<typeof PolicyFeeSchema>

export const PolicyOutcomeSchema = v.pipe(
  v.partial(
    v.strictObject({
      decision: v.pipe(
        v.nullable(v.picklist(['Offered', 'Declined'])),
        v.description('Decision after policy run'),
      ),
      fee: v.pipe(PolicyFeeSchema, v.description('Fee details after the policy run')),
    }),
  ),
  v.metadata({ ref: 'PolicyOutcome' }),
)

export type PolicyOutcome = v.InferOutput<typeof PolicyOutcomeSchema>

export const PolicyResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      eligibility: v.pipe(
        v.nullable(v.array(PolicyEligibilitySchema)),
        v.description('Eligibility details'),
      ),
      outcome: v.pipe(PolicyOutcomeSchema, v.description('Result of the policy run')),
    }),
  ),
  v.metadata({ ref: 'PolicyResult' }),
)

export type PolicyResult = v.InferOutput<typeof PolicyResultSchema>

export const CancellationResolutionSchema = v.pipe(
  v.partial(
    v.strictObject({
      at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation date and time of the cancellation in ISO 8601 format'),
      ),
      by: v.pipe(
        v.nullable(v.picklist(['Agent', 'Restaurant', 'System'])),
        v.description('Role of cancellation requester'),
      ),
      feeApplied: v.pipe(v.number(), v.description('Approved amount')),
      notes: v.pipe(v.nullable(v.string()), v.description('Additional notes')),
      state: v.pipe(
        v.nullable(v.literal('Approved')),
        v.description('State of the cancellation resolution'),
      ),
      userName: v.pipe(
        v.nullable(v.string()),
        v.description('User name who created this cancellation'),
      ),
    }),
  ),
  v.metadata({ ref: 'CancellationResolution' }),
)

export type CancellationResolution = v.InferOutput<typeof CancellationResolutionSchema>

export const CancellationQueryResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      comments: v.pipe(v.nullable(v.string()), v.description('Additional comments')),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Cancellation query creation date and time in ISO 8601 format'),
      ),
      orderId: v.pipe(v.nullable(v.string()), v.description('The id of the order')),
      policyResult: v.pipe(PolicyResultSchema, v.description('Result of the policy run')),
      reasonCode: v.pipe(
        v.nullable(
          v.picklist([
            'rest_cancelled_customer_requested',
            'rest_cancelled_customer_absent',
            'rest_cancelled_out_of_stock',
            'rest_cancelled_drivers_unavailable',
            'rest_cancelled_fake_order',
            'rest_cancelled_too_busy',
            'rest_cancelled_other',
          ]),
        ),
        v.description('Reason for order cancellation'),
      ),
      resolution: v.pipe(
        CancellationResolutionSchema,
        v.description('Resolution of this cancellation querry'),
      ),
      state: v.pipe(
        v.nullable(v.picklist(['New', 'Offered', 'Declined', 'Approved'])),
        v.description('Cancellation query outcome'),
      ),
    }),
  ),
  v.metadata({ ref: 'CancellationQueryResponse' }),
)

export type CancellationQueryResponse = v.InferOutput<typeof CancellationQueryResponseSchema>

export const CategoriesResponseSchema = v.pipe(
  v.pipe(
    v.array(
      v.partial(
        v.object({
          Description: v.pipe(v.string(), v.description('Category description.')),
          Id: v.pipe(v.string(), v.description('Category identifier.')),
          Name: v.pipe(v.string(), v.description('Category name.')),
        }),
      ),
    ),
    v.description('Categories of products for given restaurant.'),
  ),
  v.metadata({ ref: 'CategoriesResponse' }),
)

export type CategoriesResponse = v.InferOutput<typeof CategoriesResponseSchema>

export const CategoryBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('The description of the category.')),
        id: v.pipe(
          v.string(),
          v.description('A unique identifier at menu level for a given category.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the category.')),
      }),
    ),
    v.metadata({ examples: [{ description: '', id: '3', name: 'Starters' }] }),
  ),
  v.metadata({ ref: 'CategoryBase' }),
)

export type CategoryBase = v.InferOutput<typeof CategoryBaseSchema>

export const CategorySchema = v.pipe(
  v.pipe(
    v.intersect([
      CategoryBaseSchema,
      v.partial(
        v.object({
          itemIds: v.pipe(
            v.array(v.string()),
            v.description(
              'The ids of the menu items that are within the category. Each id must be unique within the category.',
            ),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
        {
          description: '',
          id: '3',
          itemIds: ['65143901', '65143902', '65143903', '65143904', '65143905'],
          name: 'Starters',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoryRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.pipe(v.string(), v.description('Id of the Category')),
        Name: v.pipe(v.string(), v.description('Name of the Category')),
      }),
    ),
    v.metadata({ examples: [{ Id: '21', Name: 'Pizzas' }] }),
  ),
  v.metadata({ ref: 'CategoryRequest' }),
)

export type CategoryRequest = v.InferOutput<typeof CategoryRequestSchema>

export const CategoryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.pipe(v.string(), v.description('Id of the Category')),
        Name: v.pipe(v.string(), v.description('Name of the Category')),
      }),
    ),
    v.metadata({ examples: [{ Id: '21', Name: 'Pizzas' }] }),
  ),
  v.metadata({ ref: 'CategoryResponse' }),
)

export type CategoryResponse = v.InferOutput<typeof CategoryResponseSchema>

export const ChangeRestaurantContactsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ownerMobileNumber: v.pipe(
          v.string(),
          v.description('Restaurant owner mobile phone number in E.164 format.'),
        ),
        restaurantEmailAddress: v.pipe(v.string(), v.description('Restaurant email address')),
        restaurantPhoneNumber: v.pipe(
          v.string(),
          v.description('Restaurant phone number in E.164 format.'),
        ),
      }),
    ),
    v.description('Request containing new restaurant and owner contact details'),
    v.metadata({
      examples: [
        {
          ownerMobileNumber: '+14151231234',
          restaurantEmailAddress: 'super-kebab@gmail.com',
          restaurantPhoneNumber: '+14151231234',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ChangeRestaurantContactsRequest' }),
)

export type ChangeRestaurantContactsRequest = v.InferOutput<
  typeof ChangeRestaurantContactsRequestSchema
>

export const ChangeRestaurantLogoRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileKey: v.pipe(
          v.string(),
          v.description('Path to the file that was uploaded to the AWS S3 bucket'),
        ),
      }),
    ),
    v.description('Request containing path to new logo file that was  uploaded to AWS S3 bucket'),
    v.metadata({ examples: [{ fileKey: 'ASIASJNB7IVSWQWRLQEQ_logo.jpeg' }] }),
  ),
  v.metadata({ ref: 'ChangeRestaurantLogoRequest' }),
)

export type ChangeRestaurantLogoRequest = v.InferOutput<typeof ChangeRestaurantLogoRequestSchema>

export const ChangeRestaurantMenuItemsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containsAllergensInfomation: v.pipe(
          v.boolean(),
          v.description('The value indicating whether request has changes of allergen information'),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'The message with the details of what needs to be changed in the menu (item/section/category)',
          ),
        ),
      }),
    ),
    v.description(
      'Request containing information about what to change in the restaurant menu (item/section/category)',
    ),
    v.metadata({
      examples: [
        {
          containsAllergensInfomation: true,
          message: 'Change name from "Meat burger" to "Vegan burger"',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ChangeRestaurantMenuItemsRequest' }),
)

export type ChangeRestaurantMenuItemsRequest = v.InferOutput<
  typeof ChangeRestaurantMenuItemsRequestSchema
>

export const ChangeRestaurantMenuPricesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileKeys: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('Path to the file that was uploaded to the certain AWS S3 bucket'),
            ),
          ),
          v.description(
            'Array of paths to the updated menu files that Were uploaded to the AWS S3 bucket',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description('The message with the details of what prices need to be changed'),
        ),
      }),
    ),
    v.description('Request containing information about restaurant menu price changes'),
    v.metadata({
      examples: [
        {
          fileKeys: ['3c81dq0k9bhj1bn_menu_1.pdf', '1rhj7qhr6fhjgbm_menu_2.pdf'],
          message: 'Change the price of "Meat burger" from 5$ to 7$',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ChangeRestaurantMenuPricesRequest' }),
)

export type ChangeRestaurantMenuPricesRequest = v.InferOutput<
  typeof ChangeRestaurantMenuPricesRequestSchema
>

export const CommunicationChannelsSchema = v.pipe(
  v.picklist(['email', 'sms', 'push']),
  v.metadata({ ref: 'CommunicationChannels' }),
)

export type CommunicationChannels = v.InferOutput<typeof CommunicationChannelsSchema>

export const ChannelSubscriptionsSchema = v.pipe(
  v.partial(
    v.object({
      subscribedChannels: v.pipe(
        v.array(CommunicationChannelsSchema),
        v.description('The list of channels that the consumer should only be subscribed to.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ChannelSubscriptions' }),
)

export type ChannelSubscriptions = v.InferOutput<typeof ChannelSubscriptionsSchema>

export const ChannelSubscriptionsWithDerivedFieldSchema = v.pipe(
  v.partial(
    v.object({
      isDefault: v.pipe(
        v.boolean(),
        v.description(
          'Are these channel subscriptions the default or have they been set elsewhere. This is a read-only derived field.',
        ),
      ),
      subscribedChannels: v.pipe(
        v.array(CommunicationChannelsSchema),
        v.description('The list of channels that are subscribed'),
      ),
    }),
  ),
  v.metadata({ ref: 'ChannelSubscriptionsWithDerivedField' }),
)

export type ChannelSubscriptionsWithDerivedField = v.InferOutput<
  typeof ChannelSubscriptionsWithDerivedFieldSchema
>

export const CheckedInStateSchema = v.pipe(
  v.pipe(
    v.picklist(['CHECKED_IN', 'NOT_CHECKED_IN']),
    v.description('The state of a courier on a shift. A courier might be checked in or not.'),
  ),
  v.metadata({ ref: 'CheckedInState' }),
)

export type CheckedInState = v.InferOutput<typeof CheckedInStateSchema>

export const Checkout404ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fault: v.pipe(
          v.nullable(
            v.strictObject({
              errors: v.pipe(
                v.array(
                  v.pipe(
                    v.strictObject({
                      description: v.pipe(
                        v.string(),
                        v.description(
                          'Specific details about the error that may assist you in resolving the issue.',
                        ),
                      ),
                      errorCode: v.pipe(
                        v.picklist(['TENANT_NOT_SUPPORTED', 'CHECKOUT_NOT_FOUND']),
                        v.description(
                          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                        ),
                      ),
                    }),
                    v.description(
                      'Details about the error that may assist you in resolving the issue.',
                    ),
                  ),
                ),
                v.description('List of errors that may assist you in resolving the issues.'),
              ),
              faultId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify this response back to logs, so we can easily find this specific fault.',
                ),
              ),
              traceId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
                ),
              ),
            }),
          ),
          v.description(
            'A list of values that helps identify this response back to logs, so we can easily find faults.',
          ),
        ),
      }),
    ),
    v.description('An HTTP 404 error response'),
  ),
  v.metadata({ ref: 'Checkout404Error' }),
)

export type Checkout404Error = v.InferOutput<typeof Checkout404ErrorSchema>

export const Checkout409ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fault: v.pipe(
          v.nullable(
            v.strictObject({
              errors: v.pipe(
                v.array(
                  v.pipe(
                    v.strictObject({
                      description: v.pipe(
                        v.string(),
                        v.description(
                          'Specific details about the error that may assist you in resolving the issue.',
                        ),
                      ),
                      errorCode: v.pipe(
                        v.literal('CHECKOUT_INVALID'),
                        v.description(
                          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                        ),
                      ),
                    }),
                    v.description(
                      'Details about the error that may assist you in resolving the issue.',
                    ),
                  ),
                ),
                v.description('List of errors that may assist you in resolving the issues.'),
              ),
              faultId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify this response back to logs, so we can easily find this specific fault.',
                ),
              ),
              traceId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
                ),
              ),
            }),
          ),
          v.description(
            'A list of values that helps identify this response back to logs, so we can easily find faults .',
          ),
        ),
      }),
    ),
    v.description('An HTTP 409 error response'),
  ),
  v.metadata({ ref: 'Checkout409Error' }),
)

export type Checkout409Error = v.InferOutput<typeof Checkout409ErrorSchema>

export const CheckoutActionSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Action data dictionary. Key value pairs required to make payment.'),
        v.metadata({
          examples: [
            {
              braintreeDeviceData: 'someescapedjson',
              deviceId: 'somedeviceid',
              nonce: 'acbd2334',
              payerEmail: 'someemail@paypal.com',
              payerId: 'somepaypalpayerid12345',
            },
          ],
        }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Identifier for the type of action data for the payment method dependant on paymentOptionType.',
        ),
      ),
    }),
    v.description(
      'Action data needed to make payment for payment method in use. This data is dependant on the Payment Service Provider and payment method. When used for checkout where fraud-check is required, device-id, payer email and payer identifier should be provided.',
    ),
  ),
  v.metadata({ ref: 'CheckoutAction' }),
)

export type CheckoutAction = v.InferOutput<typeof CheckoutActionSchema>

export const CheckoutDefaultErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fault: v.pipe(
          v.nullable(
            v.strictObject({
              errors: v.pipe(
                v.array(
                  v.strictObject({
                    description: v.pipe(
                      v.string(),
                      v.description(
                        'Specific details about the error that may assist you in resolving the issue.',
                      ),
                    ),
                  }),
                ),
                v.description('List of errors that may assist you in resolving the issues.'),
              ),
              faultId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify this response back to logs, so we can easily find this specific fault.',
                ),
              ),
              traceId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
                ),
              ),
            }),
          ),
          v.description(
            'A list of values that helps identify this response back to logs, so we can easily find faults.',
          ),
        ),
      }),
    ),
    v.description('A default HTTP error response'),
  ),
  v.metadata({ ref: 'CheckoutDefaultError' }),
)

export type CheckoutDefaultError = v.InferOutput<typeof CheckoutDefaultErrorSchema>

export const CheckoutGet400ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fault: v.pipe(
          v.nullable(
            v.strictObject({
              errors: v.pipe(
                v.array(
                  v.pipe(
                    v.strictObject({
                      description: v.pipe(
                        v.string(),
                        v.description(
                          'Specific details about the error that may assist you in resolving the issue.',
                        ),
                      ),
                      errorCode: v.pipe(
                        v.picklist(['TENANT_INVALID', 'CHECKOUT_ID_INVALID']),
                        v.description(
                          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                        ),
                      ),
                    }),
                    v.description(
                      'Details about the error that may assist you in resolving the issue.',
                    ),
                  ),
                ),
                v.description('List of errors that may assist you in resolving the issues.'),
              ),
              faultId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify this response back to logs, so we can easily find this specific fault.',
                ),
              ),
              traceId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
                ),
              ),
            }),
          ),
          v.description(
            'A list of values that helps identify this response back to logs, so we can easily find faults.',
          ),
        ),
      }),
    ),
    v.description('An HTTP 400 error response'),
  ),
  v.metadata({ ref: 'CheckoutGet400Error' }),
)

export type CheckoutGet400Error = v.InferOutput<typeof CheckoutGet400ErrorSchema>

export const CheckoutIssueSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.picklist([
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
      ]),
      v.description('The issue code'),
    ),
  }),
  v.metadata({ ref: 'CheckoutIssue' }),
)

export type CheckoutIssue = v.InferOutput<typeof CheckoutIssueSchema>

export const CheckoutGetResponseSchema = v.pipe(
  v.pipe(
    v.object({
      customer: v.pipe(
        v.partial(
          v.object({
            firstName: v.pipe(
              v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
              v.description("Customer's first name. \n\nAlso known as Given Name(s).\n"),
            ),
            lastName: v.pipe(
              v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
              v.description("Customer's last name (Optional).\n\nAlso known as Family Name.\n"),
            ),
            phoneNumber: v.pipe(
              v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(16))),
              v.description(
                "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
              ),
            ),
          }),
        ),
        v.description(
          'Details of the customer making the purchase.\n\nDetails of the customer will need to be submitted to the service. No default values will be set.\n',
        ),
      ),
      fulfilment: v.pipe(
        v.partial(
          v.object({
            location: v.pipe(
              v.nullable(
                v.partial(
                  v.object({
                    address: v.pipe(
                      v.nullable(
                        v.partial(
                          v.object({
                            administrativeArea: v.pipe(
                              v.nullable(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                              ),
                              v.description(
                                'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                              ),
                            ),
                            lines: v.pipe(
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                                    v.description('Represents part of a street address.'),
                                  ),
                                ),
                                v.minLength(0),
                                v.maxLength(4),
                              ),
                              v.description('One or more lines representing the street address.'),
                            ),
                            locality: v.pipe(
                              v.nullable(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                              ),
                              v.description(
                                'The locality of this address.\n\nAlso known as Town or City.\n',
                              ),
                            ),
                            postalCode: v.pipe(
                              v.nullable(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                              ),
                              v.description('Postal code of this address.'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'The postal address where the customer wants to receive the order.',
                      ),
                    ),
                    geolocation: v.pipe(
                      v.nullable(
                        v.object({
                          latitude: v.pipe(
                            v.number(),
                            v.description('The latitude of the geographical location.'),
                          ),
                          longitude: v.pipe(
                            v.number(),
                            v.description('The longitude of the geographical location.'),
                          ),
                        }),
                      ),
                      v.description(
                        'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
                      ),
                    ),
                  }),
                ),
              ),
              v.description(
                'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
              ),
            ),
            time: v.pipe(
              v.nullable(
                v.object({
                  asap: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
                    ),
                  ),
                  scheduled: v.optional(
                    v.pipe(
                      v.nullable(
                        v.object({
                          from: v.pipe(
                            v.string(),
                            v.description(
                              'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                            ),
                          ),
                          to: v.pipe(
                            v.string(),
                            v.description(
                              'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Scheduled time the customer wants the order to be fulfilled.\n\nIf ASAP is selected and fulfillable, this will be set to the next available fulfilment time.\n',
                      ),
                    ),
                  ),
                }),
              ),
              v.description(
                'Time the customer wants to receive the order i.e. when order is fulfilled.',
              ),
            ),
          }),
        ),
        v.description('How and when the items will be received by the customer.'),
      ),
      isFulfillable: v.pipe(
        v.boolean(),
        v.description('Whether the proposed order can be placed.'),
      ),
      issues: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              CheckoutIssueSchema,
              v.description('Represents a single issue associated with the proposed order.'),
            ),
          ),
          v.minLength(0),
          v.maxLength(18),
        ),
        v.description(
          'One or more issues associated the proposed order, that may impact whether it can be placed.',
        ),
      ),
      restaurant: v.pipe(
        v.object({
          availabilityId: v.pipe(
            v.string(),
            v.description(
              'Unique identifier to identify when item(s) are available for ordering.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
          id: v.pipe(v.string(), v.description('Unique identifier for the restaurant.')),
        }),
        v.description('The restaurant selling the items to be purchased.'),
      ),
      serviceType: v.pipe(
        v.picklist(['delivery', 'collection']),
        v.description('How the order will be dispatched.'),
      ),
    }),
    v.description('Properties apply to all supported country codes, except where specified.'),
  ),
  v.metadata({ ref: 'CheckoutGetResponse' }),
)

export type CheckoutGetResponse = v.InferOutput<typeof CheckoutGetResponseSchema>

export const CheckoutIssueAdditionalItemsRequiredSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_AdditionalItemsRequired' }),
)

export type CheckoutIssueAdditionalItemsRequired = v.InferOutput<
  typeof CheckoutIssueAdditionalItemsRequiredSchema
>

export const CheckoutIssueAddressLinesRequiredSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_AddressLinesRequired' }),
)

export type CheckoutIssueAddressLinesRequired = v.InferOutput<
  typeof CheckoutIssueAddressLinesRequiredSchema
>

export const CheckoutIssueAdministrativeAreaRequiredSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_AdministrativeAreaRequired' }),
)

export type CheckoutIssueAdministrativeAreaRequired = v.InferOutput<
  typeof CheckoutIssueAdministrativeAreaRequiredSchema
>

export const CheckoutIssueAgeVerificationFailedSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_AgeVerificationFailed' }),
)

export type CheckoutIssueAgeVerificationFailed = v.InferOutput<
  typeof CheckoutIssueAgeVerificationFailedSchema
>

export const CheckoutIssueDateOfBirthRequiredSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_DateOfBirthRequired' }),
)

export type CheckoutIssueDateOfBirthRequired = v.InferOutput<
  typeof CheckoutIssueDateOfBirthRequiredSchema
>

export const CheckoutIssueFirstNameRequiredSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_FirstNameRequired' }),
)

export type CheckoutIssueFirstNameRequired = v.InferOutput<
  typeof CheckoutIssueFirstNameRequiredSchema
>

export const CheckoutIssueFulfilmentTimeRequiredSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_FulfilmentTimeRequired' }),
)

export type CheckoutIssueFulfilmentTimeRequired = v.InferOutput<
  typeof CheckoutIssueFulfilmentTimeRequiredSchema
>

export const CheckoutIssueFulfilmentTimeUnavailableSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_FulfilmentTimeUnavailable' }),
)

export type CheckoutIssueFulfilmentTimeUnavailable = v.InferOutput<
  typeof CheckoutIssueFulfilmentTimeUnavailableSchema
>

export const CheckoutIssueGeolocationRequiredSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_GeolocationRequired' }),
)

export type CheckoutIssueGeolocationRequired = v.InferOutput<
  typeof CheckoutIssueGeolocationRequiredSchema
>

export const CheckoutIssueItemsUnorderableSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_ItemsUnorderable' }),
)

export type CheckoutIssueItemsUnorderable = v.InferOutput<
  typeof CheckoutIssueItemsUnorderableSchema
>

export const CheckoutIssueLocalityRequiredSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_LocalityRequired' }),
)

export type CheckoutIssueLocalityRequired = v.InferOutput<
  typeof CheckoutIssueLocalityRequiredSchema
>

export const CheckoutIssueLocationUndeliverableSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_LocationUndeliverable' }),
)

export type CheckoutIssueLocationUndeliverable = v.InferOutput<
  typeof CheckoutIssueLocationUndeliverableSchema
>

export const CheckoutIssueMinimumOrderValueNotMetSchema = v.pipe(
  v.intersect([
    CheckoutIssueSchema,
    v.strictObject({
      additionalSpendRequired: v.pipe(
        v.number(),
        v.description(
          'The amount the customer needs to spend to meet minimum order value. This is in the smallest unit of local currency e.g. pence.',
        ),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency in which the value amounts are returned represented in ISO 4217 format.',
        ),
      ),
      minimumOrderValue: v.pipe(
        v.number(),
        v.description(
          'The minimum order value required to complete an order. This is in the smallest unit of local currency e.g. pence.',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'CheckoutIssue_MinimumOrderValueNotMet' }),
)

export type CheckoutIssueMinimumOrderValueNotMet = v.InferOutput<
  typeof CheckoutIssueMinimumOrderValueNotMetSchema
>

export const CheckoutIssuePhoneNumberRequiredSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_PhoneNumberRequired' }),
)

export type CheckoutIssuePhoneNumberRequired = v.InferOutput<
  typeof CheckoutIssuePhoneNumberRequiredSchema
>

export const CheckoutIssuePostalCodeRequiredSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_PostalCodeRequired' }),
)

export type CheckoutIssuePostalCodeRequired = v.InferOutput<
  typeof CheckoutIssuePostalCodeRequiredSchema
>

export const CheckoutIssueRestaurantNotTakingOrdersSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_RestaurantNotTakingOrders' }),
)

export type CheckoutIssueRestaurantNotTakingOrders = v.InferOutput<
  typeof CheckoutIssueRestaurantNotTakingOrdersSchema
>

export const CheckoutIssueServiceTypeUnavailableSchema = v.pipe(
  v.intersect([CheckoutIssueSchema, v.partial(v.strictObject({}))]),
  v.metadata({ ref: 'CheckoutIssue_ServiceTypeUnavailable' }),
)

export type CheckoutIssueServiceTypeUnavailable = v.InferOutput<
  typeof CheckoutIssueServiceTypeUnavailableSchema
>

export const CheckoutRequestSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.optional(
        v.pipe(
          CheckoutActionSchema,
          v.description(
            'Action data needed to make payment for payment method in use. This data is dependant on the Payment Service Provider and payment method. When used for checkout where fraud-check is required, device-id, payer email and payer identifier should be provided.',
          ),
        ),
      ),
      paymentOptionId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Token to use for saved card payment. Tokens retrieved from order payment options or basket payment options calls on Public API.',
          ),
        ),
      ),
      paymentOptionType: v.pipe(
        v.picklist([
          'AccountCredit',
          'AndroidPay',
          'ApplePay',
          'Card',
          'Cash',
          'GooglePay',
          'PayPal',
          'SavedCard',
          'VCO',
        ]),
        v.description('Identifier used to determine method of payment.'),
      ),
      voucherCode: v.optional(v.pipe(v.string(), v.description('Voucher code to apply to order.'))),
    }),
    v.description('Details needed to make a payment.'),
  ),
  v.metadata({ ref: 'CheckoutRequest' }),
)

export type CheckoutRequest = v.InferOutput<typeof CheckoutRequestSchema>

export const CheckoutResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        orderId: v.pipe(v.string(), v.description('The Id of the order.')),
        result: v.pipe(
          v.picklist(['20000', '40000', '50000']),
          v.description(
            'The result of payment attempt. 2xxxx = successful payment. 4xxxxx = validation error, 5xxxx = server error',
          ),
        ),
        tenant: v.pipe(v.string(), v.description('The tenant associated with the consumer.')),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC timestamp of the date and time that the response was generated at.',
          ),
        ),
      }),
    ),
    v.description('The result of a payment attempt.'),
  ),
  v.metadata({ ref: 'CheckoutResponse' }),
)

export type CheckoutResponse = v.InferOutput<typeof CheckoutResponseSchema>

export const CheckoutUpdate400ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fault: v.pipe(
          v.nullable(
            v.strictObject({
              errors: v.pipe(
                v.array(
                  v.pipe(
                    v.strictObject({
                      description: v.pipe(
                        v.string(),
                        v.description(
                          'Specific details about the error that may assist you in resolving the issue.',
                        ),
                      ),
                      errorCode: v.pipe(
                        v.picklist([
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
                        ]),
                        v.description(
                          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                        ),
                      ),
                    }),
                    v.description(
                      'Details about the error that may assist you in resolving the issue.',
                    ),
                  ),
                ),
                v.description('List of errors that may assist you in resolving the issues.'),
              ),
              faultId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify this response back to logs, so we can easily find this specific fault.',
                ),
              ),
              traceId: v.pipe(
                v.string(),
                v.description(
                  'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
                ),
              ),
            }),
          ),
          v.description(
            'A list of values that helps identify this response back to logs, so we can easily find faults.',
          ),
        ),
      }),
    ),
    v.description('An HTTP 400 error response'),
  ),
  v.metadata({ ref: 'CheckoutUpdate400Error' }),
)

export type CheckoutUpdate400Error = v.InferOutput<typeof CheckoutUpdate400ErrorSchema>

export const CheckoutUpdateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customer: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                dateOfBirth: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Customer's date of birth represented in ISO 8601 format. If a time is submitted, it will be ignored.\n\nRequired in Australia (AU) and New Zealand (NZ) only for fulfilling an order that contain items being purchased that require age verification.\n",
                  ),
                ),
                firstName: v.pipe(
                  v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
                  v.description("Customer's first name. \n\nAlso known as Given Name(s).\n"),
                ),
                lastName: v.pipe(
                  v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
                  v.description(
                    "Customer's last name (Optional). \n\nAlso known as Family Name.\n",
                  ),
                ),
                phoneNumber: v.pipe(
                  v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(16))),
                  v.description(
                    "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
                  ),
                ),
              }),
            ),
          ),
          v.description('Details of the customer making the purchase.'),
        ),
        fulfilment: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                location: v.pipe(
                  v.nullable(
                    v.partial(
                      v.object({
                        address: v.pipe(
                          v.nullable(
                            v.partial(
                              v.object({
                                administrativeArea: v.pipe(
                                  v.nullable(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                  ),
                                  v.description(
                                    'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                                  ),
                                ),
                                lines: v.pipe(
                                  v.nullable(
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(100),
                                          ),
                                          v.description('Represents part of a street address.'),
                                        ),
                                      ),
                                      v.minLength(1),
                                      v.maxLength(4),
                                    ),
                                  ),
                                  v.description(
                                    'One or more lines representing the street address.',
                                  ),
                                ),
                                locality: v.pipe(
                                  v.nullable(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                  ),
                                  v.description(
                                    'The locality of this address.\n\nAlso known as Town or City.\n',
                                  ),
                                ),
                                postalCode: v.pipe(
                                  v.nullable(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                                  ),
                                  v.description('Postal code of this address.'),
                                ),
                              }),
                            ),
                          ),
                          v.description(
                            'The postal address where the customer wants to receive the order.',
                          ),
                        ),
                        geolocation: v.pipe(
                          v.nullable(
                            v.object({
                              latitude: v.pipe(
                                v.number(),
                                v.description('The latitude of the geographical location.'),
                              ),
                              longitude: v.pipe(
                                v.number(),
                                v.description('The longitude of the geographical location.'),
                              ),
                            }),
                          ),
                          v.description(
                            'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
                  ),
                ),
                time: v.pipe(
                  v.nullable(
                    v.partial(
                      v.object({
                        asap: v.pipe(
                          v.boolean(),
                          v.description(
                            'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
                          ),
                        ),
                        scheduled: v.pipe(
                          v.nullable(
                            v.object({
                              from: v.pipe(
                                v.string(),
                                v.description(
                                  'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                                ),
                              ),
                              to: v.pipe(
                                v.string(),
                                v.description(
                                  'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Scheduled time the customer wants the order to be fulfilled.\n\nThe scheduled time will be ignored if ASAP is selected.\n',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'Time the customer wants to receive the order i.e. when order is fulfilled.',
                  ),
                ),
              }),
            ),
          ),
          v.description('How and when the items will be received by the customer.'),
        ),
        notes: v.pipe(
          v.nullable(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    note: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
                      v.description('The contents of the note.'),
                    ),
                    type: v.pipe(v.literal('delivery'), v.description('The type of note.')),
                  }),
                  v.description('Instructions about the order that the customer wants to submit.'),
                ),
              ),
              v.minLength(0),
              v.maxLength(1),
            ),
          ),
          v.description('Instructions about the order that the customer wants to submit.'),
        ),
      }),
    ),
    v.description(
      'Properties apply to all supported country codes, except where specified.\n\nWe do not support a PATCH request on the root path and a 400 status code will be returned.\n',
    ),
  ),
  v.metadata({ ref: 'CheckoutUpdateRequest' }),
)

export type CheckoutUpdateRequest = v.InferOutput<typeof CheckoutUpdateRequestSchema>

export const CheckoutUpdateResponseSchema = v.pipe(
  v.object({
    isFulfillable: v.pipe(v.boolean(), v.description('Whether the proposed order can be placed.')),
    issues: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            CheckoutIssueSchema,
            v.description('Represents a single issue associated with the proposed order.'),
          ),
        ),
        v.minLength(0),
        v.maxLength(18),
      ),
      v.description(
        'One or more issues associated the proposed order, that may impact whether it can be placed.',
      ),
    ),
  }),
  v.metadata({ ref: 'CheckoutUpdateResponse' }),
)

export type CheckoutUpdateResponse = v.InferOutput<typeof CheckoutUpdateResponseSchema>

export const ClaimResolutionSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          decision: v.pipe(
            v.picklist(['Accepted', 'PartiallyAccepted', 'Rejected']),
            v.description(
              'Indicates whether the claim is accepted, partially accepted or rejected - claim is partially accepted if at least one of the claimed items is accepted',
            ),
          ),
          resolvedChannel: v.pipe(
            v.string(),
            v.description('Channel which was used to resolved the claim'),
          ),
          resolvedDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date when decision on the claim was submitted'),
          ),
          totalClaimedAccepted: v.pipe(
            v.number(),
            v.description(
              'Total claimed money accepted by the restaurant in smallest unit of relevant currency',
            ),
          ),
        }),
      ),
    ),
    v.description('Representation of the decision made about a claim'),
    v.metadata({
      examples: [
        {
          decision: 'Accepted',
          resolvedChannel: 'PartnerCentre',
          resolvedDate: '2020-05-28T06:40:48.1053368+00:00',
          totalClaimedAccepted: 1900,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ClaimResolution' }),
)

export type ClaimResolution = v.InferOutput<typeof ClaimResolutionSchema>

export const ItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalContext: v.pipe(
          v.nullable(v.string()),
          v.description('Comment giving additional context'),
        ),
        decision: v.pipe(
          v.picklist(['NotDecided', 'Accepted', 'Rejected']),
          v.description(
            'Indicates whether decision on the claimed item was made and what was that decision',
          ),
        ),
        id: v.pipe(v.string(), v.description('Item identifier')),
        name: v.pipe(v.string(), v.description('Item name')),
        quantity: v.pipe(v.number(), v.description('Quantity of items')),
        totalClaimed: v.pipe(
          v.number(),
          v.description('Total claimed money in smallest unit of relevant currency'),
        ),
        unitPrice: v.pipe(
          v.number(),
          v.description('Price of a single unit in smallest unit of relevant currency'),
        ),
      }),
    ),
    v.description('Information about an item in the claim'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ItemDecisionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        decision: v.pipe(
          v.picklist(['Accepted', 'Rejected']),
          v.description('Decision made about the item'),
        ),
        id: v.pipe(v.string(), v.description('Item identifier')),
      }),
    ),
    v.description('Decision on the item'),
    v.metadata({
      examples: [
        {
          decision: 'Accepted',
          id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ItemDecision' }),
)

export type ItemDecision = v.InferOutput<typeof ItemDecisionSchema>

export const JustificationSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          comments: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
            ),
          ),
          reason: v.pipe(
            v.picklist([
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
            ]),
            v.description('One of the predefined reasons'),
          ),
        }),
      ),
    ),
    v.description('The reason of the claim rejection and optional comments from the restaurant'),
    v.metadata({ examples: [{ comments: 'The food was packed properly', reason: 'Other' }] }),
  ),
  v.metadata({ ref: 'Justification' }),
)

export type Justification = v.InferOutput<typeof JustificationSchema>

export const OrderClaimRestaurantResponseSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          decision: v.pipe(
            v.picklist(['Accepted', 'Rejected', 'PartiallyAccepted']),
            v.description('Decision on the claim'),
          ),
          items: v.pipe(
            v.nullable(v.array(ItemDecisionSchema)),
            v.description('Decisions on the items of a claim'),
          ),
          justification: v.pipe(
            JustificationSchema,
            v.description('Reasons why of the decision for the claim'),
          ),
        }),
      ),
    ),
    v.description('Restaurant response for the claim'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'OrderClaimRestaurantResponse' }),
)

export type OrderClaimRestaurantResponse = v.InferOutput<typeof OrderClaimRestaurantResponseSchema>

export const OrderClaimSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        affectedItems: v.pipe(
          v.nullable(v.array(ItemSchema)),
          v.description('Information about the claimed items'),
        ),
        currency: v.pipe(v.string(), v.description('Name of currency in ISO 4217 format')),
        expirationDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Date when the claim will be accepted automatically in case the owner of the restaurant ignores it',
          ),
        ),
        friendlyOrderReference: v.pipe(
          v.string(),
          v.description('Just Eat friendly order reference'),
        ),
        id: v.pipe(v.string(), v.description('Claim identifier')),
        issueType: v.pipe(
          v.picklist(['Missing', 'Damaged', 'Cold', 'LateOrder', 'FoodNotArrived']),
          v.description('Type of claim'),
        ),
        orderId: v.pipe(v.string(), v.description('Just Eat order identifier')),
        resolution: v.pipe(
          ClaimResolutionSchema,
          v.description('Representation of the claim resolution'),
        ),
        restaurantResponse: v.pipe(
          OrderClaimRestaurantResponseSchema,
          v.description('Restaurant response on the claim'),
        ),
        state: v.pipe(
          v.picklist(['Open', 'Closed']),
          v.description('Indicates whether a decision about the claim was made'),
        ),
        submittedDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when the claim was submitted'),
        ),
        totalClaimed: v.pipe(
          v.number(),
          v.description('Total claimed money in smallest unit of relevant currency'),
        ),
      }),
    ),
    v.description('Claim information'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'OrderClaim' }),
)

export type OrderClaim = v.InferOutput<typeof OrderClaimSchema>

export const ClaimResponseSchema = v.pipe(
  v.pipe(
    OrderClaimSchema,
    v.description('Response containing a single claim'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ClaimResponse' }),
)

export type ClaimResponse = v.InferOutput<typeof ClaimResponseSchema>

export const ClaimsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ claims: v.pipe(v.array(OrderClaimSchema), v.description('Array with claims')) }),
    ),
    v.description('Response containing claims for a restaurant which match the given filter'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ClaimsResponse' }),
)

export type ClaimsResponse = v.InferOutput<typeof ClaimsResponseSchema>

export const ClientOrderStateSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The state of the client order'),
  ),
  v.metadata({ ref: 'ClientOrderState' }),
)

export type ClientOrderState = v.InferOutput<typeof ClientOrderStateSchema>

export const CodeTypeSchema = v.pipe(
  v.pipe(v.union([v.literal(0), v.literal(1), v.literal(2)]), v.description('')),
  v.metadata({ ref: 'CodeType' }),
)

export type CodeType = v.InferOutput<typeof CodeTypeSchema>

export const CollectionActionTypeSchema = v.pipe(
  v.picklist(['REPLACE', 'APPEND', 'PREPEND', 'REMOVE']),
  v.metadata({ ref: 'CollectionActionType' }),
)

export type CollectionActionType = v.InferOutput<typeof CollectionActionTypeSchema>

export const CommunicationPreferencesSchema = v.pipe(
  v.partial(
    v.object({
      marketing: v.pipe(
        ChannelSubscriptionsWithDerivedFieldSchema,
        v.description('The marketing communication preferences.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CommunicationPreferences' }),
)

export type CommunicationPreferences = v.InferOutput<typeof CommunicationPreferencesSchema>

export const CommunicationTypesSchema = v.pipe(
  v.literal('marketing'),
  v.metadata({ ref: 'CommunicationTypes' }),
)

export type CommunicationTypes = v.InferOutput<typeof CommunicationTypesSchema>

export const CompensationReasonCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Unknown', 'NotSet', 'BeingPrepared', 'OnItsWay', 'Delivered']),
    v.description('Compensation reason code'),
  ),
  v.metadata({ ref: 'CompensationReasonCode' }),
)

export type CompensationReasonCode = v.InferOutput<typeof CompensationReasonCodeSchema>

export const CompensationReasonSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(CompensationReasonCodeSchema, v.description('Compensation reason code')),
      comments: v.pipe(v.nullable(v.string()), v.description('Additional comments')),
      description: v.pipe(v.nullable(v.string()), v.description('Additional description')),
    }),
  ),
  v.metadata({ ref: 'CompensationReason' }),
)

export type CompensationReason = v.InferOutput<typeof CompensationReasonSchema>

export const MarketingErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description(
          'Specific details about the error that may assist the you in resolving the issue',
        ),
      ),
      errorCode: v.pipe(
        v.string(),
        v.description(
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MarketingError' }),
)

export type MarketingError = v.InferOutput<typeof MarketingErrorSchema>

export const MarketingErrorResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      errors: v.pipe(
        v.nullable(v.array(MarketingErrorSchema)),
        v.description('Underlying errors associated with the error'),
      ),
      faultId: v.pipe(
        v.string(),
        v.description(
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'Specific details about the error that may assist the you in resolving the issue',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MarketingErrorResponse' }),
)

export type MarketingErrorResponse = v.InferOutput<typeof MarketingErrorResponseSchema>

export const ConflictMarketingResponseSchema = v.pipe(
  v.pipe(
    MarketingErrorResponseSchema,
    v.description('409 Conflict Returned'),
    v.metadata({
      examples: [
        {
          faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
          message: 'A marketing campaign already exists with this configuration',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ConflictMarketingResponse' }),
)

export type ConflictMarketingResponse = v.InferOutput<typeof ConflictMarketingResponseSchema>

export const ConnectTokenRequestSchema = v.pipe(
  v.object({
    acr_values: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Allows passing in additional authentication related information for the `password` grant type - the following  are special proprietary `acr_values`:\n- `idp:name_of_idp` bypasses the login/home realm screen and forwards the user directly to the selected identity provider (if allowed per client configuration)\n- `tenant:name_of_tenant` can be used to pass a tenant name to the token endpoint',
        ),
      ),
    ),
    client_id: v.pipe(v.string(), v.description('client identifier')),
    client_secret: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The client secret - either in the post body, or as a basic authentication header.',
        ),
      ),
    ),
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The authorization code (required for `authorization_code` grant type)'),
      ),
    ),
    code_verifier: v.optional(v.pipe(v.string(), v.description('PKCE proof key'))),
    device_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The device code (required for `urn:ietf:params:oauth:grant-type:device_code` grant type)',
        ),
      ),
    ),
    grant_type: v.pipe(
      v.picklist([
        'authorization_code',
        'client_credentials',
        'password',
        'refresh_token',
        'urn:ietf:params:oauth:grant-type:device_code',
      ]),
      v.description(
        'The grant type which determines the type of flow. A custom value is also allowed.',
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description('Resource owner password (required for `password` grant type)'),
      ),
    ),
    redirect_uri: v.optional(
      v.pipe(v.string(), v.description('Required for the `authorization_code` grant type')),
    ),
    refresh_token: v.optional(
      v.pipe(
        v.string(),
        v.description('The refresh token (required for `refresh_token` grant type)'),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'One or more registered scopes. If not specified, a token for all explicitly  allowed scopes will be issued.',
        ),
      ),
    ),
    username: v.optional(
      v.pipe(
        v.string(),
        v.description('Resource owner username (required for `password` grant type)'),
      ),
    ),
  }),
  v.metadata({ ref: 'ConnectTokenRequest' }),
)

export type ConnectTokenRequest = v.InferOutput<typeof ConnectTokenRequestSchema>

export const ConnectTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description(
          'The access token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. This is returned if the `response_type` included `token`.',
        ),
      ),
      expires_in: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of seconds until the access token expires.'),
      ),
      id_token: v.pipe(
        v.string(),
        v.description(
          'An ID token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. \nThis is returned if the `response_type` included `id_token`.',
        ),
      ),
      scope: v.pipe(v.string(), v.description('The original scopes you provided.')),
      token_type: v.pipe(
        v.string(),
        v.description(
          'This is always `bearer`, and is returned only  when `token` is specified as a `response_type`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ConnectTokenResponse' }),
)

export type ConnectTokenResponse = v.InferOutput<typeof ConnectTokenResponseSchema>

export const ConsumerMarketingPreferenceSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        channelName: v.pipe(
          v.picklist(['Email', 'Push', 'Sms']),
          v.description('The channel name.'),
        ),
        dateUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date of the marketing preference change'),
        ),
        isSubscribed: v.pipe(v.boolean(), v.description('Should the channel be subscribed to?')),
      }),
    ),
  ),
  v.metadata({ ref: 'consumerMarketingPreference' }),
)

export type ConsumerMarketingPreference = v.InferOutput<typeof ConsumerMarketingPreferenceSchema>

export const ConsumerCreateSchema = v.pipe(
  v.pipe(
    v.object({
      emailAddress: v.pipe(
        v.pipe(v.string(), v.email(), v.maxCodePoints(160)),
        v.description("The consumer's email address"),
      ),
      firstName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(160)),
        v.description("The consumer's first name"),
      ),
      lastName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(160)),
        v.description("The consumer's last name"),
      ),
      marketingPreferences: v.optional(
        v.pipe(
          ConsumerMarketingPreferenceSchema,
          v.description('The selected marketing preferences for the consumer'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(160)),
          v.description("The consumer's password"),
        ),
      ),
      registrationSource: v.pipe(
        v.optional(v.picklist(['Native', 'Guest']), 'Native'),
        v.description(
          'The registration source of the consumer. Australia and New Zealand only support Guest',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          emailAddress: 'consumer@just-eat.com',
          firstName: 'Bob',
          lastName: 'Smith',
          password: 'Pa55word',
          registrationSource: 'Native',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ConsumerCreate' }),
)

export type ConsumerCreate = v.InferOutput<typeof ConsumerCreateSchema>

export const ConsumerCreateResponseSchema = v.pipe(
  v.pipe(
    v.object({
      token: v.pipe(v.string(), v.description('The One Time Access Code (OTAC)')),
      type: v.pipe(
        v.literal('otac'),
        v.description(
          'The type of token. At the moment, this will only ever be a One Time Access Code (OTAC)\n',
        ),
      ),
    }),
    v.metadata({
      examples: [{ token: 'SKgaDl0wZxnwjNgLxBnU646PDTquWLHOyPuyzidIZIg=', type: 'otac' }],
    }),
  ),
  v.metadata({ ref: 'ConsumerCreateResponse' }),
)

export type ConsumerCreateResponse = v.InferOutput<typeof ConsumerCreateResponseSchema>

export const ConsumerErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      codeText: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConsumerErrorResponse' }),
)

export type ConsumerErrorResponse = v.InferOutput<typeof ConsumerErrorResponseSchema>

export const ConsumerSegmentSchema = v.pipe(
  v.picklist(['All', 'NewToRestaurant']),
  v.metadata({ ref: 'ConsumerSegment' }),
)

export type ConsumerSegment = v.InferOutput<typeof ConsumerSegmentSchema>

export const ConsumerOfferTypeSchema = v.pipe(
  v.picklist(['Percent', 'FreeItem', 'Bogof', 'StampCard']),
  v.metadata({ ref: 'ConsumerOfferType' }),
)

export type ConsumerOfferType = v.InferOutput<typeof ConsumerOfferTypeSchema>

export const ConsumerOffersPrioritySchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(
        v.picklist(['Exclusive', 'Stackable', 'Universal']),
        v.description(
          'All offers are evaluated based on type and priority value in descending order.\nUniversal offers are always executed. Exclusive offers are evaluated after Universal offers, the first Exclusive offer triggered will return effects\nIf an Exclusive offer is triggered, the Stackable offers will be skipped.',
        ),
      ),
      value: v.pipe(
        v.number(),
        v.description(
          'The offers are evaluated based on priority in descending order. The first triggered will return effects',
        ),
      ),
    }),
    v.metadata({ examples: [{ type: 'Stackable', value: 1 }] }),
  ),
  v.metadata({ ref: 'ConsumerOffersPriority' }),
)

export type ConsumerOffersPriority = v.InferOutput<typeof ConsumerOffersPrioritySchema>

export const ConsumerOffersProductCategorySchema = v.pipe(
  v.pipe(
    v.strictObject({
      categoryId: v.pipe(
        v.string(),
        v.description('The unique identifier of the product category.'),
      ),
      categoryName: v.optional(
        v.pipe(v.string(), v.description('The name of the product category.')),
      ),
      preferableModifierIds: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('The collection of preselected modifiers for the items in category.'),
        ),
      ),
    }),
    v.metadata({ examples: [{ categoryId: 'Pizza1234', categoryName: 'Pizza' }] }),
  ),
  v.metadata({ ref: 'ConsumerOffersProductCategory' }),
)

export type ConsumerOffersProductCategory = v.InferOutput<
  typeof ConsumerOffersProductCategorySchema
>

export const ConsumerOffersProductSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(v.string(), v.description('The unique identifier of the product.')),
      preferableModifierIds: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('The collection of preselected modifiers for the item.'),
        ),
      ),
      showModifiersSelectionDialog: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Determinate if modifiers selection dialogue will be shown to customer.'),
        ),
      ),
    }),
    v.metadata({
      examples: [{ id: '6 Chicken Nuggets', preferableModifierIds: ['ketchupModifierId'] }],
    }),
  ),
  v.metadata({ ref: 'ConsumerOffersProduct' }),
)

export type ConsumerOffersProduct = v.InferOutput<typeof ConsumerOffersProductSchema>

export const ConsumerOfferQualifyingConditionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        minimumOrderValue: v.pipe(
          v.nullable(v.number()),
          v.description(
            'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency.',
          ),
        ),
        qualifyingProductCategories: v.pipe(
          v.nullable(v.pipe(v.array(ConsumerOffersProductCategorySchema), v.minLength(1))),
          v.description(
            'One of the products from category needed to be included in the basket to make offer applicable',
          ),
        ),
        qualifyingProducts: v.pipe(
          v.nullable(v.pipe(v.array(ConsumerOffersProductSchema), v.minLength(1))),
          v.description(
            'One of those products needed to be included in the basket to make offer applicable',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          minimumOrderValue: 1000,
          qualifyingProductCategories: [{ categoryId: 'Sides111' }],
          qualifyingProducts: [{ id: 'FrenchFriesBig1' }],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ConsumerOfferQualifyingConditions' }),
)

export type ConsumerOfferQualifyingConditions = v.InferOutput<
  typeof ConsumerOfferQualifyingConditionsSchema
>

export const ConsumerOfferSchema = v.pipe(
  v.strictObject({
    campaignId: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The unique identifier of the offer campaign.')),
    ),
    consumerSegment: v.pipe(
      ConsumerSegmentSchema,
      v.description('Consumer Segment to which offer applies'),
    ),
    offerId: v.pipe(v.string(), v.description('The unique identifier of the offer.')),
    offerType: v.pipe(ConsumerOfferTypeSchema, v.description('The type of the offer.')),
    priority: v.pipe(
      ConsumerOffersPrioritySchema,
      v.description(
        'The offers priority dictates the order and combination approach when multiple offers are executed together.',
      ),
    ),
    qualifyingConditions: v.optional(
      v.pipe(
        v.nullable(ConsumerOfferQualifyingConditionsSchema),
        v.description('Conditions that must be met in order to get the offer.'),
      ),
    ),
    restaurantId: v.pipe(
      v.string(),
      v.description('The unique identifier of the restaurant providing the offers.'),
    ),
  }),
  v.metadata({ ref: 'ConsumerOffer' }),
)

export type ConsumerOffer = v.InferOutput<typeof ConsumerOfferSchema>

export const ConsumerOfferNotificationSchema = v.pipe(
  v.pipe(
    v.object({
      campaignId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The unique identifier of the offer campaign.'),
        ),
      ),
      consumerSegment: v.pipe(
        ConsumerSegmentSchema,
        v.description('Consumer Segment to which offer applies'),
      ),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The description of the offer.')),
      ),
      offerId: v.pipe(v.string(), v.description('The unique identifier of the offer.')),
      offerType: v.pipe(ConsumerOfferTypeSchema, v.description('The type of the offer.')),
      restaurantId: v.pipe(
        v.string(),
        v.description('The unique identifier of the restaurant providing the offers.'),
      ),
    }),
    v.metadata({
      examples: [
        {
          campaignId: 'CheekyTuesday',
          consumerSegment: 'All',
          description: 'Get one free',
          offerId: '12345c',
          offerType: 'Percent',
          restaurantId: '1234567ds',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ConsumerOfferNotification' }),
)

export type ConsumerOfferNotification = v.InferOutput<typeof ConsumerOfferNotificationSchema>

export const ConsumerOfferPromptSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        description: v.pipe(
          v.string(),
          v.description('The description of offer to show in prompt for customer'),
        ),
        header: v.pipe(
          v.nullable(v.string()),
          v.description('The header to show in prompt for customer'),
        ),
        title: v.pipe(v.string(), v.description('The title to show in prompt for customer')),
      }),
    ),
    v.metadata({
      examples: [
        {
          description: 'We�ll apply the discount at checkout',
          header: 'Free item',
          title: 'Nice! You get this free with your order',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ConsumerOfferPrompt' }),
)

export type ConsumerOfferPrompt = v.InferOutput<typeof ConsumerOfferPromptSchema>

export const ConsumerOfferStampCardDiscountSchema = v.pipe(
  v.strictObject({
    discountCode: v.pipe(
      v.string(),
      v.description('The unique code of the discount, acts as a lock object at payment stage'),
    ),
    discountValue: v.pipe(
      v.number(),
      v.description('The discount value in smallest unit of relevant currency.'),
    ),
  }),
  v.metadata({ ref: 'ConsumerOfferStampCardDiscount' }),
)

export type ConsumerOfferStampCardDiscount = v.InferOutput<
  typeof ConsumerOfferStampCardDiscountSchema
>

export const ConsumerOfferBogofSchema = v.pipe(
  v.pipe(
    v.intersect([
      ConsumerOfferSchema,
      v.strictObject({
        productCategories: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.array(ConsumerOffersProductCategorySchema), v.minLength(1))),
            v.description(
              'One of the products from category needed to be included in the basket to make offer applicable.\nThe second occurrence of such product gets 100% discount',
            ),
          ),
        ),
        products: v.pipe(
          v.pipe(v.array(ConsumerOffersProductSchema), v.minLength(1)),
          v.description(
            'One of those products needed to be included in the basket to make offer applicable.\nThe second occurrence of such product gets 100% discount',
          ),
        ),
        prompt: v.pipe(ConsumerOfferPromptSchema, v.description('A prompt displayed to consumer')),
      }),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ConsumerOffer_Bogof' }),
)

export type ConsumerOfferBogof = v.InferOutput<typeof ConsumerOfferBogofSchema>

export const ConsumerOfferFreeItemSchema = v.pipe(
  v.pipe(
    v.intersect([
      ConsumerOfferSchema,
      v.strictObject({
        freeProduct: v.pipe(
          ConsumerOffersProductSchema,
          v.description(
            'The product that gets 100% discount applied [Deprecated - use freeProducts instead]',
          ),
          v.metadata({ deprecated: true }),
        ),
        freeProducts: v.optional(
          v.pipe(
            v.pipe(v.array(ConsumerOffersProductSchema), v.minLength(1)),
            v.description('One or more of those products gets 100% discount applied'),
          ),
        ),
        maximumRedemptions: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(1)),
            v.description('The maximum number of discounted items for this offer'),
          ),
        ),
        prompt: v.pipe(ConsumerOfferPromptSchema, v.description('A prompt displayed to consumer')),
        qualifyingProducts: v.pipe(
          v.pipe(v.array(ConsumerOffersProductSchema), v.minLength(1)),
          v.description(
            'One of those products needed to be included in the collection of products to make offer applicable [Deprecated - use `qualifyingConditions` instead]',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ConsumerOffer_FreeItem' }),
)

export type ConsumerOfferFreeItem = v.InferOutput<typeof ConsumerOfferFreeItemSchema>

export const ConsumerOfferPercentSchema = v.pipe(
  v.pipe(
    v.intersect([
      ConsumerOfferSchema,
      v.strictObject({
        amount: v.pipe(v.number(), v.description('The percentage value discount')),
        qualifyingValue: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency. [Deprecated - use `qualifyingConditions` instead]',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    ]),
    v.metadata({ examples: [{ amount: 10, qualifyingConditions: { minimumOrderValue: 1500 } }] }),
  ),
  v.metadata({ ref: 'ConsumerOffer_Percent' }),
)

export type ConsumerOfferPercent = v.InferOutput<typeof ConsumerOfferPercentSchema>

export const ConsumerOfferStampCardSchema = v.pipe(
  v.intersect([
    ConsumerOfferSchema,
    v.strictObject({
      discounts: v.pipe(
        v.array(ConsumerOfferStampCardDiscountSchema),
        v.description('The list of completed stamp card discounts'),
      ),
    }),
  ]),
  v.metadata({ ref: 'ConsumerOffer_StampCard' }),
)

export type ConsumerOfferStampCard = v.InferOutput<typeof ConsumerOfferStampCardSchema>

export const ConsumerOffersBasketItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        productId: v.pipe(v.nullable(v.string()), v.description('The `ProductId` of basket item.')),
        quantity: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('The quantity of basket item.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ productId: 'BRGR123', quantity: 1 }] }),
  ),
  v.metadata({ ref: 'ConsumerOffersBasketItem' }),
)

export type ConsumerOffersBasketItem = v.InferOutput<typeof ConsumerOffersBasketItemSchema>

export const ConsumerOffersBasketSchema = v.pipe(
  v.partial(
    v.strictObject({
      basketItems: v.pipe(
        v.nullable(v.array(ConsumerOffersBasketItemSchema)),
        v.description('The collection of the basket items.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ConsumerOffersBasket' }),
)

export type ConsumerOffersBasket = v.InferOutput<typeof ConsumerOffersBasketSchema>

export const ConsumerOffersNotificationsRequestSchema = v.pipe(
  v.pipe(
    v.strictObject({
      applicableDateTimeUtc: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            "Overrides the current time for determining whether offers are active.\nEnables offers to be returned that have become\ninactive after the order was added to a consumer's basket.",
          ),
          v.metadata({ examples: ['2021-01-20T19:35:13.643Z'] }),
        ),
      ),
      restaurantIds: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(11), v.maxLength(150)),
        v.description(
          'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
        ),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ConsumerOffersNotificationsRequest' }),
)

export type ConsumerOffersNotificationsRequest = v.InferOutput<
  typeof ConsumerOffersNotificationsRequestSchema
>

export const ConsumerOffersNotificationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        offerNotifications: v.pipe(
          v.array(ConsumerOfferNotificationSchema),
          v.description(
            'Provide consumer offer notifications for given restaurants, containing offer description but not exact details like discount etc.',
          ),
        ),
      }),
    ),
    v.description('Holder of Consumer Offer Notifications'),
  ),
  v.metadata({ ref: 'ConsumerOffersNotificationsResponse' }),
)

export type ConsumerOffersNotificationsResponse = v.InferOutput<
  typeof ConsumerOffersNotificationsResponseSchema
>

export const ConsumerOffersRequestSchema = v.pipe(
  v.pipe(
    v.strictObject({
      applicableDateTimeUtc: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Overrides the current time for determining whether offers are active.\nEnables offers to be returned that for the time in future (e.g. Pre-order)',
          ),
          v.metadata({ examples: ['2021-01-20T19:35:13.643Z'] }),
        ),
      ),
      consumerId: v.optional(v.pipe(v.nullable(v.string()), v.description('Global Consumer Id'))),
      consumerOffersBasket: v.pipe(
        ConsumerOffersBasketSchema,
        v.description('The consumer basket content'),
      ),
      restaurantId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The identifier of the restaurant.'),
      ),
    }),
    v.metadata({
      examples: [
        {
          applicableDateTimeUtc: '2020-04-20T16:20:00.000Z',
          consumerOffersBasket: { basketItems: [{ productId: 'BRGR123', quantity: 1 }] },
          restaurantId: 'asd12345',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ConsumerOffersRequest' }),
)

export type ConsumerOffersRequest = v.InferOutput<typeof ConsumerOffersRequestSchema>

export const ConsumerOffersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        offers: v.pipe(
          v.array(
            v.union([
              v.intersect([
                ConsumerOfferFreeItemSchema,
                v.object({ offerType: v.literal('FreeItem') }),
              ]),
              v.intersect([
                ConsumerOfferPercentSchema,
                v.object({ offerType: v.literal('Percent') }),
              ]),
              v.intersect([
                ConsumerOfferStampCardSchema,
                v.object({ offerType: v.literal('StampCard') }),
              ]),
              v.intersect([ConsumerOfferBogofSchema, v.object({ offerType: v.literal('Bogof') })]),
            ]),
          ),
          v.description(
            'Provide applicable consumer offers based on provided `restaurantId` and basket content.',
          ),
        ),
      }),
    ),
    v.description('Holder of consumer offers'),
    v.metadata({
      examples: [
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
              products: [
                { id: 'CookieDoughId' },
                { id: 'FishFoodId' },
                { id: 'ChocFudgeBrownieId' },
              ],
              prompt: {
                description: "Get 2 for 1 on Any Ice Cream Company's 465ml",
                title: 'Nice! You get this free with your order',
              },
              restaurantId: '1234sd',
            },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ConsumerOffersResponse' }),
)

export type ConsumerOffersResponse = v.InferOutput<typeof ConsumerOffersResponseSchema>

export const ConsumerOrderGeopositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latitude: v.pipe(v.number(), v.description('The latitude.')),
        longitude: v.pipe(v.number(), v.description('The longitude.')),
      }),
    ),
    v.description('A geoposition.'),
  ),
  v.metadata({ ref: 'ConsumerOrderGeoposition' }),
)

export type ConsumerOrderGeoposition = v.InferOutput<typeof ConsumerOrderGeopositionSchema>

export const ConsumerOrderAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addressLines: v.pipe(v.array(v.string()), v.description('The lines of the address.')),
        city: v.pipe(v.string(), v.description('The city or town.')),
        countryCode: v.pipe(v.string(), v.description('The ISO 3166-1 alpha-2 country code.')),
        locality: v.pipe(
          v.string(),
          v.description('The locality, such as a district or suburb, if any.'),
        ),
        location: ConsumerOrderGeopositionSchema,
        postalCode: v.pipe(v.string(), v.description('The postal code.')),
        region: v.pipe(
          v.string(),
          v.description('The region, such as a county, province or state.'),
        ),
      }),
    ),
    v.description('A postal address.'),
  ),
  v.metadata({ ref: 'ConsumerOrderAddress' }),
)

export type ConsumerOrderAddress = v.InferOutput<typeof ConsumerOrderAddressSchema>

export const ConsumerOrderApplicationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clientIdentifier: v.pipe(
          v.string(),
          v.description(
            'The client identifier associated with the order, if any, such as a device Id or IP address.',
          ),
        ),
        feature: v.pipe(
          v.string(),
          v.description('The name of the Just Eat feature that placed the order.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the application that placed the order.'),
        ),
        userAgent: v.pipe(
          v.string(),
          v.description('The User Agent of the client that placed the order.'),
        ),
        version: v.pipe(
          v.string(),
          v.description('The version of the application that placed the order.'),
        ),
      }),
    ),
    v.description('Information about an application used to place an order.'),
  ),
  v.metadata({ ref: 'ConsumerOrderApplicationInfo' }),
)

export type ConsumerOrderApplicationInfo = v.InferOutput<typeof ConsumerOrderApplicationInfoSchema>

export const ConsumerOrderBulkDiscountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(v.number(), v.description('The amount of the bulk discount.')),
        name: v.pipe(v.string(), v.description('The name of the bulk discount.')),
        productTypeId: v.pipe(
          v.string(),
          v.description('The Id of the product type the discount applies to.'),
        ),
      }),
    ),
    v.description('A bulk discount.'),
  ),
  v.metadata({ ref: 'ConsumerOrderBulkDiscount' }),
)

export type ConsumerOrderBulkDiscount = v.InferOutput<typeof ConsumerOrderBulkDiscountSchema>

export const ConsumerOrderDiscountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(v.number(), v.description('The amount of the discount.')),
        name: v.pipe(v.string(), v.description('The name of the discount.')),
      }),
    ),
    v.description('A discount.'),
  ),
  v.metadata({ ref: 'ConsumerOrderDiscount' }),
)

export type ConsumerOrderDiscount = v.InferOutput<typeof ConsumerOrderDiscountSchema>

export const ConsumerOrderMealAccessorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessoryId: v.pipe(v.string(), v.description('The accessory Id.')),
        name: v.pipe(v.string(), v.description('The name of the accessory.')),
        quantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The quantity of the accessory.'),
        ),
        unitPrice: v.pipe(v.number(), v.description('The unit price of the accessory.')),
      }),
    ),
    v.description('An accessory for a meal.'),
  ),
  v.metadata({ ref: 'ConsumerOrderMealAccessory' }),
)

export type ConsumerOrderMealAccessory = v.InferOutput<typeof ConsumerOrderMealAccessorySchema>

export const ConsumerOrderMealPartSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        groupId: v.pipe(v.string(), v.description('The group Id.')),
        mealPartId: v.pipe(v.string(), v.description('The meal part Id.')),
        name: v.pipe(v.string(), v.description('The name of the meal part.')),
        optionalAccessories: v.pipe(
          v.array(ConsumerOrderMealAccessorySchema),
          v.description('The optional meal part accessories, if any.'),
        ),
        requiredAccessories: v.pipe(
          v.array(ConsumerOrderMealAccessorySchema),
          v.description('The required meal part accessories, if any.'),
        ),
        synonym: v.pipe(v.string(), v.description('The synonym of the meal part.')),
      }),
    ),
    v.description('A part of a meal.'),
  ),
  v.metadata({ ref: 'ConsumerOrderMealPart' }),
)

export type ConsumerOrderMealPart = v.InferOutput<typeof ConsumerOrderMealPartSchema>

export const ConsumerOrderBasketItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bulkDiscounts: v.pipe(
          v.array(ConsumerOrderBulkDiscountSchema),
          v.description('The bulk discounts, if any.'),
        ),
        combinedPrice: v.pipe(
          v.number(),
          v.description(
            'The combined price for the item, including any accessories and/or discounts.',
          ),
        ),
        description: v.pipe(v.string(), v.description('The description for the item.')),
        discounts: v.pipe(
          v.array(ConsumerOrderDiscountSchema),
          v.description('The discounts, if any.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the item.')),
        optionalAccessories: v.pipe(
          v.array(ConsumerOrderMealAccessorySchema),
          v.description('The optional meal part accessories, if any.'),
        ),
        parts: v.pipe(
          v.array(ConsumerOrderMealPartSchema),
          v.description('The parts of the meal, if any.'),
        ),
        productId: v.pipe(v.string(), v.description('The product Id.')),
        requiredAccessories: v.pipe(
          v.array(ConsumerOrderMealAccessorySchema),
          v.description('The required meal part accessories, if any.'),
        ),
        synonym: v.pipe(v.string(), v.description('The synonym of the item.')),
        unitPrice: v.pipe(v.number(), v.description('The unit price for the item.')),
      }),
    ),
    v.description('An item in a basket.'),
  ),
  v.metadata({ ref: 'ConsumerOrderBasketItem' }),
)

export type ConsumerOrderBasketItem = v.InferOutput<typeof ConsumerOrderBasketItemSchema>

export const ConsumerOrderOfferSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The offer Id.')),
        offerAmount: v.pipe(v.number(), v.description('The value of the offer.')),
        offerType: v.pipe(v.string(), v.description('The type of the offer.')),
        qualifyingValue: v.pipe(v.number(), v.description('The qualifying value for the offer.')),
      }),
    ),
    v.description('An offer applied to a basket.'),
  ),
  v.metadata({ ref: 'ConsumerOrderOffer' }),
)

export type ConsumerOrderOffer = v.InferOutput<typeof ConsumerOrderOfferSchema>

type ConsumerOrderBasketSummaryItemType = {
  accessories?: v.InferOutput<typeof ConsumerOrderMealAccessorySchema>[] | undefined
  id?: string | undefined
  items?: ConsumerOrderBasketSummaryItemType[] | undefined
  name?: string | undefined
  price?: number | undefined
  quantity?: number | undefined
  synonym?: string | undefined
  unitPrice?: number | undefined
}

export const ConsumerOrderBasketSummaryItemSchema: v.GenericSchema<ConsumerOrderBasketSummaryItemType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          accessories: v.pipe(
            v.array(ConsumerOrderMealAccessorySchema),
            v.description('The accessories in the basket summary item.'),
          ),
          id: v.pipe(
            v.string(),
            v.description('The Id of the item, such as a product Id or meal part Id.'),
          ),
          items: v.pipe(
            v.array(v.lazy(() => ConsumerOrderBasketSummaryItemSchema)),
            v.description('The items in the basket summary item.'),
          ),
          name: v.pipe(v.string(), v.description('The name of the item.')),
          price: v.pipe(
            v.number(),
            v.description('The price of the item for the associated quantity.'),
          ),
          quantity: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The quantity of the item.'),
          ),
          synonym: v.pipe(v.string(), v.description('The synonym of the item.')),
          unitPrice: v.pipe(v.number(), v.description('The unit price of the item.')),
        }),
      ),
      v.description('A summarised item in a basket.'),
    ),
    v.metadata({ ref: 'ConsumerOrderBasketSummaryItem' }),
  )

export type ConsumerOrderBasketSummaryItem = v.InferOutput<
  typeof ConsumerOrderBasketSummaryItemSchema
>

export const ConsumerOrderBasketSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.pipe(
          v.array(ConsumerOrderBasketSummaryItemSchema),
          v.description('The items in the basket summary.'),
        ),
      }),
    ),
    v.description('A summary of the items in the basket for an order.'),
  ),
  v.metadata({ ref: 'ConsumerOrderBasketSummary' }),
)

export type ConsumerOrderBasketSummary = v.InferOutput<typeof ConsumerOrderBasketSummarySchema>

export const ConsumerOrderTipItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(v.number(), v.description('The cash value of the tip.')),
        name: v.pipe(v.string(), v.description('The name of the type of the tip.')),
        value: v.pipe(
          v.number(),
          v.description('The value of the tip relative to its type, such as the percentage.'),
        ),
      }),
    ),
    v.description('A tip.'),
  ),
  v.metadata({ ref: 'ConsumerOrderTipItem' }),
)

export type ConsumerOrderTipItem = v.InferOutput<typeof ConsumerOrderTipItemSchema>

export const ConsumerOrderBasketInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currencyCode: v.pipe(
          v.string(),
          v.description('The ISO-4217 currency code associated with the basket.'),
        ),
        discounts: v.pipe(
          v.record(v.string(), v.number()),
          v.description('The discounts applied to the basket, if any.'),
        ),
        fees: v.pipe(
          v.record(v.string(), v.number()),
          v.description('The fees applied to the basket, if any.'),
        ),
        items: v.pipe(
          v.array(ConsumerOrderBasketItemSchema),
          v.description('The items in the basket.'),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Arbitrary metadata about the basket.'),
        ),
        offers: v.pipe(
          v.array(ConsumerOrderOfferSchema),
          v.description('The offer discounts applied to the basket.'),
        ),
        subtotal: v.pipe(
          v.number(),
          v.description('The subtotal for the basket before any discounts or fees.'),
        ),
        summary: ConsumerOrderBasketSummarySchema,
        tips: v.pipe(
          v.record(v.string(), ConsumerOrderTipItemSchema),
          v.description('The tips associated with the basket.'),
        ),
        total: v.pipe(v.number(), v.description('The total value of the basket.')),
      }),
    ),
    v.description('Information about the items in the basket for an order.'),
  ),
  v.metadata({ ref: 'ConsumerOrderBasketInfo' }),
)

export type ConsumerOrderBasketInfo = v.InferOutput<typeof ConsumerOrderBasketInfoSchema>

export const ConsumerOrderConsumerInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contactNumber: v.pipe(v.string(), v.description("The consumer's contact number.")),
        deliveryAddress: ConsumerOrderAddressSchema,
        email: v.pipe(v.string(), v.description("The consumer's email address.")),
        id: v.pipe(v.string(), v.description('The consumer Id.')),
        name: v.pipe(v.string(), v.description("The consumer's name.")),
        timeZone: v.pipe(
          v.string(),
          v.description('The IANA time zone Id the consumer is located in.'),
        ),
      }),
    ),
    v.description('Information about a consumer.'),
  ),
  v.metadata({ ref: 'ConsumerOrderConsumerInfo' }),
)

export type ConsumerOrderConsumerInfo = v.InferOutput<typeof ConsumerOrderConsumerInfoSchema>

export const ConsumerOrderConsumerReviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comments: v.pipe(
          v.string(),
          v.description('Any comments left by the consumer in the review.'),
        ),
        scores: v.pipe(
          v.record(v.string(), v.number()),
          v.description(
            'The scores given for the scored attributes of the review by the consumer.',
          ),
        ),
      }),
    ),
    v.description("A consumer's review of an order."),
  ),
  v.metadata({ ref: 'ConsumerOrderConsumerReview' }),
)

export type ConsumerOrderConsumerReview = v.InferOutput<typeof ConsumerOrderConsumerReviewSchema>

export const ConsumerOrderCuisineInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The Id of the cuisine.')),
        name: v.pipe(v.string(), v.description('The name of the cuisine.')),
        rank: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The ranking for the cuisine.'),
        ),
      }),
    ),
    v.description('Information about a restaurant cuisine.'),
  ),
  v.metadata({ ref: 'ConsumerOrderCuisineInfo' }),
)

export type ConsumerOrderCuisineInfo = v.InferOutput<typeof ConsumerOrderCuisineInfoSchema>

export const ConsumerOrderDateTimeRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end of the range.'),
        ),
        start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start of the range.'),
        ),
      }),
    ),
    v.description('A range of date and time values.'),
  ),
  v.metadata({ ref: 'ConsumerOrderDateTimeRange' }),
)

export type ConsumerOrderDateTimeRange = v.InferOutput<typeof ConsumerOrderDateTimeRangeSchema>

export const ConsumerOrderLinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        href: v.pipe(v.string(), v.description('The URL of the link.')),
        templated: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the URL is templated.'),
        ),
      }),
    ),
    v.description('A link to an API resource.'),
  ),
  v.metadata({ ref: 'ConsumerOrderLink' }),
)

export type ConsumerOrderLink = v.InferOutput<typeof ConsumerOrderLinkSchema>

export const ConsumerOrderErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        _links: v.pipe(
          v.record(v.string(), ConsumerOrderLinkSchema),
          v.description('The links information, if any.'),
        ),
        detail: v.pipe(v.object({}), v.description('The optional error detail.')),
        errorCode: v.pipe(v.string(), v.description('The API error code, if any.')),
        errorId: v.pipe(v.string(), v.description('The error Id.')),
        fingerprint: v.pipe(v.string(), v.description('The error fingerprint, if available.')),
        message: v.pipe(v.string(), v.description('The error message.')),
        requestId: v.pipe(v.string(), v.description('The request Id, if available.')),
        statusCode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The HTTP status code.'),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp of the error.'),
        ),
        version: v.pipe(
          v.string(),
          v.description('The version of the API that generated the error.'),
        ),
      }),
    ),
    v.description('An error response.'),
  ),
  v.metadata({ ref: 'ConsumerOrderErrorResponse' }),
)

export type ConsumerOrderErrorResponse = v.InferOutput<typeof ConsumerOrderErrorResponseSchema>

export const ConsumerOrderImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        height: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('The optional height of the image, in pixels.'),
        ),
        imageType: v.pipe(v.string(), v.description('The type of the image, such as a logo.')),
        uri: v.pipe(v.string(), v.description('The URI of the image.')),
        width: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('The optional width of the image, in pixels.'),
        ),
      }),
    ),
    v.description('An image.'),
  ),
  v.metadata({ ref: 'ConsumerOrderImage' }),
)

export type ConsumerOrderImage = v.InferOutput<typeof ConsumerOrderImageSchema>

export const ConsumerOrderOrderInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        canReorder: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the order can be re-ordered.'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time the order was created.'),
        ),
        isAsap: v.pipe(
          v.boolean(),
          v.description(
            'A value indicating whether the order should be fulfilled as soon as possible.',
          ),
        ),
        isForDelivery: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the order is for delivery.'),
        ),
        notes: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Any notes associated with the order given by the consumer.'),
        ),
      }),
    ),
    v.description('Additional information about an order.'),
  ),
  v.metadata({ ref: 'ConsumerOrderOrderInfo' }),
)

export type ConsumerOrderOrderInfo = v.InferOutput<typeof ConsumerOrderOrderInfoSchema>

export const ConsumerOrderPaymentItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cardType: v.pipe(v.string(), v.description('The card type, such as VISA, if used.')),
        deferredFee: v.pipe(v.number(), v.description('The deferred fee value, if any.')),
        fee: v.pipe(v.number(), v.description('The payment fee, if any.')),
        lastCardDigits: v.pipe(
          v.string(),
          v.description('The last digits of a payment card, if used.'),
        ),
        paymentMethod: v.pipe(
          v.picklist([
            'None',
            'Cash',
            'Card',
            'AccountCredit',
            'Voucher',
            'PayPal',
            'Interac',
            'ApplePay',
          ]),
          v.description('The payment method, such as cash or card.'),
        ),
        pspName: v.pipe(
          v.string(),
          v.description('The name of the Payment Service Provider, if any.'),
        ),
        transactionReference: v.pipe(
          v.string(),
          v.description('The transaction reference, if any.'),
        ),
        value: v.pipe(v.number(), v.description('The payment value.')),
        voucherCode: v.pipe(v.string(), v.description('The voucher code used, if any.')),
      }),
    ),
    v.description('An individual payment.'),
  ),
  v.metadata({ ref: 'ConsumerOrderPaymentItem' }),
)

export type ConsumerOrderPaymentItem = v.InferOutput<typeof ConsumerOrderPaymentItemSchema>

export const ConsumerOrderTaxItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the tax.')),
        rate: v.pipe(v.number(), v.description('The tax rate.')),
        value: v.pipe(v.number(), v.description('The value of the tax due.')),
      }),
    ),
    v.description('A tax item.'),
  ),
  v.metadata({ ref: 'ConsumerOrderTaxItem' }),
)

export type ConsumerOrderTaxItem = v.InferOutput<typeof ConsumerOrderTaxItemSchema>

export const ConsumerOrderTotalsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountCredits: v.pipe(
          v.number(),
          v.description('The total amount of account credit(s) applied to the order.'),
        ),
        complimentary: v.pipe(
          v.number(),
          v.description('The total amount of promotional credit(s) applied to the order.'),
        ),
        discounts: v.pipe(
          v.number(),
          v.description('The total amount of discount(s) applied to the order.'),
        ),
        fees: v.pipe(v.number(), v.description('The total amount of fees applied to the order.')),
        subtotal: v.pipe(v.number(), v.description('The subtotal for the order.')),
        taxes: v.pipe(v.number(), v.description('The total amount of taxes applied to the order.')),
        tips: v.pipe(v.number(), v.description('The total amount of tips applied to the order.')),
        totalPaid: v.pipe(
          v.number(),
          v.description(
            'The total paid for the order, after taking into account credit, vouchers etc.',
          ),
        ),
        totalToPay: v.pipe(v.number(), v.description('The total to pay for the order.')),
        vouchers: v.pipe(
          v.number(),
          v.description('The total amount of any voucher(s) applied to the order.'),
        ),
      }),
    ),
    v.description('A class containing payment totals.'),
  ),
  v.metadata({ ref: 'ConsumerOrderTotals' }),
)

export type ConsumerOrderTotals = v.InferOutput<typeof ConsumerOrderTotalsSchema>

export const ConsumerOrderPaymentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currencyCode: v.pipe(
          v.string(),
          v.description('The ISO-4217 currency code associated with the payment.'),
        ),
        fees: v.pipe(
          v.record(v.string(), v.number()),
          v.description('The amount of fees applied to the order.'),
        ),
        paidAt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time the order was paid for, if known.'),
        ),
        payments: v.pipe(
          v.array(ConsumerOrderPaymentItemSchema),
          v.description('The individual payment(s).'),
        ),
        taxes: v.pipe(
          v.record(v.string(), ConsumerOrderTaxItemSchema),
          v.description('The taxes applied to the order.'),
        ),
        totals: ConsumerOrderTotalsSchema,
      }),
    ),
    v.description('Information about a payment.'),
  ),
  v.metadata({ ref: 'ConsumerOrderPaymentInfo' }),
)

export type ConsumerOrderPaymentInfo = v.InferOutput<typeof ConsumerOrderPaymentInfoSchema>

export const ConsumerOrderRestaurantCapabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isCapable: v.pipe(
          v.boolean(),
          v.description(
            'A value indicating whether the restaurant is capable of fulfilling the capability.',
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Arbitrary metadata about the capability.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the capability.')),
      }),
    ),
    v.description('A capability of a restaurant.'),
  ),
  v.metadata({ ref: 'ConsumerOrderRestaurantCapability' }),
)

export type ConsumerOrderRestaurantCapability = v.InferOutput<
  typeof ConsumerOrderRestaurantCapabilitySchema
>

export const ConsumerOrderRestaurantInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capabilities: v.pipe(
          v.record(v.string(), ConsumerOrderRestaurantCapabilitySchema),
          v.description('The capabilities of the restaurant.'),
        ),
        contactNumber: v.pipe(
          v.string(),
          v.description('The contact telephone number for the restaurant.'),
        ),
        cuisines: v.pipe(
          v.array(ConsumerOrderCuisineInfoSchema),
          v.description('The cuisines associated with the restaurant.'),
        ),
        displayName: v.pipe(v.string(), v.description('The display name of the restaurant.')),
        id: v.pipe(v.string(), v.description('The Id of the restaurant.')),
        images: v.pipe(
          v.record(v.string(), ConsumerOrderImageSchema),
          v.description('The images associated with the restaurant.'),
        ),
        isClosed: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the restaurant is currently closed.'),
        ),
        isOffline: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the restaurant is currently offline.'),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Arbitrary metadata about the restaurant.'),
        ),
        nextClosesAt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time the restaurant next closes, if open.'),
        ),
        nextOpensAt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time the restaurant next opens, if closed.'),
        ),
        postalAddress: ConsumerOrderAddressSchema,
        seoName: v.pipe(v.string(), v.description('The SEO name of the restaurant.')),
        timeZone: v.pipe(
          v.string(),
          v.description('IANA time zone Id the restaurant is located in.'),
        ),
      }),
    ),
    v.description('Information about a restaurant.'),
  ),
  v.metadata({ ref: 'ConsumerOrderRestaurantInfo' }),
)

export type ConsumerOrderRestaurantInfo = v.InferOutput<typeof ConsumerOrderRestaurantInfoSchema>

export const ConsumerOrderReviewInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        averageScore: v.pipe(
          v.nullable(v.number()),
          v.description('The average score for the attributes of the review.'),
        ),
        canReview: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the order can be reviewed.'),
        ),
        comments: v.pipe(
          v.string(),
          v.description('Any comments left by the consumer in the review.'),
        ),
        isReviewed: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the order has been reviewed.'),
        ),
        maximumScore: v.pipe(
          v.number(),
          v.description('The maximum score that can be given to an attribute of the review.'),
        ),
        ratingCode: v.pipe(v.string(), v.description('The rating code for the review.')),
        scores: v.pipe(
          v.record(v.string(), v.number()),
          v.description('The scores given for the scored attributes of the review.'),
        ),
      }),
    ),
    v.description('Information about the review for an order.'),
  ),
  v.metadata({ ref: 'ConsumerOrderReviewInfo' }),
)

export type ConsumerOrderReviewInfo = v.InferOutput<typeof ConsumerOrderReviewInfoSchema>

export const ConsumerOrderStatusHistoryItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(v.string(), v.description('The confidence level of the status.')),
        dueDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The due date at the date and time associated with the timestamp, if any.'),
        ),
        reason: v.pipe(
          v.string(),
          v.description(
            "The reason for the order's status, if known.\nIf your client does not understand this reason, assume that it has no value.",
          ),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp associated with this order status.'),
        ),
        value: v.pipe(
          v.string(),
          v.description('The order status at the date and time associated with the timestamp.'),
        ),
      }),
    ),
    v.description('Information about the status of an order at a specific point in time.'),
  ),
  v.metadata({ ref: 'ConsumerOrderStatusHistoryItem' }),
)

export type ConsumerOrderStatusHistoryItem = v.InferOutput<
  typeof ConsumerOrderStatusHistoryItemSchema
>

export const ConsumerOrderStatusNotificationsInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        channelKey: v.pipe(
          v.string(),
          v.description('The key for the status updates notification channel, if any.'),
        ),
        channelName: v.pipe(
          v.string(),
          v.description('The name of the status updates notification channel.'),
        ),
        providerName: v.pipe(
          v.string(),
          v.description('The name of the status updates notification provider, such as PubNub.'),
        ),
      }),
    ),
    v.description('Status updates notification information for an order.'),
  ),
  v.metadata({ ref: 'ConsumerOrderStatusNotificationsInfo' }),
)

export type ConsumerOrderStatusNotificationsInfo = v.InferOutput<
  typeof ConsumerOrderStatusNotificationsInfoSchema
>

export const ConsumerOrderTrackingInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        channelKey: v.pipe(v.string(), v.description('The key for the tracking channel, if any.')),
        channelName: v.pipe(v.string(), v.description('The name of the tracking channel.')),
        providerName: v.pipe(
          v.string(),
          v.description('The name of the tracking provider, such as PubNub.'),
        ),
      }),
    ),
    v.description('Tracking information for an order.'),
  ),
  v.metadata({ ref: 'ConsumerOrderTrackingInfo' }),
)

export type ConsumerOrderTrackingInfo = v.InferOutput<typeof ConsumerOrderTrackingInfoSchema>

export const ConsumerOrderUpcomingStatusItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sortOrder: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The sort order of the upcoming status.'),
        ),
        value: v.pipe(v.string(), v.description('The upcoming status for the order.')),
      }),
    ),
    v.description('Information about an upcoming status an order is expected to reach.'),
  ),
  v.metadata({ ref: 'ConsumerOrderUpcomingStatusItem' }),
)

export type ConsumerOrderUpcomingStatusItem = v.InferOutput<
  typeof ConsumerOrderUpcomingStatusItemSchema
>

export const ConsumerOrderStatusInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.string(),
          v.description("The confidence level of the order's status."),
        ),
        currentDueDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The current due date of the order, if any.'),
        ),
        delay: v.pipe(v.string(), v.description('How delayed the order is.')),
        estimatedCompletion: ConsumerOrderDateTimeRangeSchema,
        expectPreorderNotificationAt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time the restaurant is expected to accept a preorder, if any.',
          ),
        ),
        finishedAt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time the order was finished, if completed successfully.'),
        ),
        history: v.pipe(
          v.array(ConsumerOrderStatusHistoryItemSchema),
          v.description("The history of the order's statuses, if available."),
        ),
        initialDueDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The initial due date of the order, if any.'),
        ),
        isActive: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the status of the order may change further.'),
        ),
        isDelayed: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the order is delayed.'),
        ),
        isDueDateDynamic: v.pipe(
          v.boolean(),
          v.description(
            'A value indicating whether the current due date was determined\ndynamically, for example from the current location of a delivery driver.',
          ),
        ),
        isRecent: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the order is a recent order.'),
        ),
        notifications: ConsumerOrderStatusNotificationsInfoSchema,
        statusReason: v.pipe(
          v.string(),
          v.description(
            'The reason for the status of the order, if known.\nIf your client does not understand this status reason, assume that it has no value.',
          ),
        ),
        timeZone: v.pipe(v.string(), v.description('IANA time zone Id associated with the order.')),
        tracking: ConsumerOrderTrackingInfoSchema,
        upcoming: v.pipe(
          v.array(ConsumerOrderUpcomingStatusItemSchema),
          v.description('The expected upcoming order statuses for the order, if known.'),
        ),
        value: v.pipe(v.string(), v.description('The current status of the order.')),
      }),
    ),
    v.description('Information about the status of an order.'),
  ),
  v.metadata({ ref: 'ConsumerOrderStatusInfo' }),
)

export type ConsumerOrderStatusInfo = v.InferOutput<typeof ConsumerOrderStatusInfoSchema>

export const ConsumerOrderOrderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        _links: v.pipe(
          v.record(v.string(), ConsumerOrderLinkSchema),
          v.description('The links information, if any.'),
        ),
        application: ConsumerOrderApplicationInfoSchema,
        basket: ConsumerOrderBasketInfoSchema,
        consumer: ConsumerOrderConsumerInfoSchema,
        friendlyId: v.pipe(v.string(), v.description('The friendly order Id.')),
        id: v.pipe(v.string(), v.description('The Id of the order.')),
        information: ConsumerOrderOrderInfoSchema,
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Arbitrary metadata about the order.'),
        ),
        payment: ConsumerOrderPaymentInfoSchema,
        restaurant: ConsumerOrderRestaurantInfoSchema,
        review: ConsumerOrderReviewInfoSchema,
        status: ConsumerOrderStatusInfoSchema,
        tenant: v.pipe(v.string(), v.description('The tenant associated with the order.')),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC timestamp of the date and time that the response was generated at.',
          ),
        ),
      }),
    ),
    v.description('An order.'),
  ),
  v.metadata({ ref: 'ConsumerOrderOrder' }),
)

export type ConsumerOrderOrder = v.InferOutput<typeof ConsumerOrderOrderSchema>

export const ConsumerOrderPaginationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        count: v.pipe(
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
          v.description('The current number of results.'),
        ),
        links: v.pipe(
          v.record(v.string(), ConsumerOrderLinkSchema),
          v.description('The pagination links.'),
        ),
        token: v.pipe(
          v.string(),
          v.description('The pagination token for the next page of results, if any.'),
        ),
        total: v.pipe(
          v.nullable(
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
          ),
          v.description('The total number of results, if known.'),
        ),
      }),
    ),
    v.description('Pagination information for a request.'),
  ),
  v.metadata({ ref: 'ConsumerOrderPaginationInfo' }),
)

export type ConsumerOrderPaginationInfo = v.InferOutput<typeof ConsumerOrderPaginationInfoSchema>

export const ConsumerOrderOrderHistorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        _links: v.pipe(
          v.record(v.string(), ConsumerOrderLinkSchema),
          v.description('The links information, if any.'),
        ),
        _pagination: ConsumerOrderPaginationInfoSchema,
        consumerId: v.pipe(v.string(), v.description('The Id of the consumer.')),
        orders: v.pipe(v.array(ConsumerOrderOrderSchema), v.description("The consumer's orders.")),
        tenant: v.pipe(v.string(), v.description('The tenant associated with the consumer.')),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC timestamp of the date and time that the response was generated at.',
          ),
        ),
      }),
    ),
    v.description('The order history of a consumer.'),
  ),
  v.metadata({ ref: 'ConsumerOrderOrderHistory' }),
)

export type ConsumerOrderOrderHistory = v.InferOutput<typeof ConsumerOrderOrderHistorySchema>

export const ConsumerOrderOrderStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        consumerId: v.pipe(
          v.string(),
          v.description('The Id of consumer associated with the order.'),
        ),
        id: v.pipe(v.string(), v.description('The Id of the order.')),
        isForDelivery: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the order is for delivery.'),
        ),
        restaurantName: v.pipe(
          v.string(),
          v.description('The name of the restaurant associated with the order.'),
        ),
        status: ConsumerOrderStatusInfoSchema,
        tenant: v.pipe(v.string(), v.description('The tenant associated with the order.')),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC timestamp of the date and time that the response was generated at.',
          ),
        ),
      }),
    ),
    v.description('The status of an order.'),
  ),
  v.metadata({ ref: 'ConsumerOrderOrderStatus' }),
)

export type ConsumerOrderOrderStatus = v.InferOutput<typeof ConsumerOrderOrderStatusSchema>

export const ConsumerOrderReorderResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        basketId: v.pipe(v.string(), v.description('The basket Id.')),
        menuId: v.pipe(v.string(), v.description('The menu Id.')),
        restaurantId: v.pipe(v.string(), v.description('The restaurant Id.')),
        restaurantSeoName: v.pipe(v.string(), v.description('The restaurant SEO name.')),
        serviceType: v.pipe(
          v.string(),
          v.description('The service type, such as collection or delivery.'),
        ),
        tenant: v.pipe(v.string(), v.description('The tenant.')),
        unavailableProductIds: v.pipe(
          v.array(v.string()),
          v.description('The unavailable product Ids.'),
        ),
      }),
    ),
    v.description('A reorder response.'),
  ),
  v.metadata({ ref: 'ConsumerOrderReorderResponse' }),
)

export type ConsumerOrderReorderResponse = v.InferOutput<typeof ConsumerOrderReorderResponseSchema>

export const ConsumerOrdersPlacementLinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        href: v.pipe(v.string(), v.description('The URL of the link.')),
        templated: v.pipe(
          v.boolean(),
          v.description('A value indicating whether the URL is templated.'),
        ),
      }),
    ),
    v.description('A link to an API resource.'),
  ),
  v.metadata({ ref: 'ConsumerOrdersPlacementLink' }),
)

export type ConsumerOrdersPlacementLink = v.InferOutput<typeof ConsumerOrdersPlacementLinkSchema>

export const ConsumerOrdersPlacementErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        _links: v.pipe(
          v.record(v.string(), ConsumerOrdersPlacementLinkSchema),
          v.description('The links information, if any.'),
        ),
        detail: v.pipe(v.nullable(v.any()), v.description('The optional error detail.')),
        errorCode: v.pipe(v.string(), v.description('The API error code.')),
        errorId: v.pipe(v.string(), v.description('The API error Id.')),
        fingerprint: v.pipe(
          v.nullable(v.string()),
          v.description('The error fingerprint, if available.'),
        ),
        message: v.pipe(v.nullable(v.string()), v.description('The error message.')),
        requestId: v.pipe(v.nullable(v.string()), v.description('The request Id, if available.')),
        statusCode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The HTTP status code.'),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp of the error.'),
        ),
        version: v.pipe(
          v.nullable(v.string()),
          v.description('The version of the API that generated the error.'),
        ),
      }),
    ),
    v.description('An error response.'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ConsumerOrdersPlacementErrorResponse' }),
)

export type ConsumerOrdersPlacementErrorResponse = v.InferOutput<
  typeof ConsumerOrdersPlacementErrorResponseSchema
>

export const ConsumerOrdersPlacementReferralStateSchema = v.pipe(
  v.pipe(v.picklist(['None', 'ReferredByWeb']), v.description('Order referral source')),
  v.metadata({ ref: 'ConsumerOrdersPlacementReferralState' }),
)

export type ConsumerOrdersPlacementReferralState = v.InferOutput<
  typeof ConsumerOrdersPlacementReferralStateSchema
>

export const ConsumerOrdersPlacementRequestV1Schema = v.pipe(
  v.pipe(
    v.strictObject({
      applicationId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Id of application that is placing the order.'),
      ),
      applicationName: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The name of application that is placing the order.'),
        ),
      ),
      applicationVersion: v.pipe(
        v.string(),
        v.description('The version of application that is placing the order.'),
      ),
      basketId: v.pipe(v.string(), v.description('The basket Id.')),
      customerNotes: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), v.string())),
          v.description(
            'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
          ),
        ),
      ),
      deviceId: v.pipe(
        v.string(),
        v.description('The identifier/ip of the device that is placing the order.'),
      ),
      deviceName: v.pipe(
        v.string(),
        v.description('The name of the device that is placing the order.'),
      ),
      referralState: v.optional(
        v.pipe(ConsumerOrdersPlacementReferralStateSchema, v.description('Order referral source')),
      ),
      removedIngredientsEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A value indicating whether the basket contains removed ingredients.'),
        ),
      ),
    }),
    v.description('An object representing the request to place an order for a given basket Id.'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ConsumerOrdersPlacementRequestV1' }),
)

export type ConsumerOrdersPlacementRequestV1 = v.InferOutput<
  typeof ConsumerOrdersPlacementRequestV1Schema
>

export const ConsumerOrdersPlacementRequestV2Schema = v.pipe(
  v.pipe(
    v.strictObject({
      basketId: v.pipe(v.string(), v.description('The basket Id.')),
      customerNotes: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), v.string())),
          v.description(
            'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
          ),
        ),
      ),
      referralState: v.optional(
        v.pipe(ConsumerOrdersPlacementReferralStateSchema, v.description('Order referral source')),
      ),
    }),
    v.description('An object representing the request to place an order for a given basket Id.'),
    v.metadata({
      examples: [
        {
          basketId: 'basket_gh23i_PS4_',
          customerNotes: {
            NoteForDriver: 'Call me when you get here',
            NoteForRestaurant: 'No mayonnaise',
          },
          referralState: 'ReferredByWeb',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ConsumerOrdersPlacementRequestV2' }),
)

export type ConsumerOrdersPlacementRequestV2 = v.InferOutput<
  typeof ConsumerOrdersPlacementRequestV2Schema
>

export const ConsumerOrdersPlacementResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        friendlyOrderId: v.pipe(v.string(), v.description('The friendly order Id.')),
        orderId: v.pipe(v.string(), v.description('The id of the order.')),
      }),
    ),
    v.description('An order placement response.'),
  ),
  v.metadata({ ref: 'ConsumerOrdersPlacementResponse' }),
)

export type ConsumerOrdersPlacementResponse = v.InferOutput<
  typeof ConsumerOrdersPlacementResponseSchema
>

export const ConsumerStatusSchema = v.pipe(
  v.pipe(v.union([v.literal(0), v.literal(1), v.literal(2)]), v.description('')),
  v.metadata({ ref: 'ConsumerStatus' }),
)

export type ConsumerStatus = v.InferOutput<typeof ConsumerStatusSchema>

export const CourierFeedbackRequestSchema = v.pipe(
  v.pipe(
    v.object({
      additionalComment: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(210))),
          v.description('An additional free form comment accompanying the feedback'),
        ),
      ),
      isPositiveFeedback: v.pipe(
        v.boolean(),
        v.description('A flag to determine if the feedback is overall positive'),
      ),
      reasons: v.optional(
        v.pipe(v.array(v.string()), v.description('A list of reasons describing the feedback')),
      ),
    }),
    v.metadata({
      examples: [
        {
          additionalComment: 'Went above and beyond',
          isPositiveFeedback: true,
          reasons: ['had thermal bag', 'friendly'],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CourierFeedbackRequest' }),
)

export type CourierFeedbackRequest = v.InferOutput<typeof CourierFeedbackRequestSchema>

export const CourierStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'The courier application status. A courier could have one of these status associated with their application, here is a brief example of each status. <p>`ON-BOARDING` - Courier is actively trying to be on-boarded and will progress through the courier on-boarding program</p><p>`STALLED` - Courier has not proceeded with a step inside the courier on-boarding program for 14 days and will not to proceed further</p><p>`SURPLUS` - Zone has been closed for On-boarding; courier cannot proceed until zone on-boarding re-opens</p><p>`ACTIVE` - Courier has interacted with the app within the last two weeks and will be automatically scheduled based on their availability, receive notifications and may complete orders</p><p>`INACTIVE` - Courier has not interacted with the app for at least two weeks, and will not be scheduled for shifts. May interact with the app to convert their status to active, and be eligible for shifts and deliveries</p><p>`RELIABILITY_ISSUES` - No longer in use, historically account was suspended due to frequent flakes or rejected orders</p><p>`VEHICLE_ISSUES` - Account suspended due to reported vehicle problems, but may reactivate by contacting courier support</p><p>`INCIDENT_ISSUES` - Account suspended indefinitely due to significant concern (used exclusively by Incidents team)</p><p>`OTHER_ACCOUNT_ISSUES` - General account suspension, usually in connection with problems not categorised under regular courier status</p><p>`EXPIRED_DOCUMENTS` - General account suspension, typically for expired right to work documentation</p><p>`REJECTED` - Applicant did not meet minimum requirements for access to the network</p><p>`WITHDRAWN` - Applicant decided not to proceed with onboarding</p><p>`BANNED` - Courier’s access to the network was revoked following escalation</p><p>`LEFT_NETWORK` - Courier voluntarily left the network</p>',
    ),
  ),
  v.metadata({ ref: 'CourierStatus' }),
)

export type CourierStatus = v.InferOutput<typeof CourierStatusSchema>

export const JobStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'UNASSIGNED',
      'ASSIGNED_PENDING_ACCEPTED',
      'ASSIGNED',
      'ACCEPTED',
      'PARKING',
      'ARRIVED',
      'ENTERED',
      'COMPLETED',
    ]),
    v.description('All possible job status during a delivery process.'),
  ),
  v.metadata({ ref: 'JobStatus' }),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const OrderCancelledSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cancellationTime: v.pipe(
          v.number(),
          v.description('Current timestamp for the cancelled order.'),
          v.metadata({ examples: [1593444834] }),
        ),
        collectJobStatus: v.pipe(
          JobStatusSchema,
          v.description('The collect job status for the cancelled order.'),
        ),
        courierId: v.pipe(
          v.string(),
          v.description('Courier identifier for the cancelled order.'),
          v.metadata({ examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'] }),
        ),
        deliveryId: v.pipe(
          v.string(),
          v.description('Deliver identifier for the cancelled order.'),
          v.metadata({ examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'] }),
        ),
        isAlcoholDelivery: v.pipe(
          v.boolean(),
          v.description('The cancelled order contains alcoholic products when true.'),
        ),
        isCashPayment: v.pipe(
          v.boolean(),
          v.description('The cancelled order was cash payment when true.'),
        ),
        orderNumber: v.pipe(
          v.string(),
          v.description('Order number for the cancelled order.'),
          v.metadata({ examples: ['10113445'] }),
        ),
        restaurantName: v.pipe(
          v.string(),
          v.description('Restaurant name for the cancelled order.'),
          v.metadata({ examples: ['MacDonalds'] }),
        ),
      }),
    ),
    v.description('The order cancelled object holds the details of a cancelled order.'),
  ),
  v.metadata({ ref: 'OrderCancelled' }),
)

export type OrderCancelled = v.InferOutput<typeof OrderCancelledSchema>

export const DoNotUseStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['IN_USE', 'NOT_IN_USE', 'UNRESPONSIVE', 'PAUSE_ORDERS', 'CANCELLATION']),
    v.description('The usability status of a courier'),
  ),
  v.metadata({ ref: 'DoNotUseStatus' }),
)

export type DoNotUseStatus = v.InferOutput<typeof DoNotUseStatusSchema>

export const SyncFlexStateTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['CODE_RED', 'OPEN', 'SEEKING', 'CLOSED']),
    v.description(
      '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
    ),
  ),
  v.metadata({ ref: 'SyncFlexStateType' }),
)

export type SyncFlexStateType = v.InferOutput<typeof SyncFlexStateTypeSchema>

export const CourierZoneFlexStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deliveryZoneId: v.pipe(
          v.string(),
          v.description('Delivery zone identifier for flex state.'),
          v.metadata({ examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'] }),
        ),
        deliveryZoneName: v.pipe(
          v.string(),
          v.description('Delivery zone name for flex state.'),
          v.metadata({ examples: ['Winnipeg SW'] }),
        ),
        flexAvailable: v.pipe(v.boolean(), v.description('Flex states are enabled when true')),
        flexStateType: v.pipe(
          SyncFlexStateTypeSchema,
          v.description(
            '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
          ),
        ),
      }),
    ),
    v.description(
      'The courier zone flex state object, contains the flex state type and the flex availability status for a given delivery zone.',
    ),
  ),
  v.metadata({ ref: 'CourierZoneFlexState' }),
)

export type CourierZoneFlexState = v.InferOutput<typeof CourierZoneFlexStateSchema>

export const FeesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bonuses: v.pipe(
          v.pipe(v.array(BonusSummarySchema), v.length(1)),
          v.description(
            'List of bonuses that may be granted to the courier under specific situations.',
          ),
        ),
        deliveryFee: v.pipe(
          v.number(),
          v.description('Delivery fee paid by the customer'),
          v.metadata({ examples: [500] }),
        ),
        driveScoreSubsidy: v.pipe(
          v.number(),
          v.description('Drive score subsidy paid to courier'),
          v.metadata({ examples: [200] }),
        ),
        jobPay: v.pipe(
          v.number(),
          v.description(
            'Job pay is the sum of the pay components subsidy, drive score subsidy and delivery fee.',
          ),
          v.metadata({ examples: [100] }),
        ),
        reimbursements: v.pipe(
          v.number(),
          v.description(
            'Reimbursements paid to courier. This might occur in the event of an order cancellation, order other refundable reasons.',
          ),
          v.metadata({ examples: [100] }),
        ),
        subsidy: v.pipe(
          v.number(),
          v.description('Skip subsidy paid to courier'),
          v.metadata({ examples: [90] }),
        ),
        tip: v.pipe(
          v.number(),
          v.description('Tip the courier might get from customers when an order is placed'),
          v.metadata({ examples: [180] }),
        ),
      }),
    ),
    v.description('The calculated courier payment components.'),
  ),
  v.metadata({ ref: 'Fees' }),
)

export type Fees = v.InferOutput<typeof FeesSchema>

export const JobTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['COLLECT', 'DELIVER']),
    v.description(
      'The job type classifies the type of job assigned to the courier. When an order is placed by the customer, two jobs are created for the courier, a collect job and a deliver job, basically the courier have to complete both jobs, first the collect job, which is the one where the order is collected from the restaurant and the deliver job as the job of delivering the order to the customer.',
    ),
  ),
  v.metadata({ ref: 'JobType' }),
)

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const SyncPaymentTypeSchema = v.pipe(
  v.pipe(v.picklist(['PAID', 'UNPAID']), v.description('The order payment status.')),
  v.metadata({ ref: 'SyncPaymentType' }),
)

export type SyncPaymentType = v.InferOutput<typeof SyncPaymentTypeSchema>

export const JobDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alcoholDelivery: v.pipe(
          v.boolean(),
          v.description('The order contains alcoholic products when true.'),
        ),
        amount: v.pipe(
          v.number(),
          v.description(
            "The courier's balance regarding the job. When cash orders happen usually the courier pays out of his pocket, that would add credit to him until he's paid in full.",
          ),
          v.metadata({ examples: [0] }),
        ),
        courierId: v.pipe(
          v.string(),
          v.description('Courier identifier for the job details'),
          v.metadata({ examples: ['61376a78-12e1-4f11-bba2-2097a65s2d75'] }),
        ),
        deliveryId: v.pipe(
          v.string(),
          v.description('Delivery identifier for the job.'),
          v.metadata({ examples: ['61376a78-12e1-4f11-bba2-2097a65s2d75'] }),
        ),
        destination: v.pipe(AddressSchema, v.description('The job address complete information.')),
        distance: v.pipe(
          v.number(),
          v.description('The distance between the courier location and the job destination.'),
        ),
        fees: v.pipe(
          FeesSchema,
          v.description('The calculated components of the courier payment for the job.'),
        ),
        groceryDelivery: v.pipe(
          v.boolean(),
          v.description('The order contains grocery delivery when true.'),
        ),
        jobType: v.pipe(
          JobTypeSchema,
          v.description(
            'The job type classifies the type of job assigned to the courier. When an order is placed by the customer, two jobs are created for the courier, a collect job and a deliver job, basically the courier have to complete both jobs, first the collect job, which is the one where the order is collected from the restaurant, finally the deliver job as the job of delivering the order to the customer.',
          ),
        ),
        orderNumber: v.pipe(
          v.string(),
          v.description('Incrementing number generated for each particular order.'),
          v.metadata({ examples: ['10113045'] }),
        ),
        paymentType: v.pipe(
          SyncPaymentTypeSchema,
          v.description('The order payment status associated with the job.'),
        ),
        restaurantName: v.pipe(
          v.string(),
          v.description("Restaurant's name."),
          v.metadata({ examples: ['MacDonalds'] }),
        ),
        status: v.pipe(
          JobStatusSchema,
          v.description('All the possible job status that might occur during a delivery process.'),
        ),
        time: v.pipe(
          v.number(),
          v.description('Job creation time stamp.'),
          v.metadata({ examples: [1593444834] }),
        ),
      }),
    ),
    v.description('The details of a job which may be assigned to a courier for delivery.'),
  ),
  v.metadata({ ref: 'JobDetails' }),
)

export type JobDetails = v.InferOutput<typeof JobDetailsSchema>

export const OrderAcceptanceTimesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currentSystemTimestamp: v.pipe(
          v.number(),
          v.description('The time the delivery offer was made to the courier.'),
          v.metadata({ examples: [1593444834] }),
        ),
        expirationTimestamp: v.pipe(
          v.number(),
          v.description(
            'The time when the offer to the courier will expire. Usually the courier has 60 seconds to accept a new offer.',
          ),
          v.metadata({ examples: [1593444834] }),
        ),
        viewedTimestamp: v.pipe(
          v.number(),
          v.description('The time the delivery offer was viewed by the courier'),
          v.metadata({ examples: [1593444834] }),
        ),
      }),
    ),
    v.description('The acceptance times used to present the offer to the courier.'),
  ),
  v.metadata({ ref: 'OrderAcceptanceTimes' }),
)

export type OrderAcceptanceTimes = v.InferOutput<typeof OrderAcceptanceTimesSchema>

export const ShiftTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['REGULAR', 'ON_CALL', 'OVERFLOW', 'ALCOHOL_ELIGIBLE', 'UNKNOWN']),
    v.description('The types of shifts available for the couriers.'),
  ),
  v.metadata({ ref: 'ShiftType' }),
)

export type ShiftType = v.InferOutput<typeof ShiftTypeSchema>

export const VehicleSchema = v.pipe(
  v.pipe(
    v.picklist(['CAR', 'BICYCLE', 'TRICYCLE', 'VAN', 'TRUCK']),
    v.description('All The types of vehicle available.'),
  ),
  v.metadata({ ref: 'Vehicle' }),
)

export type Vehicle = v.InferOutput<typeof VehicleSchema>

export const ShiftSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deliveryZoneId: v.pipe(
          v.string(),
          v.description('Delivery zone id the shift was created for.'),
          v.metadata({ examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'] }),
        ),
        endDate: v.pipe(v.number(), v.description('Timestamp for when the shift was ended.')),
        id: v.pipe(
          v.string(),
          v.description('Shift identifier.'),
          v.metadata({ examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'] }),
        ),
        shiftType: v.pipe(ShiftTypeSchema, v.description('Type of shift the courier is on')),
        startDate: v.pipe(v.number(), v.description('Timestamp for when the shift was started.')),
        vehicle: v.pipe(VehicleSchema, v.description('Type of vehicle on shift')),
      }),
    ),
    v.description('The shift object associated with a courier on a courier sync payload update.'),
  ),
  v.metadata({ ref: 'Shift' }),
)

export type Shift = v.InferOutput<typeof ShiftSchema>

export const TopUpPromotionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currentAcceptanceRate: v.pipe(
          v.number(),
          v.description('The current order acceptance rate calculated for the courier.'),
          v.metadata({ examples: [9500] }),
        ),
        requiredAcceptanceRate: v.pipe(
          v.number(),
          v.description(
            'The required acceptance rate the courier should have to be eligible for top up bonus subsidy.',
          ),
          v.metadata({ examples: [8000] }),
        ),
        showAcceptanceRate: v.pipe(
          v.boolean(),
          v.description('Enables showing the courier acceptance rate when true'),
        ),
      }),
    ),
    v.description('The zone profile object for a given delivery zone.'),
  ),
  v.metadata({ ref: 'TopUpPromotion' }),
)

export type TopUpPromotion = v.InferOutput<typeof TopUpPromotionSchema>

export const CourierSyncSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cancelledOrderSummaries: v.pipe(
          v.pipe(v.array(OrderCancelledSchema), v.length(1)),
          v.description(
            'List with a summary of all the cancelled orders associated with the courier.',
          ),
        ),
        checkedInState: v.pipe(
          CheckedInStateSchema,
          v.description('The state of a courier on a shift. A courier might be checked in or not.'),
        ),
        doNotUseStatus: v.pipe(
          DoNotUseStatusSchema,
          v.description('The courier usability status.'),
        ),
        earlyCheckoutAvailable: v.pipe(
          v.boolean(),
          v.description(
            'The possibility of an early checkout of the shift is available when true.',
          ),
        ),
        firstName: v.pipe(
          v.string(),
          v.description(
            'First name of the courier in which the updated sync payload was requested for.',
          ),
          v.metadata({ examples: ['John'] }),
        ),
        flexStateForAssignedZones: v.pipe(
          v.pipe(v.array(CourierZoneFlexStateSchema), v.length(2)),
          v.description(
            'List of flex state types for each delivery zone the courier is currently on a delivery process or have already delivered orders.',
          ),
        ),
        isLiveFlexStatesAvailable: v.pipe(
          v.boolean(),
          v.description('The live flex states are enabled when true.'),
        ),
        jobs: v.pipe(
          v.pipe(v.array(JobDetailsSchema), v.length(2)),
          v.description('The list of jobs assigned to the courier.'),
        ),
        lastName: v.pipe(
          v.string(),
          v.description(
            'Last name of the courier in which the updated sync payload was requested for.',
          ),
          v.metadata({ examples: ['Doe'] }),
        ),
        localSaveSeconds: v.pipe(
          v.number(),
          v.description(
            'Static value with the amount of seconds the application is supposed to save a fresh courier location. The logic implemented expects the application to save a new location when the elapsed seconds is greater equal than local send seconds.',
          ),
          v.metadata({ examples: [5] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the courier in which the updated sync payload was requested for.'),
          v.metadata({ examples: ['John Doe'] }),
        ),
        orderAcceptanceTimes: v.pipe(
          OrderAcceptanceTimesSchema,
          v.description('The acceptance times used to present the offer to the courier.'),
        ),
        remainingJobs: v.pipe(
          v.number(),
          v.description('Amount of remaining jobs assignable to the courier.'),
          v.metadata({ examples: [2] }),
        ),
        serverGateMeters: v.pipe(
          v.number(),
          v.description(
            'Static value with the distance in meters the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the distance to the previous location is greater equal than server gate meters.',
          ),
          v.metadata({ examples: [0] }),
        ),
        serverSendSeconds: v.pipe(
          v.number(),
          v.description(
            'Static value with the amount of seconds the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the elapsed seconds is greater equal than server send seconds.',
          ),
          v.metadata({ examples: [60] }),
        ),
        shift: v.pipe(
          ShiftSchema,
          v.description('The shift details in which the courier is signed up for.'),
        ),
        status: v.pipe(CourierStatusSchema, v.description('The courier application status.')),
        timestamp: v.pipe(
          v.number(),
          v.description('Current timestamp for the courier sync updated payload.'),
          v.metadata({ examples: [1593444834] }),
        ),
        timezone: v.pipe(
          v.string(),
          v.description('Time zone in which the courier shift was started.'),
          v.metadata({ examples: ['GMT-6'] }),
        ),
        topUpPromotion: v.pipe(
          TopUpPromotionSchema,
          v.description('Calculated top up promotion settings for the courier.'),
        ),
        totalDeliveries: v.pipe(
          v.number(),
          v.description('Number of deliveries completed by the courier.'),
          v.metadata({ examples: [11] }),
        ),
      }),
    ),
    v.description(
      'The courier sync payload holds the updated values for deliveries, personal information, location and shifts associated with a particular courier.',
    ),
  ),
  v.metadata({ ref: 'CourierSync' }),
)

export type CourierSync = v.InferOutput<typeof CourierSyncSchema>

export const CreateAttemptedDeliveryQuerySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReasonCode: v.pipe(
          v.picklist(['ProblemWithAddress', 'NoAnswer']),
          v.description('The reason the attempted delivery event was created'),
        ),
      }),
    ),
    v.metadata({ examples: [{ ReasonCode: 'ProblemWithAddress' }] }),
  ),
  v.metadata({ ref: 'CreateAttemptedDeliveryQuery' }),
)

export type CreateAttemptedDeliveryQuery = v.InferOutput<typeof CreateAttemptedDeliveryQuerySchema>

export const CreateCancellationQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      comments: v.pipe(v.nullable(v.string()), v.description('Additional comments')),
      reasonCode: v.pipe(
        v.nullable(
          v.picklist([
            'rest_cancelled_customer_requested',
            'rest_cancelled_customer_absent',
            'rest_cancelled_out_of_stock',
            'rest_cancelled_drivers_unavailable',
            'rest_cancelled_fake_order',
            'rest_cancelled_too_busy',
            'rest_cancelled_other',
          ]),
        ),
        v.description('Reason for order cancellation'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateCancellationQuery' }),
)

export type CreateCancellationQuery = v.InferOutput<typeof CreateCancellationQuerySchema>

export const CreateModifierSchema = v.pipe(
  v.partial(v.object({ ModifierId: v.string(), Quantity: v.number() })),
  v.metadata({ ref: 'CreateModifier' }),
)

export type CreateModifier = v.InferOutput<typeof CreateModifierSchema>

export const CreateModifierGroupSchema = v.pipe(
  v.partial(v.object({ ModifierGroupId: v.string(), Modifiers: v.array(CreateModifierSchema) })),
  v.metadata({ ref: 'CreateModifierGroup' }),
)

export type CreateModifierGroup = v.InferOutput<typeof CreateModifierGroupSchema>

export const CreateRemovedIngredientSchema = v.pipe(
  v.partial(v.object({ Details: v.string() })),
  v.metadata({ ref: 'CreateRemovedIngredient' }),
)

export type CreateRemovedIngredient = v.InferOutput<typeof CreateRemovedIngredientSchema>

export const CreateProductSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.pipe(v.string(), v.description('`YYYY-MM-DDThh:mm:ssZ (UTC)`')),
      ModifierGroups: v.nullable(v.array(CreateModifierGroupSchema)),
      ProductId: v.string(),
      Quantity: v.number(),
      RemovedIngredients: v.nullable(v.array(CreateRemovedIngredientSchema)),
    }),
  ),
  v.metadata({ ref: 'CreateProduct' }),
)

export type CreateProduct = v.InferOutput<typeof CreateProductSchema>

export const CreateDealGroupSchema = v.pipe(
  v.partial(v.object({ DealGroupId: v.string(), Products: v.array(CreateProductSchema) })),
  v.metadata({ ref: 'CreateDealGroup' }),
)

export type CreateDealGroup = v.InferOutput<typeof CreateDealGroupSchema>

export const CreateDealSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.pipe(v.string(), v.description('`YYYY-MM-DDThh:mm:ssZ (UTC)`')),
      DealGroups: v.array(CreateDealGroupSchema),
      ProductId: v.string(),
      Quantity: v.number(),
    }),
  ),
  v.metadata({ ref: 'CreateDeal' }),
)

export type CreateDeal = v.InferOutput<typeof CreateDealSchema>

export const CreateGeoLocationSchema = v.pipe(
  v.partial(v.object({ Latitude: v.number(), Longitude: v.number() })),
  v.metadata({ ref: 'CreateGeoLocation' }),
)

export type CreateGeoLocation = v.InferOutput<typeof CreateGeoLocationSchema>

export const CreateLocationSchema = v.pipe(
  v.partial(
    v.object({
      GeoLocation: v.pipe(
        v.nullable(CreateGeoLocationSchema),
        v.description('Not available across platform yet, but applied for future proofing.'),
      ),
      ZipCode: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreateLocation' }),
)

export type CreateLocation = v.InferOutput<typeof CreateLocationSchema>

export const VariationModifierResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdditionalPrice: v.pipe(v.number(), v.description('The additional price')),
        ModifierGroupId: v.pipe(v.string(), v.description('Id of the modifier group')),
        Selected: v.pipe(
          v.boolean(),
          v.description('Whether this modifier is permitted on this variation'),
        ),
        VariationId: v.pipe(v.string(), v.description('Id of the variation')),
        VariationName: v.pipe(v.string(), v.description('Name of the variation')),
      }),
    ),
    v.metadata({
      examples: [
        {
          AdditionPrice: 12.34,
          ModifierGroupId: '2',
          Selected: true,
          VariationId: '3',
          VariationName: 'Large',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'VariationModifierResponse' }),
)

export type VariationModifierResponse = v.InferOutput<typeof VariationModifierResponseSchema>

export const UpdateModifierRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdditionPrice: v.pipe(v.number(), v.description('Additional price')),
        Id: v.pipe(v.string(), v.description('Id')),
        Name: v.pipe(v.string(), v.description('Name')),
        Variations: v.pipe(
          v.array(VariationModifierResponseSchema),
          v.description('Variations permitted'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'UpdateModifierRequest' }),
)

export type UpdateModifierRequest = v.InferOutput<typeof UpdateModifierRequestSchema>

export const UpdateModifierGroupRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.pipe(v.string(), v.description('Id')),
        Modifiers: v.pipe(
          v.array(UpdateModifierRequestSchema),
          v.description('Modifiers within this group'),
        ),
        Name: v.pipe(v.string(), v.description('Name')),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'UpdateModifierGroupRequest' }),
)

export type UpdateModifierGroupRequest = v.InferOutput<typeof UpdateModifierGroupRequestSchema>

export const UpdateMenuItemVariationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.pipe(v.string(), v.description('Id')),
        Name: v.pipe(v.string(), v.description('Name')),
        Price: v.pipe(v.number(), v.description('Price')),
      }),
    ),
    v.metadata({ examples: [{ Id: '12', Name: 'Extra-mega-large', Price: 50 }] }),
  ),
  v.metadata({ ref: 'UpdateMenuItemVariationRequest' }),
)

export type UpdateMenuItemVariationRequest = v.InferOutput<
  typeof UpdateMenuItemVariationRequestSchema
>

export const CreateMenuItemRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Category: v.optional(
        v.pipe(CategoryRequestSchema, v.description('Category of the Menu Item')),
      ),
      Description: v.optional(v.pipe(v.string(), v.description('Description of the Menu Item'))),
      HasAllergens: v.optional(
        v.pipe(v.boolean(), v.description('Whether the menu item has any allergens')),
      ),
      Labels: v.optional(v.pipe(v.array(v.string()), v.description('Labels of the Menu Item'))),
      Name: v.pipe(v.string(), v.description('Name of the Menu Item')),
      OptionGroups: v.optional(
        v.pipe(
          v.array(UpdateModifierGroupRequestSchema),
          v.description('A list of options groups of the Menu Item'),
        ),
      ),
      PreferenceGroups: v.optional(
        v.pipe(
          v.array(UpdateModifierGroupRequestSchema),
          v.description('A list of preference groups of the Menu Item'),
        ),
      ),
      ReceiptNumber: v.optional(
        v.pipe(v.string(), v.description('The Receipt number or kitchen number of the Menu Item')),
      ),
      Variations: v.optional(
        v.pipe(
          v.array(UpdateMenuItemVariationRequestSchema),
          v.description('Any variations of the Menu Item'),
        ),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'CreateMenuItemRequest' }),
)

export type CreateMenuItemRequest = v.InferOutput<typeof CreateMenuItemRequestSchema>

export const CreateMessageModelSchema = v.pipe(
  v.pipe(
    v.object({
      city: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('City this order is located in.'),
          v.metadata({ examples: ['london'], deprecated: true }),
        ),
      ),
      countryCode: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('2 letter ISO code for the country this ticket is about.'),
          v.metadata({ examples: ['gb'] }),
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description, main body, of the message to send.'),
        v.metadata({ examples: ['Scoober Test'] }),
      ),
      reason: v.pipe(
        v.string(),
        v.description('Scoober contact reason for this ticket.'),
        v.metadata({ examples: ['front_line_reason_food_quality_cold_crushed_spilled'] }),
      ),
      restaurantId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Restaurant Id of the order.'),
          v.metadata({ examples: ['1234567'] }),
        ),
      ),
      scooberJobId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Scoober job ID, if known.'),
          v.metadata({ examples: ['en'] }),
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status of the Zendesk ticket.'),
        v.metadata({ examples: ['new'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('Subject of the message to send.'),
        v.metadata({ examples: ['Scoober Test'] }),
      ),
      ticketId: v.pipe(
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
        v.description('Zendesk ticket ID this message is about.'),
        v.metadata({ examples: [1234] }),
      ),
    }),
    v.description('Information needed to create a message for the Scoober ops team'),
  ),
  v.metadata({ ref: 'CreateMessageModel' }),
)

export type CreateMessageModel = v.InferOutput<typeof CreateMessageModelSchema>

export const CreateOffersRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        daysOfWeek: v.pipe(
          v.pipe(
            v.array(
              v.picklist([
                'Sunday',
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Days of week to run the offer'),
        ),
        endDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('The date when offer ends'),
        ),
        endTime: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
              ),
            ),
          ),
          v.description('Timestamp when offer ends during the day'),
        ),
        freeProducts: v.pipe(
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('The unique identifier of the product.')),
                  modifiers: v.pipe(
                    v.nullable(
                      v.array(
                        v.partial(
                          v.object({
                            modifierId: v.pipe(
                              v.string(),
                              v.description('The unique identifier of the modifier.'),
                            ),
                            quantity: v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description('The required quantity of the modifier.'),
                            ),
                          }),
                        ),
                      ),
                    ),
                    v.description('The collection of preselected modifiers for the item.'),
                  ),
                }),
              ),
            ),
          ),
          v.description('The product that gets 100% discount applied'),
        ),
        offerDescription: v.pipe(
          v.nullable(v.string()),
          v.description('The description of the offer.'),
        ),
        offerTemplateId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Internal id of offer template'),
        ),
        qualifyingProductIds: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'One of those products needed to be included in the collection of products to make offer applicable',
          ),
        ),
        qualifyingValue: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                currency: v.pipe(v.string(), v.description('Currency code in ISO 4217 format')),
                value: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Smallest unit of local currency'),
                ),
              }),
            ),
          ),
          v.description('Minimum qualifying value for offer to be applied'),
        ),
        startDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('The date when offer starts'),
        ),
        startTime: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
              ),
            ),
          ),
          v.description('Timestamp when offer starts during the day'),
        ),
      }),
    ),
    v.description('The request object for creating of new offer group.'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'CreateOffersRequest' }),
)

export type CreateOffersRequest = v.InferOutput<typeof CreateOffersRequestSchema>

export const CreateOrderDetailsSchema = v.pipe(
  v.partial(v.object({ Location: CreateLocationSchema })),
  v.metadata({ ref: 'CreateOrderDetails' }),
)

export type CreateOrderDetails = v.InferOutput<typeof CreateOrderDetailsSchema>

export const CreateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Deals: v.pipe(
          v.nullable(
            v.array(
              v.pipe(CreateDealSchema, v.description('Individual deal to added to new basket.')),
            ),
          ),
          v.description('All deals to added to new basket.'),
        ),
        MenuGroupId: v.string(),
        OrderDetails: v.pipe(
          CreateOrderDetailsSchema,
          v.description('Information needed to allow an order to be placed on a basket.'),
        ),
        Products: v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                CreateProductSchema,
                v.description('Individual product to added to new basket.'),
              ),
            ),
          ),
          v.description('All products to added to new basket.'),
        ),
        RestaurantSeoName: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A unique per tenant identifier for a restaurant used for external operations.',
          ),
        ),
      }),
    ),
    v.description('The request object for creating a basket.'),
  ),
  v.metadata({ ref: 'CreateRequest' }),
)

export type CreateRequest = v.InferOutput<typeof CreateRequestSchema>

export const CreateRestaurantCompensationQuerySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Comments: v.pipe(v.string(), v.description('Any other comments to add to the request')),
        ReasonCode: v.pipe(
          v.picklist(['NotSet', 'BeingPrepared', 'OnItsWay', 'Delivered', 'Unknown']),
          v.description('The reason why compensation is due'),
        ),
      }),
    ),
    v.metadata({
      examples: [{ Comments: 'Driver had just left the restaurant', ReasonCode: 'OnItsWay' }],
    }),
  ),
  v.metadata({ ref: 'CreateRestaurantCompensationQuery' }),
)

export type CreateRestaurantCompensationQuery = v.InferOutput<
  typeof CreateRestaurantCompensationQuerySchema
>

export const CreateSupportTicketRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        message: v.pipe(v.string(), v.description('The message with the support details')),
        subject: v.pipe(v.string(), v.description('Subject of the ticket')),
        type: v.pipe(v.string(), v.description('Type the ticket belongs to')),
      }),
    ),
    v.description('Request containing support ticket information'),
    v.metadata({
      examples: [
        {
          message: 'Change weekly budget',
          subject: 'Top Placement - Interest',
          type: 'top_placement__interest',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CreateSupportTicketRequest' }),
)

export type CreateSupportTicketRequest = v.InferOutput<typeof CreateSupportTicketRequestSchema>

export const CreateTicketModelSchema = v.pipe(
  v.pipe(
    v.object({
      city: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('City of the delivery in question of this ticket.'),
          v.metadata({ examples: ['london'] }),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            '2 letter ISO code of the country this pertains to. Will be inferred from queried API.',
          ),
          v.metadata({ examples: ['gb'] }),
        ),
      ),
      courier: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Courier who created this query.'),
          v.metadata({ examples: ['scoober'] }),
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description (main body) of the ticket.'),
        v.metadata({ examples: ['Scoober Test'] }),
      ),
      externalId: v.pipe(
        v.string(),
        v.description(
          'We will note this as incident/ticket/query ID used by the calling party and include it for their future reference.',
        ),
        v.metadata({ examples: ['slack:1'] }),
      ),
      language: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            '2 letter ISO code of the language for the ticket. Will be inferred from queried API.',
          ),
          v.metadata({ examples: ['en'] }),
        ),
      ),
      reason: v.pipe(
        v.string(),
        v.description('Scoober reason code for the creation of this ticket.'),
        v.metadata({ examples: ['delivery__spilled_food'] }),
      ),
      requesterEmail: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Ticket requester e-mail address.'),
          v.metadata({ examples: ['requester@scoober.com'] }),
        ),
      ),
      requesterName: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Ticket requester name.'),
          v.metadata({ examples: ['scoober'] }),
        ),
      ),
      responseUrl: v.pipe(
        v.string(),
        v.description('Where should we respond to with progress on this request?'),
        v.metadata({
          examples: ['https://zenbox-api.bob.external.tkwy-staging.io/ticket/response'],
        }),
      ),
      scooberJobId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Scoober job ID for this order.'),
          v.metadata({ examples: ['1234'] }),
        ),
      ),
      senderType: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Scoober transmits a sender type value.'),
          v.metadata({ examples: [['internal']] }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Ticket status to set on creation of this ticket. Possible values: New, pending, solved.',
          ),
          v.metadata({ examples: ['new'] }),
        ),
      ),
      subject: v.pipe(
        v.string(),
        v.description('Subject of the ticket.'),
        v.metadata({ examples: ['Scoober Test'] }),
      ),
    }),
    v.description(
      'Information needed to create a ticket on the Just Eat Zendesk instance for a Scoober delivery support incident',
    ),
  ),
  v.metadata({ ref: 'CreateTicketModel' }),
)

export type CreateTicketModel = v.InferOutput<typeof CreateTicketModelSchema>

export const CurrentUserResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountType: v.pipe(
          v.picklist(['Registered', 'Guest']),
          v.description('The account type of the consumer.'),
        ),
        email: v.pipe(
          v.nullable(v.pipe(v.string(), v.email())),
          v.description("The consumer's email address."),
        ),
        firstName: v.pipe(v.nullable(v.string()), v.description("The consumer's first name.")),
        globalUserId: v.pipe(
          v.nullable(v.string()),
          v.description('Global identifier for consumer and tenant.'),
        ),
        lastName: v.pipe(v.nullable(v.string()), v.description("The consumer's last name.")),
      }),
    ),
    v.metadata({
      examples: [
        {
          accountType: 'Registered',
          email: 'example@just-eat.com',
          firstName: 'Bob',
          globalUserId: '8It2lEaJjG82nJtxO00Iab0CoF0=',
          lastName: 'Smith',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CurrentUserResponse' }),
)

export type CurrentUserResponse = v.InferOutput<typeof CurrentUserResponseSchema>

export const CustomerOrderDetailsErrorTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'CustomerOrderDetailsErrorType' }),
)

export type CustomerOrderDetailsErrorType = v.InferOutput<
  typeof CustomerOrderDetailsErrorTypeSchema
>

export const CustomerOrderDetailsErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorType: v.pipe(
          CustomerOrderDetailsErrorTypeSchema,
          v.description('Value of the error thrown'),
        ),
        Exceptions: v.pipe(
          v.array(v.string()),
          v.description('List of exceptions thrown during the request'),
        ),
        Message: v.pipe(v.string(), v.description('Detailed message on the error thrown')),
      }),
    ),
    v.description('The error object returned when an operation fails'),
    v.metadata({
      examples: [
        {
          ErrorType: 'OrderTimeNotFound',
          Exceptions: [],
          Message: 'Order Time not found for Basket example-basket-id',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CustomerOrderDetailsErrorResponse' }),
)

export type CustomerOrderDetailsErrorResponse = v.InferOutput<
  typeof CustomerOrderDetailsErrorResponseSchema
>

export const CustomisationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        config: v.partial(
          v.object({
            liveChatEnabled: v.pipe(v.boolean(), v.description('Should we enable Live Chat')),
            personalisedHelpEnabled: v.pipe(
              v.boolean(),
              v.description('Should we show Personalised Help'),
            ),
          }),
        ),
        experimentEvents: v.pipe(
          v.array(ExperimentEventSchema),
          v.description('list of experiments running for this client'),
        ),
        helpSessionId: v.pipe(v.string(), v.description('Unique id for this help session')),
        personalisation: v.partial(
          v.object({
            callRestaurantAction: HelpActionSchema,
            dataLayer: v.pipe(v.any(), v.description('Key/values to be passed to analytics')),
            orderActions: v.pipe(
              v.array(HelpActionSchema),
              v.description('Actions pertaining to the order'),
            ),
            topLevelActions: v.pipe(
              v.array(HelpActionSchema),
              v.description('Top-level actions not necessarily pertaining to the order'),
            ),
          }),
        ),
      }),
    ),
    v.description('Information about initial options to show to user'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'CustomisationResponse' }),
)

export type CustomisationResponse = v.InferOutput<typeof CustomisationResponseSchema>

export const CustomisationResponseWebSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        config: v.pipe(
          v.partial(
            v.object({
              liveChatEnabled: v.pipe(v.boolean(), v.description('Should we enable Live Chat')),
              personalisedHelpEnabled: v.pipe(
                v.boolean(),
                v.description('Should we show Personalised Help'),
              ),
            }),
          ),
          v.description('General config / feature toggles'),
        ),
        helpSessionId: v.pipe(v.string(), v.description('Unique id for this help session')),
        order: v.pipe(
          v.partial(
            v.object({
              friendlyReference: v.pipe(
                v.string(),
                v.description('Friendly order id.  Usually numeric'),
              ),
              id: v.pipe(v.string(), v.description('Alphanumeric order id')),
              status: v.pipe(
                v.partial(
                  v.object({
                    dateText: v.pipe(
                      v.string(),
                      v.description('The date / time to display to the customer'),
                    ),
                    isActive: v.pipe(v.boolean(), v.description('Is this an active order?')),
                    isFinishedWithNegativeOutcome: v.pipe(
                      v.boolean(),
                      v.description('Is this order in a final, unhappy (e.g. Cancelled) state?'),
                    ),
                    isFinishedWithPositiveOutcome: v.pipe(
                      v.boolean(),
                      v.description('Is this order in a final, happy, state?'),
                    ),
                    isForDelivery: v.pipe(
                      v.boolean(),
                      v.description('Is this a delivery order (as opposed to collection)?'),
                    ),
                    preAcceptance: v.pipe(
                      v.boolean(),
                      v.description('Is this order still awaiting acceptance from a restaurant?'),
                    ),
                    preamble: v.pipe(
                      v.string(),
                      v.description("Friendly 'preamble' text to display to the customer"),
                    ),
                    statusText: v.pipe(
                      v.string(),
                      v.description('Friendly text to display to the customer'),
                    ),
                    value: v.pipe(v.string(), v.description('The consumer status of the order')),
                  }),
                ),
                v.description('Information related to the status of the order'),
              ),
            }),
          ),
          v.description("The customer's most recent or specified order"),
        ),
        personalisation: v.pipe(
          v.partial(
            v.object({
              callRestaurantAction: v.pipe(
                HelpActionSchema,
                v.description('Action to call the restaurant, if possible at this time'),
              ),
              dataLayer: v.pipe(v.any(), v.description('Key/values to be passed to analytics')),
              orderActions: v.pipe(
                v.array(HelpActionSchema),
                v.description('Actions pertaining to the order'),
              ),
              topLevelActions: v.pipe(
                v.array(HelpActionSchema),
                v.description('Top-level actions not necessarily pertaining to the order'),
              ),
            }),
          ),
          v.description('The actions that are relevant to this customer / order'),
        ),
        restaurant: v.pipe(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.description('Name of the restaurant')),
              telephone: v.pipe(v.string(), v.description("Restaurant's telephone number")),
              thumbnail: v.pipe(
                v.string(),
                v.description("URI for the restaurant's thumbnail image"),
              ),
            }),
          ),
          v.description('The restaurant of the most recent or specified order'),
        ),
        user: v.pipe(
          v.partial(
            v.object({
              isLoggedIn: v.pipe(v.boolean(), v.description('Is the user currently logged in?')),
              name: v.pipe(v.string(), v.description("The user's name")),
            }),
          ),
          v.description('The current user'),
        ),
      }),
    ),
    v.description('Information about initial options to show to user'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'CustomisationResponseWeb' }),
)

export type CustomisationResponseWeb = v.InferOutput<typeof CustomisationResponseWebSchema>

export const DayOfWeekSchema = v.pipe(
  v.pipe(
    v.union([
      v.literal(0),
      v.literal(1),
      v.literal(2),
      v.literal(3),
      v.literal(4),
      v.literal(5),
      v.literal(6),
    ]),
    v.description(''),
  ),
  v.metadata({ ref: 'DayOfWeek' }),
)

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const DealItemVariationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionPrice: v.pipe(
          v.number(),
          v.description(
            'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
          ),
        ),
        dealItemVariationId: v.pipe(
          v.string(),
          v.description('A referenced variation id that can be a part of a deal group.'),
        ),
        maxChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum number of times this deal item variation can be chosen within a given deal group.',
          ),
        ),
        minChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The minimum number of times this deal item variation can be chosen within a given deal group.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        { additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 },
      ],
    }),
  ),
  v.metadata({ ref: 'DealItemVariation' }),
)

export type DealItemVariation = v.InferOutput<typeof DealItemVariationSchema>

export const DeliveryDriverInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      arrivalTimeAtRestaurant: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The ISO-8601 datetime arrival time of the driver'),
      ),
      deliveryState: v.pipe(
        v.nullable(v.picklist(['Accepted', 'TransmissionFailed'])),
        v.description('Current state of the delivery'),
      ),
      driverContactNumber: v.pipe(
        v.nullable(v.string()),
        v.description("The driver's contact telephone number"),
      ),
      driverName: v.pipe(v.nullable(v.string()), v.description("The driver's first name")),
      dynamicArrivalEstimate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The ISO-8601 datetime dynamic estimated arrival of the driver'),
      ),
      estimatedArrivalTime: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The ISO-8601 datetime estimated arrival of the driver'),
      ),
    }),
  ),
  v.metadata({ ref: 'DeliveryDriverInfo' }),
)

export type DeliveryDriverInfo = v.InferOutput<typeof DeliveryDriverInfoSchema>

export const DeliveryFeeSchema = v.pipe(
  v.partial(
    v.object({
      deliveryCharge: v.pipe(
        v.partial(
          v.object({
            currency: v.pipe(v.string(), v.description('Currency code in ISO 4217 format')),
            value: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Smallest unit of local currency'),
            ),
          }),
        ),
        v.description('base delivery charge for a given zone'),
      ),
      freeDelivery: v.pipe(
        v.partial(
          v.object({
            currency: v.pipe(v.string(), v.description('Currency code in ISO 4217 format')),
            value: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Smallest unit of local currency'),
            ),
          }),
        ),
        v.description('Free delivery over order price'),
      ),
      minimumOrder: v.pipe(
        v.partial(
          v.object({
            currency: v.pipe(v.string(), v.description('Currency code in ISO 4217 format')),
            value: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Smallest unit of local currency'),
            ),
          }),
        ),
        v.description('Minimum order value'),
      ),
      smallOrderCharge: v.pipe(
        v.partial(
          v.object({
            currency: v.pipe(v.string(), v.description('Currency code in ISO 4217 format')),
            value: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Smallest unit of local currency'),
            ),
          }),
        ),
        v.description('delivery charge for orders that has order value less then `minimumOrder`'),
      ),
      zoneId: v.pipe(v.string(), v.description('Id of assigned zone')),
      zoneName: v.pipe(v.string(), v.description('Name of assigned zone')),
    }),
  ),
  v.metadata({ ref: 'DeliveryFee' }),
)

export type DeliveryFee = v.InferOutput<typeof DeliveryFeeSchema>

export const DeliveryZoneSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deliveryMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('geographical zone generated by SKIP, based on delivery minutes.'),
        ),
        unboundedZone: v.pipe(
          v.partial(
            v.object({
              coordinates: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      coordinates: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              latitude: v.pipe(
                                v.number(),
                                v.description('geographical point latitude'),
                              ),
                              longitude: v.pipe(
                                v.number(),
                                v.description('geographical point longitude'),
                              ),
                            }),
                          ),
                        ),
                        v.description('geographical coordinates of linear ring'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'geographical polygon https://tools.ietf.org/html/rfc7946#section-3.1.4. It might consist from multiple linear rings',
                ),
              ),
            }),
          ),
          v.description('json representation of delivery zone'),
        ),
        zoneId: v.pipe(v.string(), v.description('id of the zone')),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'DeliveryZone' }),
)

export type DeliveryZone = v.InferOutput<typeof DeliveryZoneSchema>

export const VoucherTypeSchema = v.pipe(
  v.pipe(v.union([v.literal(0), v.literal(1), v.literal(2)]), v.description('Type of voucher')),
  v.metadata({ ref: 'VoucherType' }),
)

export type VoucherType = v.InferOutput<typeof VoucherTypeSchema>

export const DiscountSchema = v.pipe(
  v.partial(
    v.strictObject({
      Amount: v.pipe(v.number(), v.description('The amount of discount')),
      VoucherType: v.pipe(VoucherTypeSchema, v.description('The type of discount')),
    }),
  ),
  v.metadata({ ref: 'Discount' }),
)

export type Discount = v.InferOutput<typeof DiscountSchema>

export const DiscoveryResponseAvailabilitySchema = v.pipe(
  v.partial(
    v.object({
      availableFrom: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "Date and time the restaurant is available from. Format - 'yyyy-dd-MMTHH:mm:ssZ'",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DiscoveryResponseAvailability' }),
)

export type DiscoveryResponseAvailability = v.InferOutput<
  typeof DiscoveryResponseAvailabilitySchema
>

export const DiscoveryResponseAvailabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      canPreOrder: v.pipe(v.boolean(), v.description('If the restaurant is in a pre order state')),
      isOpen: v.pipe(
        v.boolean(),
        v.description(
          'If the restaurant is in an open state. This also assumes it is accepting orders',
        ),
      ),
      nextAvailability: v.pipe(
        DiscoveryResponseAvailabilitySchema,
        v.description('When the restaurant is next available'),
      ),
      serviceType: v.pipe(
        v.picklist(['Unknown', 'Delivery', 'Collection']),
        v.description('The type of service the restaurant availability is'),
      ),
    }),
  ),
  v.metadata({ ref: 'DiscoveryResponseAvailabilities' }),
)

export type DiscoveryResponseAvailabilities = v.InferOutput<
  typeof DiscoveryResponseAvailabilitiesSchema
>

export const DiscoveryResponseCuisineSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Display name of the cuisine')),
      seoName: v.pipe(
        v.string(),
        v.description('Sanitized name of the cuisine, compatible with URLs'),
      ),
    }),
  ),
  v.metadata({ ref: 'DiscoveryResponseCuisine' }),
)

export type DiscoveryResponseCuisine = v.InferOutput<typeof DiscoveryResponseCuisineSchema>

export const DiscoveryResponseItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        availabilities: v.pipe(
          v.array(DiscoveryResponseAvailabilitiesSchema),
          v.description('Availabilities of the restaurant'),
        ),
        cuisines: v.pipe(
          v.array(DiscoveryResponseCuisineSchema),
          v.description('Cuisines of the restaurant'),
        ),
        name: v.pipe(v.string(), v.description('Display name of the restaurant')),
        restaurantId: v.pipe(v.string(), v.description('Id of the restaurant')),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'DiscoveryResponseItem' }),
)

export type DiscoveryResponseItem = v.InferOutput<typeof DiscoveryResponseItemSchema>

export const DiscoveryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        searchResults: v.pipe(
          v.array(DiscoveryResponseItemSchema),
          v.description('Restaurants serving the requested area'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'DiscoveryResponse' }),
)

export type DiscoveryResponse = v.InferOutput<typeof DiscoveryResponseSchema>

export const DueTimeChangeSchema = v.pipe(
  v.partial(
    v.strictObject({
      newTimeDue: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('New DateTime of the order due in ISO 8601 format'),
      ),
    }),
  ),
  v.metadata({ ref: 'DueTimeChange' }),
)

export type DueTimeChange = v.InferOutput<typeof DueTimeChangeSchema>

export const EposStateSchema = v.pipe(
  v.pipe(
    v.picklist(['None', 'Failed', 'FailedAcknowledged', 'FailedDismissed']),
    v.description('Current state of sending Order to EPOS system'),
  ),
  v.metadata({ ref: 'EposState' }),
)

export type EposState = v.InferOutput<typeof EposStateSchema>

export const ExperimentContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Client: v.pipe(
          v.picklist(['Web', 'Android', 'iOS', 'Mobile', 'All', 'Test']),
          v.description('Type of client making the request.'),
        ),
        ClientVersion: v.pipe(v.string(), v.description('The version of the experiment client.')),
        Culture: v.pipe(v.string(), v.description('Culture of the request.')),
        IsBetaClient: v.pipe(v.boolean(), v.description('Client is a beta instance.')),
        UserAgent: v.pipe(v.string(), v.description('Browser user agent.')),
        UserBucket: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Representation of how the user has been partitioned into experiments.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          Client: 'Web',
          ClientVersion: '2.0.0.1390',
          Culture: 'en-GB',
          IsBetaClient: false,
          UserAgent:
            'Mozilla/5.0 (Windows NT 6.1; Win64; x64; rv:47.0) Gecko/20100101 Firefox/47.0',
          UserBucket: '047850da-ccb3-491f-b5a5-43f186e4344b',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ExperimentContext' }),
)

export type ExperimentContext = v.InferOutput<typeof ExperimentContextSchema>

export const ExperimentErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Message: v.string() })),
    v.description('The error object returned when an operation fails'),
  ),
  v.metadata({ ref: 'ExperimentErrorResponse' }),
)

export type ExperimentErrorResponse = v.InferOutput<typeof ExperimentErrorResponseSchema>

export const ExperimentResultResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AssociatedTicket: v.pipe(v.string(), v.description('Associated jira experiment ticket.')),
        Name: v.pipe(v.string(), v.description('The experiment name.')),
        ParentTicket: v.pipe(v.string(), v.description('Parent jira experiment ticket.')),
        Partition: v.pipe(v.string(), v.description('Experiment partition.')),
        Version: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Version number of the experiment.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          AssociatedTicket: 'EX-1234',
          Name: 'webexperiment',
          ParentTicket: 'EX-123',
          Partition: 'variant1',
          Version: 2,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ExperimentResultResponse' }),
)

export type ExperimentResultResponse = v.InferOutput<typeof ExperimentResultResponseSchema>

export const ExperimentResultsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Active: v.pipe(
          v.record(v.string(), ExperimentResultResponseSchema),
          v.description('The active (enabled) experiments.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ExperimentResultsResponse' }),
)

export type ExperimentResultsResponse = v.InferOutput<typeof ExperimentResultsResponseSchema>

export const ExternalSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      Restaurants: v.array(
        v.partial(
          v.object({
            Address: v.partial(
              v.object({
                City: v.string(),
                FirstLine: v.string(),
                Latitude: v.number(),
                Longitude: v.number(),
                Postcode: v.string(),
              }),
            ),
            DeliveryEtaMinutes: v.partial(
              v.object({ Approximate: v.number(), RangeLower: v.number(), RangeUpper: v.number() }),
            ),
            DriveDistance: v.number(),
            DriveInfoCalculated: v.boolean(),
            Id: v.number(),
            IsOpenNow: v.boolean(),
            IsOpenNowForDelivery: v.boolean(),
            Name: v.string(),
            UniqueName: v.string(),
            Url: v.string(),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ExternalSearchResponse' }),
)

export type ExternalSearchResponse = v.InferOutput<typeof ExternalSearchResponseSchema>

export const ServiceTypeFeeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          v.number(),
          v.description(
            'The value to apply to the basket for this Fee in the smallest unit of currency',
          ),
        ),
      }),
    ),
    v.description('Distinct values which are configured for a particular service type'),
    v.metadata({ examples: [{ amount: 5 }] }),
  ),
  v.metadata({ ref: 'ServiceTypeFeeConfiguration' }),
)

export type ServiceTypeFeeConfiguration = v.InferOutput<typeof ServiceTypeFeeConfigurationSchema>

export const FeeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('A description of what the Fee is')),
        serviceTypes: v.pipe(
          v.partial(
            v.object({
              collection: v.pipe(
                ServiceTypeFeeConfigurationSchema,
                v.description('Configuration of the fee for the collection service type'),
              ),
              default: v.pipe(
                ServiceTypeFeeConfigurationSchema,
                v.description(
                  'Configuration of the fee for any service type which is not explicitly configured',
                ),
              ),
              delivery: v.pipe(
                ServiceTypeFeeConfigurationSchema,
                v.description('Configuration of the fee for the delivery service type'),
              ),
            }),
          ),
          v.description(
            'Contains Service type specific fee values. If set, default can be used to apply a fee to as yet unspecified service types',
          ),
        ),
      }),
    ),
    v.description('The object which encapsulates a Fee'),
    v.metadata({
      examples: [
        {
          description: 'A charge for bags in delivery',
          serviceTypes: {
            collection: { amount: 5 },
            default: { amount: 0 },
            delivery: { amount: 10 },
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Fee' }),
)

export type Fee = v.InferOutput<typeof FeeSchema>

export const TextAndActionsStepSchema = v.pipe(
  v.pipe(
    v.intersect([
      FlowStepBaseSchema,
      v.partial(
        v.object({
          actions: v.pipe(
            v.array(HelpActionSchema),
            v.description('Array of actions (i.e. buttons)'),
          ),
          body: v.pipe(v.array(v.string()), v.description('Array of paragraphs for body text')),
          header: v.pipe(v.string(), v.description('Display header')),
        }),
      ),
    ]),
    v.description("'Default' flow step, consisting of text and next-step actions"),
  ),
  v.metadata({ ref: 'TextAndActionsStep' }),
)

export type TextAndActionsStep = v.InferOutput<typeof TextAndActionsStepSchema>

export const ItemSelectionStepSchema = v.pipe(
  v.pipe(
    v.intersect([
      FlowStepBaseSchema,
      v.partial(
        v.object({
          actions: v.pipe(
            v.array(HelpActionSchema),
            v.description('Array of actions (i.e. buttons)'),
          ),
          body: v.pipe(v.array(v.string()), v.description('Array of paragraphs for body text')),
          header: v.pipe(v.string(), v.description('Display header')),
          items: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('Unique id of item')),
                  name: v.pipe(v.string(), v.description('Name of item')),
                  price: v.pipe(v.string(), v.description('Formatted price of item')),
                }),
              ),
            ),
            v.description('Array of items in order to choose from'),
          ),
        }),
      ),
    ]),
    v.description('Flow step used for selecting problematic items'),
  ),
  v.metadata({ ref: 'ItemSelectionStep' }),
)

export type ItemSelectionStep = v.InferOutput<typeof ItemSelectionStepSchema>

export const RequestCsatStepSchema = v.pipe(
  v.pipe(
    v.intersect([
      FlowStepBaseSchema,
      v.partial(
        v.object({
          quitFlowAction: v.pipe(
            HelpActionSchema,
            v.description('Action to close flow without giving CSAT'),
          ),
        }),
      ),
    ]),
    v.description('Flow step used for asking if customer was satisfied with flow'),
  ),
  v.metadata({ ref: 'RequestCsatStep' }),
)

export type RequestCsatStep = v.InferOutput<typeof RequestCsatStepSchema>

export const LateOrderUpdateReceivedStepSchema = v.pipe(
  v.pipe(
    v.intersect([
      FlowStepBaseSchema,
      v.partial(
        v.object({
          actions: v.pipe(
            v.array(HelpActionSchema),
            v.description('Array of actions (i.e. buttons)'),
          ),
          header: v.pipe(v.string(), v.description('Display header')),
          message: v.pipe(v.string(), v.description('Message from restaurant')),
          messageHeader: v.pipe(
            v.string(),
            v.description('Header for the message from restaurant'),
          ),
          newDueDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('New expected due date'),
          ),
        }),
      ),
    ]),
    v.description(
      "Flow step used to display the restaurant's response to a customer's Late Order update request",
    ),
  ),
  v.metadata({ ref: 'LateOrderUpdateReceivedStep' }),
)

export type LateOrderUpdateReceivedStep = v.InferOutput<typeof LateOrderUpdateReceivedStepSchema>

export const FlowStepSchema = v.pipe(
  v.pipe(
    v.union([
      TextAndActionsStepSchema,
      ItemSelectionStepSchema,
      BadItemIssueSelectionStepSchema,
      RequestCsatStepSchema,
      LateOrderUpdateReceivedStepSchema,
    ]),
    v.description('The possible steps that can be returned as part of flows'),
  ),
  v.metadata({ ref: 'FlowStep' }),
)

export type FlowStep = v.InferOutput<typeof FlowStepSchema>

export const FlowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        modals: v.pipe(
          v.record(v.string(), FlowStepSchema),
          v.description('Dictionary of strings to `FlowStepResponses`'),
        ),
        stepResponse: v.partial(
          v.object({
            data: FlowStepSchema,
            type: v.picklist([
              'TextAndActions',
              'ItemSelection',
              'BadItemIssueSelection',
              'RequestCsat',
              'LateOrderUpdateReceived',
            ]),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'FlowResponse' }),
)

export type FlowResponse = v.InferOutput<typeof FlowResponseSchema>

export const GeneratePresignedFIleUploadUrlRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileName: v.pipe(
          v.string(),
          v.description('The name of file that will be uploaded to the AWS S3 bucket'),
        ),
        fileSizeInBytes: v.pipe(
          v.number(),
          v.description('The size of file that will be uploaded to the AWS S3 bucket, in bytes'),
        ),
      }),
    ),
    v.description(
      'Request that contains information about file that will be uploaded to an AWS S3 bucket',
    ),
    v.metadata({ examples: [{ fileName: 'menu.pdf', fileSizeInBytes: 4574745 }] }),
  ),
  v.metadata({ ref: 'GeneratePresignedFIleUploadUrlRequest' }),
)

export type GeneratePresignedFIleUploadUrlRequest = v.InferOutput<
  typeof GeneratePresignedFIleUploadUrlRequestSchema
>

export const GeneratePresignedFIleUploadUrlResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(
          v.partial(
            v.object({
              'Content-Type': v.pipe(v.string(), v.description('Content-Type of uploaded file')),
              Policy: v.pipe(
                v.string(),
                v.description(
                  'The Base64 encoded security policy that describes what is permitted in the request',
                ),
              ),
              'X-Amz-Algorithm': v.pipe(
                v.string(),
                v.description('The signing algorithm that you used to calculate the signature.'),
              ),
              'X-Amz-Credential': v.pipe(
                v.string(),
                v.description(
                  'a string of the following form `<aws-access-key-id>/<date>/<aws-region>/<aws-service>/aws4_request`',
                ),
              ),
              'X-Amz-Date': v.pipe(
                v.string(),
                v.description('The date value specified in the ISO8601 formatted string.'),
              ),
              'X-Amz-Security-Token': v.pipe(v.string(), v.description('AWS account token')),
              'X-Amz-Signature': v.pipe(
                v.string(),
                v.description('The HMACSHA256 hash of the security policy'),
              ),
              bucket: v.pipe(
                v.string(),
                v.description('Name of the bucket in which file will be uploaded'),
              ),
              key: v.pipe(
                v.string(),
                v.description('File name that will be obtained after uploading'),
              ),
            }),
          ),
          v.description('Request metadata to make upload to S3 bucket'),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL of the bucket in which file will be uploaded'),
        ),
      }),
    ),
    v.description(
      'Response that provides all needed metadata to build signed request to upload file to AWS S3 bucket from a client application',
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'GeneratePresignedFIleUploadUrlResponse' }),
)

export type GeneratePresignedFIleUploadUrlResponse = v.InferOutput<
  typeof GeneratePresignedFIleUploadUrlResponseSchema
>

export const GeoLocationSchema = v.pipe(
  v.partial(
    v.strictObject({
      accuracy: v.pipe(v.number(), v.description('How accurate the location is')),
      heading: v.pipe(v.number(), v.description('The direction of travel')),
      latitude: v.pipe(
        v.nullable(v.number()),
        v.description('The latitude component of the location'),
      ),
      longitude: v.pipe(
        v.nullable(v.number()),
        v.description('The longitude component of the location'),
      ),
      speed: v.pipe(v.number(), v.description('The speed of travel')),
    }),
  ),
  v.metadata({ ref: 'GeoLocation' }),
)

export type GeoLocation = v.InferOutput<typeof GeoLocationSchema>

export const GeometrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        coordinates: v.pipe(
          v.pipe(v.array(v.number()), v.length(2)),
          v.description('first element of the array represents longitude, second latitude'),
        ),
        type: v.pipe(v.string(), v.description('type of primitive')),
      }),
    ),
    v.description('Geometry information for consumers location'),
    v.metadata({ examples: [{ coordinates: [-0.10358, 51.51469], type: 'Point' }] }),
  ),
  v.metadata({ ref: 'Geometry' }),
)

export type Geometry = v.InferOutput<typeof GeometrySchema>

export const GetAvailableFulfilmentTimesResponseSchema = v.pipe(
  v.object({
    asapAvailable: v.pipe(
      v.boolean(),
      v.description('If the option to fulfil an order as soon as possible is available.'),
    ),
    times: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              from: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Start time represented in ISO 8601 UTC (Zulu Time).'),
              ),
              to: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'End time represented in ISO 8601 UTC (Zulu Time).\n\nThis time can be equal to the from time.\n',
                ),
              ),
            }),
            v.description('A time band for when an order can be fulfilled.'),
          ),
        ),
        v.minLength(0),
        v.maxLength(576),
      ),
      v.description('Collection of time bands for when an order can be fulfilled.'),
    ),
  }),
  v.metadata({ ref: 'GetAvailableFulfilmentTimesResponse' }),
)

export type GetAvailableFulfilmentTimesResponse = v.InferOutput<
  typeof GetAvailableFulfilmentTimesResponseSchema
>

export const GetDeliveryFeesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deliveryFees: v.pipe(v.array(DeliveryFeeSchema), v.description('restaurant delivery fees')),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'GetDeliveryFeesResponse' }),
)

export type GetDeliveryFeesResponse = v.InferOutput<typeof GetDeliveryFeesResponseSchema>

export const GetDeliveryZonesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deliveryZones: v.pipe(
          v.pipe(
            v.array(DeliveryZoneSchema),
            v.maxLength(5),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'restaurant delivery zones. Maximum `deliveryZones` response size should be less than 20KB',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'GetDeliveryZonesResponse' }),
)

export type GetDeliveryZonesResponse = v.InferOutput<typeof GetDeliveryZonesResponseSchema>

export const GetSettingsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deliveryAreaFeatureState: v.pipe(
          v.picklist(['Unreleased', 'Disabled', 'Enabled']),
          v.description('Delivery area feature state.'),
        ),
        deliveryFeesFeatureState: v.pipe(
          v.picklist(['Unreleased', 'Disabled', 'Enabled']),
          v.description('Delivery fees feature state.'),
        ),
        isRestaurantWhiteListed: v.pipe(
          v.boolean(),
          v.description(
            "We are going to use smooth 'delivery fees' feature rollout. So, in the first iteration feature will be available for a several restaurants.",
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          deliveryAreaFeatureState: 'Enabled',
          deliveryFeesFeatureState: 'Unreleased',
          isRestaurantWhiteListed: true,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'GetSettingsResponse' }),
)

export type GetSettingsResponse = v.InferOutput<typeof GetSettingsResponseSchema>

type SupportRequestTypeType = {
  name?: string | undefined
  subTypes?: SupportRequestTypeType[] | undefined
  value?: string | undefined
}

export const SupportRequestTypeSchema: v.GenericSchema<SupportRequestTypeType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Human readable name')),
        subTypes: v.pipe(
          v.array(v.lazy(() => SupportRequestTypeSchema)),
          v.description('Possible sub-types of request'),
        ),
        value: v.pipe(
          v.string(),
          v.description('Type value which will be used for Zendesk ticket as a tag'),
        ),
      }),
    ),
    v.description('Object that represents type/sub-type of request'),
  ),
  v.metadata({ ref: 'SupportRequestType' }),
)

export type SupportRequestType = v.InferOutput<typeof SupportRequestTypeSchema>

export const GetSupportRequestTypesResponseSchema = v.pipe(
  v.pipe(
    v.array(SupportRequestTypeSchema),
    v.description('Array of types request belongs to'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'GetSupportRequestTypesResponse' }),
)

export type GetSupportRequestTypesResponse = v.InferOutput<
  typeof GetSupportRequestTypesResponseSchema
>

export const SupportRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The Id of the request')),
        status: v.pipe(
          v.picklist(['new', 'open', 'closed', 'pending', 'solved', 'hold', 'deleted']),
          v.description('Request status'),
        ),
        subject: v.pipe(v.string(), v.description('Request subject')),
        submittedDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Request placed date'),
        ),
      }),
    ),
    v.description('Object that represents support request'),
  ),
  v.metadata({ ref: 'SupportRequest' }),
)

export type SupportRequest = v.InferOutput<typeof SupportRequestSchema>

export const GetSupportRequestsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        paging: v.pipe(
          v.partial(
            v.object({
              count: v.pipe(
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
                v.description('The total number of results'),
              ),
            }),
          ),
          v.description('Consists of pagination information'),
        ),
        requests: v.pipe(
          v.array(SupportRequestSchema),
          v.description('List of restaurant support requests'),
        ),
      }),
    ),
    v.description('Response representing support requests from restaurant'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'GetSupportRequestsResponse' }),
)

export type GetSupportRequestsResponse = v.InferOutput<typeof GetSupportRequestsResponseSchema>

export const GiftCardsErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      codeText: v.string(),
    }),
  ),
  v.metadata({ ref: 'GiftCardsErrorResponse' }),
)

export type GiftCardsErrorResponse = v.InferOutput<typeof GiftCardsErrorResponseSchema>

export const GroupTypeSchema = v.pipe(
  v.pipe(v.union([v.literal(0), v.literal(1), v.literal(2)]), v.description('')),
  v.metadata({ ref: 'GroupType' }),
)

export type GroupType = v.InferOutput<typeof GroupTypeSchema>

export const IgnoredRestaurantIdsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ignoredRestaurantIds: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of restaurant ids that were present in a request but were ignored.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ ignoredRestaurantIds: ['123', '456'] }] }),
  ),
  v.metadata({ ref: 'IgnoredRestaurantIds' }),
)

export type IgnoredRestaurantIds = v.InferOutput<typeof IgnoredRestaurantIdsSchema>

export const IngredientsSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ name: v.pipe(v.string(), v.description('Name of ingredient')) })),
    v.description('List of ingredients'),
    v.metadata({ examples: [{ name: 'wasser' }] }),
  ),
  v.metadata({ ref: 'Ingredients' }),
)

export type Ingredients = v.InferOutput<typeof IngredientsSchema>

export const InternalServerErrorMarketingResponseSchema = v.pipe(
  v.pipe(
    MarketingErrorResponseSchema,
    v.description('500 Internal Server Error Returned'),
    v.metadata({
      examples: [
        {
          errors: [{ description: 'Internal Server Error', errorCode: '500' }],
          faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
          message: 'Something has gone wrong, please try again later.',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'InternalServerErrorMarketingResponse' }),
)

export type InternalServerErrorMarketingResponse = v.InferOutput<
  typeof InternalServerErrorMarketingResponseSchema
>

export const LateOrderCompensationOptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(v.number(), v.description('Cost of the option in local currency')),
      isRecommended: v.pipe(
        v.boolean(),
        v.description('Whether this option is the recommended option'),
      ),
    }),
  ),
  v.metadata({ ref: 'LateOrderCompensationOption' }),
)

export type LateOrderCompensationOption = v.InferOutput<typeof LateOrderCompensationOptionSchema>

export const LateOrderCompensationResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      acceptedAmount: v.pipe(
        v.nullable(v.number()),
        v.description('The amount of compensation if accepted'),
      ),
      isAccepted: v.pipe(
        v.boolean(),
        v.description('Has the late order compensation request been accepted'),
      ),
      rejectedReasonCode: v.pipe(
        v.nullable(
          v.picklist([
            'ExtraItem',
            'StuckInTraffic',
            'BusierThanExpected',
            'BadWeather',
            'UnexpectedProblems',
          ]),
        ),
        v.description('The rejection reason if not accepted'),
      ),
    }),
  ),
  v.metadata({ ref: 'LateOrderCompensationResponse' }),
)

export type LateOrderCompensationResponse = v.InferOutput<
  typeof LateOrderCompensationResponseSchema
>

export const LateOrderCompensationQuerySchema = v.pipe(
  v.partial(
    v.strictObject({
      compensationOptions: v.pipe(
        v.nullable(v.array(LateOrderCompensationOptionSchema)),
        v.description('List of possible options for compensation'),
      ),
      isViewed: v.pipe(v.boolean(), v.description('Has this compensation query been viewed')),
      queryId: v.pipe(
        v.nullable(v.string()),
        v.description('The ID of the late order compensation query'),
      ),
      response: v.pipe(
        v.nullable(LateOrderCompensationResponseSchema),
        v.description('The restaurants response to the late order compensation query'),
      ),
    }),
  ),
  v.metadata({ ref: 'LateOrderCompensationQuery' }),
)

export type LateOrderCompensationQuery = v.InferOutput<typeof LateOrderCompensationQuerySchema>

export const LateOrderCompensationResolutionRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      acceptedAmount: v.pipe(v.nullable(v.number()), v.description('Accepted compensation amount')),
      isAccepted: v.pipe(v.boolean(), v.description('Is compensation accepted')),
      rejectedReasonCode: v.pipe(
        v.nullable(
          v.picklist([
            'ExtraItem',
            'StuckInTraffic',
            'BusierThanExpected',
            'BadWeather',
            'UnexpectedProblems',
          ]),
        ),
        v.description('Reason code for rejection'),
      ),
    }),
  ),
  v.metadata({ ref: 'LateOrderCompensationResolutionRequest' }),
)

export type LateOrderCompensationResolutionRequest = v.InferOutput<
  typeof LateOrderCompensationResolutionRequestSchema
>

export const LateOrderCompensationRestaurantResolutionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        acceptedAmount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The monetary amount of compensation granted, in cents/pence. Required when `isAccepted = true`.',
          ),
        ),
        isAccepted: v.pipe(
          v.boolean(),
          v.description(
            'Flag to indicate whether a compensation request has been accepted or rejected.',
          ),
        ),
        orderId: v.pipe(
          v.string(),
          v.description(
            'The ID of the late order compensation request that this response relates to.',
          ),
        ),
        rejectedReasonCode: v.pipe(
          v.picklist([
            'BadTraffic',
            'BadWeather',
            'BusierThanExpected',
            'CompensatedWithItem',
            'NoReason',
          ]),
          v.description(
            "\n- `BadTraffic` : The driver was stuck in heavy traffic, sorry.\n- `BadWeather` : The bad weather was delaying our deliveries, sorry.\n- `BusierThanExpected` : Our restaurant was busier than we expected.\n- `CompensatedWithItem` : We gave you something from the menu free of charge to make up for it.\n- `NoReason` : We're really sorry your order was late. We hope you enjoyed your food.",
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [{ acceptedAmount: 500, isAccepted: true, orderId: '69rqfxyfze2gjzf5nusdcw' }],
    }),
  ),
  v.metadata({ ref: 'LateOrderCompensationRestaurantResolution' }),
)

export type LateOrderCompensationRestaurantResolution = v.InferOutput<
  typeof LateOrderCompensationRestaurantResolutionSchema
>

export const LateOrderInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      isLateOrder: v.pipe(v.boolean(), v.description('Is there a late order request')),
      lateOrderProcessed: v.pipe(
        v.boolean(),
        v.description('Has the late order request been processed by the restaurant'),
      ),
    }),
  ),
  v.metadata({ ref: 'LateOrderInfo' }),
)

export type LateOrderInfo = v.InferOutput<typeof LateOrderInfoSchema>

export const LateOrderRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      additionalMinutesToAdd: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('Amount of minutes added'),
      ),
      lateOrderStatus: v.pipe(
        v.nullable(v.picklist(['None', 'Preparing', 'OnItsWay', 'Delivered'])),
        v.description('Reason to adding minutes'),
      ),
    }),
  ),
  v.metadata({ ref: 'LateOrderRequest' }),
)

export type LateOrderRequest = v.InferOutput<typeof LateOrderRequestSchema>

export const LateOrderRestaurantResponseSchema = v.pipe(
  v.partial(
    v.object({
      additionalDeliveryTimeToAddMinutes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The amount of time to add to the current delivery estimate in minutes'),
      ),
      lateOrderStatus: v.pipe(
        v.picklist(['Preparing', 'OnItsWay', 'Delivered']),
        v.description('The updated later order query status'),
      ),
    }),
  ),
  v.metadata({ ref: 'LateOrderRestaurantResponse' }),
)

export type LateOrderRestaurantResponse = v.InferOutput<typeof LateOrderRestaurantResponseSchema>

export const LegacyTempOfflineStatusSchema = v.pipe(
  v.pipe(
    v.optional(
      v.picklist([
        'Unset',
        'None',
        'TempOffline',
        'ClosedToday',
        'ClosedDueToEvent',
        'FailedJctConnection',
        'NoTrOverride',
        'IgnoredOrders',
      ]),
      'ClosedDueToEvent',
    ),
    v.description(
      '\n- `Unset` : Legacy value meaning online.\n- `None` : Legacy value meaning online.\n- `TempOffline` : The restaurant will go temporarily offline, typically for an undetermined amount of time (no end date).\n- `ClosedToday` : The restaurant will closed for the day and the event will end the next morning.\n- `ClosedDueToEvent` : The restaurant will go offline for an event (e.g. a holiday), these events will typically have an end time.\n- `FailedJctConnection` : The restaurant will go offline due to the POS device losing connection.\n- `NoTrOverride` : The restaurant will go offline for another reason that the restaurant cannot override.\n- `IgnoredOrders` : The restaurant will go offline due to ignoring orders.',
    ),
  ),
  v.metadata({ ref: 'LegacyTempOfflineStatus' }),
)

export type LegacyTempOfflineStatus = v.InferOutput<typeof LegacyTempOfflineStatusSchema>

export const OfflineItemsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Item identifier.')),
        nextAvailableAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time when item(s) will be brought back online (ISO-8601 Date Time UTC).'),
        ),
        type: v.pipe(v.string(), v.description('Item type identifier.')),
      }),
    ),
    v.metadata({
      examples: [{ id: '111', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'variation' }],
    }),
  ),
  v.metadata({ ref: 'OfflineItemsResponse' }),
)

export type OfflineItemsResponse = v.InferOutput<typeof OfflineItemsResponseSchema>

export const ListOfOfflineItemsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        offlineItems: v.pipe(
          v.array(OfflineItemsResponseSchema),
          v.description('List of offline items for a given restaurant.'),
        ),
        paging: v.pipe(
          v.partial(
            v.object({
              cursors: v.pipe(
                v.partial(
                  v.object({
                    after: v.pipe(
                      v.string(),
                      v.description(
                        'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached.',
                      ),
                    ),
                  }),
                ),
                v.description('Consists of cursors markers used in pagination.'),
              ),
            }),
          ),
          v.description('Consists of pagination information.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ListOfOfflineItemsResponse' }),
)

export type ListOfOfflineItemsResponse = v.InferOutput<typeof ListOfOfflineItemsResponseSchema>

export const LiveMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aajlTimestamp: v.pipe(
          v.number(),
          v.description(
            'Timestamp for the average assignable job load retrieved for a given delivery zone.',
          ),
          v.metadata({ examples: [1585260360000] }),
        ),
        currentAajl: v.pipe(
          v.number(),
          v.description('Average assignable job load retrieved for a given delivery zone.'),
          v.metadata({ examples: [0.7] }),
        ),
        marketplaceRank: v.pipe(
          v.number(),
          v.description('Current marketplace rank value retrieved for a given delivery zone.'),
          v.metadata({ examples: [-2] }),
        ),
        marketplaceRankStatus: v.pipe(v.boolean(), v.description('Marketplace On/Off status')),
        throttlingStatus: v.pipe(v.boolean(), v.description('Zone Throttling On/Off status')),
        zoneThrottling: v.pipe(
          v.number(),
          v.description('Current zone throttling value retrieved for a given delivery zone.'),
          v.metadata({ examples: [15] }),
        ),
      }),
    ),
    v.description('The live metrics object for a given delivery zone.'),
  ),
  v.metadata({ ref: 'LiveMetrics' }),
)

export type LiveMetrics = v.InferOutput<typeof LiveMetricsSchema>

export const ManufacturerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        brand: v.pipe(v.nullable(v.string()), v.description('Brand name')),
        city: v.pipe(v.nullable(v.string()), v.description('City')),
        manufacturer: v.pipe(v.nullable(v.string()), v.description('Manufacturer name')),
        origin: v.pipe(v.nullable(v.string()), v.description('Country')),
        postalCode: v.pipe(v.nullable(v.string()), v.description('Postal Code')),
        streetAddress: v.pipe(v.nullable(v.string()), v.description('Street Address')),
      }),
    ),
    v.metadata({
      examples: [
        {
          brand: 'Coca-Cola Zero',
          city: 'Anderlecht',
          manufacturer: 'Coca-Cola Erfrischungsgetränke AG, Postfach 67 01 56, 10207 Berlin',
          origin: 'Deutschland',
          postalCode: '1070',
          streetAddress: 'Bergense Steenweg 1424',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Manufacturer' }),
)

export type Manufacturer = v.InferOutput<typeof ManufacturerSchema>

export const MarketingContentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        selected: v.pipe(
          v.array(v.string()),
          v.description(
            "The set of 'select' properties from the request that meet the following criteria: \n  1) The user has data for the property\n  2) The data for the given user is present in the 'accepted values' specified in the request.",
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          anotherField: 'another value',
          selected: ['subjectLine', 'anotherField'],
          subjectLine: 'humor',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MarketingContentResponse' }),
)

export type MarketingContentResponse = v.InferOutput<typeof MarketingContentResponseSchema>

export const MarketingReportResponseSchema = v.pipe(
  v.pipe(
    v.record(
      v.string(),
      v.partial(
        v.object({
          dataExtractionDateUTC: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The UTC datetime that the report data was extracted from BigQuery'),
          ),
          reportData: v.pipe(v.nullable(v.any()), v.description('Report data as JSON object')),
        }),
      ),
    ),
    v.description('The report data and the extraction date'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'MarketingReportResponse' }),
)

export type MarketingReportResponse = v.InferOutput<typeof MarketingReportResponseSchema>

export const MarketplaceRankSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aajl: v.pipe(
          v.number(),
          v.description('Average Assignable Job Load'),
          v.metadata({ examples: [1] }),
        ),
        enabled: v.pipe(v.boolean(), v.description('Status of the corresponding rank')),
        rank: v.pipe(
          v.number(),
          v.description('Rank position of Average Assignable Job Load'),
          v.metadata({ examples: [-20] }),
        ),
      }),
    ),
    v.description('The marketplace rank object used to build a Ranking for a given delivery zone.'),
  ),
  v.metadata({ ref: 'MarketplaceRank' }),
)

export type MarketplaceRank = v.InferOutput<typeof MarketplaceRankSchema>

export const MarketplaceRankingSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Delivery Zone Id'),
          v.metadata({ examples: ['fc71ee27-608f-4223-b2ea-2774eb83c6b4'] }),
        ),
        marketplaceRankingStatus: v.pipe(v.boolean(), v.description('Marketplace On/Off Status')),
        ranks: v.pipe(
          v.pipe(v.array(MarketplaceRankSchema), v.length(9)),
          v.description(
            'Array of marketplace rank objects used to build a Ranking for a given delivery zone.',
          ),
        ),
      }),
    ),
    v.description('The marketplace ranking settings object for all endpoints.'),
  ),
  v.metadata({ ref: 'MarketplaceRankingSettings' }),
)

export type MarketplaceRankingSettings = v.InferOutput<typeof MarketplaceRankingSettingsSchema>

export const MarketplaceRankingSettingsListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        marketplaceRankSettingsList: v.pipe(
          v.pipe(v.array(MarketplaceRankingSettingsSchema), v.length(3)),
          v.description('List of Marketplace Ranking Settings'),
        ),
      }),
    ),
    v.description('Marketplace Ranking Settings List'),
  ),
  v.metadata({ ref: 'MarketplaceRankingSettingsList' }),
)

export type MarketplaceRankingSettingsList = v.InferOutput<
  typeof MarketplaceRankingSettingsListSchema
>

export const MenuBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currency: v.pipe(
          v.string(),
          v.description(
            'The currency of the items on the menu in ISO 4217 format, i.e. GBP, EUR or AUD',
          ),
        ),
        description: v.pipe(v.string(), v.description('A top level description for the menu.')),
        name: v.pipe(v.string(), v.description('The name of the restaurant.')),
        restaurantId: v.pipe(
          v.string(),
          v.description('A unique identifier at tenant level for a given restaurant.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          currency: 'GBP',
          description: 'My excellent menu',
          name: 'My Restaurant',
          restaurantId: '100059',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MenuBase' }),
)

export type MenuBase = v.InferOutput<typeof MenuBaseSchema>

export const MenuItemBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('The description of the menu item.')),
        id: v.pipe(v.string(), v.description('A unique identifier at menu level for a menu item.')),
        labels: v.pipe(
          v.pipe(
            v.array(v.picklist(['hot', 'vegetarian', 'alcohol'])),
            v.minLength(0),
            v.maxLength(3),
          ),
          v.description('Used to toggle front end icons for the available labels.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the menu item.')),
        requireOtherProducts: v.pipe(
          v.boolean(),
          v.description(
            'Cannot be selected as a stand alone item, it has to be ordered with other items. Typically this will apply to menu items within drinks and dessert categories.',
          ),
        ),
        type: v.pipe(
          v.picklist(['menuItem', 'deal']),
          v.description('Indicates whether this is a regular meal item or a deal item.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          description: '',
          id: '65143901',
          labels: [],
          name: 'Flat Bread and Dips (Pick any 2 Dips)',
          requireOtherProducts: false,
          type: 'menuItem',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MenuItemBase' }),
)

export type MenuItemBase = v.InferOutput<typeof MenuItemBaseSchema>

export const MenuDealGroupBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('A unique identifier at menu level for a deal group.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the deal group.')),
        numberOfChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'How many deal item variations must be selected to satisfy this deal group.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [{ id: '23435309-2', name: 'Choose your pizzas', numberOfChoices: 2 }],
    }),
  ),
  v.metadata({ ref: 'MenuDealGroupBase' }),
)

export type MenuDealGroupBase = v.InferOutput<typeof MenuDealGroupBaseSchema>

export const MenuDealGroupSchema = v.pipe(
  v.pipe(
    v.intersect([
      MenuDealGroupBaseSchema,
      v.partial(
        v.object({
          dealItemVariations: v.pipe(
            v.array(DealItemVariationSchema),
            v.description(
              'The ids of the variations that can be selected in order to satisfy this deal group.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description('A unique identifier at menu level for a deal group.'),
          ),
          name: v.pipe(v.string(), v.description('The name of the deal group.')),
          numberOfChoices: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'How many deal item variations must be selected to satisfy this deal group.',
            ),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'MenuDealGroup' }),
)

export type MenuDealGroup = v.InferOutput<typeof MenuDealGroupSchema>

export const MenuModifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionPrice: v.pipe(
          v.number(),
          v.description(
            'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('A unique identifier relative to the menu for a modifier.'),
        ),
        maxChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum number of times this modifier can be chosen within a given modifier group.',
          ),
        ),
        minChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The minimum number of times this modifier can be chosen within a given modifier group.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the modifier.')),
      }),
    ),
    v.metadata({
      examples: [
        { additionPrice: 200, id: '854600', maxChoices: 1, minChoices: 0, name: 'Stuffed Crust' },
      ],
    }),
  ),
  v.metadata({ ref: 'MenuModifier' }),
)

export type MenuModifier = v.InferOutput<typeof MenuModifierSchema>

export const MenuModifierGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('A unique identifier relative to the menu for a modifier group.'),
        ),
        maxChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum number of modifiers that must be selected to satisfy this modifier group.',
          ),
        ),
        minChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The minimum number of modifiers that must be selected to satisfy this modifier group.',
          ),
        ),
        modifiers: v.pipe(
          v.array(MenuModifierSchema),
          v.description('The modifiers that can be selected to satisfy this modifier group.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'A name for the modifier group, usually phrased as a question, e.g. Would you like any extras?',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          id: '8547130-req-1',
          maxChoices: 1,
          minChoices: 1,
          modifiers: [
            { additionPrice: 0, id: '854500', maxChoices: 1, minChoices: 0, name: 'Classic Crust' },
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
      ],
    }),
  ),
  v.metadata({ ref: 'MenuModifierGroup' }),
)

export type MenuModifierGroup = v.InferOutput<typeof MenuModifierGroupSchema>

export const VariationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        availabilityIds: v.pipe(
          v.array(v.string()),
          v.description(
            'Maps to an availability item, availabilities determines which days and times the item can be sold.',
          ),
        ),
        basePrice: v.pipe(
          v.number(),
          v.description('The base price of this variation in the minor unit of the currency.'),
        ),
        dealGroupsIds: v.pipe(
          v.array(v.string()),
          v.description('Maps to the deal groups that are applicable to this variation.'),
        ),
        dealOnly: v.pipe(
          v.boolean(),
          v.description(
            'This flag indicates the variation is only available as part of a deal, the item will not be displayed as a stand alone menu item.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'A unique identifier at menu level for a variation, can be shared with parent menu item id.',
          ),
        ),
        kitchenNumber: v.pipe(
          v.string(),
          v.description(
            'Identifies the item with a number on the physical menu that the kitchen understand e.g. on a Chinese menu number 16 could correspond to "BBQ ribs"',
          ),
        ),
        modifierGroupsIds: v.pipe(
          v.array(v.string()),
          v.description('Maps to the modifier groups that are applicable to this variation.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the variation.')),
        type: v.pipe(
          v.picklist(['noVariation', 'variation']),
          v.description(
            "Denotes the type of variation, `Variation` if there's multiple variations of the parent `menuitem`, `NoVariation` if there's only one",
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'Variation' }),
)

export type Variation = v.InferOutput<typeof VariationSchema>

export const MenuItemSchema = v.pipe(
  v.pipe(
    v.intersect([
      MenuItemBaseSchema,
      v.partial(
        v.object({
          dealGroups: v.pipe(
            v.array(MenuDealGroupSchema),
            v.description('A set of deal groups for this menu item.'),
          ),
          imageUrl: v.pipe(v.string(), v.description('A menu item image URL.')),
          modifierGroups: v.pipe(
            v.array(MenuModifierGroupSchema),
            v.description('A set of modifier groups for this menu item.'),
          ),
          variations: v.pipe(
            v.array(VariationSchema),
            v.description('A set of variations of this menu item.'),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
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
                {
                  additionPrice: 0,
                  id: '834502',
                  maxChoices: 1,
                  minChoices: 0,
                  name: 'Pitta Bread',
                },
                { additionPrice: 0, id: '835700', maxChoices: 1, minChoices: 0, name: 'Sourdough' },
                {
                  additionPrice: 50,
                  id: '835601',
                  maxChoices: 1,
                  minChoices: 0,
                  name: 'Wholemeal',
                },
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
    }),
  ),
  v.metadata({ ref: 'MenuItem' }),
)

export type MenuItem = v.InferOutput<typeof MenuItemSchema>

export const MenuSchema = v.pipe(
  v.pipe(
    v.intersect([
      MenuBaseSchema,
      v.partial(
        v.object({
          availabilities: v.pipe(
            v.array(AvailabilitySchema),
            v.description(
              'A set of availabilities that can later be referenced by individual menu items.',
            ),
          ),
          categories: v.pipe(
            v.array(CategorySchema),
            v.description('A set of categories that appear on the menu.'),
          ),
          items: v.pipe(
            v.array(MenuItemSchema),
            v.description('All of the menu items within the menu.'),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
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
                    {
                      additionPrice: 0,
                      id: '825344',
                      maxChoices: 2,
                      minChoices: 0,
                      name: 'Hummus',
                    },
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
    }),
  ),
  v.metadata({ ref: 'Menu' }),
)

export type Menu = v.InferOutput<typeof MenuSchema>

export const ModifierResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdditionPrice: v.pipe(v.number(), v.description('The additional price')),
        DefaultChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The default number of options allowed to be selected'),
        ),
        Id: v.pipe(v.string(), v.description('Id of the modifier')),
        MaxChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The maximum number of options allowed to be selected'),
        ),
        MinChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The minimum number of options allowed to be selected'),
        ),
        Name: v.pipe(v.string(), v.description('Name of the modifier')),
        RemovePrice: v.pipe(v.number(), v.description('The cost to remove')),
        Variations: v.pipe(
          v.array(VariationModifierResponseSchema),
          v.description('The variations to which this modifiers applies'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ModifierResponse' }),
)

export type ModifierResponse = v.InferOutput<typeof ModifierResponseSchema>

export const ModifierGroupResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.pipe(v.string(), v.description('Id of Modifier Group')),
        MaxChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The maximum number of options allowed to be selected'),
        ),
        MinChoices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The minimum number of options allowed to be selected'),
        ),
        Modifiers: v.pipe(
          v.array(ModifierResponseSchema),
          v.description('A list of modifiers within the group'),
        ),
        Name: v.pipe(v.string(), v.description('Name of Modifier Group')),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ModifierGroupResponse' }),
)

export type ModifierGroupResponse = v.InferOutput<typeof ModifierGroupResponseSchema>

export const VariationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.pipe(v.string(), v.description('Id')),
        Name: v.pipe(v.string(), v.description('Name')),
        OptionGroupIds: v.pipe(
          v.array(v.string()),
          v.description('List of option group ids applicable to this variation'),
        ),
        PreferenceGroupIds: v.pipe(
          v.array(v.string()),
          v.description('List of preference group ids applicable to this variation'),
        ),
        Price: v.pipe(v.number(), v.description('Price')),
        Type: v.pipe(v.string(), v.description('Type')),
      }),
    ),
    v.metadata({
      examples: [
        {
          Id: '32',
          Name: 'Large',
          OptionGroupIds: ['1'],
          PreferenceGroupIds: ['12', '32'],
          Price: 12.32,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'VariationResponse' }),
)

export type VariationResponse = v.InferOutput<typeof VariationResponseSchema>

export const MenuEditResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CategoryId: v.pipe(v.string(), v.description('Id of the category of the menu item')),
        CategoryName: v.pipe(v.string(), v.description('Name of the category of the menu item')),
        Description: v.pipe(v.string(), v.description('Description of the menu item')),
        EditType: v.pipe(
          v.picklist(['Add', 'Edit', 'Delete', 'None']),
          v.description('Action being applied to the menu item'),
        ),
        Labels: v.pipe(v.array(v.string()), v.description('Labels for the menu item')),
        MenuItemId: v.pipe(v.string(), v.description('Id of the menu item')),
        MenuItemName: v.pipe(v.string(), v.description('Name of the menu item')),
        OptionGroups: v.pipe(
          v.array(ModifierGroupResponseSchema),
          v.description('Option groups available for the menu item'),
        ),
        PreferenceGroups: v.pipe(
          v.array(ModifierGroupResponseSchema),
          v.description('Preference groups available for the menu item'),
        ),
        ReceiptNumber: v.pipe(
          v.string(),
          v.description('Receipt or kitchen number of the menu item'),
        ),
        Variations: v.pipe(
          v.array(VariationResponseSchema),
          v.description('Variations applicable to the menu item'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'MenuEditResponse' }),
)

export type MenuEditResponse = v.InferOutput<typeof MenuEditResponseSchema>

export const MenuAllEditsResponseSchema = v.pipe(
  v.pipe(
    v.array(MenuEditResponseSchema),
    v.description('All pending changes'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'MenuAllEditsResponse' }),
)

export type MenuAllEditsResponse = v.InferOutput<typeof MenuAllEditsResponseSchema>

export const MergedProductSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.nullable(v.string()), v.description('The id of the product')),
      ids: v.pipe(
        v.nullable(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        v.description('Deprecated, not in use'),
        v.metadata({ deprecated: true }),
      ),
      isOffline: v.pipe(v.boolean(), v.description('Is this product offline?')),
      name: v.pipe(v.nullable(v.string()), v.description('Product name')),
    }),
  ),
  v.metadata({ ref: 'MergedProduct' }),
)

export type MergedProduct = v.InferOutput<typeof MergedProductSchema>

export const ProductGroupSchema = v.pipe(
  v.partial(
    v.strictObject({
      products: v.pipe(v.nullable(v.array(MergedProductSchema)), v.description('List of products')),
    }),
  ),
  v.metadata({ ref: 'ProductGroup' }),
)

export type ProductGroup = v.InferOutput<typeof ProductGroupSchema>

export const MenuCategorySchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Description of category'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('Name of category'),
        v.metadata({ readOnly: true }),
      ),
      productGroups: v.pipe(
        v.nullable(v.array(ProductGroupSchema)),
        v.description('Product group'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'MenuCategory' }),
)

export type MenuCategory = v.InferOutput<typeof MenuCategorySchema>

export const MenuIngestionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        correlationId: v.pipe(
          v.string(),
          v.description('An ID for the asynchronous operation to ingest the menu'),
        ),
      }),
    ),
    v.metadata({ examples: [{ correlationId: '64bef5ee-7265-47f8-9aee-28bc74f00b13' }] }),
  ),
  v.metadata({ ref: 'MenuIngestionResponse' }),
)

export type MenuIngestionResponse = v.InferOutput<typeof MenuIngestionResponseSchema>

export const MenuItemDetailsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Category: v.pipe(CategoryResponseSchema, v.description('Category of the menu item')),
        Description: v.pipe(v.string(), v.description('Description of the menu item')),
        HasPendingChange: v.pipe(
          v.boolean(),
          v.description('Whether the item has pending changes'),
        ),
        Id: v.pipe(v.string(), v.description('Id of the menu item')),
        IsDeal: v.pipe(v.boolean(), v.description('Is a deal')),
        Labels: v.pipe(v.array(v.string()), v.description('Labels of the menu item')),
        Name: v.pipe(v.string(), v.description('Name of the menu item')),
        OptionGroups: v.pipe(
          v.array(ModifierGroupResponseSchema),
          v.description('Option groups of the menu item'),
        ),
        PreferenceGroups: v.pipe(
          v.array(ModifierGroupResponseSchema),
          v.description('Preference groups of the menu item'),
        ),
        ReceiptNumber: v.pipe(
          v.string(),
          v.description('The receipt or kitchen number of the menu item'),
        ),
        Variations: v.pipe(
          v.array(VariationResponseSchema),
          v.description('Variations applicable to the menu item'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'MenuItemDetailsResponse' }),
)

export type MenuItemDetailsResponse = v.InferOutput<typeof MenuItemDetailsResponseSchema>

export const MenuItemResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Description: v.pipe(v.string(), v.description('Description of the menu item')),
        HasPendingChange: v.pipe(
          v.boolean(),
          v.description('Whether the item has pending changes'),
        ),
        Id: v.pipe(v.string(), v.description('Id of the menu item')),
        IsDeal: v.pipe(v.boolean(), v.description('Is a deal')),
        Labels: v.pipe(v.array(v.string()), v.description('Labels of the menu item')),
        Name: v.pipe(v.string(), v.description('Name of the menu item')),
        ReceiptNumber: v.pipe(
          v.string(),
          v.description('The receipt or kitchen number of the menu item'),
        ),
        Variations: v.pipe(
          v.array(VariationResponseSchema),
          v.description('Variations applicable to the menu item'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'MenuItemResponse' }),
)

export type MenuItemResponse = v.InferOutput<typeof MenuItemResponseSchema>

export const MenuItemVariationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MenuItemId: v.pipe(v.string(), v.description('Id of the menu item')),
        PreferenceGroupsIds: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description('List of Preference Group Ids'),
        ),
        UnitsOfferedInDealGroup: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Units offered in deal group'),
        ),
        VariationId: v.pipe(v.string(), v.description('Id of the variation')),
      }),
    ),
    v.metadata({
      examples: [
        {
          MenuItemId: '1',
          PreferenceGroupsIds: [4, 5],
          UnitsOfferedInDealGroup: 3,
          VariationId: '9',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'MenuItemVariationResponse' }),
)

export type MenuItemVariationResponse = v.InferOutput<typeof MenuItemVariationResponseSchema>

export const MenuRecommendationsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      orderRequestDetails: v.pipe(
        v.partial(
          v.object({
            dayOfWeek: v.pipe(
              v.picklist([
                'sunday',
                'monday',
                'tuesday',
                'wednesday',
                'thursday',
                'friday',
                'saturday',
              ]),
              v.description('The day of the week that the order is placed for.'),
            ),
            orderedForTime: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
                ),
              ),
              v.description(
                'The time, local to restaurant, in ISO 8601 format, that the order is requested for. If the ordered for time is not known at the point of this request then the time should be the current local time.\n',
              ),
            ),
            serviceType: v.pipe(
              v.picklist(['collection', 'delivery']),
              v.description('The service type, "collection" or "delivery".'),
            ),
          }),
        ),
        v.description('Defines the time and service type for which the order is requested.'),
      ),
      restaurantId: v.pipe(
        v.string(),
        v.description('The id of the restaurant that the recommendations are for.'),
      ),
    }),
    v.description('Describes a request for dish recommendations for a particular restaurant menu.'),
  ),
  v.metadata({ ref: 'MenuRecommendationsRequest' }),
)

export type MenuRecommendationsRequest = v.InferOutput<typeof MenuRecommendationsRequestSchema>

export const MenuRecommendationsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      themes: v.pipe(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('Unique identifier for the theme.')),
                recommendations: v.pipe(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          confidence: v.pipe(
                            v.number(),
                            v.description('Recommendation confidence score.'),
                          ),
                          productId: v.pipe(
                            v.string(),
                            v.description('ID of a product/dish being recommended.'),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'Describes the type of recommendation, i.e. popular, healthy.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.minLength(0),
                    v.maxLength(20),
                  ),
                  v.description('List of dish recommendations for the theme.'),
                ),
              }),
            ),
          ),
          v.minLength(0),
          v.maxLength(10),
        ),
        v.description(
          'List of the themes of the recommendations, i.e. personal favourites, most popular, etc.',
        ),
      ),
    }),
    v.description('Contains menu dish recommendations.'),
  ),
  v.metadata({ ref: 'MenuRecommendationsResponse' }),
)

export type MenuRecommendationsResponse = v.InferOutput<typeof MenuRecommendationsResponseSchema>

export const MergedMenuCardSchema = v.pipe(
  v.partial(
    v.strictObject({
      categories: v.pipe(
        v.nullable(v.record(v.string(), MenuCategorySchema)),
        v.description(
          'Menu items of the restaurant with offline/online statuses grouped by category',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MergedMenuCard' }),
)

export type MergedMenuCard = v.InferOutput<typeof MergedMenuCardSchema>

export const MergedMenuResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      menuCard: v.pipe(
        MergedMenuCardSchema,
        v.description(
          'Menu items of the restaurant with offline/online statuses grouped by category',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MergedMenuResponse' }),
)

export type MergedMenuResponse = v.InferOutput<typeof MergedMenuResponseSchema>

export const MissingItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      itemReference: v.pipe(
        v.nullable(v.string()),
        v.description('Product reference of missing item'),
      ),
      name: v.pipe(v.nullable(v.string()), v.description('Name of the missing item')),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items missing'),
      ),
      refundAmount: v.pipe(v.number(), v.description('Total cost of missing item')),
    }),
  ),
  v.metadata({ ref: 'MissingItem' }),
)

export type MissingItem = v.InferOutput<typeof MissingItemSchema>

export const MissingItemClaimStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['Unknown', 'Pending', 'Viewed', 'RefundAccepted', 'RefundRefused']),
    v.description('Status of missing item claim'),
  ),
  v.metadata({ ref: 'MissingItemClaimStatus' }),
)

export type MissingItemClaimStatus = v.InferOutput<typeof MissingItemClaimStatusSchema>

export const MissingItemClaimSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.nullable(v.string()), v.description('Id of the missing item claim')),
      missingItems: v.pipe(
        v.nullable(v.array(MissingItemSchema)),
        v.description('Items that are missing'),
      ),
      refundRefusedReasonCode: v.pipe(
        v.nullable(v.string()),
        v.description('Reason for refusing if status is refused'),
      ),
      status: v.pipe(
        MissingItemClaimStatusSchema,
        v.description('Current status of the missing item claim'),
      ),
      totalAmount: v.pipe(v.number(), v.description('Total cost of the claim')),
      totalNumberItems: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total quantity of items in the claim'),
      ),
    }),
  ),
  v.metadata({ ref: 'MissingItemClaim' }),
)

export type MissingItemClaim = v.InferOutput<typeof MissingItemClaimSchema>

export const NotFoundMarketingResponseSchema = v.pipe(
  v.pipe(
    MarketingErrorResponseSchema,
    v.description('404 Not Found Returned'),
    v.metadata({
      examples: [
        {
          errors: [{ description: 'Campaign Not found', errorCode: '404' }],
          faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
          message: 'The requested resource could not found.',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'NotFoundMarketingResponse' }),
)

export type NotFoundMarketingResponse = v.InferOutput<typeof NotFoundMarketingResponseSchema>

export const NutritionalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alcohol: v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(v.string(), v.description('Unit of the item')),
              value: v.pipe(v.nullable(v.number()), v.description('Value of the item')),
            }),
          ),
          v.description('Alcohol by volume value for product'),
        ),
        caffeine: v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(v.string(), v.description('Unit of the item')),
              value: v.pipe(v.nullable(v.number()), v.description('Value of the item')),
            }),
          ),
          v.description('Caffeine milligram value for product'),
        ),
        calories: v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(v.string(), v.description('Unit of the item')),
              value: v.pipe(v.nullable(v.number()), v.description('Value of the item')),
            }),
          ),
          v.description('Calories value for product'),
        ),
        carbohydrate: v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(v.string(), v.description('Unit of the item')),
              value: v.pipe(v.nullable(v.number()), v.description('Value of the item')),
            }),
          ),
          v.description('Carbohydrate value for product'),
        ),
        energy: v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(v.string(), v.description('Unit of the item')),
              value: v.pipe(v.nullable(v.number()), v.description('Value of the item')),
            }),
          ),
          v.description('Energy value for product'),
        ),
        fat: v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(v.string(), v.description('Unit of the item')),
              value: v.pipe(v.nullable(v.number()), v.description('Value of the item')),
            }),
          ),
          v.description('Fat value for product'),
        ),
        fattyAcidTotal: v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(v.string(), v.description('Unit of the item')),
              value: v.pipe(v.nullable(v.number()), v.description('Value of the item')),
            }),
          ),
          v.description('Fatty Acid value for product'),
        ),
        protein: v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(v.string(), v.description('Unit of the item')),
              value: v.pipe(v.nullable(v.number()), v.description('Value of the item')),
            }),
          ),
          v.description('Protein value for product'),
        ),
        salt: v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(v.string(), v.description('Unit of the item')),
              value: v.pipe(v.nullable(v.number()), v.description('Value of the item')),
            }),
          ),
          v.description('Salt value for product'),
        ),
        sodium: v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(v.string(), v.description('Unit of the item')),
              value: v.pipe(v.nullable(v.number()), v.description('Value of the item')),
            }),
          ),
          v.description('Sodium value for product'),
        ),
        sugar: v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(v.string(), v.description('Unit of the item')),
              value: v.pipe(v.nullable(v.number()), v.description('Value of the item')),
            }),
          ),
          v.description('Sugar value for product'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'Nutritional' }),
)

export type Nutritional = v.InferOutput<typeof NutritionalSchema>

export const PartnerConsumerSegmentSchema = v.pipe(
  v.picklist(['All', 'NewToRestaurant']),
  v.metadata({ ref: 'PartnerConsumerSegment' }),
)

export type PartnerConsumerSegment = v.InferOutput<typeof PartnerConsumerSegmentSchema>

export const PartnerOfferTypeSchema = v.pipe(
  v.picklist(['Percent', 'FreeItem', 'Bogof', 'StampCard']),
  v.metadata({ ref: 'PartnerOfferType' }),
)

export type PartnerOfferType = v.InferOutput<typeof PartnerOfferTypeSchema>

export const OfferSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        campaignId: v.pipe(v.nullable(v.string()), v.description('Campaign id')),
        consumerSegment: v.pipe(
          PartnerConsumerSegmentSchema,
          v.description('Consumer Segment to which offer applies'),
        ),
        dayOfWeek: v.pipe(
          v.picklist([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
          ]),
          v.description('Day of week to run the offer'),
        ),
        discountAmount: v.pipe(v.number(), v.description('Amount of the discount')),
        endTime: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
              ),
            ),
          ),
          v.description('Timestamp when offer ends during the day'),
        ),
        freeProducts: v.pipe(
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('The unique identifier of the product.')),
                  modifiers: v.pipe(
                    v.nullable(
                      v.array(
                        v.partial(
                          v.object({
                            modifierId: v.pipe(
                              v.string(),
                              v.description('The unique identifier of the modifier.'),
                            ),
                            quantity: v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description('The required quantity of the modifier.'),
                            ),
                          }),
                        ),
                      ),
                    ),
                    v.description('The collection of preselected modifiers for the item.'),
                  ),
                }),
              ),
            ),
          ),
          v.description('The product that gets 100% discount applied'),
        ),
        id: v.pipe(v.string(), v.description('Internal id of the offer')),
        offerDescription: v.pipe(
          v.nullable(v.string()),
          v.description('The description of the offer.'),
        ),
        offerType: v.pipe(PartnerOfferTypeSchema, v.description('Type of the offer')),
        qualifyingProductIds: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'One of those products needed to be included in the collection of products to make offer applicable',
          ),
        ),
        qualifyingValue: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                currency: v.pipe(v.string(), v.description('Currency code in ISO 4217 format')),
                value: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Smallest unit of local currency'),
                ),
              }),
            ),
          ),
          v.description('Minimum qualifying value for offer to be applied'),
        ),
        startTime: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
              ),
            ),
          ),
          v.description('Timestamp when offer starts during the day'),
        ),
        validFrom: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date when offer starts'),
        ),
        validTo: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date when offer ends'),
        ),
      }),
    ),
    v.description('The object representing offer entry'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'Offer' }),
)

export type Offer = v.InferOutput<typeof OfferSchema>

export const OfferCampaignSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        active: v.pipe(
          v.boolean(),
          v.description('Calculated, is the campaign enabled and within start and end date'),
          v.metadata({ readOnly: true }),
        ),
        daysOfWeek: v.pipe(
          v.pipe(
            v.array(
              v.picklist([
                'Sunday',
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Days of week to run the campaign'),
        ),
        discountAmount: v.pipe(v.number(), v.description('Amount of the discount')),
        enabled: v.pipe(
          v.boolean(),
          v.description('Is the offer campaign allowed to be active'),
          v.metadata({ readOnly: false }),
        ),
        end: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date when offer campaign ends'),
          v.metadata({ readOnly: false }),
        ),
        id: v.pipe(v.string(), v.description('Internal id of the offer campaign')),
        qualifyingValue: v.pipe(
          v.partial(
            v.object({
              currency: v.pipe(v.string(), v.description('Currency code in ISO 4217 format')),
              value: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Smallest unit of local currency'),
              ),
            }),
          ),
          v.description('qualifying value for a given offer template'),
        ),
        start: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date when offer campaign starts'),
          v.metadata({ readOnly: false }),
        ),
        subscribed: v.pipe(
          v.boolean(),
          v.description('Is restaurant subscribed to this campaign'),
          v.metadata({ readOnly: true }),
        ),
        type: v.pipe(
          v.picklist(['CheekyCampaign', 'DonationCampaign', 'FastMovingGoodsCampaign']),
          v.description('Type of the offer campaign'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'OfferCampaign' }),
)

export type OfferCampaign = v.InferOutput<typeof OfferCampaignSchema>

export const OfferTemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        consumerSegment: v.pipe(
          PartnerConsumerSegmentSchema,
          v.description('Consumer Segment that offer applies'),
        ),
        discountValue: v.pipe(v.number(), v.description('Amount of the discount')),
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Internal id of the offer template'),
        ),
        maxQualifyingValue: v.pipe(
          v.partial(
            v.object({
              currency: v.pipe(v.string(), v.description('Currency code in ISO 4217 format')),
              value: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Smallest unit of local currency'),
              ),
            }),
          ),
          v.description('Maximum qualifying value for a given offer template'),
        ),
        offerType: v.pipe(PartnerOfferTypeSchema, v.description('Type of the offer')),
      }),
    ),
    v.metadata({
      examples: [
        {
          consumerSegment: 'All',
          discountValue: 15,
          id: 333,
          maxQualifyingValue: { currency: 'GBP', value: 5000 },
          offerType: 'Percent',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'OfferTemplate' }),
)

export type OfferTemplate = v.InferOutput<typeof OfferTemplateSchema>

export const OfflineItemsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        modifierIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(25)),
          v.description('Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.'),
        ),
        nextAvailableAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time when items will be brought back online (ISO-8601 Date Time UTC).'),
        ),
        variationIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(25)),
          v.description('Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          modifierIds: ['777', '888', '999'],
          nextAvailableAt: '2021-01-01T05:00:00.0000000Z',
          variationIds: ['111', '222', '333'],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'OfflineItemsRequest' }),
)

export type OfflineItemsRequest = v.InferOutput<typeof OfflineItemsRequestSchema>

export const OrderpadOfflineProductSchema = v.pipe(
  v.partial(
    v.strictObject({
      createdBy: v.pipe(
        v.nullable(v.string()),
        v.description('Application which requested operation e.g. Orderpad, RestaurantApp'),
      ),
      createdOn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date and time in ISO 8601 format taken offline'),
      ),
      nextAvailableAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Date and time in ISO 8601 format when item will be brought back online'),
      ),
      productId: v.pipe(v.nullable(v.string()), v.description('The id of the menu item')),
      restaurantId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Id of the restaurant'),
      ),
    }),
  ),
  v.metadata({ ref: 'OrderpadOfflineProduct' }),
)

export type OrderpadOfflineProduct = v.InferOutput<typeof OrderpadOfflineProductSchema>

export const OfflineProductsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      offlineProducts: v.pipe(
        v.nullable(v.array(OrderpadOfflineProductSchema)),
        v.description('Array of men items which are offline currently'),
      ),
    }),
  ),
  v.metadata({ ref: 'OfflineProductsResponse' }),
)

export type OfflineProductsResponse = v.InferOutput<typeof OfflineProductsResponseSchema>

export const OfflineRestaurantsRequestModelSchema = v.pipe(
  v.pipe(
    v.strictObject({
      allowRestaurantOverride: v.pipe(
        v.boolean(),
        v.description(
          'Whether a restaurant should be allowed to delete this event, regardless of who raised it.',
        ),
      ),
      category: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A free text category used to group multiple events. This field is not intended to be used by clients.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Either a timespan in the HH:mm format or `untilTomorrow` (this will be the next day at 4:30 am +/- 10 minutes local time). Note if both duration and `endDate` are specified duration takes precedence.',
          ),
        ),
      ),
      endDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.minCodePoints(1),
            ),
          ),
          v.description('ISO 8601 format of the end datetime of the offline event.'),
        ),
      ),
      legacyTempOfflineType: v.optional(LegacyTempOfflineStatusSchema),
      name: v.pipe(v.string(), v.description('Name of the offline event to be created.')),
      reason: v.pipe(v.string(), v.description('The reason for creating the offline event.')),
      restaurantIds: v.pipe(
        v.string(),
        v.description(
          'A comma separated list of the IDs of the restaurants to include in the offline event. No limit to the number accepted by the endpoint, but unexpected behaviour mat occur at more than 500 IDs.',
        ),
      ),
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('ISO 8601 format of the start datetime of the offline event.'),
      ),
    }),
    v.metadata({
      examples: [
        {
          allowRestaurantOverride: true,
          duration: '1:00:00',
          name: 'Out of Chicken',
          reason: 'No more chicken in stock.',
          restaurantIds: '12345',
          startDate: '2020-01-16T09:00:00Z',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'OfflineRestaurantsRequestModel' }),
)

export type OfflineRestaurantsRequestModel = v.InferOutput<
  typeof OfflineRestaurantsRequestModelSchema
>

export const OnlineItemsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        modifierIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(25)),
          v.description('Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.'),
        ),
        variationIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(25)),
          v.description('Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.'),
        ),
      }),
    ),
    v.metadata({
      examples: [{ modifierIds: ['777', '888', '999'], variationIds: ['111', '222', '333'] }],
    }),
  ),
  v.metadata({ ref: 'OnlineItemsRequest' }),
)

export type OnlineItemsRequest = v.InferOutput<typeof OnlineItemsRequestSchema>

export const OptimizelyDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      cdnUrl: v.pipe(v.nullable(v.string()), v.description('Location of the Optimizely data file')),
      dataFileRevision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the Optimizely revision'),
      ),
    }),
  ),
  v.metadata({ ref: 'OptimizelyData' }),
)

export type OptimizelyData = v.InferOutput<typeof OptimizelyDataSchema>

export const OrderGeoPositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latitude: v.pipe(
          v.number(),
          v.description("The latitude value of the customer's Geoposition."),
        ),
        longitude: v.pipe(
          v.number(),
          v.description("The longitude value of the customer's Geoposition."),
        ),
      }),
    ),
    v.description('Geoposition object containing latitude and longitude values.'),
  ),
  v.metadata({ ref: 'OrderGeoPosition' }),
)

export type OrderGeoPosition = v.InferOutput<typeof OrderGeoPositionSchema>

export const OrderAddressSuccessResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.array(v.string()),
          v.description("An array of strings containing lines of the customer's order address."),
        ),
        city: v.pipe(
          v.string(),
          v.description("String value containing the city name of the customer's order address."),
        ),
        email: v.pipe(v.string(), v.description("The customer's email address.")),
        geoPosition: v.pipe(
          v.nullable(OrderGeoPositionSchema),
          v.description(
            "Geoposition object containing latitude and longitude values for the customer's order address",
          ),
        ),
        name: v.pipe(v.string(), v.description("The customer's name.")),
        phoneNumber: v.pipe(v.string(), v.description("The customer's phone number.")),
        polygonName: v.pipe(
          v.string(),
          v.description(
            "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
          ),
        ),
        postCode: v.pipe(
          v.string(),
          v.description("String value containing the postcode of the customer's order address."),
        ),
        serviceType: v.pipe(
          v.picklist(['delivery', 'collection']),
          v.description('Service Type associated with the order details.'),
        ),
      }),
    ),
    v.description('The response object after successfully updating an order address.'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'OrderAddressSuccessResponse' }),
)

export type OrderAddressSuccessResponse = v.InferOutput<typeof OrderAddressSuccessResponseSchema>

export const OrderEligibleForRestaurantCompensationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IsEligible: v.pipe(
          v.boolean(),
          v.description('Flag that informs if the cancelled order is eligible for compensation'),
        ),
        OrderId: v.pipe(v.string(), v.description('Id for the order')),
      }),
    ),
    v.metadata({
      examples: [{ IsEligible: true, OrderId: 'c9639af6-04a3-4376-bb4b-5e95cc8b80eb' }],
    }),
  ),
  v.metadata({ ref: 'OrderEligibleForRestaurantCompensation' }),
)

export type OrderEligibleForRestaurantCompensation = v.InferOutput<
  typeof OrderEligibleForRestaurantCompensationSchema
>

export const OrderHistoryItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      detail: v.pipe(
        v.nullable(v.string()),
        v.description('Additional information about status update'),
      ),
      occurredAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 Date/Time of status update'),
      ),
      orderState: v.pipe(ClientOrderStateSchema, v.description('State order was set to')),
      updatedBy: v.pipe(v.nullable(v.string()), v.description('User who made the status update')),
    }),
  ),
  v.metadata({ ref: 'OrderHistoryItem' }),
)

export type OrderHistoryItem = v.InferOutput<typeof OrderHistoryItemSchema>

export const OrderItemAccessorySchema = v.pipe(
  v.partial(
    v.strictObject({
      accessoryName: v.pipe(v.nullable(v.string()), v.description('Name of the accessory')),
      groupId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Group id of the accessory'),
      ),
      id: v.pipe(v.nullable(v.string()), v.description('Id of the accessory')),
      itemReference: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Item reference uniquely identifying a product on the menu but not basket instance of a product',
        ),
      ),
      name: v.pipe(v.nullable(v.string()), v.description('Name of the accessory')),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Quantity of accessories'),
      ),
      totalPrice: v.pipe(v.number(), v.description('Total price of the accessory')),
    }),
  ),
  v.metadata({ ref: 'OrderItemAccessory' }),
)

export type OrderItemAccessory = v.InferOutput<typeof OrderItemAccessorySchema>

type OrderItemType = {
  basketIds?: (string[] | null) | undefined
  comment?: (string | null) | undefined
  id?: (string | null) | undefined
  itemReference?: (string | null) | undefined
  menuIdentifier?: (string | null) | undefined
  menuNumber?: (string | null) | undefined
  name?: (string | null) | undefined
  orderItemAccessories?: (v.InferOutput<typeof OrderItemAccessorySchema>[] | null) | undefined
  orderItems?: (OrderItemType[] | null) | undefined
  productCategory?: (string | null) | undefined
  productTypeId?: number | undefined
  quantity?: number | undefined
  totalPrice?: number | undefined
}

export const OrderItemSchema: v.GenericSchema<OrderItemType> = v.pipe(
  v.partial(
    v.strictObject({
      basketIds: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          "Array of basket id's that make up the item. Can be multiple due to Zeus' grouping of items",
        ),
      ),
      comment: v.pipe(v.nullable(v.string()), v.description('Additional comments')),
      id: v.pipe(v.nullable(v.string()), v.description('Basket Id of the order item')),
      itemReference: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Item reference uniquely identifying a product on the menu but not basket instance of a product',
        ),
      ),
      menuIdentifier: v.pipe(v.nullable(v.string()), v.description('Just Eat menu identifier')),
      menuNumber: v.pipe(v.nullable(v.string()), v.description('Just Eat menu number')),
      name: v.pipe(v.nullable(v.string()), v.description('Name of the item')),
      orderItemAccessories: v.pipe(
        v.nullable(v.array(OrderItemAccessorySchema)),
        v.description('Array of accessories for this item'),
      ),
      orderItems: v.pipe(
        v.nullable(v.array(v.lazy(() => OrderItemSchema))),
        v.description('Array of sub items for this item'),
      ),
      productCategory: v.pipe(v.nullable(v.string()), v.description('Just Eat product category')),
      productTypeId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Just Eat product type id'),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Quantity of the item'),
      ),
      totalPrice: v.pipe(v.number(), v.description('Total price of this item')),
    }),
  ),
  v.metadata({ ref: 'OrderItem' }),
)

export type OrderItem = v.InferOutput<typeof OrderItemSchema>

export const OrderNumberValiditySchema = v.pipe(
  v.partial(
    v.strictObject({
      ComparisonOperator: v.pipe(
        v.nullable(v.string()),
        v.description('The comparison operator (e.g. >, <, ==)'),
      ),
      NumberOfOrders: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of orders for the comparison'),
      ),
    }),
  ),
  v.metadata({ ref: 'OrderNumberValidity' }),
)

export type OrderNumberValidity = v.InferOutput<typeof OrderNumberValiditySchema>

export const OrderTypeSchema = v.pipe(
  v.pipe(v.picklist(['Collection', 'Delivery', 'Unknown']), v.description('Type of order')),
  v.metadata({ ref: 'OrderType' }),
)

export type OrderType = v.InferOutput<typeof OrderTypeSchema>

export const PaymentInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountCreditAmount: v.pipe(
        v.number(),
        v.description('Total amount paid for with account credit'),
      ),
      cardAmount: v.pipe(v.number(), v.description('Amount paid by card')),
      cardFee: v.pipe(v.number(), v.description('Card fee for the order')),
      cardNumberLast4Digits: v.pipe(
        v.nullable(v.string()),
        v.description('Last 4 digits of the payment card'),
      ),
      currency: v.pipe(
        v.nullable(v.string()),
        v.description('Name of the currency used for the order'),
      ),
      deliveryCharge: v.pipe(v.number(), v.description('Amount of cost that comes from delivery')),
      discount: v.pipe(v.number(), v.description('Total amount of discount')),
      discountSource: v.pipe(
        v.nullable(v.string()),
        v.description('Source of discount (i.e. Just Eat or restaurant funded)'),
      ),
      feeText: v.pipe(
        v.nullable(v.string()),
        v.description('Type of fee (`spanner`, `card`, `servicecharge`)'),
      ),
      isCashPayment: v.pipe(v.boolean(), v.description('Is it a cash order')),
      leftToPay: v.pipe(
        v.number(),
        v.description(
          'Amount left for customer to pay in cash after all vouchers and discounts removed from total',
        ),
      ),
      taxes: v.pipe(
        v.nullable(v.record(v.string(), v.number())),
        v.description('Tax information for the order'),
      ),
      totalPrice: v.pipe(v.number(), v.description('Total price of the order')),
      voucherAmount: v.pipe(v.number(), v.description('Total amount paid for with a voucher')),
    }),
  ),
  v.metadata({ ref: 'PaymentInfo' }),
)

export type PaymentInfo = v.InferOutput<typeof PaymentInfoSchema>

export const RestaurantInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      addressCity: v.pipe(v.nullable(v.string()), v.description('Restaurant address city')),
      addressLine1: v.pipe(v.nullable(v.string()), v.description('Restaurant address line 1')),
      geoLocation: v.pipe(
        v.nullable(v.union([GeoLocationSchema])),
        v.description('Restaurant geolocation'),
      ),
      name: v.pipe(v.nullable(v.string()), v.description('Restaurant name')),
      phoneNumber: v.pipe(v.nullable(v.string()), v.description('Restaurant phone number')),
      postalCode: v.pipe(v.nullable(v.string()), v.description('Restaurant name')),
      vatRegistrationNumber: v.pipe(
        v.nullable(v.string()),
        v.description('Restaurant VAT registration number'),
      ),
      website: v.pipe(v.nullable(v.string()), v.description('Restaurant website')),
    }),
  ),
  v.metadata({ ref: 'RestaurantInfo' }),
)

export type RestaurantInfo = v.InferOutput<typeof RestaurantInfoSchema>

export const PartnerInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      friendlyOrderReference: v.pipe(
        v.nullable(v.string()),
        v.description('Friendly order reference'),
      ),
      orderReference: v.pipe(
        v.nullable(v.string()),
        v.description('Reference that partner uses to identify the order'),
      ),
      partnerId: v.pipe(v.nullable(v.string()), v.description('Partner id of the source')),
      partnerName: v.pipe(v.nullable(v.string()), v.description('Partner name of the source')),
      source: v.pipe(
        v.nullable(v.string()),
        v.description('Where did the order originate (Just Eat, third party etc.)'),
      ),
    }),
  ),
  v.metadata({ ref: 'PartnerInfo' }),
)

export type PartnerInfo = v.InferOutput<typeof PartnerInfoSchema>

export const OrderPadClientOrderSchema = v.pipe(
  v.partial(
    v.strictObject({
      acceptedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 Date/Time order was accepted by the restaurant'),
      ),
      acceptedFor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 Date/Time time due at the point of acceptance'),
      ),
      addressLines: v.pipe(v.nullable(v.array(v.string())), v.description('Customer address')),
      asSoonAsPossible: v.pipe(v.boolean(), v.description('Will be false if order was a preorder')),
      attemptedDeliveryQuery: v.pipe(
        v.nullable(AttemptedDeliveryQuerySchema),
        v.description('Details of any attempted delivery query attached to the order'),
      ),
      badItemClaims: v.pipe(
        v.nullable(v.array(BadItemClaimSchema)),
        v.description('A list of bad item claims attached to the order'),
      ),
      cancellationInfo: v.pipe(
        v.nullable(CancellationInfoSchema),
        v.description('Details of any cancellation attached to the order'),
      ),
      cancelledAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 Date/Time order was cancelled'),
      ),
      city: v.pipe(v.nullable(v.string()), v.description('Customer city')),
      customerId: v.pipe(v.nullable(v.string()), v.description('Platform customer id')),
      customerNote: v.pipe(v.nullable(v.string()), v.description('Customer added notes')),
      deliveredAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO 8601 Date/Time order was delivered'),
      ),
      deliveryDriverInfo: v.pipe(
        v.nullable(DeliveryDriverInfoSchema),
        v.description('Delivery driver information'),
      ),
      deliveryDriverUsername: v.pipe(
        v.nullable(v.string()),
        v.description('Delivery drivers user name (usually their phone number)'),
      ),
      deliveryNote: v.pipe(v.nullable(v.string()), v.description('Delivery specific notes')),
      eposState: v.pipe(
        EposStateSchema,
        v.description('Current state of sending the order to the restaurants EPOS system'),
      ),
      estimatedDeliveryTimeInSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('How long until order will be delivered in seconds (RDS only)'),
      ),
      estimatedHandoverTimeInSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'How long until order needs to be handed over to driver in seconds (RDS only)',
        ),
      ),
      externalCustomerId: v.pipe(
        v.nullable(v.string()),
        v.description('Customer id restaurants can use to identify customer'),
      ),
      id: v.pipe(v.nullable(v.string()), v.description('Id used to identify the order in Zeus')),
      isPreorder: v.pipe(v.boolean(), v.description('Whether order is a preorder')),
      isRdsOrder: v.pipe(
        v.boolean(),
        v.description('Will be true if delivery is being arranged by Just Eat'),
      ),
      lateOrderCompensationQuery: v.pipe(
        v.nullable(LateOrderCompensationQuerySchema),
        v.description('Details of any late order compensation query attached to the order'),
      ),
      lateOrderInfo: v.pipe(
        v.nullable(LateOrderInfoSchema),
        v.description('Details of any late order query attached to the order'),
      ),
      location: v.pipe(
        v.nullable(GeoLocationSchema),
        v.description('Geo location of the customers address'),
      ),
      missingItemClaims: v.pipe(
        v.nullable(v.array(MissingItemClaimSchema)),
        v.description('A list of missing item claims attached to the order'),
      ),
      modernId: v.pipe(v.nullable(v.string()), v.description('Just Eat modern order id')),
      name: v.pipe(v.nullable(v.string()), v.description('Customer name')),
      notes: v.pipe(v.nullable(v.string()), v.description('General order notes')),
      orderHistory: v.pipe(
        v.nullable(v.array(OrderHistoryItemSchema)),
        v.description('Ordered history of status updates to the order and when they happened'),
      ),
      orderItems: v.pipe(
        v.nullable(v.array(OrderItemSchema)),
        v.description('A list of order items'),
      ),
      orderState: v.pipe(ClientOrderStateSchema, v.description('Current state of the order')),
      orderType: v.pipe(OrderTypeSchema, v.description('Type of order (collection or delivery)')),
      paymentInfo: v.pipe(
        v.nullable(PaymentInfoSchema),
        v.description('Payment details for the order'),
      ),
      phone: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Customer phone number (will be phone masking number in markets when enabled)',
        ),
      ),
      phoneMaskingCode: v.pipe(
        v.nullable(v.string()),
        v.description('Code to use when calling customer phone masking number about this order'),
      ),
      postcode: v.pipe(v.nullable(v.string()), v.description('Customer postcode')),
      preferredTimeDue: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Current agreed delivery time of the order'),
      ),
      prepareOrderFor: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO 8601 Date/Time when order should be prepared for'),
      ),
      previousOrders: v.pipe(
        v.nullable(v.string()),
        v.description('Number of previous Just Eat orders by the customer'),
      ),
      previousOrdersToRestaurant: v.pipe(
        v.nullable(v.string()),
        v.description('Number of previous orders by the customer to this restaurant'),
      ),
      rdsPickupTime: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO 8601 Date/Time when order will be picked up by RDS partner'),
      ),
      receivedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 Date/Time order was paid'),
      ),
      restaurantId: v.pipe(v.nullable(v.string()), v.description('Restaurant Id of the order')),
      restaurantInformation: v.pipe(
        v.nullable(RestaurantInfoSchema),
        v.description('Restaurant information for the order'),
      ),
      sourcePartner: v.pipe(
        v.nullable(PartnerInfoSchema),
        v.description('Information about the source of the order (Just Eat, Third Party etc.)'),
      ),
      startOrderPreparationAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO 8601 Date/Time for restaurant to start preparing the order'),
      ),
      timeDue: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Current agreed delivery time of the order'),
      ),
      withDriverAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO 8601 Date/Time order was handed over to driver'),
      ),
    }),
  ),
  v.metadata({ ref: 'OrderPadClientOrder' }),
)

export type OrderPadClientOrder = v.InferOutput<typeof OrderPadClientOrderSchema>

export const OrderStateChangeSchema = v.pipe(
  v.strictObject({
    newState: v.pipe(ClientOrderStateSchema, v.description('New order state')),
    timeAcceptedFor: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('If accepting order what date time (with offset) are you accepting it for'),
      ),
    ),
  }),
  v.metadata({ ref: 'OrderStateChange' }),
)

export type OrderStateChange = v.InferOutput<typeof OrderStateChangeSchema>

export const OrderTimeSuccessResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        asap: v.pipe(
          v.boolean(),
          v.description(
            'True if the user has selected as soon as possible on the order, else false',
          ),
        ),
        dateTime: v.pipe(
          v.string(),
          v.description('The time the customer has requested their order for.'),
        ),
        orderable: v.pipe(
          v.boolean(),
          v.description('Boolean value indicating whether the current basket is orderable.'),
        ),
        utcOrderTime: v.pipe(
          v.string(),
          v.description('The time (in UTC) the customer has requested their order for'),
        ),
      }),
    ),
    v.description('The response object for successful updates to order time.'),
    v.metadata({
      examples: [
        {
          asap: true,
          dateTime: '2020-02-05T16:26:30+0000',
          orderable: true,
          utcOrderTime: '2020-02-05T16:26:30+0000',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'OrderTimeSuccessResponse' }),
)

export type OrderTimeSuccessResponse = v.InferOutput<typeof OrderTimeSuccessResponseSchema>

export const OrderpadMenuItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.nullable(v.string()), v.description('The id of the menu item')),
      isOutOfStock: v.pipe(v.boolean(), v.description('Is this menu item out of stock')),
      name: v.pipe(v.nullable(v.string()), v.description('Name of the menu item')),
    }),
  ),
  v.metadata({ ref: 'OrderpadMenuItem' }),
)

export type OrderpadMenuItem = v.InferOutput<typeof OrderpadMenuItemSchema>

export const OrderpadSetupTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Unknown', 'SignUp', 'Upgrade', 'Swap']),
    v.description('Type of order pad set up'),
  ),
  v.metadata({ ref: 'OrderpadSetupType' }),
)

export type OrderpadSetupType = v.InferOutput<typeof OrderpadSetupTypeSchema>

export const OrdersDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      unreceivedOrders: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of all changed orders for a restaurant'),
      ),
    }),
  ),
  v.metadata({ ref: 'OrdersData' }),
)

export type OrdersData = v.InferOutput<typeof OrdersDataSchema>

export const PagedAfterOnlyCursorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        paging: v.pipe(
          v.partial(
            v.object({
              cursors: v.pipe(
                v.partial(
                  v.object({
                    after: v.pipe(
                      v.string(),
                      v.description(
                        'Cursor parameter to use in the next request to the resource to fetch the next page of data.',
                      ),
                    ),
                  }),
                ),
                v.description('Consists of cursors markers used in forward only pagination.'),
              ),
            }),
          ),
          v.description('Consists of pagination information.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } } }] }),
  ),
  v.metadata({ ref: 'PagedAfterOnlyCursorResponse' }),
)

export type PagedAfterOnlyCursorResponse = v.InferOutput<typeof PagedAfterOnlyCursorResponseSchema>

export const PagedAvailabilitiesResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      PagedAfterOnlyCursorResponseSchema,
      v.partial(
        v.object({
          availabilities: v.pipe(
            v.array(AvailabilitySchema),
            v.description("List of availabilities for a given restaurant's menu."),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'PagedAvailabilitiesResponse' }),
)

export type PagedAvailabilitiesResponse = v.InferOutput<typeof PagedAvailabilitiesResponseSchema>

export const PagedCategoriesResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      PagedAfterOnlyCursorResponseSchema,
      v.partial(
        v.object({
          categories: v.pipe(
            v.array(CategoryBaseSchema),
            v.description("List of categories for a given restaurant's menu."),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
        {
          categories: [
            { description: 'Sumptuous starters', id: '3', name: 'Starters' },
            { description: 'Magnificent mains', id: '4', name: 'Mains' },
          ],
          paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PagedCategoriesResponse' }),
)

export type PagedCategoriesResponse = v.InferOutput<typeof PagedCategoriesResponseSchema>

export const PagedCategoryItemsResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      PagedAfterOnlyCursorResponseSchema,
      v.partial(
        v.object({
          itemIds: v.pipe(
            v.array(v.string()),
            v.description('List of item IDs which are assigned to the specified category'),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
        {
          itemIds: ['65143901', '65143902', '65143903', '65143904', '65143905'],
          paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PagedCategoryItemsResponse' }),
)

export type PagedCategoryItemsResponse = v.InferOutput<typeof PagedCategoryItemsResponseSchema>

export const PagedDealItemVariationResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      PagedAfterOnlyCursorResponseSchema,
      v.partial(
        v.object({
          dealItemVariations: v.pipe(
            v.array(DealItemVariationSchema),
            v.description('List of deal item variations which form the specified deal group'),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
        {
          dealItemVariations: [
            { additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 },
            { additionPrice: 100, dealItemVariationId: '8548153', maxChoices: 2, minChoices: 1 },
          ],
          paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PagedDealItemVariationResponse' }),
)

export type PagedDealItemVariationResponse = v.InferOutput<
  typeof PagedDealItemVariationResponseSchema
>

export const StorageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        stgInstruction: v.pipe(v.nullable(v.string()), v.description('Storage/Usage instructions')),
      }),
    ),
    v.metadata({ examples: [{ stgInstruction: 'Example' }] }),
  ),
  v.metadata({ ref: 'Storage' }),
)

export type Storage = v.InferOutput<typeof StorageSchema>

export const ProductFoodSafetySchema = v.pipe(
  v.partial(
    v.strictObject({
      additives: v.pipe(
        v.pipe(v.array(AdditiveSchema), v.minLength(0), v.maxLength(26)),
        v.description('List of additives'),
      ),
      allergens: v.pipe(
        v.pipe(v.array(AllergenSchema), v.minLength(0), v.maxLength(29)),
        v.description('List of allergens'),
      ),
      id: v.pipe(v.string(), v.description('Encrypted Product/Addon Id')),
      ingredients: v.pipe(
        v.pipe(v.array(IngredientsSchema), v.minLength(0), v.maxLength(80)),
        v.description('List of ingredients'),
      ),
      manufacturer: v.pipe(ManufacturerSchema, v.description('Object for manufacturer data')),
      nutritional: v.pipe(NutritionalSchema, v.description('Object for nutritional data')),
      storage: v.pipe(StorageSchema, v.description('Object for storage data')),
      type: v.pipe(v.string(), v.description('Product or Addon')),
    }),
  ),
  v.metadata({ ref: 'ProductFoodSafety' }),
)

export type ProductFoodSafety = v.InferOutput<typeof ProductFoodSafetySchema>

export const PagedFoodSafetyResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      PagedAfterOnlyCursorResponseSchema,
      v.partial(
        v.object({
          data: v.pipe(
            v.pipe(v.array(ProductFoodSafetySchema), v.minLength(0), v.maxLength(500)),
            v.description('List of Products with food safety data.'),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'PagedFoodSafetyResponse' }),
)

export type PagedFoodSafetyResponse = v.InferOutput<typeof PagedFoodSafetyResponseSchema>

export const PagedMenuDealGroupsResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      PagedAfterOnlyCursorResponseSchema,
      v.partial(
        v.object({
          dealGroups: v.pipe(
            v.array(MenuDealGroupBaseSchema),
            v.description(
              "List of deal groups for the given menu item on the given restaurant's menu",
            ),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
        {
          dealGroups: [
            { id: '23435309-1', name: 'Choose your base', numberOfChoices: 1 },
            { id: '23435309-2', name: 'Choose your halves', numberOfChoices: 2 },
          ],
          paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PagedMenuDealGroupsResponse' }),
)

export type PagedMenuDealGroupsResponse = v.InferOutput<typeof PagedMenuDealGroupsResponseSchema>

export const PagedMenuItemsResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      PagedAfterOnlyCursorResponseSchema,
      v.partial(
        v.object({
          items: v.pipe(
            v.array(MenuItemBaseSchema),
            v.description("List of menu items for a given restaurant's menu."),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'PagedMenuItemsResponse' }),
)

export type PagedMenuItemsResponse = v.InferOutput<typeof PagedMenuItemsResponseSchema>

export const PagedMenuModifierGroupsResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      PagedAfterOnlyCursorResponseSchema,
      v.partial(
        v.object({
          modifierGroups: v.pipe(
            v.array(MenuModifierGroupSchema),
            v.description(
              "List of modifier groups for the given menu item on the given restaurant's menu",
            ),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'PagedMenuModifierGroupsResponse' }),
)

export type PagedMenuModifierGroupsResponse = v.InferOutput<
  typeof PagedMenuModifierGroupsResponseSchema
>

export const PagedVariationsResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      PagedAfterOnlyCursorResponseSchema,
      v.partial(
        v.object({
          variations: v.pipe(
            v.array(VariationSchema),
            v.description(
              "List of variations for the given menu item on the given restaurant's menu",
            ),
          ),
        }),
      ),
    ]),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'PagedVariationsResponse' }),
)

export type PagedVariationsResponse = v.InferOutput<typeof PagedVariationsResponseSchema>

export const PasswordResetFlowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description("The consumer's email address.")),
        globalUserId: v.pipe(
          v.string(),
          v.description('Global identifier for consumer and tenant.'),
        ),
      }),
    ),
    v.metadata({
      examples: [{ email: 'example@just-eat.com', globalUserId: '8It2lEaJjG82nJtxO00Iab0CoF0=' }],
    }),
  ),
  v.metadata({ ref: 'PasswordResetFlowResponse' }),
)

export type PasswordResetFlowResponse = v.InferOutput<typeof PasswordResetFlowResponseSchema>

export const RequestRestaurantSchema = v.pipe(
  v.object({
    menuId: v.optional(v.pipe(v.string(), v.description("Id of the restaurant's menu"))),
    restaurantId: v.pipe(v.string(), v.description('Id of the restaurant')),
  }),
  v.metadata({ ref: 'RequestRestaurant' }),
)

export type RequestRestaurant = v.InferOutput<typeof RequestRestaurantSchema>

export const PredictiveSearchRequestSchema = v.pipe(
  v.pipe(
    v.object({
      location: v.optional(v.pipe(v.string(), v.description("User's location"))),
      restaurants: v.pipe(
        v.pipe(
          v.array(RequestRestaurantSchema),
          v.maxLength(2000),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Restaurants that can be included in the search'),
      ),
      searchTerm: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description("User's search term - at least one character required"),
      ),
    }),
    v.metadata({
      examples: [
        {
          location: 'BS1',
          restaurants: [{ restaurantId: '1234' }, { menuId: '678', restaurantId: '1235' }],
          searchTerm: 'Pizza',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PredictiveSearchRequest' }),
)

export type PredictiveSearchRequest = v.InferOutput<typeof PredictiveSearchRequestSchema>

export const PredictiveSearchResponseItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.picklist(['Restaurant', 'Cuisine', 'Dish']),
          v.description('Grouping to which term belongs'),
        ),
        suggestedTerm: v.pipe(v.string(), v.description('Suggested search term')),
      }),
    ),
    v.metadata({ examples: [{ category: 'Restaurant', suggestedTerm: 'Pizza Palace' }] }),
  ),
  v.metadata({ ref: 'PredictiveSearchResponseItem' }),
)

export type PredictiveSearchResponseItem = v.InferOutput<typeof PredictiveSearchResponseItemSchema>

export const PredictiveSearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        suggestions: v.pipe(
          v.pipe(v.array(PredictiveSearchResponseItemSchema), v.maxLength(10)),
          v.description('Ordered list of suggested term completions'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          suggestions: [
            { category: 'Restaurant', suggestedTerm: 'Pizza Palace' },
            { category: 'Cuisine', suggestedTerm: 'Pizza' },
            { category: 'Dish', suggestedTerm: 'Large Hawaiian' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PredictiveSearchResponse' }),
)

export type PredictiveSearchResponse = v.InferOutput<typeof PredictiveSearchResponseSchema>

export const ProductRecommendationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recommendations: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  confidence: v.pipe(
                    v.number(),
                    v.description(
                      'Gets or sets the confidence level of this recommendation (between 0 and 1).',
                    ),
                  ),
                  imageUrl: v.pipe(
                    v.string(),
                    v.description('The URL of the image, if available, to display with the view'),
                  ),
                  productId: v.pipe(
                    v.string(),
                    v.description('Gets or sets the id of the product that is being recommended.'),
                  ),
                }),
              ),
              v.description('Contains information for a single recommended product.'),
            ),
          ),
          v.description(
            'Gets or sets an array of products that are recommended for the source product.',
          ),
        ),
        renderWithView: v.pipe(
          v.string(),
          v.description(
            'Gets or sets the name of the UI component that the client should use to display the recommendations,\r\nwhich is taken from the experiment data for the user.',
          ),
        ),
        restaurantId: v.pipe(v.string(), v.description('Gets or sets the restaurant id')),
      }),
    ),
    v.description('Contains all recommendations for a product.'),
  ),
  v.metadata({ ref: 'ProductRecommendationsResponse' }),
)

export type ProductRecommendationsResponse = v.InferOutput<
  typeof ProductRecommendationsResponseSchema
>

export const ProductWithOfflineStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CategoryIds: v.pipe(
          v.array(v.string()),
          v.description('List of Category IDs this product belongs to.'),
        ),
        Description: v.pipe(v.string(), v.description('Product description.')),
        Id: v.pipe(v.string(), v.description('Product identifier.')),
        IsOffline: v.pipe(
          v.boolean(),
          v.description('True if this Product is not available to purchase.'),
        ),
        Name: v.pipe(v.string(), v.description('Product name.')),
        NextAvailableAt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Time when product will be brought back online.'),
        ),
        Price: v.pipe(
          v.partial(
            v.object({
              CurrencyCode: v.pipe(
                v.string(),
                v.description('The currency of this Price in ISO 4217 format.'),
              ),
              Value: v.pipe(
                v.number(),
                v.description('The value of this Price in the minor unit of the currency.'),
              ),
            }),
          ),
          v.description('The price of this Product.'),
        ),
      }),
    ),
    v.description('Product.'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ProductWithOfflineStatus' }),
)

export type ProductWithOfflineStatus = v.InferOutput<typeof ProductWithOfflineStatusSchema>

export const ProductsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Paging: v.pipe(
          v.partial(
            v.object({
              Cursors: v.pipe(
                v.partial(
                  v.object({
                    After: v.pipe(
                      v.string(),
                      v.description(
                        'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached.',
                      ),
                    ),
                  }),
                ),
                v.description('Consists of cursors markers used in pagination.'),
              ),
            }),
          ),
          v.description('Consists of pagination information.'),
        ),
        Products: v.pipe(
          v.array(ProductWithOfflineStatusSchema),
          v.description('List of products for a given restaurant.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ProductsResponse' }),
)

export type ProductsResponse = v.InferOutput<typeof ProductsResponseSchema>

export const PromotedPlacementActivePlacementSchema = v.pipe(
  v.pipe(
    v.looseObject({
      availableActions: v.optional(
        v.pipe(
          v.array(v.picklist(['adjustBudget', 'cancel', 'pause', 'resume', 'undoCancel'])),
          v.description('A list of the currently supported actions for this placement.'),
        ),
      ),
      deliveryArea: v.pipe(
        v.string(),
        v.description('The postcode or location that the placement applies to.'),
      ),
      placementId: v.pipe(v.string(), v.description('The unique identifier of the placement.')),
      purchaseDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The UTC date and time at which this placement was purchased.'),
      ),
      status: v.pipe(
        v.partial(
          v.object({
            budget: v.pipe(
              v.looseObject({
                code: v.pipe(
                  v.picklist(['budgetLow', 'budgetExhausted']),
                  v.description(
                    "The status code that describes this placement's current budget status.",
                  ),
                ),
              }),
              v.description('The budget status of this placement.'),
            ),
            contract: v.pipe(
              v.looseObject({
                cancellableAfterDate: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The UTC date and time after which this placement may be cancelled. Available if the status code is `inNonCancellablePeriod`.',
                    ),
                  ),
                ),
                code: v.pipe(
                  v.picklist(['inNonCancellablePeriod', 'cancelled']),
                  v.description("The status code that describes this placement's contract status."),
                ),
                endDate: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The UTC date and time at which this placement will end. Available if the status code is "cancelled".',
                    ),
                  ),
                ),
              }),
              v.description("The status of this placement's contract."),
            ),
            pause: v.pipe(
              v.looseObject({
                code: v.pipe(
                  v.literal('paused'),
                  v.description("The status code that describes this placement's pause status."),
                ),
                pauseDate: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The UTC date and time at which this placement was paused as a result of a manual action. Available if the status code is "paused".',
                    ),
                  ),
                ),
                resumeDate: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The UTC date and time at which this placement is scheduled to be resumed. Available if the status code is "paused" and a resume date was specified.',
                    ),
                  ),
                ),
              }),
              v.description('The pause status of this placement.'),
            ),
          }),
        ),
        v.description(
          "Contains status information for different aspects of this placement. 'normal' status is assumed if no additional status information is available.",
        ),
      ),
      weeklyBudget: v.pipe(
        v.object({
          maximumAllowable: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
            ),
          ),
          minimumAllowable: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
            ),
          ),
          recommended: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The recommended budget for this week so that the budget does not run out in the smallest unit of local currency (e.g., pence).',
            ),
          ),
          remaining: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The remaining budget for this week in the smallest unit of local currency (e.g., pence).',
            ),
          ),
          total: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The total budget for this week in the smallest unit of local currency (e.g., pence).',
            ),
          ),
        }),
        v.description('Contains information about the weekly budget for this placement.'),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'PromotedPlacementActivePlacement' }),
)

export type PromotedPlacementActivePlacement = v.InferOutput<
  typeof PromotedPlacementActivePlacementSchema
>

export const PromotedPlacementActivePlacementsForRestaurantResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      contract: v.optional(
        v.pipe(
          v.partial(
            v.object({
              nonCancellablePeriodEndDate: v.pipe(
                v.string(),
                v.description(
                  'The UTC time after which the non-cancellable period ends for this restaurant. If not specified, this restaurant has week-by-week rolling contracts.',
                ),
              ),
            }),
          ),
          v.description('Information about the contract for this restaurant.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.partial(
            v.looseObject({
              currency: v.pipe(
                v.string(),
                v.description(
                  'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
                ),
              ),
              effectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The UTC time at which the request was processed for relative time calculations.',
                ),
              ),
            }),
          ),
          v.description('Additional metadata that may assist the rendering of the response.'),
        ),
      ),
      placements: v.pipe(
        v.array(PromotedPlacementActivePlacementSchema),
        v.description('List of promoted placements active for a given restaurant.'),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'PromotedPlacementActivePlacementsForRestaurantResponse' }),
)

export type PromotedPlacementActivePlacementsForRestaurantResponse = v.InferOutput<
  typeof PromotedPlacementActivePlacementsForRestaurantResponseSchema
>

export const PromotedPlacementAvailablePlacementSchema = v.pipe(
  v.pipe(
    v.looseObject({
      deliveryArea: v.pipe(
        v.string(),
        v.description('The postcode or location that is available for starting a placement.'),
      ),
      inAllowList: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this placement is in the allow list for self-service purchase by the restaurant partner.',
          ),
        ),
      ),
      weeklyBudget: v.pipe(
        v.looseObject({
          maximumAllowable: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
            ),
          ),
          minimumAllowable: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
            ),
          ),
          recommended: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The recommended budget for this week so that the budget does not run out in the smallest unit of local currency (e.g., pence).',
            ),
          ),
        }),
        v.description(
          'Contains information about the required weekly budget for this placement location.',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          deliveryArea: 'NW6',
          inAllowList: true,
          weeklyBudget: { maximumAllowable: 100000, minimumAllowable: 500, recommended: 13000 },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PromotedPlacementAvailablePlacement' }),
)

export type PromotedPlacementAvailablePlacement = v.InferOutput<
  typeof PromotedPlacementAvailablePlacementSchema
>

export const PromotedPlacementAvailablePlacementsForRestaurantResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        metadata: v.pipe(
          v.partial(
            v.looseObject({
              currency: v.pipe(
                v.string(),
                v.description(
                  'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
                ),
              ),
              effectiveDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The UTC time at which the request was processed for relative time calculations.',
                ),
              ),
              timeZone: v.pipe(
                v.string(),
                v.description("The restaurant's timezone in IANA format, e.g., Europe/London."),
              ),
            }),
          ),
          v.description('Additional metadata that may assist the rendering of the response.'),
        ),
        placements: v.pipe(
          v.array(PromotedPlacementAvailablePlacementSchema),
          v.description(
            'List of promoted placements available for purchase for a given restaurant.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'PromotedPlacementAvailablePlacementsForRestaurantResponse' }),
)

export type PromotedPlacementAvailablePlacementsForRestaurantResponse = v.InferOutput<
  typeof PromotedPlacementAvailablePlacementsForRestaurantResponseSchema
>

export const PromotedPlacementCancelPlacementRequestSchema = v.pipe(
  v.pipe(
    v.union([
      v.looseObject({
        cancellationEffective: v.pipe(
          v.literal('atEndOfWeek'),
          v.description('When the cancellation should take effect.'),
        ),
      }),
      v.looseObject({
        cancellationEffective: v.pipe(
          v.literal('atSpecifiedTime'),
          v.description('When the cancellation should take effect.'),
        ),
        cancellationTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC time at which the cancellation should take effect.'),
        ),
      }),
    ]),
    v.metadata({ examples: [{ cancellationEffective: 'atEndOfWeek' }] }),
  ),
  v.metadata({ ref: 'PromotedPlacementCancelPlacementRequest' }),
)

export type PromotedPlacementCancelPlacementRequest = v.InferOutput<
  typeof PromotedPlacementCancelPlacementRequestSchema
>

export const PromotedPlacementCandidateRestaurantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        rank: v.pipe(
          v.number(),
          v.description(
            'The relative rank of this candidate restaurant in relation to others in the response. A smaller number indicates that this restaurant should be shown closer to the beginning of the list.',
          ),
        ),
        restaurantId: v.pipe(
          v.string(),
          v.description('The unique identifier of the candidate restaurant.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ metadata: { key: 'value' }, rank: 1, restaurantId: '1234' }] }),
  ),
  v.metadata({ ref: 'PromotedPlacementCandidateRestaurant' }),
)

export type PromotedPlacementCandidateRestaurant = v.InferOutput<
  typeof PromotedPlacementCandidateRestaurantSchema
>

export const PromotedPlacementCandidateRestaurantsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        candidateRestaurants: v.pipe(
          v.array(PromotedPlacementCandidateRestaurantSchema),
          v.description(
            'An array of candidate restaurants that are available for Promoted Placement.',
          ),
        ),
        metadata: v.pipe(
          v.partial(
            v.looseObject({
              availableFilteredPositions: v.pipe(
                v.number(),
                v.description(
                  'The number of Promoted Placement positions available in this location when displaying a filtered list of restaurants.',
                ),
              ),
              availableUnfilteredPositions: v.pipe(
                v.number(),
                v.description(
                  'The number of Promoted Placement positions available in this location when displaying the full list of restaurants.',
                ),
              ),
            }),
          ),
          v.description(
            'Contains additional metadata that may affect the rendering of Promoted Placement candidate restaurants.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          candidateRestaurants: [
            { rank: 1, restaurantId: '1234' },
            { rank: 2, restaurantId: '4567' },
            { rank: 3, restaurantId: '3245' },
          ],
          metadata: { availableFilteredPositions: 2, availableUnfilteredPositions: 5 },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PromotedPlacementCandidateRestaurantsResponse' }),
)

export type PromotedPlacementCandidateRestaurantsResponse = v.InferOutput<
  typeof PromotedPlacementCandidateRestaurantsResponseSchema
>

export const PromotedPlacementPlacementInsightsSchema = v.pipe(
  v.pipe(
    v.looseObject({
      metadata: v.optional(
        v.pipe(
          v.partial(
            v.looseObject({
              currency: v.pipe(
                v.string(),
                v.description(
                  'The currency used in the reports in ISO 4217 format, e.g., GBP, EUR or AUD.',
                ),
              ),
            }),
          ),
          v.description('Additional metadata that may assist the rendering of the response.'),
        ),
      ),
      reports: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.looseObject({
              data: v.pipe(
                v.partial(
                  v.looseObject({
                    overall: v.pipe(
                      v.looseObject({
                        menuViews: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The total number of menu views.'),
                        ),
                        newCustomers: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The total number of new customers.'),
                        ),
                        orderValue: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The total order value in the smallest unit of local currency (e.g., pence).',
                          ),
                        ),
                        orders: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The total number of orders.'),
                        ),
                      }),
                      v.description('Total values for this period.'),
                    ),
                    promotedPlacement: v.pipe(
                      v.looseObject({
                        menuViews: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('The total number of promoted menu views.'),
                        ),
                        newCustomers: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The total number of new customers as a result of promoted placement.',
                          ),
                        ),
                        orderValue: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The total order value resulting from promoted placement orders in the smallest unit of local currency (e.g., pence).',
                          ),
                        ),
                        orders: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The total number of orders resulting from promoted placement menu views.',
                          ),
                        ),
                        placementSpend: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            'The total amount spent on promoted placement in the smallest unit of local currency (e.g., pence).',
                          ),
                        ),
                      }),
                      v.description('Total values for promoted placement in this period.'),
                    ),
                  }),
                ),
                v.description('The placement insights data for this report period.'),
              ),
              period: v.pipe(
                v.object({
                  createdAt: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The UTC time at which this report was generated.'),
                  ),
                  endDate: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description('The end date of this report period.'),
                  ),
                  startDate: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description('The start date of this report period.'),
                  ),
                }),
                v.description('Describes the time period for this report.'),
              ),
            }),
            v.description('A report for a given time period.'),
          ),
        ),
        v.description('Reports keyed by the name of specific time periods.'),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'PromotedPlacementPlacementInsights' }),
)

export type PromotedPlacementPlacementInsights = v.InferOutput<
  typeof PromotedPlacementPlacementInsightsSchema
>

export const PropertiesSchema = v.pipe(
  v.pipe(
    v.object({
      accuracyScore: v.pipe(
        v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 80),
        v.description('Just Eat Takeaway address accuracy score'),
      ),
      geocodingProvider: v.optional(v.pipe(v.string(), v.description('the geocoding provider'))),
      matchScore: v.pipe(
        v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 100),
        v.description('Just Eat Takeaway address match score'),
      ),
    }),
    v.description('Geometry information for consumers location'),
    v.metadata({
      examples: [{ accuracyScore: 100, geocodingProvider: 'Google', matchScore: 100 }],
    }),
  ),
  v.metadata({ ref: 'Properties' }),
)

export type Properties = v.InferOutput<typeof PropertiesSchema>

export const PushNotificationRegistrationUpdateSchema = v.pipe(
  v.partial(
    v.strictObject({
      appType: v.pipe(AppTypeSchema, v.description('Application type')),
      pushNotificationToken: v.pipe(
        v.nullable(v.string()),
        v.description('Push notification token'),
      ),
    }),
  ),
  v.metadata({ ref: 'PushNotificationRegistrationUpdate' }),
)

export type PushNotificationRegistrationUpdate = v.InferOutput<
  typeof PushNotificationRegistrationUpdateSchema
>

export const PutProductBackOnTheMenuCommandSchema = v.pipe(
  v.partial(
    v.strictObject({
      deletedBy: v.pipe(
        v.nullable(v.string()),
        v.description('Application which requested operation e.g. Orderpad, RestaurantApp'),
      ),
      productIds: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of product Ids to be brought back online'),
      ),
      requestedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Request date and time in ISO 8601 format'),
      ),
    }),
  ),
  v.metadata({ ref: 'PutProductBackOnTheMenuCommand' }),
)

export type PutProductBackOnTheMenuCommand = v.InferOutput<
  typeof PutProductBackOnTheMenuCommandSchema
>

export const RedeemCommandSchema = v.pipe(
  v.partial(v.object({ pin: v.string() })),
  v.metadata({ ref: 'RedeemCommand' }),
)

export type RedeemCommand = v.InferOutput<typeof RedeemCommandSchema>

export const RedeemCommandResponseSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'RedeemCommandResponse' }),
)

export type RedeemCommandResponse = v.InferOutput<typeof RedeemCommandResponseSchema>

export const RedeemPaycodeCommandSchema = v.pipe(
  v.partial(v.object({ paycode: v.string() })),
  v.metadata({ ref: 'RedeemPaycodeCommand' }),
)

export type RedeemPaycodeCommand = v.InferOutput<typeof RedeemPaycodeCommandSchema>

export const RedeemPaycodeResponseSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'RedeemPaycodeResponse' }),
)

export type RedeemPaycodeResponse = v.InferOutput<typeof RedeemPaycodeResponseSchema>

export const RedeliverOrderResolutionSchema = v.pipe(
  v.partial(
    v.object({
      NewDueDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Updated due date for delivery of the order'),
      ),
      Status: v.pipe(
        v.picklist(['DriverAtAddress', 'Repreparing']),
        v.description('The current status of the order'),
      ),
    }),
  ),
  v.metadata({ ref: 'RedeliverOrderResolution' }),
)

export type RedeliverOrderResolution = v.InferOutput<typeof RedeliverOrderResolutionSchema>

export const RegistrationRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      appType: v.pipe(AppTypeSchema, v.description('Application type')),
      password: v.pipe(v.nullable(v.string()), v.description('Password')),
      pushNotificationId: v.pipe(
        v.nullable(v.string()),
        v.description('The id used in push notification registration'),
      ),
      username: v.pipe(v.nullable(v.string()), v.description('Username')),
    }),
  ),
  v.metadata({ ref: 'RegistrationRequest' }),
)

export type RegistrationRequest = v.InferOutput<typeof RegistrationRequestSchema>

export const RegistrationResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      appType: v.pipe(v.nullable(v.string()), v.description('Application type')),
      restaurantId: v.pipe(v.nullable(v.string()), v.description('The Id of the restaurant')),
      token: v.pipe(v.nullable(v.string()), v.description('Created authentication token')),
      userId: v.pipe(v.nullable(v.string()), v.description('The Id of the user')),
    }),
  ),
  v.metadata({ ref: 'RegistrationResponse' }),
)

export type RegistrationResponse = v.InferOutput<typeof RegistrationResponseSchema>

export const ReplaceRestaurantMenuRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileKeys: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'path to the new menu file that Was uploaded to the certain AWS s3 bucket',
              ),
            ),
          ),
          v.description(
            'Array of paths to the new menu files that were uploaded to the certain AWS s3 bucket',
          ),
        ),
      }),
    ),
    v.description('request containing links in s3 to new menu files'),
    v.metadata({
      examples: [{ fileKeys: ['3c81dq0k9bhj1bn_menu_1.pdf', '1rhj7qhr6fhjgbm_menu_2.pdf'] }],
    }),
  ),
  v.metadata({ ref: 'ReplaceRestaurantMenuRequest' }),
)

export type ReplaceRestaurantMenuRequest = v.InferOutput<typeof ReplaceRestaurantMenuRequestSchema>

export const RestaurantCapabilitiesPaymentTypeItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cardTypes: v.pipe(
          v.array(v.picklist(['AMEX', 'DK', 'MASTERCARD', 'VISA', 'VISADK'])),
          v.description('List of card types (only applies to `Card` payment type)'),
        ),
        maxOrderValueCents: v.pipe(
          v.number(),
          v.description(
            'Max order value in smallest unit of relevant currency (only applies to `Cash` payment type)',
          ),
        ),
        paymentType: v.pipe(
          v.picklist(['ApplePay', 'Card', 'Cash', 'GooglePay', 'PayPal', 'VCO']),
          v.description('The payment type'),
        ),
        selected: v.pipe(
          v.boolean(),
          v.description('Flag to indicate if the payment type has been selected'),
        ),
        token: v.pipe(
          v.string(),
          v.description(
            'Token to be used with the payment type (only applies to `PayPal` payment type)',
          ),
        ),
        voucherAvailable: v.pipe(
          v.boolean(),
          v.description('Flag to indicate if vouchers are available for the payment type'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        { cardTypes: ['VISA', 'MASTERCARD', 'AMEX'], paymentType: 'Card', selected: false },
      ],
    }),
  ),
  v.metadata({ ref: 'RestaurantCapabilitiesPaymentTypeItem' }),
)

export type RestaurantCapabilitiesPaymentTypeItem = v.InferOutput<
  typeof RestaurantCapabilitiesPaymentTypeItemSchema
>

export const RestaurantCapabilitiesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        availablePaymentTypes: v.pipe(
          v.array(RestaurantCapabilitiesPaymentTypeItemSchema),
          v.description('List of available payment types'),
        ),
        feeConfig: v.pipe(
          v.partial(
            v.object({
              amountCents: v.pipe(
                v.number(),
                v.description('The fee amount in smallest unit of relevant currency'),
              ),
            }),
          ),
          v.description('Details of any additional fees'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RestaurantCapabilitiesResponse' }),
)

export type RestaurantCapabilitiesResponse = v.InferOutput<
  typeof RestaurantCapabilitiesResponseSchema
>

export const RestaurantCommentsOnReviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        restaurantComments: v.pipe(
          v.string(),
          v.description('Restaurant comments in response on the customer review'),
        ),
      }),
    ),
    v.metadata({ examples: [{ restaurantComments: 'Thank you very much for positive feedback' }] }),
  ),
  v.metadata({ ref: 'RestaurantCommentsOnReview' }),
)

export type RestaurantCommentsOnReview = v.InferOutput<typeof RestaurantCommentsOnReviewSchema>

export const RestaurantFinanceDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      paymentMode: v.pipe(
        v.nullable(v.picklist(['CardOnly', 'CardAndCash'])),
        v.description('Current payment mode'),
      ),
    }),
  ),
  v.metadata({ ref: 'RestaurantFinanceDetails' }),
)

export type RestaurantFinanceDetails = v.InferOutput<typeof RestaurantFinanceDetailsSchema>

export const RestaurantSupportDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      phoneNumber: v.pipe(v.nullable(v.string()), v.description('Phone number of the restaurant')),
    }),
  ),
  v.metadata({ ref: 'RestaurantSupportDetails' }),
)

export type RestaurantSupportDetails = v.InferOutput<typeof RestaurantSupportDetailsSchema>

export const RestaurantTempOfflineSchema = v.pipe(
  v.partial(
    v.strictObject({
      categories: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of current temp offline categories'),
      ),
      type: v.pipe(
        v.nullable(
          v.picklist([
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
        ),
        v.description('Temp offline type'),
      ),
    }),
  ),
  v.metadata({ ref: 'RestaurantTempOffline' }),
)

export type RestaurantTempOffline = v.InferOutput<typeof RestaurantTempOfflineSchema>

export const RestaurantConfigurationSchema = v.pipe(
  v.partial(
    v.strictObject({
      addressCity: v.pipe(v.nullable(v.string()), v.description('Address city')),
      addressLine1: v.pipe(v.nullable(v.string()), v.description('Address line 1')),
      brandName: v.pipe(
        v.nullable(v.string()),
        v.description('Name of the brand this restaurant belongs to'),
      ),
      financeDetails: v.pipe(
        RestaurantFinanceDetailsSchema,
        v.description('Restaurant finance details'),
      ),
      geoLocation: v.pipe(GeoLocationSchema, v.description('Geo location details')),
      isDmsEnabled: v.pipe(v.boolean(), v.description('Is DMS enabled')),
      isFlypayEposEnabled: v.pipe(v.boolean(), v.description('Is Flypay enabled')),
      isRdsRestaurant: v.pipe(v.boolean(), v.description('Is it RDS restaurant')),
      logoUrl: v.pipe(v.nullable(v.string()), v.description('Logo URL')),
      name: v.pipe(v.nullable(v.string()), v.description('Name of the restaurant')),
      phoneNumber: v.pipe(v.nullable(v.string()), v.description('Phone number')),
      postalCode: v.pipe(v.nullable(v.string()), v.description('Post code of the restaurant')),
      supportDetails: v.pipe(
        RestaurantSupportDetailsSchema,
        v.description('Restaurant support details'),
      ),
      tempOffline: v.pipe(RestaurantTempOfflineSchema, v.description('Details of temp offline')),
      website: v.pipe(v.nullable(v.string()), v.description('Web site address of the restaurant')),
    }),
  ),
  v.metadata({ ref: 'RestaurantConfiguration' }),
)

export type RestaurantConfiguration = v.InferOutput<typeof RestaurantConfigurationSchema>

export const RestaurantDeliveryFeesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bands: v.pipe(
          v.array(
            v.partial(
              v.object({
                fee: v.pipe(
                  v.number(),
                  v.description(
                    'The delivery fee, in the smallest unit of local currency (e.g. pence).',
                  ),
                ),
                minimumAmount: v.pipe(
                  v.number(),
                  v.description(
                    'The minimum order value (excluding fees) when this fee band applies. The fee with the highest `minimumAmount` that is less than or equal to order value applies. This is in the smallest unit of local currency (e.g. pence).',
                  ),
                ),
              }),
            ),
          ),
          v.description('Collection of delivery fee bands'),
        ),
        minimumOrderValue: v.pipe(
          v.number(),
          v.description(
            'The minimum order value (excluding fees) required, in the smallest unit of local currency (e.g. pence).',
          ),
        ),
        restaurantId: v.pipe(v.string(), v.description('The identifier of the restaurant')),
      }),
    ),
    v.metadata({
      examples: [
        {
          bands: [
            { fee: 250, minimumAmount: 1000 },
            { fee: 0, minimumAmount: 2000 },
          ],
          minimumOrderValue: 1000,
          restaurantId: '5678',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RestaurantDeliveryFees' }),
)

export type RestaurantDeliveryFees = v.InferOutput<typeof RestaurantDeliveryFeesSchema>

export const RestaurantDetailsLocationPositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        coordinates: v.pipe(
          v.pipe(v.array(v.number()), v.length(2)),
          v.description('longitude and latitude'),
        ),
        type: v.pipe(v.literal('Point'), v.description('type of primitive')),
      }),
    ),
    v.description('Geoposition of the restaurant in GeoJSON format'),
  ),
  v.metadata({ ref: 'RestaurantDetailsLocationPosition' }),
)

export type RestaurantDetailsLocationPosition = v.InferOutput<
  typeof RestaurantDetailsLocationPositionSchema
>

export const RestaurantDetailsLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        city: v.pipe(v.string(), v.description('City of the restaurant')),
        country: v.pipe(v.string(), v.description('Country of the restaurant')),
        geoPosition: v.pipe(
          RestaurantDetailsLocationPositionSchema,
          v.description('Geoposition of the restaurant'),
        ),
        postalCode: v.pipe(v.string(), v.description('Post code of the restaurant')),
        region: v.pipe(v.string(), v.description('Region of the restaurant')),
        streetAddress: v.pipe(v.string(), v.description('Street address of the restaurant')),
      }),
    ),
    v.description('Location of the restaurant'),
  ),
  v.metadata({ ref: 'RestaurantDetailsLocation' }),
)

export type RestaurantDetailsLocation = v.InferOutput<typeof RestaurantDetailsLocationSchema>

export const RestaurantDetailsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allergenInformation: v.pipe(
          v.partial(
            v.object({
              phoneNumber: v.pipe(
                v.string(),
                v.description('Phone number to contact restaurant about allergens'),
              ),
              url: v.pipe(v.string(), v.description('Page with information about allergens')),
            }),
          ),
          v.description('Allergen details of the restaurant'),
        ),
        contactOptions: v.pipe(
          v.partial(
            v.object({
              emails: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        email: v.pipe(v.string(), v.description('Email contact')),
                        usedFor: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist(['Default', 'Invoice']),
                                v.description('Array containing labels specifying email'),
                              ),
                            ),
                            v.maxLength(3),
                          ),
                          v.description('Type of email contacts'),
                        ),
                      }),
                    ),
                    v.description('An item in emails array containing an email with label'),
                  ),
                ),
                v.description('Array containing an email with label items'),
              ),
              phoneNumbers: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          phoneNumber: v.pipe(v.string(), v.description('Phone number')),
                          usedFor: v.pipe(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.picklist(['Default', 'Owner', 'Alternative']),
                                  v.description('Array containing labels specifying phone number'),
                                ),
                              ),
                              v.maxLength(3),
                            ),
                            v.description('Type of phone number contacts'),
                          ),
                        }),
                      ),
                      v.description('An item in emails array containing an email with label'),
                    ),
                  ),
                  v.maxLength(3),
                ),
                v.description('Array containing a phone number with label items'),
              ),
            }),
          ),
          v.description('Contact details of the restaurant'),
        ),
        cuisines: v.pipe(
          v.array(v.pipe(v.string(), v.description('Cuisine name'))),
          v.description('Array of cuisines of restaurant'),
        ),
        id: v.pipe(
          v.string(),
          v.description('A unique identifier at tenant level for a given restaurant'),
        ),
        legalInformation: v.pipe(
          v.partial(
            v.object({
              companyNumber: v.pipe(v.string(), v.description('Company number of the restaurant')),
              registeredName: v.pipe(
                v.string(),
                v.description('Legal company name of the restaurant'),
              ),
            }),
          ),
          v.description('Legal information of the restaurant'),
        ),
        location: v.pipe(
          RestaurantDetailsLocationSchema,
          v.description('Location of the restaurant'),
        ),
        name: v.pipe(v.string(), v.description('The name of the restaurant.')),
      }),
    ),
    v.description('response containing details of the restaurant'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RestaurantDetailsResponse' }),
)

export type RestaurantDetailsResponse = v.InferOutput<typeof RestaurantDetailsResponseSchema>

export const RestaurantETAsSchema = v.pipe(
  v.array(
    v.pipe(
      v.partial(
        v.object({
          etaAtRestaurant: v.pipe(v.number(), v.description('Your best estimation in minutes')),
          restaurantId: v.pipe(
            v.string(),
            v.description('The unique identifier of the restaurant.'),
          ),
        }),
      ),
      v.metadata({ examples: [{ etaAtRestaurant: 1, restaurantId: '1' }] }),
    ),
  ),
  v.metadata({ ref: 'RestaurantETAs' }),
)

export type RestaurantETAs = v.InferOutput<typeof RestaurantETAsSchema>

export const RestaurantErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errorCode: v.pipe(
          v.string(),
          v.description(
            'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
          ),
        ),
        errorId: v.pipe(
          v.string(),
          v.description(
            'A value that helps identify this response back to logs, so we can easily find this specific fault',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'Specific details about the error that may assist the you in resolving the issue',
          ),
        ),
        requestId: v.pipe(
          v.string(),
          v.description(
            'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
          ),
        ),
        statusCode: v.pipe(v.string(), v.description('Http response status code')),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date-time when this request was processed'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          errorCode: 'InvalidCountryCode',
          errorId: '6947c692-ca24-434d-8166-d4d54ef8d74e',
          message: "The country code 'zzz' is not supported.",
          requestId: '8000324e-0000-f400-b63f-84710c7967bb',
          statusCode: '400',
          timestamp: '2019-10-02T12:34:53.1214447+00:00',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RestaurantErrorResponse' }),
)

export type RestaurantErrorResponse = v.InferOutput<typeof RestaurantErrorResponseSchema>

export const RestaurantFeesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bagFee: v.pipe(
          FeeSchema,
          v.description('A fee applied for bags used for delivery and collection orders'),
        ),
      }),
    ),
    v.description(
      'An object encapsulating all possible fees which a restaurant can apply to itself',
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RestaurantFees' }),
)

export type RestaurantFees = v.InferOutput<typeof RestaurantFeesSchema>

export const RestaurantInvoiceDownloadInformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        downloadUrl: v.pipe(v.string(), v.description('The URL to download invoice content')),
        expires: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The time when the download URL expires and becomes invalid to download invoice content',
          ),
        ),
      }),
    ),
    v.description('An information to download invoice content'),
    v.metadata({
      examples: [
        {
          downloadUrl:
            'https://invoicesbucket.s3.eu-west-1.amazonaws.com/123456.html?X-Amz-Expires=60&x-amz-security-token=qw12qw12&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ABABABABAB/20201007/eu-west-1/s3/aws4_request&X-Amz-Date=20201007T162255Z&X-Amz-SignedHeaders=host;x-amz-security-token&X-Amz-Signature=34rt34rt',
          expires: '2020-10-07T16:23:55.000Z',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RestaurantInvoiceDownloadInformation' }),
)

export type RestaurantInvoiceDownloadInformation = v.InferOutput<
  typeof RestaurantInvoiceDownloadInformationSchema
>

export const RestaurantInvoiceSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountBalance: v.pipe(
          v.number(),
          v.description(
            'Restaurant account balance at the end of the invoice period in smallest unit of relevant currency',
          ),
        ),
        createdDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The invoice created date'),
        ),
        currencyCode: v.pipe(
          v.string(),
          v.description('The ISO-4217 currency code associated with the invoice'),
        ),
        endDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The end date of the invoice period'),
        ),
        id: v.pipe(v.string(), v.description('The Id of the invoice')),
        invoiceAmount: v.pipe(
          v.number(),
          v.description(
            'Invoice amount for the invoice period in smallest unit of relevant currency',
          ),
        ),
        startDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The start date of the invoice period'),
        ),
      }),
    ),
    v.description('An invoice summary for the invoice period'),
  ),
  v.metadata({ ref: 'RestaurantInvoiceSummary' }),
)

export type RestaurantInvoiceSummary = v.InferOutput<typeof RestaurantInvoiceSummarySchema>

export const RestaurantInvoicesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        invoices: v.pipe(
          v.array(RestaurantInvoiceSummarySchema),
          v.description('List of restaurant invoice summaries'),
        ),
        paging: v.pipe(
          v.partial(
            v.object({
              cursors: v.pipe(
                v.partial(
                  v.object({
                    after: v.pipe(
                      v.string(),
                      v.description(
                        'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached',
                      ),
                    ),
                  }),
                ),
                v.description('Consists of cursor markers used in pagination'),
              ),
            }),
          ),
          v.description('Consists of pagination information'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RestaurantInvoices' }),
)

export type RestaurantInvoices = v.InferOutput<typeof RestaurantInvoicesSchema>

export const RestaurantOfflineStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AllowRestaurantOverride: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether a restaurant should be allowed to reverse this offline status change through calls to the Restaurant Events endpoints.',
          ),
        ),
        IsOffline: v.pipe(
          v.boolean(),
          v.description('Represents the current offline status of the restaurant.'),
        ),
        RestaurantId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the restaurant that has their offline status changed.',
          ),
        ),
        Tenant: v.pipe(
          v.picklist(['au', 'dk', 'es', 'ie', 'it', 'no', 'uk', 'nz']),
          v.description(
            'The two letter country code for the market in which the restaurant operates.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        { AllowRestaurantOverride: false, IsOffline: true, RestaurantId: '123456', Tenant: 'uk' },
      ],
    }),
  ),
  v.metadata({ ref: 'RestaurantOfflineStatus' }),
)

export type RestaurantOfflineStatus = v.InferOutput<typeof RestaurantOfflineStatusSchema>

export const RestaurantOrderAppliedDiscountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        discountAmount: v.pipe(
          v.number(),
          v.description('The discount value in smallest unit of relevant currency'),
        ),
        type: v.pipe(
          v.picklist(['Percent', 'FirstTimeCustomer', 'StampCard']),
          v.description('The type of discount'),
        ),
      }),
    ),
    v.description('A discount item in an order'),
  ),
  v.metadata({ ref: 'RestaurantOrderAppliedDiscount' }),
)

export type RestaurantOrderAppliedDiscount = v.InferOutput<
  typeof RestaurantOrderAppliedDiscountSchema
>

export const RestaurantOrderCustomerInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deliveryAddress: v.pipe(
          v.nullable(v.array(v.pipe(v.string(), v.description('The address line')))),
          v.description('The delivery address of the order'),
        ),
        name: v.pipe(v.nullable(v.string()), v.description('The customer name')),
      }),
    ),
    v.description('Information about a customer'),
  ),
  v.metadata({ ref: 'RestaurantOrderCustomerInfo' }),
)

export type RestaurantOrderCustomerInfo = v.InferOutput<typeof RestaurantOrderCustomerInfoSchema>

type RestaurantOrderItemType = {
  description?: string | undefined
  itemId?: string | undefined
  itemType?: 'Product' | 'MealPart' | 'Accessory' | undefined
  name?: string | undefined
  quantity?: number | undefined
  subItems?: RestaurantOrderItemType[] | undefined
  synonym?: string | undefined
  unitPrice?: number | undefined
}

export const RestaurantOrderItemSchema: v.GenericSchema<RestaurantOrderItemType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('The description for the item')),
        itemId: v.pipe(v.string(), v.description('The Id of the item')),
        itemType: v.pipe(
          v.picklist(['Product', 'MealPart', 'Accessory']),
          v.description('The type of item'),
        ),
        name: v.pipe(v.string(), v.description('The name of the item')),
        quantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The quantity of the item'),
        ),
        subItems: v.pipe(
          v.array(v.lazy(() => RestaurantOrderItemSchema)),
          v.description('The sub items of item, such as meal parts of the meal or accessories'),
        ),
        synonym: v.pipe(v.string(), v.description('The synonym of the item')),
        unitPrice: v.pipe(v.number(), v.description('The unit price for the item')),
      }),
    ),
    v.description('An item in an order'),
  ),
  v.metadata({ ref: 'RestaurantOrderItem' }),
)

export type RestaurantOrderItem = v.InferOutput<typeof RestaurantOrderItemSchema>

export const RestaurantOrderPriceBreakdownSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountCredits: v.pipe(
          v.number(),
          v.description('The total amount of account credit(s) applied to the order'),
        ),
        discounts: v.pipe(
          v.number(),
          v.description('The total amount of discount(s) applied to the order'),
        ),
        fees: v.pipe(v.number(), v.description('The total amount of fees applied to the order')),
        items: v.pipe(v.number(), v.description('The total amount of order items')),
        vouchers: v.pipe(
          v.number(),
          v.description('The total amount of voucher(s) applied to the order'),
        ),
      }),
    ),
    v.description('The order price breakdown (all amounts in smallest unit of relevant currency)'),
  ),
  v.metadata({ ref: 'RestaurantOrderPriceBreakdown' }),
)

export type RestaurantOrderPriceBreakdown = v.InferOutput<
  typeof RestaurantOrderPriceBreakdownSchema
>

export const RestaurantOrderPaymentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fees: v.pipe(
          v.array(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description('The type of fee, such as delivery or card'),
                ),
                value: v.pipe(
                  v.number(),
                  v.description('The fee value in smallest unit of relevant currency'),
                ),
              }),
            ),
          ),
          v.description('The fees applied to the order'),
        ),
        paidDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time the order was paid for, if known'),
        ),
        paymentLines: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  fee: v.pipe(
                    v.number(),
                    v.description('The payment fee in smallest unit of relevant currency'),
                  ),
                  paymentMethod: v.pipe(
                    v.string(),
                    v.description('The payment method, such as cash or card'),
                  ),
                  value: v.pipe(
                    v.number(),
                    v.description('The payment value in smallest unit of relevant currency'),
                  ),
                }),
              ),
              v.description('An individual payment line'),
            ),
          ),
          v.description('The payment lines'),
        ),
      }),
    ),
    v.description('Information about a payment'),
  ),
  v.metadata({ ref: 'RestaurantOrderPaymentInfo' }),
)

export type RestaurantOrderPaymentInfo = v.InferOutput<typeof RestaurantOrderPaymentInfoSchema>

export const RestaurantOrderDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appliedDiscounts: v.pipe(
          v.array(RestaurantOrderAppliedDiscountSchema),
          v.description('List of restaurant applied discounts'),
        ),
        currencyCode: v.pipe(
          v.string(),
          v.description(
            'The ISO-4217 currency code associated with the all prices and money amounts in order details',
          ),
        ),
        customerInfo: v.pipe(
          RestaurantOrderCustomerInfoSchema,
          v.description('Information about a customer'),
        ),
        deliveryPrice: v.pipe(
          v.number(),
          v.description('The order delivery price in smallest unit of relevant currency'),
        ),
        dueDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The due date of the order'),
        ),
        friendlyId: v.pipe(v.string(), v.description('The friendly order Id')),
        id: v.pipe(v.string(), v.description('The Id of the order')),
        orderItems: v.pipe(
          v.array(RestaurantOrderItemSchema),
          v.description('List of restaurant order items'),
        ),
        orderNote: v.pipe(v.nullable(v.string()), v.description('The customer note to the order')),
        orderPrice: v.pipe(
          v.number(),
          v.description('The order price in smallest unit of relevant currency'),
        ),
        orderPriceBreakdown: v.pipe(
          RestaurantOrderPriceBreakdownSchema,
          v.description(
            'The order price breakdown (all amounts in smallest unit of relevant currency)',
          ),
        ),
        orderStatus: v.pipe(
          v.picklist(['Completed', 'Cancelled']),
          v.description('Status of completed order'),
        ),
        paymentInfo: v.pipe(
          RestaurantOrderPaymentInfoSchema,
          v.description('Information about a payment'),
        ),
        paymentType: v.pipe(
          v.picklist(['Card', 'Cash']),
          v.description('The payment type (cash or card)'),
        ),
        placedDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The order placed date'),
        ),
        previousRestaurantOrderCount: v.pipe(
          v.number(),
          v.description("The customer's previous total number of orders made to this restaurant"),
        ),
        previousTotalOrderCount: v.pipe(
          v.number(),
          v.description("The customer's previous total number of orders made to all restaurants"),
        ),
        promptAsap: v.pipe(
          v.boolean(),
          v.description(
            'The flag that shows whether the customer awaits an order as soon as possible',
          ),
        ),
        serviceType: v.pipe(
          v.picklist(['Delivery', 'Collection', 'DineIn']),
          v.description('Type of service (collection, delivery or dine-in)'),
        ),
        statusReason: v.pipe(
          v.picklist([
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
          ]),
          v.description("The reason for the order's status, if known"),
        ),
        transactionReference: v.pipe(
          v.string(),
          v.description('The payment transaction reference, if known'),
        ),
      }),
    ),
    v.description('An order details'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RestaurantOrderDetails' }),
)

export type RestaurantOrderDetails = v.InferOutput<typeof RestaurantOrderDetailsSchema>

export const RestaurantOrderSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currencyCode: v.pipe(
          v.string(),
          v.description('The ISO-4217 currency code associated with the order price'),
        ),
        deliveryPrice: v.pipe(
          v.number(),
          v.description('The order delivery price in smallest unit of relevant currency'),
        ),
        friendlyId: v.pipe(v.string(), v.description('The friendly order Id')),
        id: v.pipe(v.string(), v.description('The Id of the order')),
        orderPrice: v.pipe(
          v.number(),
          v.description('The order price in smallest unit of relevant currency'),
        ),
        orderStatus: v.pipe(
          v.picklist(['Completed', 'Cancelled']),
          v.description('Status of completed order'),
        ),
        paymentType: v.pipe(
          v.picklist(['Card', 'Cash']),
          v.description('The payment type (cash or card)'),
        ),
        placedDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The order placed date'),
        ),
        serviceType: v.pipe(
          v.picklist(['Collection', 'Delivery', 'DineIn']),
          v.description('Type of service (collection, delivery or dine-in)'),
        ),
      }),
    ),
    v.description('An order summary'),
  ),
  v.metadata({ ref: 'RestaurantOrderSummary' }),
)

export type RestaurantOrderSummary = v.InferOutput<typeof RestaurantOrderSummarySchema>

export const RestaurantOrderHistorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        orders: v.pipe(
          v.array(RestaurantOrderSummarySchema),
          v.description('List of restaurant order summaries'),
        ),
        paging: v.pipe(
          v.partial(
            v.object({
              cursors: v.pipe(
                v.partial(
                  v.object({
                    after: v.pipe(
                      v.string(),
                      v.description(
                        'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached',
                      ),
                    ),
                  }),
                ),
                v.description('Consists of cursors markers used in pagination'),
              ),
            }),
          ),
          v.description('Consists of pagination information'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RestaurantOrderHistory' }),
)

export type RestaurantOrderHistory = v.InferOutput<typeof RestaurantOrderHistorySchema>

export const RestaurantOrderSummariesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total number of all orders for date range'),
        ),
        currencyCode: v.pipe(
          v.string(),
          v.description('The ISO-4217 currency code associated with the total values'),
        ),
        totalCardOrderValue: v.pipe(
          v.number(),
          v.description('Total value of card orders for date range'),
        ),
        totalCashOrderValue: v.pipe(
          v.number(),
          v.description('Total value of cash orders for date range'),
        ),
        totalCollectionOrderValue: v.pipe(
          v.number(),
          v.description('Total value of collection orders for date range'),
        ),
        totalDeliveryOrderValue: v.pipe(
          v.number(),
          v.description('Total value of delivery orders for date range'),
        ),
        totalDeliveryPriceValue: v.pipe(
          v.number(),
          v.description('Total delivery price value for date range'),
        ),
        totalDineInOrderValue: v.pipe(
          v.number(),
          v.description('Total value of dine-in orders for date range'),
        ),
        totalOrderValue: v.pipe(
          v.number(),
          v.description('Total value of all orders for date range'),
        ),
      }),
    ),
    v.description(
      'An orders summary for date range (all total values in smallest unit of relevant currency)',
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RestaurantOrderSummaries' }),
)

export type RestaurantOrderSummaries = v.InferOutput<typeof RestaurantOrderSummariesSchema>

export const RestaurantPromotedPlacementInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultPromoted: v.pipe(v.boolean(), v.description('Should be promoted by default')),
        restaurantId: v.pipe(v.string(), v.description('Id of the restaurant')),
      }),
    ),
    v.metadata({ examples: [{ defaultPromoted: true, restaurantId: '84335' }] }),
  ),
  v.metadata({ ref: 'RestaurantPromotedPlacementInfo' }),
)

export type RestaurantPromotedPlacementInfo = v.InferOutput<
  typeof RestaurantPromotedPlacementInfoSchema
>

export const RestaurantReviewsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reviews: v.pipe(
          v.array(
            v.partial(
              v.object({
                approvedRestaurantComments: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Any comments left by the restaurant in response to the review approved by a moderator',
                  ),
                ),
                customerComments: v.pipe(
                  v.nullable(v.string()),
                  v.description('Any comments left by the customer in their review'),
                ),
                customerName: v.pipe(
                  v.string(),
                  v.description('The (first) name of the customer who left the review'),
                ),
                friendlyOrderId: v.pipe(
                  v.string(),
                  v.description('The friendly order Id the review is associated with'),
                ),
                id: v.pipe(v.string(), v.description('The Id of the review')),
                rateDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date and time on which the order was made'),
                ),
                ratingAverage: v.pipe(
                  v.number(),
                  v.description('The average score left by the customer'),
                ),
                restaurantComments: v.pipe(
                  v.nullable(v.string()),
                  v.description('Any comments left by the restaurant in response to the review'),
                ),
              }),
            ),
          ),
          v.description('List of restaurant reviews'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RestaurantReviews' }),
)

export type RestaurantReviews = v.InferOutput<typeof RestaurantReviewsSchema>

export const RestaurantReviewsRatingBreakdownSchema = v.pipe(
  v.partial(
    v.object({
      badRatingsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The count of bad (1,2 stars) ratings across all reviews'),
      ),
      goodRatingsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The count of good (5,6 stars) ratings across all reviews'),
      ),
      neutralRatingsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The count of neutral (3,4 stars) ratings across all reviews'),
      ),
    }),
  ),
  v.metadata({ ref: 'RestaurantReviewsRatingBreakdown' }),
)

export type RestaurantReviewsRatingBreakdown = v.InferOutput<
  typeof RestaurantReviewsRatingBreakdownSchema
>

export const RestaurantReviewsSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ratingAverage: v.pipe(v.number(), v.description('The average score of all reviews')),
        ratingsBreakdown: v.pipe(
          v.partial(
            v.object({
              delivery: v.pipe(
                RestaurantReviewsRatingBreakdownSchema,
                v.description(
                  'The breakdown of good/neutral/bad delivery experience ratings across all reviews',
                ),
              ),
              overall: v.pipe(
                RestaurantReviewsRatingBreakdownSchema,
                v.description(
                  'The breakdown of good/neutral/bad overall experience ratings across all reviews',
                ),
              ),
              quality: v.pipe(
                RestaurantReviewsRatingBreakdownSchema,
                v.description(
                  'The breakdown of good/neutral/bad quality experience ratings across all reviews',
                ),
              ),
              service: v.pipe(
                RestaurantReviewsRatingBreakdownSchema,
                v.description(
                  'The breakdown of good/neutral/bad service experience ratings across all reviews',
                ),
              ),
            }),
          ),
          v.description('The breakdown of good/neutral/bad reviews for different types of ratings'),
        ),
        reviewsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The count of all reviews'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RestaurantReviewsSummary' }),
)

export type RestaurantReviewsSummary = v.InferOutput<typeof RestaurantReviewsSummarySchema>

export const RestaurantSearchProductSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fullName: v.pipe(v.string(), v.description('The full name of the product')),
        price: v.pipe(v.number(), v.description('The price of the product')),
        productId: v.pipe(v.string(), v.description('The id of the product')),
      }),
    ),
    v.metadata({ examples: [{ fullName: 'Chicken Korma', price: 799, productId: '289347' }] }),
  ),
  v.metadata({ ref: 'RestaurantSearchProduct' }),
)

export type RestaurantSearchProduct = v.InferOutput<typeof RestaurantSearchProductSchema>

export const RestaurantSearchResponseItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isSponsored: v.pipe(
          v.boolean(),
          v.description(
            'Flag to indicate if the restaurant is sponsored, so has been promoted to the top of the results',
          ),
        ),
        products: v.pipe(
          v.array(RestaurantSearchProductSchema),
          v.description(
            'Ordered list of products available from the restaurant which matched the search term',
          ),
        ),
        restaurantId: v.pipe(v.string(), v.description('The id of the restaurant')),
      }),
    ),
    v.metadata({
      examples: [
        {
          isSponsored: false,
          products: [
            { fullName: 'Chicken Korma', price: 799, productId: '289347' },
            { fullName: 'Chicken Madras', price: 699, productId: '563454' },
          ],
          restaurantId: '110230',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'RestaurantSearchResponseItem' }),
)

export type RestaurantSearchResponseItem = v.InferOutput<typeof RestaurantSearchResponseItemSchema>

export const RestaurantSearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        restaurants: v.pipe(
          v.array(RestaurantSearchResponseItemSchema),
          v.description('Ordered list of restaurants'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RestaurantSearchResponse' }),
)

export type RestaurantSearchResponse = v.InferOutput<typeof RestaurantSearchResponseSchema>

export const RestaurantSettingsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isMenuManagementTeaserVisible: v.pipe(
          v.boolean(),
          v.description(
            'A value indicated whether menu management teaser should be shown on restaurant edit menu page',
          ),
        ),
      }),
    ),
    v.description('response containing settings of the restaurant in partner centre'),
    v.metadata({ examples: [{ isMenuManagementTeaserVisible: false }] }),
  ),
  v.metadata({ ref: 'RestaurantSettingsResponse' }),
)

export type RestaurantSettingsResponse = v.InferOutput<typeof RestaurantSettingsResponseSchema>

export const RestaurantSmileyRatingsInspectionSchema = v.pipe(
  v.partial(
    v.object({
      inspectionDate: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Date of the inspection (dd-mm-yyyy). It can be nullable if no inspection was done in the restaurant.',
        ),
      ),
      rate: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4))),
        v.description(
          'Smiley Rating of this inspection (4 - lower, 1 - higher). It can be nullable if no inspection was done in the restaurant.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RestaurantSmileyRatingsInspection' }),
)

export type RestaurantSmileyRatingsInspection = v.InferOutput<
  typeof RestaurantSmileyRatingsInspectionSchema
>

export const RestaurantSmileyRatingsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        inspections: v.pipe(
          v.partial(
            v.object({
              first: v.pipe(
                RestaurantSmileyRatingsInspectionSchema,
                v.description('First most recent inspection'),
              ),
              fourth: v.pipe(
                RestaurantSmileyRatingsInspectionSchema,
                v.description('Fourth most recent inspection'),
              ),
              second: v.pipe(
                RestaurantSmileyRatingsInspectionSchema,
                v.description('Second most recent inspection'),
              ),
              third: v.pipe(
                RestaurantSmileyRatingsInspectionSchema,
                v.description('Third most recent inspection'),
              ),
            }),
          ),
          v.description('Object with the last four inspections from most recent to older'),
        ),
        isElite: v.pipe(
          v.boolean(),
          v.description('Flag that ensures a restaurant is rated as Elite'),
        ),
        restaurantSmileyId: v.pipe(v.string(), v.description('Restaurant Smiley Id')),
        url: v.pipe(
          v.string(),
          v.description('URL for complete info of this restaurant at https://www.findsmiley.dk'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RestaurantSmileyRatingsResponse' }),
)

export type RestaurantSmileyRatingsResponse = v.InferOutput<
  typeof RestaurantSmileyRatingsResponseSchema
>

export const RestaurantUpdateResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      optimizelyData: v.pipe(
        v.nullable(v.union([OptimizelyDataSchema])),
        v.description('Details of current Optimizely data file and location'),
      ),
      ordersData: v.pipe(
        v.nullable(v.union([OrdersDataSchema])),
        v.description('Data containing all changed orders for a restaurant since last call'),
      ),
    }),
  ),
  v.metadata({ ref: 'RestaurantUpdateResponse' }),
)

export type RestaurantUpdateResponse = v.InferOutput<typeof RestaurantUpdateResponseSchema>

export const ReverseGeocodingResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        geometry: v.pipe(
          v.partial(
            v.object({
              coordinates: v.pipe(
                v.pipe(v.array(v.number()), v.length(2)),
                v.description('longitude and latitude'),
              ),
              type: v.pipe(v.string(), v.description('type of primitive')),
            }),
          ),
          v.description('Geometry information for consumers location'),
        ),
        properties: v.pipe(
          v.partial(
            v.object({
              address: v.pipe(v.array(v.string()), v.description('list of address chunks')),
            }),
          ),
          v.description('feature metadata'),
        ),
        type: v.pipe(v.string(), v.description('type of primitive')),
      }),
    ),
    v.description('Best guess address for passed lat-long'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ReverseGeocodingResponse' }),
)

export type ReverseGeocodingResponse = v.InferOutput<typeof ReverseGeocodingResponseSchema>

export const ReviewCommentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        comment: v.pipe(
          v.nullable(v.string()),
          v.description('Comment left by customer/restaurant'),
        ),
        processed: v.pipe(
          v.boolean(),
          v.description('Will be false until processed by an agent/automation'),
        ),
        showText: v.pipe(
          v.boolean(),
          v.description(
            "Text for the review comment will be hidden until it has been passed as OK. E.g. ensuring it doesn't contains swear words",
          ),
        ),
      }),
    ),
    v.description('Details for a review comment'),
    v.metadata({ examples: [{ comment: 'Yum!', processed: true, showText: false }] }),
  ),
  v.metadata({ ref: 'ReviewComment' }),
)

export type ReviewComment = v.InferOutput<typeof ReviewCommentSchema>

export const ReviewScoresSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        delivery: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The delivery rating'),
        ),
        quality: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The food quality rating'),
        ),
        service: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The restaurant service rating'),
        ),
      }),
    ),
    v.description('The star ratings given by a customer'),
    v.metadata({ examples: [{ delivery: 4, quality: 2, service: 3 }] }),
  ),
  v.metadata({ ref: 'ReviewScores' }),
)

export type ReviewScores = v.InferOutput<typeof ReviewScoresSchema>

export const ReviewManagementDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        customerCity: v.pipe(v.nullable(v.string()), v.description('The customers city')),
        customerComment: ReviewCommentSchema,
        customerDisplayName: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Customer name shown on the public site. Forename only to avoid disclosing PII',
          ),
        ),
        customerEmail: v.pipe(
          v.nullable(v.pipe(v.string(), v.email())),
          v.description('The customers email'),
        ),
        hideFromSite: v.pipe(
          v.boolean(),
          v.description(
            "This review is suspect (e.g. a restaurant self-reviewing) so don't display it on the public site",
          ),
        ),
        orderDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When order was placed'),
        ),
        orderNumber: v.pipe(v.string(), v.description('The user friendly order number')),
        processed: v.pipe(
          v.boolean(),
          v.description(
            'Flag used to indicate that this review has passed through the validation process.',
          ),
        ),
        ratings: ReviewScoresSchema,
        restaurantComment: ReviewCommentSchema,
        restaurantId: v.pipe(v.string(), v.description('The restaurant partner Id')),
        restaurantName: v.pipe(
          v.nullable(v.string()),
          v.description('The display name for the restaurant'),
        ),
        reviewDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the review was submitted'),
        ),
        reviewId: v.pipe(
          v.nullable(v.string()),
          v.description('Identifier for ratings - will be equivalent to `RatingCode`'),
        ),
        tenant: v.pipe(v.nullable(v.string()), v.description('A valid country code, e.g. "uk"')),
      }),
    ),
    v.description('A customer review for an order'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ReviewManagementData' }),
)

export type ReviewManagementData = v.InferOutput<typeof ReviewManagementDataSchema>

export const ReviewManagementPagingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of reviews for the current search'),
        ),
      }),
    ),
    v.description('Meta data for a set of reviews'),
    v.metadata({ examples: [{ total: 77 }] }),
  ),
  v.metadata({ ref: 'ReviewManagementPaging' }),
)

export type ReviewManagementPaging = v.InferOutput<typeof ReviewManagementPagingSchema>

export const ReviewManagementPagedListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        paging: ReviewManagementPagingSchema,
        reviews: v.pipe(
          v.nullable(v.array(ReviewManagementDataSchema)),
          v.description('The current page of reviews'),
        ),
      }),
    ),
    v.description(
      'Represents a page of reviews plus data about the overall result set. E.g. total number of results for the search.',
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ReviewManagementPagedList' }),
)

export type ReviewManagementPagedList = v.InferOutput<typeof ReviewManagementPagedListSchema>

export const RichMediaImageBatchResponseSchema = v.pipe(
  v.pipe(
    v.object({
      batchStatus: v.pipe(
        v.picklist(['Queued', 'Running', 'Succeeded', 'PartiallySucceeded', 'Failed', 'Cancelled']),
        v.description('The status of batch request'),
      ),
      images: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.object({
                failureReason: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Can contain additional information about image publishing failure',
                    ),
                  ),
                ),
                imageContext: v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
                  ),
                ),
                imageStatus: v.pipe(
                  v.picklist(['Succeeded', 'Failed']),
                  v.description('The status of individual image'),
                ),
                sourceImageUrl: v.pipe(
                  v.string(),
                  v.description(
                    'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
                  ),
                ),
                urlTemplate: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Image URL template that can be used to access the image. Mandatory transformations are already baked in the URL template. The {transformations} placeholder can be replaced with additional Cloudinary transformations that suit your need (e.g. height, width etc). For more details see https://cloudinary.com/documentation/image_transformations',
                    ),
                  ),
                ),
              }),
            ),
            v.maxLength(500),
          ),
          v.description('The array of images in the batch'),
        ),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RichMediaImageBatchResponse' }),
)

export type RichMediaImageBatchResponse = v.InferOutput<typeof RichMediaImageBatchResponseSchema>

export const RichMediaImagePublishRequestSchema = v.pipe(
  v.pipe(
    v.object({
      imageType: v.pipe(
        v.string(),
        v.description(
          'Image type of published images. Must match an image type defined in the metadata for your client.',
        ),
      ),
      images: v.pipe(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                imageContext: v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
                  ),
                ),
                sourceImageUrl: v.pipe(
                  v.string(),
                  v.description(
                    'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
                  ),
                ),
              }),
            ),
          ),
          v.minLength(1),
          v.maxLength(500),
        ),
        v.description('The array of images to publish.'),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'RichMediaImagePublishRequest' }),
)

export type RichMediaImagePublishRequest = v.InferOutput<typeof RichMediaImagePublishRequestSchema>

export const SearchByConsumerResponseSchema = v.pipe(
  v.partial(
    v.object({
      cards: v.array(
        v.partial(
          v.object({
            amount: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            pan: v.string(),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchByConsumerResponse' }),
)

export type SearchByConsumerResponse = v.InferOutput<typeof SearchByConsumerResponseSchema>

export const SearchByPanResponseSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pan: v.string(),
      redemptionHistory: v.array(
        v.partial(
          v.object({
            consumerId: v.string(),
            redeemedOn: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            status: v.picklist(['Redeemed', 'Failed']),
            statusDetails: v.string(),
            transactionId: v.string(),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchByPanResponse' }),
)

export type SearchByPanResponse = v.InferOutput<typeof SearchByPanResponseSchema>

export const LocalDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[01]|0[1-9]|[12][0-9])T(2[0-3]|[01][0-9]):([0-5][0-9]):([0-5][0-9])(\.[0-9]+)?$/,
      ),
    ),
    v.description(
      'A local date time object, conforming to `ISO-8601`, but with only a partial time representation and no time offset.',
    ),
  ),
  v.metadata({ ref: 'local-date-time' }),
)

export type LocalDateTime = v.InferOutput<typeof LocalDateTimeSchema>

export const SearchRestaurantSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.partial(
        v.object({
          City: v.string(),
          FirstLine: v.string(),
          Latitude: v.number(),
          Longitude: v.number(),
          Postcode: v.string(),
        }),
      ),
      Badges: v.array(v.object({})),
      BrandName: v.string(),
      City: v.string(),
      CollectionMenuId: v.nullable(v.number()),
      CuisineTypes: v.array(v.partial(v.object({ Id: v.number(), IsTopCuisine: v.boolean() }))),
      Cuisines: v.array(v.partial(v.object({ Name: v.string(), SeoName: v.string() }))),
      Deals: v.array(
        v.partial(
          v.object({
            Description: v.string(),
            DiscountPercent: v.number(),
            OfferType: v.string(),
            QualifyingPrice: v.number(),
          }),
        ),
      ),
      DefaultDisplayRank: v.number(),
      DeliveryChargeBands: v.array(
        v.partial(
          v.object({ BasketThresholdPrice: v.number(), DeliveryChargeBelowThreshold: v.number() }),
        ),
      ),
      DeliveryCost: v.number(),
      DeliveryEtaMinutes: v.partial(
        v.object({
          Approximate: v.nullable(v.number()),
          RangeLower: v.number(),
          RangeUpper: v.number(),
        }),
      ),
      DeliveryMenuId: v.number(),
      DeliveryOpeningTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      DeliveryOpeningTimeLocal: LocalDateTimeSchema,
      DeliveryOpeningTimeUtc: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      DeliveryStartTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      DeliveryTime: v.nullable(v.number()),
      DeliveryTimeMinutes: v.nullable(v.number()),
      DeliveryWorkingTimeMinutes: v.number(),
      DeliveryZipcode: v.nullable(v.string()),
      Description: v.string(),
      DriveDistance: v.number(),
      DriveInfoCalculated: v.boolean(),
      HygieneRating: v.nullable(v.number()),
      Id: v.number(),
      IsBrand: v.boolean(),
      IsCloseBy: v.boolean(),
      IsCollection: v.boolean(),
      IsDelivery: v.boolean(),
      IsFreeDelivery: v.boolean(),
      IsHalal: v.boolean(),
      IsNew: v.boolean(),
      IsOpenNow: v.boolean(),
      IsOpenNowForCollection: v.boolean(),
      IsOpenNowForDelivery: v.boolean(),
      IsOpenNowForPreorder: v.boolean(),
      IsPremier: v.boolean(),
      IsSponsored: v.boolean(),
      IsTemporarilyOffline: v.boolean(),
      IsTemporaryBoost: v.boolean(),
      IsTestRestaurant: v.boolean(),
      LastUpdated: LocalDateTimeSchema,
      Latitude: v.number(),
      Logo: v.array(v.partial(v.object({ StandardResolutionURL: v.string() }))),
      LogoUrl: v.string(),
      Longitude: v.number(),
      MinimumDeliveryValue: v.number(),
      Name: v.string(),
      NewnessDate: LocalDateTimeSchema,
      NumberOfRatings: v.number(),
      OfferPercent: v.number(),
      Offers: v.array(v.any()),
      OpeningTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      OpeningTimeIso: LocalDateTimeSchema,
      OpeningTimeLocal: LocalDateTimeSchema,
      OpeningTimeUtc: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      OpeningTimes: v.array(v.object({})),
      Postcode: v.string(),
      Rating: v.partial(
        v.object({ Average: v.number(), Count: v.number(), StarRating: v.number() }),
      ),
      RatingAverage: v.number(),
      RatingStars: v.number(),
      ReasonWhyTemporarilyOffline: v.string(),
      Score: v.number(),
      ScoreMetaData: v.array(v.partial(v.object({ Key: v.string(), Value: v.string() }))),
      SecondDateRank: v.number(),
      SecondDateRanking: v.number(),
      SendsOnItsWayNotifications: v.boolean(),
      ServiceableAreas: v.array(v.object({})),
      ShowSmiley: v.boolean(),
      SmileyDate: v.nullable(v.object({})),
      SmileyElite: v.boolean(),
      SmileyResult: v.nullable(v.object({})),
      SmileyUrl: v.nullable(v.object({})),
      SponsoredPosition: v.number(),
      Tags: v.array(v.string()),
      UniqueName: v.string(),
      Url: v.string(),
    }),
  ),
  v.metadata({ ref: 'SearchRestaurant' }),
)

export type SearchRestaurant = v.InferOutput<typeof SearchRestaurantSchema>

export const SearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CuisineSets: v.array(
          v.partial(
            v.object({
              Cuisines: v.array(v.partial(v.object({ Name: v.string(), SeoName: v.string() }))),
              Id: v.string(),
              Name: v.string(),
              Type: v.string(),
            }),
          ),
        ),
        Dishes: v.array(
          v.partial(
            v.object({
              Best: v.array(
                v.partial(
                  v.object({
                    FullName: v.pipe(v.string(), v.description('The full name of the product')),
                    Price: v.pipe(v.number(), v.description('The price of the product')),
                    ProductId: v.pipe(
                      v.number(),
                      v.description(
                        'Deprecated field no longer populated, but retained for backwards compatibility with clients',
                      ),
                    ),
                    StrProductId: v.pipe(v.string(), v.description('The id of the product')),
                  }),
                ),
              ),
              RestaurantId: v.number(),
              Similar: v.array(
                v.partial(
                  v.object({ FullName: v.string(), Price: v.number(), ProductId: v.number() }),
                ),
              ),
            }),
          ),
        ),
        MetaData: v.partial(
          v.object({
            Area: v.string(),
            CanonicalName: v.string(),
            CuisineDetails: v.array(
              v.partial(v.object({ Name: v.string(), SeoName: v.string(), Total: v.number() })),
            ),
            District: v.string(),
            Latitude: v.pipe(v.number(), v.description('The latitude of the search location')),
            Longitude: v.pipe(v.number(), v.description('The longitude of the search location')),
            Postcode: v.string(),
            ResultCount: v.number(),
            SearchedTerms: v.nullable(v.object({})),
            TagDetails: v.array(
              v.partial(
                v.object({
                  BackgroundColour: v.string(),
                  Colour: v.string(),
                  DisplayName: v.string(),
                  Key: v.string(),
                  Priority: v.number(),
                }),
              ),
            ),
          }),
        ),
        RestaurantSets: v.array(
          v.partial(
            v.object({
              Id: v.string(),
              Name: v.string(),
              Restaurants: v.array(
                v.partial(
                  v.object({
                    Id: v.number(),
                    Metadata: v.array(v.partial(v.object({ Key: v.string(), Value: v.string() }))),
                  }),
                ),
              ),
              Type: v.string(),
            }),
          ),
        ),
        Restaurants: v.array(SearchRestaurantSchema),
        ShortResultText: v.string(),
        Views: v.array(
          v.partial(
            v.object({
              Components: v.partial(
                v.object({
                  Id: v.string(),
                  TemplateName: v.string(),
                  TrackingId: v.string(),
                  Type: v.string(),
                  ViewData: v.object({}),
                }),
              ),
              Target: v.string(),
            }),
          ),
        ),
        area: v.string(),
        deliveryFees: v.pipe(
          v.partial(
            v.object({
              restaurants: v.pipe(
                v.record(v.string(), RestaurantDeliveryFeesSchema),
                v.description('Dictionary of `restaurantIds` to delivery fees.'),
              ),
            }),
          ),
          v.description('Information related to delivery fees.'),
        ),
        promotedPlacement: v.pipe(
          v.partial(
            v.object({
              filteredSearchPromotedLimit: v.pipe(
                v.number(),
                v.description('How many restaurants to promote when search is filtered'),
              ),
              rankedIds: v.pipe(
                v.array(v.number()),
                v.description('Restaurants that can be promoted, in preferred order'),
              ),
              restaurants: v.pipe(
                v.record(v.string(), RestaurantPromotedPlacementInfoSchema),
                v.description('Dictionary of `restaurantIds` to promoted placement info.'),
              ),
            }),
          ),
          v.description('Information related to promoted placement restaurants.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'SearchResponse' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const SearchWebResponseSchema = v.pipe(
  v.partial(
    v.object({
      Closed: v.array(SearchRestaurantSchema),
      Offline: v.array(SearchRestaurantSchema),
      Open: v.array(SearchRestaurantSchema),
    }),
  ),
  v.metadata({ ref: 'SearchWebResponse' }),
)

export type SearchWebResponse = v.InferOutput<typeof SearchWebResponseSchema>

export const SecretsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      secrets: v.pipe(
        v.nullable(
          v.record(
            v.string(),
            v.pipe(
              v.record(v.string(), v.pipe(v.string(), v.description('Secret value'))),
              v.description('Key of a single secret'),
            ),
          ),
        ),
        v.description('Dictionary of secrets providers available'),
      ),
    }),
  ),
  v.metadata({ ref: 'SecretsResponse' }),
)

export type SecretsResponse = v.InferOutput<typeof SecretsResponseSchema>

export const SendSmsRequestSchema = v.pipe(
  v.partial(
    v.strictObject({ message: v.pipe(v.nullable(v.string()), v.description('Message to send')) }),
  ),
  v.metadata({ ref: 'SendSmsRequest' }),
)

export type SendSmsRequest = v.InferOutput<typeof SendSmsRequestSchema>

export const SendSmsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      mobileNumberUsed: v.pipe(
        v.nullable(v.string()),
        v.description('Mobile number to which message were sent'),
      ),
    }),
  ),
  v.metadata({ ref: 'SendSmsResponse' }),
)

export type SendSmsResponse = v.InferOutput<typeof SendSmsResponseSchema>

export const ServiceTimesCollectionSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        end: v.pipe(
          v.pipe(v.string(), v.regex(/^([0-1]\d|2[0-3]):[0-5]\d$:[0-5]\d$/)),
          v.description(
            "Local end time of the slot in hh:mm:ss format. The end time occurs on the next day if less than or equal to the start time. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
          ),
        ),
        start: v.pipe(
          v.pipe(v.string(), v.regex(/^([0-1]\d|2[0-3]):[0-5]\d$:[0-5]\d$/)),
          v.description(
            "Start time of the slot in hh:mm:ss format. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
          ),
        ),
      }),
    ),
  ),
  v.metadata({ ref: 'ServiceTimesCollection' }),
)

export type ServiceTimesCollection = v.InferOutput<typeof ServiceTimesCollectionSchema>

export const ServiceTimesServicesSchema = v.pipe(
  v.partial(
    v.object({
      collection: v.pipe(
        ServiceTimesCollectionSchema,
        v.description('The times at which customers can collect from the restaurant'),
      ),
      delivery: v.pipe(
        ServiceTimesCollectionSchema,
        v.description('The times at which the restaurant can provide delivery'),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceTimesServices' }),
)

export type ServiceTimesServices = v.InferOutput<typeof ServiceTimesServicesSchema>

export const ServiceTimesDaysSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        friday: v.pipe(ServiceTimesServicesSchema, v.description('Service times for Fridays')),
        monday: v.pipe(ServiceTimesServicesSchema, v.description('Service times for Mondays')),
        saturday: v.pipe(ServiceTimesServicesSchema, v.description('Service times for Saturdays')),
        sunday: v.pipe(ServiceTimesServicesSchema, v.description('Service times for Sundays')),
        thursday: v.pipe(ServiceTimesServicesSchema, v.description('Service times for Thursdays')),
        tuesday: v.pipe(ServiceTimesServicesSchema, v.description('Service times for Tuesdays')),
        wednesday: v.pipe(
          ServiceTimesServicesSchema,
          v.description('Service times for Wednesdays'),
        ),
      }),
    ),
    v.description('The desired times at which a restaurant is in service'),
  ),
  v.metadata({ ref: 'ServiceTimesDays' }),
)

export type ServiceTimesDays = v.InferOutput<typeof ServiceTimesDaysSchema>

export const ServiceTimesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        serviceTimes: v.pipe(
          ServiceTimesDaysSchema,
          v.description('The desired times at which a restaurant is in service'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ServiceTimes' }),
)

export type ServiceTimes = v.InferOutput<typeof ServiceTimesSchema>

export const ServiceTypeSchema = v.pipe(
  v.pipe(v.union([v.literal(1), v.literal(2)]), v.description('')),
  v.metadata({ ref: 'ServiceType' }),
)

export type ServiceType = v.InferOutput<typeof ServiceTypeSchema>

export const SetPaymentModeRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      paymentMode: v.pipe(
        v.nullable(v.picklist(['CardOnly', 'CardAndCash'])),
        v.description('New payment mode'),
      ),
    }),
  ),
  v.metadata({ ref: 'SetPaymentModeRequest' }),
)

export type SetPaymentModeRequest = v.InferOutput<typeof SetPaymentModeRequestSchema>

export const SetProductsOfflineRequestSchema = v.pipe(
  v.object({
    NextAvailableAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time when products should be brought back online. This may be delayed by up to 5 minutes. There is no upper time limit.',
      ),
    ),
    ProductIds: v.pipe(v.array(v.string()), v.description('Product ids to set offline.')),
    RequestedBy: v.pipe(
      v.string(),
      v.description('Consists of information about who requested changes.'),
    ),
  }),
  v.metadata({ ref: 'SetProductsOfflineRequest' }),
)

export type SetProductsOfflineRequest = v.InferOutput<typeof SetProductsOfflineRequestSchema>

export const SetProductsOnlineRequestSchema = v.pipe(
  v.object({
    ProductIds: v.pipe(v.array(v.string()), v.description('Product IDs to set online.')),
    RequestedBy: v.pipe(
      v.string(),
      v.description('Consists of information about who requested changes.'),
    ),
  }),
  v.metadata({ ref: 'SetProductsOnlineRequest' }),
)

export type SetProductsOnlineRequest = v.InferOutput<typeof SetProductsOnlineRequestSchema>

export const SetupOrderpadRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      phoneNumber: v.pipe(v.nullable(v.string()), v.description('Callback phone number')),
      postCode: v.pipe(v.nullable(v.string()), v.description('Set up postcode')),
      setupType: v.pipe(OrderpadSetupTypeSchema, v.description('Orderpad set up type')),
    }),
  ),
  v.metadata({ ref: 'SetupOrderpadRequest' }),
)

export type SetupOrderpadRequest = v.InferOutput<typeof SetupOrderpadRequestSchema>

export const SkipMenuEditorGatewayRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        query: v.pipe(v.string(), v.description('GraphQL statement')),
        variables: v.pipe(v.object({}), v.description('variables used in query')),
      }),
    ),
    v.description('GraphQL request'),
  ),
  v.metadata({ ref: 'SkipMenuEditorGatewayRequest' }),
)

export type SkipMenuEditorGatewayRequest = v.InferOutput<typeof SkipMenuEditorGatewayRequestSchema>

export const SkipMenuEditorGatewayResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.object({}), v.description('GraphQL data response')),
        errors: v.pipe(v.array(v.object({})), v.description('GraphQL errors response')),
      }),
    ),
    v.description('GraphQL response'),
  ),
  v.metadata({ ref: 'SkipMenuEditorGatewayResponse' }),
)

export type SkipMenuEditorGatewayResponse = v.InferOutput<
  typeof SkipMenuEditorGatewayResponseSchema
>

export const TakeOfflineRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      comment: v.pipe(v.nullable(v.string()), v.description('Any additional information')),
      tempOfflineType: v.pipe(
        v.nullable(v.picklist(['TempOffline', 'ClosedToday'])),
        v.description('Identifier of the reason for taking the restaurant offline'),
      ),
    }),
  ),
  v.metadata({ ref: 'TakeOfflineRequest' }),
)

export type TakeOfflineRequest = v.InferOutput<typeof TakeOfflineRequestSchema>

export const TakeProductOffTheMenuCommandSchema = v.pipe(
  v.partial(
    v.strictObject({
      createdBy: v.pipe(
        v.nullable(v.string()),
        v.description('Application which requested operation e.g. Orderpad, RestaurantApp'),
      ),
      productIds: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of product Ids to be taken offline'),
      ),
      requestedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Request date and time in ISO 8601 format'),
      ),
    }),
  ),
  v.metadata({ ref: 'TakeProductOffTheMenuCommand' }),
)

export type TakeProductOffTheMenuCommand = v.InferOutput<typeof TakeProductOffTheMenuCommandSchema>

export const Takeaway400ErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('A description of the error.')),
        errorCode: v.pipe(
          v.string(),
          v.description(
            'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          ),
        ),
        validationErrors: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.partial(
                v.object({
                  errors: v.pipe(v.array(v.string()), v.description('Error explanation.')),
                }),
              ),
              v.description('Field name that contains error.'),
            ),
          ),
          v.description('Validation error messages for each field.'),
        ),
      }),
    ),
    v.description('A HTTP 400 error response'),
  ),
  v.metadata({ ref: 'Takeaway400ErrorResponse' }),
)

export type Takeaway400ErrorResponse = v.InferOutput<typeof Takeaway400ErrorResponseSchema>

export const Takeaway4XXErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('A description of the error.')),
        errorCode: v.pipe(
          v.string(),
          v.description(
            'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          ),
        ),
      }),
    ),
    v.description('A HTTP 4xx error response'),
  ),
  v.metadata({ ref: 'Takeaway4XXErrorResponse' }),
)

export type Takeaway4XXErrorResponse = v.InferOutput<typeof Takeaway4XXErrorResponseSchema>

export const Takeaway500ErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('A description of the error.')),
        errorCode: v.pipe(
          v.string(),
          v.description(
            'A value that helps identify this response back to logs, so we can easily find this specific fault.',
          ),
        ),
      }),
    ),
    v.description('A HTTP 500 error response'),
  ),
  v.metadata({ ref: 'Takeaway500ErrorResponse' }),
)

export type Takeaway500ErrorResponse = v.InferOutput<typeof Takeaway500ErrorResponseSchema>

export const TokenRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        client_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Only required if the client is not authenticating with the same authorisation server.',
          ),
        ),
        code: v.pipe(
          v.string(),
          v.description('The authorisation code received from the authorisation server.'),
        ),
        code_verifier: v.pipe(
          v.nullable(v.string()),
          v.description(
            'High-entropy cryptographic random string with a minimum length of 43 characters and a maximum length of 128 characters.',
          ),
        ),
        grant_type: v.pipe(
          v.string(),
          v.description('OAuth grant type. Value MUST be set to `authorization_code`.'),
        ),
        redirect_uri: v.pipe(
          v.string(),
          v.description('URI to form the path for a redirect response.'),
        ),
      }),
    ),
    v.description('The request object for retrieving an access token.'),
    v.metadata({
      examples: [
        {
          client_id: 'example_clientid',
          code: 'D4DE0039-8193-48A1-BA2D-49E6F0C8ADFF',
          code_verifier: 'kPjhpIVnKGBq3YvnjLDBo65pi91YI4ReJoRV1WMryJa',
          grant_type: 'authorization_code',
          redirect_uri: 'example.com',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'TokenRequest' }),
)

export type TokenRequest = v.InferOutput<typeof TokenRequestSchema>

export const TokenRequestErrorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          v.string(),
          v.description(
            'Error code. Can be one of: `invalid_request`, `invalid_client`, `invalid_grant`, `unauthorized_client`, `unsupported_grant_type`, `invalid_scope`.',
          ),
        ),
      }),
    ),
    v.description('The error response object for token request endpoint.'),
    v.metadata({ examples: [{ error: 'invalid_request' }] }),
  ),
  v.metadata({ ref: 'TokenRequestErrorResponse' }),
)

export type TokenRequestErrorResponse = v.InferOutput<typeof TokenRequestErrorResponseSchema>

export const TokenRequestSuccessResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ access_token: v.pipe(v.string(), v.description('The JWT access token.')) }),
    ),
    v.description('The success response object for token request endpoint.'),
    v.metadata({
      examples: [
        {
          access_token:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'TokenRequestSuccessResponse' }),
)

export type TokenRequestSuccessResponse = v.InferOutput<typeof TokenRequestSuccessResponseSchema>

export const TwiMLResultSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.string(),
        v.description('set of special TwiML instructions defined by Twilio that will be executed'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'TwiMLResult' }),
)

export type TwiMLResult = v.InferOutput<typeof TwiMLResultSchema>

export const TwilioDebuggingEventRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountSid: v.pipe(
          v.string(),
          v.description('Unique identifier of the account that generated the Debugger event'),
          v.metadata({ examples: ['ACxxxxxxxxxxxxxxxxxxxxxxxx'] }),
        ),
        level: v.pipe(
          v.string(),
          v.description('Severity of the Debugger event. Possible values are Error and Warning'),
          v.metadata({ examples: ['Error'] }),
        ),
        parentAccountSid: v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the Parent Account. This parameter only exists if the above account is a sub account',
          ),
          v.metadata({ examples: ['ACxxxxxxxxxxxxxxxxxxxxxxxx'] }),
        ),
        payload: v.pipe(
          v.string(),
          v.description(
            'JSON data specific to the Debugging Event. More details - https://www.twilio.com/docs/usage/troubleshooting/debugging-event-webhooks#payload',
          ),
          v.metadata({
            examples: [
              '{resource_sid: CAxxxx, service_sid: SSxxxx, error_code: 13227 ,webhook: null, more_info: {  Msg : No International Permission. , ErrorCode : 13227 , LogLevel : WARN }}',
            ],
          }),
        ),
        payloadType: v.pipe(
          v.string(),
          v.description('Type of the payload'),
          v.metadata({ examples: ['application/json'] }),
        ),
        sid: v.pipe(
          v.string(),
          v.description('Unique identifier of the Debugger event'),
          v.metadata({ examples: ['NOxxxxx'] }),
        ),
        timestamp: v.pipe(
          v.string(),
          v.description('Time of occurrence of the Debugger event'),
          v.metadata({ examples: ['2020-01-01T23:28:54.000Z'] }),
        ),
      }),
    ),
    v.description('Information about errors and warnings which could occur on Twilio account'),
  ),
  v.metadata({ ref: 'TwilioDebuggingEventRequest' }),
)

export type TwilioDebuggingEventRequest = v.InferOutput<typeof TwilioDebuggingEventRequestSchema>

export const TwilioIncomingMessageCallbackRequestSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('The body of the text message being sent')),
      from: v.pipe(v.string(), v.description('The number of the sender in E.164 format')),
    }),
  ),
  v.metadata({ ref: 'TwilioIncomingMessageCallbackRequest' }),
)

export type TwilioIncomingMessageCallbackRequest = v.InferOutput<
  typeof TwilioIncomingMessageCallbackRequestSchema
>

export const TwilioIncomingVoiceCallbackRequestSchema = v.pipe(
  v.partial(
    v.object({
      digits: v.pipe(v.string(), v.description('Any digits the caller has entered on their phone')),
      from: v.pipe(v.string(), v.description('The number of the caller in E.164 format')),
    }),
  ),
  v.metadata({ ref: 'TwilioIncomingVoiceCallbackRequest' }),
)

export type TwilioIncomingVoiceCallbackRequest = v.InferOutput<
  typeof TwilioIncomingVoiceCallbackRequestSchema
>

export const TwilioInteractionCallbackRequestSchema = v.pipe(
  v.partial(
    v.object({
      inboundParticipantSid: v.pipe(
        v.string(),
        v.description('The SID of the inbound Participant resource'),
      ),
      inboundResourceSid: v.pipe(v.string(), v.description('The SID of the inbound resource')),
      inboundResourceStatus: v.pipe(
        v.string(),
        v.description('The inbound resource status of the Interaction'),
      ),
      inboundResourceType: v.pipe(v.string(), v.description('The inbound resource type')),
      inboundResourceUrl: v.pipe(
        v.string(),
        v.description('The URL of the Twilio inbound resource'),
      ),
      interactionAccountSid: v.pipe(
        v.string(),
        v.description('The SID of the Account that created the Interaction resource'),
      ),
      interactionData: v.pipe(
        v.string(),
        v.description('A JSON string that includes the message body of message interactions'),
      ),
      interactionDateCreated: v.pipe(
        v.string(),
        v.description('The date and time when the resource was created'),
      ),
      interactionDateUpdated: v.pipe(
        v.string(),
        v.description('The date and time when the resource was last updated'),
      ),
      interactionServiceSid: v.pipe(
        v.string(),
        v.description('The SID of the parent Service resource'),
      ),
      interactionSessionSid: v.pipe(
        v.string(),
        v.description('The SID of the parent Session resource'),
      ),
      interactionSid: v.pipe(
        v.string(),
        v.description('The unique string to identify the Interaction resource'),
      ),
      interactionType: v.pipe(v.string(), v.description('The Type of the Interaction')),
      outboundParticipantSid: v.pipe(
        v.string(),
        v.description('The SID of the outbound Participant'),
      ),
      outboundResourceSid: v.pipe(v.string(), v.description('The SID of the outbound resource')),
      outboundResourceStatus: v.pipe(
        v.string(),
        v.description('The outbound resource status of the Interaction'),
      ),
      outboundResourceType: v.pipe(v.string(), v.description('The outbound resource type')),
      outboundResourceUrl: v.pipe(
        v.string(),
        v.description('The URL of the Twilio outbound resource'),
      ),
    }),
  ),
  v.metadata({ ref: 'TwilioInteractionCallbackRequest' }),
)

export type TwilioInteractionCallbackRequest = v.InferOutput<
  typeof TwilioInteractionCallbackRequestSchema
>

export const TwilioProxyOutOfSessionCallbackRequestSchema = v.pipe(
  v.partial(
    v.object({
      callSid: v.pipe(
        v.string(),
        v.description('A unique identifier for the call, generated by Twilio'),
      ),
      from: v.pipe(
        v.string(),
        v.description('The number the call or text message is from in E.164 format'),
      ),
      sessionDateEnded: v.pipe(
        v.nullable(v.string()),
        v.description('The date and time in which the proxy session ended'),
      ),
      sessionSid: v.pipe(
        v.string(),
        v.description('A unique identifier for the proxy session, generated by Twilio'),
      ),
      smsSid: v.pipe(
        v.string(),
        v.description('A unique identifier for the sms, generated by Twilio'),
      ),
    }),
  ),
  v.metadata({ ref: 'TwilioProxyOutOfSessionCallbackRequest' }),
)

export type TwilioProxyOutOfSessionCallbackRequest = v.InferOutput<
  typeof TwilioProxyOutOfSessionCallbackRequestSchema
>

export const UnauthorisedMarketingResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      MarketingErrorResponseSchema,
      v.pipe(v.partial(v.strictObject({})), v.description('401 Unauthorised Returned')),
    ]),
    v.metadata({
      examples: [
        {
          errors: [{ description: 'Unauthorised', errorCode: '401' }],
          faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
          message: 'Unauthorised',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'UnauthorisedMarketingResponse' }),
)

export type UnauthorisedMarketingResponse = v.InferOutput<
  typeof UnauthorisedMarketingResponseSchema
>

export const UpdateModifierSchema = v.pipe(
  v.partial(v.object({ ModifierId: v.string(), Quantity: v.number() })),
  v.metadata({ ref: 'UpdateModifier' }),
)

export type UpdateModifier = v.InferOutput<typeof UpdateModifierSchema>

export const UpdateModifierGroupSchema = v.pipe(
  v.partial(v.object({ ModifierGroupId: v.string(), Modifiers: v.array(UpdateModifierSchema) })),
  v.metadata({ ref: 'UpdateModifierGroup' }),
)

export type UpdateModifierGroup = v.InferOutput<typeof UpdateModifierGroupSchema>

export const UpdateRemovedIngredientSchema = v.pipe(
  v.partial(v.object({ Details: v.string() })),
  v.metadata({ ref: 'UpdateRemovedIngredient' }),
)

export type UpdateRemovedIngredient = v.InferOutput<typeof UpdateRemovedIngredientSchema>

export const UpdateAddedProductSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.pipe(v.string(), v.description('`YYYY-MM-DDThh:mm:ssZ (UTC)`')),
      ModifierGroups: v.nullable(v.array(UpdateModifierGroupSchema)),
      ProductId: v.string(),
      Quantity: v.number(),
      RemovedIngredients: v.nullable(v.array(UpdateRemovedIngredientSchema)),
    }),
  ),
  v.metadata({ ref: 'UpdateAddedProduct' }),
)

export type UpdateAddedProduct = v.InferOutput<typeof UpdateAddedProductSchema>

export const UpdateDealGroupSchema = v.pipe(
  v.partial(v.object({ DealGroupId: v.string(), Products: v.array(UpdateAddedProductSchema) })),
  v.metadata({ ref: 'UpdateDealGroup' }),
)

export type UpdateDealGroup = v.InferOutput<typeof UpdateDealGroupSchema>

export const UpdateAddedDealSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.pipe(v.string(), v.description('`YYYY-MM-DDThh:mm:ssZ (UTC)`')),
      DealGroups: v.array(UpdateDealGroupSchema),
      ProductId: v.string(),
      Quantity: v.number(),
    }),
  ),
  v.metadata({ ref: 'UpdateAddedDeal' }),
)

export type UpdateAddedDeal = v.InferOutput<typeof UpdateAddedDealSchema>

export const UpdateRemovedSchema = v.pipe(
  v.partial(
    v.object({
      BasketProductId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for a product in the basket. This is needed to support complex products to make sure remove/update is applied to the correct product.',
        ),
      ),
      Date: v.pipe(v.string(), v.description('`YYYY-MM-DDThh:mm:ssZ (UTC)`')),
    }),
  ),
  v.metadata({ ref: 'UpdateRemoved' }),
)

export type UpdateRemoved = v.InferOutput<typeof UpdateRemovedSchema>

export const UpdateQuantitySchema = v.pipe(
  v.partial(
    v.object({
      Change: v.pipe(v.number(), v.description('Value to apply to existing quantity.')),
      Total: v.pipe(v.number(), v.description('Value that replaces the current quantity.')),
    }),
  ),
  v.metadata({ ref: 'UpdateQuantity' }),
)

export type UpdateQuantity = v.InferOutput<typeof UpdateQuantitySchema>

export const UpdateUpdatedDealSchema = v.pipe(
  v.partial(
    v.object({
      BasketProductId: v.string(),
      Date: v.pipe(v.string(), v.description('`YYYY-MM-DDThh:mm:ssZ (UTC)`')),
      DealGroups: v.array(UpdateDealGroupSchema),
      Quantity: v.object({}),
    }),
  ),
  v.metadata({ ref: 'UpdateUpdatedDeal' }),
)

export type UpdateUpdatedDeal = v.InferOutput<typeof UpdateUpdatedDealSchema>

export const UpdateDealSchema = v.pipe(
  v.partial(
    v.object({
      Added: v.nullable(v.array(UpdateAddedDealSchema)),
      Removed: v.nullable(v.array(UpdateRemovedSchema)),
      Updated: v.nullable(v.array(UpdateUpdatedDealSchema)),
    }),
  ),
  v.metadata({ ref: 'UpdateDeal' }),
)

export type UpdateDeal = v.InferOutput<typeof UpdateDealSchema>

export const UpdateLocationSchema = v.pipe(
  v.partial(
    v.object({
      GeoLocation: v.nullable(
        v.partial(
          v.object({
            Date: v.string(),
            Value: v.pipe(
              v.partial(v.object({ Latitude: v.number(), Longitude: v.number() })),
              v.description('Not available across platform yet, but applied for future proofing.'),
            ),
          }),
        ),
      ),
      ZipCode: v.nullable(v.partial(v.object({ Date: v.string(), Value: v.string() }))),
    }),
  ),
  v.metadata({ ref: 'UpdateLocation' }),
)

export type UpdateLocation = v.InferOutput<typeof UpdateLocationSchema>

export const UpdateMenuItemRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Category: v.pipe(CategoryRequestSchema, v.description('Category')),
        Description: v.pipe(v.string(), v.description('Description')),
        HasAllergens: v.pipe(v.boolean(), v.description('Whether this item has allergens')),
        Id: v.pipe(v.string(), v.description('Id')),
        Labels: v.pipe(v.array(v.string()), v.description('Labels')),
        Name: v.pipe(v.string(), v.description('Name')),
        OptionGroups: v.pipe(
          v.array(UpdateModifierGroupRequestSchema),
          v.description('Option Groups'),
        ),
        PreferenceGroups: v.pipe(
          v.array(UpdateModifierGroupRequestSchema),
          v.description('Preference Groups'),
        ),
        ReceiptNumber: v.pipe(v.string(), v.description('The receipt or kitchen number')),
        Variations: v.pipe(
          v.array(UpdateMenuItemVariationRequestSchema),
          v.description('Variations'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'UpdateMenuItemRequest' }),
)

export type UpdateMenuItemRequest = v.InferOutput<typeof UpdateMenuItemRequestSchema>

export const UpdateOrderAddressRequestSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({
        address: v.pipe(
          v.array(v.string()),
          v.description("An array of strings containing lines of the customer's order address."),
        ),
        city: v.pipe(
          v.string(),
          v.description("String value containing the city name of the customer's order address."),
        ),
        email: v.pipe(v.string(), v.description("The customer's email address.")),
        geoPosition: v.pipe(
          v.nullable(OrderGeoPositionSchema),
          v.description(
            "Geoposition object containing latitude and longitude values for the customer's order address",
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description("The customer's name."))),
        phoneNumber: v.pipe(v.string(), v.description("The customer's phone number.")),
        polygonName: v.pipe(
          v.string(),
          v.description(
            "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
          ),
        ),
        postCode: v.pipe(
          v.string(),
          v.description("String value containing the postcode of the customer's order address."),
        ),
        serviceType: v.optional(
          v.pipe(
            v.picklist(['delivery', 'collection']),
            v.description('Service Type associated with the order details.'),
          ),
        ),
      }),
      v.check((input) => ['orderable'].every((key) => key in input)),
    ),
    v.description('The request object for setting the order address of a basket.'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'UpdateOrderAddressRequest' }),
)

export type UpdateOrderAddressRequest = v.InferOutput<typeof UpdateOrderAddressRequestSchema>

export const UpdateOrderDetailsSchema = v.pipe(
  v.partial(v.object({ Location: v.nullable(UpdateLocationSchema) })),
  v.metadata({ ref: 'UpdateOrderDetails' }),
)

export type UpdateOrderDetails = v.InferOutput<typeof UpdateOrderDetailsSchema>

export const UpdateOrderTimeRequestSchema = v.pipe(
  v.pipe(
    v.object({
      asap: v.pipe(
        v.boolean(),
        v.description('True if the user has selected as soon as possible on the order, else false'),
      ),
      dateTime: v.pipe(v.string(), v.description('The order time to set for the basket.')),
      menuId: v.pipe(
        v.string(),
        v.description('The menu id that orderability of a basket is calculated against'),
      ),
    }),
    v.description('The request object for setting the order time for a basket.'),
    v.metadata({
      examples: [{ asap: true, dateTime: '2020-02-05T16:26:30+0000', menuId: '12345' }],
    }),
  ),
  v.metadata({ ref: 'UpdateOrderTimeRequest' }),
)

export type UpdateOrderTimeRequest = v.InferOutput<typeof UpdateOrderTimeRequestSchema>

export const UpdatePasswordResetFlowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessCode: v.pipe(v.string(), v.description('The One Time Access Code (OTAC).')),
        expiry: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The expiry of the OTAC.'),
          v.metadata({ examples: ['2021-01-20T19:35:13.643Z'] }),
        ),
      }),
    ),
    v.metadata({
      examples: [
        { accessCode: '8It2lEaJjG82nJtxO00Iab0CoF0=', expiry: '2021-01-20T19:35:13.643Z' },
      ],
    }),
  ),
  v.metadata({ ref: 'UpdatePasswordResetFlowResponse' }),
)

export type UpdatePasswordResetFlowResponse = v.InferOutput<
  typeof UpdatePasswordResetFlowResponseSchema
>

export const UpdateUpdatedProductSchema = v.pipe(
  v.partial(
    v.object({
      BasketProductId: v.string(),
      Date: v.pipe(v.string(), v.description('`YYYY-MM-DDThh:mm:ssZ (UTC)`')),
      ModifierGroups: v.nullable(v.array(UpdateModifierGroupSchema)),
      Quantity: v.object({}),
      RemovedIngredients: v.nullable(v.array(UpdateRemovedIngredientSchema)),
    }),
  ),
  v.metadata({ ref: 'UpdateUpdatedProduct' }),
)

export type UpdateUpdatedProduct = v.InferOutput<typeof UpdateUpdatedProductSchema>

export const UpdateProductSchema = v.pipe(
  v.partial(
    v.object({
      Added: v.nullable(v.array(UpdateAddedProductSchema)),
      Removed: v.nullable(v.array(UpdateRemovedSchema)),
      Updated: v.nullable(v.array(UpdateUpdatedProductSchema)),
    }),
  ),
  v.metadata({ ref: 'UpdateProduct' }),
)

export type UpdateProduct = v.InferOutput<typeof UpdateProductSchema>

export const UpdateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BasketId: v.string(),
        Deal: v.nullable(UpdateDealSchema),
        OrderDetails: v.pipe(
          v.nullable(UpdateOrderDetailsSchema),
          v.description('Information needed to allow an order to be placed on a basket.'),
        ),
        Product: v.nullable(UpdateProductSchema),
        SelectedServiceType: v.nullable(
          v.partial(v.object({ Date: v.string(), Value: v.string() })),
        ),
      }),
    ),
    v.description('The request object for updating a basket.'),
  ),
  v.metadata({ ref: 'UpdateRequest' }),
)

export type UpdateRequest = v.InferOutput<typeof UpdateRequestSchema>

export const UserRoleSchema = v.pipe(
  v.pipe(
    v.picklist(['System', 'Operations', 'Restaurant']),
    v.description(
      '\n- `System` : Role for an automated process action.\n- `Operations` : Role for an operations user action.\n- `Restaurant` : Role for a restaurant owner/employee user action.',
    ),
  ),
  v.metadata({ ref: 'UserRole' }),
)

export type UserRole = v.InferOutput<typeof UserRoleSchema>

export const ValidationErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        attemptedValue: v.pipe(
          v.nullable(v.string()),
          v.description('The property value that caused the failure'),
        ),
        customState: v.pipe(
          v.nullable(v.string()),
          v.description('Custom state associated with the failure'),
        ),
        errorCode: v.pipe(v.string(), v.description('The error code')),
        errorMessage: v.pipe(v.string(), v.description('The error message')),
        formattedMessageArguments: v.pipe(
          v.array(v.string()),
          v.description('Custom formatted validator messages with placeholders'),
        ),
        formattedMessagePlaceHolderValues: v.pipe(
          v.any(),
          v.description('The values for placeholders in the formatted messages'),
        ),
        propertyName: v.pipe(
          v.string(),
          v.description('The name of the property causing the failure'),
        ),
        resourceName: v.pipe(
          v.nullable(v.string()),
          v.description('The resource name used for building the message'),
        ),
        severity: v.pipe(
          v.number(),
          v.description('Severity of a validation rule. Will always be 0 (Error).'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const ValiditySchema = v.pipe(
  v.partial(
    v.strictObject({
      CuisineIds: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('The cuisine ids the voucher is valid for'),
      ),
      EndDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The end date of the voucher'),
      ),
      MinimumSpend: v.pipe(
        v.nullable(v.number()),
        v.description('The minimum spend to use the voucher'),
      ),
      OrderNumberValidity: v.pipe(
        v.nullable(v.union([OrderNumberValiditySchema])),
        v.description(
          'The number of orders a customer has placed to satisfy the requirements of the voucher',
        ),
      ),
      PaymentOptionTypes: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('The payment options the voucher is restricted to'),
      ),
      Platform: v.pipe(
        v.nullable(v.string()),
        v.description('The order platform using the voucher'),
      ),
      PostCode: v.pipe(
        v.nullable(v.string()),
        v.description('The post code applicable to the order'),
      ),
      RestaurantIds: v.pipe(
        v.nullable(v.string()),
        v.description('A comma separate list of restaurant ids'),
      ),
      RestrictedToConsumerStatus: v.pipe(
        v.nullable(v.union([ConsumerStatusSchema])),
        v.description(
          'Whether the voucher is restricted to new customers, returning customers etc',
        ),
      ),
      ServiceType: v.pipe(
        v.nullable(v.union([ServiceTypeSchema])),
        v.description('The service type for the voucher (e.g. Delivery, collection)'),
      ),
      StartDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The start date of the voucher'),
      ),
      ValidFromHour: v.pipe(
        v.nullable(v.string()),
        v.description('Whether time the voucher is valid from'),
      ),
      ValidOnDays: v.pipe(
        v.nullable(v.array(DayOfWeekSchema)),
        v.description('The days of the week the voucher is valid on'),
      ),
      ValidToHour: v.pipe(
        v.nullable(v.string()),
        v.description('Whether time the voucher is valid to'),
      ),
    }),
  ),
  v.metadata({ ref: 'Validity' }),
)

export type Validity = v.InferOutput<typeof ValiditySchema>

export const VariationReorderModifierSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(v.string(), v.description('A unique identifier for the variation modifier.')),
      Quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many of the modifier were previously added to the variation.'),
      ),
    }),
  ),
  v.metadata({ ref: 'VariationReorderModifier' }),
)

export type VariationReorderModifier = v.InferOutput<typeof VariationReorderModifierSchema>

export const VariationReorderModifierGroupSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(v.string(), v.description('The unique identifier for a modifier group.')),
      Modifiers: v.pipe(
        v.array(VariationReorderModifierSchema),
        v.description('A list of modifiers applied in this modifier group. 20 items maximum.'),
      ),
    }),
  ),
  v.metadata({ ref: 'VariationReorderModifierGroup' }),
)

export type VariationReorderModifierGroup = v.InferOutput<
  typeof VariationReorderModifierGroupSchema
>

export const VariationReorderVariationSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(v.string(), v.description('The unique identifier for the variation.')),
      ModifierGroups: v.pipe(
        v.array(VariationReorderModifierGroupSchema),
        v.description(
          'A list of all the modifiers previously applied to the variation. 20 items maximum.',
        ),
      ),
      Quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many of the variation were previously ordered.'),
      ),
    }),
  ),
  v.metadata({ ref: 'VariationReorderVariation' }),
)

export type VariationReorderVariation = v.InferOutput<typeof VariationReorderVariationSchema>

export const VariationReorderDealGroupSchema = v.pipe(
  v.partial(
    v.strictObject({
      Id: v.pipe(v.string(), v.description('The unique identifier for a deal group.')),
      Variations: v.pipe(
        v.array(VariationReorderVariationSchema),
        v.description('A list of variations in the deal group. 20 items maximum.'),
      ),
    }),
  ),
  v.metadata({ ref: 'VariationReorderDealGroup' }),
)

export type VariationReorderDealGroup = v.InferOutput<typeof VariationReorderDealGroupSchema>

export const VariationReorderDealSchema = v.pipe(
  v.partial(
    v.strictObject({
      Attributes: v.pipe(
        v.partial(
          v.strictObject({
            DealGroups: v.pipe(
              v.array(VariationReorderDealGroupSchema),
              v.description('A list of all the deal groups attached to a deal. 20 items maximum.'),
            ),
            Quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'How many of the deal were previously ordered. When re-adding to basket this is the number that should be added.',
              ),
            ),
            Rank: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The position in the deal in the list. The data list is ordered by this ascending.',
              ),
            ),
          }),
        ),
        v.description('An object containing all the attributes of a Deal'),
      ),
      Id: v.pipe(v.string(), v.description('The unique identifier for the deal.')),
      Type: v.pipe(
        v.string(),
        v.description("The type of the object. This will always be 'deal'."),
      ),
    }),
  ),
  v.metadata({ ref: 'VariationReorderDeal' }),
)

export type VariationReorderDeal = v.InferOutput<typeof VariationReorderDealSchema>

export const VariationReorderRankedVariationSchema = v.pipe(
  v.partial(
    v.strictObject({
      Attributes: v.pipe(
        v.partial(
          v.strictObject({
            ModifierGroups: v.pipe(
              v.array(VariationReorderModifierGroupSchema),
              v.description(
                'A list of all the modifiers previously applied to the variation. 20 items maximum.',
              ),
            ),
            Quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'How many of the variation were previously ordered. When re-adding to basket, this is the number that should be added.',
              ),
            ),
            Rank: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The position in the variation in the array. The data array is ordered by this ascending.',
              ),
            ),
          }),
        ),
        v.description('An object containing all the attributes of a Deal'),
      ),
      Id: v.pipe(v.string(), v.description('The unique identifier for the variation.')),
      Type: v.pipe(
        v.string(),
        v.description("The type of the object. This will always be 'variation'."),
      ),
    }),
  ),
  v.metadata({ ref: 'VariationReorderRankedVariation' }),
)

export type VariationReorderRankedVariation = v.InferOutput<
  typeof VariationReorderRankedVariationSchema
>

export const VoucherStatesSchema = v.pipe(
  v.pipe(v.union([v.literal(0), v.literal(1), v.literal(2)]), v.description('')),
  v.metadata({ ref: 'VoucherStates' }),
)

export type VoucherStates = v.InferOutput<typeof VoucherStatesSchema>

export const VoucherLockSchema = v.pipe(
  v.partial(
    v.strictObject({
      Consumed: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The UTC date it was consumed'),
      ),
      ConsumerStatus: v.pipe(
        v.nullable(v.union([ConsumerStatusSchema])),
        v.description('The Customer Status (i.e. new customers, returning customers etc)'),
      ),
      CuisinesIds: v.pipe(v.nullable(v.array(v.string())), v.description('The number of orders')),
      CustomerId: v.pipe(
        v.nullable(v.string()),
        v.description('The Customer Id the voucher is locked to'),
      ),
      DeliveryFee: v.pipe(v.number(), v.description('The delivery fee')),
      DiscountApplied: v.pipe(v.number(), v.description('The Discount Applied')),
      Locked: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The UTC date it was locked'),
      ),
      NumberOfOrders: v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description('The number of orders'),
      ),
      OrderAmount: v.pipe(v.number(), v.description('The order amount')),
      OrderId: v.pipe(
        v.nullable(v.string()),
        v.description('The Order Id the voucher is locked to'),
      ),
      OrderPlacedDateWithUtcOffset: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The order placed date'),
      ),
      PaymentOptionType: v.pipe(v.nullable(v.string()), v.description('The payment option')),
      Platform: v.pipe(v.nullable(v.string()), v.description('The order platform')),
      PostCode: v.pipe(v.nullable(v.string()), v.description('The post code')),
      RestaurantId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The restaurant id'),
      ),
      ServiceType: v.pipe(
        v.nullable(v.union([ServiceTypeSchema])),
        v.description('The service type (i.e. Delivery, Collection)'),
      ),
      State: v.pipe(VoucherStatesSchema, v.description('The current state')),
      VoucherId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The voucher id'),
      ),
    }),
  ),
  v.metadata({ ref: 'VoucherLock' }),
)

export type VoucherLock = v.InferOutput<typeof VoucherLockSchema>

export const VoucherSchema = v.pipe(
  v.partial(
    v.strictObject({
      Code: v.pipe(v.nullable(v.string()), v.description('The voucher code')),
      CodeType: v.pipe(CodeTypeSchema, v.description('The type of voucher code')),
      Created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The created time (UTC) of the voucher'),
      ),
      CreatedBy: v.pipe(v.nullable(v.string()), v.description('The creator of the voucher')),
      Id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The voucher id'),
      ),
      Lock: v.pipe(
        v.nullable(v.union([VoucherLockSchema])),
        v.description('If the voucher is locked and what it is locked to'),
      ),
      PaymentOptionTypes: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('The payment options the voucher is restricted to'),
      ),
    }),
  ),
  v.metadata({ ref: 'Voucher' }),
)

export type Voucher = v.InferOutput<typeof VoucherSchema>

export const VoucherGroupSchema = v.pipe(
  v.partial(
    v.strictObject({
      Archived: v.pipe(
        v.boolean(),
        v.description('Whether the voucher group is flagged as archived'),
      ),
      Created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The created time (UTC) of the voucher group'),
      ),
      CreatedBy: v.pipe(v.nullable(v.string()), v.description('The creator of the voucher group')),
      Discount: v.pipe(
        v.nullable(v.union([DiscountSchema])),
        v.description('The details of the discount (amount / type etc)'),
      ),
      GroupType: v.pipe(
        GroupTypeSchema,
        v.description('The type of the voucher group (e.g. Dynamically Created Single Use)'),
      ),
      Hidden: v.pipe(v.boolean(), v.description('Whether the voucher group is flagged as hidden')),
      Id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The Id of the voucher group'),
      ),
      Name: v.pipe(v.nullable(v.string()), v.description('The name of the voucher group')),
      Source: v.pipe(
        v.nullable(v.string()),
        v.description('The source system creating the voucher group'),
      ),
      StaticCode: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The static code of the voucher group (will be normalised as part of the creation)',
        ),
      ),
      Updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The updated time (UTC) of the voucher group'),
      ),
      Validity: v.pipe(
        v.nullable(v.union([ValiditySchema])),
        v.description('The parameters that determine the validity of the voucher group'),
      ),
    }),
  ),
  v.metadata({ ref: 'VoucherGroup' }),
)

export type VoucherGroup = v.InferOutput<typeof VoucherGroupSchema>

export const WellKnownConfigurationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authorization_endpoint: v.pipe(
          v.string(),
          v.description('URL of the authorisation endpoint.'),
        ),
        issuer: v.pipe(v.string(), v.description('URL used to identify the issuer.')),
        jwks_uri: v.pipe(
          v.string(),
          v.description(
            'URL of the JSON Web Key Set. This contains the signing keys used to validate signatures.',
          ),
        ),
        response_types_supported: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'List containing the OAuth 2.0 `response_type` values which are supported.',
          ),
        ),
        scopes_supported: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('List containing the scope values that the server supports.'),
        ),
        token_endpoint: v.pipe(v.string(), v.description('URL of the token endpoint.')),
        token_endpoint_auth_methods_supported: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'List containing the Client Authentication methods supported by this Token Endpoint.',
          ),
        ),
        userinfo_endpoint: v.pipe(v.string(), v.description('URL of the user info endpoint.')),
      }),
    ),
    v.description('The success response object for the well-known endpoint.'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'WellKnownConfigurationResponse' }),
)

export type WellKnownConfigurationResponse = v.InferOutput<
  typeof WellKnownConfigurationResponseSchema
>

export const ZoneProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        averageAssignableJobLoad: v.pipe(
          v.number(),
          v.description(
            "The burden over the couriers in a delivery zone. The average assignable job load is calculated by the sum of all jobs assigned to the couriers divided by the delivery zone's total assignable courier count.",
          ),
          v.metadata({ examples: [0.7] }),
        ),
        bender: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(v.boolean(), v.description('Bender Enabled/Disabled status')),
            }),
          ),
          v.description('Bender On/Off object'),
        ),
        ema: v.pipe(
          v.number(),
          v.description(
            'The simple moving average is the usage for a given delivery zone, which is calculated by using the sum of all on-shift utilisation ( percentage of time a courier spends working on orders during their shift ) at the time, divided by the number of time periods gathered from all data points. Differently from simple moving average, exponential moving average also represents the usage however its equation places a greater weight on the most recent data points.',
          ),
          v.metadata({ examples: [70] }),
        ),
        flexStateType: v.pipe(
          BenderFlexStateTypeSchema,
          v.description(
            'The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.',
          ),
        ),
        zoneId: v.pipe(
          v.string(),
          v.description('Zone profile delivery zone id.'),
          v.metadata({ examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'] }),
        ),
      }),
    ),
    v.description('The zone profile object for a given delivery zone.'),
  ),
  v.metadata({ ref: 'ZoneProfile' }),
)

export type ZoneProfile = v.InferOutput<typeof ZoneProfileSchema>

export const OrderAddressSchema = v.pipe(
  v.partial(
    v.object({
      City: v.string(),
      Geolocation: v.partial(v.object({ Latitude: v.number(), Longitude: v.number() })),
      Lines: v.array(v.string()),
      PostalCode: v.string(),
    }),
  ),
  v.metadata({ ref: 'order-address' }),
)

export type OrderAddress = v.InferOutput<typeof OrderAddressSchema>

type OrderItem2Type = {
  Items?: v.InferOutput<typeof OrderItem2Schema> | undefined
  Name?: string | undefined
  Quantity?: number | undefined
  Reference?: string | undefined
  TotalPrice?: number | undefined
  UnitPrice?: number | undefined
}[]

export const OrderItem2Schema: v.GenericSchema<OrderItem2Type> = v.pipe(
  v.array(
    v.partial(
      v.object({
        Items: v.lazy(() => OrderItem2Schema),
        Name: v.string(),
        Quantity: v.number(),
        Reference: v.string(),
        TotalPrice: v.number(),
        UnitPrice: v.number(),
      }),
    ),
  ),
  v.metadata({ ref: 'order-item' }),
)

export type OrderItem2 = v.InferOutput<typeof OrderItem2Schema>

export const OrderItemRestrictionSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.pipe(
        v.literal('Alcohol'),
        v.description(
          "The type of restricted item contained in the order. The only supported value is 'Alcohol'.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'order-item-restriction' }),
)

export type OrderItemRestriction = v.InferOutput<typeof OrderItemRestrictionSchema>

export const AcceptanceRequestedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Currency: v.string(),
        Customer: v.partial(
          v.object({
            Id: v.nullable(v.number()),
            Name: v.string(),
            PreviousRestaurantOrderCount: v.pipe(
              v.number(),
              v.description(
                "The customer's previous total number of orders made to this restaurant",
              ),
            ),
            PreviousTotalOrderCount: v.pipe(
              v.number(),
              v.description(
                "The customer's previous total number of orders made to all restaurants",
              ),
            ),
          }),
        ),
        CustomerNotes: v.record(v.string(), v.string()),
        FriendlyOrderReference: v.string(),
        Fulfilment: v.partial(
          v.object({
            Address: OrderAddressSchema,
            CustomerDueAsap: v.boolean(),
            CustomerDueDate: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Method: v.picklist(['Delivery', 'Collection']),
            PhoneMaskingCode: v.pipe(
              v.string(),
              v.description(
                'Code to use when calling customer phone masking number about this order. null if phone masking not enabled',
              ),
            ),
            PhoneNumber: v.pipe(
              v.string(),
              v.description('Customer phone number (will be phone masking number if enabled)'),
            ),
            PreparationTime: v.string(),
          }),
        ),
        IsTest: v.boolean(),
        Items: OrderItem2Schema,
        OrderId: v.string(),
        Payment: v.partial(
          v.object({
            Lines: v.array(
              v.partial(v.object({ Paid: v.boolean(), Type: v.string(), Value: v.number() })),
            ),
          }),
        ),
        PlacedDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        PriceBreakdown: v.partial(
          v.object({
            Discount: v.nullable(v.number()),
            Fees: v.partial(
              v.object({
                Delivery: v.nullable(v.number()),
                Other: v.nullable(v.number()),
                ServiceCharge: v.nullable(v.number()),
              }),
            ),
            Items: v.nullable(v.number()),
            Taxes: v.nullable(v.number()),
            Tips: v.nullable(v.number()),
          }),
        ),
        Restaurant: v.partial(
          v.object({
            Address: OrderAddressSchema,
            Id: v.pipe(v.string(), v.description('Restaurant Id')),
            Name: v.string(),
            PhoneNumber: v.string(),
            Reference: v.string(),
            TimeZone: v.string(),
          }),
        ),
        Restrictions: v.pipe(
          v.array(OrderItemRestrictionSchema),
          v.description('This is a list of types of restricted items contained in the order.'),
        ),
        TotalPrice: v.number(),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'acceptance-requested' }),
)

export type AcceptanceRequested = v.InferOutput<typeof AcceptanceRequestedSchema>

export const Address2Schema = v.pipe(
  v.partial(
    v.object({ AddressLines: v.array(v.string()), City: v.string(), Postcode: v.string() }),
  ),
  v.metadata({ ref: 'address' }),
)

export type Address2 = v.InferOutput<typeof Address2Schema>

export const LocationV2Schema = v.pipe(
  v.pipe(
    v.object({ Latitude: v.number(), Longitude: v.number() }),
    v.metadata({ examples: [{ Latitude: 51.51641, Longitude: -0.103198 }] }),
  ),
  v.metadata({ ref: 'location-v2' }),
)

export type LocationV2 = v.InferOutput<typeof LocationV2Schema>

export const AddressV2Schema = v.pipe(
  v.pipe(
    v.looseObject({
      City: v.string(),
      GeoLocation: v.optional(LocationV2Schema),
      Lines: v.array(v.string()),
      PostalCode: v.string(),
    }),
    v.check((input) => ['Geolocation'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'address-v2' }),
)

export type AddressV2 = v.InferOutput<typeof AddressV2Schema>

export const ApplicationStateSchema = v.pipe(
  v.pipe(
    v.picklist([
      'OpenApplication',
      'ManualInterventionRequired',
      'ReadyForInitialReview',
      'InitialReviewRejected',
      'ReadyForFinalReview',
      'FinalReviewRejected',
      'Approved',
    ]),
    v.description('The application state i.e. Open, Approved etc.'),
  ),
  v.metadata({ ref: 'applicationState' }),
)

export type ApplicationState = v.InferOutput<typeof ApplicationStateSchema>

export const ApplicationSubmitResponseSchema = v.pipe(
  v.partial(
    v.object({
      applicationState: v.pipe(
        ApplicationStateSchema,
        v.description('The current application state i.e. Open, Approved etc.'),
      ),
    }),
  ),
  v.metadata({ ref: 'applicationSubmitResponse' }),
)

export type ApplicationSubmitResponse = v.InferOutput<typeof ApplicationSubmitResponseSchema>

export const AssessmentStatusTypesSchema = v.pipe(
  v.pipe(
    v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    v.description('Denotes the type of segmentation status that restaurant can have'),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'assessmentStatusTypes' }),
)

export type AssessmentStatusTypes = v.InferOutput<typeof AssessmentStatusTypesSchema>

export const AttemptedDeliveryCreatedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrderId: v.pipe(v.string(), v.description('The id of the order')),
        Reason: v.pipe(v.string(), v.description('The reason for creating the attempted delivery')),
        RestaurantId: v.pipe(v.number(), v.description('The id of the restaurant')),
        Tenant: v.pipe(v.string(), v.description('The tenant associated with the order')),
      }),
    ),
    v.metadata({
      examples: [
        {
          OrderId: 'wiej234idf09i29jijgf4',
          Reason: 'Customer did not answer the door',
          RestaurantId: 110230,
          Tenant: 'uk',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'attempted-delivery-created' }),
)

export type AttemptedDeliveryCreated = v.InferOutput<typeof AttemptedDeliveryCreatedSchema>

export const AttemptedDeliveryResolvedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrderId: v.pipe(
          v.string(),
          v.description(
            'The ID of the order for which an attempted delivery query has been resolved',
          ),
        ),
        Resolution: v.pipe(
          v.partial(
            v.object({
              Cancellation: v.pipe(
                v.partial(
                  v.object({
                    Reason: v.pipe(
                      v.picklist([
                        'new_address_not_within_area',
                        'unable_to_reprepare',
                        'driver_not_available',
                        'area_unsafe',
                        'customer_doesnt_want_anymore',
                      ]),
                      v.description('The reason for cancelling the order'),
                    ),
                  }),
                ),
                v.description(
                  'The cancellation properties. Only required if the order has been cancelled, otherwise null',
                ),
              ),
              Redelivery: v.pipe(
                v.partial(
                  v.object({
                    CustomerTimeZone: v.pipe(
                      v.string(),
                      v.description(
                        'The IANA TZ database name of the time zone the customer that placed the order is in',
                      ),
                    ),
                    NewDueDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Updated due date for delivery of the order in ISO 8601 format',
                      ),
                    ),
                    Status: v.pipe(
                      v.picklist(['driver_at_address', 'repreparing']),
                      v.description('The current status of the order'),
                    ),
                  }),
                ),
                v.description(
                  'The redelivery properties. Only required if the order is being redelivered, otherwise null',
                ),
              ),
              Type: v.pipe(
                v.picklist(['order_cancelled', 'redeliver_order']),
                v.description(
                  'The type of resolution to the query, either cancellation or redelivery',
                ),
              ),
            }),
          ),
          v.description('Details of the resolution to the query'),
        ),
        Tenant: v.pipe(
          v.picklist(['uk', 'dk', 'es', 'ie', 'it', 'no', 'au', 'nz']),
          v.description('The tenant of the restaurant the order was placed at'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'attempted-delivery-resolved' }),
)

export type AttemptedDeliveryResolved = v.InferOutput<typeof AttemptedDeliveryResolvedSchema>

export const AttemptedDeliveryResponseReceivedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ Notes: v.string(), OrderId: v.string(), Tenant: v.string(), Update: v.string() }),
    ),
    v.metadata({
      examples: [
        {
          Notes: 'Please press 123 on the door',
          OrderId: 'wiej234idf09i29jijgf4',
          Tenant: 'uk',
          Update: 'Please redeliver',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'attempted-delivery-response-received' }),
)

export type AttemptedDeliveryResponseReceived = v.InferOutput<
  typeof AttemptedDeliveryResponseReceivedSchema
>

export const AvailabilityResultSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description(
          'Error description when something went wrong or `unprocessedPartnerProductIds` any',
        ),
      ),
      processedPartnerProductIds: v.pipe(
        v.array(v.string()),
        v.description('Array of partner product identifiers that have been successfully processed'),
      ),
      unprocessedPartnerProductIds: v.pipe(
        v.array(v.string()),
        v.description('Array of partner product identifiers that have not been processed'),
      ),
    }),
  ),
  v.metadata({ ref: 'availability-result' }),
)

export type AvailabilityResult = v.InferOutput<typeof AvailabilityResultSchema>

export const AvailabilityResultErrorSchema = v.pipe(
  v.partial(v.object({ message: v.pipe(v.string(), v.description('Short error description')) })),
  v.metadata({ ref: 'availability-result-error' }),
)

export type AvailabilityResultError = v.InferOutput<typeof AvailabilityResultErrorSchema>

export const BinaryObjectSchema = v.pipe(v.file(), v.metadata({ ref: 'binary-object' }))

export type BinaryObject = v.InferOutput<typeof BinaryObjectSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.object({
      Accuracy: v.optional(
        v.pipe(
          v.number(),
          v.description("This should represent the accuracy of driver's location."),
        ),
      ),
      Heading: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'This should represent the degree of heading direction, for example, 0 is north, 90 is east.',
          ),
        ),
      ),
      Latitude: v.pipe(
        v.number(),
        v.description("This should represent the latitude of the driver's location."),
      ),
      Longitude: v.pipe(
        v.number(),
        v.description("This should represent the longitude of the driver's location."),
      ),
      Speed: v.optional(
        v.pipe(v.number(), v.description('This should represent the travel speed of the driver.')),
      ),
    }),
    v.description('GeoLocation object containing latitude and longitude values.'),
    v.metadata({
      examples: [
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
  v.metadata({ ref: 'location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const BulkDeliveryDetailsSchema = v.pipe(
  v.partial(
    v.object({
      EtaAtDeliveryAddress: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        ),
        v.metadata({ examples: ['2020-12-25T16:45:28.7537228+00:00'] }),
      ),
      EtaAtRestaurant: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
        ),
        v.metadata({ examples: ['2020-12-25T16:30:28.7537228+00:00'] }),
      ),
      Location: LocationSchema,
      OrderId: v.pipe(v.string(), v.description('Just Eat order identifier')),
      TimeStampWithUtcOffset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('This should represent the bulk delivery updated timestamp.'),
      ),
    }),
  ),
  v.metadata({ ref: 'bulk-delivery-details' }),
)

export type BulkDeliveryDetails = v.InferOutput<typeof BulkDeliveryDetailsSchema>

export const BulkDeliveryDetailsListSchema = v.pipe(
  v.array(BulkDeliveryDetailsSchema),
  v.metadata({ ref: 'bulk-delivery-details-list' }),
)

export type BulkDeliveryDetailsList = v.InferOutput<typeof BulkDeliveryDetailsListSchema>

export const CampaignIdSchema = v.pipe(
  v.partial(v.object({ campaignId: v.pipe(v.string(), v.description('Id of the campaign')) })),
  v.metadata({ ref: 'campaignId' }),
)

export type CampaignId = v.InferOutput<typeof CampaignIdSchema>

export const ConnectorderSchema = v.pipe(
  v.partial(
    v.object({
      BasketInfo: v.pipe(
        v.partial(
          v.object({
            BasketId: v.pipe(
              v.string(),
              v.description('Unique Basket Id for the Order.'),
              v.metadata({ examples: ['ABCb8DzdnUy7G481b0JN5g'] }),
            ),
            DeliveryCharge: v.pipe(
              v.number(),
              v.description('Amount of cost that comes from delivery.'),
              v.metadata({ examples: [5] }),
            ),
            Discount: v.pipe(
              v.number(),
              v.description('The discount amount, used in conjunction with `DiscountType`.'),
              v.metadata({ examples: [4.78] }),
            ),
            Discounts: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      Discount: v.pipe(
                        v.number(),
                        v.description(
                          'The discount amount, used in conjunction with `DiscountType`.',
                        ),
                        v.metadata({ examples: [10] }),
                      ),
                      DiscountType: v.pipe(
                        v.string(),
                        v.description(
                          'The type of discount, e.g. a percentage or the order or fixed amount.',
                        ),
                        v.metadata({ examples: ['Percent'] }),
                      ),
                      Id: v.pipe(
                        v.number(),
                        v.description('Basket item id.'),
                        v.metadata({ examples: [21950] }),
                      ),
                      QualifyingValue: v.pipe(
                        v.number(),
                        v.description(
                          'The minimum order amount in order for this discount to be applicable.',
                        ),
                        v.metadata({ examples: [4.78] }),
                      ),
                    }),
                  ),
                  v.description('Discount data'),
                ),
              ),
              v.description('Any Discounts applied to the Order.'),
            ),
            GroupedBasketItems: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      BasketItem: v.pipe(
                        v.partial(
                          v.object({
                            CombinedPrice: v.pipe(
                              v.number(),
                              v.description('Unit Price plus individual Meal Part item cost.'),
                              v.metadata({ examples: [3.58] }),
                            ),
                            Discounts: v.pipe(
                              v.array(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      Amount: v.pipe(
                                        v.number(),
                                        v.description('Amount of the discount applied'),
                                        v.metadata({ examples: [4.5] }),
                                      ),
                                      DiscountType: v.pipe(
                                        v.string(),
                                        v.description('Type of the discount applied'),
                                        v.metadata({ examples: ['Percent'] }),
                                      ),
                                    }),
                                  ),
                                  v.description('Discount data'),
                                ),
                              ),
                              v.description('Any discounts applied to this specific item.'),
                            ),
                            MealParts: v.pipe(
                              v.array(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      GroupId: v.pipe(
                                        v.number(),
                                        v.description('The group Id.'),
                                        v.metadata({ examples: [1] }),
                                      ),
                                      MealPartId: v.pipe(
                                        v.number(),
                                        v.description('The meal part Id.'),
                                        v.metadata({ examples: [45822750] }),
                                      ),
                                      Name: v.pipe(
                                        v.string(),
                                        v.description('The name of the meal part.'),
                                        v.metadata({ examples: ['Any Sides?'] }),
                                      ),
                                      OptionalAccessories: v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                Name: v.pipe(
                                                  v.string(),
                                                  v.description('The name of the accessory.'),
                                                  v.metadata({ examples: ['Add Bacon'] }),
                                                ),
                                                OptionalAccessoryId: v.pipe(
                                                  v.number(),
                                                  v.description('The accessory Id.'),
                                                  v.metadata({ examples: [56168] }),
                                                ),
                                                Quantity: v.pipe(
                                                  v.number(),
                                                  v.description('The quantity of the accessory.'),
                                                  v.metadata({ examples: [1] }),
                                                ),
                                                UnitPrice: v.pipe(
                                                  v.number(),
                                                  v.description('The unit price of the accessory.'),
                                                  v.metadata({ examples: [0.5] }),
                                                ),
                                              }),
                                            ),
                                            v.description('Optional accessory'),
                                          ),
                                        ),
                                        v.description('Optional accessories'),
                                      ),
                                      RequiredAccessories: v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                GroupId: v.pipe(
                                                  v.number(),
                                                  v.description('The group Id of the accessory.'),
                                                  v.metadata({ examples: [3] }),
                                                ),
                                                Name: v.pipe(
                                                  v.string(),
                                                  v.description('The name of the accessory.'),
                                                  v.metadata({
                                                    examples: ['Coca-Cola Original Taste'],
                                                  }),
                                                ),
                                                RequiredAccessoryId: v.pipe(
                                                  v.number(),
                                                  v.description('The accessory Id.'),
                                                  v.metadata({ examples: [225025] }),
                                                ),
                                                UnitPrice: v.pipe(
                                                  v.number(),
                                                  v.description('The unit price of the accessory.'),
                                                  v.metadata({ examples: [0.16] }),
                                                ),
                                              }),
                                            ),
                                            v.description('Required accessory'),
                                          ),
                                        ),
                                        v.description('Required accessories'),
                                      ),
                                      Synonym: v.pipe(
                                        v.string(),
                                        v.description('The synonym of the meal part.'),
                                      ),
                                    }),
                                  ),
                                  v.description('Meal part data'),
                                ),
                              ),
                              v.description('Represents sub-parts of a meal.'),
                            ),
                            MenuCardNumber: v.pipe(
                              v.string(),
                              v.description('Menu card number.'),
                              v.metadata({ examples: ['1'] }),
                            ),
                            MultiBuyDiscounts: v.pipe(
                              v.array(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      Amount: v.pipe(
                                        v.number(),
                                        v.description('Amount of the discount applied'),
                                        v.metadata({ examples: [4.5] }),
                                      ),
                                      DiscountType: v.pipe(
                                        v.string(),
                                        v.description('Type of the discount applied'),
                                        v.metadata({ examples: ['Percent'] }),
                                      ),
                                      OrderItemId: v.pipe(
                                        v.string(),
                                        v.description('Id of the Order item.'),
                                      ),
                                      ProductTypeId: v.pipe(
                                        v.number(),
                                        v.description(
                                          'The Id of the product type the discount applies to.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Multi-purchase discount data'),
                                ),
                              ),
                              v.description('Any multi-purchase discounts applied to this item.'),
                            ),
                            Name: v.pipe(
                              v.string(),
                              v.description(
                                'The Item name, e.g. Chicken Tikka Masala or Family Meal Deal 3.',
                              ),
                              v.metadata({ examples: ['Mini Fillet Burger'] }),
                            ),
                            OptionalAccessories: v.pipe(
                              v.array(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      Name: v.pipe(
                                        v.string(),
                                        v.description('The name of the accessory.'),
                                        v.metadata({ examples: ['Add Bacon'] }),
                                      ),
                                      OptionalAccessoryId: v.pipe(
                                        v.number(),
                                        v.description('The accessory Id.'),
                                        v.metadata({ examples: [56168] }),
                                      ),
                                      Quantity: v.pipe(
                                        v.number(),
                                        v.description('The quantity of the accessory.'),
                                        v.metadata({ examples: [1] }),
                                      ),
                                      UnitPrice: v.pipe(
                                        v.number(),
                                        v.description('The unit price of the accessory.'),
                                        v.metadata({ examples: [0.5] }),
                                      ),
                                    }),
                                  ),
                                  v.description('Optional accessory'),
                                ),
                              ),
                              v.description(
                                'An option item added to the Basket Item, this may be options such as Garlic Bread or a bottle of Coke.',
                              ),
                            ),
                            ProductId: v.pipe(
                              v.number(),
                              v.description('Id of the Product.'),
                              v.metadata({ examples: [45858074] }),
                            ),
                            ProductTypeId: v.pipe(
                              v.number(),
                              v.description('Id of the Product.'),
                              v.metadata({ examples: [428] }),
                            ),
                            RequiredAccessories: v.pipe(
                              v.array(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      GroupId: v.pipe(
                                        v.number(),
                                        v.description('The group Id of the accessory.'),
                                        v.metadata({ examples: [3] }),
                                      ),
                                      Name: v.pipe(
                                        v.string(),
                                        v.description('The name of the accessory.'),
                                        v.metadata({ examples: ['Large Meal'] }),
                                      ),
                                      RequiredAccessoryId: v.pipe(
                                        v.number(),
                                        v.description('The accessory Id.'),
                                        v.metadata({ examples: [225025] }),
                                      ),
                                      UnitPrice: v.pipe(
                                        v.number(),
                                        v.description('The unit price of the accessory.'),
                                        v.metadata({ examples: [0.1] }),
                                      ),
                                    }),
                                  ),
                                  v.description('Required accessory'),
                                ),
                              ),
                              v.description(
                                'Items required as part of the Item, for example, Pizza base sauce.',
                              ),
                            ),
                            Synonym: v.pipe(v.string(), v.description('Legacy - ignore.')),
                            UnitPrice: v.pipe(
                              v.number(),
                              v.description('The price of the item.'),
                              v.metadata({ examples: [1.79] }),
                            ),
                          }),
                        ),
                        v.description('An item in the Basket.'),
                      ),
                      CombinedPrice: v.pipe(
                        v.number(),
                        v.description('The total price of the Basket Item (including discounts).'),
                        v.metadata({ examples: [3.58] }),
                      ),
                      MenuCardNumber: v.pipe(
                        v.string(),
                        v.description('Menu card number.'),
                        v.metadata({ examples: ['1'] }),
                      ),
                      OrderSubId: v.pipe(
                        v.number(),
                        v.description('Order `SubId`'),
                        v.metadata({ examples: [0] }),
                      ),
                      Quantity: v.pipe(
                        v.number(),
                        v.description('The quantity of Basket Items requested.'),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                  ),
                  v.description('An item in the Basket.'),
                ),
              ),
              v.description('Grouped basket items'),
            ),
            MenuId: v.pipe(
              v.number(),
              v.description("Id of the Restaurant's menu."),
              v.metadata({ examples: [777890] }),
            ),
            MultiBuyDiscount: v.pipe(
              v.number(),
              v.description('MultiBuy discount.'),
              v.metadata({ examples: [0] }),
            ),
            SubTotal: v.pipe(
              v.number(),
              v.description('The Basket total cost, excluding any discounts.'),
              v.metadata({ examples: [47.75] }),
            ),
            ToSpend: v.pipe(
              v.number(),
              v.description('Amount to spend.'),
              v.metadata({ examples: [0] }),
            ),
            Total: v.pipe(
              v.number(),
              v.description('Total price of the Order.'),
              v.metadata({ examples: [47.97] }),
            ),
          }),
        ),
        v.description('Basket data'),
      ),
      CustomerInfo: v.pipe(
        v.partial(
          v.object({
            Address: v.pipe(
              v.string(),
              v.description('Customer Address. Note that Address is comma delimited.'),
              v.metadata({ examples: ['Fleet Place House, 2 Fleet Place, London'] }),
            ),
            City: v.pipe(
              v.string(),
              v.description('The name of the city where the Customer is located.'),
              v.metadata({ examples: ['London'] }),
            ),
            DisplayPhoneNumber: v.pipe(
              v.string(),
              v.description("The customer's masked phone number."),
              v.metadata({ examples: ['(01) 872 7863'] }),
            ),
            Email: v.pipe(
              v.string(),
              v.description('Email address for the Customer.'),
              v.metadata({ examples: ['contact@just-eat.com'] }),
            ),
            Id: v.pipe(
              v.string(),
              v.description('The JUST EAT Customer Id.'),
              v.metadata({ examples: ['123456'] }),
            ),
            Latitude: v.pipe(
              v.number(),
              v.description('Customer address latitude. Will be 0 if not provided.'),
              v.metadata({ examples: [51.50015] }),
            ),
            LocationAccuracyDescription: v.pipe(
              v.string(),
              v.description('Location accuracy description'),
              v.metadata({ examples: ['ROOFTOP'] }),
            ),
            LocationAccuracyInMeters: v.pipe(
              v.number(),
              v.description('Accuracy of the location data in meters.'),
              v.metadata({ examples: [0] }),
            ),
            LocationSource: v.pipe(
              v.string(),
              v.description('Provider of the location data.'),
              v.metadata({ examples: ['GeodataGeocoder'] }),
            ),
            Longitude: v.pipe(
              v.number(),
              v.description('Customer address longitude. Will be 0 if not provided.'),
              v.metadata({ examples: [-0.12624] }),
            ),
            Name: v.pipe(
              v.string(),
              v.description('The name of the Customer.'),
              v.metadata({ examples: ['Just Eat'] }),
            ),
            PhoneMaskingCode: v.pipe(
              v.string(),
              v.description(
                'Code to use when calling customer phone masked number (`DisplayPhoneNumber`) about this order. Null if phone masking not enabled',
              ),
              v.metadata({ examples: ['444333222'] }),
            ),
            PhoneNumber: v.pipe(
              v.string(),
              v.description(
                "The customer's unmasked phone number. Please don't expose this to drivers, instead use this number to provide your own phone masking number or use the JustEat masked number `DisplayPhoneNumber` below",
              ),
              v.metadata({ examples: ['018727863'] }),
            ),
            Postcode: v.pipe(
              v.string(),
              v.description('The post code where Customer is located.'),
              v.metadata({ examples: ['EC4M 7RF'] }),
            ),
            PreviousRestuarantOrderCount: v.pipe(
              v.number(),
              v.description(
                'The number of Orders the Customer has placed at this Restaurant via JUST EAT',
              ),
            ),
            TimeZone: v.pipe(
              v.string(),
              v.description("Customer timezone, e.g. 'Central European Standard Time'."),
              v.metadata({ examples: ['GMT Standard Time'] }),
            ),
          }),
        ),
        v.description('Customer data'),
      ),
      CustomerOrderId: v.pipe(
        v.number(),
        v.description(
          'This is a deprecated customer-facing ID that we maintain to support existing implementations.',
        ),
        v.metadata({ examples: [348322088], deprecated: true }),
      ),
      FriendlyOrderReference: v.pipe(
        v.string(),
        v.description(
          'The customer facing identifier for the order, which should be used in any UI or receipts to identify the order to the customer, driver or restaurant. This identifier is not guaranteed to be globally unique.',
        ),
        v.metadata({ examples: ['348322088'] }),
      ),
      Id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for an order within the country. You can provide this ID whenever sending requests related to the order. Note that further messages from Just Eat relating to this order may not use this same identifier, use `OrderId` for a more consistent identifier.',
        ),
        v.metadata({ examples: ['348322088'], deprecated: true }),
      ),
      IsAMiniFistPumpOrder: v.pipe(
        v.boolean(),
        v.description('Legacy Promotion - Ignore.'),
        v.metadata({ deprecated: true }),
      ),
      Order: v.pipe(
        v.partial(
          v.object({
            DueDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Ignore - use `DueDateWithUtcOffset`.'),
              v.metadata({ deprecated: true }),
            ),
            DueDateWithUtcOffset: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The DateTime when the Customer has been told they will receive the Order.',
              ),
            ),
            InitialDueDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Ignore - use `IntialDueDateWithUtcOffset`.'),
              v.metadata({ deprecated: true }),
            ),
            InitialDueDateWithUtcOffset: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'When the Customer was originally told the order would be delivered (prior to Restaurant adjustment)',
              ),
            ),
            NoteToRestaurant: v.pipe(
              v.string(),
              v.description(
                'Notes from the customer about their order. In addition to notes for the restaurant, this field can also delivery instructions - and should be displayed to the delivery driver.',
              ),
              v.metadata({ examples: ['Contact-free delivery'] }),
            ),
            PickupNoticePeriod: v.pipe(
              v.string(),
              v.description(
                'Desired minimum amount of notice needed before the driver arrives to pickup the order at the restaurant. This is to allow restaurant enough time to prepare the order. If less notice is given the driver may have to wait for the order to be prepared. Field is in the format "hh:mm:ss"',
              ),
              v.metadata({ examples: ['00:10:00'] }),
            ),
            PlacedDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Date Customer placed the order. Note that JUST EAT accepts pre-orders therefore there may be a significant difference between Placed Date and Due Date This Date/Time is set as UTC without an offset, regardless of Country.',
              ),
            ),
            PromptAsap: v.pipe(
              v.boolean(),
              v.description('Did the Customer request the Order to ready ASAP'),
            ),
            RdsPickupTimeWithUtcOffset: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'When the Delivery Partner needs to be at the Restaurant to pickup the Order.',
              ),
            ),
            ServiceType: v.pipe(
              v.picklist(['Collection', 'Delivery']),
              v.description('Type of the Order.'),
            ),
          }),
        ),
        v.description('Order data'),
      ),
      OrderId: v.pipe(
        v.string(),
        v.description(
          'Globally unique Identifier for the order. Please use this whenever sending requests related to this order. Just Eat will provide this same identifier on any further messages relating to this order.',
        ),
        v.metadata({ examples: ['ijdhpy7bdusgtc28bapspa'] }),
      ),
      OrderReference: v.pipe(
        v.string(),
        v.description(
          'This field is used to store external references to the order. This is defined by either Just Eat or the partner that created the order.',
        ),
        v.metadata({ examples: ['39cce3f0-0278-dd25-ae32-e8effe1ce4eb'], deprecated: true }),
      ),
      PaymentInfo: v.pipe(
        v.partial(
          v.object({
            CashOnDelivery: v.pipe(
              v.boolean(),
              v.description('Is the Customer paying on Delivery.'),
            ),
            DriverTipValue: v.pipe(
              v.number(),
              v.description('The value of the tip given to the Driver.'),
              v.metadata({ examples: [0] }),
            ),
            PaidDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('DateTime when the Order was Paid (excludes UTC offset).'),
            ),
            PaymentLines: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      CardFee: v.pipe(
                        v.number(),
                        v.description('Was there a fee for the payment mechanism.'),
                        v.metadata({ examples: [0.5] }),
                      ),
                      Type: v.pipe(v.literal('Card'), v.description('How was the order Paid.')),
                      Value: v.pipe(
                        v.number(),
                        v.description('The value of the payment.'),
                        v.metadata({ examples: [22.05] }),
                      ),
                    }),
                  ),
                  v.description('Payment line data'),
                ),
              ),
              v.description('How the Customer has paid for the Order.'),
            ),
            Total: v.pipe(
              v.number(),
              v.description('The total order value.'),
              v.metadata({ examples: [22.55] }),
            ),
            TotalComplementary: v.pipe(
              v.number(),
              v.description('Order amount covered by JUST EAT.'),
              v.metadata({ examples: [0] }),
            ),
          }),
        ),
        v.description('Payment data'),
      ),
      RestaurantInfo: v.pipe(
        v.partial(
          v.object({
            AddressLines: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Address line'),
                  v.metadata({ examples: ['Fleet Place House 2, Fleet Place, London'] }),
                ),
              ),
              v.description('Restaurant address.'),
            ),
            City: v.pipe(
              v.string(),
              v.description('The name of the city where the Restaurant is located'),
              v.metadata({ examples: ['London'] }),
            ),
            DispatchMethod: v.pipe(
              v.string(),
              v.description('`DispatchMethod` to use.'),
              v.metadata({ examples: ['Phone'] }),
            ),
            EmailAddress: v.pipe(
              v.string(),
              v.description('Email address for the Restaurant.'),
              v.metadata({ examples: ['contact@testrestaurant.com'] }),
            ),
            Id: v.pipe(
              v.string(),
              v.description('Unique ID of the Restaurant.'),
              v.metadata({ examples: ['123456'] }),
            ),
            Latitude: v.pipe(
              v.number(),
              v.description('Restaurant address latitude. Will be 0 if not provided.'),
              v.metadata({ examples: [51.50015] }),
            ),
            Longitude: v.pipe(
              v.number(),
              v.description('Restaurant address longitude. Will be 0 if not provided.'),
              v.metadata({ examples: [-0.12624] }),
            ),
            Name: v.pipe(
              v.string(),
              v.description('The name of the Restaurant.'),
              v.metadata({ examples: ['Test Restaurant'] }),
            ),
            PhoneNumber: v.pipe(
              v.string(),
              v.description('The Restaurant phone number.'),
              v.metadata({ examples: ['07123456789'] }),
            ),
            PickupNotes: v.pipe(
              v.string(),
              v.description('Order pickup instructions for the Delivery Partner.'),
              v.metadata({ examples: ['Use the back entrance'] }),
            ),
            Postcode: v.pipe(
              v.string(),
              v.description('The post code where Restaurant is located'),
              v.metadata({ examples: ['EC4M 7RF'] }),
            ),
          }),
        ),
        v.description('Restaurant data'),
      ),
      Restrictions: v.pipe(
        v.array(OrderItemRestrictionSchema),
        v.description('This is a list of types of restricted items contained in the order.'),
      ),
    }),
  ),
  v.metadata({ ref: 'connectorder' }),
)

export type Connectorder = v.InferOutput<typeof ConnectorderSchema>

export const ConnectorderListSchema = v.pipe(
  v.array(ConnectorderSchema),
  v.metadata({ ref: 'connectorder-list' }),
)

export type ConnectorderList = v.InferOutput<typeof ConnectorderListSchema>

export const ConsumerMarketingPreferencev2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        emailAddress: v.pipe(v.string(), v.description('The email address of the consumer')),
        updates: v.pipe(
          ConsumerMarketingPreferenceSchema,
          v.description('Collection of marketing channel subscription updates'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          emailAddress: 'consumer@just-eat.com',
          updates: [
            { channelName: 'Email', dateUpdated: '2020-07-20T15:07:23.000Z', isSubscribed: true },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'consumerMarketingPreferencev2' }),
)

export type ConsumerMarketingPreferencev2 = v.InferOutput<
  typeof ConsumerMarketingPreferencev2Schema
>

export const CreateAttemptedDeliverySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReasonCode: v.pipe(
          v.picklist(['problem_with_address', 'no_answer']),
          v.description('The reason the attempted delivery event was created'),
        ),
      }),
    ),
    v.metadata({ examples: [{ ReasonCode: 'problem_with_address' }] }),
  ),
  v.metadata({ ref: 'create-attempted-delivery' }),
)

export type CreateAttemptedDelivery = v.InferOutput<typeof CreateAttemptedDeliverySchema>

export const CreateDeliveryPoolSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the pool, used by operations teams, in reports, etc.'),
      ),
      restaurants: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description('A list of Just Eat restaurant ids served by the delivery pool.'),
        ),
      ),
    }),
    v.metadata({ examples: [{ name: 'Toronto - West', restaurants: [123, 456] }] }),
  ),
  v.metadata({ ref: 'create-delivery-pool' }),
)

export type CreateDeliveryPool = v.InferOutput<typeof CreateDeliveryPoolSchema>

export const CustomerSchema = v.pipe(
  v.partial(
    v.object({
      Address: Address2Schema,
      CustomerReference: v.string(),
      Email: v.string(),
      Location: LocationSchema,
      Name: v.string(),
      PhoneNumber: v.string(),
    }),
  ),
  v.metadata({ ref: 'customer' }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const CustomerV2Schema = v.pipe(
  v.object({
    Address: AddressV2Schema,
    DisplayPhoneNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('If you implement phone masking provide a masked number here'),
      ),
    ),
    Email: v.optional(v.string()),
    Name: v.string(),
    PhoneNumber: v.pipe(v.string(), v.description("The customer's real phone number")),
  }),
  v.metadata({ ref: 'customer-v2' }),
)

export type CustomerV2 = v.InferOutput<typeof CustomerV2Schema>

export const ScoreTypesSchema = v.pipe(
  v.pipe(
    v.union([v.literal(0), v.literal(1), v.literal(2)]),
    v.description(
      'Represent the type of score data. Value of this field will depend on the category.',
    ),
    v.metadata({ examples: [2] }),
  ),
  v.metadata({ ref: 'scoreTypes' }),
)

export type ScoreTypes = v.InferOutput<typeof ScoreTypesSchema>

export const CustomerExperienceScoreDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hasPassed: v.pipe(
          v.boolean(),
          v.description(
            'Represent if the restaurant has passed the customer experience score criteria',
          ),
        ),
        maximumScore: v.pipe(
          v.number(),
          v.description(
            'Represent the maximum customer experience score that can be achieved by the restaurant',
          ),
        ),
        requiredScore: v.pipe(
          v.number(),
          v.description(
            'Represent the customer experience score required to pass the customer experience score criteria',
          ),
        ),
        score: v.pipe(
          v.number(),
          v.description('Represent the customer experience score achieved by the restaurant'),
        ),
        scoreType: v.pipe(
          ScoreTypesSchema,
          v.description(
            'Represent the type of score data. It would always be number (0) customer experience score.',
          ),
        ),
      }),
    ),
    v.description(
      'Details of how customer experience score has contributed to get the segmentation status',
    ),
    v.metadata({
      examples: [
        { hasPassed: false, maximumScore: 50, requiredScore: 40, score: 12, scoreType: 0 },
      ],
    }),
  ),
  v.metadata({ ref: 'customerExperienceScoreDetail' }),
)

export type CustomerExperienceScoreDetail = v.InferOutput<
  typeof CustomerExperienceScoreDetailSchema
>

export const DeliveryAbortWithReasonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deliveryPartnerReasonCode: v.pipe(
          v.string(),
          v.description('The original reason code from the delivery partner'),
          v.metadata({ examples: ['package_damaged'] }),
        ),
        reason: v.pipe(
          v.picklist([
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
          ]),
          v.description('The detailed Just Eat delivery partner cancellation reason code'),
          v.metadata({ examples: ['incorrect_package'] }),
        ),
      }),
    ),
    v.metadata({
      examples: [{ deliveryPartnerReasonCode: 'courier_issue', reason: 'driver_problem' }],
    }),
  ),
  v.metadata({ ref: 'delivery-abort-with-reason' }),
)

export type DeliveryAbortWithReason = v.InferOutput<typeof DeliveryAbortWithReasonSchema>

export const DeliveryDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Location: LocationSchema,
        TimeStampWithUtcOffset: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('This should represent the delivery detailed updated timestamp.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ TimeStampWithUtcOffset: '2018-03-10T14:45:28.7537228+00:00' }] }),
  ),
  v.metadata({ ref: 'delivery-details' }),
)

export type DeliveryDetails = v.InferOutput<typeof DeliveryDetailsSchema>

export const VehicleDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Vehicle: v.pipe(v.string(), v.metadata({ examples: ['Motorbike'] })),
      VehicleRegistration: v.pipe(v.string(), v.metadata({ examples: ['JU51 SAY'] })),
    }),
  ),
  v.metadata({ ref: 'vehicle-details' }),
)

export type VehicleDetails = v.InferOutput<typeof VehicleDetailsSchema>

export const DeliveryDriverAssignedDetailsSchema = v.pipe(
  v.partial(
    v.object({
      DriverContactNumber: v.pipe(
        v.string(),
        v.description("This should represent the driver's contact number."),
        v.metadata({ examples: ['07123456789'] }),
      ),
      DriverName: v.pipe(
        v.string(),
        v.description("This should represent the driver's name."),
        v.metadata({ examples: ['David'] }),
      ),
      EtaAtDeliveryAddress: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        ),
        v.metadata({ examples: ['2020-12-25T16:45:28.7537228+00:00'] }),
      ),
      EtaAtRestaurant: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
        ),
        v.metadata({ examples: ['2020-12-25T15:30:28.7537228+00:00'] }),
      ),
      Location: LocationSchema,
      TimeStampWithUtcOffset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('This should represent the driver assigned timestamp.'),
        v.metadata({ examples: ['2020-12-25T15:45:28.7537228+00:00'] }),
      ),
      VehicleDetails: VehicleDetailsSchema,
    }),
  ),
  v.metadata({ ref: 'delivery-driver-assigned-details' }),
)

export type DeliveryDriverAssignedDetails = v.InferOutput<
  typeof DeliveryDriverAssignedDetailsSchema
>

export const DeliveryDriverDetailsWithEtaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EtaAtDeliveryAddress: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
          ),
        ),
        Location: LocationSchema,
        TimeStampWithUtcOffset: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('This should represent the Eta calculated timestamp.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'delivery-driver-details-with-eta' }),
)

export type DeliveryDriverDetailsWithEta = v.InferOutput<typeof DeliveryDriverDetailsWithEtaSchema>

export const DeliveryDriverLocationSchema = v.pipe(
  v.partial(
    v.object({
      EtaAtDeliveryAddress: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        ),
        v.metadata({ examples: ['2020-12-25T16:45:28.7537228+00:00'] }),
      ),
      EtaAtRestaurant: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
        ),
        v.metadata({ examples: ['2020-12-25T16:30:28.7537228+00:00'] }),
      ),
      Location: v.pipe(
        LocationSchema,
        v.metadata({
          examples: [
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
      TimeStampWithUtcOffset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('This should represent the location updated timestamp.'),
        v.metadata({ examples: ['2020-12-25T15:45:28.7537228+00:00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'delivery-driver-location' }),
)

export type DeliveryDriverLocation = v.InferOutput<typeof DeliveryDriverLocationSchema>

export const DeliveryDriverUnassignedDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Comment: v.pipe(
        v.string(),
        v.description('This should represent the comment on the unassignment.'),
        v.metadata({ examples: ['Order was not ready'] }),
      ),
      DriverContactNumber: v.pipe(
        v.string(),
        v.description("This should represent the driver's contact number."),
        v.metadata({ examples: ['07123456789'] }),
      ),
      DriverName: v.pipe(
        v.string(),
        v.description("This should represent the driver's name."),
        v.metadata({ examples: ['David McDriverson'] }),
      ),
      EtaAtDeliveryAddress: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        ),
        v.metadata({ examples: ['2020-12-25T16:45:28.7537228+00:00'] }),
      ),
      EtaAtRestaurant: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
        ),
        v.metadata({ examples: ['2020-12-25T16:30:28.7537228+00:00'] }),
      ),
      'Location:': v.pipe(
        LocationSchema,
        v.description(
          "This should represent the driver's geographic location (longitude and latitude)",
        ),
      ),
      Reason: v.pipe(
        v.string(),
        v.description(
          "This should represent the delivery partner's reason for unassigning themselves from the order.",
        ),
        v.metadata({ examples: ['package_not_ready'] }),
      ),
      TimeStampWithUtcOffset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('This should represent the driver unassigned timestamp.'),
        v.metadata({ examples: ['2020-12-25T15:30:28.7537228+00:00'] }),
      ),
      UnassignedBy: v.pipe(
        v.string(),
        v.description('This should represent the actor who triggered unassignment.'),
        v.metadata({ examples: ['operation'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'delivery-driver-unassigned-details' }),
)

export type DeliveryDriverUnassignedDetails = v.InferOutput<
  typeof DeliveryDriverUnassignedDetailsSchema
>

export const DeliveryEtaMinutesSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          Approximate: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Approximate delivery eta in minutes'),
          ),
          RangeLower: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Lower bound of delivery eta in minutes'),
          ),
          RangeUpper: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Upper bound of delivery eta in minutes'),
          ),
        }),
      ),
    ),
    v.metadata({ examples: [{ Approximate: null, RangeLower: 35, RangeUpper: 50 }] }),
  ),
  v.metadata({ ref: 'delivery-eta-minutes' }),
)

export type DeliveryEtaMinutes = v.InferOutput<typeof DeliveryEtaMinutesSchema>

export const DeliveryPoolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the pool, used by operations teams, in reports, etc.'),
        ),
        restaurants: v.pipe(
          v.array(v.number()),
          v.description('A list of Just Eat restaurant ids served by the delivery pool.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ name: 'Toronto - West', restaurants: [123, 456] }] }),
  ),
  v.metadata({ ref: 'delivery-pool' }),
)

export type DeliveryPool = v.InferOutput<typeof DeliveryPoolSchema>

export const DeliveryPoolHoursSchema = v.pipe(
  v.pipe(
    v.object({
      friday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Friday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Friday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      monday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Monday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Monday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      saturday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Saturday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Saturday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      sunday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Sunday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Sunday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      thursday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Thursday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Thursday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      tuesday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Tuesday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Tuesday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
      wednesday: v.object({
        closed: v.optional(
          v.pipe(v.boolean(), v.description('true if the pool is closed for the day')),
        ),
        poolTimes: v.pipe(
          v.array(
            v.object({
              endTime: v.pipe(v.string(), v.description('pool end time for Wednesday (HH:mm)')),
              startTime: v.pipe(v.string(), v.description('pool start time for Wednesday (HH:mm)')),
            }),
          ),
          v.description('pool start and end times for the day'),
        ),
      }),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'delivery-pool-hours' }),
)

export type DeliveryPoolHours = v.InferOutput<typeof DeliveryPoolHoursSchema>

export const DeliveryRestaurantslistSchema = v.pipe(
  v.partial(
    v.object({
      restaurants: v.pipe(
        v.array(v.number()),
        v.description('A list of Just Eat restaurant ids served by the pool.'),
        v.metadata({ examples: [[10202, 10203]] }),
      ),
    }),
  ),
  v.metadata({ ref: 'delivery-restaurantslist' }),
)

export type DeliveryRestaurantslist = v.InferOutput<typeof DeliveryRestaurantslistSchema>

export const DocumentContentTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['image/jpeg', 'image/png', 'application/pdf', 'application/msword']),
    v.description(
      'The content type of this document. Can be used by the client to display the file correctly',
    ),
  ),
  v.metadata({ ref: 'documentContentType' }),
)

export type DocumentContentType = v.InferOutput<typeof DocumentContentTypeSchema>

export const DocumentMetadataSchema = v.pipe(
  v.partial(
    v.object({
      contentType: v.pipe(DocumentContentTypeSchema, v.description('Content type of the document')),
      dateAdded: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the document is added [YYYY-MM-DDThh:mm:ssZ (UTC)]'),
      ),
      documentKey: v.pipe(
        v.string(),
        v.description(
          'Key of document being added. This is the s3 object key that you have already added',
        ),
        v.metadata({ examples: ['images/signup/menu-1.jpg'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'documentMetadata' }),
)

export type DocumentMetadata = v.InferOutput<typeof DocumentMetadataSchema>

export const DocumentTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'Menu',
      'PhotoId',
      'AddressProof',
      'FsaCertificate',
      'Logo',
      'OwnershipInfo',
      'Shopfront',
    ]),
    v.description('The type of the document'),
  ),
  v.metadata({ ref: 'documentType' }),
)

export type DocumentType = v.InferOutput<typeof DocumentTypeSchema>

export const DocumentSchema = v.pipe(
  v.partial(
    v.object({
      documentMetadata: v.pipe(
        DocumentMetadataSchema,
        v.description('Metadata of document being added'),
      ),
      documentType: v.pipe(DocumentTypeSchema, v.description('Type of document being added')),
    }),
  ),
  v.metadata({ ref: 'document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentLinkResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        documentKey: v.pipe(v.string(), v.description('The name of the document')),
        headers: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Headers that will be passed when calling S3'),
        ),
        href: v.pipe(
          v.string(),
          v.description(
            'The signed URL for S3. It includes the random generated file name which is usually a GUID.',
          ),
        ),
        method: v.pipe(
          v.picklist(['GET', 'PUT', 'DELETE']),
          v.description('The method the client should use when calling S3'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          headers: { 'x-amz-meta-documenttype': 'Menu', 'x-amz-server-side-encryption': 'AES256' },
          href: 'https://s3.eu-west-1.amazonaws.com/uk/restaurants/restaurantId/fileName?X-Amz-Expires=180',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'documentLinkResponse' }),
)

export type DocumentLinkResponse = v.InferOutput<typeof DocumentLinkResponseSchema>

export const DocumentRejectionTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The rejection reason of a document'),
  ),
  v.metadata({ ref: 'documentRejectionType' }),
)

export type DocumentRejectionType = v.InferOutput<typeof DocumentRejectionTypeSchema>

export const DocumentReviewsSchema = v.pipe(
  v.partial(
    v.object({
      rejectionReasons: v.pipe(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                comment: v.pipe(v.string(), v.description('Any other review comments')),
                type: DocumentRejectionTypeSchema,
              }),
            ),
          ),
          v.minLength(0),
          v.maxLength(10),
        ),
        v.description('An array of rejection reasons'),
      ),
    }),
  ),
  v.metadata({ ref: 'documentReviews' }),
)

export type DocumentReviews = v.InferOutput<typeof DocumentReviewsSchema>

export const DocumentStateSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The state of a document'),
  ),
  v.metadata({ ref: 'documentState' }),
)

export type DocumentState = v.InferOutput<typeof DocumentStateSchema>

export const DocumentStateUpdateSchema = v.pipe(
  v.partial(
    v.object({
      documentState: v.pipe(DocumentStateSchema, v.description('The new state of the document')),
    }),
  ),
  v.metadata({ ref: 'documentStateUpdate' }),
)

export type DocumentStateUpdate = v.InferOutput<typeof DocumentStateUpdateSchema>

export const DriverLocationSchema = v.pipe(
  v.partial(
    v.object({
      Location: LocationV2Schema,
      OrderId: v.string(),
      TimeStamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'driver-location' }),
)

export type DriverLocation = v.InferOutput<typeof DriverLocationSchema>

export const DriverStatusSchema = v.pipe(
  v.partial(
    v.object({
      DriverContactNumber: v.string(),
      DriverName: v.string(),
      EstimatedDeliveryTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      EstimatedPickupTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Event: v.picklist([
        'DriverAssigned',
        'DriverAtRestaurant',
        'OnItsWay',
        'AtDeliveryAddress',
        'Delivered',
      ]),
      OrderId: v.string(),
      TimeStamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'driver-status' }),
)

export type DriverStatus = v.InferOutput<typeof DriverStatusSchema>

export const EmailaddressSchema = v.pipe(
  v.partial(
    v.object({
      EmailAddress: v.pipe(v.string(), v.description('An email address for an account.')),
    }),
  ),
  v.metadata({ ref: 'emailaddress' }),
)

export type Emailaddress = v.InferOutput<typeof EmailaddressSchema>

export const EstimatedDeliveryTimeSchema = v.pipe(
  v.partial(v.object({ DurationInMinutes: v.string(), RestaurantReference: v.string() })),
  v.metadata({ ref: 'estimated-delivery-time' }),
)

export type EstimatedDeliveryTime = v.InferOutput<typeof EstimatedDeliveryTimeSchema>

export const EstimatedTimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ bestGuess: v.pipe(v.string(), v.description('Your best estimation (hh:mm:ss)')) }),
    ),
    v.metadata({ examples: [{ bestGuess: '00:35:00' }] }),
  ),
  v.metadata({ ref: 'estimated-time' }),
)

export type EstimatedTime = v.InferOutput<typeof EstimatedTimeSchema>

export const EtaEstimateSchema = v.pipe(
  v.partial(
    v.object({
      bestGuess: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
        ),
      ),
      estimatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('This is the time at which you are doing the estimation'),
      ),
    }),
  ),
  v.metadata({ ref: 'eta-estimate' }),
)

export type EtaEstimate = v.InferOutput<typeof EtaEstimateSchema>

export const ExtensibleObjectSchema = v.pipe(v.any(), v.metadata({ ref: 'extensibleObject' }))

export type ExtensibleObject = v.InferOutput<typeof ExtensibleObjectSchema>

export const Fee2Schema = v.pipe(
  v.partial(v.object({ Type: v.string(), Value: v.number() })),
  v.metadata({ ref: 'fee' }),
)

export type Fee2 = v.InferOutput<typeof Fee2Schema>

export const FulfillmentSchema = v.pipe(
  v.partial(
    v.object({
      Method: v.string(),
      PickupTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Table: v.string(),
    }),
  ),
  v.metadata({ ref: 'fulfillment' }),
)

export type Fulfillment = v.InferOutput<typeof FulfillmentSchema>

export const FulfilmentV2Schema = v.pipe(
  v.pipe(
    v.object({
      DueAsap: v.optional(v.pipe(v.boolean(), v.description('If food should be delivered ASAP'))),
      DueDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the customer expects the food. Time must be in the future'),
      ),
      Method: v.picklist(['Delivery', 'Collection']),
    }),
    v.metadata({
      examples: [{ DueAsap: false, DueDate: '2020-01-01T09:00:00.000Z', Method: 'Delivery' }],
    }),
  ),
  v.metadata({ ref: 'fulfilment-v2' }),
)

export type FulfilmentV2 = v.InferOutput<typeof FulfilmentV2Schema>

export const HygieneSchemeSchema = v.pipe(
  v.pipe(
    v.union([v.literal(0), v.literal(1), v.literal(2)]),
    v.description('Denotes the type of hygiene scheme supported'),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'hygieneScheme' }),
)

export type HygieneScheme = v.InferOutput<typeof HygieneSchemeSchema>

export const HygieneScoreDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hasPassed: v.pipe(
          v.boolean(),
          v.description('Represent if the restaurant has passed the hygiene score criteria'),
        ),
        maximumScore: v.pipe(
          v.nullable(v.union([v.number(), v.string(), v.object({})])),
          v.description(
            'Represent the maximum hygiene score that can be achieved. Based in the score type value, type of this field can be string or number of in future anything else',
          ),
        ),
        requiredScore: v.pipe(
          v.union([v.number(), v.string(), v.object({})]),
          v.description(
            'Represent the hygiene score required to pass hygiene criteria. Based in the score type value, type of this field can be string or number of in future anything else',
          ),
        ),
        scheme: v.pipe(
          HygieneSchemeSchema,
          v.description('Represent the hygiene scheme used by the restaurant'),
        ),
        score: v.pipe(
          v.union([v.number(), v.string(), v.object({})]),
          v.description(
            'Represent the hygiene score achieved by restaurant. Based in the score type value, type of this field can be string or number of in future anything else',
          ),
        ),
        scoreType: v.pipe(
          ScoreTypesSchema,
          v.description(
            'Represent the type of score data. Value of this field will depend which hygiene method is supported by restaurant.',
          ),
        ),
      }),
    ),
    v.description(
      'Details of hygiene rating experience score has contributed to get the segmentation status',
    ),
    v.metadata({
      examples: [
        { hasPassed: true, maximumScore: 5, requiredScore: 3, scheme: 1, score: 5, scoreType: 0 },
      ],
    }),
  ),
  v.metadata({ ref: 'hygieneScoreDetail' }),
)

export type HygieneScoreDetail = v.InferOutput<typeof HygieneScoreDetailSchema>

export const InitialRestaurantRequestSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(
        v.partial(
          v.object({
            city: v.pipe(
              v.string(),
              v.description('The name of the city the restaurant is located'),
            ),
            lines: v.pipe(
              v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(3)),
              v.description('The address lines the restaurant is located'),
            ),
            postalCode: v.pipe(
              v.string(),
              v.description('The post code the restaurant is located'),
            ),
          }),
        ),
        v.description('The address of the restaurant'),
      ),
      name: v.pipe(v.string(), v.description('The name of the restaurant')),
      owner: v.pipe(
        v.partial(
          v.object({
            emailAddress: v.pipe(
              v.string(),
              v.description('The email address of the restaurant owner'),
            ),
            familyName: v.pipe(v.string(), v.description('The last name of the restaurant owner')),
            givenName: v.pipe(v.string(), v.description('The first name of the restaurant owner')),
            phoneNumber: v.pipe(
              v.string(),
              v.description('The phone number of the restaurant owner'),
            ),
          }),
        ),
        v.description('The owner of the restaurant'),
      ),
    }),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'initialRestaurantRequest' }),
)

export type InitialRestaurantRequest = v.InferOutput<typeof InitialRestaurantRequestSchema>

type Item2Type = {
  Description?: string | undefined
  Items?: v.InferOutput<typeof Item2Schema>[] | undefined
  OptionReference?: string | undefined
  Quantity?: number | undefined
  Reference?: string | undefined
}

export const Item2Schema: v.GenericSchema<Item2Type> = v.pipe(
  v.partial(
    v.object({
      Description: v.string(),
      Items: v.array(v.lazy(() => Item2Schema)),
      OptionReference: v.string(),
      Quantity: v.number(),
      Reference: v.string(),
    }),
  ),
  v.metadata({ ref: 'item' }),
)

export type Item2 = v.InferOutput<typeof Item2Schema>

type ItemV2Type = {
  Items?: ItemV2Type[] | undefined
  Name?: string | undefined
  Quantity?: number | undefined
  Reference?: string | undefined
  UnitPrice?: number | undefined
}

export const ItemV2Schema: v.GenericSchema<ItemV2Type> = v.pipe(
  v.partial(
    v.object({
      Items: v.array(v.lazy(() => ItemV2Schema)),
      Name: v.string(),
      Quantity: v.pipe(v.number(), v.integer()),
      Reference: v.string(),
      UnitPrice: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'item-v2' }),
)

export type ItemV2 = v.InferOutput<typeof ItemV2Schema>

export const ItemsV2Schema = v.pipe(
  v.object({
    Items: v.optional(v.array(ItemV2Schema)),
    Name: v.string(),
    Quantity: v.pipe(v.number(), v.integer(), v.minValue(1)),
    Reference: v.pipe(v.string(), v.description("The item's ID that you hold")),
    TotalPrice: v.pipe(
      v.number(),
      v.description('Price of this item x quantity and all sub items'),
    ),
    UnitPrice: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'items-v2' }),
)

export type ItemsV2 = v.InferOutput<typeof ItemsV2Schema>

export const LateOrderCompensationOptionsSchema = v.pipe(
  v.array(LateOrderCompensationOptionSchema),
  v.metadata({ ref: 'late-order-compensation-options' }),
)

export type LateOrderCompensationOptions = v.InferOutput<typeof LateOrderCompensationOptionsSchema>

export const LateOrderCompensationQuery2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        compensationOptions: v.pipe(
          LateOrderCompensationOptionsSchema,
          v.description('List of possible options for compensation'),
        ),
        orderId: v.pipe(v.string(), v.description('Just Eat order identifier')),
        restaurantId: v.pipe(v.string(), v.description('Just Eat restaurant identifier')),
        tenant: v.pipe(v.string(), v.description('Tenant (Country) of order restaurant.')),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'late-order-compensation-query' }),
)

export type LateOrderCompensationQuery2 = v.InferOutput<typeof LateOrderCompensationQuery2Schema>

export const LateOrderQuerySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        orderId: v.pipe(v.string(), v.description('Just Eat order identifier')),
        restaurantId: v.pipe(v.string(), v.description('Just Eat restaurant identifier')),
        tenant: v.pipe(v.string(), v.description('Tenant (Country) of order restaurant.')),
      }),
    ),
    v.metadata({
      examples: [{ OrderId: 'wiej234idf09i29jijgf4', RestaurantId: '110230', Tenant: 'uk' }],
    }),
  ),
  v.metadata({ ref: 'late-order-query' }),
)

export type LateOrderQuery = v.InferOutput<typeof LateOrderQuerySchema>

export const LinesV2Schema = v.pipe(
  v.object({
    LastCardDigits: v.optional(v.string()),
    Paid: v.optional(v.boolean()),
    ServiceFee: v.optional(v.number()),
    Type: v.picklist(['Cash', 'Card', 'AccountCredit', 'Voucher']),
    Value: v.optional(v.number()),
  }),
  v.metadata({ ref: 'lines-v2' }),
)

export type LinesV2 = v.InferOutput<typeof LinesV2Schema>

export const MenuIngestionCompleteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        correlationId: v.pipe(
          v.string(),
          v.description('The ID of the execution which has been completed'),
        ),
        fault: v.pipe(
          v.partial(
            v.object({
              errors: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      code: v.pipe(v.string(), v.description('An alphanumeric code for the error')),
                      description: v.pipe(
                        v.string(),
                        v.description('A description of the error to help you resolve the issue'),
                      ),
                    }),
                  ),
                ),
                v.description('Details of errors which caused the fault'),
              ),
              id: v.pipe(v.string(), v.description('A unique ID for the fault')),
            }),
          ),
          v.description(
            'Details of the fault which caused the menu ingestion to fail. This is only present if menu ingestion did not complete successfully',
          ),
        ),
        restaurantId: v.pipe(v.string(), v.description('The Just Eat restaurant ID')),
        result: v.pipe(
          v.picklist(['success', 'fail']),
          v.description('The result of the menu ingestion process'),
        ),
        tenant: v.pipe(
          v.picklist(['au', 'dk', 'es', 'ie', 'it', 'no', 'uk', 'nz']),
          v.description('Country code for the market the restaurant is in'),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The ISO-8601 datetime at which the menu ingestion completed'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'menu-ingestion-complete' }),
)

export type MenuIngestionComplete = v.InferOutput<typeof MenuIngestionCompleteSchema>

export const ObjectSchema = v.pipe(v.object({}), v.metadata({ ref: 'object' }))

export type Object = v.InferOutput<typeof ObjectSchema>

export const OnItsWayDetailsSchema = v.pipe(
  v.partial(
    v.object({
      EstimatedArrivalTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "This should represent the delivery partner's best guess at when the driver will arrive at the customer's address. In other words, it should not just contain the delivery time initially requested by Just Eat.",
        ),
        v.metadata({ examples: ['2020-12-25T16:45:28.7537228+00:00'] }),
      ),
      Location: LocationSchema,
      TimeStampWithUtcOffset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('This should represent the driver on its ways timestamp.'),
        v.metadata({ examples: ['2020-12-25T15:30:28.7537228+00:00'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'on-its-way-details' }),
)

export type OnItsWayDetails = v.InferOutput<typeof OnItsWayDetailsSchema>

export const OnItsWayPercentageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hasPassed: v.pipe(
          v.boolean(),
          v.description('Represent if the restaurant has passed the on-its-way threshold'),
        ),
        requiredScore: v.pipe(
          v.number(),
          v.description(
            'Represent the on its way percentage required to pass the on-its-way threshold',
          ),
        ),
        score: v.pipe(
          v.number(),
          v.description('Represent the on-its-way percentage of restaurant'),
        ),
        scoreType: v.pipe(
          ScoreTypesSchema,
          v.description(
            'Represent the type of score data. It would always be percentage (1) for on-its-way.',
          ),
        ),
      }),
    ),
    v.description(
      'Details of how on its way experience score has contributed to get the segmentation status',
    ),
    v.metadata({ examples: [{ hasPassed: true, requiredScore: 70, score: 84, scoreType: 1 }] }),
  ),
  v.metadata({ ref: 'onItsWayPercentage' }),
)

export type OnItsWayPercentage = v.InferOutput<typeof OnItsWayPercentageSchema>

export const OrderAcceptRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimeAcceptedFor: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ TimeAcceptedFor: '2018-03-10T14:45:28Z' }] }),
  ),
  v.metadata({ ref: 'order-accept-request' }),
)

export type OrderAcceptRequest = v.InferOutput<typeof OrderAcceptRequestSchema>

export const OrderAcceptedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AcceptedFor: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Event: v.string(),
        OrderId: v.string(),
      }),
    ),
    v.metadata({
      examples: [
        { AcceptedFor: '2018-03-10T14:45:28Z', Event: 'OrderAccepted', OrderId: '123456' },
      ],
    }),
  ),
  v.metadata({ ref: 'order-accepted' }),
)

export type OrderAccepted = v.InferOutput<typeof OrderAcceptedSchema>

export const OrderCancelRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Message: v.pipe(v.string(), v.description('Reason why this order is being cancelled.')),
      }),
    ),
    v.metadata({ examples: [{ Message: 'Customer requested the order to be cancelled' }] }),
  ),
  v.metadata({ ref: 'order-cancel-request' }),
)

export type OrderCancelRequest = v.InferOutput<typeof OrderCancelRequestSchema>

export const OrderCancelled2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Event: v.string(),
        OrderId: v.string(),
        Reason: v.pipe(
          v.picklist([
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
          ]),
          v.description('The reason the order was cancelled.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          Event: 'OrderCancelled',
          OrderId: 'ijdhpy7bdusgtc28bapspa',
          Reason: 'system_cancelled_other',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'order-cancelled' }),
)

export type OrderCancelled2 = v.InferOutput<typeof OrderCancelled2Schema>

export const OrderDueDateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DueDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The updated ETA for the order'),
        ),
      }),
    ),
    v.metadata({ examples: [{ DueDate: '2019-12-25T14:45:28Z' }] }),
  ),
  v.metadata({ ref: 'order-due-date-request' }),
)

export type OrderDueDateRequest = v.InferOutput<typeof OrderDueDateRequestSchema>

export const OrderReadyForPreparationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Currency: v.string(),
        Customer: v.partial(v.object({ Id: v.string(), Name: v.string() })),
        CustomerNotes: v.record(v.string(), v.string()),
        Fulfilment: v.partial(
          v.object({
            Address: v.partial(
              v.object({
                City: v.string(),
                Geolocation: LocationSchema,
                Lines: v.array(v.string()),
                PostalCode: v.string(),
              }),
            ),
            CustomerDueAsap: v.boolean(),
            CustomerDueDate: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Method: v.picklist(['Delivery', 'Collection']),
            PhoneNumber: v.string(),
            PreparationTime: v.string(),
            PrepareFor: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
        IsTest: v.boolean(),
        Items: v.array(ItemV2Schema),
        OrderId: v.string(),
        Payment: v.partial(
          v.object({
            Lines: v.array(
              v.partial(
                v.object({
                  Paid: v.boolean(),
                  Type: v.picklist(['card', 'cash', 'credit', 'other']),
                  Value: v.number(),
                }),
              ),
            ),
          }),
        ),
        PlacedDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        PriceBreakdown: v.partial(
          v.object({
            Discount: v.number(),
            Fees: v.partial(
              v.object({ Delivery: v.number(), Other: v.number(), ServiceCharge: v.number() }),
            ),
            Items: v.number(),
            Taxes: v.number(),
            Tips: v.number(),
          }),
        ),
        Restaurant: v.partial(
          v.object({
            Address: v.partial(
              v.object({
                City: v.string(),
                Geolocation: LocationSchema,
                Lines: v.array(v.string()),
                PostalCode: v.string(),
              }),
            ),
            Id: v.string(),
            Name: v.string(),
            PhoneNumber: v.string(),
            Reference: v.string(),
          }),
        ),
        TotalPrice: v.number(),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'order-ready-for-preparation' }),
)

export type OrderReadyForPreparation = v.InferOutput<typeof OrderReadyForPreparationSchema>

export const OrderRejectRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Message: v.pipe(v.string(), v.description('Reason why this order is being rejected.')),
      }),
    ),
    v.metadata({ examples: [{ Message: 'Kitchen overloaded' }] }),
  ),
  v.metadata({ ref: 'order-reject-request' }),
)

export type OrderRejectRequest = v.InferOutput<typeof OrderRejectRequestSchema>

export const OrderRejectedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Event: v.string(),
        RejectedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        RejectedBy: v.string(),
        RejectedReason: v.string(),
      }),
    ),
    v.metadata({
      examples: [
        {
          Event: 'OrderRejected',
          RejectedAt: '2018-03-10T14:45:28Z',
          RejectedBy: '123456',
          RejectedReason: 'Kitchen overloaded',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'order-rejected' }),
)

export type OrderRejected = v.InferOutput<typeof OrderRejectedSchema>

export const PaymentSchema = v.pipe(
  v.partial(
    v.object({
      CardCharges: v.number(),
      CashOnDelivery: v.boolean(),
      DeliveryCharge: v.number(),
      DriverTipValue: v.number(),
      Fees: v.array(Fee2Schema),
      RestaurantTipValue: v.number(),
      Total: v.number(),
    }),
  ),
  v.metadata({ ref: 'payment' }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const RestaurantDetailsSchema = v.pipe(
  v.object({
    Address: v.string(),
    City: v.optional(v.string()),
    Email: v.string(),
    Id: v.pipe(v.number(), v.integer()),
    Location: LocationSchema,
    Name: v.string(),
    PhoneNumber: v.optional(v.string()),
    Postcode: v.optional(v.string()),
  }),
  v.metadata({ ref: 'restaurant-details' }),
)

export type RestaurantDetails = v.InferOutput<typeof RestaurantDetailsSchema>

export const OrderRequestSchema = v.pipe(
  v.object({
    Basket: v.string(),
    Customer: CustomerSchema,
    CustomerNote: v.optional(v.string()),
    DueDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    EventUpdateUri: v.optional(v.string()),
    FriendlyOrderReference: v.optional(v.string()),
    Fulfillment: v.optional(FulfillmentSchema),
    IsRds: v.optional(v.boolean()),
    OrderReference: v.string(),
    PartnerName: v.optional(v.string()),
    PartnerSubscriptionId: v.pipe(v.number(), v.integer()),
    Payment: PaymentSchema,
    PlacedDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    RestaurantDetails: RestaurantDetailsSchema,
    RestaurantReference: v.optional(v.string()),
    TimeStampAccepted: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'order-request' }),
)

export type OrderRequest = v.InferOutput<typeof OrderRequestSchema>

export const TaxV2Schema = v.pipe(
  v.object({ Percentage: v.number(), Type: v.string(), Value: v.number() }),
  v.metadata({ ref: 'tax-v2' }),
)

export type TaxV2 = v.InferOutput<typeof TaxV2Schema>

export const PaymentV2Schema = v.pipe(
  v.pipe(
    v.object({
      Fees: v.optional(v.array(Fee2Schema)),
      Lines: v.array(LinesV2Schema),
      PaidDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Taxes: v.optional(v.array(TaxV2Schema)),
      Tips: v.optional(v.array(Fee2Schema)),
    }),
    v.metadata({
      examples: [
        {
          Fees: [
            { Type: 'card', Value: 0.25 },
            { Type: 'delivery', Value: 3.5 },
          ],
          Lines: [
            { LastCardDigits: '1234', Paid: true, ServiceFee: 0, Type: 'Card', Value: 19.95 },
          ],
          Tips: [{ Type: 'driver', Value: 2.5 }],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'payment-v2' }),
)

export type PaymentV2 = v.InferOutput<typeof PaymentV2Schema>

export const RestaurantV2Schema = v.pipe(
  v.union([
    v.partial(
      v.object({ Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Our restaurant ID')) }),
    ),
    v.partial(
      v.object({
        Reference: v.pipe(
          v.string(),
          v.description('If we hold a mapping for your restaurant IDs to ours - use your ID here'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'restaurant-v2' }),
)

export type RestaurantV2 = v.InferOutput<typeof RestaurantV2Schema>

export const OrderRequestV2Schema = v.pipe(
  v.object({
    Customer: CustomerV2Schema,
    CustomerNotes: v.optional(
      v.pipe(
        v.partial(v.object({ NoteForDelivery: v.string(), NoteForRestaurant: v.string() })),
        v.metadata({
          examples: [{ NoteForDelivery: 'Red door', NoteForRestaurant: 'Make it spicy' }],
        }),
      ),
    ),
    FriendlyOrderReference: v.optional(v.string()),
    Fulfilment: FulfilmentV2Schema,
    IsTest: v.optional(v.boolean()),
    Items: v.array(ItemsV2Schema),
    OrderReference: v.string(),
    Payment: PaymentV2Schema,
    Restaurant: RestaurantV2Schema,
    TotalPrice: v.number(),
  }),
  v.metadata({ ref: 'order-request-v2' }),
)

export type OrderRequestV2 = v.InferOutput<typeof OrderRequestV2Schema>

export const OrderStatusRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Data: v.optional(v.record(v.string(), v.string())),
      Message: v.optional(v.string()),
      Status: v.pipe(
        v.picklist(['InKitchen', 'FailedToSendToKitchen', 'Accepted', 'Rejected']),
        v.description('The requested new state of the order'),
      ),
      TimeAcceptedFor: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      TimeStamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
    v.metadata({ examples: [{ Status: 'Accepted', TimeStamp: '2018-03-10T14:45:28Z' }] }),
  ),
  v.metadata({ ref: 'order-status-request' }),
)

export type OrderStatusRequest = v.InferOutput<typeof OrderStatusRequestSchema>

export const OrderTimeUpdatedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dayOfWeek: v.pipe(
          v.picklist([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
          ]),
          v.description('The day of the week that has been updated.'),
        ),
        lowerBoundMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Order time lower bound value, in minutes.'),
        ),
        restaurantId: v.pipe(v.string(), v.description('The Just Eat restaurant ID')),
        serviceType: v.pipe(
          v.picklist(['Delivery', 'Collection']),
          v.description('Service type of the order time.'),
        ),
        upperBoundMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Order time upper bound value, in minutes.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          dayOfWeek: 'Monday',
          lowerBoundMinutes: 35,
          restaurantId: '123456',
          serviceType: 'Delivery',
          upperBoundMinutes: 50,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'order-time-updated' }),
)

export type OrderTimeUpdated = v.InferOutput<typeof OrderTimeUpdatedSchema>

export const OrderScoreDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hasPassed: v.pipe(
          v.boolean(),
          v.description('Represent if the restaurant has passed the order score criteria'),
        ),
        maximumScore: v.pipe(
          v.number(),
          v.description('Represent the maximum order score that can be achieved by the restaurant'),
        ),
        requiredScore: v.pipe(
          v.number(),
          v.description('Represent the order score required to pass the order score criteria'),
        ),
        score: v.pipe(
          v.number(),
          v.description('Represent the order score achieved by the restaurant'),
        ),
        scoreType: v.pipe(
          ScoreTypesSchema,
          v.description(
            'Represent the type of score data. It would always be number (0) customer experience score.',
          ),
        ),
      }),
    ),
    v.description('Details of how order score has contributed to get the segmentation status'),
    v.metadata({
      examples: [{ hasPassed: true, maximumScore: 50, requiredScore: 20, score: 48, scoreType: 0 }],
    }),
  ),
  v.metadata({ ref: 'orderScoreDetail' }),
)

export type OrderScoreDetail = v.InferOutput<typeof OrderScoreDetailSchema>

export const OrderTimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dayOfWeek: v.pipe(
          v.picklist([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
          ]),
          v.description('Day of week for order time'),
        ),
        lowerBoundMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Order time lower bound value, in minutes.'),
        ),
        serviceType: v.pipe(
          v.picklist(['Delivery', 'Collection']),
          v.description('Service type of the order time'),
        ),
        upperBoundMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Order time upper bound value, in minutes.'),
        ),
      }),
    ),
    v.description('The object representing order time entry'),
    v.metadata({
      examples: [
        {
          dayOfWeek: 'Monday',
          lowerBoundMinutes: 35,
          serviceType: 'Delivery',
          upperBoundMinutes: 50,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'orderTime' }),
)

export type OrderTime = v.InferOutput<typeof OrderTimeSchema>

export const PartnerRestaurantTemporaryOfflineStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ Message: v.string(), Status: v.picklist(['TempOffline', 'ClosedToday', 'None']) }),
    ),
    v.metadata({ examples: [{ Message: 'Too busy', Status: 'TempOffline' }] }),
  ),
  v.metadata({ ref: 'partner-restaurant-temporary-offline-status' }),
)

export type PartnerRestaurantTemporaryOfflineStatus = v.InferOutput<
  typeof PartnerRestaurantTemporaryOfflineStatusSchema
>

export const PasswordSchema = v.pipe(
  v.partial(
    v.object({
      Password: v.pipe(v.string(), v.description('A password for a consumers account.')),
    }),
  ),
  v.metadata({ ref: 'password' }),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const PatchDeliveryPoolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the pool, used by operations teams, in reports, etc.'),
        ),
        restaurants: v.pipe(
          v.array(v.number()),
          v.description('A list of Just Eat restaurant ids served by the delivery pool.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ name: 'Toronto - North' }] }),
  ),
  v.metadata({ ref: 'patch-delivery-pool' }),
)

export type PatchDeliveryPool = v.InferOutput<typeof PatchDeliveryPoolSchema>

export const ProductIdListSchema = v.pipe(
  v.array(v.pipe(v.string(), v.description('Array of partner product identifiers'))),
  v.metadata({ ref: 'product-id-list' }),
)

export type ProductIdList = v.InferOutput<typeof ProductIdListSchema>

export const ReadyForPickupSchema = v.pipe(
  v.partial(
    v.object({
      Event: v.literal('Ready for pickup'),
      Timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ready-for-pickup' }),
)

export type ReadyForPickup = v.InferOutput<typeof ReadyForPickupSchema>

export const ResolveAttemptedDeliveryCancelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReasonCode: v.pipe(
          v.picklist([
            'new_address_not_within_area',
            'unable_to_reprepare',
            'driver_not_available',
            'area_unsafe',
            'customer_doesnt_want_anymore',
          ]),
          v.description('The reason the order has been cancelled'),
        ),
      }),
    ),
    v.metadata({ examples: [{ ReasonCode: 'new_address_not_within_area' }] }),
  ),
  v.metadata({ ref: 'resolve-attempted-delivery-cancel' }),
)

export type ResolveAttemptedDeliveryCancel = v.InferOutput<
  typeof ResolveAttemptedDeliveryCancelSchema
>

export const ResolveAttemptedDeliveryRedeliverSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NewDueDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Updated due date for delivery of the order'),
        ),
        Status: v.pipe(
          v.picklist(['driver_at_address', 'repreparing']),
          v.description('The current status of the order'),
        ),
      }),
    ),
    v.metadata({ examples: [{ NewDueDate: '2018-03-10T14:45:28Z', Status: 'driver_at_address' }] }),
  ),
  v.metadata({ ref: 'resolve-attempted-delivery-redeliver' }),
)

export type ResolveAttemptedDeliveryRedeliver = v.InferOutput<
  typeof ResolveAttemptedDeliveryRedeliverSchema
>

export const RestaurantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.partial(
            v.object({
              city: v.pipe(
                v.string(),
                v.description('The name of the city the restaurant is located'),
              ),
              lines: v.pipe(
                v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(3)),
                v.description('The address lines the restaurant is located'),
              ),
              postalCode: v.pipe(
                v.string(),
                v.description('The post code the restaurant is located'),
              ),
            }),
          ),
          v.description('The address of the restaurant'),
        ),
        applicationMetadata: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                applicationType: v.pipe(
                  v.nullable(v.picklist(['Unknown', 'Standard', 'NonStandard'])),
                  v.description('The type of sign up application i.e. Standard, Non-Standard.'),
                ),
                occupancyType: v.pipe(
                  v.nullable(
                    v.picklist([
                      'Unknown',
                      'Single',
                      'MultipleBusinessSingleOwnership',
                      'MultipleBusinessMultipleOwnership',
                      'Other',
                    ]),
                  ),
                  v.description(
                    'The nature of occupancy that restaurant is using e.g Single, Multiple businesses under one ownership, Multiple businesses under multiple ownership etc...',
                  ),
                ),
                premiseType: v.pipe(
                  v.nullable(
                    v.picklist([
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
                  ),
                  v.description(
                    'The type of premises that restaurant is using e.g Pub, Hotel, Stall etc...',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Extra information about the restaurant, like the premises and ownership status',
          ),
        ),
        applicationState: v.pipe(
          ApplicationStateSchema,
          v.description('The current application state of the restaurant'),
        ),
        bankDetails: v.pipe(
          v.partial(
            v.object({
              accountHolderName: v.pipe(v.string(), v.description('The name on the bank account')),
              bankAccountNumber: v.pipe(v.string(), v.description('The bank account number')),
              bankName: v.pipe(v.string(), v.description('The name of the bank')),
              bankSortCode: v.pipe(v.string(), v.description('The sort code')),
            }),
          ),
          v.description('Account holder information for the restaurant'),
        ),
        createdDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the restaurant was created [YYYY-MM-DDThh:mm:ssZ (UTC)]'),
        ),
        fulfilment: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.picklist(['DeliveryAndCollection', 'CollectionOnly', 'JustEatDelivery']),
                v.description('The delivery type of the restaurant'),
              ),
            }),
          ),
          v.description('The delivery type of the restaurant'),
        ),
        hygiene: v.pipe(
          v.partial(v.object({ rating: v.pipe(v.string(), v.description('The rating score')) })),
          v.description('The food hygiene rating for the restaurant'),
        ),
        lastUpdatedDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the restaurant was last updated [YYYY-MM-DDThh:mm:ssZ (UTC)]'),
        ),
        menu: v.pipe(
          v.partial(
            v.object({
              requestedCuisines: v.pipe(
                v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(2)),
                v.description('The restaurant cuisines'),
              ),
            }),
          ),
          v.description('The restaurant menu'),
        ),
        name: v.pipe(v.string(), v.description('The name of the restaurant')),
        owner: v.pipe(
          v.partial(
            v.object({
              emailAddress: v.pipe(
                v.string(),
                v.description('The email address of the restaurant owner'),
              ),
              familyName: v.pipe(
                v.string(),
                v.description('The last name of the restaurant owner'),
              ),
              givenName: v.pipe(
                v.string(),
                v.description('The first name of the restaurant owner'),
              ),
              phoneNumber: v.pipe(
                v.string(),
                v.description('The phone number of the restaurant owner'),
              ),
            }),
          ),
          v.description('The restaurant owner'),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'restaurant' }),
)

export type Restaurant = v.InferOutput<typeof RestaurantSchema>

export const RestaurantDetailsUpdatedSchema = v.pipe(
  v.partial(
    v.object({
      event: v.literal('RestaurantUpdated'),
      restaurants: v.array(
        v.partial(
          v.object({
            city: v.string(),
            firstLine: v.string(),
            id: v.pipe(v.number(), v.description('The JUST EAT restaurant id')),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            name: v.string(),
            postcode: v.string(),
          }),
        ),
      ),
      tenant: v.pipe(v.string(), v.description('The country the restaurant(s) exists in')),
    }),
  ),
  v.metadata({ ref: 'restaurant-details-updated' }),
)

export type RestaurantDetailsUpdated = v.InferOutput<typeof RestaurantDetailsUpdatedSchema>

export const RestaurantHoursChangedSchema = v.pipe(
  v.partial(
    v.object({
      Event: v.literal('OpenHoursForRestaurantChanged'),
      OpenHours: v.array(
        v.partial(
          v.object({
            CloseTime: v.pipe(
              v.string(),
              v.description(
                'The close time (HH:mm) (Wide clock, i.e. if before start it is following day)',
              ),
            ),
            Closed: v.pipe(v.boolean(), v.description('The restaurant is closed for the day')),
            DayOfWeek: v.pipe(
              v.picklist([
                'Sunday',
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
              ]),
              v.description('The day of the week the times are for.'),
            ),
            OpenTime: v.pipe(v.string(), v.description('The open time (HH:mm)')),
          }),
        ),
      ),
      RestaurantReference: v.pipe(v.string(), v.description('The JUST EAT Restaurant Id')),
      Tenant: v.pipe(v.string(), v.description('The country the restaurant exists in')),
    }),
  ),
  v.metadata({ ref: 'restaurant-hours-changed' }),
)

export type RestaurantHoursChanged = v.InferOutput<typeof RestaurantHoursChangedSchema>

export const RestaurantInformationUpdatedSchema = v.pipe(
  v.partial(
    v.object({
      RestaurantInformationUpdated: v.partial(
        v.object({
          RestaurantId: v.pipe(v.string(), v.description('The JUST EAT Restaurant Id')),
          RestaurantInfo: v.partial(
            v.object({
              address: v.partial(
                v.object({
                  city: v.string(),
                  firstLine: v.string(),
                  location: v.partial(v.object({ lat: v.number(), lng: v.number() })),
                  postcode: v.string(),
                }),
              ),
              allergenPhoneNumber: v.string(),
              allergenUrl: v.string(),
              alternativeOwnerName: v.string(),
              alternativeOwnerNumber: v.string(),
              brandName: v.string(),
              companyNo: v.string(),
              email: v.string(),
              id: v.pipe(v.number(), v.integer()),
              legalName: v.string(),
              logoUrl: v.string(),
              mobileNumber: v.string(),
              name: v.string(),
              openingClosingTimes: v.partial(
                v.object({
                  fridayClosed: v.boolean(),
                  fridayClosingTimeOfDay: v.string(),
                  fridayOpeningTimeOfDay: v.string(),
                  mondayClosed: v.boolean(),
                  mondayClosingTimeOfDay: v.string(),
                  mondayOpeningTimeOfDay: v.string(),
                  saturdayClosed: v.boolean(),
                  saturdayClosingTimeOfDay: v.string(),
                  saturdayOpeningTimeOfDay: v.string(),
                  sundayClosed: v.boolean(),
                  sundayClosingTimeOfDay: v.string(),
                  sundayOpeningTimeOfDay: v.string(),
                  thursdayClosed: v.boolean(),
                  thursdayClosingTimeOfDay: v.string(),
                  thursdayOpeningTimeOfDay: v.string(),
                  tuesdayClosed: v.boolean(),
                  tuesdayClosingTimeOfDay: v.string(),
                  tuesdayOpeningTimeOfDay: v.string(),
                  wednesdayClosed: v.boolean(),
                  wednesdayClosingTimeOfDay: v.string(),
                  wednesdayOpeningTimeOfDay: v.string(),
                }),
              ),
              ownerName: v.string(),
              phoneNumber: v.string(),
              seoName: v.string(),
              signupReference: v.string(),
            }),
          ),
          Tenant: v.pipe(v.string(), v.description('The country the restaurant exists in')),
        }),
      ),
      event: v.literal('RestaurantInformationUpdated'),
    }),
  ),
  v.metadata({ ref: 'restaurant-information-updated' }),
)

export type RestaurantInformationUpdated = v.InferOutput<typeof RestaurantInformationUpdatedSchema>

export const RestaurantOfflineStatus2Schema = v.pipe(
  v.partial(
    v.object({
      Event: v.literal('RestaurantOfflineStatus'),
      RestaurantOfflineStatus: RestaurantOfflineStatusSchema,
      RestaurantReference: v.pipe(v.string(), v.description('The JUST EAT Restaurant Id')),
    }),
  ),
  v.metadata({ ref: 'restaurant-offline-status' }),
)

export type RestaurantOfflineStatus2 = v.InferOutput<typeof RestaurantOfflineStatus2Schema>

export const RestaurantStatusSchema = v.pipe(
  v.partial(
    v.object({
      Event: v.literal('RestaurantStatusChange'),
      Message: v.pipe(
        v.string(),
        v.description(
          'This field should not be used but has been left in the callback for backwards compatibility purposes',
        ),
        v.metadata({ deprecated: true }),
      ),
      RestaurantReference: v.pipe(v.string(), v.description('The JUST EAT Restaurant Id')),
      Status: v.picklist(['online', 'offline']),
    }),
  ),
  v.metadata({ ref: 'restaurant-status' }),
)

export type RestaurantStatus = v.InferOutput<typeof RestaurantStatusSchema>

export const RestaurantEmailAddressSchema = v.pipe(
  v.partial(
    v.object({
      emailAddress: v.pipe(
        v.string(),
        v.description('The email address of the restaurant that the login link will be sent to'),
      ),
    }),
  ),
  v.metadata({ ref: 'restaurantEmailAddress' }),
)

export type RestaurantEmailAddress = v.InferOutput<typeof RestaurantEmailAddressSchema>

export const SearchAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        City: v.pipe(v.string(), v.description('City the restaurant is in')),
        FirstLine: v.pipe(v.string(), v.description("First line of the restaurant's address")),
        Latitude: v.pipe(v.number(), v.description('Latitude of the restaurant')),
        Longitude: v.pipe(v.number(), v.description('Longitude of the restaurant')),
        Postcode: v.pipe(v.string(), v.description('Postcode of the restaurant')),
      }),
    ),
    v.description('The address of the restaurant'),
  ),
  v.metadata({ ref: 'search-address' }),
)

export type SearchAddress = v.InferOutput<typeof SearchAddressSchema>

export const SearchRestaurant2Schema = v.pipe(
  v.partial(
    v.object({
      Address: v.pipe(SearchAddressSchema, v.description("The restaurant's address")),
      DeliveryEtaMinutes: v.pipe(
        DeliveryEtaMinutesSchema,
        v.description('Information about the approximate delivery time'),
      ),
      DriveDistance: v.pipe(
        v.number(),
        v.description('The distance to drive from restaurant to delivery location in miles'),
      ),
      DriveInfoCalculated: v.pipe(
        v.boolean(),
        v.description('Flag indicating that the driving information has been calculated'),
      ),
      Id: v.pipe(v.number(), v.description('The id of the restaurant')),
      IsOpenNowForDelivery: v.pipe(
        v.boolean(),
        v.description('Indicates the restaurant is now open for delivery'),
      ),
      Name: v.pipe(v.string(), v.description('The name of the restaurant')),
      UniqueName: v.pipe(
        v.string(),
        v.description('The unique name of the restaurant on Just Eat'),
      ),
      Url: v.pipe(v.string(), v.description("The URL of the restaurant's menu page")),
    }),
  ),
  v.metadata({ ref: 'search-restaurant' }),
)

export type SearchRestaurant2 = v.InferOutput<typeof SearchRestaurant2Schema>

export const SearchRestaurantsSchema = v.pipe(
  v.partial(
    v.object({
      Restaurants: v.pipe(
        v.array(SearchRestaurant2Schema),
        v.description('A list of restaurants matching the search criteria'),
      ),
    }),
  ),
  v.metadata({ ref: 'search-restaurants' }),
)

export type SearchRestaurants = v.InferOutput<typeof SearchRestaurantsSchema>

export const SegmentationHistorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dateAssessed: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date and time when the segmentation assessment was made'),
        ),
        hasLocalLegendCriteriaBeenMet: v.pipe(
          v.boolean(),
          v.description(
            'Represents if the restaurant achieved local legend status at that point or not',
          ),
        ),
        status: v.pipe(
          AssessmentStatusTypesSchema,
          v.description('The segmentation status for restaurant'),
        ),
      }),
    ),
    v.description(
      'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
    ),
    v.metadata({
      examples: [
        { dateAssessed: '2019-12-31T00:00:00Z', hasLocalLegendCriteriaBeenMet: true, status: 1 },
      ],
    }),
  ),
  v.metadata({ ref: 'segmentationHistory' }),
)

export type SegmentationHistory = v.InferOutput<typeof SegmentationHistorySchema>

export const SegmentationHistoryListSchema = v.pipe(
  v.pipe(
    v.array(SegmentationHistorySchema),
    v.description(
      'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
    ),
  ),
  v.metadata({ ref: 'segmentationHistoryList' }),
)

export type SegmentationHistoryList = v.InferOutput<typeof SegmentationHistoryListSchema>

export const SegmentationStatusDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customerExperienceScore: v.pipe(
          CustomerExperienceScoreDetailSchema,
          v.description(
            'Details of how customer experience score has contributed to get the segmentation status',
          ),
        ),
        hygiene: v.pipe(
          HygieneScoreDetailSchema,
          v.description(
            'Details of hygiene rating experience score has contributed to get the segmentation status',
          ),
        ),
        onItsWayPercentage: v.pipe(
          OnItsWayPercentageSchema,
          v.description(
            'Details of how on its way experience score has contributed to get the segmentation status',
          ),
        ),
        orderScore: v.pipe(
          OrderScoreDetailSchema,
          v.description(
            'Details of how order score has contributed to get the segmentation status',
          ),
        ),
      }),
    ),
    v.description('Represent the details of segmentation status sub-scores'),
  ),
  v.metadata({ ref: 'segmentationStatusDetail' }),
)

export type SegmentationStatusDetail = v.InferOutput<typeof SegmentationStatusDetailSchema>

export const SegmentationStatusSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        SegmentationStatusDetailSchema,
        v.description('Represent the details of segmentation status'),
      ),
      id: v.pipe(v.number(), v.description('The JUST EAT restaurant id')),
      lastUpdated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of last status change'),
      ),
      status: v.pipe(
        AssessmentStatusTypesSchema,
        v.description('The segmentation status for restaurant'),
      ),
    }),
  ),
  v.metadata({ ref: 'segmentationStatus' }),
)

export type SegmentationStatus = v.InferOutput<typeof SegmentationStatusSchema>

export const SendToPosFailedSchema = v.pipe(
  v.partial(v.object({ OrderId: v.string() })),
  v.metadata({ ref: 'send-to-pos-failed' }),
)

export type SendToPosFailed = v.InferOutput<typeof SendToPosFailedSchema>

export const SupportRequest2Schema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('Detail of the request')),
      orderid: v.pipe(v.string(), v.description('The id of the order this request relates to')),
      subject: v.pipe(v.string(), v.description('What is this request about?')),
    }),
  ),
  v.metadata({ ref: 'supportRequest' }),
)

export type SupportRequest2 = v.InferOutput<typeof SupportRequest2Schema>

export const TenantsSchema = v.pipe(
  v.picklist(['au', 'ca', 'dk', 'es', 'ie', 'it', 'nz', 'uk']),
  v.metadata({ ref: 'tenants' }),
)

export type Tenants = v.InferOutput<typeof TenantsSchema>

export const UpdateOrderTimeRequest2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lowerBoundMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Order time lower bound value, in minutes.'),
        ),
        upperBoundMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Order time upper bound value, in minutes.'),
        ),
      }),
    ),
    v.description('Request object for order time update'),
    v.metadata({ examples: [{ lowerBoundMinutes: 35, upperBoundMinutes: 50 }] }),
  ),
  v.metadata({ ref: 'updateOrderTimeRequest' }),
)

export type UpdateOrderTimeRequest2 = v.InferOutput<typeof UpdateOrderTimeRequest2Schema>

export const ExpiresAfterHeaderSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const RetryAfterHeaderSchema = resolver(v.string())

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
      schema: resolver(_4XXErrorSchemaSchema),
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
      schema: resolver(_4XXErrorSchemaSchema),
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
      schema: resolver(_500ErrorSchemaSchema),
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
      schema: resolver(_5XXErrorSchemaSchema),
    },
  },
  description: 'Service Unavailable',
  headers: { 'Retry-After': { $ref: '#/components/headers/Retry-After' } },
}
