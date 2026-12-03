import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const _400ConnectTokenResponseSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'A description of the error that occurred.' })),
  },
  { ref: '400ConnectTokenResponse' },
)

export type _400ConnectTokenResponse = Static<typeof _400ConnectTokenResponseSchema>

export const _400CourierSyncErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Invalid Request'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Invalid Request'] }),
    ),
  },
  {
    ref: '400CourierSyncErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _400CourierSyncErrorResponse = Static<typeof _400CourierSyncErrorResponseSchema>

export const _400LiveMetricsErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Invalid Request'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Invalid Request'] }),
    ),
  },
  {
    ref: '400LiveMetricsErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _400LiveMetricsErrorResponse = Static<typeof _400LiveMetricsErrorResponseSchema>

export const _400MarketplaceRankingErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Invalid Request'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Invalid Request'] }),
    ),
  },
  {
    ref: '400MarketplaceRankingErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _400MarketplaceRankingErrorResponse = Static<
  typeof _400MarketplaceRankingErrorResponseSchema
>

export const _400ZoneProfileErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Invalid Request'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Invalid Request'] }),
    ),
  },
  {
    ref: '400ZoneProfileErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _400ZoneProfileErrorResponse = Static<typeof _400ZoneProfileErrorResponseSchema>

export const _401CourierSyncErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Unauthorized Request'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Unauthorized Request'] }),
    ),
  },
  {
    ref: '401CourierSyncErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _401CourierSyncErrorResponse = Static<typeof _401CourierSyncErrorResponseSchema>

export const _401LiveMetricsErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Unauthorized Request'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Unauthorized Request'] }),
    ),
  },
  {
    ref: '401LiveMetricsErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _401LiveMetricsErrorResponse = Static<typeof _401LiveMetricsErrorResponseSchema>

export const _401MarketplaceRankingErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Unauthorized Request'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Unauthorized Request'] }),
    ),
  },
  {
    ref: '401MarketplaceRankingErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _401MarketplaceRankingErrorResponse = Static<
  typeof _401MarketplaceRankingErrorResponseSchema
>

export const _401ZoneProfileErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Unauthorized Request'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Unauthorized Request'] }),
    ),
  },
  {
    ref: '401ZoneProfileErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _401ZoneProfileErrorResponse = Static<typeof _401ZoneProfileErrorResponseSchema>

export const _404CourierSyncErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Courier Sync not found'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Courier Sync not found'] }),
    ),
  },
  {
    ref: '404CourierSyncErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _404CourierSyncErrorResponse = Static<typeof _404CourierSyncErrorResponseSchema>

export const _404LiveMetricsErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'Error Title',
        examples: ['Live Metrics not found for delivery zone'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Error Message Text',
        examples: ['Live Metrics not found for delivery zone'],
      }),
    ),
  },
  {
    ref: '404LiveMetricsErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _404LiveMetricsErrorResponse = Static<typeof _404LiveMetricsErrorResponseSchema>

export const _404MarketplaceRankingErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'Error Title',
        examples: ['Marketplace Ranking Settings not found'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Error Message Text',
        examples: ['Marketplace Ranking Settings not found'],
      }),
    ),
  },
  {
    ref: '404MarketplaceRankingErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _404MarketplaceRankingErrorResponse = Static<
  typeof _404MarketplaceRankingErrorResponseSchema
>

export const _404ZoneProfileErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Zone Profile Settings not found'] }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Error Message Text',
        examples: ['Zone Profile Settings not found'],
      }),
    ),
  },
  {
    ref: '404ZoneProfileErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _404ZoneProfileErrorResponse = Static<typeof _404ZoneProfileErrorResponseSchema>

export const _4XXErrorSchemaSchema = Type.Object(
  {
    fault: Type.Optional(
      Type.Object({
        errors: Type.Optional(
          Type.Array(
            Type.Object({
              description: Type.Optional(
                Type.String({
                  description:
                    'Specific details about the error that may assist you in resolving the issue',
                }),
              ),
              errorCode: Type.Optional(
                Type.String({
                  description:
                    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                }),
              ),
            }),
          ),
        ),
        faultId: Type.String({
          description:
            'A value that helps identify this response back to logs, so we can easily find this specific fault',
        }),
        traceId: Type.Optional(
          Type.String({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
          }),
        ),
      }),
    ),
  },
  { ref: '4XXErrorSchema', description: 'A HTTP 4xx error response' },
)

export type _4XXErrorSchema = Static<typeof _4XXErrorSchemaSchema>

export const _500CourierSyncErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Internal Server Error'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Internal Server Error'] }),
    ),
  },
  {
    ref: '500CourierSyncErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _500CourierSyncErrorResponse = Static<typeof _500CourierSyncErrorResponseSchema>

export const _500ErrorSchemaSchema = Type.Object(
  {
    fault: Type.Optional(
      Type.Object({
        errors: Type.Optional(
          Type.Array(
            Type.Object({
              description: Type.Optional(
                Type.Literal('Internal Server Error', {
                  description:
                    'If returned, the only value returned will be Internal Server Error"',
                }),
              ),
            }),
          ),
        ),
        faultId: Type.String({
          description:
            'A value that helps identify this response back to logs, so we can easily find this specific fault',
        }),
        traceId: Type.Optional(
          Type.String({
            description:
              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
          }),
        ),
      }),
    ),
  },
  { ref: '500ErrorSchema', description: 'A HTTP 500 error response' },
)

export type _500ErrorSchema = Static<typeof _500ErrorSchemaSchema>

export const _500LiveMetricsErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Internal Server Error'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Internal Server Error'] }),
    ),
  },
  {
    ref: '500LiveMetricsErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _500LiveMetricsErrorResponse = Static<typeof _500LiveMetricsErrorResponseSchema>

export const _500MarketplaceRankingErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Internal Server Error'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Internal Server Error'] }),
    ),
  },
  {
    ref: '500MarketplaceRankingErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _500MarketplaceRankingErrorResponse = Static<
  typeof _500MarketplaceRankingErrorResponseSchema
>

export const _500ZoneProfileErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error Title', examples: ['Internal Server Error'] }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error Message Text', examples: ['Internal Server Error'] }),
    ),
  },
  {
    ref: '500ZoneProfileErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type _500ZoneProfileErrorResponse = Static<typeof _500ZoneProfileErrorResponseSchema>

export const _5XXErrorSchemaSchema = Type.Object(
  {
    fault: Type.Optional(
      Type.Object(
        {
          errors: Type.Optional(
            Type.Array(
              Type.Object({
                description: Type.Optional(
                  Type.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue',
                  }),
                ),
                errorCode: Type.Optional(
                  Type.String({
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                  }),
                ),
              }),
              { description: 'The list of errors.' },
            ),
          ),
          faultId: Type.String({
            description:
              'A value that helps identify this response back to logs, so we can easily find this specific fault',
          }),
          traceId: Type.Optional(
            Type.String({
              description:
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
            }),
          ),
        },
        { description: 'An object representing the nature of the failure.' },
      ),
    ),
  },
  { ref: '5XXErrorSchema', description: 'A HTTP 5xx error response' },
)

export type _5XXErrorSchema = Static<typeof _5XXErrorSchemaSchema>

export const AccountBalanceResponseSchema = Type.Object(
  { value: Type.Optional(Type.Integer()) },
  { ref: 'AccountBalanceResponse' },
)

export type AccountBalanceResponse = Static<typeof AccountBalanceResponseSchema>

export const ActiveConsumerOfferSchema = Type.Object(
  {
    Type: Type.String({ description: 'Contains the offer data type name' }),
    offerId: Type.String({ description: 'Unique Identifier for Offer' }),
  },
  { ref: 'ActiveConsumerOffer', additionalProperties: false },
)

export type ActiveConsumerOffer = Static<typeof ActiveConsumerOfferSchema>

export const PercentSchema = Type.Intersect(
  [
    ActiveConsumerOfferSchema,
    Type.Object(
      {
        amount: Type.Optional(Type.Number({ description: 'The percentage value discount' })),
        maxQualifyingValue: Type.Optional(
          Type.Number({
            description: 'The maximum order value required to be eligible for the offer',
          }),
        ),
        qualifyingValue: Type.Optional(
          Type.Number({
            description: 'The minimum order value required to be eligible for the Offer',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'Percent' },
)

export type Percent = Static<typeof PercentSchema>

export const ActiveConsumerOffersByRestaurantSchema = Type.Object(
  {
    offers: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Intersect([
              ActiveConsumerOfferSchema,
              Type.Object({ Type: Type.Literal('ActiveConsumerOffer') }),
            ]),
            Type.Intersect([PercentSchema, Type.Object({ Type: Type.Literal('Percent') })]),
          ]),
          { description: 'A Collection of Active Offers for `RestaurantId`' },
        ),
        Type.Null(),
      ]),
    ),
    restaurantId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The `RestaurantId` applicable to the Offer',
          examples: ['1234567ds'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ActiveConsumerOffersByRestaurant',
    additionalProperties: false,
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
  },
)

export type ActiveConsumerOffersByRestaurant = Static<typeof ActiveConsumerOffersByRestaurantSchema>

export const ActiveConsumerOffersRequestSchema = Type.Object(
  {
    applicableDateTimeUtc: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'This is to support the basket use case, where\nan Offer may be active and displayed in Search or Menu\nbut could become inactive by the time the consumer\ncompletes the order.',
        }),
        Type.Null(),
      ]),
    ),
    consumerId: Type.Optional(
      Type.Union([Type.String({ description: 'Global Consumer Id' }), Type.Null()]),
    ),
    restaurantIds: Type.Array(Type.String(), {
      minItems: 1,
      description:
        'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
    }),
  },
  {
    ref: 'ActiveConsumerOffersRequest',
    additionalProperties: false,
    examples: [
      {
        applicableDateTimeUtc: '2021-01-20T19:35:13.643Z',
        consumerId: '1050450174',
        restaurantIds: ['12879', '450174'],
      },
    ],
  },
)

export type ActiveConsumerOffersRequest = Static<typeof ActiveConsumerOffersRequestSchema>

export const ActiveConsumerOffersResponseSchema = Type.Object(
  {
    activeConsumerOffersByRestaurants: Type.Optional(
      Type.Union([
        Type.Array(ActiveConsumerOffersByRestaurantSchema, {
          description: 'A Collection of Active Offers by Restaurant',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ActiveConsumerOffersResponse', additionalProperties: false },
)

export type ActiveConsumerOffersResponse = Static<typeof ActiveConsumerOffersResponseSchema>

export const AddCommentToTicketModelSchema = Type.Object(
  {
    description: Type.String({
      description: 'Comment to add to the ticket.',
      examples: ['Happy to help!'],
    }),
    externalId: Type.String({
      description: 'Scoober job reference, or similar ID used by Scoober to identify this ticket.',
      examples: ['slack:1'],
    }),
    requesterEmail: Type.Optional(
      Type.Union([
        Type.String({
          description: 'E-Mail address of the ticket requester.',
          examples: ['requester@scoober.com'],
        }),
        Type.Null(),
      ]),
    ),
    responseUrl: Type.String({
      description: 'Where should we respond to with progress on this request?',
      examples: ['https://zenbox-api.bob.external.tkwy-staging.io/ticket/reply/response'],
    }),
    status: Type.Optional(
      Type.Union([
        Type.String({
          description: 'What status should we set the ticket to: Open, pending or solved.',
          examples: ['pending'],
        }),
        Type.Null(),
      ]),
    ),
    ticketId: Type.Integer({
      description: 'The ticket ID to add the comment to.',
      examples: [1234],
    }),
  },
  {
    ref: 'AddCommentToTicketModel',
    description:
      'Used when Scoober sends a reply about a support incident, to add to a Just Eat Zendesk ticket',
  },
)

export type AddCommentToTicketModel = Static<typeof AddCommentToTicketModelSchema>

export const AddMenuViewSchema = Type.Object(
  {
    anonymousUserId: Type.Optional(Type.String()),
    app: Type.Optional(Type.String()),
    gaUserId: Type.Optional(Type.String()),
    globalUserId: Type.Optional(Type.String()),
    isSponsored: Type.Optional(Type.Boolean()),
    latitude: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    longitude: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    menuDisplayedTimestampUtc: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    outcode: Type.Optional(Type.String()),
    searchDisplayedTimestampUtc: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
  },
  { ref: 'AddMenuView' },
)

export type AddMenuView = Static<typeof AddMenuViewSchema>

export const AddReplyMessageModelSchema = Type.Object(
  {
    city: Type.Optional(
      Type.Union([
        Type.String({
          description: 'City this order is located in.',
          examples: ['london'],
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    countryCode: Type.Optional(
      Type.Union([
        Type.String({ description: '2 letter ISO code this ticket is about.', examples: ['gb'] }),
        Type.Null(),
      ]),
    ),
    description: Type.String({
      description: 'Description, i.e.: main body, of the message.',
      examples: ['Happy to help!'],
    }),
    externalId: Type.String({
      description: 'External ID for this ticket, e.g. Scoober job ID (assigned by them).',
      examples: ['slack:1'],
    }),
    reason: Type.String({
      description: 'Scoober contact reason for this ticket.',
      examples: ['front_line_reason_food_quality_cold_crushed_spilled'],
    }),
    restaurantId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Restaurant Id of the order.', examples: ['1234567'] }),
        Type.Null(),
      ]),
    ),
    scooberJobId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Scoober job ID for this order.', examples: ['1234'] }),
        Type.Null(),
      ]),
    ),
    status: Type.String({
      description: 'Status of the ticket. Can be: New, pending, solved.',
      examples: ['pending'],
    }),
    subject: Type.String({ description: 'Subject of the message.', examples: ['Scoober Test'] }),
    ticketId: Type.Integer({
      description: 'Zendesk ticket ID this message is about.',
      examples: [1234],
    }),
  },
  {
    ref: 'AddReplyMessageModel',
    description:
      'Information sent when a Just Eat agent sends a follow up message about a Scoober support ticket to Scoober',
  },
)

export type AddReplyMessageModel = Static<typeof AddReplyMessageModelSchema>

export const AdditiveSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'Additive code of Takeaway Standard from TMS' }),
    ),
  },
  {
    ref: 'Additive',
    additionalProperties: false,
    description: 'List of Additives',
    examples: [{ code: '10.2' }],
  },
)

export type Additive = Static<typeof AdditiveSchema>

export const AddressSchema = Type.Object(
  {
    address1: Type.Optional(
      Type.String({
        description: "Site's complete street address",
        examples: ['121 17 Ave SW #405'],
      }),
    ),
    city: Type.Optional(Type.String({ description: "City's name", examples: ['Calgary'] })),
    latitude: Type.Optional(
      Type.Number({ description: 'The address latitude coordinate.', examples: [51.048615] }),
    ),
    longitude: Type.Optional(
      Type.Number({ description: 'The address longitude coordinate.', examples: [-114.070847] }),
    ),
    name: Type.Optional(
      Type.String({
        description: "Site's institution name or commercial name.",
        examples: ['Clinic Hospital'],
      }),
    ),
    phone: Type.Optional(
      Type.String({ description: "Customer's phone number", examples: ['+1 (222) 2222-2222'] }),
    ),
    postalCode: Type.Optional(Type.String({ description: 'Postal code.', examples: ['T0R 0X1'] })),
    province: Type.Optional(Type.String({ description: "Province's name", examples: ['Alberta'] })),
    specialInstructions: Type.Optional(
      Type.String({
        description: 'Special instructions for delivery',
        examples: ['Contactless Delivery Please'],
      }),
    ),
    useLatLongAddress: Type.Optional(
      Type.Boolean({ description: 'When enabled use latitude and longitude address.' }),
    ),
  },
  { ref: 'Address', description: 'Address information.' },
)

export type Address = Static<typeof AddressSchema>

export const AddressGeocodingRequestSchema = Type.Object(
  {
    addressLines: Type.Array(Type.String(), {
      minItems: 1,
      description:
        'Lines of the consumers address, a minimum of 3 is preferred but only 1 is required.',
    }),
  },
  {
    ref: 'AddressGeocodingRequest',
    examples: [{ addressLines: ['2 Fleet Place', 'Fleet Place', 'London', 'EC4M 7RF'] }],
  },
)

export type AddressGeocodingRequest = Static<typeof AddressGeocodingRequestSchema>

export const AllergenSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'Allergen code of Takeaway Standard from TMS' }),
    ),
  },
  {
    ref: 'Allergen',
    additionalProperties: false,
    description: 'List of  Allergens',
    examples: [{ code: 'A' }],
  },
)

export type Allergen = Static<typeof AllergenSchema>

export const AppTypeSchema = Type.Union(
  [
    Type.Literal('Orderpad'),
    Type.Literal('OrdertrackerDroid'),
    Type.Literal('OrdertrackerTouch'),
    Type.Literal('Orderbox'),
    Type.Literal('OrderDeliveryService'),
    Type.Literal('OrderpadDroid'),
    Type.Literal('OrderpadTouch'),
    Type.Literal('None'),
  ],
  { ref: 'AppType', description: 'Application type' },
)

export type AppType = Static<typeof AppTypeSchema>

export const ApproveCancellationQuerySchema = Type.Object(
  {
    fee: Type.Optional(Type.Union([Type.Number({ description: 'Approved fee' }), Type.Null()])),
    notes: Type.Optional(
      Type.Union([Type.String({ description: 'Notes about this cancellation' }), Type.Null()]),
    ),
  },
  { ref: 'ApproveCancellationQuery', additionalProperties: false },
)

export type ApproveCancellationQuery = Static<typeof ApproveCancellationQuerySchema>

export const AttemptedDeliveryResolutionSchema = Type.Object(
  {
    cancellationReason: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('new_address_not_within_area'),
            Type.Literal('unable_to_reprepare'),
            Type.Literal('driver_not_available'),
            Type.Literal('area_unsafe'),
            Type.Literal('customer_doesnt_want_anymore'),
          ],
          { description: 'Reason for cancelling order' },
        ),
        Type.Null(),
      ]),
    ),
    hasBeenMarkedAsOnItsWay: Type.Optional(
      Type.Boolean({ description: "Flag to indicate whether redelivery is on it's way" }),
    ),
    redeliveryStatus: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('driver_at_address'), Type.Literal('repreparing')], {
          description: 'Status of the redelivery request',
        }),
        Type.Null(),
      ]),
    ),
    redeliveryTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Estimated redelivery time in ISO 8601 format',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AttemptedDeliveryResolution', additionalProperties: false },
)

export type AttemptedDeliveryResolution = Static<typeof AttemptedDeliveryResolutionSchema>

export const AttemptedDeliveryResponseSchema = Type.Object(
  {
    isViewed: Type.Optional(Type.Boolean({ description: 'Has the response been viewed' })),
    message: Type.Optional(
      Type.Union([Type.String({ description: 'Response message from customer' }), Type.Null()]),
    ),
    responseType: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('response'), Type.Literal('already_delivered')], {
          description: 'Response code from the customer for attempted delivery',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AttemptedDeliveryResponse', additionalProperties: false },
)

export type AttemptedDeliveryResponse = Static<typeof AttemptedDeliveryResponseSchema>

export const AttemptedDeliveryQuerySchema = Type.Object(
  {
    requestType: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('problem_with_address'), Type.Literal('no_answer')], {
          description: 'Type of attempted delivery request',
        }),
        Type.Null(),
      ]),
    ),
    resolution: Type.Optional(Type.Union([AttemptedDeliveryResolutionSchema, Type.Null()])),
    response: Type.Optional(Type.Union([AttemptedDeliveryResponseSchema, Type.Null()])),
    timeStamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'DateTime that the query was created in ISO 8601 format',
      }),
    ),
  },
  { ref: 'AttemptedDeliveryQuery', additionalProperties: false },
)

export type AttemptedDeliveryQuery = Static<typeof AttemptedDeliveryQuerySchema>

export const AttemptedDeliveryRequestSchema = Type.Object(
  {
    reasonCode: Type.Optional(
      Type.Union([Type.Literal('problem_with_address'), Type.Literal('no_answer')], {
        description: 'Reason for requesting attempted delivery',
      }),
    ),
  },
  { ref: 'AttemptedDeliveryRequest', additionalProperties: false },
)

export type AttemptedDeliveryRequest = Static<typeof AttemptedDeliveryRequestSchema>

export const AttemptedDeliveryResolutionCancellationRequestSchema = Type.Object(
  {
    reasonCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('new_address_not_within_area'),
          Type.Literal('unable_to_reprepare'),
          Type.Literal('driver_not_available'),
          Type.Literal('area_unsafe'),
          Type.Literal('customer_doesnt_want_anymore'),
        ],
        { description: 'The reason the order has been cancelled' },
      ),
    ),
  },
  { ref: 'AttemptedDeliveryResolutionCancellationRequest', additionalProperties: false },
)

export type AttemptedDeliveryResolutionCancellationRequest = Static<
  typeof AttemptedDeliveryResolutionCancellationRequestSchema
>

export const AttemptedDeliveryResolutionRedeliveryRequestSchema = Type.Object(
  {
    newDueDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'New date and time in ISO 8601 format the order is due to be delivered',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('driver_at_address'), Type.Literal('repreparing')], {
          description: 'New status of attempted delivery',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AttemptedDeliveryResolutionRedeliveryRequest', additionalProperties: false },
)

export type AttemptedDeliveryResolutionRedeliveryRequest = Static<
  typeof AttemptedDeliveryResolutionRedeliveryRequestSchema
>

export const AuthorizeResponseSchema = Type.Object(
  {},
  { ref: 'AuthorizeResponse', description: 'The response object for the `authorize` endpoint.' },
)

export type AuthorizeResponse = Static<typeof AuthorizeResponseSchema>

export const AutoCompleteSearchResponseItemSchema = Type.Object(
  {
    classification: Type.Optional(
      Type.Union([Type.Literal('Restaurant'), Type.Literal('Cuisine'), Type.Literal('Dish')], {
        description: 'Grouping to which term belongs',
      }),
    ),
    term: Type.Optional(Type.String({ description: 'Auto-completed search term' })),
  },
  {
    ref: 'AutoCompleteSearchResponseItem',
    examples: [{ classification: 'Restaurant', term: 'Pizza Palace' }],
  },
)

export type AutoCompleteSearchResponseItem = Static<typeof AutoCompleteSearchResponseItemSchema>

export const AutoCompleteSearchResponseSchema = Type.Object(
  {
    terms: Type.Optional(
      Type.Array(AutoCompleteSearchResponseItemSchema, {
        maxItems: 10,
        description: 'Ordered list of suggested term completions',
      }),
    ),
  },
  {
    ref: 'AutoCompleteSearchResponse',
    examples: [
      {
        terms: [
          { classification: 'Restaurant', term: 'Pizza Palace' },
          { classification: 'Cuisine', term: 'Pizza' },
          { classification: 'Dish', term: 'Large Hawaiian' },
        ],
      },
    ],
  },
)

export type AutoCompleteSearchResponse = Static<typeof AutoCompleteSearchResponseSchema>

export const TimeSchema = Type.Object(
  {
    daysOfTheWeek: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('monday'),
          Type.Literal('tuesday'),
          Type.Literal('wednesday'),
          Type.Literal('thursday'),
          Type.Literal('friday'),
          Type.Literal('saturday'),
          Type.Literal('sunday'),
        ]),
        { description: 'The days of the week.' },
      ),
    ),
    fromDateTime: Type.Optional(
      Type.String({
        description:
          'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
      }),
    ),
    toDateTime: Type.Optional(
      Type.String({
        description:
          'Time of day the availability begins, in local time, format is ISO 8601 hh:mm:ss',
      }),
    ),
  },
  {
    ref: 'Time',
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
  },
)

export type Time = Static<typeof TimeSchema>

export const AvailabilitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the availability.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'A unique identifier at menu level for a given availability.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name for the availability.' })),
    serviceTypes: Type.Optional(
      Type.Array(Type.Union([Type.Literal('collection'), Type.Literal('delivery')]), {
        description:
          'Values can be "collection" or "delivery" and are used to denote what types of service apply to the availability.',
      }),
    ),
    times: Type.Optional(
      Type.Array(TimeSchema, { description: 'An array of times when the availability is active.' }),
    ),
  },
  {
    ref: 'Availability',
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
  },
)

export type Availability = Static<typeof AvailabilitySchema>

export const AvailableFulfilmentTimes409ErrorSchema = Type.Object(
  {
    fault: Type.Optional(
      Type.Union([
        Type.Object(
          {
            errors: Type.Array(
              Type.Object(
                {
                  description: Type.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                  errorCode: Type.Union(
                    [
                      Type.Literal('FULFILMENT_TIME_BANDS_INVALID'),
                      Type.Literal('FULFILMENT_TIME_BANDS_NOT_FOUND'),
                    ],
                    {
                      description:
                        'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                    },
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Details about the error that may assist you in resolving the issue.',
                },
              ),
              { description: 'List of errors that may assist you in resolving the issues.' },
            ),
            faultId: Type.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: Type.String({
              description:
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
            }),
          },
          {
            additionalProperties: false,
            description:
              'A list of values that helps identify this response back to logs, so we can easily find faults.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AvailableFulfilmentTimes409Error', description: 'An HTTP 409 error response' },
)

export type AvailableFulfilmentTimes409Error = Static<typeof AvailableFulfilmentTimes409ErrorSchema>

export const AvailableTimeSlotsResponseSchema = Type.Object(
  {
    available: Type.Optional(
      Type.Array(
        Type.Object(
          {
            from: Type.Optional(
              Type.String({ format: 'time', description: 'The available offer start time' }),
            ),
            to: Type.Optional(
              Type.String({ format: 'time', description: 'The available offer end time' }),
            ),
          },
          { description: 'Pair of start and end time of available period to create offer' },
        ),
        { description: 'The collection of available time slots in restaurant local time' },
      ),
    ),
    overlappingOfferIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The collection of overlapped offer ids for same date',
      }),
    ),
  },
  {
    ref: 'AvailableTimeSlotsResponse',
    additionalProperties: false,
    examples: [
      {
        available: [
          { from: '12:00:00', to: '12:30:00' },
          { from: '12:30:00', to: '13:00:00' },
        ],
        overlappingOfferIds: ['1', '2'],
      },
    ],
  },
)

export type AvailableTimeSlotsResponse = Static<typeof AvailableTimeSlotsResponseSchema>

export const BadItemSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the item' }), Type.Null()]),
    ),
    quantity: Type.Optional(Type.Integer({ description: 'Quantity of bad items' })),
    totalCost: Type.Optional(Type.Number({ description: 'Total cost of all bad items' })),
    unitPrice: Type.Optional(
      Type.Number({ description: 'Price of a single item in local currency' }),
    ),
  },
  { ref: 'BadItem', additionalProperties: false },
)

export type BadItem = Static<typeof BadItemSchema>

export const BadItemsGroupedByIssueSchema = Type.Object(
  {
    issue: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('Missing'), Type.Literal('Cold'), Type.Literal('Damaged')], {
          description: 'Bad item issue type',
        }),
        Type.Null(),
      ]),
    ),
    items: Type.Optional(
      Type.Union([
        Type.Array(BadItemSchema, { description: 'Group of items which have the same issue type' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BadItemsGroupedByIssue', additionalProperties: false },
)

export type BadItemsGroupedByIssue = Static<typeof BadItemsGroupedByIssueSchema>

export const BadItemClaimStatusSchema = Type.Union(
  [
    Type.Literal('Pending'),
    Type.Literal('Viewed'),
    Type.Literal('RefundAccepted'),
    Type.Literal('RefundRefused'),
  ],
  { ref: 'BadItemClaimStatus', description: 'Current status of a bad item claim' },
)

export type BadItemClaimStatus = Static<typeof BadItemClaimStatusSchema>

export const BadItemClaimSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String({ description: 'Id of the claim' }), Type.Null()])),
    issues: Type.Optional(
      Type.Union([
        Type.Array(BadItemsGroupedByIssueSchema, { description: 'Bad item issues' }),
        Type.Null(),
      ]),
    ),
    refundRefusedReasonCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'If claim is refused, the reason for refusal' }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(BadItemClaimStatusSchema),
    totalCost: Type.Optional(
      Type.Number({ description: 'Total cost of the claim in local currency' }),
    ),
  },
  { ref: 'BadItemClaim', additionalProperties: false },
)

export type BadItemClaim = Static<typeof BadItemClaimSchema>

export const BadItemClaimUpdateSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.Union([Type.String({ description: 'Additional comment' }), Type.Null()]),
    ),
    newStatus: Type.Optional(BadItemClaimStatusSchema),
    refundRejectedReasonCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('AlreadyRefunded'),
          Type.Literal('ItemReplaced'),
          Type.Literal('PartialRefundRequired'),
          Type.Literal('WasNotMissing'),
          Type.Literal('WillRedeliver'),
          Type.Literal('OrderWasHot'),
          Type.Literal('OrderWasOnTime'),
          Type.Literal('OrderWasPacked'),
          Type.Literal('FoodWasIntact'),
          Type.Literal('AddExtraItem'),
          Type.Literal('Other'),
        ],
        { description: 'If claim is refused, the reason for refusal' },
      ),
    ),
  },
  { ref: 'BadItemClaimUpdate', additionalProperties: false },
)

export type BadItemClaimUpdate = Static<typeof BadItemClaimUpdateSchema>

export const HelpActionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description: 'The specific action a button tap invokes.  Content depends on type.',
      }),
    ),
    buttonEvent: Type.Optional(
      Type.Object(
        {
          action: Type.Optional(Type.String({ description: 'Google Analytics action' })),
          category: Type.Optional(Type.String({ description: 'Google Analytics category' })),
          label: Type.Optional(Type.String({ description: 'Google Analytics label (if any)' })),
          value: Type.Optional(Type.Number({ description: 'Google Analytics value (if any)' })),
        },
        { description: 'The analytics event to send on tap' },
      ),
    ),
    buttonType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Primary'),
          Type.Literal('Secondary'),
          Type.Literal('TextOnly'),
          Type.Literal('CloseButton'),
          Type.Literal('Option'),
          Type.Literal('OptionExtra'),
          Type.Literal('FoodSafety'),
        ],
        { description: 'Display type of button' },
      ),
    ),
    data: Type.Optional(
      Type.Any({ description: 'Data to post back (for use with type: ChapiPost).' }),
    ),
    department: Type.Optional(
      Type.String({ description: 'LiveChat department (for use with type: LiveChat)' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique but meaningful id for the action' })),
    notes: Type.Optional(
      Type.String({ description: 'Notes to pass to LiveChat (for use with type: LiveChat)' }),
    ),
    postText: Type.Optional(
      Type.Array(Type.String(), { description: 'Paragraphs to display after button' }),
    ),
    preText: Type.Optional(
      Type.Array(Type.String(), { description: 'Paragraphs to display before button' }),
    ),
    title: Type.Optional(Type.String({ description: 'Caption for the button' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('LogIn'),
          Type.Literal('Call'),
          Type.Literal('Chatbot'),
          Type.Literal('LiveChat'),
          Type.Literal('ChapiGet'),
          Type.Literal('ChapiPost'),
          Type.Literal('Link'),
          Type.Literal('HelpArticleLink'),
          Type.Literal('EndFlow'),
          Type.Literal('Email'),
          Type.Literal('Deferred'),
          Type.Literal('OpenModal'),
          Type.Literal('CloseModal'),
          Type.Literal('NoAction'),
        ],
        { description: 'The type of action a button tap invokes' },
      ),
    ),
  },
  {
    ref: 'HelpAction',
    description:
      'Represents a possible action (i.e. button) on personalised help home page or as part of a flow',
  },
)

export type HelpAction = Static<typeof HelpActionSchema>

export const ExperimentEventSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique but meaningful id for the experiment' })),
    name: Type.Optional(Type.String({ description: 'A name that describes the experiment' })),
    parentId: Type.Optional(
      Type.String({ description: 'The parent experiment id of the current experiment' }),
    ),
    platform: Type.Optional(
      Type.String({ description: 'The platform where the experiment comes from' }),
    ),
    variantName: Type.Optional(
      Type.String({ description: 'The name of the variant the user is bucketed into' }),
    ),
    version: Type.Optional(Type.String({ description: 'The version of the running experiment' })),
  },
  {
    ref: 'ExperimentEvent',
    description:
      'Represents a possible experiment event on personalised help attached to customisation or to a Help Action. This will be sent from the client as an ExperimentV2 Google Analytics event',
  },
)

export type ExperimentEvent = Static<typeof ExperimentEventSchema>

export const FlowStepBaseSchema = Type.Object(
  {
    closeButton: Type.Optional(HelpActionSchema),
    experimentEvents: Type.Optional(
      Type.Array(ExperimentEventSchema, {
        description: 'list of experiments running for this client',
      }),
    ),
    screenEvent: Type.Optional(
      Type.Object({
        dataLayer: Type.Optional(Type.Object({ screenName: Type.Optional(Type.String()) })),
      }),
    ),
    title: Type.Optional(Type.String()),
  },
  { ref: 'FlowStepBase', description: 'Abstract base schema for flow steps.' },
)

export type FlowStepBase = Static<typeof FlowStepBaseSchema>

export const BadItemIssueSelectionStepSchema = Type.Intersect(
  [
    FlowStepBaseSchema,
    Type.Object({
      actions: Type.Optional(
        Type.Array(HelpActionSchema, { description: 'Array of actions (i.e. buttons)' }),
      ),
      body: Type.Optional(
        Type.Array(Type.String(), { description: 'Array of paragraphs for body text' }),
      ),
      foodSafetyAction: Type.Optional(HelpActionSchema),
      header: Type.Optional(Type.String({ description: 'Display header' })),
      issueOptionActions: Type.Optional(
        Type.Array(HelpActionSchema, { description: 'Array of actions that select the issue' }),
      ),
      leaveReviewAction: Type.Optional(HelpActionSchema),
    }),
  ],
  {
    ref: 'BadItemIssueSelectionStep',
    description:
      'Flow step used for selecting the issue (e.g. missing / cold) when complaining about order items',
  },
)

export type BadItemIssueSelectionStep = Static<typeof BadItemIssueSelectionStepSchema>

export const BadRequestMarketingResponseSchema = Type.Any({
  ref: 'BadRequestMarketingResponse',
  description: '400 Bad Request Returned',
  examples: [
    {
      errors: [{ description: 'Bad Request', errorCode: '400' }],
      faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
      message: 'Unable to process the request.',
    },
  ],
})

export type BadRequestMarketingResponse = Static<typeof BadRequestMarketingResponseSchema>

export const BasketErrorTypeSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('MenuNotFound'),
    Type.Literal('BasketNotRetrieved'),
    Type.Literal('BasketNotMapped'),
    Type.Literal('BasketNotDeserialised'),
    Type.Literal('BasketErrorsNotDeserialised'),
    Type.Literal('InvalidBasketItems'),
    Type.Literal('BasketNotCreated'),
    Type.Literal('InvalidBasketUpdateRequest'),
    Type.Literal('ProductNotFound'),
    Type.Literal('ProductNotUpdated'),
    Type.Literal('ZipcodeNotUpdated'),
    Type.Literal('ServiceTypeNotUpdated'),
    Type.Literal('ProductNotAdded'),
    Type.Literal('ProductsNotAdded'),
    Type.Literal('MaximumBasketSizeReached'),
    Type.Literal('MinimumBasketSizeReached'),
    Type.Literal('OrderItemNotRemoved'),
    Type.Literal('NoAvailableMenu'),
    Type.Literal('RestaurantDoesNotDeliverToLocation'),
    Type.Literal('InvalidLocation'),
    Type.Literal('OrderItemNotFound'),
    Type.Literal('PartialProductsUpdate'),
    Type.Literal('AllProductsUpdateFailed'),
    Type.Literal('ProductsNotRemoved'),
    Type.Literal('InvalidCreateBasketRequest'),
    Type.Literal('BasketNotFound'),
  ],
  { ref: 'BasketErrorType' },
)

export type BasketErrorType = Static<typeof BasketErrorTypeSchema>

export const BasketErrorResponseSchema = Type.Object(
  {
    ErrorType: Type.Optional(BasketErrorTypeSchema),
    InnerErrors: Type.Optional(
      Type.Array(
        Type.Object({
          ErrorType: Type.Optional(BasketErrorTypeSchema),
          Message: Type.Optional(Type.String()),
        }),
      ),
    ),
    Message: Type.Optional(Type.String()),
  },
  { ref: 'BasketErrorResponse', description: 'The error object returned when an operation fails' },
)

export type BasketErrorResponse = Static<typeof BasketErrorResponseSchema>

export const BasketGeoLocationSchema = Type.Object(
  { Latitude: Type.Optional(Type.Number()), Longitude: Type.Optional(Type.Number()) },
  { ref: 'BasketGeoLocation' },
)

export type BasketGeoLocation = Static<typeof BasketGeoLocationSchema>

export const BasketLocationSchema = Type.Object(
  {
    GeoLocation: Type.Optional(Type.Union([BasketGeoLocationSchema, Type.Null()])),
    ZipCode: Type.Optional(Type.String()),
  },
  { ref: 'BasketLocation' },
)

export type BasketLocation = Static<typeof BasketLocationSchema>

export const ExperimentValueSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the experiment.' }),
    variant: Type.String({
      description:
        'The value that the user has been bucketed into, also known as the variant. For\r\nexample in an A/B test, this would be "A" or "B".',
    }),
  },
  { ref: 'ExperimentValue', description: 'Defines data related to an experiment.' },
)

export type ExperimentValue = Static<typeof ExperimentValueSchema>

export const BasketProductsRequestSchema = Type.Object(
  {
    productIds: Type.Array(Type.String(), {
      description: "An array of product ids that are in the user's basket.",
    }),
    restaurantId: Type.String({
      description: 'The id of the restaurant that the recommendations are for.',
    }),
    userExperimentValues: Type.Array(ExperimentValueSchema, {
      description:
        'An array of experiment name/variant values that the user is part of.\r\nIf none of these match the experiment names that the Cross Sell API\r\nknows about, an error will be thrown.',
    }),
  },
  {
    ref: 'BasketProductsRequest',
    description:
      "Describes a request for product recommendations based on products in a user's basket.",
  },
)

export type BasketProductsRequest = Static<typeof BasketProductsRequestSchema>

export const BasketTotalsSchema = Type.Object(
  { SubTotal: Type.Optional(Type.Number()), Total: Type.Optional(Type.Number()) },
  { ref: 'BasketTotals' },
)

export type BasketTotals = Static<typeof BasketTotalsSchema>

export const CategoryOfferSchema = Type.Object(
  {
    CategoryId: Type.Optional(Type.String()),
    DiscountType: Type.Optional(Type.String({ description: 'The type of discount' })),
    DiscountValue: Type.Optional(Type.Number()),
    OfferId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of underlying consumer offers, if applicable',
        }),
        Type.Null(),
      ]),
    ),
    ProductId: Type.Optional(
      Type.String({ description: 'The unique identifier of product qualified for discount' }),
    ),
  },
  { ref: 'CategoryOffer' },
)

export type CategoryOffer = Static<typeof CategoryOfferSchema>

export const ModifierSchema = Type.Object(
  {
    MaximumAdditionalModifiers: Type.Number(),
    ModifierId: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    Quantity: Type.Optional(Type.Number()),
    TotalPrice: Type.Optional(Type.Number()),
  },
  { ref: 'Modifier' },
)

export type Modifier = Static<typeof ModifierSchema>

export const ModifierGroupSchema = Type.Object(
  {
    MinimumChoices: Type.Number(),
    ModifierGroupId: Type.Optional(Type.String()),
    Modifiers: Type.Optional(Type.Array(ModifierSchema)),
  },
  { ref: 'ModifierGroup' },
)

export type ModifierGroup = Static<typeof ModifierGroupSchema>

export const RemovedIngredientSchema = Type.Object(
  { Details: Type.Optional(Type.String()) },
  { ref: 'RemovedIngredient' },
)

export type RemovedIngredient = Static<typeof RemovedIngredientSchema>

export const DealProductSchema = Type.Object(
  {
    ModifierGroups: Type.Optional(Type.Union([Type.Array(ModifierGroupSchema), Type.Null()])),
    Name: Type.Optional(Type.String()),
    ProductId: Type.Optional(Type.String()),
    Quantity: Type.Optional(Type.Number()),
    RemovedIngredients: Type.Optional(
      Type.Union([Type.Array(RemovedIngredientSchema), Type.Null()]),
    ),
    TotalPrice: Type.Optional(Type.Number()),
    Variation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DealProduct' },
)

export type DealProduct = Static<typeof DealProductSchema>

export const DealGroupSchema = Type.Object(
  {
    DealGroupId: Type.Optional(Type.String()),
    Products: Type.Optional(Type.Array(DealProductSchema)),
  },
  { ref: 'DealGroup' },
)

export type DealGroup = Static<typeof DealGroupSchema>

export const DealSchema = Type.Object(
  {
    BasketProductIds: Type.Optional(Type.Array(Type.String())),
    CategoryId: Type.Optional(Type.String()),
    DealGroups: Type.Optional(Type.Array(DealGroupSchema)),
    Name: Type.Optional(Type.String()),
    ProductId: Type.Optional(Type.String()),
    Quantity: Type.Optional(Type.Number()),
    TotalPrice: Type.Optional(Type.Number()),
    Variation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Deal' },
)

export type Deal = Static<typeof DealSchema>

export const PaymentDirectivesSchema = Type.Object(
  {
    DisableCashPayment: Type.Optional(
      Type.Boolean({ description: 'Indicates if cash payment option should be disabled' }),
    ),
  },
  { ref: 'PaymentDirectives', description: 'The directives for payment component' },
)

export type PaymentDirectives = Static<typeof PaymentDirectivesSchema>

export const ProductSchema = Type.Object(
  {
    BasketProductIds: Type.Optional(Type.Array(Type.String())),
    CategoryId: Type.Optional(Type.String()),
    ModifierGroups: Type.Optional(Type.Union([Type.Array(ModifierGroupSchema), Type.Null()])),
    Name: Type.Optional(Type.String()),
    ProductId: Type.Optional(Type.String()),
    Quantity: Type.Optional(Type.Number()),
    RemovedIngredients: Type.Optional(
      Type.Union([Type.Array(RemovedIngredientSchema), Type.Null()]),
    ),
    TotalPrice: Type.Optional(Type.Number()),
    Variation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const InvalidProductSchema = Type.Object(
  { Name: Type.Optional(Type.String()), ProductId: Type.Optional(Type.String()) },
  { ref: 'InvalidProduct' },
)

export type InvalidProduct = Static<typeof InvalidProductSchema>

export const ItemDiscountSchema = Type.Object(
  {
    discountPercentage: Type.Optional(
      Type.Number({ description: 'The discount percentage applied.' }),
    ),
    modifierGroups: Type.Optional(
      Type.Union([
        Type.Array(ModifierGroupSchema, {
          description: 'The collection of preselected modifier groups for the item.',
        }),
        Type.Null(),
      ]),
    ),
    productId: Type.Optional(
      Type.String({ description: 'The unique identifier of the discounted product item.' }),
    ),
  },
  {
    ref: 'ItemDiscount',
    additionalProperties: false,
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
  },
)

export type ItemDiscount = Static<typeof ItemDiscountSchema>

export const ItemDiscountPromptSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of offer to show in prompt for customer' }),
    ),
    header: Type.Optional(
      Type.String({ description: 'The header to show in prompt for customer' }),
    ),
    itemDiscounts: Type.Optional(
      Type.Array(ItemDiscountSchema, { description: 'The array of items with discounts' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title to show in prompt for customer' })),
  },
  {
    ref: 'ItemDiscountPrompt',
    additionalProperties: false,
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
  },
)

export type ItemDiscountPrompt = Static<typeof ItemDiscountPromptSchema>

export const OfflineProductSchema = Type.Object(
  { Name: Type.Optional(Type.String()), ProductId: Type.Optional(Type.String()) },
  { ref: 'OfflineProduct' },
)

export type OfflineProduct = Static<typeof OfflineProductSchema>

export const PromptsSchema = Type.Object(
  {
    DiscountApplied: Type.Optional(
      Type.Union([Type.Object({ Amount: Type.Optional(Type.Number()) }), Type.Null()]),
    ),
    InvalidProducts: Type.Optional(Type.Array(InvalidProductSchema)),
    ItemDiscounts: Type.Optional(
      Type.Array(ItemDiscountPromptSchema, {
        description: 'Collection of item discount prompts to be shown customer',
      }),
    ),
    Offers: Type.Optional(
      Type.Array(
        Type.Object({
          DiscountValue: Type.Optional(Type.Number()),
          OfferType: Type.Optional(Type.String()),
          QualifyingValue: Type.Optional(Type.Number()),
          ToSpendValue: Type.Optional(Type.Number()),
        }),
      ),
    ),
    OfflineProducts: Type.Optional(Type.Array(OfflineProductSchema)),
    RequiresOther: Type.Optional(Type.Boolean()),
    SpendMore: Type.Optional(
      Type.Union([
        Type.Object({
          MinimumOrderAmount: Type.Optional(Type.Number()),
          ToSpend: Type.Optional(Type.Number()),
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Prompts' },
)

export type Prompts = Static<typeof PromptsSchema>

export const RestaurantOfferSchema = Type.Object(
  {
    ConsumerSegment: Type.String({
      description: 'Consumer Segment to which offer applies',
      examples: ['NewToRestaurant'],
    }),
    DiscountApplied: Type.Number({ description: 'The money value discount' }),
    DiscountCode: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique code of the discount, acts as a lock object at payment stage',
        }),
        Type.Null(),
      ]),
    ),
    DiscountValue: Type.Optional(
      Type.Number({
        description: 'The percentage value discount. Returned 0 when offer is not of Percent type',
      }),
    ),
    OfferId: Type.String({ description: 'The unique identifier of the offer' }),
    OfferType: Type.String({ description: 'The type of the offer' }),
  },
  { ref: 'RestaurantOffer' },
)

export type RestaurantOffer = Static<typeof RestaurantOfferSchema>

export const BasketSummarySchema = Type.Object(
  {
    BasketTotals: Type.Optional(Type.Object({})),
    CategoryOffers: Type.Optional(Type.Array(CategoryOfferSchema)),
    Deals: Type.Optional(Type.Array(DealSchema)),
    DeliveryCharge: Type.Optional(Type.Number()),
    MaximumAdditionalOrderItems: Type.Number(),
    PaymentDirectives: Type.Optional(PaymentDirectivesSchema),
    Products: Type.Optional(Type.Array(ProductSchema)),
    Prompts: Type.Optional(Type.Union([PromptsSchema, Type.Null()])),
    RestaurantOffers: Type.Optional(
      Type.Array(RestaurantOfferSchema, {
        description: 'The list of restaurant offers',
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
  },
  { ref: 'BasketSummary' },
)

export type BasketSummary = Static<typeof BasketSummarySchema>

export const BasketResponseSchema = Type.Object(
  {
    BasketId: Type.Optional(Type.String()),
    BasketSummary: Type.Optional(BasketSummarySchema),
    CreateDate: Type.Optional(
      Type.Union([Type.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' }), Type.Null()]),
    ),
    IsOrderable: Type.Optional(Type.Boolean()),
    MenuGroupId: Type.Optional(Type.String()),
    RestaurantSeoName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A unique per tenant identifier for a restaurant used for external operations.',
        }),
        Type.Null(),
      ]),
    ),
    ServiceType: Type.Optional(Type.String()),
  },
  { ref: 'BasketResponse', description: 'The response object for all basket endpoints.' },
)

export type BasketResponse = Static<typeof BasketResponseSchema>

export const BenderErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'Error Title' })),
    message: Type.Optional(Type.String({ description: 'Error Message Text' })),
  },
  { ref: 'BenderErrorResponse', description: 'The error object returned when an operation fails' },
)

export type BenderErrorResponse = Static<typeof BenderErrorResponseSchema>

export const BenderFlexStateTypeSchema = Type.Union(
  [
    Type.Literal('CODE_RED'),
    Type.Literal('OPEN'),
    Type.Literal('SEEKING'),
    Type.Literal('CLOSED'),
    Type.Literal('Off'),
  ],
  {
    ref: 'BenderFlexStateType',
    description:
      '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
  },
)

export type BenderFlexStateType = Static<typeof BenderFlexStateTypeSchema>

export const FlexStateTypeSchema = Type.Union(
  [Type.Literal('CODE_RED'), Type.Literal('OPEN'), Type.Literal('SEEKING')],
  { ref: 'FlexStateType' },
)

export type FlexStateType = Static<typeof FlexStateTypeSchema>

export const SettingsFlexStatesSchema = Type.Object(
  {
    averageAssignableJobLoad: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Average assignable Job load for given state type' }),
        Type.Null(),
      ]),
    ),
    flexStateType: Type.Optional(FlexStateTypeSchema),
    triggerUsage: Type.Optional(
      Type.Number({ description: 'Usage percentage for given state type' }),
    ),
  },
  { ref: 'SettingsFlexStates' },
)

export type SettingsFlexStates = Static<typeof SettingsFlexStatesSchema>

export const BenderSettingsSchema = Type.Object(
  {
    benderStatus: Type.Optional(Type.Boolean({ description: 'Bender On/Off Status' })),
    deliveryZoneId: Type.Optional(Type.String({ description: 'Bender Settings Delivery Zone Id' })),
    protectionThreshold: Type.Optional(
      Type.Number({ description: 'Number of hours of Threshold protection' }),
    ),
    settingsFlexStates: Type.Optional(SettingsFlexStatesSchema),
    targetUsage: Type.Optional(
      Type.Union([Type.Number({ description: 'Minimum target Usage Percentage' }), Type.Null()]),
    ),
  },
  { ref: 'BenderSettings', description: 'The bender settings object for all endpoints.' },
)

export type BenderSettings = Static<typeof BenderSettingsSchema>

export const BenderSettingsListSchema = Type.Object(
  {
    benderSettingsList: Type.Optional(
      Type.Array(BenderSettingsSchema, { description: 'List of Bender Settings' }),
    ),
  },
  { ref: 'BenderSettingsList', description: 'Bender Settings List' },
)

export type BenderSettingsList = Static<typeof BenderSettingsListSchema>

export const BonusTypeSchema = Type.Literal('TOP_UP_PROMOTION', {
  ref: 'BonusType',
  description:
    "Types of bonuses that may be granted to the courier. <p>TOP_UP_PROMOTION - In order to calculate top up promotion skip has a database table containing required acceptance rate and top up value for each existing delivery zone, when the courier's order acceptance rate is greater than the required acceptance rate and the total value is lower than top up value for that given delivery zone, the courier will be granted the difference between the top up value and total order value, know as top up promotion.</p>",
})

export type BonusType = Static<typeof BonusTypeSchema>

export const BonusSummarySchema = Type.Object(
  {
    type: Type.Optional(BonusTypeSchema),
    value: Type.Optional(Type.Number({ description: 'Bonus value' })),
  },
  { ref: 'BonusSummary', description: 'The zone profile object for a given delivery zone.' },
)

export type BonusSummary = Static<typeof BonusSummarySchema>

export const BringOnlineRequestSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.Union([Type.String({ description: 'Any additional information' }), Type.Null()]),
    ),
  },
  { ref: 'BringOnlineRequest', additionalProperties: false },
)

export type BringOnlineRequest = Static<typeof BringOnlineRequestSchema>

export const CallReceivedOrUpdatedModelSchema = Type.Object(
  {
    callSid: Type.Optional(
      Type.String({ description: 'UID used by Twilio, identifying a phone call' }),
    ),
    callStep: Type.Optional(Type.String({ description: 'CallStep' })),
    callerId: Type.Optional(Type.String({ description: "Caller's phone number" })),
    orderId: Type.Optional(Type.String({ description: 'Legacy/friendly Order ID' })),
    queryType: Type.Optional(Type.String({ description: 'QueryType' })),
    resolution: Type.Optional(Type.String({ description: 'Resolution' })),
    status: Type.Optional(
      Type.String({ description: 'Contains the status of the order, if known' }),
    ),
    tags: Type.Optional(
      Type.String({
        description:
          'Open-ended tag collection, for on-the-fly adjustment of data slicing; comma separated.',
      }),
    ),
  },
  { ref: 'CallReceivedOrUpdatedModel' },
)

export type CallReceivedOrUpdatedModel = Static<typeof CallReceivedOrUpdatedModelSchema>

export const CallerInformationCallRequestSchema = Type.Object(
  {
    accountSid: Type.Optional(
      Type.String({ description: 'The SID of the Twilio Account that created the Call resource' }),
    ),
    apiVersion: Type.Optional(
      Type.String({ description: 'The Twilio API version used to start a new TwiML session' }),
    ),
    callSid: Type.Optional(
      Type.String({ description: 'A unique identifier for the call, generated by Twilio' }),
    ),
    callStatus: Type.Optional(Type.String({ description: 'A descriptive status for the call' })),
    called: Type.Optional(Type.String({ description: 'The caller identifier' })),
    calledCountry: Type.Optional(Type.String({ description: 'The country of the called sender' })),
    calledState: Type.Optional(Type.String({ description: 'The state of the called sender' })),
    caller: Type.Optional(Type.String({ description: 'The name or phone number of the caller' })),
    callerCountry: Type.Optional(Type.String({ description: 'The country of the called sender' })),
    digits: Type.Optional(
      Type.String({ description: 'The digits that caller entered on their keypad' }),
    ),
    direction: Type.Optional(
      Type.String({ description: 'A string describing the direction of the call' }),
    ),
    finishedOnKey: Type.Optional(
      Type.String({
        description: 'Gets or sets a value that caller pressed to submit their digits input',
      }),
    ),
    from: Type.Optional(
      Type.String({ description: 'The phone number or client identifier to use as the caller id' }),
    ),
    fromCountry: Type.Optional(Type.String({ description: 'The country of the called sender' })),
    to: Type.Optional(
      Type.String({ description: 'The phone number, SIP address, or client identifier to call' }),
    ),
    toCountry: Type.Optional(Type.String({ description: 'The country of the recipient' })),
  },
  { ref: 'CallerInformationCallRequest' },
)

export type CallerInformationCallRequest = Static<typeof CallerInformationCallRequestSchema>

export const CancelOrderResolutionSchema = Type.Object(
  {
    ReasonCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('NewAddressNotWithinDeliveryArea'),
          Type.Literal('UnableToReprepare'),
          Type.Literal('DriverNoLongerAvailable'),
          Type.Literal('AreaIsUnsafe'),
          Type.Literal('CustomerDoesnotWantOrderAnymore'),
        ],
        { description: 'The reason the order has been cancelled' },
      ),
    ),
  },
  { ref: 'CancelOrderResolution' },
)

export type CancelOrderResolution = Static<typeof CancelOrderResolutionSchema>

export const CancellationInitiatedBySchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('Restaurant'),
    Type.Literal('Customer'),
    Type.Literal('System'),
  ],
  { ref: 'CancellationInitiatedBy', description: 'Who initiated the cancellation' },
)

export type CancellationInitiatedBy = Static<typeof CancellationInitiatedBySchema>

export const CancellationReasonSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('rest_cancelled_out_of_stock'),
            Type.Literal('rest_cancelled_drivers_unavailable'),
            Type.Literal('rest_cancelled_customer_requested'),
            Type.Literal('rest_cancelled_customer_absent'),
            Type.Literal('rest_cancelled_fake_order'),
            Type.Literal('rest_cancelled_other'),
            Type.Literal('cust_cancelled_delivery_too_long'),
            Type.Literal('cust_cancelled_made_mistake'),
            Type.Literal('cust_cancelled_other'),
            Type.Literal('cust_cancelled_changed_mind'),
            Type.Literal('deleted_system_error'),
            Type.Literal('deleted_test_order'),
            Type.Literal('deleted_rejected_by_restaurant'),
          ],
          { description: 'Reason for order cancellation' },
        ),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Any additional comments' }), Type.Null()]),
    ),
  },
  { ref: 'CancellationReason', additionalProperties: false },
)

export type CancellationReason = Static<typeof CancellationReasonSchema>

export const CancellationRestaurantTransactionTypeSchema = Type.Union(
  [Type.Literal('Unknown'), Type.Literal('Compensation'), Type.Literal('Fee')],
  { ref: 'CancellationRestaurantTransactionType', description: 'The transaction type' },
)

export type CancellationRestaurantTransactionType = Static<
  typeof CancellationRestaurantTransactionTypeSchema
>

export const CancellationRestaurantTransactionSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'The total amount of the transaction' })),
    percentage: Type.Optional(
      Type.Number({ description: 'The percentage of the order value of the transaction' }),
    ),
    type: Type.Optional(CancellationRestaurantTransactionTypeSchema),
  },
  { ref: 'CancellationRestaurantTransaction', additionalProperties: false },
)

export type CancellationRestaurantTransaction = Static<
  typeof CancellationRestaurantTransactionSchema
>

export const CancellationInfoSchema = Type.Object(
  {
    canRequestCompensation: Type.Optional(
      Type.Boolean({ description: 'Can the restaurant claim compensation for this cancellation' }),
    ),
    hasRequestedCompensation: Type.Optional(
      Type.Boolean({
        description: 'Has the restaurant claimed compensation for this cancellation',
      }),
    ),
    initiatedBy: Type.Optional(CancellationInitiatedBySchema),
    reason: Type.Optional(Type.Union([CancellationReasonSchema, Type.Null()])),
    restaurantAware: Type.Optional(
      Type.Boolean({ description: 'Is restaurant already aware of the cancellation' }),
    ),
    restaurantTransaction: Type.Optional(
      Type.Union([CancellationRestaurantTransactionSchema, Type.Null()]),
    ),
  },
  { ref: 'CancellationInfo', additionalProperties: false },
)

export type CancellationInfo = Static<typeof CancellationInfoSchema>

export const PolicyEligibilitySchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('BlockBlacklistedRestaurants'),
            Type.Literal('BlockCashCancellationBlacklistedRestaurants'),
            Type.Literal('BlockCashOrders'),
            Type.Literal('CashCancellationsAreWithinAllowedThreshold'),
            Type.Literal('CashOrderInTheWindowAfterAcceptance'),
            Type.Literal('MaxCancellationsPerCustomer'),
            Type.Literal('MaxCancellationsPerRestaurant'),
            Type.Literal('EvaluateMaxOrderValue'),
            Type.Literal('NotInTheWindowAfterAcceptance'),
            Type.Literal('OrderCancelledStatePolicy'),
            Type.Literal('IsRestaurantCancellationCapable'),
          ],
          { description: 'Policy rule name' },
        ),
        Type.Null(),
      ]),
    ),
    passed: Type.Optional(Type.Boolean({ description: 'Passed or not' })),
  },
  { ref: 'PolicyEligibility', additionalProperties: false },
)

export type PolicyEligibility = Static<typeof PolicyEligibilitySchema>

export const PolicyFeeSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Amount to be returned in local currency' })),
    justificationCode: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('CancellationOutsideWindow'),
            Type.Literal('UnChargeableReason'),
            Type.Literal('EmptyAcceptedAt'),
            Type.Literal('CancellationInsideWindow'),
          ],
          { description: 'Justification code' },
        ),
        Type.Null(),
      ]),
    ),
    percentage: Type.Optional(Type.Number({ description: 'Percentage to be returned' })),
  },
  { ref: 'PolicyFee', additionalProperties: false },
)

export type PolicyFee = Static<typeof PolicyFeeSchema>

export const PolicyOutcomeSchema = Type.Object(
  {
    decision: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('Offered'), Type.Literal('Declined')], {
          description: 'Decision after policy run',
        }),
        Type.Null(),
      ]),
    ),
    fee: Type.Optional(PolicyFeeSchema),
  },
  { ref: 'PolicyOutcome', additionalProperties: false },
)

export type PolicyOutcome = Static<typeof PolicyOutcomeSchema>

export const PolicyResultSchema = Type.Object(
  {
    eligibility: Type.Optional(
      Type.Union([
        Type.Array(PolicyEligibilitySchema, { description: 'Eligibility details' }),
        Type.Null(),
      ]),
    ),
    outcome: Type.Optional(PolicyOutcomeSchema),
  },
  { ref: 'PolicyResult', additionalProperties: false },
)

export type PolicyResult = Static<typeof PolicyResultSchema>

export const CancellationResolutionSchema = Type.Object(
  {
    at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Creation date and time of the cancellation in ISO 8601 format',
      }),
    ),
    by: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('Agent'), Type.Literal('Restaurant'), Type.Literal('System')], {
          description: 'Role of cancellation requester',
        }),
        Type.Null(),
      ]),
    ),
    feeApplied: Type.Optional(Type.Number({ description: 'Approved amount' })),
    notes: Type.Optional(
      Type.Union([Type.String({ description: 'Additional notes' }), Type.Null()]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.Literal('Approved', { description: 'State of the cancellation resolution' }),
        Type.Null(),
      ]),
    ),
    userName: Type.Optional(
      Type.Union([
        Type.String({ description: 'User name who created this cancellation' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CancellationResolution', additionalProperties: false },
)

export type CancellationResolution = Static<typeof CancellationResolutionSchema>

export const CancellationQueryResponseSchema = Type.Object(
  {
    comments: Type.Optional(
      Type.Union([Type.String({ description: 'Additional comments' }), Type.Null()]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Cancellation query creation date and time in ISO 8601 format',
      }),
    ),
    orderId: Type.Optional(
      Type.Union([Type.String({ description: 'The id of the order' }), Type.Null()]),
    ),
    policyResult: Type.Optional(PolicyResultSchema),
    reasonCode: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('rest_cancelled_customer_requested'),
            Type.Literal('rest_cancelled_customer_absent'),
            Type.Literal('rest_cancelled_out_of_stock'),
            Type.Literal('rest_cancelled_drivers_unavailable'),
            Type.Literal('rest_cancelled_fake_order'),
            Type.Literal('rest_cancelled_too_busy'),
            Type.Literal('rest_cancelled_other'),
          ],
          { description: 'Reason for order cancellation' },
        ),
        Type.Null(),
      ]),
    ),
    resolution: Type.Optional(CancellationResolutionSchema),
    state: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('New'),
            Type.Literal('Offered'),
            Type.Literal('Declined'),
            Type.Literal('Approved'),
          ],
          { description: 'Cancellation query outcome' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CancellationQueryResponse', additionalProperties: false },
)

export type CancellationQueryResponse = Static<typeof CancellationQueryResponseSchema>

export const CategoriesResponseSchema = Type.Array(
  Type.Object({
    Description: Type.Optional(Type.String({ description: 'Category description.' })),
    Id: Type.Optional(Type.String({ description: 'Category identifier.' })),
    Name: Type.Optional(Type.String({ description: 'Category name.' })),
  }),
  { ref: 'CategoriesResponse', description: 'Categories of products for given restaurant.' },
)

export type CategoriesResponse = Static<typeof CategoriesResponseSchema>

export const CategoryBaseSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the category.' })),
    id: Type.Optional(
      Type.String({ description: 'A unique identifier at menu level for a given category.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the category.' })),
  },
  { ref: 'CategoryBase', examples: [{ description: '', id: '3', name: 'Starters' }] },
)

export type CategoryBase = Static<typeof CategoryBaseSchema>

export const CategorySchema = Type.Intersect(
  [
    CategoryBaseSchema,
    Type.Object({
      itemIds: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'The ids of the menu items that are within the category. Each id must be unique within the category.',
        }),
      ),
    }),
  ],
  {
    ref: 'Category',
    examples: [
      {
        description: '',
        id: '3',
        itemIds: ['65143901', '65143902', '65143903', '65143904', '65143905'],
        name: 'Starters',
      },
    ],
  },
)

export type Category = Static<typeof CategorySchema>

export const CategoryRequestSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'Id of the Category' })),
    Name: Type.Optional(Type.String({ description: 'Name of the Category' })),
  },
  { ref: 'CategoryRequest', examples: [{ Id: '21', Name: 'Pizzas' }] },
)

export type CategoryRequest = Static<typeof CategoryRequestSchema>

export const CategoryResponseSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'Id of the Category' })),
    Name: Type.Optional(Type.String({ description: 'Name of the Category' })),
  },
  { ref: 'CategoryResponse', examples: [{ Id: '21', Name: 'Pizzas' }] },
)

export type CategoryResponse = Static<typeof CategoryResponseSchema>

export const ChangeRestaurantContactsRequestSchema = Type.Object(
  {
    ownerMobileNumber: Type.Optional(
      Type.String({ description: 'Restaurant owner mobile phone number in E.164 format.' }),
    ),
    restaurantEmailAddress: Type.Optional(Type.String({ description: 'Restaurant email address' })),
    restaurantPhoneNumber: Type.Optional(
      Type.String({ description: 'Restaurant phone number in E.164 format.' }),
    ),
  },
  {
    ref: 'ChangeRestaurantContactsRequest',
    description: 'Request containing new restaurant and owner contact details',
    examples: [
      {
        ownerMobileNumber: '+14151231234',
        restaurantEmailAddress: 'super-kebab@gmail.com',
        restaurantPhoneNumber: '+14151231234',
      },
    ],
  },
)

export type ChangeRestaurantContactsRequest = Static<typeof ChangeRestaurantContactsRequestSchema>

export const ChangeRestaurantLogoRequestSchema = Type.Object(
  {
    fileKey: Type.Optional(
      Type.String({ description: 'Path to the file that was uploaded to the AWS S3 bucket' }),
    ),
  },
  {
    ref: 'ChangeRestaurantLogoRequest',
    description: 'Request containing path to new logo file that was  uploaded to AWS S3 bucket',
    examples: [{ fileKey: 'ASIASJNB7IVSWQWRLQEQ_logo.jpeg' }],
  },
)

export type ChangeRestaurantLogoRequest = Static<typeof ChangeRestaurantLogoRequestSchema>

export const ChangeRestaurantMenuItemsRequestSchema = Type.Object(
  {
    containsAllergensInfomation: Type.Optional(
      Type.Boolean({
        description: 'The value indicating whether request has changes of allergen information',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'The message with the details of what needs to be changed in the menu (item/section/category)',
      }),
    ),
  },
  {
    ref: 'ChangeRestaurantMenuItemsRequest',
    description:
      'Request containing information about what to change in the restaurant menu (item/section/category)',
    examples: [
      {
        containsAllergensInfomation: true,
        message: 'Change name from "Meat burger" to "Vegan burger"',
      },
    ],
  },
)

export type ChangeRestaurantMenuItemsRequest = Static<typeof ChangeRestaurantMenuItemsRequestSchema>

export const ChangeRestaurantMenuPricesRequestSchema = Type.Object(
  {
    fileKeys: Type.Optional(
      Type.Array(
        Type.String({
          description: 'Path to the file that was uploaded to the certain AWS S3 bucket',
        }),
        {
          description:
            'Array of paths to the updated menu files that Were uploaded to the AWS S3 bucket',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description: 'The message with the details of what prices need to be changed',
      }),
    ),
  },
  {
    ref: 'ChangeRestaurantMenuPricesRequest',
    description: 'Request containing information about restaurant menu price changes',
    examples: [
      {
        fileKeys: ['3c81dq0k9bhj1bn_menu_1.pdf', '1rhj7qhr6fhjgbm_menu_2.pdf'],
        message: 'Change the price of "Meat burger" from 5$ to 7$',
      },
    ],
  },
)

export type ChangeRestaurantMenuPricesRequest = Static<
  typeof ChangeRestaurantMenuPricesRequestSchema
>

export const CommunicationChannelsSchema = Type.Union(
  [Type.Literal('email'), Type.Literal('sms'), Type.Literal('push')],
  { ref: 'CommunicationChannels' },
)

export type CommunicationChannels = Static<typeof CommunicationChannelsSchema>

export const ChannelSubscriptionsSchema = Type.Object(
  {
    subscribedChannels: Type.Optional(
      Type.Array(CommunicationChannelsSchema, {
        description: 'The list of channels that the consumer should only be subscribed to.',
      }),
    ),
  },
  { ref: 'ChannelSubscriptions' },
)

export type ChannelSubscriptions = Static<typeof ChannelSubscriptionsSchema>

export const ChannelSubscriptionsWithDerivedFieldSchema = Type.Object(
  {
    isDefault: Type.Optional(
      Type.Boolean({
        description:
          'Are these channel subscriptions the default or have they been set elsewhere. This is a read-only derived field.',
      }),
    ),
    subscribedChannels: Type.Optional(
      Type.Array(CommunicationChannelsSchema, {
        description: 'The list of channels that are subscribed',
      }),
    ),
  },
  { ref: 'ChannelSubscriptionsWithDerivedField' },
)

export type ChannelSubscriptionsWithDerivedField = Static<
  typeof ChannelSubscriptionsWithDerivedFieldSchema
>

export const CheckedInStateSchema = Type.Union(
  [Type.Literal('CHECKED_IN'), Type.Literal('NOT_CHECKED_IN')],
  {
    ref: 'CheckedInState',
    description: 'The state of a courier on a shift. A courier might be checked in or not.',
  },
)

export type CheckedInState = Static<typeof CheckedInStateSchema>

export const Checkout404ErrorSchema = Type.Object(
  {
    fault: Type.Optional(
      Type.Union([
        Type.Object(
          {
            errors: Type.Array(
              Type.Object(
                {
                  description: Type.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                  errorCode: Type.Union(
                    [Type.Literal('TENANT_NOT_SUPPORTED'), Type.Literal('CHECKOUT_NOT_FOUND')],
                    {
                      description:
                        'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                    },
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Details about the error that may assist you in resolving the issue.',
                },
              ),
              { description: 'List of errors that may assist you in resolving the issues.' },
            ),
            faultId: Type.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: Type.String({
              description:
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
            }),
          },
          {
            additionalProperties: false,
            description:
              'A list of values that helps identify this response back to logs, so we can easily find faults.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Checkout404Error', description: 'An HTTP 404 error response' },
)

export type Checkout404Error = Static<typeof Checkout404ErrorSchema>

export const Checkout409ErrorSchema = Type.Object(
  {
    fault: Type.Optional(
      Type.Union([
        Type.Object(
          {
            errors: Type.Array(
              Type.Object(
                {
                  description: Type.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                  errorCode: Type.Literal('CHECKOUT_INVALID', {
                    description:
                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                  }),
                },
                {
                  additionalProperties: false,
                  description:
                    'Details about the error that may assist you in resolving the issue.',
                },
              ),
              { description: 'List of errors that may assist you in resolving the issues.' },
            ),
            faultId: Type.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: Type.String({
              description:
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
            }),
          },
          {
            additionalProperties: false,
            description:
              'A list of values that helps identify this response back to logs, so we can easily find faults .',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Checkout409Error', description: 'An HTTP 409 error response' },
)

export type Checkout409Error = Static<typeof Checkout409ErrorSchema>

export const CheckoutActionSchema = Type.Object(
  {
    data: Type.Record(Type.String(), Type.String(), {
      description: 'Action data dictionary. Key value pairs required to make payment.',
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
    type: Type.String({
      description:
        'Identifier for the type of action data for the payment method dependant on paymentOptionType.',
    }),
  },
  {
    ref: 'CheckoutAction',
    description:
      'Action data needed to make payment for payment method in use. This data is dependant on the Payment Service Provider and payment method. When used for checkout where fraud-check is required, device-id, payer email and payer identifier should be provided.',
  },
)

export type CheckoutAction = Static<typeof CheckoutActionSchema>

export const CheckoutDefaultErrorSchema = Type.Object(
  {
    fault: Type.Optional(
      Type.Union([
        Type.Object(
          {
            errors: Type.Array(
              Type.Object(
                {
                  description: Type.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                },
                { additionalProperties: false },
              ),
              { description: 'List of errors that may assist you in resolving the issues.' },
            ),
            faultId: Type.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: Type.String({
              description:
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
            }),
          },
          {
            additionalProperties: false,
            description:
              'A list of values that helps identify this response back to logs, so we can easily find faults.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CheckoutDefaultError', description: 'A default HTTP error response' },
)

export type CheckoutDefaultError = Static<typeof CheckoutDefaultErrorSchema>

export const CheckoutGet400ErrorSchema = Type.Object(
  {
    fault: Type.Optional(
      Type.Union([
        Type.Object(
          {
            errors: Type.Array(
              Type.Object(
                {
                  description: Type.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                  errorCode: Type.Union(
                    [Type.Literal('TENANT_INVALID'), Type.Literal('CHECKOUT_ID_INVALID')],
                    {
                      description:
                        'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                    },
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Details about the error that may assist you in resolving the issue.',
                },
              ),
              { description: 'List of errors that may assist you in resolving the issues.' },
            ),
            faultId: Type.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: Type.String({
              description:
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
            }),
          },
          {
            additionalProperties: false,
            description:
              'A list of values that helps identify this response back to logs, so we can easily find faults.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CheckoutGet400Error', description: 'An HTTP 400 error response' },
)

export type CheckoutGet400Error = Static<typeof CheckoutGet400ErrorSchema>

export const CheckoutIssueSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('RESTAURANT_NOT_TAKING_ORDERS'),
        Type.Literal('SERVICE_TYPE_UNAVAILABLE'),
        Type.Literal('ITEMS_UNORDERABLE'),
        Type.Literal('ADDITIONAL_ITEMS_REQUIRED'),
        Type.Literal('MINIMUM_ORDER_VALUE_NOT_MET'),
        Type.Literal('FULFILMENT_TIME_UNAVAILABLE'),
        Type.Literal('LOCATION_UNDELIVERABLE'),
        Type.Literal('AGE_VERIFICATION_FAILED'),
        Type.Literal('FIRST_NAME_REQUIRED'),
        Type.Literal('PHONE_NUMBER_REQUIRED'),
        Type.Literal('DATE_OF_BIRTH_REQUIRED'),
        Type.Literal('FULFILMENT_TIME_REQUIRED'),
        Type.Literal('ADDRESS_LINES_REQUIRED'),
        Type.Literal('LOCALITY_REQUIRED'),
        Type.Literal('ADMINISTRATIVE_AREA_REQUIRED'),
        Type.Literal('POSTAL_CODE_REQUIRED'),
        Type.Literal('GEOLOCATION_REQUIRED'),
      ],
      { description: 'The issue code' },
    ),
  },
  { ref: 'CheckoutIssue' },
)

export type CheckoutIssue = Static<typeof CheckoutIssueSchema>

export const CheckoutGetResponseSchema = Type.Object(
  {
    customer: Type.Object(
      {
        firstName: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 1,
              maxLength: 100,
              description: "Customer's first name. \n\nAlso known as Given Name(s).\n",
            }),
            Type.Null(),
          ]),
        ),
        lastName: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 0,
              maxLength: 100,
              description: "Customer's last name (Optional).\n\nAlso known as Family Name.\n",
            }),
            Type.Null(),
          ]),
        ),
        phoneNumber: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 3,
              maxLength: 16,
              description:
                "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
            }),
            Type.Null(),
          ]),
        ),
      },
      {
        description:
          'Details of the customer making the purchase.\n\nDetails of the customer will need to be submitted to the service. No default values will be set.\n',
      },
    ),
    fulfilment: Type.Object(
      {
        location: Type.Optional(
          Type.Union([
            Type.Object(
              {
                address: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        administrativeArea: Type.Optional(
                          Type.Union([
                            Type.String({
                              minLength: 1,
                              maxLength: 50,
                              description:
                                'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        lines: Type.Optional(
                          Type.Array(
                            Type.String({
                              minLength: 1,
                              maxLength: 100,
                              description: 'Represents part of a street address.',
                            }),
                            {
                              minItems: 0,
                              maxItems: 4,
                              description: 'One or more lines representing the street address.',
                            },
                          ),
                        ),
                        locality: Type.Optional(
                          Type.Union([
                            Type.String({
                              minLength: 1,
                              maxLength: 50,
                              description:
                                'The locality of this address.\n\nAlso known as Town or City.\n',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        postalCode: Type.Optional(
                          Type.Union([
                            Type.String({
                              minLength: 1,
                              maxLength: 50,
                              description: 'Postal code of this address.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                      },
                      {
                        description:
                          'The postal address where the customer wants to receive the order.',
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                geolocation: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        latitude: Type.Number({
                          description: 'The latitude of the geographical location.',
                        }),
                        longitude: Type.Number({
                          description: 'The longitude of the geographical location.',
                        }),
                      },
                      {
                        description:
                          'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
              },
            ),
            Type.Null(),
          ]),
        ),
        time: Type.Optional(
          Type.Union([
            Type.Object(
              {
                asap: Type.Boolean({
                  description:
                    'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
                }),
                scheduled: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        from: Type.String({
                          description:
                            'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                        }),
                        to: Type.String({
                          description:
                            'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                        }),
                      },
                      {
                        description:
                          'Scheduled time the customer wants the order to be fulfilled.\n\nIf ASAP is selected and fulfillable, this will be set to the next available fulfilment time.\n',
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Time the customer wants to receive the order i.e. when order is fulfilled.',
              },
            ),
            Type.Null(),
          ]),
        ),
      },
      { description: 'How and when the items will be received by the customer.' },
    ),
    isFulfillable: Type.Boolean({ description: 'Whether the proposed order can be placed.' }),
    issues: Type.Array(CheckoutIssueSchema, {
      minItems: 0,
      maxItems: 18,
      description:
        'One or more issues associated the proposed order, that may impact whether it can be placed.',
    }),
    restaurant: Type.Object(
      {
        availabilityId: Type.String({
          description: 'Unique identifier to identify when item(s) are available for ordering.\n',
          deprecated: true,
        }),
        id: Type.String({ description: 'Unique identifier for the restaurant.' }),
      },
      { description: 'The restaurant selling the items to be purchased.' },
    ),
    serviceType: Type.Union([Type.Literal('delivery'), Type.Literal('collection')], {
      description: 'How the order will be dispatched.',
    }),
  },
  {
    ref: 'CheckoutGetResponse',
    description: 'Properties apply to all supported country codes, except where specified.',
  },
)

export type CheckoutGetResponse = Static<typeof CheckoutGetResponseSchema>

export const CheckoutIssueAdditionalItemsRequiredSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_AdditionalItemsRequired' },
)

export type CheckoutIssueAdditionalItemsRequired = Static<
  typeof CheckoutIssueAdditionalItemsRequiredSchema
>

export const CheckoutIssueAddressLinesRequiredSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_AddressLinesRequired' },
)

export type CheckoutIssueAddressLinesRequired = Static<
  typeof CheckoutIssueAddressLinesRequiredSchema
>

export const CheckoutIssueAdministrativeAreaRequiredSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_AdministrativeAreaRequired' },
)

export type CheckoutIssueAdministrativeAreaRequired = Static<
  typeof CheckoutIssueAdministrativeAreaRequiredSchema
>

export const CheckoutIssueAgeVerificationFailedSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_AgeVerificationFailed' },
)

export type CheckoutIssueAgeVerificationFailed = Static<
  typeof CheckoutIssueAgeVerificationFailedSchema
>

export const CheckoutIssueDateOfBirthRequiredSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_DateOfBirthRequired' },
)

export type CheckoutIssueDateOfBirthRequired = Static<typeof CheckoutIssueDateOfBirthRequiredSchema>

export const CheckoutIssueFirstNameRequiredSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_FirstNameRequired' },
)

export type CheckoutIssueFirstNameRequired = Static<typeof CheckoutIssueFirstNameRequiredSchema>

export const CheckoutIssueFulfilmentTimeRequiredSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_FulfilmentTimeRequired' },
)

export type CheckoutIssueFulfilmentTimeRequired = Static<
  typeof CheckoutIssueFulfilmentTimeRequiredSchema
>

export const CheckoutIssueFulfilmentTimeUnavailableSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_FulfilmentTimeUnavailable' },
)

export type CheckoutIssueFulfilmentTimeUnavailable = Static<
  typeof CheckoutIssueFulfilmentTimeUnavailableSchema
>

export const CheckoutIssueGeolocationRequiredSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_GeolocationRequired' },
)

export type CheckoutIssueGeolocationRequired = Static<typeof CheckoutIssueGeolocationRequiredSchema>

export const CheckoutIssueItemsUnorderableSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_ItemsUnorderable' },
)

export type CheckoutIssueItemsUnorderable = Static<typeof CheckoutIssueItemsUnorderableSchema>

export const CheckoutIssueLocalityRequiredSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_LocalityRequired' },
)

export type CheckoutIssueLocalityRequired = Static<typeof CheckoutIssueLocalityRequiredSchema>

export const CheckoutIssueLocationUndeliverableSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_LocationUndeliverable' },
)

export type CheckoutIssueLocationUndeliverable = Static<
  typeof CheckoutIssueLocationUndeliverableSchema
>

export const CheckoutIssueMinimumOrderValueNotMetSchema = Type.Intersect(
  [
    CheckoutIssueSchema,
    Type.Object(
      {
        additionalSpendRequired: Type.Number({
          description:
            'The amount the customer needs to spend to meet minimum order value. This is in the smallest unit of local currency e.g. pence.',
        }),
        currency: Type.String({
          description:
            'The currency in which the value amounts are returned represented in ISO 4217 format.',
        }),
        minimumOrderValue: Type.Number({
          description:
            'The minimum order value required to complete an order. This is in the smallest unit of local currency e.g. pence.',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'CheckoutIssue_MinimumOrderValueNotMet' },
)

export type CheckoutIssueMinimumOrderValueNotMet = Static<
  typeof CheckoutIssueMinimumOrderValueNotMetSchema
>

export const CheckoutIssuePhoneNumberRequiredSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_PhoneNumberRequired' },
)

export type CheckoutIssuePhoneNumberRequired = Static<typeof CheckoutIssuePhoneNumberRequiredSchema>

export const CheckoutIssuePostalCodeRequiredSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_PostalCodeRequired' },
)

export type CheckoutIssuePostalCodeRequired = Static<typeof CheckoutIssuePostalCodeRequiredSchema>

export const CheckoutIssueRestaurantNotTakingOrdersSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_RestaurantNotTakingOrders' },
)

export type CheckoutIssueRestaurantNotTakingOrders = Static<
  typeof CheckoutIssueRestaurantNotTakingOrdersSchema
>

export const CheckoutIssueServiceTypeUnavailableSchema = Type.Intersect(
  [CheckoutIssueSchema, Type.Object({}, { additionalProperties: false })],
  { ref: 'CheckoutIssue_ServiceTypeUnavailable' },
)

export type CheckoutIssueServiceTypeUnavailable = Static<
  typeof CheckoutIssueServiceTypeUnavailableSchema
>

export const CheckoutRequestSchema = Type.Object(
  {
    action: Type.Optional(CheckoutActionSchema),
    paymentOptionId: Type.Optional(
      Type.String({
        description:
          'Token to use for saved card payment. Tokens retrieved from order payment options or basket payment options calls on Public API.',
      }),
    ),
    paymentOptionType: Type.Union(
      [
        Type.Literal('AccountCredit'),
        Type.Literal('AndroidPay'),
        Type.Literal('ApplePay'),
        Type.Literal('Card'),
        Type.Literal('Cash'),
        Type.Literal('GooglePay'),
        Type.Literal('PayPal'),
        Type.Literal('SavedCard'),
        Type.Literal('VCO'),
      ],
      { description: 'Identifier used to determine method of payment.' },
    ),
    voucherCode: Type.Optional(Type.String({ description: 'Voucher code to apply to order.' })),
  },
  { ref: 'CheckoutRequest', description: 'Details needed to make a payment.' },
)

export type CheckoutRequest = Static<typeof CheckoutRequestSchema>

export const CheckoutResponseSchema = Type.Object(
  {
    orderId: Type.Optional(Type.String({ description: 'The Id of the order.' })),
    result: Type.Optional(
      Type.Union([Type.Literal('20000'), Type.Literal('40000'), Type.Literal('50000')], {
        description:
          'The result of payment attempt. 2xxxx = successful payment. 4xxxxx = validation error, 5xxxx = server error',
      }),
    ),
    tenant: Type.Optional(Type.String({ description: 'The tenant associated with the consumer.' })),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      }),
    ),
  },
  { ref: 'CheckoutResponse', description: 'The result of a payment attempt.' },
)

export type CheckoutResponse = Static<typeof CheckoutResponseSchema>

export const CheckoutUpdate400ErrorSchema = Type.Object(
  {
    fault: Type.Optional(
      Type.Union([
        Type.Object(
          {
            errors: Type.Array(
              Type.Object(
                {
                  description: Type.String({
                    description:
                      'Specific details about the error that may assist you in resolving the issue.',
                  }),
                  errorCode: Type.Union(
                    [
                      Type.Literal('TENANT_INVALID'),
                      Type.Literal('CHECKOUT_ID_INVALID'),
                      Type.Literal('INVALID_REQUEST'),
                      Type.Literal('FIRST_NAME_INVALID'),
                      Type.Literal('LAST_NAME_INVALID'),
                      Type.Literal('PHONE_NUMBER_INVALID'),
                      Type.Literal('DATE_OF_BIRTH_INVALID'),
                      Type.Literal('FULFILMENT_TIME_INVALID'),
                      Type.Literal('ADDRESS_LINES_INVALID'),
                      Type.Literal('LOCALITY_INVALID'),
                      Type.Literal('ADMINISTRATIVE_AREA_INVALID'),
                      Type.Literal('POSTAL_CODE_INVALID'),
                      Type.Literal('GEOLOCATION_INVALID'),
                      Type.Literal('DELIVERY_NOTE_INVALID'),
                    ],
                    {
                      description:
                        'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error.',
                    },
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Details about the error that may assist you in resolving the issue.',
                },
              ),
              { description: 'List of errors that may assist you in resolving the issues.' },
            ),
            faultId: Type.String({
              description:
                'A value that helps identify this response back to logs, so we can easily find this specific fault.',
            }),
            traceId: Type.String({
              description:
                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated.',
            }),
          },
          {
            additionalProperties: false,
            description:
              'A list of values that helps identify this response back to logs, so we can easily find faults.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CheckoutUpdate400Error', description: 'An HTTP 400 error response' },
)

export type CheckoutUpdate400Error = Static<typeof CheckoutUpdate400ErrorSchema>

export const CheckoutUpdateRequestSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.Union([
        Type.Object(
          {
            dateOfBirth: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "Customer's date of birth represented in ISO 8601 format. If a time is submitted, it will be ignored.\n\nRequired in Australia (AU) and New Zealand (NZ) only for fulfilling an order that contain items being purchased that require age verification.\n",
                }),
                Type.Null(),
              ]),
            ),
            firstName: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 1,
                  maxLength: 100,
                  description: "Customer's first name. \n\nAlso known as Given Name(s).\n",
                }),
                Type.Null(),
              ]),
            ),
            lastName: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 0,
                  maxLength: 100,
                  description: "Customer's last name (Optional). \n\nAlso known as Family Name.\n",
                }),
                Type.Null(),
              ]),
            ),
            phoneNumber: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 3,
                  maxLength: 16,
                  description:
                    "Customer's phone number.\n\nA phone number can be represented in:\n  - E.164 format e.g. +447777111111 or;\n  - Local format of submitted tenant e.g. 07777111111.\n\nE.164 formatted phone numbers are preferred.\n",
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Details of the customer making the purchase.' },
        ),
        Type.Null(),
      ]),
    ),
    fulfilment: Type.Optional(
      Type.Union([
        Type.Object(
          {
            location: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    address: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            administrativeArea: Type.Optional(
                              Type.Union([
                                Type.String({
                                  minLength: 1,
                                  maxLength: 50,
                                  description:
                                    'Geographical region of this address. \n\nAlso known as County or State.\n\nRequired in Australia (AU) only for an order to be fulfilled.\n',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            lines: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 100,
                                    description: 'Represents part of a street address.',
                                  }),
                                  {
                                    minItems: 1,
                                    maxItems: 4,
                                    description:
                                      'One or more lines representing the street address.',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            locality: Type.Optional(
                              Type.Union([
                                Type.String({
                                  minLength: 1,
                                  maxLength: 50,
                                  description:
                                    'The locality of this address.\n\nAlso known as Town or City.\n',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            postalCode: Type.Optional(
                              Type.Union([
                                Type.String({
                                  minLength: 1,
                                  maxLength: 50,
                                  description: 'Postal code of this address.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          },
                          {
                            description:
                              'The postal address where the customer wants to receive the order.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    geolocation: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            latitude: Type.Number({
                              description: 'The latitude of the geographical location.',
                            }),
                            longitude: Type.Number({
                              description: 'The longitude of the geographical location.',
                            }),
                          },
                          {
                            description:
                              'The coordinates of a geographical location where the customer wants to receive the order.\n\nRequired in Australia (AU) and New Zealand (NZ) only for an order to be fulfilled.\n',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'The destination the customer wants to receive the order.\n\nThis only applies to purchases with a delivery service type.\n',
                  },
                ),
                Type.Null(),
              ]),
            ),
            time: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    asap: Type.Optional(
                      Type.Boolean({
                        description:
                          'If the order should be fulfilled as soon as possible (ASAP).\n\nASAP may not be fulfillable.\n\nDefault is false.\n',
                      }),
                    ),
                    scheduled: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            from: Type.String({
                              description:
                                'Earliest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time).',
                            }),
                            to: Type.String({
                              description:
                                'Latest time the customer wants the order to be fulfilled represented in ISO 8601 UTC (Zulu Time). \n\nThis time must be greater than or equal to the from time.\n',
                            }),
                          },
                          {
                            description:
                              'Scheduled time the customer wants the order to be fulfilled.\n\nThe scheduled time will be ignored if ASAP is selected.\n',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Time the customer wants to receive the order i.e. when order is fulfilled.',
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          { description: 'How and when the items will be received by the customer.' },
        ),
        Type.Null(),
      ]),
    ),
    notes: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              note: Type.String({
                minLength: 0,
                maxLength: 250,
                description: 'The contents of the note.',
              }),
              type: Type.Literal('delivery', { description: 'The type of note.' }),
            },
            { description: 'Instructions about the order that the customer wants to submit.' },
          ),
          {
            minItems: 0,
            maxItems: 1,
            description: 'Instructions about the order that the customer wants to submit.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CheckoutUpdateRequest',
    description:
      'Properties apply to all supported country codes, except where specified.\n\nWe do not support a PATCH request on the root path and a 400 status code will be returned.\n',
  },
)

export type CheckoutUpdateRequest = Static<typeof CheckoutUpdateRequestSchema>

export const CheckoutUpdateResponseSchema = Type.Object(
  {
    isFulfillable: Type.Boolean({ description: 'Whether the proposed order can be placed.' }),
    issues: Type.Array(CheckoutIssueSchema, {
      minItems: 0,
      maxItems: 18,
      description:
        'One or more issues associated the proposed order, that may impact whether it can be placed.',
    }),
  },
  { ref: 'CheckoutUpdateResponse' },
)

export type CheckoutUpdateResponse = Static<typeof CheckoutUpdateResponseSchema>

export const ClaimResolutionSchema = Type.Union([
  Type.Object(
    {
      decision: Type.Optional(
        Type.Union(
          [Type.Literal('Accepted'), Type.Literal('PartiallyAccepted'), Type.Literal('Rejected')],
          {
            description:
              'Indicates whether the claim is accepted, partially accepted or rejected - claim is partially accepted if at least one of the claimed items is accepted',
          },
        ),
      ),
      resolvedChannel: Type.Optional(
        Type.String({ description: 'Channel which was used to resolved the claim' }),
      ),
      resolvedDate: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'Date when decision on the claim was submitted',
        }),
      ),
      totalClaimedAccepted: Type.Optional(
        Type.Number({
          description:
            'Total claimed money accepted by the restaurant in smallest unit of relevant currency',
        }),
      ),
    },
    {
      ref: 'ClaimResolution',
      description: 'Representation of the decision made about a claim',
      examples: [
        {
          decision: 'Accepted',
          resolvedChannel: 'PartnerCentre',
          resolvedDate: '2020-05-28T06:40:48.1053368+00:00',
          totalClaimedAccepted: 1900,
        },
      ],
    },
  ),
  Type.Null(),
])

export type ClaimResolution = Static<typeof ClaimResolutionSchema>

export const ItemSchema = Type.Object(
  {
    additionalContext: Type.Optional(
      Type.Union([Type.String({ description: 'Comment giving additional context' }), Type.Null()]),
    ),
    decision: Type.Optional(
      Type.Union([Type.Literal('NotDecided'), Type.Literal('Accepted'), Type.Literal('Rejected')], {
        description:
          'Indicates whether decision on the claimed item was made and what was that decision',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Item identifier' })),
    name: Type.Optional(Type.String({ description: 'Item name' })),
    quantity: Type.Optional(Type.Number({ description: 'Quantity of items' })),
    totalClaimed: Type.Optional(
      Type.Number({ description: 'Total claimed money in smallest unit of relevant currency' }),
    ),
    unitPrice: Type.Optional(
      Type.Number({ description: 'Price of a single unit in smallest unit of relevant currency' }),
    ),
  },
  {
    ref: 'Item',
    description: 'Information about an item in the claim',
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
  },
)

export type Item = Static<typeof ItemSchema>

export const ItemDecisionSchema = Type.Object(
  {
    decision: Type.Optional(
      Type.Union([Type.Literal('Accepted'), Type.Literal('Rejected')], {
        description: 'Decision made about the item',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Item identifier' })),
  },
  {
    ref: 'ItemDecision',
    description: 'Decision on the item',
    examples: [
      {
        decision: 'Accepted',
        id: 'NJ7iYXNrZXRJdGVtLTM2NTc0GTk2LTMwNDY2LXMzOWJxb3hkb2V1cGR4OXc4ZXZvcnc1',
      },
    ],
  },
)

export type ItemDecision = Static<typeof ItemDecisionSchema>

export const JustificationSchema = Type.Union([
  Type.Object(
    {
      comments: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Comment from the restaurant owner in case they rejected at least one of the items and want to type their own rejection reason',
          }),
          Type.Null(),
        ]),
      ),
      reason: Type.Optional(
        Type.Union(
          [
            Type.Literal('AlreadyRefunded'),
            Type.Literal('ItemReplaced'),
            Type.Literal('PartialRefundRequired'),
            Type.Literal('WasNotMissing'),
            Type.Literal('WillRedeliver'),
            Type.Literal('OrderWasHot'),
            Type.Literal('OrderWasOnTime'),
            Type.Literal('OrderWasPacked'),
            Type.Literal('FoodWasIntact'),
            Type.Literal('AddExtraItem'),
            Type.Literal('Other'),
          ],
          { description: 'One of the predefined reasons' },
        ),
      ),
    },
    {
      ref: 'Justification',
      description: 'The reason of the claim rejection and optional comments from the restaurant',
      examples: [{ comments: 'The food was packed properly', reason: 'Other' }],
    },
  ),
  Type.Null(),
])

export type Justification = Static<typeof JustificationSchema>

export const OrderClaimRestaurantResponseSchema = Type.Union([
  Type.Object(
    {
      decision: Type.Optional(
        Type.Union(
          [Type.Literal('Accepted'), Type.Literal('Rejected'), Type.Literal('PartiallyAccepted')],
          { description: 'Decision on the claim' },
        ),
      ),
      items: Type.Optional(
        Type.Union([
          Type.Array(ItemDecisionSchema, { description: 'Decisions on the items of a claim' }),
          Type.Null(),
        ]),
      ),
      justification: Type.Optional(JustificationSchema),
    },
    {
      ref: 'OrderClaimRestaurantResponse',
      description: 'Restaurant response for the claim',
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
    },
  ),
  Type.Null(),
])

export type OrderClaimRestaurantResponse = Static<typeof OrderClaimRestaurantResponseSchema>

export const OrderClaimSchema = Type.Object(
  {
    affectedItems: Type.Optional(
      Type.Union([
        Type.Array(ItemSchema, { description: 'Information about the claimed items' }),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(Type.String({ description: 'Name of currency in ISO 4217 format' })),
    expirationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date when the claim will be accepted automatically in case the owner of the restaurant ignores it',
      }),
    ),
    friendlyOrderReference: Type.Optional(
      Type.String({ description: 'Just Eat friendly order reference' }),
    ),
    id: Type.Optional(Type.String({ description: 'Claim identifier' })),
    issueType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Missing'),
          Type.Literal('Damaged'),
          Type.Literal('Cold'),
          Type.Literal('LateOrder'),
          Type.Literal('FoodNotArrived'),
        ],
        { description: 'Type of claim' },
      ),
    ),
    orderId: Type.Optional(Type.String({ description: 'Just Eat order identifier' })),
    resolution: Type.Optional(ClaimResolutionSchema),
    restaurantResponse: Type.Optional(OrderClaimRestaurantResponseSchema),
    state: Type.Optional(
      Type.Union([Type.Literal('Open'), Type.Literal('Closed')], {
        description: 'Indicates whether a decision about the claim was made',
      }),
    ),
    submittedDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date when the claim was submitted' }),
    ),
    totalClaimed: Type.Optional(
      Type.Number({ description: 'Total claimed money in smallest unit of relevant currency' }),
    ),
  },
  {
    ref: 'OrderClaim',
    description: 'Claim information',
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
  },
)

export type OrderClaim = Static<typeof OrderClaimSchema>

export const ClaimResponseSchema = OrderClaimSchema

export type ClaimResponse = Static<typeof ClaimResponseSchema>

export const ClaimsResponseSchema = Type.Object(
  { claims: Type.Optional(Type.Array(OrderClaimSchema, { description: 'Array with claims' })) },
  {
    ref: 'ClaimsResponse',
    description: 'Response containing claims for a restaurant which match the given filter',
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
  },
)

export type ClaimsResponse = Static<typeof ClaimsResponseSchema>

export const ClientOrderStateSchema = Type.Union(
  [
    Type.Literal('AtCounter'),
    Type.Literal('InKitchen'),
    Type.Literal('Ready'),
    Type.Literal('Collected'),
    Type.Literal('WithDriver'),
    Type.Literal('Delivered'),
    Type.Literal('RejectedTooBusy'),
    Type.Literal('RejectedTooFar'),
    Type.Literal('Cancelled'),
    Type.Literal('Received'),
    Type.Literal('RejectedNoDriverAvailable'),
    Type.Literal('RejectedMenuItemsOutOfStock'),
    Type.Literal('RejectedOther'),
    Type.Literal('TestOrderDelete'),
    Type.Literal('CancelledAcknowledged'),
    Type.Literal('CancelledUnacknowledged'),
    Type.Literal('CancelledDismissed'),
    Type.Literal('Complete'),
  ],
  { ref: 'ClientOrderState', description: 'The state of the client order' },
)

export type ClientOrderState = Static<typeof ClientOrderStateSchema>

export const CodeTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'CodeType',
  description: '',
})

export type CodeType = Static<typeof CodeTypeSchema>

export const CollectionActionTypeSchema = Type.Union(
  [
    Type.Literal('REPLACE'),
    Type.Literal('APPEND'),
    Type.Literal('PREPEND'),
    Type.Literal('REMOVE'),
  ],
  { ref: 'CollectionActionType' },
)

export type CollectionActionType = Static<typeof CollectionActionTypeSchema>

export const CommunicationPreferencesSchema = Type.Object(
  { marketing: Type.Optional(ChannelSubscriptionsWithDerivedFieldSchema) },
  { ref: 'CommunicationPreferences' },
)

export type CommunicationPreferences = Static<typeof CommunicationPreferencesSchema>

export const CommunicationTypesSchema = Type.Literal('marketing', { ref: 'CommunicationTypes' })

export type CommunicationTypes = Static<typeof CommunicationTypesSchema>

export const CompensationReasonCodeSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('NotSet'),
    Type.Literal('BeingPrepared'),
    Type.Literal('OnItsWay'),
    Type.Literal('Delivered'),
  ],
  { ref: 'CompensationReasonCode', description: 'Compensation reason code' },
)

export type CompensationReasonCode = Static<typeof CompensationReasonCodeSchema>

export const CompensationReasonSchema = Type.Object(
  {
    code: Type.Optional(CompensationReasonCodeSchema),
    comments: Type.Optional(
      Type.Union([Type.String({ description: 'Additional comments' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Additional description' }), Type.Null()]),
    ),
  },
  { ref: 'CompensationReason', additionalProperties: false },
)

export type CompensationReason = Static<typeof CompensationReasonSchema>

export const MarketingErrorSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Specific details about the error that may assist the you in resolving the issue',
      }),
    ),
    errorCode: Type.Optional(
      Type.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      }),
    ),
  },
  { ref: 'MarketingError', additionalProperties: false },
)

export type MarketingError = Static<typeof MarketingErrorSchema>

export const MarketingErrorResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Union([
        Type.Array(MarketingErrorSchema, {
          description: 'Underlying errors associated with the error',
        }),
        Type.Null(),
      ]),
    ),
    faultId: Type.Optional(
      Type.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'Specific details about the error that may assist the you in resolving the issue',
      }),
    ),
  },
  { ref: 'MarketingErrorResponse', additionalProperties: false },
)

export type MarketingErrorResponse = Static<typeof MarketingErrorResponseSchema>

export const ConflictMarketingResponseSchema = MarketingErrorResponseSchema

export type ConflictMarketingResponse = Static<typeof ConflictMarketingResponseSchema>

export const ConnectTokenRequestSchema = Type.Object(
  {
    acr_values: Type.Optional(
      Type.String({
        description:
          'Allows passing in additional authentication related information for the `password` grant type - the following  are special proprietary `acr_values`:\n- `idp:name_of_idp` bypasses the login/home realm screen and forwards the user directly to the selected identity provider (if allowed per client configuration)\n- `tenant:name_of_tenant` can be used to pass a tenant name to the token endpoint',
      }),
    ),
    client_id: Type.String({ description: 'client identifier' }),
    client_secret: Type.Optional(
      Type.String({
        description:
          'The client secret - either in the post body, or as a basic authentication header.',
      }),
    ),
    code: Type.Optional(
      Type.String({
        description: 'The authorization code (required for `authorization_code` grant type)',
      }),
    ),
    code_verifier: Type.Optional(Type.String({ description: 'PKCE proof key' })),
    device_code: Type.Optional(
      Type.String({
        description:
          'The device code (required for `urn:ietf:params:oauth:grant-type:device_code` grant type)',
      }),
    ),
    grant_type: Type.Union(
      [
        Type.Literal('authorization_code'),
        Type.Literal('client_credentials'),
        Type.Literal('password'),
        Type.Literal('refresh_token'),
        Type.Literal('urn:ietf:params:oauth:grant-type:device_code'),
      ],
      {
        description:
          'The grant type which determines the type of flow. A custom value is also allowed.',
      },
    ),
    password: Type.Optional(
      Type.String({ description: 'Resource owner password (required for `password` grant type)' }),
    ),
    redirect_uri: Type.Optional(
      Type.String({ description: 'Required for the `authorization_code` grant type' }),
    ),
    refresh_token: Type.Optional(
      Type.String({ description: 'The refresh token (required for `refresh_token` grant type)' }),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'One or more registered scopes. If not specified, a token for all explicitly  allowed scopes will be issued.',
      }),
    ),
    username: Type.Optional(
      Type.String({ description: 'Resource owner username (required for `password` grant type)' }),
    ),
  },
  { ref: 'ConnectTokenRequest' },
)

export type ConnectTokenRequest = Static<typeof ConnectTokenRequestSchema>

export const ConnectTokenResponseSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({
        description:
          'The access token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. This is returned if the `response_type` included `token`.',
      }),
    ),
    expires_in: Type.Optional(
      Type.Integer({ description: 'The number of seconds until the access token expires.' }),
    ),
    id_token: Type.Optional(
      Type.String({
        description:
          'An ID token. This is a JSON web token (JWT) encoded as Base64 URL-encoding. \nThis is returned if the `response_type` included `id_token`.',
      }),
    ),
    scope: Type.Optional(Type.String({ description: 'The original scopes you provided.' })),
    token_type: Type.Optional(
      Type.String({
        description:
          'This is always `bearer`, and is returned only  when `token` is specified as a `response_type`.',
      }),
    ),
  },
  { ref: 'ConnectTokenResponse' },
)

export type ConnectTokenResponse = Static<typeof ConnectTokenResponseSchema>

export const ConsumerMarketingPreferenceSchema = Type.Array(
  Type.Object({
    channelName: Type.Optional(
      Type.Union([Type.Literal('Email'), Type.Literal('Push'), Type.Literal('Sms')], {
        description: 'The channel name.',
      }),
    ),
    dateUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date of the marketing preference change',
      }),
    ),
    isSubscribed: Type.Optional(
      Type.Boolean({ description: 'Should the channel be subscribed to?' }),
    ),
  }),
  { ref: 'consumerMarketingPreference' },
)

export type ConsumerMarketingPreference = Static<typeof ConsumerMarketingPreferenceSchema>

export const ConsumerCreateSchema = Type.Object(
  {
    emailAddress: Type.String({
      format: 'email',
      maxLength: 160,
      description: "The consumer's email address",
    }),
    firstName: Type.String({ maxLength: 160, description: "The consumer's first name" }),
    lastName: Type.String({ maxLength: 160, description: "The consumer's last name" }),
    marketingPreferences: Type.Optional(ConsumerMarketingPreferenceSchema),
    password: Type.Optional(
      Type.String({ minLength: 4, maxLength: 160, description: "The consumer's password" }),
    ),
    registrationSource: Type.Optional(
      Type.Union([Type.Literal('Native'), Type.Literal('Guest')], {
        description:
          'The registration source of the consumer. Australia and New Zealand only support Guest',
        default: 'Native',
      }),
    ),
  },
  {
    ref: 'ConsumerCreate',
    examples: [
      {
        emailAddress: 'consumer@just-eat.com',
        firstName: 'Bob',
        lastName: 'Smith',
        password: 'Pa55word',
        registrationSource: 'Native',
      },
    ],
  },
)

export type ConsumerCreate = Static<typeof ConsumerCreateSchema>

export const ConsumerCreateResponseSchema = Type.Object(
  {
    token: Type.String({ description: 'The One Time Access Code (OTAC)' }),
    type: Type.Literal('otac', {
      description:
        'The type of token. At the moment, this will only ever be a One Time Access Code (OTAC)\n',
    }),
  },
  {
    ref: 'ConsumerCreateResponse',
    examples: [{ token: 'SKgaDl0wZxnwjNgLxBnU646PDTquWLHOyPuyzidIZIg=', type: 'otac' }],
  },
)

export type ConsumerCreateResponse = Static<typeof ConsumerCreateResponseSchema>

export const ConsumerErrorResponseSchema = Type.Object(
  { code: Type.Optional(Type.Integer()), codeText: Type.Optional(Type.String()) },
  { ref: 'ConsumerErrorResponse' },
)

export type ConsumerErrorResponse = Static<typeof ConsumerErrorResponseSchema>

export const ConsumerSegmentSchema = Type.Union(
  [Type.Literal('All'), Type.Literal('NewToRestaurant')],
  { ref: 'ConsumerSegment' },
)

export type ConsumerSegment = Static<typeof ConsumerSegmentSchema>

export const ConsumerOfferTypeSchema = Type.Union(
  [
    Type.Literal('Percent'),
    Type.Literal('FreeItem'),
    Type.Literal('Bogof'),
    Type.Literal('StampCard'),
  ],
  { ref: 'ConsumerOfferType' },
)

export type ConsumerOfferType = Static<typeof ConsumerOfferTypeSchema>

export const ConsumerOffersPrioritySchema = Type.Object(
  {
    type: Type.Union(
      [Type.Literal('Exclusive'), Type.Literal('Stackable'), Type.Literal('Universal')],
      {
        description:
          'All offers are evaluated based on type and priority value in descending order.\nUniversal offers are always executed. Exclusive offers are evaluated after Universal offers, the first Exclusive offer triggered will return effects\nIf an Exclusive offer is triggered, the Stackable offers will be skipped.',
      },
    ),
    value: Type.Number({
      description:
        'The offers are evaluated based on priority in descending order. The first triggered will return effects',
    }),
  },
  {
    ref: 'ConsumerOffersPriority',
    additionalProperties: false,
    examples: [{ type: 'Stackable', value: 1 }],
  },
)

export type ConsumerOffersPriority = Static<typeof ConsumerOffersPrioritySchema>

export const ConsumerOffersProductCategorySchema = Type.Object(
  {
    categoryId: Type.String({ description: 'The unique identifier of the product category.' }),
    categoryName: Type.Optional(Type.String({ description: 'The name of the product category.' })),
    preferableModifierIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'The collection of preselected modifiers for the items in category.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ConsumerOffersProductCategory',
    additionalProperties: false,
    examples: [{ categoryId: 'Pizza1234', categoryName: 'Pizza' }],
  },
)

export type ConsumerOffersProductCategory = Static<typeof ConsumerOffersProductCategorySchema>

export const ConsumerOffersProductSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of the product.' }),
    preferableModifierIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'The collection of preselected modifiers for the item.',
        }),
        Type.Null(),
      ]),
    ),
    showModifiersSelectionDialog: Type.Optional(
      Type.Boolean({
        description: 'Determinate if modifiers selection dialogue will be shown to customer.',
      }),
    ),
  },
  {
    ref: 'ConsumerOffersProduct',
    additionalProperties: false,
    examples: [{ id: '6 Chicken Nuggets', preferableModifierIds: ['ketchupModifierId'] }],
  },
)

export type ConsumerOffersProduct = Static<typeof ConsumerOffersProductSchema>

export const ConsumerOfferQualifyingConditionsSchema = Type.Object(
  {
    minimumOrderValue: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency.',
        }),
        Type.Null(),
      ]),
    ),
    qualifyingProductCategories: Type.Optional(
      Type.Union([
        Type.Array(ConsumerOffersProductCategorySchema, {
          minItems: 1,
          description:
            'One of the products from category needed to be included in the basket to make offer applicable',
        }),
        Type.Null(),
      ]),
    ),
    qualifyingProducts: Type.Optional(
      Type.Union([
        Type.Array(ConsumerOffersProductSchema, {
          minItems: 1,
          description:
            'One of those products needed to be included in the basket to make offer applicable',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ConsumerOfferQualifyingConditions',
    additionalProperties: false,
    examples: [
      {
        minimumOrderValue: 1000,
        qualifyingProductCategories: [{ categoryId: 'Sides111' }],
        qualifyingProducts: [{ id: 'FrenchFriesBig1' }],
      },
    ],
  },
)

export type ConsumerOfferQualifyingConditions = Static<
  typeof ConsumerOfferQualifyingConditionsSchema
>

export const ConsumerOfferSchema = Type.Object(
  {
    campaignId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The unique identifier of the offer campaign.' }),
        Type.Null(),
      ]),
    ),
    consumerSegment: ConsumerSegmentSchema,
    offerId: Type.String({ description: 'The unique identifier of the offer.' }),
    offerType: ConsumerOfferTypeSchema,
    priority: ConsumerOffersPrioritySchema,
    qualifyingConditions: Type.Optional(
      Type.Union([ConsumerOfferQualifyingConditionsSchema, Type.Null()]),
    ),
    restaurantId: Type.String({
      description: 'The unique identifier of the restaurant providing the offers.',
    }),
  },
  { ref: 'ConsumerOffer', additionalProperties: false },
)

export type ConsumerOffer = Static<typeof ConsumerOfferSchema>

export const ConsumerOfferNotificationSchema = Type.Object(
  {
    campaignId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The unique identifier of the offer campaign.' }),
        Type.Null(),
      ]),
    ),
    consumerSegment: ConsumerSegmentSchema,
    description: Type.Optional(
      Type.Union([Type.String({ description: 'The description of the offer.' }), Type.Null()]),
    ),
    offerId: Type.String({ description: 'The unique identifier of the offer.' }),
    offerType: ConsumerOfferTypeSchema,
    restaurantId: Type.String({
      description: 'The unique identifier of the restaurant providing the offers.',
    }),
  },
  {
    ref: 'ConsumerOfferNotification',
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
  },
)

export type ConsumerOfferNotification = Static<typeof ConsumerOfferNotificationSchema>

export const ConsumerOfferPromptSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of offer to show in prompt for customer' }),
    ),
    header: Type.Optional(
      Type.Union([
        Type.String({ description: 'The header to show in prompt for customer' }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(Type.String({ description: 'The title to show in prompt for customer' })),
  },
  { additionalProperties: false },
)

export type ConsumerOfferPrompt = Static<typeof ConsumerOfferPromptSchema>

export const ConsumerOfferStampCardDiscountSchema = Type.Object(
  {
    discountCode: Type.String({
      description: 'The unique code of the discount, acts as a lock object at payment stage',
    }),
    discountValue: Type.Number({
      description: 'The discount value in smallest unit of relevant currency.',
    }),
  },
  { ref: 'ConsumerOfferStampCardDiscount', additionalProperties: false },
)

export type ConsumerOfferStampCardDiscount = Static<typeof ConsumerOfferStampCardDiscountSchema>

export const ConsumerOfferBogofSchema = Type.Intersect(
  [
    ConsumerOfferSchema,
    Type.Object(
      {
        productCategories: Type.Optional(
          Type.Union([
            Type.Array(ConsumerOffersProductCategorySchema, {
              minItems: 1,
              description:
                'One of the products from category needed to be included in the basket to make offer applicable.\nThe second occurrence of such product gets 100% discount',
            }),
            Type.Null(),
          ]),
        ),
        products: Type.Array(ConsumerOffersProductSchema, {
          minItems: 1,
          description:
            'One of those products needed to be included in the basket to make offer applicable.\nThe second occurrence of such product gets 100% discount',
        }),
        prompt: ConsumerOfferPromptSchema,
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'ConsumerOffer_Bogof',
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
  },
)

export type ConsumerOfferBogof = Static<typeof ConsumerOfferBogofSchema>

export const ConsumerOfferFreeItemSchema = Type.Intersect(
  [
    ConsumerOfferSchema,
    Type.Object(
      {
        freeProduct: ConsumerOffersProductSchema,
        freeProducts: Type.Optional(
          Type.Array(ConsumerOffersProductSchema, {
            minItems: 1,
            description: 'One or more of those products gets 100% discount applied',
          }),
        ),
        maximumRedemptions: Type.Optional(
          Type.Number({
            minimum: 1,
            description: 'The maximum number of discounted items for this offer',
          }),
        ),
        prompt: ConsumerOfferPromptSchema,
        qualifyingProducts: Type.Array(ConsumerOffersProductSchema, {
          minItems: 1,
          description:
            'One of those products needed to be included in the collection of products to make offer applicable [Deprecated - use `qualifyingConditions` instead]',
          deprecated: true,
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'ConsumerOffer_FreeItem',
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
  },
)

export type ConsumerOfferFreeItem = Static<typeof ConsumerOfferFreeItemSchema>

export const ConsumerOfferPercentSchema = Type.Intersect(
  [
    ConsumerOfferSchema,
    Type.Object(
      {
        amount: Type.Number({ description: 'The percentage value discount' }),
        qualifyingValue: Type.Optional(
          Type.Union([
            Type.Number({
              description:
                'The minimum order value required to be eligible for the Offer in smallest unit of relevant currency. [Deprecated - use `qualifyingConditions` instead]',
              deprecated: true,
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'ConsumerOffer_Percent',
    examples: [{ amount: 10, qualifyingConditions: { minimumOrderValue: 1500 } }],
  },
)

export type ConsumerOfferPercent = Static<typeof ConsumerOfferPercentSchema>

export const ConsumerOfferStampCardSchema = Type.Intersect(
  [
    ConsumerOfferSchema,
    Type.Object(
      {
        discounts: Type.Array(ConsumerOfferStampCardDiscountSchema, {
          description: 'The list of completed stamp card discounts',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'ConsumerOffer_StampCard' },
)

export type ConsumerOfferStampCard = Static<typeof ConsumerOfferStampCardSchema>

export const ConsumerOffersBasketItemSchema = Type.Object(
  {
    productId: Type.Optional(
      Type.Union([Type.String({ description: 'The `ProductId` of basket item.' }), Type.Null()]),
    ),
    quantity: Type.Optional(
      Type.Union([Type.Integer({ description: 'The quantity of basket item.' }), Type.Null()]),
    ),
  },
  {
    ref: 'ConsumerOffersBasketItem',
    additionalProperties: false,
    examples: [{ productId: 'BRGR123', quantity: 1 }],
  },
)

export type ConsumerOffersBasketItem = Static<typeof ConsumerOffersBasketItemSchema>

export const ConsumerOffersBasketSchema = Type.Object(
  {
    basketItems: Type.Optional(
      Type.Union([
        Type.Array(ConsumerOffersBasketItemSchema, {
          description: 'The collection of the basket items.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ConsumerOffersBasket', additionalProperties: false },
)

export type ConsumerOffersBasket = Static<typeof ConsumerOffersBasketSchema>

export const ConsumerOffersNotificationsRequestSchema = Type.Object(
  {
    applicableDateTimeUtc: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "Overrides the current time for determining whether offers are active.\nEnables offers to be returned that have become\ninactive after the order was added to a consumer's basket.",
          examples: ['2021-01-20T19:35:13.643Z'],
        }),
        Type.Null(),
      ]),
    ),
    restaurantIds: Type.Array(Type.String(), {
      minItems: 11,
      maxItems: 150,
      description:
        'The identifiers of the restaurants. Allows offers to be returned for many restaurants.',
    }),
  },
  {
    ref: 'ConsumerOffersNotificationsRequest',
    additionalProperties: false,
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
  },
)

export type ConsumerOffersNotificationsRequest = Static<
  typeof ConsumerOffersNotificationsRequestSchema
>

export const ConsumerOffersNotificationsResponseSchema = Type.Object(
  {
    offerNotifications: Type.Optional(
      Type.Array(ConsumerOfferNotificationSchema, {
        description:
          'Provide consumer offer notifications for given restaurants, containing offer description but not exact details like discount etc.',
      }),
    ),
  },
  {
    ref: 'ConsumerOffersNotificationsResponse',
    description: 'Holder of Consumer Offer Notifications',
  },
)

export type ConsumerOffersNotificationsResponse = Static<
  typeof ConsumerOffersNotificationsResponseSchema
>

export const ConsumerOffersRequestSchema = Type.Object(
  {
    applicableDateTimeUtc: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Overrides the current time for determining whether offers are active.\nEnables offers to be returned that for the time in future (e.g. Pre-order)',
        examples: ['2021-01-20T19:35:13.643Z'],
      }),
    ),
    consumerId: Type.Optional(
      Type.Union([Type.String({ description: 'Global Consumer Id' }), Type.Null()]),
    ),
    consumerOffersBasket: ConsumerOffersBasketSchema,
    restaurantId: Type.String({ minLength: 1, description: 'The identifier of the restaurant.' }),
  },
  {
    ref: 'ConsumerOffersRequest',
    additionalProperties: false,
    examples: [
      {
        applicableDateTimeUtc: '2020-04-20T16:20:00.000Z',
        consumerOffersBasket: { basketItems: [{ productId: 'BRGR123', quantity: 1 }] },
        restaurantId: 'asd12345',
      },
    ],
  },
)

export type ConsumerOffersRequest = Static<typeof ConsumerOffersRequestSchema>

export const ConsumerOffersResponseSchema = Type.Object(
  {
    offers: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([
            ConsumerOfferFreeItemSchema,
            Type.Object({ offerType: Type.Literal('FreeItem') }),
          ]),
          Type.Intersect([
            ConsumerOfferPercentSchema,
            Type.Object({ offerType: Type.Literal('Percent') }),
          ]),
          Type.Intersect([
            ConsumerOfferStampCardSchema,
            Type.Object({ offerType: Type.Literal('StampCard') }),
          ]),
          Type.Intersect([
            ConsumerOfferBogofSchema,
            Type.Object({ offerType: Type.Literal('Bogof') }),
          ]),
        ]),
        {
          description:
            'Provide applicable consumer offers based on provided `restaurantId` and basket content.',
        },
      ),
    ),
  },
  {
    ref: 'ConsumerOffersResponse',
    description: 'Holder of consumer offers',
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
  },
)

export type ConsumerOffersResponse = Static<typeof ConsumerOffersResponseSchema>

export const ConsumerOrderGeopositionSchema = Type.Object(
  {
    latitude: Type.Optional(Type.Number({ description: 'The latitude.' })),
    longitude: Type.Optional(Type.Number({ description: 'The longitude.' })),
  },
  { ref: 'ConsumerOrderGeoposition', description: 'A geoposition.' },
)

export type ConsumerOrderGeoposition = Static<typeof ConsumerOrderGeopositionSchema>

export const ConsumerOrderAddressSchema = Type.Object(
  {
    addressLines: Type.Optional(
      Type.Array(Type.String(), { description: 'The lines of the address.' }),
    ),
    city: Type.Optional(Type.String({ description: 'The city or town.' })),
    countryCode: Type.Optional(
      Type.String({ description: 'The ISO 3166-1 alpha-2 country code.' }),
    ),
    locality: Type.Optional(
      Type.String({ description: 'The locality, such as a district or suburb, if any.' }),
    ),
    location: Type.Optional(ConsumerOrderGeopositionSchema),
    postalCode: Type.Optional(Type.String({ description: 'The postal code.' })),
    region: Type.Optional(
      Type.String({ description: 'The region, such as a county, province or state.' }),
    ),
  },
  { ref: 'ConsumerOrderAddress', description: 'A postal address.' },
)

export type ConsumerOrderAddress = Static<typeof ConsumerOrderAddressSchema>

export const ConsumerOrderApplicationInfoSchema = Type.Object(
  {
    clientIdentifier: Type.Optional(
      Type.String({
        description:
          'The client identifier associated with the order, if any, such as a device Id or IP address.',
      }),
    ),
    feature: Type.Optional(
      Type.String({ description: 'The name of the Just Eat feature that placed the order.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the application that placed the order.' }),
    ),
    userAgent: Type.Optional(
      Type.String({ description: 'The User Agent of the client that placed the order.' }),
    ),
    version: Type.Optional(
      Type.String({ description: 'The version of the application that placed the order.' }),
    ),
  },
  {
    ref: 'ConsumerOrderApplicationInfo',
    description: 'Information about an application used to place an order.',
  },
)

export type ConsumerOrderApplicationInfo = Static<typeof ConsumerOrderApplicationInfoSchema>

export const ConsumerOrderBulkDiscountSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'The amount of the bulk discount.' })),
    name: Type.Optional(Type.String({ description: 'The name of the bulk discount.' })),
    productTypeId: Type.Optional(
      Type.String({ description: 'The Id of the product type the discount applies to.' }),
    ),
  },
  { ref: 'ConsumerOrderBulkDiscount', description: 'A bulk discount.' },
)

export type ConsumerOrderBulkDiscount = Static<typeof ConsumerOrderBulkDiscountSchema>

export const ConsumerOrderDiscountSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'The amount of the discount.' })),
    name: Type.Optional(Type.String({ description: 'The name of the discount.' })),
  },
  { ref: 'ConsumerOrderDiscount', description: 'A discount.' },
)

export type ConsumerOrderDiscount = Static<typeof ConsumerOrderDiscountSchema>

export const ConsumerOrderMealAccessorySchema = Type.Object(
  {
    accessoryId: Type.Optional(Type.String({ description: 'The accessory Id.' })),
    name: Type.Optional(Type.String({ description: 'The name of the accessory.' })),
    quantity: Type.Optional(Type.Integer({ description: 'The quantity of the accessory.' })),
    unitPrice: Type.Optional(Type.Number({ description: 'The unit price of the accessory.' })),
  },
  { ref: 'ConsumerOrderMealAccessory', description: 'An accessory for a meal.' },
)

export type ConsumerOrderMealAccessory = Static<typeof ConsumerOrderMealAccessorySchema>

export const ConsumerOrderMealPartSchema = Type.Object(
  {
    groupId: Type.Optional(Type.String({ description: 'The group Id.' })),
    mealPartId: Type.Optional(Type.String({ description: 'The meal part Id.' })),
    name: Type.Optional(Type.String({ description: 'The name of the meal part.' })),
    optionalAccessories: Type.Optional(
      Type.Array(ConsumerOrderMealAccessorySchema, {
        description: 'The optional meal part accessories, if any.',
      }),
    ),
    requiredAccessories: Type.Optional(
      Type.Array(ConsumerOrderMealAccessorySchema, {
        description: 'The required meal part accessories, if any.',
      }),
    ),
    synonym: Type.Optional(Type.String({ description: 'The synonym of the meal part.' })),
  },
  { ref: 'ConsumerOrderMealPart', description: 'A part of a meal.' },
)

export type ConsumerOrderMealPart = Static<typeof ConsumerOrderMealPartSchema>

export const ConsumerOrderBasketItemSchema = Type.Object(
  {
    bulkDiscounts: Type.Optional(
      Type.Array(ConsumerOrderBulkDiscountSchema, { description: 'The bulk discounts, if any.' }),
    ),
    combinedPrice: Type.Optional(
      Type.Number({
        description: 'The combined price for the item, including any accessories and/or discounts.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description for the item.' })),
    discounts: Type.Optional(
      Type.Array(ConsumerOrderDiscountSchema, { description: 'The discounts, if any.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the item.' })),
    optionalAccessories: Type.Optional(
      Type.Array(ConsumerOrderMealAccessorySchema, {
        description: 'The optional meal part accessories, if any.',
      }),
    ),
    parts: Type.Optional(
      Type.Array(ConsumerOrderMealPartSchema, { description: 'The parts of the meal, if any.' }),
    ),
    productId: Type.Optional(Type.String({ description: 'The product Id.' })),
    requiredAccessories: Type.Optional(
      Type.Array(ConsumerOrderMealAccessorySchema, {
        description: 'The required meal part accessories, if any.',
      }),
    ),
    synonym: Type.Optional(Type.String({ description: 'The synonym of the item.' })),
    unitPrice: Type.Optional(Type.Number({ description: 'The unit price for the item.' })),
  },
  { ref: 'ConsumerOrderBasketItem', description: 'An item in a basket.' },
)

export type ConsumerOrderBasketItem = Static<typeof ConsumerOrderBasketItemSchema>

export const ConsumerOrderOfferSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The offer Id.' })),
    offerAmount: Type.Optional(Type.Number({ description: 'The value of the offer.' })),
    offerType: Type.Optional(Type.String({ description: 'The type of the offer.' })),
    qualifyingValue: Type.Optional(
      Type.Number({ description: 'The qualifying value for the offer.' }),
    ),
  },
  { ref: 'ConsumerOrderOffer', description: 'An offer applied to a basket.' },
)

export type ConsumerOrderOffer = Static<typeof ConsumerOrderOfferSchema>

export const ConsumerOrderBasketSummaryItemSchema = Type.Cyclic(
  {
    ConsumerOrderBasketSummaryItemSchema: Type.Object(
      {
        accessories: Type.Optional(
          Type.Array(ConsumerOrderMealAccessorySchema, {
            description: 'The accessories in the basket summary item.',
          }),
        ),
        id: Type.Optional(
          Type.String({ description: 'The Id of the item, such as a product Id or meal part Id.' }),
        ),
        items: Type.Optional(
          Type.Array(Type.Ref('ConsumerOrderBasketSummaryItemSchema'), {
            description: 'The items in the basket summary item.',
          }),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the item.' })),
        price: Type.Optional(
          Type.Number({ description: 'The price of the item for the associated quantity.' }),
        ),
        quantity: Type.Optional(Type.Integer({ description: 'The quantity of the item.' })),
        synonym: Type.Optional(Type.String({ description: 'The synonym of the item.' })),
        unitPrice: Type.Optional(Type.Number({ description: 'The unit price of the item.' })),
      },
      { description: 'A summarised item in a basket.' },
    ),
  },
  'ConsumerOrderBasketSummaryItemSchema',
  { ref: 'ConsumerOrderBasketSummaryItem' },
)

export type ConsumerOrderBasketSummaryItem = Static<typeof ConsumerOrderBasketSummaryItemSchema>

export const ConsumerOrderBasketSummarySchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(ConsumerOrderBasketSummaryItemSchema, {
        description: 'The items in the basket summary.',
      }),
    ),
  },
  {
    ref: 'ConsumerOrderBasketSummary',
    description: 'A summary of the items in the basket for an order.',
  },
)

export type ConsumerOrderBasketSummary = Static<typeof ConsumerOrderBasketSummarySchema>

export const ConsumerOrderTipItemSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'The cash value of the tip.' })),
    name: Type.Optional(Type.String({ description: 'The name of the type of the tip.' })),
    value: Type.Optional(
      Type.Number({
        description: 'The value of the tip relative to its type, such as the percentage.',
      }),
    ),
  },
  { ref: 'ConsumerOrderTipItem', description: 'A tip.' },
)

export type ConsumerOrderTipItem = Static<typeof ConsumerOrderTipItemSchema>

export const ConsumerOrderBasketInfoSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The ISO-4217 currency code associated with the basket.' }),
    ),
    discounts: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description: 'The discounts applied to the basket, if any.',
      }),
    ),
    fees: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description: 'The fees applied to the basket, if any.',
      }),
    ),
    items: Type.Optional(
      Type.Array(ConsumerOrderBasketItemSchema, { description: 'The items in the basket.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Arbitrary metadata about the basket.',
      }),
    ),
    offers: Type.Optional(
      Type.Array(ConsumerOrderOfferSchema, {
        description: 'The offer discounts applied to the basket.',
      }),
    ),
    subtotal: Type.Optional(
      Type.Number({ description: 'The subtotal for the basket before any discounts or fees.' }),
    ),
    summary: Type.Optional(ConsumerOrderBasketSummarySchema),
    tips: Type.Optional(
      Type.Record(Type.String(), ConsumerOrderTipItemSchema, {
        description: 'The tips associated with the basket.',
      }),
    ),
    total: Type.Optional(Type.Number({ description: 'The total value of the basket.' })),
  },
  {
    ref: 'ConsumerOrderBasketInfo',
    description: 'Information about the items in the basket for an order.',
  },
)

export type ConsumerOrderBasketInfo = Static<typeof ConsumerOrderBasketInfoSchema>

export const ConsumerOrderConsumerInfoSchema = Type.Object(
  {
    contactNumber: Type.Optional(Type.String({ description: "The consumer's contact number." })),
    deliveryAddress: Type.Optional(ConsumerOrderAddressSchema),
    email: Type.Optional(Type.String({ description: "The consumer's email address." })),
    id: Type.Optional(Type.String({ description: 'The consumer Id.' })),
    name: Type.Optional(Type.String({ description: "The consumer's name." })),
    timeZone: Type.Optional(
      Type.String({ description: 'The IANA time zone Id the consumer is located in.' }),
    ),
  },
  { ref: 'ConsumerOrderConsumerInfo', description: 'Information about a consumer.' },
)

export type ConsumerOrderConsumerInfo = Static<typeof ConsumerOrderConsumerInfoSchema>

export const ConsumerOrderConsumerReviewSchema = Type.Object(
  {
    comments: Type.Optional(
      Type.String({ description: 'Any comments left by the consumer in the review.' }),
    ),
    scores: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description: 'The scores given for the scored attributes of the review by the consumer.',
      }),
    ),
  },
  { ref: 'ConsumerOrderConsumerReview', description: "A consumer's review of an order." },
)

export type ConsumerOrderConsumerReview = Static<typeof ConsumerOrderConsumerReviewSchema>

export const ConsumerOrderCuisineInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The Id of the cuisine.' })),
    name: Type.Optional(Type.String({ description: 'The name of the cuisine.' })),
    rank: Type.Optional(Type.Integer({ description: 'The ranking for the cuisine.' })),
  },
  { ref: 'ConsumerOrderCuisineInfo', description: 'Information about a restaurant cuisine.' },
)

export type ConsumerOrderCuisineInfo = Static<typeof ConsumerOrderCuisineInfoSchema>

export const ConsumerOrderDateTimeRangeSchema = Type.Object(
  {
    end: Type.Optional(Type.String({ format: 'date-time', description: 'The end of the range.' })),
    start: Type.Optional(
      Type.String({ format: 'date-time', description: 'The start of the range.' }),
    ),
  },
  { ref: 'ConsumerOrderDateTimeRange', description: 'A range of date and time values.' },
)

export type ConsumerOrderDateTimeRange = Static<typeof ConsumerOrderDateTimeRangeSchema>

export const ConsumerOrderLinkSchema = Type.Object(
  {
    href: Type.Optional(Type.String({ description: 'The URL of the link.' })),
    templated: Type.Optional(
      Type.Boolean({ description: 'A value indicating whether the URL is templated.' }),
    ),
  },
  { ref: 'ConsumerOrderLink', description: 'A link to an API resource.' },
)

export type ConsumerOrderLink = Static<typeof ConsumerOrderLinkSchema>

export const ConsumerOrderErrorResponseSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Record(Type.String(), ConsumerOrderLinkSchema, {
        description: 'The links information, if any.',
      }),
    ),
    detail: Type.Optional(Type.Object({}, { description: 'The optional error detail.' })),
    errorCode: Type.Optional(Type.String({ description: 'The API error code, if any.' })),
    errorId: Type.Optional(Type.String({ description: 'The error Id.' })),
    fingerprint: Type.Optional(
      Type.String({ description: 'The error fingerprint, if available.' }),
    ),
    message: Type.Optional(Type.String({ description: 'The error message.' })),
    requestId: Type.Optional(Type.String({ description: 'The request Id, if available.' })),
    statusCode: Type.Optional(Type.Integer({ description: 'The HTTP status code.' })),
    timestamp: Type.Optional(
      Type.String({ format: 'date-time', description: 'The timestamp of the error.' }),
    ),
    version: Type.Optional(
      Type.String({ description: 'The version of the API that generated the error.' }),
    ),
  },
  { ref: 'ConsumerOrderErrorResponse', description: 'An error response.' },
)

export type ConsumerOrderErrorResponse = Static<typeof ConsumerOrderErrorResponseSchema>

export const ConsumerOrderImageSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The optional height of the image, in pixels.' }),
        Type.Null(),
      ]),
    ),
    imageType: Type.Optional(
      Type.String({ description: 'The type of the image, such as a logo.' }),
    ),
    uri: Type.Optional(Type.String({ description: 'The URI of the image.' })),
    width: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The optional width of the image, in pixels.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ConsumerOrderImage', description: 'An image.' },
)

export type ConsumerOrderImage = Static<typeof ConsumerOrderImageSchema>

export const ConsumerOrderOrderInfoSchema = Type.Object(
  {
    canReorder: Type.Optional(
      Type.Boolean({ description: 'A value indicating whether the order can be re-ordered.' }),
    ),
    createdAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date and time the order was created.' }),
    ),
    isAsap: Type.Optional(
      Type.Boolean({
        description:
          'A value indicating whether the order should be fulfilled as soon as possible.',
      }),
    ),
    isForDelivery: Type.Optional(
      Type.Boolean({ description: 'A value indicating whether the order is for delivery.' }),
    ),
    notes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Any notes associated with the order given by the consumer.',
      }),
    ),
  },
  { ref: 'ConsumerOrderOrderInfo', description: 'Additional information about an order.' },
)

export type ConsumerOrderOrderInfo = Static<typeof ConsumerOrderOrderInfoSchema>

export const ConsumerOrderPaymentItemSchema = Type.Object(
  {
    cardType: Type.Optional(Type.String({ description: 'The card type, such as VISA, if used.' })),
    deferredFee: Type.Optional(Type.Number({ description: 'The deferred fee value, if any.' })),
    fee: Type.Optional(Type.Number({ description: 'The payment fee, if any.' })),
    lastCardDigits: Type.Optional(
      Type.String({ description: 'The last digits of a payment card, if used.' }),
    ),
    paymentMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('None'),
          Type.Literal('Cash'),
          Type.Literal('Card'),
          Type.Literal('AccountCredit'),
          Type.Literal('Voucher'),
          Type.Literal('PayPal'),
          Type.Literal('Interac'),
          Type.Literal('ApplePay'),
        ],
        { description: 'The payment method, such as cash or card.' },
      ),
    ),
    pspName: Type.Optional(
      Type.String({ description: 'The name of the Payment Service Provider, if any.' }),
    ),
    transactionReference: Type.Optional(
      Type.String({ description: 'The transaction reference, if any.' }),
    ),
    value: Type.Optional(Type.Number({ description: 'The payment value.' })),
    voucherCode: Type.Optional(Type.String({ description: 'The voucher code used, if any.' })),
  },
  { ref: 'ConsumerOrderPaymentItem', description: 'An individual payment.' },
)

export type ConsumerOrderPaymentItem = Static<typeof ConsumerOrderPaymentItemSchema>

export const ConsumerOrderTaxItemSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the tax.' })),
    rate: Type.Optional(Type.Number({ description: 'The tax rate.' })),
    value: Type.Optional(Type.Number({ description: 'The value of the tax due.' })),
  },
  { ref: 'ConsumerOrderTaxItem', description: 'A tax item.' },
)

export type ConsumerOrderTaxItem = Static<typeof ConsumerOrderTaxItemSchema>

export const ConsumerOrderTotalsSchema = Type.Object(
  {
    accountCredits: Type.Optional(
      Type.Number({ description: 'The total amount of account credit(s) applied to the order.' }),
    ),
    complimentary: Type.Optional(
      Type.Number({
        description: 'The total amount of promotional credit(s) applied to the order.',
      }),
    ),
    discounts: Type.Optional(
      Type.Number({ description: 'The total amount of discount(s) applied to the order.' }),
    ),
    fees: Type.Optional(
      Type.Number({ description: 'The total amount of fees applied to the order.' }),
    ),
    subtotal: Type.Optional(Type.Number({ description: 'The subtotal for the order.' })),
    taxes: Type.Optional(
      Type.Number({ description: 'The total amount of taxes applied to the order.' }),
    ),
    tips: Type.Optional(
      Type.Number({ description: 'The total amount of tips applied to the order.' }),
    ),
    totalPaid: Type.Optional(
      Type.Number({
        description:
          'The total paid for the order, after taking into account credit, vouchers etc.',
      }),
    ),
    totalToPay: Type.Optional(Type.Number({ description: 'The total to pay for the order.' })),
    vouchers: Type.Optional(
      Type.Number({ description: 'The total amount of any voucher(s) applied to the order.' }),
    ),
  },
  { ref: 'ConsumerOrderTotals', description: 'A class containing payment totals.' },
)

export type ConsumerOrderTotals = Static<typeof ConsumerOrderTotalsSchema>

export const ConsumerOrderPaymentInfoSchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The ISO-4217 currency code associated with the payment.' }),
    ),
    fees: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description: 'The amount of fees applied to the order.',
      }),
    ),
    paidAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time the order was paid for, if known.',
        }),
        Type.Null(),
      ]),
    ),
    payments: Type.Optional(
      Type.Array(ConsumerOrderPaymentItemSchema, { description: 'The individual payment(s).' }),
    ),
    taxes: Type.Optional(
      Type.Record(Type.String(), ConsumerOrderTaxItemSchema, {
        description: 'The taxes applied to the order.',
      }),
    ),
    totals: Type.Optional(ConsumerOrderTotalsSchema),
  },
  { ref: 'ConsumerOrderPaymentInfo', description: 'Information about a payment.' },
)

export type ConsumerOrderPaymentInfo = Static<typeof ConsumerOrderPaymentInfoSchema>

export const ConsumerOrderRestaurantCapabilitySchema = Type.Object(
  {
    isCapable: Type.Optional(
      Type.Boolean({
        description:
          'A value indicating whether the restaurant is capable of fulfilling the capability.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Arbitrary metadata about the capability.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the capability.' })),
  },
  { ref: 'ConsumerOrderRestaurantCapability', description: 'A capability of a restaurant.' },
)

export type ConsumerOrderRestaurantCapability = Static<
  typeof ConsumerOrderRestaurantCapabilitySchema
>

export const ConsumerOrderRestaurantInfoSchema = Type.Object(
  {
    capabilities: Type.Optional(
      Type.Record(Type.String(), ConsumerOrderRestaurantCapabilitySchema, {
        description: 'The capabilities of the restaurant.',
      }),
    ),
    contactNumber: Type.Optional(
      Type.String({ description: 'The contact telephone number for the restaurant.' }),
    ),
    cuisines: Type.Optional(
      Type.Array(ConsumerOrderCuisineInfoSchema, {
        description: 'The cuisines associated with the restaurant.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the restaurant.' })),
    id: Type.Optional(Type.String({ description: 'The Id of the restaurant.' })),
    images: Type.Optional(
      Type.Record(Type.String(), ConsumerOrderImageSchema, {
        description: 'The images associated with the restaurant.',
      }),
    ),
    isClosed: Type.Optional(
      Type.Boolean({
        description: 'A value indicating whether the restaurant is currently closed.',
      }),
    ),
    isOffline: Type.Optional(
      Type.Boolean({
        description: 'A value indicating whether the restaurant is currently offline.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Arbitrary metadata about the restaurant.',
      }),
    ),
    nextClosesAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time the restaurant next closes, if open.',
        }),
        Type.Null(),
      ]),
    ),
    nextOpensAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time the restaurant next opens, if closed.',
        }),
        Type.Null(),
      ]),
    ),
    postalAddress: Type.Optional(ConsumerOrderAddressSchema),
    seoName: Type.Optional(Type.String({ description: 'The SEO name of the restaurant.' })),
    timeZone: Type.Optional(
      Type.String({ description: 'IANA time zone Id the restaurant is located in.' }),
    ),
  },
  { ref: 'ConsumerOrderRestaurantInfo', description: 'Information about a restaurant.' },
)

export type ConsumerOrderRestaurantInfo = Static<typeof ConsumerOrderRestaurantInfoSchema>

export const ConsumerOrderReviewInfoSchema = Type.Object(
  {
    averageScore: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The average score for the attributes of the review.' }),
        Type.Null(),
      ]),
    ),
    canReview: Type.Optional(
      Type.Boolean({ description: 'A value indicating whether the order can be reviewed.' }),
    ),
    comments: Type.Optional(
      Type.String({ description: 'Any comments left by the consumer in the review.' }),
    ),
    isReviewed: Type.Optional(
      Type.Boolean({ description: 'A value indicating whether the order has been reviewed.' }),
    ),
    maximumScore: Type.Optional(
      Type.Number({
        description: 'The maximum score that can be given to an attribute of the review.',
      }),
    ),
    ratingCode: Type.Optional(Type.String({ description: 'The rating code for the review.' })),
    scores: Type.Optional(
      Type.Record(Type.String(), Type.Number(), {
        description: 'The scores given for the scored attributes of the review.',
      }),
    ),
  },
  { ref: 'ConsumerOrderReviewInfo', description: 'Information about the review for an order.' },
)

export type ConsumerOrderReviewInfo = Static<typeof ConsumerOrderReviewInfoSchema>

export const ConsumerOrderStatusHistoryItemSchema = Type.Object(
  {
    confidence: Type.Optional(Type.String({ description: 'The confidence level of the status.' })),
    dueDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The due date at the date and time associated with the timestamp, if any.',
        }),
        Type.Null(),
      ]),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          "The reason for the order's status, if known.\nIf your client does not understand this reason, assume that it has no value.",
      }),
    ),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp associated with this order status.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'The order status at the date and time associated with the timestamp.',
      }),
    ),
  },
  {
    ref: 'ConsumerOrderStatusHistoryItem',
    description: 'Information about the status of an order at a specific point in time.',
  },
)

export type ConsumerOrderStatusHistoryItem = Static<typeof ConsumerOrderStatusHistoryItemSchema>

export const ConsumerOrderStatusNotificationsInfoSchema = Type.Object(
  {
    channelKey: Type.Optional(
      Type.String({ description: 'The key for the status updates notification channel, if any.' }),
    ),
    channelName: Type.Optional(
      Type.String({ description: 'The name of the status updates notification channel.' }),
    ),
    providerName: Type.Optional(
      Type.String({
        description: 'The name of the status updates notification provider, such as PubNub.',
      }),
    ),
  },
  {
    ref: 'ConsumerOrderStatusNotificationsInfo',
    description: 'Status updates notification information for an order.',
  },
)

export type ConsumerOrderStatusNotificationsInfo = Static<
  typeof ConsumerOrderStatusNotificationsInfoSchema
>

export const ConsumerOrderTrackingInfoSchema = Type.Object(
  {
    channelKey: Type.Optional(
      Type.String({ description: 'The key for the tracking channel, if any.' }),
    ),
    channelName: Type.Optional(Type.String({ description: 'The name of the tracking channel.' })),
    providerName: Type.Optional(
      Type.String({ description: 'The name of the tracking provider, such as PubNub.' }),
    ),
  },
  { ref: 'ConsumerOrderTrackingInfo', description: 'Tracking information for an order.' },
)

export type ConsumerOrderTrackingInfo = Static<typeof ConsumerOrderTrackingInfoSchema>

export const ConsumerOrderUpcomingStatusItemSchema = Type.Object(
  {
    sortOrder: Type.Optional(
      Type.Integer({ description: 'The sort order of the upcoming status.' }),
    ),
    value: Type.Optional(Type.String({ description: 'The upcoming status for the order.' })),
  },
  {
    ref: 'ConsumerOrderUpcomingStatusItem',
    description: 'Information about an upcoming status an order is expected to reach.',
  },
)

export type ConsumerOrderUpcomingStatusItem = Static<typeof ConsumerOrderUpcomingStatusItemSchema>

export const ConsumerOrderStatusInfoSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.String({ description: "The confidence level of the order's status." }),
    ),
    currentDueDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The current due date of the order, if any.',
        }),
        Type.Null(),
      ]),
    ),
    delay: Type.Optional(Type.String({ description: 'How delayed the order is.' })),
    estimatedCompletion: Type.Optional(ConsumerOrderDateTimeRangeSchema),
    expectPreorderNotificationAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time the restaurant is expected to accept a preorder, if any.',
        }),
        Type.Null(),
      ]),
    ),
    finishedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time the order was finished, if completed successfully.',
        }),
        Type.Null(),
      ]),
    ),
    history: Type.Optional(
      Type.Array(ConsumerOrderStatusHistoryItemSchema, {
        description: "The history of the order's statuses, if available.",
      }),
    ),
    initialDueDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The initial due date of the order, if any.',
        }),
        Type.Null(),
      ]),
    ),
    isActive: Type.Optional(
      Type.Boolean({
        description: 'A value indicating whether the status of the order may change further.',
      }),
    ),
    isDelayed: Type.Optional(
      Type.Boolean({ description: 'A value indicating whether the order is delayed.' }),
    ),
    isDueDateDynamic: Type.Optional(
      Type.Boolean({
        description:
          'A value indicating whether the current due date was determined\ndynamically, for example from the current location of a delivery driver.',
      }),
    ),
    isRecent: Type.Optional(
      Type.Boolean({ description: 'A value indicating whether the order is a recent order.' }),
    ),
    notifications: Type.Optional(ConsumerOrderStatusNotificationsInfoSchema),
    statusReason: Type.Optional(
      Type.String({
        description:
          'The reason for the status of the order, if known.\nIf your client does not understand this status reason, assume that it has no value.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({ description: 'IANA time zone Id associated with the order.' }),
    ),
    tracking: Type.Optional(ConsumerOrderTrackingInfoSchema),
    upcoming: Type.Optional(
      Type.Array(ConsumerOrderUpcomingStatusItemSchema, {
        description: 'The expected upcoming order statuses for the order, if known.',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'The current status of the order.' })),
  },
  { ref: 'ConsumerOrderStatusInfo', description: 'Information about the status of an order.' },
)

export type ConsumerOrderStatusInfo = Static<typeof ConsumerOrderStatusInfoSchema>

export const ConsumerOrderOrderSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Record(Type.String(), ConsumerOrderLinkSchema, {
        description: 'The links information, if any.',
      }),
    ),
    application: Type.Optional(ConsumerOrderApplicationInfoSchema),
    basket: Type.Optional(ConsumerOrderBasketInfoSchema),
    consumer: Type.Optional(ConsumerOrderConsumerInfoSchema),
    friendlyId: Type.Optional(Type.String({ description: 'The friendly order Id.' })),
    id: Type.Optional(Type.String({ description: 'The Id of the order.' })),
    information: Type.Optional(ConsumerOrderOrderInfoSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Arbitrary metadata about the order.',
      }),
    ),
    payment: Type.Optional(ConsumerOrderPaymentInfoSchema),
    restaurant: Type.Optional(ConsumerOrderRestaurantInfoSchema),
    review: Type.Optional(ConsumerOrderReviewInfoSchema),
    status: Type.Optional(ConsumerOrderStatusInfoSchema),
    tenant: Type.Optional(Type.String({ description: 'The tenant associated with the order.' })),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      }),
    ),
  },
  { ref: 'ConsumerOrderOrder', description: 'An order.' },
)

export type ConsumerOrderOrder = Static<typeof ConsumerOrderOrderSchema>

export const ConsumerOrderPaginationInfoSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'The current number of results.' })),
    links: Type.Optional(
      Type.Record(Type.String(), ConsumerOrderLinkSchema, { description: 'The pagination links.' }),
    ),
    token: Type.Optional(
      Type.String({ description: 'The pagination token for the next page of results, if any.' }),
    ),
    total: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The total number of results, if known.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ConsumerOrderPaginationInfo', description: 'Pagination information for a request.' },
)

export type ConsumerOrderPaginationInfo = Static<typeof ConsumerOrderPaginationInfoSchema>

export const ConsumerOrderOrderHistorySchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Record(Type.String(), ConsumerOrderLinkSchema, {
        description: 'The links information, if any.',
      }),
    ),
    _pagination: Type.Optional(ConsumerOrderPaginationInfoSchema),
    consumerId: Type.Optional(Type.String({ description: 'The Id of the consumer.' })),
    orders: Type.Optional(
      Type.Array(ConsumerOrderOrderSchema, { description: "The consumer's orders." }),
    ),
    tenant: Type.Optional(Type.String({ description: 'The tenant associated with the consumer.' })),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      }),
    ),
  },
  { ref: 'ConsumerOrderOrderHistory', description: 'The order history of a consumer.' },
)

export type ConsumerOrderOrderHistory = Static<typeof ConsumerOrderOrderHistorySchema>

export const ConsumerOrderOrderStatusSchema = Type.Object(
  {
    consumerId: Type.Optional(
      Type.String({ description: 'The Id of consumer associated with the order.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The Id of the order.' })),
    isForDelivery: Type.Optional(
      Type.Boolean({ description: 'A value indicating whether the order is for delivery.' }),
    ),
    restaurantName: Type.Optional(
      Type.String({ description: 'The name of the restaurant associated with the order.' }),
    ),
    status: Type.Optional(ConsumerOrderStatusInfoSchema),
    tenant: Type.Optional(Type.String({ description: 'The tenant associated with the order.' })),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC timestamp of the date and time that the response was generated at.',
      }),
    ),
  },
  { ref: 'ConsumerOrderOrderStatus', description: 'The status of an order.' },
)

export type ConsumerOrderOrderStatus = Static<typeof ConsumerOrderOrderStatusSchema>

export const ConsumerOrderReorderResponseSchema = Type.Object(
  {
    basketId: Type.Optional(Type.String({ description: 'The basket Id.' })),
    menuId: Type.Optional(Type.String({ description: 'The menu Id.' })),
    restaurantId: Type.Optional(Type.String({ description: 'The restaurant Id.' })),
    restaurantSeoName: Type.Optional(Type.String({ description: 'The restaurant SEO name.' })),
    serviceType: Type.Optional(
      Type.String({ description: 'The service type, such as collection or delivery.' }),
    ),
    tenant: Type.Optional(Type.String({ description: 'The tenant.' })),
    unavailableProductIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The unavailable product Ids.' }),
    ),
  },
  {
    ref: 'ConsumerOrderReorderResponse',
    additionalProperties: false,
    description: 'A reorder response.',
  },
)

export type ConsumerOrderReorderResponse = Static<typeof ConsumerOrderReorderResponseSchema>

export const ConsumerOrdersPlacementLinkSchema = Type.Object(
  {
    href: Type.Optional(Type.String({ description: 'The URL of the link.' })),
    templated: Type.Optional(
      Type.Boolean({ description: 'A value indicating whether the URL is templated.' }),
    ),
  },
  {
    ref: 'ConsumerOrdersPlacementLink',
    additionalProperties: false,
    description: 'A link to an API resource.',
  },
)

export type ConsumerOrdersPlacementLink = Static<typeof ConsumerOrdersPlacementLinkSchema>

export const ConsumerOrdersPlacementErrorResponseSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Record(Type.String(), ConsumerOrdersPlacementLinkSchema, {
        description: 'The links information, if any.',
      }),
    ),
    detail: Type.Optional(
      Type.Union([Type.Any({ description: 'The optional error detail.' }), Type.Null()]),
    ),
    errorCode: Type.Optional(Type.String({ description: 'The API error code.' })),
    errorId: Type.Optional(Type.String({ description: 'The API error Id.' })),
    fingerprint: Type.Optional(
      Type.Union([
        Type.String({ description: 'The error fingerprint, if available.' }),
        Type.Null(),
      ]),
    ),
    message: Type.Optional(
      Type.Union([Type.String({ description: 'The error message.' }), Type.Null()]),
    ),
    requestId: Type.Optional(
      Type.Union([Type.String({ description: 'The request Id, if available.' }), Type.Null()]),
    ),
    statusCode: Type.Optional(Type.Integer({ description: 'The HTTP status code.' })),
    timestamp: Type.Optional(
      Type.String({ format: 'date-time', description: 'The timestamp of the error.' }),
    ),
    version: Type.Optional(
      Type.Union([
        Type.String({ description: 'The version of the API that generated the error.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ConsumerOrdersPlacementErrorResponse',
    additionalProperties: false,
    description: 'An error response.',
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
  },
)

export type ConsumerOrdersPlacementErrorResponse = Static<
  typeof ConsumerOrdersPlacementErrorResponseSchema
>

export const ConsumerOrdersPlacementReferralStateSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('ReferredByWeb')],
  { ref: 'ConsumerOrdersPlacementReferralState', description: 'Order referral source' },
)

export type ConsumerOrdersPlacementReferralState = Static<
  typeof ConsumerOrdersPlacementReferralStateSchema
>

export const ConsumerOrdersPlacementRequestV1Schema = Type.Object(
  {
    applicationId: Type.Integer({
      description: 'The Id of application that is placing the order.',
    }),
    applicationName: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of application that is placing the order.' }),
        Type.Null(),
      ]),
    ),
    applicationVersion: Type.String({
      description: 'The version of application that is placing the order.',
    }),
    basketId: Type.String({ description: 'The basket Id.' }),
    customerNotes: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
        }),
        Type.Null(),
      ]),
    ),
    deviceId: Type.String({
      description: 'The identifier/ip of the device that is placing the order.',
    }),
    deviceName: Type.String({ description: 'The name of the device that is placing the order.' }),
    referralState: Type.Optional(ConsumerOrdersPlacementReferralStateSchema),
    removedIngredientsEnabled: Type.Optional(
      Type.Boolean({
        description: 'A value indicating whether the basket contains removed ingredients.',
      }),
    ),
  },
  {
    ref: 'ConsumerOrdersPlacementRequestV1',
    additionalProperties: false,
    description: 'An object representing the request to place an order for a given basket Id.',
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
  },
)

export type ConsumerOrdersPlacementRequestV1 = Static<typeof ConsumerOrdersPlacementRequestV1Schema>

export const ConsumerOrdersPlacementRequestV2Schema = Type.Object(
  {
    basketId: Type.String({ description: 'The basket Id.' }),
    customerNotes: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'Dictionary of the customer notes to add to the order. The keys of the dictionary are the notes capabilities that the restaurant has.',
        }),
        Type.Null(),
      ]),
    ),
    referralState: Type.Optional(ConsumerOrdersPlacementReferralStateSchema),
  },
  {
    ref: 'ConsumerOrdersPlacementRequestV2',
    additionalProperties: false,
    description: 'An object representing the request to place an order for a given basket Id.',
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
  },
)

export type ConsumerOrdersPlacementRequestV2 = Static<typeof ConsumerOrdersPlacementRequestV2Schema>

export const ConsumerOrdersPlacementResponseSchema = Type.Object(
  {
    friendlyOrderId: Type.Optional(Type.String({ description: 'The friendly order Id.' })),
    orderId: Type.Optional(Type.String({ description: 'The id of the order.' })),
  },
  {
    ref: 'ConsumerOrdersPlacementResponse',
    additionalProperties: false,
    description: 'An order placement response.',
  },
)

export type ConsumerOrdersPlacementResponse = Static<typeof ConsumerOrdersPlacementResponseSchema>

export const ConsumerStatusSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
  { ref: 'ConsumerStatus', description: '' },
)

export type ConsumerStatus = Static<typeof ConsumerStatusSchema>

export const CourierFeedbackRequestSchema = Type.Object(
  {
    additionalComment: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 210,
          description: 'An additional free form comment accompanying the feedback',
        }),
        Type.Null(),
      ]),
    ),
    isPositiveFeedback: Type.Boolean({
      description: 'A flag to determine if the feedback is overall positive',
    }),
    reasons: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of reasons describing the feedback' }),
    ),
  },
  {
    ref: 'CourierFeedbackRequest',
    examples: [
      {
        additionalComment: 'Went above and beyond',
        isPositiveFeedback: true,
        reasons: ['had thermal bag', 'friendly'],
      },
    ],
  },
)

export type CourierFeedbackRequest = Static<typeof CourierFeedbackRequestSchema>

export const CourierStatusSchema = Type.Union(
  [
    Type.Literal('ONBOARDING'),
    Type.Literal('STALLED'),
    Type.Literal('SURPLUS'),
    Type.Literal('ACTIVE'),
    Type.Literal('INACTIVE'),
    Type.Literal('RELIABILITY_ISSUES'),
    Type.Literal('VEHICLE_ISSUES'),
    Type.Literal('INCIDENT_ISSUES'),
    Type.Literal('OTHER_ACCOUNT_ISSUES'),
    Type.Literal('EXPIRED_DOCUMENTS'),
    Type.Literal('REJECTED'),
    Type.Literal('WITHDRAWN'),
    Type.Literal('BANNED'),
    Type.Literal('LEFT_NETWORK'),
  ],
  {
    ref: 'CourierStatus',
    description:
      'The courier application status. A courier could have one of these status associated with their application, here is a brief example of each status. <p>`ON-BOARDING` - Courier is actively trying to be on-boarded and will progress through the courier on-boarding program</p><p>`STALLED` - Courier has not proceeded with a step inside the courier on-boarding program for 14 days and will not to proceed further</p><p>`SURPLUS` - Zone has been closed for On-boarding; courier cannot proceed until zone on-boarding re-opens</p><p>`ACTIVE` - Courier has interacted with the app within the last two weeks and will be automatically scheduled based on their availability, receive notifications and may complete orders</p><p>`INACTIVE` - Courier has not interacted with the app for at least two weeks, and will not be scheduled for shifts. May interact with the app to convert their status to active, and be eligible for shifts and deliveries</p><p>`RELIABILITY_ISSUES` - No longer in use, historically account was suspended due to frequent flakes or rejected orders</p><p>`VEHICLE_ISSUES` - Account suspended due to reported vehicle problems, but may reactivate by contacting courier support</p><p>`INCIDENT_ISSUES` - Account suspended indefinitely due to significant concern (used exclusively by Incidents team)</p><p>`OTHER_ACCOUNT_ISSUES` - General account suspension, usually in connection with problems not categorised under regular courier status</p><p>`EXPIRED_DOCUMENTS` - General account suspension, typically for expired right to work documentation</p><p>`REJECTED` - Applicant did not meet minimum requirements for access to the network</p><p>`WITHDRAWN` - Applicant decided not to proceed with onboarding</p><p>`BANNED` - Courier’s access to the network was revoked following escalation</p><p>`LEFT_NETWORK` - Courier voluntarily left the network</p>',
  },
)

export type CourierStatus = Static<typeof CourierStatusSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('UNASSIGNED'),
    Type.Literal('ASSIGNED_PENDING_ACCEPTED'),
    Type.Literal('ASSIGNED'),
    Type.Literal('ACCEPTED'),
    Type.Literal('PARKING'),
    Type.Literal('ARRIVED'),
    Type.Literal('ENTERED'),
    Type.Literal('COMPLETED'),
  ],
  { ref: 'JobStatus', description: 'All possible job status during a delivery process.' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const OrderCancelledSchema = Type.Object(
  {
    cancellationTime: Type.Optional(
      Type.Number({
        description: 'Current timestamp for the cancelled order.',
        examples: [1593444834],
      }),
    ),
    collectJobStatus: Type.Optional(JobStatusSchema),
    courierId: Type.Optional(
      Type.String({
        description: 'Courier identifier for the cancelled order.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      }),
    ),
    deliveryId: Type.Optional(
      Type.String({
        description: 'Deliver identifier for the cancelled order.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      }),
    ),
    isAlcoholDelivery: Type.Optional(
      Type.Boolean({ description: 'The cancelled order contains alcoholic products when true.' }),
    ),
    isCashPayment: Type.Optional(
      Type.Boolean({ description: 'The cancelled order was cash payment when true.' }),
    ),
    orderNumber: Type.Optional(
      Type.String({ description: 'Order number for the cancelled order.', examples: ['10113445'] }),
    ),
    restaurantName: Type.Optional(
      Type.String({
        description: 'Restaurant name for the cancelled order.',
        examples: ['MacDonalds'],
      }),
    ),
  },
  {
    ref: 'OrderCancelled',
    description: 'The order cancelled object holds the details of a cancelled order.',
  },
)

export type OrderCancelled = Static<typeof OrderCancelledSchema>

export const DoNotUseStatusSchema = Type.Union(
  [
    Type.Literal('IN_USE'),
    Type.Literal('NOT_IN_USE'),
    Type.Literal('UNRESPONSIVE'),
    Type.Literal('PAUSE_ORDERS'),
    Type.Literal('CANCELLATION'),
  ],
  { ref: 'DoNotUseStatus', description: 'The usability status of a courier' },
)

export type DoNotUseStatus = Static<typeof DoNotUseStatusSchema>

export const SyncFlexStateTypeSchema = Type.Union(
  [Type.Literal('CODE_RED'), Type.Literal('OPEN'), Type.Literal('SEEKING'), Type.Literal('CLOSED')],
  {
    ref: 'SyncFlexStateType',
    description:
      '<p>The flex state type changes according to the exponential moving average and is used as a reference to bring more couriers to suffice the demand in a given delivery zone.</p> <p>If the flex state type is "Off", it means no shifts will be offered for the delivery zone.</p> <p>If the state is "CLOSED", only scheduled shifts will be allowed for the delivery zone.</p> <p>If the state is "SEEKING", the shift offers are going to be made across the courier network in order to suffice the current demand.</p> <p>If the state is "OPEN", it means demand is high and couriers from all over the courier network are allowed to create shifts for themselves to suffice the current demand.</p> <p>If the state is "CODE_RED", it means not only can everyone create shifts for themselves for the delivery zone but also couriers from other delivery zones might reallocate to help suffice the demand of that particular delivery zone.</p>',
  },
)

export type SyncFlexStateType = Static<typeof SyncFlexStateTypeSchema>

export const CourierZoneFlexStateSchema = Type.Object(
  {
    deliveryZoneId: Type.Optional(
      Type.String({
        description: 'Delivery zone identifier for flex state.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      }),
    ),
    deliveryZoneName: Type.Optional(
      Type.String({ description: 'Delivery zone name for flex state.', examples: ['Winnipeg SW'] }),
    ),
    flexAvailable: Type.Optional(
      Type.Boolean({ description: 'Flex states are enabled when true' }),
    ),
    flexStateType: Type.Optional(SyncFlexStateTypeSchema),
  },
  {
    ref: 'CourierZoneFlexState',
    description:
      'The courier zone flex state object, contains the flex state type and the flex availability status for a given delivery zone.',
  },
)

export type CourierZoneFlexState = Static<typeof CourierZoneFlexStateSchema>

export const FeesSchema = Type.Object(
  {
    bonuses: Type.Optional(
      Type.Array(BonusSummarySchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'List of bonuses that may be granted to the courier under specific situations.',
      }),
    ),
    deliveryFee: Type.Optional(
      Type.Number({ description: 'Delivery fee paid by the customer', examples: [500] }),
    ),
    driveScoreSubsidy: Type.Optional(
      Type.Number({ description: 'Drive score subsidy paid to courier', examples: [200] }),
    ),
    jobPay: Type.Optional(
      Type.Number({
        description:
          'Job pay is the sum of the pay components subsidy, drive score subsidy and delivery fee.',
        examples: [100],
      }),
    ),
    reimbursements: Type.Optional(
      Type.Number({
        description:
          'Reimbursements paid to courier. This might occur in the event of an order cancellation, order other refundable reasons.',
        examples: [100],
      }),
    ),
    subsidy: Type.Optional(
      Type.Number({ description: 'Skip subsidy paid to courier', examples: [90] }),
    ),
    tip: Type.Optional(
      Type.Number({
        description: 'Tip the courier might get from customers when an order is placed',
        examples: [180],
      }),
    ),
  },
  { ref: 'Fees', description: 'The calculated courier payment components.' },
)

export type Fees = Static<typeof FeesSchema>

export const JobTypeSchema = Type.Union([Type.Literal('COLLECT'), Type.Literal('DELIVER')], {
  ref: 'JobType',
  description:
    'The job type classifies the type of job assigned to the courier. When an order is placed by the customer, two jobs are created for the courier, a collect job and a deliver job, basically the courier have to complete both jobs, first the collect job, which is the one where the order is collected from the restaurant and the deliver job as the job of delivering the order to the customer.',
})

export type JobType = Static<typeof JobTypeSchema>

export const SyncPaymentTypeSchema = Type.Union([Type.Literal('PAID'), Type.Literal('UNPAID')], {
  ref: 'SyncPaymentType',
  description: 'The order payment status.',
})

export type SyncPaymentType = Static<typeof SyncPaymentTypeSchema>

export const JobDetailsSchema = Type.Object(
  {
    alcoholDelivery: Type.Optional(
      Type.Boolean({ description: 'The order contains alcoholic products when true.' }),
    ),
    amount: Type.Optional(
      Type.Number({
        description:
          "The courier's balance regarding the job. When cash orders happen usually the courier pays out of his pocket, that would add credit to him until he's paid in full.",
        examples: [0],
      }),
    ),
    courierId: Type.Optional(
      Type.String({
        description: 'Courier identifier for the job details',
        examples: ['61376a78-12e1-4f11-bba2-2097a65s2d75'],
      }),
    ),
    deliveryId: Type.Optional(
      Type.String({
        description: 'Delivery identifier for the job.',
        examples: ['61376a78-12e1-4f11-bba2-2097a65s2d75'],
      }),
    ),
    destination: Type.Optional(AddressSchema),
    distance: Type.Optional(
      Type.Number({
        description: 'The distance between the courier location and the job destination.',
      }),
    ),
    fees: Type.Optional(FeesSchema),
    groceryDelivery: Type.Optional(
      Type.Boolean({ description: 'The order contains grocery delivery when true.' }),
    ),
    jobType: Type.Optional(JobTypeSchema),
    orderNumber: Type.Optional(
      Type.String({
        description: 'Incrementing number generated for each particular order.',
        examples: ['10113045'],
      }),
    ),
    paymentType: Type.Optional(SyncPaymentTypeSchema),
    restaurantName: Type.Optional(
      Type.String({ description: "Restaurant's name.", examples: ['MacDonalds'] }),
    ),
    status: Type.Optional(JobStatusSchema),
    time: Type.Optional(
      Type.Number({ description: 'Job creation time stamp.', examples: [1593444834] }),
    ),
  },
  {
    ref: 'JobDetails',
    description: 'The details of a job which may be assigned to a courier for delivery.',
  },
)

export type JobDetails = Static<typeof JobDetailsSchema>

export const OrderAcceptanceTimesSchema = Type.Object(
  {
    currentSystemTimestamp: Type.Optional(
      Type.Number({
        description: 'The time the delivery offer was made to the courier.',
        examples: [1593444834],
      }),
    ),
    expirationTimestamp: Type.Optional(
      Type.Number({
        description:
          'The time when the offer to the courier will expire. Usually the courier has 60 seconds to accept a new offer.',
        examples: [1593444834],
      }),
    ),
    viewedTimestamp: Type.Optional(
      Type.Number({
        description: 'The time the delivery offer was viewed by the courier',
        examples: [1593444834],
      }),
    ),
  },
  {
    ref: 'OrderAcceptanceTimes',
    description: 'The acceptance times used to present the offer to the courier.',
  },
)

export type OrderAcceptanceTimes = Static<typeof OrderAcceptanceTimesSchema>

export const ShiftTypeSchema = Type.Union(
  [
    Type.Literal('REGULAR'),
    Type.Literal('ON_CALL'),
    Type.Literal('OVERFLOW'),
    Type.Literal('ALCOHOL_ELIGIBLE'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'ShiftType', description: 'The types of shifts available for the couriers.' },
)

export type ShiftType = Static<typeof ShiftTypeSchema>

export const VehicleSchema = Type.Union(
  [
    Type.Literal('CAR'),
    Type.Literal('BICYCLE'),
    Type.Literal('TRICYCLE'),
    Type.Literal('VAN'),
    Type.Literal('TRUCK'),
  ],
  { ref: 'Vehicle', description: 'All The types of vehicle available.' },
)

export type Vehicle = Static<typeof VehicleSchema>

export const ShiftSchema = Type.Object(
  {
    deliveryZoneId: Type.Optional(
      Type.String({
        description: 'Delivery zone id the shift was created for.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      }),
    ),
    endDate: Type.Optional(Type.Number({ description: 'Timestamp for when the shift was ended.' })),
    id: Type.Optional(
      Type.String({
        description: 'Shift identifier.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      }),
    ),
    shiftType: Type.Optional(ShiftTypeSchema),
    startDate: Type.Optional(
      Type.Number({ description: 'Timestamp for when the shift was started.' }),
    ),
    vehicle: Type.Optional(VehicleSchema),
  },
  {
    ref: 'Shift',
    description: 'The shift object associated with a courier on a courier sync payload update.',
  },
)

export type Shift = Static<typeof ShiftSchema>

export const TopUpPromotionSchema = Type.Object(
  {
    currentAcceptanceRate: Type.Optional(
      Type.Number({
        description: 'The current order acceptance rate calculated for the courier.',
        examples: [9500],
      }),
    ),
    requiredAcceptanceRate: Type.Optional(
      Type.Number({
        description:
          'The required acceptance rate the courier should have to be eligible for top up bonus subsidy.',
        examples: [8000],
      }),
    ),
    showAcceptanceRate: Type.Optional(
      Type.Boolean({ description: 'Enables showing the courier acceptance rate when true' }),
    ),
  },
  { ref: 'TopUpPromotion', description: 'The zone profile object for a given delivery zone.' },
)

export type TopUpPromotion = Static<typeof TopUpPromotionSchema>

export const CourierSyncSchema = Type.Object(
  {
    cancelledOrderSummaries: Type.Optional(
      Type.Array(OrderCancelledSchema, {
        minItems: 1,
        maxItems: 1,
        description: 'List with a summary of all the cancelled orders associated with the courier.',
      }),
    ),
    checkedInState: Type.Optional(CheckedInStateSchema),
    doNotUseStatus: Type.Optional(DoNotUseStatusSchema),
    earlyCheckoutAvailable: Type.Optional(
      Type.Boolean({
        description: 'The possibility of an early checkout of the shift is available when true.',
      }),
    ),
    firstName: Type.Optional(
      Type.String({
        description:
          'First name of the courier in which the updated sync payload was requested for.',
        examples: ['John'],
      }),
    ),
    flexStateForAssignedZones: Type.Optional(
      Type.Array(CourierZoneFlexStateSchema, {
        minItems: 2,
        maxItems: 2,
        description:
          'List of flex state types for each delivery zone the courier is currently on a delivery process or have already delivered orders.',
      }),
    ),
    isLiveFlexStatesAvailable: Type.Optional(
      Type.Boolean({ description: 'The live flex states are enabled when true.' }),
    ),
    jobs: Type.Optional(
      Type.Array(JobDetailsSchema, {
        minItems: 2,
        maxItems: 2,
        description: 'The list of jobs assigned to the courier.',
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description:
          'Last name of the courier in which the updated sync payload was requested for.',
        examples: ['Doe'],
      }),
    ),
    localSaveSeconds: Type.Optional(
      Type.Number({
        description:
          'Static value with the amount of seconds the application is supposed to save a fresh courier location. The logic implemented expects the application to save a new location when the elapsed seconds is greater equal than local send seconds.',
        examples: [5],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the courier in which the updated sync payload was requested for.',
        examples: ['John Doe'],
      }),
    ),
    orderAcceptanceTimes: Type.Optional(OrderAcceptanceTimesSchema),
    remainingJobs: Type.Optional(
      Type.Number({
        description: 'Amount of remaining jobs assignable to the courier.',
        examples: [2],
      }),
    ),
    serverGateMeters: Type.Optional(
      Type.Number({
        description:
          'Static value with the distance in meters the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the distance to the previous location is greater equal than server gate meters.',
        examples: [0],
      }),
    ),
    serverSendSeconds: Type.Optional(
      Type.Number({
        description:
          'Static value with the amount of seconds the application is supposed to send a fresh location to the server. The logic implemented expects the application to send a new location to the server when the elapsed seconds is greater equal than server send seconds.',
        examples: [60],
      }),
    ),
    shift: Type.Optional(ShiftSchema),
    status: Type.Optional(CourierStatusSchema),
    timestamp: Type.Optional(
      Type.Number({
        description: 'Current timestamp for the courier sync updated payload.',
        examples: [1593444834],
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description: 'Time zone in which the courier shift was started.',
        examples: ['GMT-6'],
      }),
    ),
    topUpPromotion: Type.Optional(TopUpPromotionSchema),
    totalDeliveries: Type.Optional(
      Type.Number({
        description: 'Number of deliveries completed by the courier.',
        examples: [11],
      }),
    ),
  },
  {
    ref: 'CourierSync',
    description:
      'The courier sync payload holds the updated values for deliveries, personal information, location and shifts associated with a particular courier.',
  },
)

export type CourierSync = Static<typeof CourierSyncSchema>

export const CreateAttemptedDeliveryQuerySchema = Type.Object(
  {
    ReasonCode: Type.Optional(
      Type.Union([Type.Literal('ProblemWithAddress'), Type.Literal('NoAnswer')], {
        description: 'The reason the attempted delivery event was created',
      }),
    ),
  },
  { ref: 'CreateAttemptedDeliveryQuery', examples: [{ ReasonCode: 'ProblemWithAddress' }] },
)

export type CreateAttemptedDeliveryQuery = Static<typeof CreateAttemptedDeliveryQuerySchema>

export const CreateCancellationQuerySchema = Type.Object(
  {
    comments: Type.Optional(
      Type.Union([Type.String({ description: 'Additional comments' }), Type.Null()]),
    ),
    reasonCode: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('rest_cancelled_customer_requested'),
            Type.Literal('rest_cancelled_customer_absent'),
            Type.Literal('rest_cancelled_out_of_stock'),
            Type.Literal('rest_cancelled_drivers_unavailable'),
            Type.Literal('rest_cancelled_fake_order'),
            Type.Literal('rest_cancelled_too_busy'),
            Type.Literal('rest_cancelled_other'),
          ],
          { description: 'Reason for order cancellation' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateCancellationQuery', additionalProperties: false },
)

export type CreateCancellationQuery = Static<typeof CreateCancellationQuerySchema>

export const CreateModifierSchema = Type.Object(
  { ModifierId: Type.Optional(Type.String()), Quantity: Type.Optional(Type.Number()) },
  { ref: 'CreateModifier' },
)

export type CreateModifier = Static<typeof CreateModifierSchema>

export const CreateModifierGroupSchema = Type.Object(
  {
    ModifierGroupId: Type.Optional(Type.String()),
    Modifiers: Type.Optional(Type.Array(CreateModifierSchema)),
  },
  { ref: 'CreateModifierGroup' },
)

export type CreateModifierGroup = Static<typeof CreateModifierGroupSchema>

export const CreateRemovedIngredientSchema = Type.Object(
  { Details: Type.Optional(Type.String()) },
  { ref: 'CreateRemovedIngredient' },
)

export type CreateRemovedIngredient = Static<typeof CreateRemovedIngredientSchema>

export const CreateProductSchema = Type.Object(
  {
    Date: Type.Optional(Type.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
    ModifierGroups: Type.Optional(Type.Union([Type.Array(CreateModifierGroupSchema), Type.Null()])),
    ProductId: Type.Optional(Type.String()),
    Quantity: Type.Optional(Type.Number()),
    RemovedIngredients: Type.Optional(
      Type.Union([Type.Array(CreateRemovedIngredientSchema), Type.Null()]),
    ),
  },
  { ref: 'CreateProduct' },
)

export type CreateProduct = Static<typeof CreateProductSchema>

export const CreateDealGroupSchema = Type.Object(
  {
    DealGroupId: Type.Optional(Type.String()),
    Products: Type.Optional(Type.Array(CreateProductSchema)),
  },
  { ref: 'CreateDealGroup' },
)

export type CreateDealGroup = Static<typeof CreateDealGroupSchema>

export const CreateDealSchema = Type.Object(
  {
    Date: Type.Optional(Type.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
    DealGroups: Type.Optional(Type.Array(CreateDealGroupSchema)),
    ProductId: Type.Optional(Type.String()),
    Quantity: Type.Optional(Type.Number()),
  },
  { ref: 'CreateDeal' },
)

export type CreateDeal = Static<typeof CreateDealSchema>

export const CreateGeoLocationSchema = Type.Object(
  { Latitude: Type.Optional(Type.Number()), Longitude: Type.Optional(Type.Number()) },
  { ref: 'CreateGeoLocation' },
)

export type CreateGeoLocation = Static<typeof CreateGeoLocationSchema>

export const CreateLocationSchema = Type.Object(
  {
    GeoLocation: Type.Optional(Type.Union([CreateGeoLocationSchema, Type.Null()])),
    ZipCode: Type.Optional(Type.String()),
  },
  { ref: 'CreateLocation' },
)

export type CreateLocation = Static<typeof CreateLocationSchema>

export const VariationModifierResponseSchema = Type.Object(
  {
    AdditionalPrice: Type.Optional(Type.Number({ description: 'The additional price' })),
    ModifierGroupId: Type.Optional(Type.String({ description: 'Id of the modifier group' })),
    Selected: Type.Optional(
      Type.Boolean({ description: 'Whether this modifier is permitted on this variation' }),
    ),
    VariationId: Type.Optional(Type.String({ description: 'Id of the variation' })),
    VariationName: Type.Optional(Type.String({ description: 'Name of the variation' })),
  },
  {
    ref: 'VariationModifierResponse',
    examples: [
      {
        AdditionPrice: 12.34,
        ModifierGroupId: '2',
        Selected: true,
        VariationId: '3',
        VariationName: 'Large',
      },
    ],
  },
)

export type VariationModifierResponse = Static<typeof VariationModifierResponseSchema>

export const UpdateModifierRequestSchema = Type.Object(
  {
    AdditionPrice: Type.Optional(Type.Number({ description: 'Additional price' })),
    Id: Type.Optional(Type.String({ description: 'Id' })),
    Name: Type.Optional(Type.String({ description: 'Name' })),
    Variations: Type.Optional(
      Type.Array(VariationModifierResponseSchema, { description: 'Variations permitted' }),
    ),
  },
  {
    ref: 'UpdateModifierRequest',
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
  },
)

export type UpdateModifierRequest = Static<typeof UpdateModifierRequestSchema>

export const UpdateModifierGroupRequestSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'Id' })),
    Modifiers: Type.Optional(
      Type.Array(UpdateModifierRequestSchema, { description: 'Modifiers within this group' }),
    ),
    Name: Type.Optional(Type.String({ description: 'Name' })),
  },
  {
    ref: 'UpdateModifierGroupRequest',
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
  },
)

export type UpdateModifierGroupRequest = Static<typeof UpdateModifierGroupRequestSchema>

export const UpdateMenuItemVariationRequestSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'Id' })),
    Name: Type.Optional(Type.String({ description: 'Name' })),
    Price: Type.Optional(Type.Number({ description: 'Price' })),
  },
  {
    ref: 'UpdateMenuItemVariationRequest',
    examples: [{ Id: '12', Name: 'Extra-mega-large', Price: 50 }],
  },
)

export type UpdateMenuItemVariationRequest = Static<typeof UpdateMenuItemVariationRequestSchema>

export const CreateMenuItemRequestSchema = Type.Object(
  {
    Category: Type.Optional(CategoryRequestSchema),
    Description: Type.Optional(Type.String({ description: 'Description of the Menu Item' })),
    HasAllergens: Type.Optional(
      Type.Boolean({ description: 'Whether the menu item has any allergens' }),
    ),
    Labels: Type.Optional(Type.Array(Type.String(), { description: 'Labels of the Menu Item' })),
    Name: Type.String({ description: 'Name of the Menu Item' }),
    OptionGroups: Type.Optional(
      Type.Array(UpdateModifierGroupRequestSchema, {
        description: 'A list of options groups of the Menu Item',
      }),
    ),
    PreferenceGroups: Type.Optional(
      Type.Array(UpdateModifierGroupRequestSchema, {
        description: 'A list of preference groups of the Menu Item',
      }),
    ),
    ReceiptNumber: Type.Optional(
      Type.String({ description: 'The Receipt number or kitchen number of the Menu Item' }),
    ),
    Variations: Type.Optional(
      Type.Array(UpdateMenuItemVariationRequestSchema, {
        description: 'Any variations of the Menu Item',
      }),
    ),
  },
  {
    ref: 'CreateMenuItemRequest',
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
  },
)

export type CreateMenuItemRequest = Static<typeof CreateMenuItemRequestSchema>

export const CreateMessageModelSchema = Type.Object(
  {
    city: Type.Optional(
      Type.Union([
        Type.String({
          description: 'City this order is located in.',
          examples: ['london'],
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    countryCode: Type.Optional(
      Type.Union([
        Type.String({
          description: '2 letter ISO code for the country this ticket is about.',
          examples: ['gb'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.String({
      description: 'Description, main body, of the message to send.',
      examples: ['Scoober Test'],
    }),
    reason: Type.String({
      description: 'Scoober contact reason for this ticket.',
      examples: ['front_line_reason_food_quality_cold_crushed_spilled'],
    }),
    restaurantId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Restaurant Id of the order.', examples: ['1234567'] }),
        Type.Null(),
      ]),
    ),
    scooberJobId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Scoober job ID, if known.', examples: ['en'] }),
        Type.Null(),
      ]),
    ),
    status: Type.String({ description: 'Status of the Zendesk ticket.', examples: ['new'] }),
    subject: Type.String({
      description: 'Subject of the message to send.',
      examples: ['Scoober Test'],
    }),
    ticketId: Type.Integer({
      description: 'Zendesk ticket ID this message is about.',
      examples: [1234],
    }),
  },
  {
    ref: 'CreateMessageModel',
    description: 'Information needed to create a message for the Scoober ops team',
  },
)

export type CreateMessageModel = Static<typeof CreateMessageModelSchema>

export const CreateOffersRequestSchema = Type.Object(
  {
    daysOfWeek: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Sunday'),
          Type.Literal('Monday'),
          Type.Literal('Tuesday'),
          Type.Literal('Wednesday'),
          Type.Literal('Thursday'),
          Type.Literal('Friday'),
          Type.Literal('Saturday'),
        ]),
        { uniqueItems: true, description: 'Days of week to run the offer' },
      ),
    ),
    endDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'The date when offer ends' }),
        Type.Null(),
      ]),
    ),
    endTime: Type.Optional(
      Type.Union([
        Type.String({ format: 'time', description: 'Timestamp when offer ends during the day' }),
        Type.Null(),
      ]),
    ),
    freeProducts: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            id: Type.Optional(
              Type.String({ description: 'The unique identifier of the product.' }),
            ),
            modifiers: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object({
                    modifierId: Type.Optional(
                      Type.String({ description: 'The unique identifier of the modifier.' }),
                    ),
                    quantity: Type.Optional(
                      Type.Integer({ description: 'The required quantity of the modifier.' }),
                    ),
                  }),
                  { description: 'The collection of preselected modifiers for the item.' },
                ),
                Type.Null(),
              ]),
            ),
          }),
          { description: 'The product that gets 100% discount applied' },
        ),
        Type.Null(),
      ]),
    ),
    offerDescription: Type.Optional(
      Type.Union([Type.String({ description: 'The description of the offer.' }), Type.Null()]),
    ),
    offerTemplateId: Type.Optional(Type.Integer({ description: 'Internal id of offer template' })),
    qualifyingProductIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'One of those products needed to be included in the collection of products to make offer applicable',
        }),
        Type.Null(),
      ]),
    ),
    qualifyingValue: Type.Optional(
      Type.Union([
        Type.Object(
          {
            currency: Type.Optional(
              Type.String({ description: 'Currency code in ISO 4217 format' }),
            ),
            value: Type.Optional(Type.Integer({ description: 'Smallest unit of local currency' })),
          },
          { description: 'Minimum qualifying value for offer to be applied' },
        ),
        Type.Null(),
      ]),
    ),
    startDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: 'The date when offer starts' }),
        Type.Null(),
      ]),
    ),
    startTime: Type.Optional(
      Type.Union([
        Type.String({ format: 'time', description: 'Timestamp when offer starts during the day' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateOffersRequest',
    description: 'The request object for creating of new offer group.',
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
  },
)

export type CreateOffersRequest = Static<typeof CreateOffersRequestSchema>

export const CreateOrderDetailsSchema = Type.Object(
  { Location: Type.Optional(CreateLocationSchema) },
  { ref: 'CreateOrderDetails' },
)

export type CreateOrderDetails = Static<typeof CreateOrderDetailsSchema>

export const CreateRequestSchema = Type.Object(
  {
    Deals: Type.Optional(
      Type.Union([
        Type.Array(CreateDealSchema, { description: 'All deals to added to new basket.' }),
        Type.Null(),
      ]),
    ),
    MenuGroupId: Type.Optional(Type.String()),
    OrderDetails: Type.Optional(CreateOrderDetailsSchema),
    Products: Type.Optional(
      Type.Union([
        Type.Array(CreateProductSchema, { description: 'All products to added to new basket.' }),
        Type.Null(),
      ]),
    ),
    RestaurantSeoName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A unique per tenant identifier for a restaurant used for external operations.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreateRequest', description: 'The request object for creating a basket.' },
)

export type CreateRequest = Static<typeof CreateRequestSchema>

export const CreateRestaurantCompensationQuerySchema = Type.Object(
  {
    Comments: Type.Optional(
      Type.String({ description: 'Any other comments to add to the request' }),
    ),
    ReasonCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('NotSet'),
          Type.Literal('BeingPrepared'),
          Type.Literal('OnItsWay'),
          Type.Literal('Delivered'),
          Type.Literal('Unknown'),
        ],
        { description: 'The reason why compensation is due' },
      ),
    ),
  },
  {
    ref: 'CreateRestaurantCompensationQuery',
    examples: [{ Comments: 'Driver had just left the restaurant', ReasonCode: 'OnItsWay' }],
  },
)

export type CreateRestaurantCompensationQuery = Static<
  typeof CreateRestaurantCompensationQuerySchema
>

export const CreateSupportTicketRequestSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'The message with the support details' })),
    subject: Type.Optional(Type.String({ description: 'Subject of the ticket' })),
    type: Type.Optional(Type.String({ description: 'Type the ticket belongs to' })),
  },
  {
    ref: 'CreateSupportTicketRequest',
    description: 'Request containing support ticket information',
    examples: [
      {
        message: 'Change weekly budget',
        subject: 'Top Placement - Interest',
        type: 'top_placement__interest',
      },
    ],
  },
)

export type CreateSupportTicketRequest = Static<typeof CreateSupportTicketRequestSchema>

export const CreateTicketModelSchema = Type.Object(
  {
    city: Type.Optional(
      Type.Union([
        Type.String({
          description: 'City of the delivery in question of this ticket.',
          examples: ['london'],
        }),
        Type.Null(),
      ]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '2 letter ISO code of the country this pertains to. Will be inferred from queried API.',
          examples: ['gb'],
        }),
        Type.Null(),
      ]),
    ),
    courier: Type.Optional(
      Type.Union([
        Type.String({ description: 'Courier who created this query.', examples: ['scoober'] }),
        Type.Null(),
      ]),
    ),
    description: Type.String({
      description: 'Description (main body) of the ticket.',
      examples: ['Scoober Test'],
    }),
    externalId: Type.String({
      description:
        'We will note this as incident/ticket/query ID used by the calling party and include it for their future reference.',
      examples: ['slack:1'],
    }),
    language: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '2 letter ISO code of the language for the ticket. Will be inferred from queried API.',
          examples: ['en'],
        }),
        Type.Null(),
      ]),
    ),
    reason: Type.String({
      description: 'Scoober reason code for the creation of this ticket.',
      examples: ['delivery__spilled_food'],
    }),
    requesterEmail: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Ticket requester e-mail address.',
          examples: ['requester@scoober.com'],
        }),
        Type.Null(),
      ]),
    ),
    requesterName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Ticket requester name.', examples: ['scoober'] }),
        Type.Null(),
      ]),
    ),
    responseUrl: Type.String({
      description: 'Where should we respond to with progress on this request?',
      examples: ['https://zenbox-api.bob.external.tkwy-staging.io/ticket/response'],
    }),
    scooberJobId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Scoober job ID for this order.', examples: ['1234'] }),
        Type.Null(),
      ]),
    ),
    senderType: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Scoober transmits a sender type value.',
          examples: [['internal']],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Ticket status to set on creation of this ticket. Possible values: New, pending, solved.',
          examples: ['new'],
        }),
        Type.Null(),
      ]),
    ),
    subject: Type.String({ description: 'Subject of the ticket.', examples: ['Scoober Test'] }),
  },
  {
    ref: 'CreateTicketModel',
    description:
      'Information needed to create a ticket on the Just Eat Zendesk instance for a Scoober delivery support incident',
  },
)

export type CreateTicketModel = Static<typeof CreateTicketModelSchema>

export const CurrentUserResponseSchema = Type.Object(
  {
    accountType: Type.Optional(
      Type.Union([Type.Literal('Registered'), Type.Literal('Guest')], {
        description: 'The account type of the consumer.',
      }),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ format: 'email', description: "The consumer's email address." }),
        Type.Null(),
      ]),
    ),
    firstName: Type.Optional(
      Type.Union([Type.String({ description: "The consumer's first name." }), Type.Null()]),
    ),
    globalUserId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Global identifier for consumer and tenant.' }),
        Type.Null(),
      ]),
    ),
    lastName: Type.Optional(
      Type.Union([Type.String({ description: "The consumer's last name." }), Type.Null()]),
    ),
  },
  {
    ref: 'CurrentUserResponse',
    examples: [
      {
        accountType: 'Registered',
        email: 'example@just-eat.com',
        firstName: 'Bob',
        globalUserId: '8It2lEaJjG82nJtxO00Iab0CoF0=',
        lastName: 'Smith',
      },
    ],
  },
)

export type CurrentUserResponse = Static<typeof CurrentUserResponseSchema>

export const CustomerOrderDetailsErrorTypeSchema = Type.Union(
  [
    Type.Literal('None'),
    Type.Literal('Unknown'),
    Type.Literal('OrderTimeNotFound'),
    Type.Literal('OrderAddressNotFound'),
    Type.Literal('BasketNotFound'),
    Type.Literal('AvailabilityNotFound'),
    Type.Literal('Unauthorized'),
    Type.Literal('UpdateOrderAddressError'),
    Type.Literal('UpdateOrderTimeError'),
    Type.Literal('DependencyError'),
    Type.Literal('InvalidZipcode'),
    Type.Literal('InvalidMenuId'),
  ],
  { ref: 'CustomerOrderDetailsErrorType' },
)

export type CustomerOrderDetailsErrorType = Static<typeof CustomerOrderDetailsErrorTypeSchema>

export const CustomerOrderDetailsErrorResponseSchema = Type.Object(
  {
    ErrorType: Type.Optional(CustomerOrderDetailsErrorTypeSchema),
    Exceptions: Type.Optional(
      Type.Array(Type.String(), { description: 'List of exceptions thrown during the request' }),
    ),
    Message: Type.Optional(Type.String({ description: 'Detailed message on the error thrown' })),
  },
  {
    ref: 'CustomerOrderDetailsErrorResponse',
    description: 'The error object returned when an operation fails',
    examples: [
      {
        ErrorType: 'OrderTimeNotFound',
        Exceptions: [],
        Message: 'Order Time not found for Basket example-basket-id',
      },
    ],
  },
)

export type CustomerOrderDetailsErrorResponse = Static<
  typeof CustomerOrderDetailsErrorResponseSchema
>

export const CustomisationResponseSchema = Type.Object(
  {
    config: Type.Optional(
      Type.Object({
        liveChatEnabled: Type.Optional(Type.Boolean({ description: 'Should we enable Live Chat' })),
        personalisedHelpEnabled: Type.Optional(
          Type.Boolean({ description: 'Should we show Personalised Help' }),
        ),
      }),
    ),
    experimentEvents: Type.Optional(
      Type.Array(ExperimentEventSchema, {
        description: 'list of experiments running for this client',
      }),
    ),
    helpSessionId: Type.Optional(Type.String({ description: 'Unique id for this help session' })),
    personalisation: Type.Optional(
      Type.Object({
        callRestaurantAction: Type.Optional(HelpActionSchema),
        dataLayer: Type.Optional(Type.Any({ description: 'Key/values to be passed to analytics' })),
        orderActions: Type.Optional(
          Type.Array(HelpActionSchema, { description: 'Actions pertaining to the order' }),
        ),
        topLevelActions: Type.Optional(
          Type.Array(HelpActionSchema, {
            description: 'Top-level actions not necessarily pertaining to the order',
          }),
        ),
      }),
    ),
  },
  {
    ref: 'CustomisationResponse',
    description: 'Information about initial options to show to user',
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
  },
)

export type CustomisationResponse = Static<typeof CustomisationResponseSchema>

export const CustomisationResponseWebSchema = Type.Object(
  {
    config: Type.Optional(
      Type.Object(
        {
          liveChatEnabled: Type.Optional(
            Type.Boolean({ description: 'Should we enable Live Chat' }),
          ),
          personalisedHelpEnabled: Type.Optional(
            Type.Boolean({ description: 'Should we show Personalised Help' }),
          ),
        },
        { description: 'General config / feature toggles' },
      ),
    ),
    helpSessionId: Type.Optional(Type.String({ description: 'Unique id for this help session' })),
    order: Type.Optional(
      Type.Object(
        {
          friendlyReference: Type.Optional(
            Type.String({ description: 'Friendly order id.  Usually numeric' }),
          ),
          id: Type.Optional(Type.String({ description: 'Alphanumeric order id' })),
          status: Type.Optional(
            Type.Object(
              {
                dateText: Type.Optional(
                  Type.String({ description: 'The date / time to display to the customer' }),
                ),
                isActive: Type.Optional(Type.Boolean({ description: 'Is this an active order?' })),
                isFinishedWithNegativeOutcome: Type.Optional(
                  Type.Boolean({
                    description: 'Is this order in a final, unhappy (e.g. Cancelled) state?',
                  }),
                ),
                isFinishedWithPositiveOutcome: Type.Optional(
                  Type.Boolean({ description: 'Is this order in a final, happy, state?' }),
                ),
                isForDelivery: Type.Optional(
                  Type.Boolean({
                    description: 'Is this a delivery order (as opposed to collection)?',
                  }),
                ),
                preAcceptance: Type.Optional(
                  Type.Boolean({
                    description: 'Is this order still awaiting acceptance from a restaurant?',
                  }),
                ),
                preamble: Type.Optional(
                  Type.String({
                    description: "Friendly 'preamble' text to display to the customer",
                  }),
                ),
                statusText: Type.Optional(
                  Type.String({ description: 'Friendly text to display to the customer' }),
                ),
                value: Type.Optional(
                  Type.String({ description: 'The consumer status of the order' }),
                ),
              },
              { description: 'Information related to the status of the order' },
            ),
          ),
        },
        { description: "The customer's most recent or specified order" },
      ),
    ),
    personalisation: Type.Optional(
      Type.Object(
        {
          callRestaurantAction: Type.Optional(HelpActionSchema),
          dataLayer: Type.Optional(
            Type.Any({ description: 'Key/values to be passed to analytics' }),
          ),
          orderActions: Type.Optional(
            Type.Array(HelpActionSchema, { description: 'Actions pertaining to the order' }),
          ),
          topLevelActions: Type.Optional(
            Type.Array(HelpActionSchema, {
              description: 'Top-level actions not necessarily pertaining to the order',
            }),
          ),
        },
        { description: 'The actions that are relevant to this customer / order' },
      ),
    ),
    restaurant: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'Name of the restaurant' })),
          telephone: Type.Optional(Type.String({ description: "Restaurant's telephone number" })),
          thumbnail: Type.Optional(
            Type.String({ description: "URI for the restaurant's thumbnail image" }),
          ),
        },
        { description: 'The restaurant of the most recent or specified order' },
      ),
    ),
    user: Type.Optional(
      Type.Object(
        {
          isLoggedIn: Type.Optional(
            Type.Boolean({ description: 'Is the user currently logged in?' }),
          ),
          name: Type.Optional(Type.String({ description: "The user's name" })),
        },
        { description: 'The current user' },
      ),
    ),
  },
  {
    ref: 'CustomisationResponseWeb',
    description: 'Information about initial options to show to user',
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
  },
)

export type CustomisationResponseWeb = Static<typeof CustomisationResponseWebSchema>

export const DayOfWeekSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
  ],
  { ref: 'DayOfWeek', description: '' },
)

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const DealItemVariationSchema = Type.Object(
  {
    additionPrice: Type.Optional(
      Type.Number({
        description:
          'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
      }),
    ),
    dealItemVariationId: Type.Optional(
      Type.String({ description: 'A referenced variation id that can be a part of a deal group.' }),
    ),
    maxChoices: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of times this deal item variation can be chosen within a given deal group.',
      }),
    ),
    minChoices: Type.Optional(
      Type.Integer({
        description:
          'The minimum number of times this deal item variation can be chosen within a given deal group.',
      }),
    ),
  },
  {
    ref: 'DealItemVariation',
    examples: [{ additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 }],
  },
)

export type DealItemVariation = Static<typeof DealItemVariationSchema>

export const DeliveryDriverInfoSchema = Type.Object(
  {
    arrivalTimeAtRestaurant: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The ISO-8601 datetime arrival time of the driver',
        }),
        Type.Null(),
      ]),
    ),
    deliveryState: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('Accepted'), Type.Literal('TransmissionFailed')], {
          description: 'Current state of the delivery',
        }),
        Type.Null(),
      ]),
    ),
    driverContactNumber: Type.Optional(
      Type.Union([
        Type.String({ description: "The driver's contact telephone number" }),
        Type.Null(),
      ]),
    ),
    driverName: Type.Optional(
      Type.Union([Type.String({ description: "The driver's first name" }), Type.Null()]),
    ),
    dynamicArrivalEstimate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The ISO-8601 datetime dynamic estimated arrival of the driver',
        }),
        Type.Null(),
      ]),
    ),
    estimatedArrivalTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The ISO-8601 datetime estimated arrival of the driver',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DeliveryDriverInfo', additionalProperties: false },
)

export type DeliveryDriverInfo = Static<typeof DeliveryDriverInfoSchema>

export const DeliveryFeeSchema = Type.Object(
  {
    deliveryCharge: Type.Optional(
      Type.Object(
        {
          currency: Type.Optional(Type.String({ description: 'Currency code in ISO 4217 format' })),
          value: Type.Optional(Type.Integer({ description: 'Smallest unit of local currency' })),
        },
        { description: 'base delivery charge for a given zone' },
      ),
    ),
    freeDelivery: Type.Optional(
      Type.Object(
        {
          currency: Type.Optional(Type.String({ description: 'Currency code in ISO 4217 format' })),
          value: Type.Optional(Type.Integer({ description: 'Smallest unit of local currency' })),
        },
        { description: 'Free delivery over order price' },
      ),
    ),
    minimumOrder: Type.Optional(
      Type.Object(
        {
          currency: Type.Optional(Type.String({ description: 'Currency code in ISO 4217 format' })),
          value: Type.Optional(Type.Integer({ description: 'Smallest unit of local currency' })),
        },
        { description: 'Minimum order value' },
      ),
    ),
    smallOrderCharge: Type.Optional(
      Type.Object(
        {
          currency: Type.Optional(Type.String({ description: 'Currency code in ISO 4217 format' })),
          value: Type.Optional(Type.Integer({ description: 'Smallest unit of local currency' })),
        },
        { description: 'delivery charge for orders that has order value less then `minimumOrder`' },
      ),
    ),
    zoneId: Type.Optional(Type.String({ description: 'Id of assigned zone' })),
    zoneName: Type.Optional(Type.String({ description: 'Name of assigned zone' })),
  },
  { ref: 'DeliveryFee' },
)

export type DeliveryFee = Static<typeof DeliveryFeeSchema>

export const DeliveryZoneSchema = Type.Object(
  {
    deliveryMinutes: Type.Optional(
      Type.Integer({
        description: 'geographical zone generated by SKIP, based on delivery minutes.',
      }),
    ),
    unboundedZone: Type.Optional(
      Type.Object(
        {
          coordinates: Type.Optional(
            Type.Array(
              Type.Object({
                coordinates: Type.Optional(
                  Type.Array(
                    Type.Object({
                      latitude: Type.Optional(
                        Type.Number({ description: 'geographical point latitude' }),
                      ),
                      longitude: Type.Optional(
                        Type.Number({ description: 'geographical point longitude' }),
                      ),
                    }),
                    { description: 'geographical coordinates of linear ring' },
                  ),
                ),
              }),
              {
                description:
                  'geographical polygon https://tools.ietf.org/html/rfc7946#section-3.1.4. It might consist from multiple linear rings',
              },
            ),
          ),
        },
        { description: 'json representation of delivery zone' },
      ),
    ),
    zoneId: Type.Optional(Type.String({ description: 'id of the zone' })),
  },
  {
    ref: 'DeliveryZone',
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
  },
)

export type DeliveryZone = Static<typeof DeliveryZoneSchema>

export const VoucherTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'VoucherType',
  description: 'Type of voucher',
})

export type VoucherType = Static<typeof VoucherTypeSchema>

export const DiscountSchema = Type.Object(
  {
    Amount: Type.Optional(Type.Number({ description: 'The amount of discount' })),
    VoucherType: Type.Optional(VoucherTypeSchema),
  },
  { ref: 'Discount', additionalProperties: false },
)

export type Discount = Static<typeof DiscountSchema>

export const DiscoveryResponseAvailabilitySchema = Type.Object(
  {
    availableFrom: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Date and time the restaurant is available from. Format - 'yyyy-dd-MMTHH:mm:ssZ'",
      }),
    ),
  },
  { ref: 'DiscoveryResponseAvailability' },
)

export type DiscoveryResponseAvailability = Static<typeof DiscoveryResponseAvailabilitySchema>

export const DiscoveryResponseAvailabilitiesSchema = Type.Object(
  {
    canPreOrder: Type.Optional(
      Type.Boolean({ description: 'If the restaurant is in a pre order state' }),
    ),
    isOpen: Type.Optional(
      Type.Boolean({
        description:
          'If the restaurant is in an open state. This also assumes it is accepting orders',
      }),
    ),
    nextAvailability: Type.Optional(DiscoveryResponseAvailabilitySchema),
    serviceType: Type.Optional(
      Type.Union([Type.Literal('Unknown'), Type.Literal('Delivery'), Type.Literal('Collection')], {
        description: 'The type of service the restaurant availability is',
      }),
    ),
  },
  { ref: 'DiscoveryResponseAvailabilities' },
)

export type DiscoveryResponseAvailabilities = Static<typeof DiscoveryResponseAvailabilitiesSchema>

export const DiscoveryResponseCuisineSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Display name of the cuisine' })),
    seoName: Type.Optional(
      Type.String({ description: 'Sanitized name of the cuisine, compatible with URLs' }),
    ),
  },
  { ref: 'DiscoveryResponseCuisine' },
)

export type DiscoveryResponseCuisine = Static<typeof DiscoveryResponseCuisineSchema>

export const DiscoveryResponseItemSchema = Type.Object(
  {
    availabilities: Type.Optional(
      Type.Array(DiscoveryResponseAvailabilitiesSchema, {
        description: 'Availabilities of the restaurant',
      }),
    ),
    cuisines: Type.Optional(
      Type.Array(DiscoveryResponseCuisineSchema, { description: 'Cuisines of the restaurant' }),
    ),
    name: Type.Optional(Type.String({ description: 'Display name of the restaurant' })),
    restaurantId: Type.Optional(Type.String({ description: 'Id of the restaurant' })),
  },
  {
    ref: 'DiscoveryResponseItem',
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
  },
)

export type DiscoveryResponseItem = Static<typeof DiscoveryResponseItemSchema>

export const DiscoveryResponseSchema = Type.Object(
  {
    searchResults: Type.Optional(
      Type.Array(DiscoveryResponseItemSchema, {
        description: 'Restaurants serving the requested area',
      }),
    ),
  },
  {
    ref: 'DiscoveryResponse',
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
  },
)

export type DiscoveryResponse = Static<typeof DiscoveryResponseSchema>

export const DueTimeChangeSchema = Type.Object(
  {
    newTimeDue: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'New DateTime of the order due in ISO 8601 format',
      }),
    ),
  },
  { ref: 'DueTimeChange', additionalProperties: false },
)

export type DueTimeChange = Static<typeof DueTimeChangeSchema>

export const EposStateSchema = Type.Union(
  [
    Type.Literal('None'),
    Type.Literal('Failed'),
    Type.Literal('FailedAcknowledged'),
    Type.Literal('FailedDismissed'),
  ],
  { ref: 'EposState', description: 'Current state of sending Order to EPOS system' },
)

export type EposState = Static<typeof EposStateSchema>

export const ExperimentContextSchema = Type.Object(
  {
    Client: Type.Optional(
      Type.Union(
        [
          Type.Literal('Web'),
          Type.Literal('Android'),
          Type.Literal('iOS'),
          Type.Literal('Mobile'),
          Type.Literal('All'),
          Type.Literal('Test'),
        ],
        { description: 'Type of client making the request.' },
      ),
    ),
    ClientVersion: Type.Optional(
      Type.String({ description: 'The version of the experiment client.' }),
    ),
    Culture: Type.Optional(Type.String({ description: 'Culture of the request.' })),
    IsBetaClient: Type.Optional(Type.Boolean({ description: 'Client is a beta instance.' })),
    UserAgent: Type.Optional(Type.String({ description: 'Browser user agent.' })),
    UserBucket: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Representation of how the user has been partitioned into experiments.',
      }),
    ),
  },
  {
    ref: 'ExperimentContext',
    examples: [
      {
        Client: 'Web',
        ClientVersion: '2.0.0.1390',
        Culture: 'en-GB',
        IsBetaClient: false,
        UserAgent: 'Mozilla/5.0 (Windows NT 6.1; Win64; x64; rv:47.0) Gecko/20100101 Firefox/47.0',
        UserBucket: '047850da-ccb3-491f-b5a5-43f186e4344b',
      },
    ],
  },
)

export type ExperimentContext = Static<typeof ExperimentContextSchema>

export const ExperimentErrorResponseSchema = Type.Object(
  { Message: Type.Optional(Type.String()) },
  {
    ref: 'ExperimentErrorResponse',
    description: 'The error object returned when an operation fails',
  },
)

export type ExperimentErrorResponse = Static<typeof ExperimentErrorResponseSchema>

export const ExperimentResultResponseSchema = Type.Object(
  {
    AssociatedTicket: Type.Optional(
      Type.String({ description: 'Associated jira experiment ticket.' }),
    ),
    Name: Type.Optional(Type.String({ description: 'The experiment name.' })),
    ParentTicket: Type.Optional(Type.String({ description: 'Parent jira experiment ticket.' })),
    Partition: Type.Optional(Type.String({ description: 'Experiment partition.' })),
    Version: Type.Optional(Type.Integer({ description: 'Version number of the experiment.' })),
  },
  {
    ref: 'ExperimentResultResponse',
    examples: [
      {
        AssociatedTicket: 'EX-1234',
        Name: 'webexperiment',
        ParentTicket: 'EX-123',
        Partition: 'variant1',
        Version: 2,
      },
    ],
  },
)

export type ExperimentResultResponse = Static<typeof ExperimentResultResponseSchema>

export const ExperimentResultsResponseSchema = Type.Object(
  {
    Active: Type.Optional(
      Type.Record(Type.String(), ExperimentResultResponseSchema, {
        description: 'The active (enabled) experiments.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ExperimentResultsResponse',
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
  },
)

export type ExperimentResultsResponse = Static<typeof ExperimentResultsResponseSchema>

export const ExternalSearchResponseSchema = Type.Object(
  {
    Restaurants: Type.Optional(
      Type.Array(
        Type.Object({
          Address: Type.Optional(
            Type.Object({
              City: Type.Optional(Type.String()),
              FirstLine: Type.Optional(Type.String()),
              Latitude: Type.Optional(Type.Number()),
              Longitude: Type.Optional(Type.Number()),
              Postcode: Type.Optional(Type.String()),
            }),
          ),
          DeliveryEtaMinutes: Type.Optional(
            Type.Object({
              Approximate: Type.Optional(Type.Number()),
              RangeLower: Type.Optional(Type.Number()),
              RangeUpper: Type.Optional(Type.Number()),
            }),
          ),
          DriveDistance: Type.Optional(Type.Number()),
          DriveInfoCalculated: Type.Optional(Type.Boolean()),
          Id: Type.Optional(Type.Number()),
          IsOpenNow: Type.Optional(Type.Boolean()),
          IsOpenNowForDelivery: Type.Optional(Type.Boolean()),
          Name: Type.Optional(Type.String()),
          UniqueName: Type.Optional(Type.String()),
          Url: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'ExternalSearchResponse' },
)

export type ExternalSearchResponse = Static<typeof ExternalSearchResponseSchema>

export const ServiceTypeFeeConfigurationSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({
        description:
          'The value to apply to the basket for this Fee in the smallest unit of currency',
      }),
    ),
  },
  {
    ref: 'ServiceTypeFeeConfiguration',
    description: 'Distinct values which are configured for a particular service type',
    examples: [{ amount: 5 }],
  },
)

export type ServiceTypeFeeConfiguration = Static<typeof ServiceTypeFeeConfigurationSchema>

export const FeeSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'A description of what the Fee is' })),
    serviceTypes: Type.Optional(
      Type.Object(
        {
          collection: Type.Optional(ServiceTypeFeeConfigurationSchema),
          default: Type.Optional(ServiceTypeFeeConfigurationSchema),
          delivery: Type.Optional(ServiceTypeFeeConfigurationSchema),
        },
        {
          description:
            'Contains Service type specific fee values. If set, default can be used to apply a fee to as yet unspecified service types',
        },
      ),
    ),
  },
  {
    ref: 'Fee',
    description: 'The object which encapsulates a Fee',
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
  },
)

export type Fee = Static<typeof FeeSchema>

export const TextAndActionsStepSchema = Type.Intersect(
  [
    FlowStepBaseSchema,
    Type.Object({
      actions: Type.Optional(
        Type.Array(HelpActionSchema, { description: 'Array of actions (i.e. buttons)' }),
      ),
      body: Type.Optional(
        Type.Array(Type.String(), { description: 'Array of paragraphs for body text' }),
      ),
      header: Type.Optional(Type.String({ description: 'Display header' })),
    }),
  ],
  {
    ref: 'TextAndActionsStep',
    description: "'Default' flow step, consisting of text and next-step actions",
  },
)

export type TextAndActionsStep = Static<typeof TextAndActionsStepSchema>

export const ItemSelectionStepSchema = Type.Intersect(
  [
    FlowStepBaseSchema,
    Type.Object({
      actions: Type.Optional(
        Type.Array(HelpActionSchema, { description: 'Array of actions (i.e. buttons)' }),
      ),
      body: Type.Optional(
        Type.Array(Type.String(), { description: 'Array of paragraphs for body text' }),
      ),
      header: Type.Optional(Type.String({ description: 'Display header' })),
      items: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(Type.String({ description: 'Unique id of item' })),
            name: Type.Optional(Type.String({ description: 'Name of item' })),
            price: Type.Optional(Type.String({ description: 'Formatted price of item' })),
          }),
          { description: 'Array of items in order to choose from' },
        ),
      ),
    }),
  ],
  { ref: 'ItemSelectionStep', description: 'Flow step used for selecting problematic items' },
)

export type ItemSelectionStep = Static<typeof ItemSelectionStepSchema>

export const RequestCsatStepSchema = Type.Intersect(
  [FlowStepBaseSchema, Type.Object({ quitFlowAction: Type.Optional(HelpActionSchema) })],
  {
    ref: 'RequestCsatStep',
    description: 'Flow step used for asking if customer was satisfied with flow',
  },
)

export type RequestCsatStep = Static<typeof RequestCsatStepSchema>

export const LateOrderUpdateReceivedStepSchema = Type.Intersect(
  [
    FlowStepBaseSchema,
    Type.Object({
      actions: Type.Optional(
        Type.Array(HelpActionSchema, { description: 'Array of actions (i.e. buttons)' }),
      ),
      header: Type.Optional(Type.String({ description: 'Display header' })),
      message: Type.Optional(Type.String({ description: 'Message from restaurant' })),
      messageHeader: Type.Optional(
        Type.String({ description: 'Header for the message from restaurant' }),
      ),
      newDueDate: Type.Optional(
        Type.String({ format: 'date-time', description: 'New expected due date' }),
      ),
    }),
  ],
  {
    ref: 'LateOrderUpdateReceivedStep',
    description:
      "Flow step used to display the restaurant's response to a customer's Late Order update request",
  },
)

export type LateOrderUpdateReceivedStep = Static<typeof LateOrderUpdateReceivedStepSchema>

export const FlowStepSchema = Type.Union(
  [
    TextAndActionsStepSchema,
    ItemSelectionStepSchema,
    BadItemIssueSelectionStepSchema,
    RequestCsatStepSchema,
    LateOrderUpdateReceivedStepSchema,
  ],
  { ref: 'FlowStep', description: 'The possible steps that can be returned as part of flows' },
)

export type FlowStep = Static<typeof FlowStepSchema>

export const FlowResponseSchema = Type.Object(
  {
    modals: Type.Optional(
      Type.Record(Type.String(), FlowStepSchema, {
        description: 'Dictionary of strings to `FlowStepResponses`',
      }),
    ),
    stepResponse: Type.Optional(
      Type.Object({
        data: Type.Optional(FlowStepSchema),
        type: Type.Optional(
          Type.Union([
            Type.Literal('TextAndActions'),
            Type.Literal('ItemSelection'),
            Type.Literal('BadItemIssueSelection'),
            Type.Literal('RequestCsat'),
            Type.Literal('LateOrderUpdateReceived'),
          ]),
        ),
      }),
    ),
  },
  {
    ref: 'FlowResponse',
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
  },
)

export type FlowResponse = Static<typeof FlowResponseSchema>

export const GeneratePresignedFIleUploadUrlRequestSchema = Type.Object(
  {
    fileName: Type.Optional(
      Type.String({ description: 'The name of file that will be uploaded to the AWS S3 bucket' }),
    ),
    fileSizeInBytes: Type.Optional(
      Type.Number({
        description: 'The size of file that will be uploaded to the AWS S3 bucket, in bytes',
      }),
    ),
  },
  {
    ref: 'GeneratePresignedFIleUploadUrlRequest',
    description:
      'Request that contains information about file that will be uploaded to an AWS S3 bucket',
    examples: [{ fileName: 'menu.pdf', fileSizeInBytes: 4574745 }],
  },
)

export type GeneratePresignedFIleUploadUrlRequest = Static<
  typeof GeneratePresignedFIleUploadUrlRequestSchema
>

export const GeneratePresignedFIleUploadUrlResponseSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Object(
        {
          'Content-Type': Type.Optional(
            Type.String({ description: 'Content-Type of uploaded file' }),
          ),
          Policy: Type.Optional(
            Type.String({
              description:
                'The Base64 encoded security policy that describes what is permitted in the request',
            }),
          ),
          'X-Amz-Algorithm': Type.Optional(
            Type.String({
              description: 'The signing algorithm that you used to calculate the signature.',
            }),
          ),
          'X-Amz-Credential': Type.Optional(
            Type.String({
              description:
                'a string of the following form `<aws-access-key-id>/<date>/<aws-region>/<aws-service>/aws4_request`',
            }),
          ),
          'X-Amz-Date': Type.Optional(
            Type.String({
              description: 'The date value specified in the ISO8601 formatted string.',
            }),
          ),
          'X-Amz-Security-Token': Type.Optional(Type.String({ description: 'AWS account token' })),
          'X-Amz-Signature': Type.Optional(
            Type.String({ description: 'The HMACSHA256 hash of the security policy' }),
          ),
          bucket: Type.Optional(
            Type.String({ description: 'Name of the bucket in which file will be uploaded' }),
          ),
          key: Type.Optional(
            Type.String({ description: 'File name that will be obtained after uploading' }),
          ),
        },
        { description: 'Request metadata to make upload to S3 bucket' },
      ),
    ),
    url: Type.Optional(
      Type.String({ description: 'The URL of the bucket in which file will be uploaded' }),
    ),
  },
  {
    ref: 'GeneratePresignedFIleUploadUrlResponse',
    description:
      'Response that provides all needed metadata to build signed request to upload file to AWS S3 bucket from a client application',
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
  },
)

export type GeneratePresignedFIleUploadUrlResponse = Static<
  typeof GeneratePresignedFIleUploadUrlResponseSchema
>

export const GeoLocationSchema = Type.Object(
  {
    accuracy: Type.Optional(Type.Number({ description: 'How accurate the location is' })),
    heading: Type.Optional(Type.Number({ description: 'The direction of travel' })),
    latitude: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The latitude component of the location' }),
        Type.Null(),
      ]),
    ),
    longitude: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The longitude component of the location' }),
        Type.Null(),
      ]),
    ),
    speed: Type.Optional(Type.Number({ description: 'The speed of travel' })),
  },
  { ref: 'GeoLocation', additionalProperties: false },
)

export type GeoLocation = Static<typeof GeoLocationSchema>

export const GeometrySchema = Type.Object(
  {
    coordinates: Type.Optional(
      Type.Array(Type.Number(), {
        minItems: 2,
        maxItems: 2,
        description: 'first element of the array represents longitude, second latitude',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'type of primitive' })),
  },
  {
    ref: 'Geometry',
    description: 'Geometry information for consumers location',
    examples: [{ coordinates: [-0.10358, 51.51469], type: 'Point' }],
  },
)

export type Geometry = Static<typeof GeometrySchema>

export const GetAvailableFulfilmentTimesResponseSchema = Type.Object(
  {
    asapAvailable: Type.Boolean({
      description: 'If the option to fulfil an order as soon as possible is available.',
    }),
    times: Type.Array(
      Type.Object(
        {
          from: Type.String({
            format: 'date-time',
            description: 'Start time represented in ISO 8601 UTC (Zulu Time).',
          }),
          to: Type.String({
            format: 'date-time',
            description:
              'End time represented in ISO 8601 UTC (Zulu Time).\n\nThis time can be equal to the from time.\n',
          }),
        },
        { description: 'A time band for when an order can be fulfilled.' },
      ),
      {
        minItems: 0,
        maxItems: 576,
        description: 'Collection of time bands for when an order can be fulfilled.',
      },
    ),
  },
  { ref: 'GetAvailableFulfilmentTimesResponse' },
)

export type GetAvailableFulfilmentTimesResponse = Static<
  typeof GetAvailableFulfilmentTimesResponseSchema
>

export const GetDeliveryFeesResponseSchema = Type.Object(
  {
    deliveryFees: Type.Optional(
      Type.Array(DeliveryFeeSchema, { description: 'restaurant delivery fees' }),
    ),
  },
  {
    ref: 'GetDeliveryFeesResponse',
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
  },
)

export type GetDeliveryFeesResponse = Static<typeof GetDeliveryFeesResponseSchema>

export const GetDeliveryZonesResponseSchema = Type.Object(
  {
    deliveryZones: Type.Optional(
      Type.Array(DeliveryZoneSchema, {
        maxItems: 5,
        uniqueItems: true,
        description:
          'restaurant delivery zones. Maximum `deliveryZones` response size should be less than 20KB',
      }),
    ),
  },
  {
    ref: 'GetDeliveryZonesResponse',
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
  },
)

export type GetDeliveryZonesResponse = Static<typeof GetDeliveryZonesResponseSchema>

export const GetSettingsResponseSchema = Type.Object(
  {
    deliveryAreaFeatureState: Type.Optional(
      Type.Union([Type.Literal('Unreleased'), Type.Literal('Disabled'), Type.Literal('Enabled')], {
        description: 'Delivery area feature state.',
      }),
    ),
    deliveryFeesFeatureState: Type.Optional(
      Type.Union([Type.Literal('Unreleased'), Type.Literal('Disabled'), Type.Literal('Enabled')], {
        description: 'Delivery fees feature state.',
      }),
    ),
    isRestaurantWhiteListed: Type.Optional(
      Type.Boolean({
        description:
          "We are going to use smooth 'delivery fees' feature rollout. So, in the first iteration feature will be available for a several restaurants.",
      }),
    ),
  },
  {
    ref: 'GetSettingsResponse',
    examples: [
      {
        deliveryAreaFeatureState: 'Enabled',
        deliveryFeesFeatureState: 'Unreleased',
        isRestaurantWhiteListed: true,
      },
    ],
  },
)

export type GetSettingsResponse = Static<typeof GetSettingsResponseSchema>

export const SupportRequestTypeSchema = Type.Cyclic(
  {
    SupportRequestTypeSchema: Type.Object(
      {
        name: Type.Optional(Type.String({ description: 'Human readable name' })),
        subTypes: Type.Optional(
          Type.Array(Type.Ref('SupportRequestTypeSchema'), {
            description: 'Possible sub-types of request',
          }),
        ),
        value: Type.Optional(
          Type.String({ description: 'Type value which will be used for Zendesk ticket as a tag' }),
        ),
      },
      { description: 'Object that represents type/sub-type of request' },
    ),
  },
  'SupportRequestTypeSchema',
  { ref: 'SupportRequestType' },
)

export type SupportRequestType = Static<typeof SupportRequestTypeSchema>

export const GetSupportRequestTypesResponseSchema = Type.Array(SupportRequestTypeSchema, {
  ref: 'GetSupportRequestTypesResponse',
  description: 'Array of types request belongs to',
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
})

export type GetSupportRequestTypesResponse = Static<typeof GetSupportRequestTypesResponseSchema>

export const SupportRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The Id of the request' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('new'),
          Type.Literal('open'),
          Type.Literal('closed'),
          Type.Literal('pending'),
          Type.Literal('solved'),
          Type.Literal('hold'),
          Type.Literal('deleted'),
        ],
        { description: 'Request status' },
      ),
    ),
    subject: Type.Optional(Type.String({ description: 'Request subject' })),
    submittedDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Request placed date' }),
    ),
  },
  { ref: 'SupportRequest', description: 'Object that represents support request' },
)

export type SupportRequest = Static<typeof SupportRequestSchema>

export const GetSupportRequestsResponseSchema = Type.Object(
  {
    paging: Type.Optional(
      Type.Object(
        { count: Type.Optional(Type.Integer({ description: 'The total number of results' })) },
        { description: 'Consists of pagination information' },
      ),
    ),
    requests: Type.Optional(
      Type.Array(SupportRequestSchema, { description: 'List of restaurant support requests' }),
    ),
  },
  {
    ref: 'GetSupportRequestsResponse',
    description: 'Response representing support requests from restaurant',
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
  },
)

export type GetSupportRequestsResponse = Static<typeof GetSupportRequestsResponseSchema>

export const GiftCardsErrorResponseSchema = Type.Object(
  { code: Type.Optional(Type.Integer()), codeText: Type.Optional(Type.String()) },
  { ref: 'GiftCardsErrorResponse' },
)

export type GiftCardsErrorResponse = Static<typeof GiftCardsErrorResponseSchema>

export const GroupTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'GroupType',
  description: '',
})

export type GroupType = Static<typeof GroupTypeSchema>

export const IgnoredRestaurantIdsSchema = Type.Object(
  {
    ignoredRestaurantIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of restaurant ids that were present in a request but were ignored.',
      }),
    ),
  },
  { ref: 'IgnoredRestaurantIds', examples: [{ ignoredRestaurantIds: ['123', '456'] }] },
)

export type IgnoredRestaurantIds = Static<typeof IgnoredRestaurantIdsSchema>

export const IngredientsSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Name of ingredient' })) },
  {
    ref: 'Ingredients',
    additionalProperties: false,
    description: 'List of ingredients',
    examples: [{ name: 'wasser' }],
  },
)

export type Ingredients = Static<typeof IngredientsSchema>

export const InternalServerErrorMarketingResponseSchema = MarketingErrorResponseSchema

export type InternalServerErrorMarketingResponse = Static<
  typeof InternalServerErrorMarketingResponseSchema
>

export const LateOrderCompensationOptionSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Cost of the option in local currency' })),
    isRecommended: Type.Optional(
      Type.Boolean({ description: 'Whether this option is the recommended option' }),
    ),
  },
  { ref: 'LateOrderCompensationOption', additionalProperties: false },
)

export type LateOrderCompensationOption = Static<typeof LateOrderCompensationOptionSchema>

export const LateOrderCompensationResponseSchema = Type.Object(
  {
    acceptedAmount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The amount of compensation if accepted' }),
        Type.Null(),
      ]),
    ),
    isAccepted: Type.Optional(
      Type.Boolean({ description: 'Has the late order compensation request been accepted' }),
    ),
    rejectedReasonCode: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('ExtraItem'),
            Type.Literal('StuckInTraffic'),
            Type.Literal('BusierThanExpected'),
            Type.Literal('BadWeather'),
            Type.Literal('UnexpectedProblems'),
          ],
          { description: 'The rejection reason if not accepted' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LateOrderCompensationResponse', additionalProperties: false },
)

export type LateOrderCompensationResponse = Static<typeof LateOrderCompensationResponseSchema>

export const LateOrderCompensationQuerySchema = Type.Object(
  {
    compensationOptions: Type.Optional(
      Type.Union([
        Type.Array(LateOrderCompensationOptionSchema, {
          description: 'List of possible options for compensation',
        }),
        Type.Null(),
      ]),
    ),
    isViewed: Type.Optional(
      Type.Boolean({ description: 'Has this compensation query been viewed' }),
    ),
    queryId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ID of the late order compensation query' }),
        Type.Null(),
      ]),
    ),
    response: Type.Optional(Type.Union([LateOrderCompensationResponseSchema, Type.Null()])),
  },
  { ref: 'LateOrderCompensationQuery', additionalProperties: false },
)

export type LateOrderCompensationQuery = Static<typeof LateOrderCompensationQuerySchema>

export const LateOrderCompensationResolutionRequestSchema = Type.Object(
  {
    acceptedAmount: Type.Optional(
      Type.Union([Type.Number({ description: 'Accepted compensation amount' }), Type.Null()]),
    ),
    isAccepted: Type.Optional(Type.Boolean({ description: 'Is compensation accepted' })),
    rejectedReasonCode: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('ExtraItem'),
            Type.Literal('StuckInTraffic'),
            Type.Literal('BusierThanExpected'),
            Type.Literal('BadWeather'),
            Type.Literal('UnexpectedProblems'),
          ],
          { description: 'Reason code for rejection' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LateOrderCompensationResolutionRequest', additionalProperties: false },
)

export type LateOrderCompensationResolutionRequest = Static<
  typeof LateOrderCompensationResolutionRequestSchema
>

export const LateOrderCompensationRestaurantResolutionSchema = Type.Object(
  {
    acceptedAmount: Type.Optional(
      Type.Integer({
        description:
          'The monetary amount of compensation granted, in cents/pence. Required when `isAccepted = true`.',
      }),
    ),
    isAccepted: Type.Optional(
      Type.Boolean({
        description:
          'Flag to indicate whether a compensation request has been accepted or rejected.',
      }),
    ),
    orderId: Type.Optional(
      Type.String({
        description: 'The ID of the late order compensation request that this response relates to.',
      }),
    ),
    rejectedReasonCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('BadTraffic'),
          Type.Literal('BadWeather'),
          Type.Literal('BusierThanExpected'),
          Type.Literal('CompensatedWithItem'),
          Type.Literal('NoReason'),
        ],
        {
          description:
            "\n- `BadTraffic` : The driver was stuck in heavy traffic, sorry.\n- `BadWeather` : The bad weather was delaying our deliveries, sorry.\n- `BusierThanExpected` : Our restaurant was busier than we expected.\n- `CompensatedWithItem` : We gave you something from the menu free of charge to make up for it.\n- `NoReason` : We're really sorry your order was late. We hope you enjoyed your food.",
        },
      ),
    ),
  },
  {
    ref: 'LateOrderCompensationRestaurantResolution',
    examples: [{ acceptedAmount: 500, isAccepted: true, orderId: '69rqfxyfze2gjzf5nusdcw' }],
  },
)

export type LateOrderCompensationRestaurantResolution = Static<
  typeof LateOrderCompensationRestaurantResolutionSchema
>

export const LateOrderInfoSchema = Type.Object(
  {
    isLateOrder: Type.Optional(Type.Boolean({ description: 'Is there a late order request' })),
    lateOrderProcessed: Type.Optional(
      Type.Boolean({ description: 'Has the late order request been processed by the restaurant' }),
    ),
  },
  { ref: 'LateOrderInfo', additionalProperties: false },
)

export type LateOrderInfo = Static<typeof LateOrderInfoSchema>

export const LateOrderRequestSchema = Type.Object(
  {
    additionalMinutesToAdd: Type.Optional(
      Type.Union([Type.Integer({ description: 'Amount of minutes added' }), Type.Null()]),
    ),
    lateOrderStatus: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('None'),
            Type.Literal('Preparing'),
            Type.Literal('OnItsWay'),
            Type.Literal('Delivered'),
          ],
          { description: 'Reason to adding minutes' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LateOrderRequest', additionalProperties: false },
)

export type LateOrderRequest = Static<typeof LateOrderRequestSchema>

export const LateOrderRestaurantResponseSchema = Type.Object(
  {
    additionalDeliveryTimeToAddMinutes: Type.Optional(
      Type.Integer({
        description: 'The amount of time to add to the current delivery estimate in minutes',
      }),
    ),
    lateOrderStatus: Type.Optional(
      Type.Union([Type.Literal('Preparing'), Type.Literal('OnItsWay'), Type.Literal('Delivered')], {
        description: 'The updated later order query status',
      }),
    ),
  },
  { ref: 'LateOrderRestaurantResponse' },
)

export type LateOrderRestaurantResponse = Static<typeof LateOrderRestaurantResponseSchema>

export const LegacyTempOfflineStatusSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('Unset'),
      Type.Literal('None'),
      Type.Literal('TempOffline'),
      Type.Literal('ClosedToday'),
      Type.Literal('ClosedDueToEvent'),
      Type.Literal('FailedJctConnection'),
      Type.Literal('NoTrOverride'),
      Type.Literal('IgnoredOrders'),
    ],
    {
      ref: 'LegacyTempOfflineStatus',
      description:
        '\n- `Unset` : Legacy value meaning online.\n- `None` : Legacy value meaning online.\n- `TempOffline` : The restaurant will go temporarily offline, typically for an undetermined amount of time (no end date).\n- `ClosedToday` : The restaurant will closed for the day and the event will end the next morning.\n- `ClosedDueToEvent` : The restaurant will go offline for an event (e.g. a holiday), these events will typically have an end time.\n- `FailedJctConnection` : The restaurant will go offline due to the POS device losing connection.\n- `NoTrOverride` : The restaurant will go offline for another reason that the restaurant cannot override.\n- `IgnoredOrders` : The restaurant will go offline due to ignoring orders.',
      default: 'ClosedDueToEvent',
    },
  ),
)

export type LegacyTempOfflineStatus = Static<typeof LegacyTempOfflineStatusSchema>

export const OfflineItemsResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Item identifier.' })),
    nextAvailableAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time when item(s) will be brought back online (ISO-8601 Date Time UTC).',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'Item type identifier.' })),
  },
  {
    ref: 'OfflineItemsResponse',
    examples: [{ id: '111', nextAvailableAt: '2021-01-01T05:00:00.0000000Z', type: 'variation' }],
  },
)

export type OfflineItemsResponse = Static<typeof OfflineItemsResponseSchema>

export const ListOfOfflineItemsResponseSchema = Type.Object(
  {
    offlineItems: Type.Optional(
      Type.Array(OfflineItemsResponseSchema, {
        description: 'List of offline items for a given restaurant.',
      }),
    ),
    paging: Type.Optional(
      Type.Object(
        {
          cursors: Type.Optional(
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description:
                      'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached.',
                  }),
                ),
              },
              { description: 'Consists of cursors markers used in pagination.' },
            ),
          ),
        },
        { description: 'Consists of pagination information.' },
      ),
    ),
  },
  {
    ref: 'ListOfOfflineItemsResponse',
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
  },
)

export type ListOfOfflineItemsResponse = Static<typeof ListOfOfflineItemsResponseSchema>

export const LiveMetricsSchema = Type.Object(
  {
    aajlTimestamp: Type.Optional(
      Type.Number({
        description:
          'Timestamp for the average assignable job load retrieved for a given delivery zone.',
        examples: [1585260360000],
      }),
    ),
    currentAajl: Type.Optional(
      Type.Number({
        description: 'Average assignable job load retrieved for a given delivery zone.',
        examples: [0.7],
      }),
    ),
    marketplaceRank: Type.Optional(
      Type.Number({
        description: 'Current marketplace rank value retrieved for a given delivery zone.',
        examples: [-2],
      }),
    ),
    marketplaceRankStatus: Type.Optional(
      Type.Boolean({ description: 'Marketplace On/Off status' }),
    ),
    throttlingStatus: Type.Optional(Type.Boolean({ description: 'Zone Throttling On/Off status' })),
    zoneThrottling: Type.Optional(
      Type.Number({
        description: 'Current zone throttling value retrieved for a given delivery zone.',
        examples: [15],
      }),
    ),
  },
  { ref: 'LiveMetrics', description: 'The live metrics object for a given delivery zone.' },
)

export type LiveMetrics = Static<typeof LiveMetricsSchema>

export const ManufacturerSchema = Type.Object(
  {
    brand: Type.Optional(Type.Union([Type.String({ description: 'Brand name' }), Type.Null()])),
    city: Type.Optional(Type.Union([Type.String({ description: 'City' }), Type.Null()])),
    manufacturer: Type.Optional(
      Type.Union([Type.String({ description: 'Manufacturer name' }), Type.Null()]),
    ),
    origin: Type.Optional(Type.Union([Type.String({ description: 'Country' }), Type.Null()])),
    postalCode: Type.Optional(
      Type.Union([Type.String({ description: 'Postal Code' }), Type.Null()]),
    ),
    streetAddress: Type.Optional(
      Type.Union([Type.String({ description: 'Street Address' }), Type.Null()]),
    ),
  },
  {
    ref: 'Manufacturer',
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
  },
)

export type Manufacturer = Static<typeof ManufacturerSchema>

export const MarketingContentResponseSchema = Type.Object(
  {
    selected: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The set of 'select' properties from the request that meet the following criteria: \n  1) The user has data for the property\n  2) The data for the given user is present in the 'accepted values' specified in the request.",
      }),
    ),
  },
  {
    ref: 'MarketingContentResponse',
    examples: [
      {
        anotherField: 'another value',
        selected: ['subjectLine', 'anotherField'],
        subjectLine: 'humor',
      },
    ],
  },
)

export type MarketingContentResponse = Static<typeof MarketingContentResponseSchema>

export const MarketingReportResponseSchema = Type.Record(
  Type.String(),
  Type.Object({
    dataExtractionDateUTC: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC datetime that the report data was extracted from BigQuery',
      }),
    ),
    reportData: Type.Optional(
      Type.Union([Type.Any({ description: 'Report data as JSON object' }), Type.Null()]),
    ),
  }),
  {
    ref: 'MarketingReportResponse',
    description: 'The report data and the extraction date',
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
  },
)

export type MarketingReportResponse = Static<typeof MarketingReportResponseSchema>

export const MarketplaceRankSchema = Type.Object(
  {
    aajl: Type.Optional(Type.Number({ description: 'Average Assignable Job Load', examples: [1] })),
    enabled: Type.Optional(Type.Boolean({ description: 'Status of the corresponding rank' })),
    rank: Type.Optional(
      Type.Number({ description: 'Rank position of Average Assignable Job Load', examples: [-20] }),
    ),
  },
  {
    ref: 'MarketplaceRank',
    description: 'The marketplace rank object used to build a Ranking for a given delivery zone.',
  },
)

export type MarketplaceRank = Static<typeof MarketplaceRankSchema>

export const MarketplaceRankingSettingsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Delivery Zone Id',
        examples: ['fc71ee27-608f-4223-b2ea-2774eb83c6b4'],
      }),
    ),
    marketplaceRankingStatus: Type.Optional(
      Type.Boolean({ description: 'Marketplace On/Off Status' }),
    ),
    ranks: Type.Optional(
      Type.Array(MarketplaceRankSchema, {
        minItems: 9,
        maxItems: 9,
        description:
          'Array of marketplace rank objects used to build a Ranking for a given delivery zone.',
      }),
    ),
  },
  {
    ref: 'MarketplaceRankingSettings',
    description: 'The marketplace ranking settings object for all endpoints.',
  },
)

export type MarketplaceRankingSettings = Static<typeof MarketplaceRankingSettingsSchema>

export const MarketplaceRankingSettingsListSchema = Type.Object(
  {
    marketplaceRankSettingsList: Type.Optional(
      Type.Array(MarketplaceRankingSettingsSchema, {
        minItems: 3,
        maxItems: 3,
        description: 'List of Marketplace Ranking Settings',
      }),
    ),
  },
  { ref: 'MarketplaceRankingSettingsList', description: 'Marketplace Ranking Settings List' },
)

export type MarketplaceRankingSettingsList = Static<typeof MarketplaceRankingSettingsListSchema>

export const MenuBaseSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the items on the menu in ISO 4217 format, i.e. GBP, EUR or AUD',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A top level description for the menu.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the restaurant.' })),
    restaurantId: Type.Optional(
      Type.String({ description: 'A unique identifier at tenant level for a given restaurant.' }),
    ),
  },
  {
    ref: 'MenuBase',
    examples: [
      {
        currency: 'GBP',
        description: 'My excellent menu',
        name: 'My Restaurant',
        restaurantId: '100059',
      },
    ],
  },
)

export type MenuBase = Static<typeof MenuBaseSchema>

export const MenuItemBaseSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the menu item.' })),
    id: Type.Optional(
      Type.String({ description: 'A unique identifier at menu level for a menu item.' }),
    ),
    labels: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('hot'), Type.Literal('vegetarian'), Type.Literal('alcohol')]),
        {
          minItems: 0,
          maxItems: 3,
          description: 'Used to toggle front end icons for the available labels.',
        },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the menu item.' })),
    requireOtherProducts: Type.Optional(
      Type.Boolean({
        description:
          'Cannot be selected as a stand alone item, it has to be ordered with other items. Typically this will apply to menu items within drinks and dessert categories.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('menuItem'), Type.Literal('deal')], {
        description: 'Indicates whether this is a regular meal item or a deal item.',
      }),
    ),
  },
  {
    ref: 'MenuItemBase',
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
  },
)

export type MenuItemBase = Static<typeof MenuItemBaseSchema>

export const MenuDealGroupBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'A unique identifier at menu level for a deal group.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the deal group.' })),
    numberOfChoices: Type.Optional(
      Type.Integer({
        description: 'How many deal item variations must be selected to satisfy this deal group.',
      }),
    ),
  },
  {
    ref: 'MenuDealGroupBase',
    examples: [{ id: '23435309-2', name: 'Choose your pizzas', numberOfChoices: 2 }],
  },
)

export type MenuDealGroupBase = Static<typeof MenuDealGroupBaseSchema>

export const MenuDealGroupSchema = Type.Intersect(
  [
    MenuDealGroupBaseSchema,
    Type.Object({
      dealItemVariations: Type.Optional(
        Type.Array(DealItemVariationSchema, {
          description:
            'The ids of the variations that can be selected in order to satisfy this deal group.',
        }),
      ),
      id: Type.Optional(
        Type.String({ description: 'A unique identifier at menu level for a deal group.' }),
      ),
      name: Type.Optional(Type.String({ description: 'The name of the deal group.' })),
      numberOfChoices: Type.Optional(
        Type.Integer({
          description: 'How many deal item variations must be selected to satisfy this deal group.',
        }),
      ),
    }),
  ],
  {
    ref: 'MenuDealGroup',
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
  },
)

export type MenuDealGroup = Static<typeof MenuDealGroupSchema>

export const MenuModifierSchema = Type.Object(
  {
    additionPrice: Type.Optional(
      Type.Number({
        description:
          'Selecting this modifier will increase the base price of the variation by this amount in the minor unit of the currency.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'A unique identifier relative to the menu for a modifier.' }),
    ),
    maxChoices: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of times this modifier can be chosen within a given modifier group.',
      }),
    ),
    minChoices: Type.Optional(
      Type.Integer({
        description:
          'The minimum number of times this modifier can be chosen within a given modifier group.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the modifier.' })),
  },
  {
    ref: 'MenuModifier',
    examples: [
      { additionPrice: 200, id: '854600', maxChoices: 1, minChoices: 0, name: 'Stuffed Crust' },
    ],
  },
)

export type MenuModifier = Static<typeof MenuModifierSchema>

export const MenuModifierGroupSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'A unique identifier relative to the menu for a modifier group.',
      }),
    ),
    maxChoices: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of modifiers that must be selected to satisfy this modifier group.',
      }),
    ),
    minChoices: Type.Optional(
      Type.Integer({
        description:
          'The minimum number of modifiers that must be selected to satisfy this modifier group.',
      }),
    ),
    modifiers: Type.Optional(
      Type.Array(MenuModifierSchema, {
        description: 'The modifiers that can be selected to satisfy this modifier group.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A name for the modifier group, usually phrased as a question, e.g. Would you like any extras?',
      }),
    ),
  },
  {
    ref: 'MenuModifierGroup',
    examples: [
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
  },
)

export type MenuModifierGroup = Static<typeof MenuModifierGroupSchema>

export const VariationSchema = Type.Object(
  {
    availabilityIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Maps to an availability item, availabilities determines which days and times the item can be sold.',
      }),
    ),
    basePrice: Type.Optional(
      Type.Number({
        description: 'The base price of this variation in the minor unit of the currency.',
      }),
    ),
    dealGroupsIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Maps to the deal groups that are applicable to this variation.',
      }),
    ),
    dealOnly: Type.Optional(
      Type.Boolean({
        description:
          'This flag indicates the variation is only available as part of a deal, the item will not be displayed as a stand alone menu item.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'A unique identifier at menu level for a variation, can be shared with parent menu item id.',
      }),
    ),
    kitchenNumber: Type.Optional(
      Type.String({
        description:
          'Identifies the item with a number on the physical menu that the kitchen understand e.g. on a Chinese menu number 16 could correspond to "BBQ ribs"',
      }),
    ),
    modifierGroupsIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Maps to the modifier groups that are applicable to this variation.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the variation.' })),
    type: Type.Optional(
      Type.Union([Type.Literal('noVariation'), Type.Literal('variation')], {
        description:
          "Denotes the type of variation, `Variation` if there's multiple variations of the parent `menuitem`, `NoVariation` if there's only one",
      }),
    ),
  },
  {
    ref: 'Variation',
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
  },
)

export type Variation = Static<typeof VariationSchema>

export const MenuItemSchema = Type.Intersect(
  [
    MenuItemBaseSchema,
    Type.Object({
      dealGroups: Type.Optional(
        Type.Array(MenuDealGroupSchema, {
          description: 'A set of deal groups for this menu item.',
        }),
      ),
      imageUrl: Type.Optional(Type.String({ description: 'A menu item image URL.' })),
      modifierGroups: Type.Optional(
        Type.Array(MenuModifierGroupSchema, {
          description: 'A set of modifier groups for this menu item.',
        }),
      ),
      variations: Type.Optional(
        Type.Array(VariationSchema, { description: 'A set of variations of this menu item.' }),
      ),
    }),
  ],
  {
    ref: 'MenuItem',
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
  },
)

export type MenuItem = Static<typeof MenuItemSchema>

export const MenuSchema = Type.Intersect(
  [
    MenuBaseSchema,
    Type.Object({
      availabilities: Type.Optional(
        Type.Array(AvailabilitySchema, {
          description:
            'A set of availabilities that can later be referenced by individual menu items.',
        }),
      ),
      categories: Type.Optional(
        Type.Array(CategorySchema, { description: 'A set of categories that appear on the menu.' }),
      ),
      items: Type.Optional(
        Type.Array(MenuItemSchema, { description: 'All of the menu items within the menu.' }),
      ),
    }),
  ],
  {
    ref: 'Menu',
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
  },
)

export type Menu = Static<typeof MenuSchema>

export const ModifierResponseSchema = Type.Object(
  {
    AdditionPrice: Type.Optional(Type.Number({ description: 'The additional price' })),
    DefaultChoices: Type.Optional(
      Type.Integer({ description: 'The default number of options allowed to be selected' }),
    ),
    Id: Type.Optional(Type.String({ description: 'Id of the modifier' })),
    MaxChoices: Type.Optional(
      Type.Integer({ description: 'The maximum number of options allowed to be selected' }),
    ),
    MinChoices: Type.Optional(
      Type.Integer({ description: 'The minimum number of options allowed to be selected' }),
    ),
    Name: Type.Optional(Type.String({ description: 'Name of the modifier' })),
    RemovePrice: Type.Optional(Type.Number({ description: 'The cost to remove' })),
    Variations: Type.Optional(
      Type.Array(VariationModifierResponseSchema, {
        description: 'The variations to which this modifiers applies',
      }),
    ),
  },
  {
    ref: 'ModifierResponse',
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
  },
)

export type ModifierResponse = Static<typeof ModifierResponseSchema>

export const ModifierGroupResponseSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'Id of Modifier Group' })),
    MaxChoices: Type.Optional(
      Type.Integer({ description: 'The maximum number of options allowed to be selected' }),
    ),
    MinChoices: Type.Optional(
      Type.Integer({ description: 'The minimum number of options allowed to be selected' }),
    ),
    Modifiers: Type.Optional(
      Type.Array(ModifierResponseSchema, { description: 'A list of modifiers within the group' }),
    ),
    Name: Type.Optional(Type.String({ description: 'Name of Modifier Group' })),
  },
  {
    ref: 'ModifierGroupResponse',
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
  },
)

export type ModifierGroupResponse = Static<typeof ModifierGroupResponseSchema>

export const VariationResponseSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'Id' })),
    Name: Type.Optional(Type.String({ description: 'Name' })),
    OptionGroupIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of option group ids applicable to this variation',
      }),
    ),
    PreferenceGroupIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of preference group ids applicable to this variation',
      }),
    ),
    Price: Type.Optional(Type.Number({ description: 'Price' })),
    Type: Type.Optional(Type.String({ description: 'Type' })),
  },
  {
    ref: 'VariationResponse',
    examples: [
      {
        Id: '32',
        Name: 'Large',
        OptionGroupIds: ['1'],
        PreferenceGroupIds: ['12', '32'],
        Price: 12.32,
      },
    ],
  },
)

export type VariationResponse = Static<typeof VariationResponseSchema>

export const MenuEditResponseSchema = Type.Object(
  {
    CategoryId: Type.Optional(Type.String({ description: 'Id of the category of the menu item' })),
    CategoryName: Type.Optional(
      Type.String({ description: 'Name of the category of the menu item' }),
    ),
    Description: Type.Optional(Type.String({ description: 'Description of the menu item' })),
    EditType: Type.Optional(
      Type.Union(
        [Type.Literal('Add'), Type.Literal('Edit'), Type.Literal('Delete'), Type.Literal('None')],
        { description: 'Action being applied to the menu item' },
      ),
    ),
    Labels: Type.Optional(Type.Array(Type.String(), { description: 'Labels for the menu item' })),
    MenuItemId: Type.Optional(Type.String({ description: 'Id of the menu item' })),
    MenuItemName: Type.Optional(Type.String({ description: 'Name of the menu item' })),
    OptionGroups: Type.Optional(
      Type.Array(ModifierGroupResponseSchema, {
        description: 'Option groups available for the menu item',
      }),
    ),
    PreferenceGroups: Type.Optional(
      Type.Array(ModifierGroupResponseSchema, {
        description: 'Preference groups available for the menu item',
      }),
    ),
    ReceiptNumber: Type.Optional(
      Type.String({ description: 'Receipt or kitchen number of the menu item' }),
    ),
    Variations: Type.Optional(
      Type.Array(VariationResponseSchema, {
        description: 'Variations applicable to the menu item',
      }),
    ),
  },
  {
    ref: 'MenuEditResponse',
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
  },
)

export type MenuEditResponse = Static<typeof MenuEditResponseSchema>

export const MenuAllEditsResponseSchema = Type.Array(MenuEditResponseSchema, {
  ref: 'MenuAllEditsResponse',
  description: 'All pending changes',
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
})

export type MenuAllEditsResponse = Static<typeof MenuAllEditsResponseSchema>

export const MergedProductSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([Type.String({ description: 'The id of the product' }), Type.Null()]),
    ),
    ids: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), { description: 'Deprecated, not in use', deprecated: true }),
        Type.Null(),
      ]),
    ),
    isOffline: Type.Optional(Type.Boolean({ description: 'Is this product offline?' })),
    name: Type.Optional(Type.Union([Type.String({ description: 'Product name' }), Type.Null()])),
  },
  { ref: 'MergedProduct', additionalProperties: false },
)

export type MergedProduct = Static<typeof MergedProductSchema>

export const ProductGroupSchema = Type.Object(
  {
    products: Type.Optional(
      Type.Union([
        Type.Array(MergedProductSchema, { description: 'List of products' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ProductGroup', additionalProperties: false },
)

export type ProductGroup = Static<typeof ProductGroupSchema>

export const MenuCategorySchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Description of category', readOnly: true }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of category', readOnly: true }), Type.Null()]),
    ),
    productGroups: Type.Optional(
      Type.Union([
        Type.Array(ProductGroupSchema, { description: 'Product group', readOnly: true }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MenuCategory', additionalProperties: false },
)

export type MenuCategory = Static<typeof MenuCategorySchema>

export const MenuIngestionResponseSchema = Type.Object(
  {
    correlationId: Type.Optional(
      Type.String({ description: 'An ID for the asynchronous operation to ingest the menu' }),
    ),
  },
  {
    ref: 'MenuIngestionResponse',
    examples: [{ correlationId: '64bef5ee-7265-47f8-9aee-28bc74f00b13' }],
  },
)

export type MenuIngestionResponse = Static<typeof MenuIngestionResponseSchema>

export const MenuItemDetailsResponseSchema = Type.Object(
  {
    Category: Type.Optional(CategoryResponseSchema),
    Description: Type.Optional(Type.String({ description: 'Description of the menu item' })),
    HasPendingChange: Type.Optional(
      Type.Boolean({ description: 'Whether the item has pending changes' }),
    ),
    Id: Type.Optional(Type.String({ description: 'Id of the menu item' })),
    IsDeal: Type.Optional(Type.Boolean({ description: 'Is a deal' })),
    Labels: Type.Optional(Type.Array(Type.String(), { description: 'Labels of the menu item' })),
    Name: Type.Optional(Type.String({ description: 'Name of the menu item' })),
    OptionGroups: Type.Optional(
      Type.Array(ModifierGroupResponseSchema, { description: 'Option groups of the menu item' }),
    ),
    PreferenceGroups: Type.Optional(
      Type.Array(ModifierGroupResponseSchema, {
        description: 'Preference groups of the menu item',
      }),
    ),
    ReceiptNumber: Type.Optional(
      Type.String({ description: 'The receipt or kitchen number of the menu item' }),
    ),
    Variations: Type.Optional(
      Type.Array(VariationResponseSchema, {
        description: 'Variations applicable to the menu item',
      }),
    ),
  },
  {
    ref: 'MenuItemDetailsResponse',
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
  },
)

export type MenuItemDetailsResponse = Static<typeof MenuItemDetailsResponseSchema>

export const MenuItemResponseSchema = Type.Object(
  {
    Description: Type.Optional(Type.String({ description: 'Description of the menu item' })),
    HasPendingChange: Type.Optional(
      Type.Boolean({ description: 'Whether the item has pending changes' }),
    ),
    Id: Type.Optional(Type.String({ description: 'Id of the menu item' })),
    IsDeal: Type.Optional(Type.Boolean({ description: 'Is a deal' })),
    Labels: Type.Optional(Type.Array(Type.String(), { description: 'Labels of the menu item' })),
    Name: Type.Optional(Type.String({ description: 'Name of the menu item' })),
    ReceiptNumber: Type.Optional(
      Type.String({ description: 'The receipt or kitchen number of the menu item' }),
    ),
    Variations: Type.Optional(
      Type.Array(VariationResponseSchema, {
        description: 'Variations applicable to the menu item',
      }),
    ),
  },
  {
    ref: 'MenuItemResponse',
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
  },
)

export type MenuItemResponse = Static<typeof MenuItemResponseSchema>

export const MenuItemVariationResponseSchema = Type.Object(
  {
    MenuItemId: Type.Optional(Type.String({ description: 'Id of the menu item' })),
    PreferenceGroupsIds: Type.Optional(
      Type.Array(Type.Integer(), { description: 'List of Preference Group Ids' }),
    ),
    UnitsOfferedInDealGroup: Type.Optional(
      Type.Integer({ description: 'Units offered in deal group' }),
    ),
    VariationId: Type.Optional(Type.String({ description: 'Id of the variation' })),
  },
  {
    ref: 'MenuItemVariationResponse',
    examples: [
      {
        MenuItemId: '1',
        PreferenceGroupsIds: [4, 5],
        UnitsOfferedInDealGroup: 3,
        VariationId: '9',
      },
    ],
  },
)

export type MenuItemVariationResponse = Static<typeof MenuItemVariationResponseSchema>

export const MenuRecommendationsRequestSchema = Type.Object(
  {
    orderRequestDetails: Type.Object(
      {
        dayOfWeek: Type.Optional(
          Type.Union(
            [
              Type.Literal('sunday'),
              Type.Literal('monday'),
              Type.Literal('tuesday'),
              Type.Literal('wednesday'),
              Type.Literal('thursday'),
              Type.Literal('friday'),
              Type.Literal('saturday'),
            ],
            { description: 'The day of the week that the order is placed for.' },
          ),
        ),
        orderedForTime: Type.Optional(
          Type.String({
            format: 'time',
            description:
              'The time, local to restaurant, in ISO 8601 format, that the order is requested for. If the ordered for time is not known at the point of this request then the time should be the current local time.\n',
          }),
        ),
        serviceType: Type.Optional(
          Type.Union([Type.Literal('collection'), Type.Literal('delivery')], {
            description: 'The service type, "collection" or "delivery".',
          }),
        ),
      },
      { description: 'Defines the time and service type for which the order is requested.' },
    ),
    restaurantId: Type.String({
      description: 'The id of the restaurant that the recommendations are for.',
    }),
  },
  {
    ref: 'MenuRecommendationsRequest',
    description: 'Describes a request for dish recommendations for a particular restaurant menu.',
  },
)

export type MenuRecommendationsRequest = Static<typeof MenuRecommendationsRequestSchema>

export const MenuRecommendationsResponseSchema = Type.Object(
  {
    themes: Type.Array(
      Type.Object({
        id: Type.Optional(Type.String({ description: 'Unique identifier for the theme.' })),
        recommendations: Type.Optional(
          Type.Array(
            Type.Object({
              confidence: Type.Optional(
                Type.Number({ description: 'Recommendation confidence score.' }),
              ),
              productId: Type.Optional(
                Type.String({ description: 'ID of a product/dish being recommended.' }),
              ),
              type: Type.Optional(
                Type.String({
                  description: 'Describes the type of recommendation, i.e. popular, healthy.',
                }),
              ),
            }),
            {
              minItems: 0,
              maxItems: 20,
              description: 'List of dish recommendations for the theme.',
            },
          ),
        ),
      }),
      {
        minItems: 0,
        maxItems: 10,
        description:
          'List of the themes of the recommendations, i.e. personal favourites, most popular, etc.',
      },
    ),
  },
  { ref: 'MenuRecommendationsResponse', description: 'Contains menu dish recommendations.' },
)

export type MenuRecommendationsResponse = Static<typeof MenuRecommendationsResponseSchema>

export const MergedMenuCardSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), MenuCategorySchema, {
          description:
            'Menu items of the restaurant with offline/online statuses grouped by category',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MergedMenuCard', additionalProperties: false },
)

export type MergedMenuCard = Static<typeof MergedMenuCardSchema>

export const MergedMenuResponseSchema = Type.Object(
  { menuCard: Type.Optional(MergedMenuCardSchema) },
  { ref: 'MergedMenuResponse', additionalProperties: false },
)

export type MergedMenuResponse = Static<typeof MergedMenuResponseSchema>

export const MissingItemSchema = Type.Object(
  {
    itemReference: Type.Optional(
      Type.Union([Type.String({ description: 'Product reference of missing item' }), Type.Null()]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the missing item' }), Type.Null()]),
    ),
    quantity: Type.Optional(Type.Integer({ description: 'Number of items missing' })),
    refundAmount: Type.Optional(Type.Number({ description: 'Total cost of missing item' })),
  },
  { ref: 'MissingItem', additionalProperties: false },
)

export type MissingItem = Static<typeof MissingItemSchema>

export const MissingItemClaimStatusSchema = Type.Union(
  [
    Type.Literal('Unknown'),
    Type.Literal('Pending'),
    Type.Literal('Viewed'),
    Type.Literal('RefundAccepted'),
    Type.Literal('RefundRefused'),
  ],
  { ref: 'MissingItemClaimStatus', description: 'Status of missing item claim' },
)

export type MissingItemClaimStatus = Static<typeof MissingItemClaimStatusSchema>

export const MissingItemClaimSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([Type.String({ description: 'Id of the missing item claim' }), Type.Null()]),
    ),
    missingItems: Type.Optional(
      Type.Union([
        Type.Array(MissingItemSchema, { description: 'Items that are missing' }),
        Type.Null(),
      ]),
    ),
    refundRefusedReasonCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Reason for refusing if status is refused' }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(MissingItemClaimStatusSchema),
    totalAmount: Type.Optional(Type.Number({ description: 'Total cost of the claim' })),
    totalNumberItems: Type.Optional(
      Type.Integer({ description: 'Total quantity of items in the claim' }),
    ),
  },
  { ref: 'MissingItemClaim', additionalProperties: false },
)

export type MissingItemClaim = Static<typeof MissingItemClaimSchema>

export const NotFoundMarketingResponseSchema = MarketingErrorResponseSchema

export type NotFoundMarketingResponse = Static<typeof NotFoundMarketingResponseSchema>

export const NutritionalSchema = Type.Object(
  {
    alcohol: Type.Optional(
      Type.Object(
        {
          unit: Type.Optional(Type.String({ description: 'Unit of the item' })),
          value: Type.Optional(
            Type.Union([Type.Number({ description: 'Value of the item' }), Type.Null()]),
          ),
        },
        { description: 'Alcohol by volume value for product' },
      ),
    ),
    caffeine: Type.Optional(
      Type.Object(
        {
          unit: Type.Optional(Type.String({ description: 'Unit of the item' })),
          value: Type.Optional(
            Type.Union([Type.Number({ description: 'Value of the item' }), Type.Null()]),
          ),
        },
        { description: 'Caffeine milligram value for product' },
      ),
    ),
    calories: Type.Optional(
      Type.Object(
        {
          unit: Type.Optional(Type.String({ description: 'Unit of the item' })),
          value: Type.Optional(
            Type.Union([Type.Number({ description: 'Value of the item' }), Type.Null()]),
          ),
        },
        { description: 'Calories value for product' },
      ),
    ),
    carbohydrate: Type.Optional(
      Type.Object(
        {
          unit: Type.Optional(Type.String({ description: 'Unit of the item' })),
          value: Type.Optional(
            Type.Union([Type.Number({ description: 'Value of the item' }), Type.Null()]),
          ),
        },
        { description: 'Carbohydrate value for product' },
      ),
    ),
    energy: Type.Optional(
      Type.Object(
        {
          unit: Type.Optional(Type.String({ description: 'Unit of the item' })),
          value: Type.Optional(
            Type.Union([Type.Number({ description: 'Value of the item' }), Type.Null()]),
          ),
        },
        { description: 'Energy value for product' },
      ),
    ),
    fat: Type.Optional(
      Type.Object(
        {
          unit: Type.Optional(Type.String({ description: 'Unit of the item' })),
          value: Type.Optional(
            Type.Union([Type.Number({ description: 'Value of the item' }), Type.Null()]),
          ),
        },
        { description: 'Fat value for product' },
      ),
    ),
    fattyAcidTotal: Type.Optional(
      Type.Object(
        {
          unit: Type.Optional(Type.String({ description: 'Unit of the item' })),
          value: Type.Optional(
            Type.Union([Type.Number({ description: 'Value of the item' }), Type.Null()]),
          ),
        },
        { description: 'Fatty Acid value for product' },
      ),
    ),
    protein: Type.Optional(
      Type.Object(
        {
          unit: Type.Optional(Type.String({ description: 'Unit of the item' })),
          value: Type.Optional(
            Type.Union([Type.Number({ description: 'Value of the item' }), Type.Null()]),
          ),
        },
        { description: 'Protein value for product' },
      ),
    ),
    salt: Type.Optional(
      Type.Object(
        {
          unit: Type.Optional(Type.String({ description: 'Unit of the item' })),
          value: Type.Optional(
            Type.Union([Type.Number({ description: 'Value of the item' }), Type.Null()]),
          ),
        },
        { description: 'Salt value for product' },
      ),
    ),
    sodium: Type.Optional(
      Type.Object(
        {
          unit: Type.Optional(Type.String({ description: 'Unit of the item' })),
          value: Type.Optional(
            Type.Union([Type.Number({ description: 'Value of the item' }), Type.Null()]),
          ),
        },
        { description: 'Sodium value for product' },
      ),
    ),
    sugar: Type.Optional(
      Type.Object(
        {
          unit: Type.Optional(Type.String({ description: 'Unit of the item' })),
          value: Type.Optional(
            Type.Union([Type.Number({ description: 'Value of the item' }), Type.Null()]),
          ),
        },
        { description: 'Sugar value for product' },
      ),
    ),
  },
  {
    ref: 'Nutritional',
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
  },
)

export type Nutritional = Static<typeof NutritionalSchema>

export const PartnerConsumerSegmentSchema = Type.Union(
  [Type.Literal('All'), Type.Literal('NewToRestaurant')],
  { ref: 'PartnerConsumerSegment' },
)

export type PartnerConsumerSegment = Static<typeof PartnerConsumerSegmentSchema>

export const PartnerOfferTypeSchema = Type.Union(
  [
    Type.Literal('Percent'),
    Type.Literal('FreeItem'),
    Type.Literal('Bogof'),
    Type.Literal('StampCard'),
  ],
  { ref: 'PartnerOfferType' },
)

export type PartnerOfferType = Static<typeof PartnerOfferTypeSchema>

export const OfferSchema = Type.Object(
  {
    campaignId: Type.Optional(
      Type.Union([Type.String({ description: 'Campaign id' }), Type.Null()]),
    ),
    consumerSegment: Type.Optional(PartnerConsumerSegmentSchema),
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('Sunday'),
          Type.Literal('Monday'),
          Type.Literal('Tuesday'),
          Type.Literal('Wednesday'),
          Type.Literal('Thursday'),
          Type.Literal('Friday'),
          Type.Literal('Saturday'),
        ],
        { description: 'Day of week to run the offer' },
      ),
    ),
    discountAmount: Type.Optional(Type.Number({ description: 'Amount of the discount' })),
    endTime: Type.Optional(
      Type.Union([
        Type.String({ format: 'time', description: 'Timestamp when offer ends during the day' }),
        Type.Null(),
      ]),
    ),
    freeProducts: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            id: Type.Optional(
              Type.String({ description: 'The unique identifier of the product.' }),
            ),
            modifiers: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object({
                    modifierId: Type.Optional(
                      Type.String({ description: 'The unique identifier of the modifier.' }),
                    ),
                    quantity: Type.Optional(
                      Type.Integer({ description: 'The required quantity of the modifier.' }),
                    ),
                  }),
                  { description: 'The collection of preselected modifiers for the item.' },
                ),
                Type.Null(),
              ]),
            ),
          }),
          { description: 'The product that gets 100% discount applied' },
        ),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ description: 'Internal id of the offer' })),
    offerDescription: Type.Optional(
      Type.Union([Type.String({ description: 'The description of the offer.' }), Type.Null()]),
    ),
    offerType: Type.Optional(PartnerOfferTypeSchema),
    qualifyingProductIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'One of those products needed to be included in the collection of products to make offer applicable',
        }),
        Type.Null(),
      ]),
    ),
    qualifyingValue: Type.Optional(
      Type.Union([
        Type.Object(
          {
            currency: Type.Optional(
              Type.String({ description: 'Currency code in ISO 4217 format' }),
            ),
            value: Type.Optional(Type.Integer({ description: 'Smallest unit of local currency' })),
          },
          { description: 'Minimum qualifying value for offer to be applied' },
        ),
        Type.Null(),
      ]),
    ),
    startTime: Type.Optional(
      Type.Union([
        Type.String({ format: 'time', description: 'Timestamp when offer starts during the day' }),
        Type.Null(),
      ]),
    ),
    validFrom: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date when offer starts' }),
    ),
    validTo: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'The date when offer ends' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Offer',
    description: 'The object representing offer entry',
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
  },
)

export type Offer = Static<typeof OfferSchema>

export const OfferCampaignSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description: 'Calculated, is the campaign enabled and within start and end date',
        readOnly: true,
      }),
    ),
    daysOfWeek: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Sunday'),
          Type.Literal('Monday'),
          Type.Literal('Tuesday'),
          Type.Literal('Wednesday'),
          Type.Literal('Thursday'),
          Type.Literal('Friday'),
          Type.Literal('Saturday'),
        ]),
        { uniqueItems: true, description: 'Days of week to run the campaign' },
      ),
    ),
    discountAmount: Type.Optional(Type.Number({ description: 'Amount of the discount' })),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Is the offer campaign allowed to be active', readOnly: false }),
    ),
    end: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date when offer campaign ends',
          readOnly: false,
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ description: 'Internal id of the offer campaign' })),
    qualifyingValue: Type.Optional(
      Type.Object(
        {
          currency: Type.Optional(Type.String({ description: 'Currency code in ISO 4217 format' })),
          value: Type.Optional(Type.Integer({ description: 'Smallest unit of local currency' })),
        },
        { description: 'qualifying value for a given offer template' },
      ),
    ),
    start: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date when offer campaign starts',
          readOnly: false,
        }),
        Type.Null(),
      ]),
    ),
    subscribed: Type.Optional(
      Type.Boolean({ description: 'Is restaurant subscribed to this campaign', readOnly: true }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('CheekyCampaign'),
          Type.Literal('DonationCampaign'),
          Type.Literal('FastMovingGoodsCampaign'),
        ],
        { description: 'Type of the offer campaign' },
      ),
    ),
  },
  {
    ref: 'OfferCampaign',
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
  },
)

export type OfferCampaign = Static<typeof OfferCampaignSchema>

export const OfferTemplateSchema = Type.Object(
  {
    consumerSegment: Type.Optional(PartnerConsumerSegmentSchema),
    discountValue: Type.Optional(Type.Number({ description: 'Amount of the discount' })),
    id: Type.Optional(Type.Integer({ description: 'Internal id of the offer template' })),
    maxQualifyingValue: Type.Optional(
      Type.Object(
        {
          currency: Type.Optional(Type.String({ description: 'Currency code in ISO 4217 format' })),
          value: Type.Optional(Type.Integer({ description: 'Smallest unit of local currency' })),
        },
        { description: 'Maximum qualifying value for a given offer template' },
      ),
    ),
    offerType: Type.Optional(PartnerOfferTypeSchema),
  },
  {
    ref: 'OfferTemplate',
    examples: [
      {
        consumerSegment: 'All',
        discountValue: 15,
        id: 333,
        maxQualifyingValue: { currency: 'GBP', value: 5000 },
        offerType: 'Percent',
      },
    ],
  },
)

export type OfferTemplate = Static<typeof OfferTemplateSchema>

export const OfflineItemsRequestSchema = Type.Object(
  {
    modifierIds: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 0,
        maxItems: 25,
        description: 'Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
    ),
    nextAvailableAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time when items will be brought back online (ISO-8601 Date Time UTC).',
      }),
    ),
    variationIds: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 0,
        maxItems: 25,
        description: 'Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
    ),
  },
  {
    ref: 'OfflineItemsRequest',
    examples: [
      {
        modifierIds: ['777', '888', '999'],
        nextAvailableAt: '2021-01-01T05:00:00.0000000Z',
        variationIds: ['111', '222', '333'],
      },
    ],
  },
)

export type OfflineItemsRequest = Static<typeof OfflineItemsRequestSchema>

export const OrderpadOfflineProductSchema = Type.Object(
  {
    createdBy: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Application which requested operation e.g. Orderpad, RestaurantApp',
        }),
        Type.Null(),
      ]),
    ),
    createdOn: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time in ISO 8601 format taken offline',
      }),
    ),
    nextAvailableAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Date and time in ISO 8601 format when item will be brought back online',
        }),
        Type.Null(),
      ]),
    ),
    productId: Type.Optional(
      Type.Union([Type.String({ description: 'The id of the menu item' }), Type.Null()]),
    ),
    restaurantId: Type.Optional(Type.Integer({ description: 'The Id of the restaurant' })),
  },
  { ref: 'OrderpadOfflineProduct', additionalProperties: false },
)

export type OrderpadOfflineProduct = Static<typeof OrderpadOfflineProductSchema>

export const OfflineProductsResponseSchema = Type.Object(
  {
    offlineProducts: Type.Optional(
      Type.Union([
        Type.Array(OrderpadOfflineProductSchema, {
          description: 'Array of men items which are offline currently',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OfflineProductsResponse', additionalProperties: false },
)

export type OfflineProductsResponse = Static<typeof OfflineProductsResponseSchema>

export const OfflineRestaurantsRequestModelSchema = Type.Object(
  {
    allowRestaurantOverride: Type.Boolean({
      description:
        'Whether a restaurant should be allowed to delete this event, regardless of who raised it.',
    }),
    category: Type.Optional(
      Type.String({
        description:
          'A free text category used to group multiple events. This field is not intended to be used by clients.',
        deprecated: true,
      }),
    ),
    duration: Type.Optional(
      Type.String({
        description:
          'Either a timespan in the HH:mm format or `untilTomorrow` (this will be the next day at 4:30 am +/- 10 minutes local time). Note if both duration and `endDate` are specified duration takes precedence.',
      }),
    ),
    endDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          minLength: 1,
          description: 'ISO 8601 format of the end datetime of the offline event.',
        }),
        Type.Null(),
      ]),
    ),
    legacyTempOfflineType: Type.Optional(LegacyTempOfflineStatusSchema),
    name: Type.String({ description: 'Name of the offline event to be created.' }),
    reason: Type.String({ description: 'The reason for creating the offline event.' }),
    restaurantIds: Type.String({
      description:
        'A comma separated list of the IDs of the restaurants to include in the offline event. No limit to the number accepted by the endpoint, but unexpected behaviour mat occur at more than 500 IDs.',
    }),
    startDate: Type.String({
      format: 'date-time',
      minLength: 1,
      description: 'ISO 8601 format of the start datetime of the offline event.',
    }),
  },
  {
    ref: 'OfflineRestaurantsRequestModel',
    additionalProperties: false,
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
  },
)

export type OfflineRestaurantsRequestModel = Static<typeof OfflineRestaurantsRequestModelSchema>

export const OnlineItemsRequestSchema = Type.Object(
  {
    modifierIds: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 0,
        maxItems: 25,
        description: 'Modifier identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
    ),
    variationIds: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 0,
        maxItems: 25,
        description: 'Variation identifiers. Maximum sum of 25 Variation and Modifier IDs.',
      }),
    ),
  },
  {
    ref: 'OnlineItemsRequest',
    examples: [{ modifierIds: ['777', '888', '999'], variationIds: ['111', '222', '333'] }],
  },
)

export type OnlineItemsRequest = Static<typeof OnlineItemsRequestSchema>

export const OptimizelyDataSchema = Type.Object(
  {
    cdnUrl: Type.Optional(
      Type.Union([
        Type.String({ description: 'Location of the Optimizely data file' }),
        Type.Null(),
      ]),
    ),
    dataFileRevision: Type.Optional(
      Type.Integer({ description: 'The index of the Optimizely revision' }),
    ),
  },
  { ref: 'OptimizelyData', additionalProperties: false },
)

export type OptimizelyData = Static<typeof OptimizelyDataSchema>

export const OrderGeoPositionSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({ description: "The latitude value of the customer's Geoposition." }),
    ),
    longitude: Type.Optional(
      Type.Number({ description: "The longitude value of the customer's Geoposition." }),
    ),
  },
  {
    ref: 'OrderGeoPosition',
    description: 'Geoposition object containing latitude and longitude values.',
  },
)

export type OrderGeoPosition = Static<typeof OrderGeoPositionSchema>

export const OrderAddressSuccessResponseSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Array(Type.String(), {
        description: "An array of strings containing lines of the customer's order address.",
      }),
    ),
    city: Type.Optional(
      Type.String({
        description: "String value containing the city name of the customer's order address.",
      }),
    ),
    email: Type.Optional(Type.String({ description: "The customer's email address." })),
    geoPosition: Type.Optional(Type.Union([OrderGeoPositionSchema, Type.Null()])),
    name: Type.Optional(Type.String({ description: "The customer's name." })),
    phoneNumber: Type.Optional(Type.String({ description: "The customer's phone number." })),
    polygonName: Type.Optional(
      Type.String({
        description:
          "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
      }),
    ),
    postCode: Type.Optional(
      Type.String({
        description: "String value containing the postcode of the customer's order address.",
      }),
    ),
    serviceType: Type.Optional(
      Type.Union([Type.Literal('delivery'), Type.Literal('collection')], {
        description: 'Service Type associated with the order details.',
      }),
    ),
  },
  {
    ref: 'OrderAddressSuccessResponse',
    description: 'The response object after successfully updating an order address.',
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
  },
)

export type OrderAddressSuccessResponse = Static<typeof OrderAddressSuccessResponseSchema>

export const OrderEligibleForRestaurantCompensationSchema = Type.Object(
  {
    IsEligible: Type.Optional(
      Type.Boolean({
        description: 'Flag that informs if the cancelled order is eligible for compensation',
      }),
    ),
    OrderId: Type.Optional(Type.String({ description: 'Id for the order' })),
  },
  {
    ref: 'OrderEligibleForRestaurantCompensation',
    examples: [{ IsEligible: true, OrderId: 'c9639af6-04a3-4376-bb4b-5e95cc8b80eb' }],
  },
)

export type OrderEligibleForRestaurantCompensation = Static<
  typeof OrderEligibleForRestaurantCompensationSchema
>

export const OrderHistoryItemSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union([
        Type.String({ description: 'Additional information about status update' }),
        Type.Null(),
      ]),
    ),
    occurredAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'ISO 8601 Date/Time of status update' }),
    ),
    orderState: Type.Optional(ClientOrderStateSchema),
    updatedBy: Type.Optional(
      Type.Union([Type.String({ description: 'User who made the status update' }), Type.Null()]),
    ),
  },
  { ref: 'OrderHistoryItem', additionalProperties: false },
)

export type OrderHistoryItem = Static<typeof OrderHistoryItemSchema>

export const OrderItemAccessorySchema = Type.Object(
  {
    accessoryName: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the accessory' }), Type.Null()]),
    ),
    groupId: Type.Optional(Type.Integer({ description: 'Group id of the accessory' })),
    id: Type.Optional(
      Type.Union([Type.String({ description: 'Id of the accessory' }), Type.Null()]),
    ),
    itemReference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Item reference uniquely identifying a product on the menu but not basket instance of a product',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the accessory' }), Type.Null()]),
    ),
    quantity: Type.Optional(Type.Integer({ description: 'Quantity of accessories' })),
    totalPrice: Type.Optional(Type.Number({ description: 'Total price of the accessory' })),
  },
  { ref: 'OrderItemAccessory', additionalProperties: false },
)

export type OrderItemAccessory = Static<typeof OrderItemAccessorySchema>

export const OrderItemSchema = Type.Cyclic(
  {
    OrderItemSchema: Type.Object(
      {
        basketIds: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "Array of basket id's that make up the item. Can be multiple due to Zeus' grouping of items",
            }),
            Type.Null(),
          ]),
        ),
        comment: Type.Optional(
          Type.Union([Type.String({ description: 'Additional comments' }), Type.Null()]),
        ),
        id: Type.Optional(
          Type.Union([Type.String({ description: 'Basket Id of the order item' }), Type.Null()]),
        ),
        itemReference: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Item reference uniquely identifying a product on the menu but not basket instance of a product',
            }),
            Type.Null(),
          ]),
        ),
        menuIdentifier: Type.Optional(
          Type.Union([Type.String({ description: 'Just Eat menu identifier' }), Type.Null()]),
        ),
        menuNumber: Type.Optional(
          Type.Union([Type.String({ description: 'Just Eat menu number' }), Type.Null()]),
        ),
        name: Type.Optional(
          Type.Union([Type.String({ description: 'Name of the item' }), Type.Null()]),
        ),
        orderItemAccessories: Type.Optional(
          Type.Union([
            Type.Array(OrderItemAccessorySchema, {
              description: 'Array of accessories for this item',
            }),
            Type.Null(),
          ]),
        ),
        orderItems: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('OrderItemSchema'), {
              description: 'Array of sub items for this item',
            }),
            Type.Null(),
          ]),
        ),
        productCategory: Type.Optional(
          Type.Union([Type.String({ description: 'Just Eat product category' }), Type.Null()]),
        ),
        productTypeId: Type.Optional(Type.Integer({ description: 'Just Eat product type id' })),
        quantity: Type.Optional(Type.Integer({ description: 'Quantity of the item' })),
        totalPrice: Type.Optional(Type.Number({ description: 'Total price of this item' })),
      },
      { additionalProperties: false },
    ),
  },
  'OrderItemSchema',
  { ref: 'OrderItem' },
)

export type OrderItem = Static<typeof OrderItemSchema>

export const OrderNumberValiditySchema = Type.Object(
  {
    ComparisonOperator: Type.Optional(
      Type.Union([
        Type.String({ description: 'The comparison operator (e.g. >, <, ==)' }),
        Type.Null(),
      ]),
    ),
    NumberOfOrders: Type.Optional(
      Type.Integer({ description: 'The number of orders for the comparison' }),
    ),
  },
  { ref: 'OrderNumberValidity', additionalProperties: false },
)

export type OrderNumberValidity = Static<typeof OrderNumberValiditySchema>

export const OrderTypeSchema = Type.Union(
  [Type.Literal('Collection'), Type.Literal('Delivery'), Type.Literal('Unknown')],
  { ref: 'OrderType', description: 'Type of order' },
)

export type OrderType = Static<typeof OrderTypeSchema>

export const PaymentInfoSchema = Type.Object(
  {
    accountCreditAmount: Type.Optional(
      Type.Number({ description: 'Total amount paid for with account credit' }),
    ),
    cardAmount: Type.Optional(Type.Number({ description: 'Amount paid by card' })),
    cardFee: Type.Optional(Type.Number({ description: 'Card fee for the order' })),
    cardNumberLast4Digits: Type.Optional(
      Type.Union([Type.String({ description: 'Last 4 digits of the payment card' }), Type.Null()]),
    ),
    currency: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the currency used for the order' }),
        Type.Null(),
      ]),
    ),
    deliveryCharge: Type.Optional(
      Type.Number({ description: 'Amount of cost that comes from delivery' }),
    ),
    discount: Type.Optional(Type.Number({ description: 'Total amount of discount' })),
    discountSource: Type.Optional(
      Type.Union([
        Type.String({ description: 'Source of discount (i.e. Just Eat or restaurant funded)' }),
        Type.Null(),
      ]),
    ),
    feeText: Type.Optional(
      Type.Union([
        Type.String({ description: 'Type of fee (`spanner`, `card`, `servicecharge`)' }),
        Type.Null(),
      ]),
    ),
    isCashPayment: Type.Optional(Type.Boolean({ description: 'Is it a cash order' })),
    leftToPay: Type.Optional(
      Type.Number({
        description:
          'Amount left for customer to pay in cash after all vouchers and discounts removed from total',
      }),
    ),
    taxes: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Number(), { description: 'Tax information for the order' }),
        Type.Null(),
      ]),
    ),
    totalPrice: Type.Optional(Type.Number({ description: 'Total price of the order' })),
    voucherAmount: Type.Optional(
      Type.Number({ description: 'Total amount paid for with a voucher' }),
    ),
  },
  { ref: 'PaymentInfo', additionalProperties: false },
)

export type PaymentInfo = Static<typeof PaymentInfoSchema>

export const RestaurantInfoSchema = Type.Object(
  {
    addressCity: Type.Optional(
      Type.Union([Type.String({ description: 'Restaurant address city' }), Type.Null()]),
    ),
    addressLine1: Type.Optional(
      Type.Union([Type.String({ description: 'Restaurant address line 1' }), Type.Null()]),
    ),
    geoLocation: Type.Optional(
      Type.Union([
        Type.Union([GeoLocationSchema], { description: 'Restaurant geolocation' }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.Union([Type.String({ description: 'Restaurant name' }), Type.Null()])),
    phoneNumber: Type.Optional(
      Type.Union([Type.String({ description: 'Restaurant phone number' }), Type.Null()]),
    ),
    postalCode: Type.Optional(
      Type.Union([Type.String({ description: 'Restaurant name' }), Type.Null()]),
    ),
    vatRegistrationNumber: Type.Optional(
      Type.Union([Type.String({ description: 'Restaurant VAT registration number' }), Type.Null()]),
    ),
    website: Type.Optional(
      Type.Union([Type.String({ description: 'Restaurant website' }), Type.Null()]),
    ),
  },
  { ref: 'RestaurantInfo', additionalProperties: false },
)

export type RestaurantInfo = Static<typeof RestaurantInfoSchema>

export const PartnerInfoSchema = Type.Object(
  {
    friendlyOrderReference: Type.Optional(
      Type.Union([Type.String({ description: 'Friendly order reference' }), Type.Null()]),
    ),
    orderReference: Type.Optional(
      Type.Union([
        Type.String({ description: 'Reference that partner uses to identify the order' }),
        Type.Null(),
      ]),
    ),
    partnerId: Type.Optional(
      Type.Union([Type.String({ description: 'Partner id of the source' }), Type.Null()]),
    ),
    partnerName: Type.Optional(
      Type.Union([Type.String({ description: 'Partner name of the source' }), Type.Null()]),
    ),
    source: Type.Optional(
      Type.Union([
        Type.String({ description: 'Where did the order originate (Just Eat, third party etc.)' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PartnerInfo', additionalProperties: false },
)

export type PartnerInfo = Static<typeof PartnerInfoSchema>

export const OrderPadClientOrderSchema = Type.Object(
  {
    acceptedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 Date/Time order was accepted by the restaurant',
      }),
    ),
    acceptedFor: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 Date/Time time due at the point of acceptance',
      }),
    ),
    addressLines: Type.Optional(
      Type.Union([Type.Array(Type.String(), { description: 'Customer address' }), Type.Null()]),
    ),
    asSoonAsPossible: Type.Optional(
      Type.Boolean({ description: 'Will be false if order was a preorder' }),
    ),
    attemptedDeliveryQuery: Type.Optional(Type.Union([AttemptedDeliveryQuerySchema, Type.Null()])),
    badItemClaims: Type.Optional(
      Type.Union([
        Type.Array(BadItemClaimSchema, {
          description: 'A list of bad item claims attached to the order',
        }),
        Type.Null(),
      ]),
    ),
    cancellationInfo: Type.Optional(Type.Union([CancellationInfoSchema, Type.Null()])),
    cancelledAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'ISO 8601 Date/Time order was cancelled' }),
    ),
    city: Type.Optional(Type.Union([Type.String({ description: 'Customer city' }), Type.Null()])),
    customerId: Type.Optional(
      Type.Union([Type.String({ description: 'Platform customer id' }), Type.Null()]),
    ),
    customerNote: Type.Optional(
      Type.Union([Type.String({ description: 'Customer added notes' }), Type.Null()]),
    ),
    deliveredAt: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'ISO 8601 Date/Time order was delivered' }),
        Type.Null(),
      ]),
    ),
    deliveryDriverInfo: Type.Optional(Type.Union([DeliveryDriverInfoSchema, Type.Null()])),
    deliveryDriverUsername: Type.Optional(
      Type.Union([
        Type.String({ description: 'Delivery drivers user name (usually their phone number)' }),
        Type.Null(),
      ]),
    ),
    deliveryNote: Type.Optional(
      Type.Union([Type.String({ description: 'Delivery specific notes' }), Type.Null()]),
    ),
    eposState: Type.Optional(EposStateSchema),
    estimatedDeliveryTimeInSeconds: Type.Optional(
      Type.Integer({ description: 'How long until order will be delivered in seconds (RDS only)' }),
    ),
    estimatedHandoverTimeInSeconds: Type.Optional(
      Type.Integer({
        description: 'How long until order needs to be handed over to driver in seconds (RDS only)',
      }),
    ),
    externalCustomerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Customer id restaurants can use to identify customer' }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Id used to identify the order in Zeus' }),
        Type.Null(),
      ]),
    ),
    isPreorder: Type.Optional(Type.Boolean({ description: 'Whether order is a preorder' })),
    isRdsOrder: Type.Optional(
      Type.Boolean({ description: 'Will be true if delivery is being arranged by Just Eat' }),
    ),
    lateOrderCompensationQuery: Type.Optional(
      Type.Union([LateOrderCompensationQuerySchema, Type.Null()]),
    ),
    lateOrderInfo: Type.Optional(Type.Union([LateOrderInfoSchema, Type.Null()])),
    location: Type.Optional(Type.Union([GeoLocationSchema, Type.Null()])),
    missingItemClaims: Type.Optional(
      Type.Union([
        Type.Array(MissingItemClaimSchema, {
          description: 'A list of missing item claims attached to the order',
        }),
        Type.Null(),
      ]),
    ),
    modernId: Type.Optional(
      Type.Union([Type.String({ description: 'Just Eat modern order id' }), Type.Null()]),
    ),
    name: Type.Optional(Type.Union([Type.String({ description: 'Customer name' }), Type.Null()])),
    notes: Type.Optional(
      Type.Union([Type.String({ description: 'General order notes' }), Type.Null()]),
    ),
    orderHistory: Type.Optional(
      Type.Union([
        Type.Array(OrderHistoryItemSchema, {
          description: 'Ordered history of status updates to the order and when they happened',
        }),
        Type.Null(),
      ]),
    ),
    orderItems: Type.Optional(
      Type.Union([
        Type.Array(OrderItemSchema, { description: 'A list of order items' }),
        Type.Null(),
      ]),
    ),
    orderState: Type.Optional(ClientOrderStateSchema),
    orderType: Type.Optional(OrderTypeSchema),
    paymentInfo: Type.Optional(Type.Union([PaymentInfoSchema, Type.Null()])),
    phone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Customer phone number (will be phone masking number in markets when enabled)',
        }),
        Type.Null(),
      ]),
    ),
    phoneMaskingCode: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Code to use when calling customer phone masking number about this order',
        }),
        Type.Null(),
      ]),
    ),
    postcode: Type.Optional(
      Type.Union([Type.String({ description: 'Customer postcode' }), Type.Null()]),
    ),
    preferredTimeDue: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Current agreed delivery time of the order',
      }),
    ),
    prepareOrderFor: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'ISO 8601 Date/Time when order should be prepared for',
        }),
        Type.Null(),
      ]),
    ),
    previousOrders: Type.Optional(
      Type.Union([
        Type.String({ description: 'Number of previous Just Eat orders by the customer' }),
        Type.Null(),
      ]),
    ),
    previousOrdersToRestaurant: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Number of previous orders by the customer to this restaurant',
        }),
        Type.Null(),
      ]),
    ),
    rdsPickupTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'ISO 8601 Date/Time when order will be picked up by RDS partner',
        }),
        Type.Null(),
      ]),
    ),
    receivedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'ISO 8601 Date/Time order was paid' }),
    ),
    restaurantId: Type.Optional(
      Type.Union([Type.String({ description: 'Restaurant Id of the order' }), Type.Null()]),
    ),
    restaurantInformation: Type.Optional(Type.Union([RestaurantInfoSchema, Type.Null()])),
    sourcePartner: Type.Optional(Type.Union([PartnerInfoSchema, Type.Null()])),
    startOrderPreparationAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'ISO 8601 Date/Time for restaurant to start preparing the order',
        }),
        Type.Null(),
      ]),
    ),
    timeDue: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Current agreed delivery time of the order',
      }),
    ),
    withDriverAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'ISO 8601 Date/Time order was handed over to driver',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OrderPadClientOrder', additionalProperties: false },
)

export type OrderPadClientOrder = Static<typeof OrderPadClientOrderSchema>

export const OrderStateChangeSchema = Type.Object(
  {
    newState: ClientOrderStateSchema,
    timeAcceptedFor: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'If accepting order what date time (with offset) are you accepting it for',
      }),
    ),
  },
  { ref: 'OrderStateChange', additionalProperties: false },
)

export type OrderStateChange = Static<typeof OrderStateChangeSchema>

export const OrderTimeSuccessResponseSchema = Type.Object(
  {
    asap: Type.Optional(
      Type.Boolean({
        description: 'True if the user has selected as soon as possible on the order, else false',
      }),
    ),
    dateTime: Type.Optional(
      Type.String({ description: 'The time the customer has requested their order for.' }),
    ),
    orderable: Type.Optional(
      Type.Boolean({
        description: 'Boolean value indicating whether the current basket is orderable.',
      }),
    ),
    utcOrderTime: Type.Optional(
      Type.String({ description: 'The time (in UTC) the customer has requested their order for' }),
    ),
  },
  {
    ref: 'OrderTimeSuccessResponse',
    description: 'The response object for successful updates to order time.',
    examples: [
      {
        asap: true,
        dateTime: '2020-02-05T16:26:30+0000',
        orderable: true,
        utcOrderTime: '2020-02-05T16:26:30+0000',
      },
    ],
  },
)

export type OrderTimeSuccessResponse = Static<typeof OrderTimeSuccessResponseSchema>

export const OrderpadMenuItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([Type.String({ description: 'The id of the menu item' }), Type.Null()]),
    ),
    isOutOfStock: Type.Optional(Type.Boolean({ description: 'Is this menu item out of stock' })),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the menu item' }), Type.Null()]),
    ),
  },
  { ref: 'OrderpadMenuItem', additionalProperties: false },
)

export type OrderpadMenuItem = Static<typeof OrderpadMenuItemSchema>

export const OrderpadSetupTypeSchema = Type.Union(
  [Type.Literal('Unknown'), Type.Literal('SignUp'), Type.Literal('Upgrade'), Type.Literal('Swap')],
  { ref: 'OrderpadSetupType', description: 'Type of order pad set up' },
)

export type OrderpadSetupType = Static<typeof OrderpadSetupTypeSchema>

export const OrdersDataSchema = Type.Object(
  {
    unreceivedOrders: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'List of all changed orders for a restaurant' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OrdersData', additionalProperties: false },
)

export type OrdersData = Static<typeof OrdersDataSchema>

export const PagedAfterOnlyCursorResponseSchema = Type.Object(
  {
    paging: Type.Optional(
      Type.Object(
        {
          cursors: Type.Optional(
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description:
                      'Cursor parameter to use in the next request to the resource to fetch the next page of data.',
                  }),
                ),
              },
              { description: 'Consists of cursors markers used in forward only pagination.' },
            ),
          ),
        },
        { description: 'Consists of pagination information.' },
      ),
    ),
  },
  {
    ref: 'PagedAfterOnlyCursorResponse',
    examples: [{ paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } } }],
  },
)

export type PagedAfterOnlyCursorResponse = Static<typeof PagedAfterOnlyCursorResponseSchema>

export const PagedAvailabilitiesResponseSchema = Type.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    Type.Object({
      availabilities: Type.Optional(
        Type.Array(AvailabilitySchema, {
          description: "List of availabilities for a given restaurant's menu.",
        }),
      ),
    }),
  ],
  {
    ref: 'PagedAvailabilitiesResponse',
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
  },
)

export type PagedAvailabilitiesResponse = Static<typeof PagedAvailabilitiesResponseSchema>

export const PagedCategoriesResponseSchema = Type.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    Type.Object({
      categories: Type.Optional(
        Type.Array(CategoryBaseSchema, {
          description: "List of categories for a given restaurant's menu.",
        }),
      ),
    }),
  ],
  {
    ref: 'PagedCategoriesResponse',
    examples: [
      {
        categories: [
          { description: 'Sumptuous starters', id: '3', name: 'Starters' },
          { description: 'Magnificent mains', id: '4', name: 'Mains' },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  },
)

export type PagedCategoriesResponse = Static<typeof PagedCategoriesResponseSchema>

export const PagedCategoryItemsResponseSchema = Type.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    Type.Object({
      itemIds: Type.Optional(
        Type.Array(Type.String(), {
          description: 'List of item IDs which are assigned to the specified category',
        }),
      ),
    }),
  ],
  {
    ref: 'PagedCategoryItemsResponse',
    examples: [
      {
        itemIds: ['65143901', '65143902', '65143903', '65143904', '65143905'],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  },
)

export type PagedCategoryItemsResponse = Static<typeof PagedCategoryItemsResponseSchema>

export const PagedDealItemVariationResponseSchema = Type.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    Type.Object({
      dealItemVariations: Type.Optional(
        Type.Array(DealItemVariationSchema, {
          description: 'List of deal item variations which form the specified deal group',
        }),
      ),
    }),
  ],
  {
    ref: 'PagedDealItemVariationResponse',
    examples: [
      {
        dealItemVariations: [
          { additionPrice: 50, dealItemVariationId: '8548153', maxChoices: 1, minChoices: 0 },
          { additionPrice: 100, dealItemVariationId: '8548153', maxChoices: 2, minChoices: 1 },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  },
)

export type PagedDealItemVariationResponse = Static<typeof PagedDealItemVariationResponseSchema>

export const StorageSchema = Type.Object(
  {
    stgInstruction: Type.Optional(
      Type.Union([Type.String({ description: 'Storage/Usage instructions' }), Type.Null()]),
    ),
  },
  { ref: 'Storage', examples: [{ stgInstruction: 'Example' }] },
)

export type Storage = Static<typeof StorageSchema>

export const ProductFoodSafetySchema = Type.Object(
  {
    additives: Type.Optional(
      Type.Array(AdditiveSchema, { minItems: 0, maxItems: 26, description: 'List of additives' }),
    ),
    allergens: Type.Optional(
      Type.Array(AllergenSchema, { minItems: 0, maxItems: 29, description: 'List of allergens' }),
    ),
    id: Type.Optional(Type.String({ description: 'Encrypted Product/Addon Id' })),
    ingredients: Type.Optional(
      Type.Array(IngredientsSchema, {
        minItems: 0,
        maxItems: 80,
        description: 'List of ingredients',
      }),
    ),
    manufacturer: Type.Optional(ManufacturerSchema),
    nutritional: Type.Optional(NutritionalSchema),
    storage: Type.Optional(StorageSchema),
    type: Type.Optional(Type.String({ description: 'Product or Addon' })),
  },
  { ref: 'ProductFoodSafety', additionalProperties: false },
)

export type ProductFoodSafety = Static<typeof ProductFoodSafetySchema>

export const PagedFoodSafetyResponseSchema = Type.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    Type.Object({
      data: Type.Optional(
        Type.Array(ProductFoodSafetySchema, {
          minItems: 0,
          maxItems: 500,
          description: 'List of Products with food safety data.',
        }),
      ),
    }),
  ],
  {
    ref: 'PagedFoodSafetyResponse',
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
  },
)

export type PagedFoodSafetyResponse = Static<typeof PagedFoodSafetyResponseSchema>

export const PagedMenuDealGroupsResponseSchema = Type.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    Type.Object({
      dealGroups: Type.Optional(
        Type.Array(MenuDealGroupBaseSchema, {
          description: "List of deal groups for the given menu item on the given restaurant's menu",
        }),
      ),
    }),
  ],
  {
    ref: 'PagedMenuDealGroupsResponse',
    examples: [
      {
        dealGroups: [
          { id: '23435309-1', name: 'Choose your base', numberOfChoices: 1 },
          { id: '23435309-2', name: 'Choose your halves', numberOfChoices: 2 },
        ],
        paging: { cursors: { after: 'NDMyNzQyODI3OTQw' } },
      },
    ],
  },
)

export type PagedMenuDealGroupsResponse = Static<typeof PagedMenuDealGroupsResponseSchema>

export const PagedMenuItemsResponseSchema = Type.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    Type.Object({
      items: Type.Optional(
        Type.Array(MenuItemBaseSchema, {
          description: "List of menu items for a given restaurant's menu.",
        }),
      ),
    }),
  ],
  {
    ref: 'PagedMenuItemsResponse',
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
  },
)

export type PagedMenuItemsResponse = Static<typeof PagedMenuItemsResponseSchema>

export const PagedMenuModifierGroupsResponseSchema = Type.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    Type.Object({
      modifierGroups: Type.Optional(
        Type.Array(MenuModifierGroupSchema, {
          description:
            "List of modifier groups for the given menu item on the given restaurant's menu",
        }),
      ),
    }),
  ],
  {
    ref: 'PagedMenuModifierGroupsResponse',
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
  },
)

export type PagedMenuModifierGroupsResponse = Static<typeof PagedMenuModifierGroupsResponseSchema>

export const PagedVariationsResponseSchema = Type.Intersect(
  [
    PagedAfterOnlyCursorResponseSchema,
    Type.Object({
      variations: Type.Optional(
        Type.Array(VariationSchema, {
          description: "List of variations for the given menu item on the given restaurant's menu",
        }),
      ),
    }),
  ],
  {
    ref: 'PagedVariationsResponse',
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
  },
)

export type PagedVariationsResponse = Static<typeof PagedVariationsResponseSchema>

export const PasswordResetFlowResponseSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: "The consumer's email address." })),
    globalUserId: Type.Optional(
      Type.String({ description: 'Global identifier for consumer and tenant.' }),
    ),
  },
  {
    ref: 'PasswordResetFlowResponse',
    examples: [{ email: 'example@just-eat.com', globalUserId: '8It2lEaJjG82nJtxO00Iab0CoF0=' }],
  },
)

export type PasswordResetFlowResponse = Static<typeof PasswordResetFlowResponseSchema>

export const RequestRestaurantSchema = Type.Object(
  {
    menuId: Type.Optional(Type.String({ description: "Id of the restaurant's menu" })),
    restaurantId: Type.String({ description: 'Id of the restaurant' }),
  },
  { ref: 'RequestRestaurant' },
)

export type RequestRestaurant = Static<typeof RequestRestaurantSchema>

export const PredictiveSearchRequestSchema = Type.Object(
  {
    location: Type.Optional(Type.String({ description: "User's location" })),
    restaurants: Type.Array(RequestRestaurantSchema, {
      maxItems: 2000,
      uniqueItems: true,
      description: 'Restaurants that can be included in the search',
    }),
    searchTerm: Type.String({
      minLength: 1,
      description: "User's search term - at least one character required",
    }),
  },
  {
    ref: 'PredictiveSearchRequest',
    examples: [
      {
        location: 'BS1',
        restaurants: [{ restaurantId: '1234' }, { menuId: '678', restaurantId: '1235' }],
        searchTerm: 'Pizza',
      },
    ],
  },
)

export type PredictiveSearchRequest = Static<typeof PredictiveSearchRequestSchema>

export const PredictiveSearchResponseItemSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union([Type.Literal('Restaurant'), Type.Literal('Cuisine'), Type.Literal('Dish')], {
        description: 'Grouping to which term belongs',
      }),
    ),
    suggestedTerm: Type.Optional(Type.String({ description: 'Suggested search term' })),
  },
  {
    ref: 'PredictiveSearchResponseItem',
    examples: [{ category: 'Restaurant', suggestedTerm: 'Pizza Palace' }],
  },
)

export type PredictiveSearchResponseItem = Static<typeof PredictiveSearchResponseItemSchema>

export const PredictiveSearchResponseSchema = Type.Object(
  {
    suggestions: Type.Optional(
      Type.Array(PredictiveSearchResponseItemSchema, {
        maxItems: 10,
        description: 'Ordered list of suggested term completions',
      }),
    ),
  },
  {
    ref: 'PredictiveSearchResponse',
    examples: [
      {
        suggestions: [
          { category: 'Restaurant', suggestedTerm: 'Pizza Palace' },
          { category: 'Cuisine', suggestedTerm: 'Pizza' },
          { category: 'Dish', suggestedTerm: 'Large Hawaiian' },
        ],
      },
    ],
  },
)

export type PredictiveSearchResponse = Static<typeof PredictiveSearchResponseSchema>

export const ProductRecommendationsResponseSchema = Type.Object(
  {
    recommendations: Type.Optional(
      Type.Array(
        Type.Object(
          {
            confidence: Type.Optional(
              Type.Number({
                description:
                  'Gets or sets the confidence level of this recommendation (between 0 and 1).',
              }),
            ),
            imageUrl: Type.Optional(
              Type.String({
                description: 'The URL of the image, if available, to display with the view',
              }),
            ),
            productId: Type.Optional(
              Type.String({
                description: 'Gets or sets the id of the product that is being recommended.',
              }),
            ),
          },
          { description: 'Contains information for a single recommended product.' },
        ),
        {
          description:
            'Gets or sets an array of products that are recommended for the source product.',
        },
      ),
    ),
    renderWithView: Type.Optional(
      Type.String({
        description:
          'Gets or sets the name of the UI component that the client should use to display the recommendations,\r\nwhich is taken from the experiment data for the user.',
      }),
    ),
    restaurantId: Type.Optional(Type.String({ description: 'Gets or sets the restaurant id' })),
  },
  {
    ref: 'ProductRecommendationsResponse',
    description: 'Contains all recommendations for a product.',
  },
)

export type ProductRecommendationsResponse = Static<typeof ProductRecommendationsResponseSchema>

export const ProductWithOfflineStatusSchema = Type.Object(
  {
    CategoryIds: Type.Optional(
      Type.Array(Type.String(), { description: 'List of Category IDs this product belongs to.' }),
    ),
    Description: Type.Optional(Type.String({ description: 'Product description.' })),
    Id: Type.Optional(Type.String({ description: 'Product identifier.' })),
    IsOffline: Type.Optional(
      Type.Boolean({ description: 'True if this Product is not available to purchase.' }),
    ),
    Name: Type.Optional(Type.String({ description: 'Product name.' })),
    NextAvailableAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Time when product will be brought back online.',
        }),
        Type.Null(),
      ]),
    ),
    Price: Type.Optional(
      Type.Object(
        {
          CurrencyCode: Type.Optional(
            Type.String({ description: 'The currency of this Price in ISO 4217 format.' }),
          ),
          Value: Type.Optional(
            Type.Number({
              description: 'The value of this Price in the minor unit of the currency.',
            }),
          ),
        },
        { description: 'The price of this Product.' },
      ),
    ),
  },
  {
    ref: 'ProductWithOfflineStatus',
    description: 'Product.',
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
  },
)

export type ProductWithOfflineStatus = Static<typeof ProductWithOfflineStatusSchema>

export const ProductsResponseSchema = Type.Object(
  {
    Paging: Type.Optional(
      Type.Object(
        {
          Cursors: Type.Optional(
            Type.Object(
              {
                After: Type.Optional(
                  Type.String({
                    description:
                      'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached.',
                  }),
                ),
              },
              { description: 'Consists of cursors markers used in pagination.' },
            ),
          ),
        },
        { description: 'Consists of pagination information.' },
      ),
    ),
    Products: Type.Optional(
      Type.Array(ProductWithOfflineStatusSchema, {
        description: 'List of products for a given restaurant.',
      }),
    ),
  },
  {
    ref: 'ProductsResponse',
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
  },
)

export type ProductsResponse = Static<typeof ProductsResponseSchema>

export const PromotedPlacementActivePlacementSchema = Type.Object(
  {
    availableActions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('adjustBudget'),
          Type.Literal('cancel'),
          Type.Literal('pause'),
          Type.Literal('resume'),
          Type.Literal('undoCancel'),
        ]),
        { description: 'A list of the currently supported actions for this placement.' },
      ),
    ),
    deliveryArea: Type.String({
      description: 'The postcode or location that the placement applies to.',
    }),
    placementId: Type.String({ description: 'The unique identifier of the placement.' }),
    purchaseDate: Type.String({
      format: 'date-time',
      description: 'The UTC date and time at which this placement was purchased.',
    }),
    status: Type.Object(
      {
        budget: Type.Optional(
          Type.Object(
            {
              code: Type.Union([Type.Literal('budgetLow'), Type.Literal('budgetExhausted')], {
                description:
                  "The status code that describes this placement's current budget status.",
              }),
            },
            { description: 'The budget status of this placement.' },
          ),
        ),
        contract: Type.Optional(
          Type.Object(
            {
              cancellableAfterDate: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The UTC date and time after which this placement may be cancelled. Available if the status code is `inNonCancellablePeriod`.',
                }),
              ),
              code: Type.Union(
                [Type.Literal('inNonCancellablePeriod'), Type.Literal('cancelled')],
                { description: "The status code that describes this placement's contract status." },
              ),
              endDate: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The UTC date and time at which this placement will end. Available if the status code is "cancelled".',
                }),
              ),
            },
            { description: "The status of this placement's contract." },
          ),
        ),
        pause: Type.Optional(
          Type.Object(
            {
              code: Type.Literal('paused', {
                description: "The status code that describes this placement's pause status.",
              }),
              pauseDate: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The UTC date and time at which this placement was paused as a result of a manual action. Available if the status code is "paused".',
                }),
              ),
              resumeDate: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The UTC date and time at which this placement is scheduled to be resumed. Available if the status code is "paused" and a resume date was specified.',
                }),
              ),
            },
            { description: 'The pause status of this placement.' },
          ),
        ),
      },
      {
        description:
          "Contains status information for different aspects of this placement. 'normal' status is assumed if no additional status information is available.",
      },
    ),
    weeklyBudget: Type.Object(
      {
        maximumAllowable: Type.Integer({
          description:
            'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
        }),
        minimumAllowable: Type.Integer({
          description:
            'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
        }),
        recommended: Type.Integer({
          description:
            'The recommended budget for this week so that the budget does not run out in the smallest unit of local currency (e.g., pence).',
        }),
        remaining: Type.Integer({
          description:
            'The remaining budget for this week in the smallest unit of local currency (e.g., pence).',
        }),
        total: Type.Integer({
          description:
            'The total budget for this week in the smallest unit of local currency (e.g., pence).',
        }),
      },
      { description: 'Contains information about the weekly budget for this placement.' },
    ),
  },
  {
    ref: 'PromotedPlacementActivePlacement',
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
  },
)

export type PromotedPlacementActivePlacement = Static<typeof PromotedPlacementActivePlacementSchema>

export const PromotedPlacementActivePlacementsForRestaurantResponseSchema = Type.Object(
  {
    contract: Type.Optional(
      Type.Object(
        {
          nonCancellablePeriodEndDate: Type.Optional(
            Type.String({
              description:
                'The UTC time after which the non-cancellable period ends for this restaurant. If not specified, this restaurant has week-by-week rolling contracts.',
            }),
          ),
        },
        { description: 'Information about the contract for this restaurant.' },
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {
          currency: Type.Optional(
            Type.String({
              description:
                'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
            }),
          ),
          effectiveDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'The UTC time at which the request was processed for relative time calculations.',
            }),
          ),
        },
        { description: 'Additional metadata that may assist the rendering of the response.' },
      ),
    ),
    placements: Type.Array(PromotedPlacementActivePlacementSchema, {
      description: 'List of promoted placements active for a given restaurant.',
    }),
  },
  {
    ref: 'PromotedPlacementActivePlacementsForRestaurantResponse',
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
  },
)

export type PromotedPlacementActivePlacementsForRestaurantResponse = Static<
  typeof PromotedPlacementActivePlacementsForRestaurantResponseSchema
>

export const PromotedPlacementAvailablePlacementSchema = Type.Object(
  {
    deliveryArea: Type.String({
      description: 'The postcode or location that is available for starting a placement.',
    }),
    inAllowList: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this placement is in the allow list for self-service purchase by the restaurant partner.',
      }),
    ),
    weeklyBudget: Type.Object(
      {
        maximumAllowable: Type.Integer({
          description:
            'The maximum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget that exceeds this amount.',
        }),
        minimumAllowable: Type.Integer({
          description:
            'The minimum allowable budget for this week in the smallest unit of local currency (e.g., pence). It will not be possible to set a budget lower than this amount.',
        }),
        recommended: Type.Integer({
          description:
            'The recommended budget for this week so that the budget does not run out in the smallest unit of local currency (e.g., pence).',
        }),
      },
      {
        description:
          'Contains information about the required weekly budget for this placement location.',
      },
    ),
  },
  {
    ref: 'PromotedPlacementAvailablePlacement',
    examples: [
      {
        deliveryArea: 'NW6',
        inAllowList: true,
        weeklyBudget: { maximumAllowable: 100000, minimumAllowable: 500, recommended: 13000 },
      },
    ],
  },
)

export type PromotedPlacementAvailablePlacement = Static<
  typeof PromotedPlacementAvailablePlacementSchema
>

export const PromotedPlacementAvailablePlacementsForRestaurantResponseSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object(
        {
          currency: Type.Optional(
            Type.String({
              description:
                'The currency used for the budget data in ISO 4217 format, e.g., GBP, EUR or AUD.',
            }),
          ),
          effectiveDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'The UTC time at which the request was processed for relative time calculations.',
            }),
          ),
          timeZone: Type.Optional(
            Type.String({
              description: "The restaurant's timezone in IANA format, e.g., Europe/London.",
            }),
          ),
        },
        { description: 'Additional metadata that may assist the rendering of the response.' },
      ),
    ),
    placements: Type.Optional(
      Type.Array(PromotedPlacementAvailablePlacementSchema, {
        description: 'List of promoted placements available for purchase for a given restaurant.',
      }),
    ),
  },
  {
    ref: 'PromotedPlacementAvailablePlacementsForRestaurantResponse',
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
  },
)

export type PromotedPlacementAvailablePlacementsForRestaurantResponse = Static<
  typeof PromotedPlacementAvailablePlacementsForRestaurantResponseSchema
>

export const PromotedPlacementCancelPlacementRequestSchema = Type.Union(
  [
    Type.Object({
      cancellationEffective: Type.Literal('atEndOfWeek', {
        description: 'When the cancellation should take effect.',
      }),
    }),
    Type.Object({
      cancellationEffective: Type.Literal('atSpecifiedTime', {
        description: 'When the cancellation should take effect.',
      }),
      cancellationTime: Type.String({
        format: 'date-time',
        description: 'The UTC time at which the cancellation should take effect.',
      }),
    }),
  ],
  {
    ref: 'PromotedPlacementCancelPlacementRequest',
    examples: [{ cancellationEffective: 'atEndOfWeek' }],
  },
)

export type PromotedPlacementCancelPlacementRequest = Static<
  typeof PromotedPlacementCancelPlacementRequestSchema
>

export const PromotedPlacementCandidateRestaurantSchema = Type.Object(
  {
    rank: Type.Optional(
      Type.Number({
        description:
          'The relative rank of this candidate restaurant in relation to others in the response. A smaller number indicates that this restaurant should be shown closer to the beginning of the list.',
      }),
    ),
    restaurantId: Type.Optional(
      Type.String({ description: 'The unique identifier of the candidate restaurant.' }),
    ),
  },
  {
    ref: 'PromotedPlacementCandidateRestaurant',
    examples: [{ metadata: { key: 'value' }, rank: 1, restaurantId: '1234' }],
  },
)

export type PromotedPlacementCandidateRestaurant = Static<
  typeof PromotedPlacementCandidateRestaurantSchema
>

export const PromotedPlacementCandidateRestaurantsResponseSchema = Type.Object(
  {
    candidateRestaurants: Type.Optional(
      Type.Array(PromotedPlacementCandidateRestaurantSchema, {
        description: 'An array of candidate restaurants that are available for Promoted Placement.',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {
          availableFilteredPositions: Type.Optional(
            Type.Number({
              description:
                'The number of Promoted Placement positions available in this location when displaying a filtered list of restaurants.',
            }),
          ),
          availableUnfilteredPositions: Type.Optional(
            Type.Number({
              description:
                'The number of Promoted Placement positions available in this location when displaying the full list of restaurants.',
            }),
          ),
        },
        {
          description:
            'Contains additional metadata that may affect the rendering of Promoted Placement candidate restaurants.',
        },
      ),
    ),
  },
  {
    ref: 'PromotedPlacementCandidateRestaurantsResponse',
    additionalProperties: false,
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
  },
)

export type PromotedPlacementCandidateRestaurantsResponse = Static<
  typeof PromotedPlacementCandidateRestaurantsResponseSchema
>

export const PromotedPlacementPlacementInsightsSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object(
        {
          currency: Type.Optional(
            Type.String({
              description:
                'The currency used in the reports in ISO 4217 format, e.g., GBP, EUR or AUD.',
            }),
          ),
        },
        { description: 'Additional metadata that may assist the rendering of the response.' },
      ),
    ),
    reports: Type.Record(
      Type.String(),
      Type.Object(
        {
          data: Type.Object(
            {
              overall: Type.Optional(
                Type.Object(
                  {
                    menuViews: Type.Integer({ description: 'The total number of menu views.' }),
                    newCustomers: Type.Integer({
                      description: 'The total number of new customers.',
                    }),
                    orderValue: Type.Integer({
                      description:
                        'The total order value in the smallest unit of local currency (e.g., pence).',
                    }),
                    orders: Type.Integer({ description: 'The total number of orders.' }),
                  },
                  { description: 'Total values for this period.' },
                ),
              ),
              promotedPlacement: Type.Optional(
                Type.Object(
                  {
                    menuViews: Type.Integer({
                      description: 'The total number of promoted menu views.',
                    }),
                    newCustomers: Type.Integer({
                      description:
                        'The total number of new customers as a result of promoted placement.',
                    }),
                    orderValue: Type.Integer({
                      description:
                        'The total order value resulting from promoted placement orders in the smallest unit of local currency (e.g., pence).',
                    }),
                    orders: Type.Integer({
                      description:
                        'The total number of orders resulting from promoted placement menu views.',
                    }),
                    placementSpend: Type.Integer({
                      description:
                        'The total amount spent on promoted placement in the smallest unit of local currency (e.g., pence).',
                    }),
                  },
                  { description: 'Total values for promoted placement in this period.' },
                ),
              ),
            },
            { description: 'The placement insights data for this report period.' },
          ),
          period: Type.Object(
            {
              createdAt: Type.String({
                format: 'date-time',
                description: 'The UTC time at which this report was generated.',
              }),
              endDate: Type.String({
                format: 'date',
                description: 'The end date of this report period.',
              }),
              startDate: Type.String({
                format: 'date',
                description: 'The start date of this report period.',
              }),
            },
            { description: 'Describes the time period for this report.' },
          ),
        },
        { description: 'A report for a given time period.' },
      ),
      { description: 'Reports keyed by the name of specific time periods.' },
    ),
  },
  {
    ref: 'PromotedPlacementPlacementInsights',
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
  },
)

export type PromotedPlacementPlacementInsights = Static<
  typeof PromotedPlacementPlacementInsightsSchema
>

export const PropertiesSchema = Type.Object(
  {
    accuracyScore: Type.Optional(
      Type.Number({
        minimum: 1,
        maximum: 100,
        description: 'Just Eat Takeaway address accuracy score',
        default: 80,
      }),
    ),
    geocodingProvider: Type.Optional(Type.String({ description: 'the geocoding provider' })),
    matchScore: Type.Optional(
      Type.Number({
        minimum: 1,
        maximum: 100,
        description: 'Just Eat Takeaway address match score',
        default: 100,
      }),
    ),
  },
  {
    ref: 'Properties',
    description: 'Geometry information for consumers location',
    examples: [{ accuracyScore: 100, geocodingProvider: 'Google', matchScore: 100 }],
  },
)

export type Properties = Static<typeof PropertiesSchema>

export const PushNotificationRegistrationUpdateSchema = Type.Object(
  {
    appType: Type.Optional(AppTypeSchema),
    pushNotificationToken: Type.Optional(
      Type.Union([Type.String({ description: 'Push notification token' }), Type.Null()]),
    ),
  },
  { ref: 'PushNotificationRegistrationUpdate', additionalProperties: false },
)

export type PushNotificationRegistrationUpdate = Static<
  typeof PushNotificationRegistrationUpdateSchema
>

export const PutProductBackOnTheMenuCommandSchema = Type.Object(
  {
    deletedBy: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Application which requested operation e.g. Orderpad, RestaurantApp',
        }),
        Type.Null(),
      ]),
    ),
    productIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'List of product Ids to be brought back online' }),
        Type.Null(),
      ]),
    ),
    requestedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Request date and time in ISO 8601 format',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PutProductBackOnTheMenuCommand', additionalProperties: false },
)

export type PutProductBackOnTheMenuCommand = Static<typeof PutProductBackOnTheMenuCommandSchema>

export const RedeemCommandSchema = Type.Object(
  { pin: Type.Optional(Type.String()) },
  { ref: 'RedeemCommand' },
)

export type RedeemCommand = Static<typeof RedeemCommandSchema>

export const RedeemCommandResponseSchema = Type.Object(
  { value: Type.Optional(Type.Integer()) },
  { ref: 'RedeemCommandResponse' },
)

export type RedeemCommandResponse = Static<typeof RedeemCommandResponseSchema>

export const RedeemPaycodeCommandSchema = Type.Object(
  { paycode: Type.Optional(Type.String()) },
  { ref: 'RedeemPaycodeCommand' },
)

export type RedeemPaycodeCommand = Static<typeof RedeemPaycodeCommandSchema>

export const RedeemPaycodeResponseSchema = Type.Object(
  { value: Type.Optional(Type.Integer()) },
  { ref: 'RedeemPaycodeResponse' },
)

export type RedeemPaycodeResponse = Static<typeof RedeemPaycodeResponseSchema>

export const RedeliverOrderResolutionSchema = Type.Object(
  {
    NewDueDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Updated due date for delivery of the order',
      }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('DriverAtAddress'), Type.Literal('Repreparing')], {
        description: 'The current status of the order',
      }),
    ),
  },
  { ref: 'RedeliverOrderResolution' },
)

export type RedeliverOrderResolution = Static<typeof RedeliverOrderResolutionSchema>

export const RegistrationRequestSchema = Type.Object(
  {
    appType: Type.Optional(AppTypeSchema),
    password: Type.Optional(Type.Union([Type.String({ description: 'Password' }), Type.Null()])),
    pushNotificationId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The id used in push notification registration' }),
        Type.Null(),
      ]),
    ),
    username: Type.Optional(Type.Union([Type.String({ description: 'Username' }), Type.Null()])),
  },
  { ref: 'RegistrationRequest', additionalProperties: false },
)

export type RegistrationRequest = Static<typeof RegistrationRequestSchema>

export const RegistrationResponseSchema = Type.Object(
  {
    appType: Type.Optional(
      Type.Union([Type.String({ description: 'Application type' }), Type.Null()]),
    ),
    restaurantId: Type.Optional(
      Type.Union([Type.String({ description: 'The Id of the restaurant' }), Type.Null()]),
    ),
    token: Type.Optional(
      Type.Union([Type.String({ description: 'Created authentication token' }), Type.Null()]),
    ),
    userId: Type.Optional(
      Type.Union([Type.String({ description: 'The Id of the user' }), Type.Null()]),
    ),
  },
  { ref: 'RegistrationResponse', additionalProperties: false },
)

export type RegistrationResponse = Static<typeof RegistrationResponseSchema>

export const ReplaceRestaurantMenuRequestSchema = Type.Object(
  {
    fileKeys: Type.Optional(
      Type.Array(
        Type.String({
          description: 'path to the new menu file that Was uploaded to the certain AWS s3 bucket',
        }),
        {
          description:
            'Array of paths to the new menu files that were uploaded to the certain AWS s3 bucket',
        },
      ),
    ),
  },
  {
    ref: 'ReplaceRestaurantMenuRequest',
    description: 'request containing links in s3 to new menu files',
    examples: [{ fileKeys: ['3c81dq0k9bhj1bn_menu_1.pdf', '1rhj7qhr6fhjgbm_menu_2.pdf'] }],
  },
)

export type ReplaceRestaurantMenuRequest = Static<typeof ReplaceRestaurantMenuRequestSchema>

export const RestaurantCapabilitiesPaymentTypeItemSchema = Type.Object(
  {
    cardTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('AMEX'),
          Type.Literal('DK'),
          Type.Literal('MASTERCARD'),
          Type.Literal('VISA'),
          Type.Literal('VISADK'),
        ]),
        { description: 'List of card types (only applies to `Card` payment type)' },
      ),
    ),
    maxOrderValueCents: Type.Optional(
      Type.Number({
        description:
          'Max order value in smallest unit of relevant currency (only applies to `Cash` payment type)',
      }),
    ),
    paymentType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ApplePay'),
          Type.Literal('Card'),
          Type.Literal('Cash'),
          Type.Literal('GooglePay'),
          Type.Literal('PayPal'),
          Type.Literal('VCO'),
        ],
        { description: 'The payment type' },
      ),
    ),
    selected: Type.Optional(
      Type.Boolean({ description: 'Flag to indicate if the payment type has been selected' }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'Token to be used with the payment type (only applies to `PayPal` payment type)',
      }),
    ),
    voucherAvailable: Type.Optional(
      Type.Boolean({
        description: 'Flag to indicate if vouchers are available for the payment type',
      }),
    ),
  },
  {
    ref: 'RestaurantCapabilitiesPaymentTypeItem',
    examples: [{ cardTypes: ['VISA', 'MASTERCARD', 'AMEX'], paymentType: 'Card', selected: false }],
  },
)

export type RestaurantCapabilitiesPaymentTypeItem = Static<
  typeof RestaurantCapabilitiesPaymentTypeItemSchema
>

export const RestaurantCapabilitiesResponseSchema = Type.Object(
  {
    availablePaymentTypes: Type.Optional(
      Type.Array(RestaurantCapabilitiesPaymentTypeItemSchema, {
        description: 'List of available payment types',
      }),
    ),
    feeConfig: Type.Optional(
      Type.Object(
        {
          amountCents: Type.Optional(
            Type.Number({ description: 'The fee amount in smallest unit of relevant currency' }),
          ),
        },
        { description: 'Details of any additional fees' },
      ),
    ),
  },
  {
    ref: 'RestaurantCapabilitiesResponse',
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
  },
)

export type RestaurantCapabilitiesResponse = Static<typeof RestaurantCapabilitiesResponseSchema>

export const RestaurantCommentsOnReviewSchema = Type.Object(
  {
    restaurantComments: Type.Optional(
      Type.String({ description: 'Restaurant comments in response on the customer review' }),
    ),
  },
  {
    ref: 'RestaurantCommentsOnReview',
    examples: [{ restaurantComments: 'Thank you very much for positive feedback' }],
  },
)

export type RestaurantCommentsOnReview = Static<typeof RestaurantCommentsOnReviewSchema>

export const RestaurantFinanceDetailsSchema = Type.Object(
  {
    paymentMode: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('CardOnly'), Type.Literal('CardAndCash')], {
          description: 'Current payment mode',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RestaurantFinanceDetails', additionalProperties: false },
)

export type RestaurantFinanceDetails = Static<typeof RestaurantFinanceDetailsSchema>

export const RestaurantSupportDetailsSchema = Type.Object(
  {
    phoneNumber: Type.Optional(
      Type.Union([Type.String({ description: 'Phone number of the restaurant' }), Type.Null()]),
    ),
  },
  { ref: 'RestaurantSupportDetails', additionalProperties: false },
)

export type RestaurantSupportDetails = Static<typeof RestaurantSupportDetailsSchema>

export const RestaurantTempOfflineSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'List of current temp offline categories' }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('CancellationOutsideWindow'),
            Type.Literal('Unset'),
            Type.Literal('TempOffline'),
            Type.Literal('ClosedToday'),
            Type.Literal('ClosedDueTo'),
            Type.Literal('OnVacationOpens'),
            Type.Literal('OnVacationClosed'),
            Type.Literal('None'),
            Type.Literal('ClosedDueToEvent'),
            Type.Literal('ClosedDueToEmergency'),
            Type.Literal('FailedJctConnection'),
            Type.Literal('NoTrOverride'),
            Type.Literal('IgnoredOrders'),
            Type.Literal('ClosedByTempOfflineTool'),
          ],
          { description: 'Temp offline type' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RestaurantTempOffline', additionalProperties: false },
)

export type RestaurantTempOffline = Static<typeof RestaurantTempOfflineSchema>

export const RestaurantConfigurationSchema = Type.Object(
  {
    addressCity: Type.Optional(
      Type.Union([Type.String({ description: 'Address city' }), Type.Null()]),
    ),
    addressLine1: Type.Optional(
      Type.Union([Type.String({ description: 'Address line 1' }), Type.Null()]),
    ),
    brandName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the brand this restaurant belongs to' }),
        Type.Null(),
      ]),
    ),
    financeDetails: Type.Optional(RestaurantFinanceDetailsSchema),
    geoLocation: Type.Optional(GeoLocationSchema),
    isDmsEnabled: Type.Optional(Type.Boolean({ description: 'Is DMS enabled' })),
    isFlypayEposEnabled: Type.Optional(Type.Boolean({ description: 'Is Flypay enabled' })),
    isRdsRestaurant: Type.Optional(Type.Boolean({ description: 'Is it RDS restaurant' })),
    logoUrl: Type.Optional(Type.Union([Type.String({ description: 'Logo URL' }), Type.Null()])),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the restaurant' }), Type.Null()]),
    ),
    phoneNumber: Type.Optional(
      Type.Union([Type.String({ description: 'Phone number' }), Type.Null()]),
    ),
    postalCode: Type.Optional(
      Type.Union([Type.String({ description: 'Post code of the restaurant' }), Type.Null()]),
    ),
    supportDetails: Type.Optional(RestaurantSupportDetailsSchema),
    tempOffline: Type.Optional(RestaurantTempOfflineSchema),
    website: Type.Optional(
      Type.Union([Type.String({ description: 'Web site address of the restaurant' }), Type.Null()]),
    ),
  },
  { ref: 'RestaurantConfiguration', additionalProperties: false },
)

export type RestaurantConfiguration = Static<typeof RestaurantConfigurationSchema>

export const RestaurantDeliveryFeesSchema = Type.Object(
  {
    bands: Type.Optional(
      Type.Array(
        Type.Object({
          fee: Type.Optional(
            Type.Number({
              description: 'The delivery fee, in the smallest unit of local currency (e.g. pence).',
            }),
          ),
          minimumAmount: Type.Optional(
            Type.Number({
              description:
                'The minimum order value (excluding fees) when this fee band applies. The fee with the highest `minimumAmount` that is less than or equal to order value applies. This is in the smallest unit of local currency (e.g. pence).',
            }),
          ),
        }),
        { description: 'Collection of delivery fee bands' },
      ),
    ),
    minimumOrderValue: Type.Optional(
      Type.Number({
        description:
          'The minimum order value (excluding fees) required, in the smallest unit of local currency (e.g. pence).',
      }),
    ),
    restaurantId: Type.Optional(Type.String({ description: 'The identifier of the restaurant' })),
  },
  {
    ref: 'RestaurantDeliveryFees',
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
  },
)

export type RestaurantDeliveryFees = Static<typeof RestaurantDeliveryFeesSchema>

export const RestaurantDetailsLocationPositionSchema = Type.Object(
  {
    coordinates: Type.Optional(
      Type.Array(Type.Number(), {
        minItems: 2,
        maxItems: 2,
        description: 'longitude and latitude',
      }),
    ),
    type: Type.Optional(Type.Literal('Point', { description: 'type of primitive' })),
  },
  {
    ref: 'RestaurantDetailsLocationPosition',
    description: 'Geoposition of the restaurant in GeoJSON format',
  },
)

export type RestaurantDetailsLocationPosition = Static<
  typeof RestaurantDetailsLocationPositionSchema
>

export const RestaurantDetailsLocationSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City of the restaurant' })),
    country: Type.Optional(Type.String({ description: 'Country of the restaurant' })),
    geoPosition: Type.Optional(RestaurantDetailsLocationPositionSchema),
    postalCode: Type.Optional(Type.String({ description: 'Post code of the restaurant' })),
    region: Type.Optional(Type.String({ description: 'Region of the restaurant' })),
    streetAddress: Type.Optional(Type.String({ description: 'Street address of the restaurant' })),
  },
  { ref: 'RestaurantDetailsLocation', description: 'Location of the restaurant' },
)

export type RestaurantDetailsLocation = Static<typeof RestaurantDetailsLocationSchema>

export const RestaurantDetailsResponseSchema = Type.Object(
  {
    allergenInformation: Type.Optional(
      Type.Object(
        {
          phoneNumber: Type.Optional(
            Type.String({ description: 'Phone number to contact restaurant about allergens' }),
          ),
          url: Type.Optional(Type.String({ description: 'Page with information about allergens' })),
        },
        { description: 'Allergen details of the restaurant' },
      ),
    ),
    contactOptions: Type.Optional(
      Type.Object(
        {
          emails: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  email: Type.Optional(Type.String({ description: 'Email contact' })),
                  usedFor: Type.Optional(
                    Type.Array(
                      Type.Union([Type.Literal('Default'), Type.Literal('Invoice')], {
                        description: 'Array containing labels specifying email',
                      }),
                      { maxItems: 3, description: 'Type of email contacts' },
                    ),
                  ),
                },
                { description: 'An item in emails array containing an email with label' },
              ),
              { description: 'Array containing an email with label items' },
            ),
          ),
          phoneNumbers: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  phoneNumber: Type.Optional(Type.String({ description: 'Phone number' })),
                  usedFor: Type.Optional(
                    Type.Array(
                      Type.Union(
                        [
                          Type.Literal('Default'),
                          Type.Literal('Owner'),
                          Type.Literal('Alternative'),
                        ],
                        { description: 'Array containing labels specifying phone number' },
                      ),
                      { maxItems: 3, description: 'Type of phone number contacts' },
                    ),
                  ),
                },
                { description: 'An item in emails array containing an email with label' },
              ),
              { maxItems: 3, description: 'Array containing a phone number with label items' },
            ),
          ),
        },
        { description: 'Contact details of the restaurant' },
      ),
    ),
    cuisines: Type.Optional(
      Type.Array(Type.String({ description: 'Cuisine name' }), {
        description: 'Array of cuisines of restaurant',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'A unique identifier at tenant level for a given restaurant' }),
    ),
    legalInformation: Type.Optional(
      Type.Object(
        {
          companyNumber: Type.Optional(
            Type.String({ description: 'Company number of the restaurant' }),
          ),
          registeredName: Type.Optional(
            Type.String({ description: 'Legal company name of the restaurant' }),
          ),
        },
        { description: 'Legal information of the restaurant' },
      ),
    ),
    location: Type.Optional(RestaurantDetailsLocationSchema),
    name: Type.Optional(Type.String({ description: 'The name of the restaurant.' })),
  },
  {
    ref: 'RestaurantDetailsResponse',
    description: 'response containing details of the restaurant',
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
  },
)

export type RestaurantDetailsResponse = Static<typeof RestaurantDetailsResponseSchema>

export const RestaurantETAsSchema = Type.Array(
  Type.Object(
    {
      etaAtRestaurant: Type.Optional(
        Type.Number({ description: 'Your best estimation in minutes' }),
      ),
      restaurantId: Type.Optional(
        Type.String({ description: 'The unique identifier of the restaurant.' }),
      ),
    },
    { examples: [{ etaAtRestaurant: 1, restaurantId: '1' }] },
  ),
  { ref: 'RestaurantETAs' },
)

export type RestaurantETAs = Static<typeof RestaurantETAsSchema>

export const RestaurantErrorResponseSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({
        description:
          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
      }),
    ),
    errorId: Type.Optional(
      Type.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'Specific details about the error that may assist the you in resolving the issue',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
      }),
    ),
    statusCode: Type.Optional(Type.String({ description: 'Http response status code' })),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date-time when this request was processed',
      }),
    ),
  },
  {
    ref: 'RestaurantErrorResponse',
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
  },
)

export type RestaurantErrorResponse = Static<typeof RestaurantErrorResponseSchema>

export const RestaurantFeesSchema = Type.Object(
  { bagFee: Type.Optional(FeeSchema) },
  {
    ref: 'RestaurantFees',
    description: 'An object encapsulating all possible fees which a restaurant can apply to itself',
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
  },
)

export type RestaurantFees = Static<typeof RestaurantFeesSchema>

export const RestaurantInvoiceDownloadInformationSchema = Type.Object(
  {
    downloadUrl: Type.Optional(Type.String({ description: 'The URL to download invoice content' })),
    expires: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time when the download URL expires and becomes invalid to download invoice content',
      }),
    ),
  },
  {
    ref: 'RestaurantInvoiceDownloadInformation',
    description: 'An information to download invoice content',
    examples: [
      {
        downloadUrl:
          'https://invoicesbucket.s3.eu-west-1.amazonaws.com/123456.html?X-Amz-Expires=60&x-amz-security-token=qw12qw12&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ABABABABAB/20201007/eu-west-1/s3/aws4_request&X-Amz-Date=20201007T162255Z&X-Amz-SignedHeaders=host;x-amz-security-token&X-Amz-Signature=34rt34rt',
        expires: '2020-10-07T16:23:55.000Z',
      },
    ],
  },
)

export type RestaurantInvoiceDownloadInformation = Static<
  typeof RestaurantInvoiceDownloadInformationSchema
>

export const RestaurantInvoiceSummarySchema = Type.Object(
  {
    accountBalance: Type.Optional(
      Type.Number({
        description:
          'Restaurant account balance at the end of the invoice period in smallest unit of relevant currency',
      }),
    ),
    createdDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The invoice created date' }),
    ),
    currencyCode: Type.Optional(
      Type.String({ description: 'The ISO-4217 currency code associated with the invoice' }),
    ),
    endDate: Type.Optional(
      Type.String({ format: 'date', description: 'The end date of the invoice period' }),
    ),
    id: Type.Optional(Type.String({ description: 'The Id of the invoice' })),
    invoiceAmount: Type.Optional(
      Type.Number({
        description: 'Invoice amount for the invoice period in smallest unit of relevant currency',
      }),
    ),
    startDate: Type.Optional(
      Type.String({ format: 'date', description: 'The start date of the invoice period' }),
    ),
  },
  { ref: 'RestaurantInvoiceSummary', description: 'An invoice summary for the invoice period' },
)

export type RestaurantInvoiceSummary = Static<typeof RestaurantInvoiceSummarySchema>

export const RestaurantInvoicesSchema = Type.Object(
  {
    invoices: Type.Optional(
      Type.Array(RestaurantInvoiceSummarySchema, {
        description: 'List of restaurant invoice summaries',
      }),
    ),
    paging: Type.Optional(
      Type.Object(
        {
          cursors: Type.Optional(
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description:
                      'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached',
                  }),
                ),
              },
              { description: 'Consists of cursor markers used in pagination' },
            ),
          ),
        },
        { description: 'Consists of pagination information' },
      ),
    ),
  },
  {
    ref: 'RestaurantInvoices',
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
  },
)

export type RestaurantInvoices = Static<typeof RestaurantInvoicesSchema>

export const RestaurantOfflineStatusSchema = Type.Object(
  {
    AllowRestaurantOverride: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether a restaurant should be allowed to reverse this offline status change through calls to the Restaurant Events endpoints.',
        }),
        Type.Null(),
      ]),
    ),
    IsOffline: Type.Optional(
      Type.Boolean({ description: 'Represents the current offline status of the restaurant.' }),
    ),
    RestaurantId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the restaurant that has their offline status changed.',
      }),
    ),
    Tenant: Type.Optional(
      Type.Union(
        [
          Type.Literal('au'),
          Type.Literal('dk'),
          Type.Literal('es'),
          Type.Literal('ie'),
          Type.Literal('it'),
          Type.Literal('no'),
          Type.Literal('uk'),
          Type.Literal('nz'),
        ],
        {
          description:
            'The two letter country code for the market in which the restaurant operates.',
        },
      ),
    ),
  },
  {
    ref: 'RestaurantOfflineStatus',
    examples: [
      { AllowRestaurantOverride: false, IsOffline: true, RestaurantId: '123456', Tenant: 'uk' },
    ],
  },
)

export type RestaurantOfflineStatus = Static<typeof RestaurantOfflineStatusSchema>

export const RestaurantOrderAppliedDiscountSchema = Type.Object(
  {
    discountAmount: Type.Optional(
      Type.Number({ description: 'The discount value in smallest unit of relevant currency' }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('Percent'), Type.Literal('FirstTimeCustomer'), Type.Literal('StampCard')],
        { description: 'The type of discount' },
      ),
    ),
  },
  { ref: 'RestaurantOrderAppliedDiscount', description: 'A discount item in an order' },
)

export type RestaurantOrderAppliedDiscount = Static<typeof RestaurantOrderAppliedDiscountSchema>

export const RestaurantOrderCustomerInfoSchema = Type.Object(
  {
    deliveryAddress: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ description: 'The address line' }), {
          description: 'The delivery address of the order',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'The customer name' }), Type.Null()]),
    ),
  },
  { ref: 'RestaurantOrderCustomerInfo', description: 'Information about a customer' },
)

export type RestaurantOrderCustomerInfo = Static<typeof RestaurantOrderCustomerInfoSchema>

export const RestaurantOrderItemSchema = Type.Cyclic(
  {
    RestaurantOrderItemSchema: Type.Object(
      {
        description: Type.Optional(Type.String({ description: 'The description for the item' })),
        itemId: Type.Optional(Type.String({ description: 'The Id of the item' })),
        itemType: Type.Optional(
          Type.Union(
            [Type.Literal('Product'), Type.Literal('MealPart'), Type.Literal('Accessory')],
            { description: 'The type of item' },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the item' })),
        quantity: Type.Optional(Type.Integer({ description: 'The quantity of the item' })),
        subItems: Type.Optional(
          Type.Array(Type.Ref('RestaurantOrderItemSchema'), {
            description: 'The sub items of item, such as meal parts of the meal or accessories',
          }),
        ),
        synonym: Type.Optional(Type.String({ description: 'The synonym of the item' })),
        unitPrice: Type.Optional(Type.Number({ description: 'The unit price for the item' })),
      },
      { description: 'An item in an order' },
    ),
  },
  'RestaurantOrderItemSchema',
  { ref: 'RestaurantOrderItem' },
)

export type RestaurantOrderItem = Static<typeof RestaurantOrderItemSchema>

export const RestaurantOrderPriceBreakdownSchema = Type.Object(
  {
    accountCredits: Type.Optional(
      Type.Number({ description: 'The total amount of account credit(s) applied to the order' }),
    ),
    discounts: Type.Optional(
      Type.Number({ description: 'The total amount of discount(s) applied to the order' }),
    ),
    fees: Type.Optional(
      Type.Number({ description: 'The total amount of fees applied to the order' }),
    ),
    items: Type.Optional(Type.Number({ description: 'The total amount of order items' })),
    vouchers: Type.Optional(
      Type.Number({ description: 'The total amount of voucher(s) applied to the order' }),
    ),
  },
  {
    ref: 'RestaurantOrderPriceBreakdown',
    description: 'The order price breakdown (all amounts in smallest unit of relevant currency)',
  },
)

export type RestaurantOrderPriceBreakdown = Static<typeof RestaurantOrderPriceBreakdownSchema>

export const RestaurantOrderPaymentInfoSchema = Type.Object(
  {
    fees: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(
            Type.String({ description: 'The type of fee, such as delivery or card' }),
          ),
          value: Type.Optional(
            Type.Number({ description: 'The fee value in smallest unit of relevant currency' }),
          ),
        }),
        { description: 'The fees applied to the order' },
      ),
    ),
    paidDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time the order was paid for, if known',
        }),
        Type.Null(),
      ]),
    ),
    paymentLines: Type.Optional(
      Type.Array(
        Type.Object(
          {
            fee: Type.Optional(
              Type.Number({ description: 'The payment fee in smallest unit of relevant currency' }),
            ),
            paymentMethod: Type.Optional(
              Type.String({ description: 'The payment method, such as cash or card' }),
            ),
            value: Type.Optional(
              Type.Number({
                description: 'The payment value in smallest unit of relevant currency',
              }),
            ),
          },
          { description: 'An individual payment line' },
        ),
        { description: 'The payment lines' },
      ),
    ),
  },
  { ref: 'RestaurantOrderPaymentInfo', description: 'Information about a payment' },
)

export type RestaurantOrderPaymentInfo = Static<typeof RestaurantOrderPaymentInfoSchema>

export const RestaurantOrderDetailsSchema = Type.Object(
  {
    appliedDiscounts: Type.Optional(
      Type.Array(RestaurantOrderAppliedDiscountSchema, {
        description: 'List of restaurant applied discounts',
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'The ISO-4217 currency code associated with the all prices and money amounts in order details',
      }),
    ),
    customerInfo: Type.Optional(RestaurantOrderCustomerInfoSchema),
    deliveryPrice: Type.Optional(
      Type.Number({
        description: 'The order delivery price in smallest unit of relevant currency',
      }),
    ),
    dueDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The due date of the order' }),
    ),
    friendlyId: Type.Optional(Type.String({ description: 'The friendly order Id' })),
    id: Type.Optional(Type.String({ description: 'The Id of the order' })),
    orderItems: Type.Optional(
      Type.Array(RestaurantOrderItemSchema, { description: 'List of restaurant order items' }),
    ),
    orderNote: Type.Optional(
      Type.Union([Type.String({ description: 'The customer note to the order' }), Type.Null()]),
    ),
    orderPrice: Type.Optional(
      Type.Number({ description: 'The order price in smallest unit of relevant currency' }),
    ),
    orderPriceBreakdown: Type.Optional(RestaurantOrderPriceBreakdownSchema),
    orderStatus: Type.Optional(
      Type.Union([Type.Literal('Completed'), Type.Literal('Cancelled')], {
        description: 'Status of completed order',
      }),
    ),
    paymentInfo: Type.Optional(RestaurantOrderPaymentInfoSchema),
    paymentType: Type.Optional(
      Type.Union([Type.Literal('Card'), Type.Literal('Cash')], {
        description: 'The payment type (cash or card)',
      }),
    ),
    placedDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The order placed date' }),
    ),
    previousRestaurantOrderCount: Type.Optional(
      Type.Number({
        description: "The customer's previous total number of orders made to this restaurant",
      }),
    ),
    previousTotalOrderCount: Type.Optional(
      Type.Number({
        description: "The customer's previous total number of orders made to all restaurants",
      }),
    ),
    promptAsap: Type.Optional(
      Type.Boolean({
        description: 'The flag that shows whether the customer awaits an order as soon as possible',
      }),
    ),
    serviceType: Type.Optional(
      Type.Union([Type.Literal('Delivery'), Type.Literal('Collection'), Type.Literal('DineIn')], {
        description: 'Type of service (collection, delivery or dine-in)',
      }),
    ),
    statusReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('TooFar'),
          Type.Literal('FakeDelivered'),
          Type.Literal('FakeNotDelivered'),
          Type.Literal('FaxNotReceived'),
          Type.Literal('IncorrectOrder'),
          Type.Literal('NoAnswerFromRestaurant'),
          Type.Literal('MissedByRestaurant'),
          Type.Literal('FakeNotCollected'),
          Type.Literal('RestaurantCannotDeliver'),
          Type.Literal('RejectedByRestaurant'),
          Type.Literal('NewTimeRejected'),
          Type.Literal('SystemError'),
          Type.Literal('RestaurantIsBusy'),
          Type.Literal('TestOrder'),
        ],
        { description: "The reason for the order's status, if known" },
      ),
    ),
    transactionReference: Type.Optional(
      Type.String({ description: 'The payment transaction reference, if known' }),
    ),
  },
  {
    ref: 'RestaurantOrderDetails',
    description: 'An order details',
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
  },
)

export type RestaurantOrderDetails = Static<typeof RestaurantOrderDetailsSchema>

export const RestaurantOrderSummarySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The ISO-4217 currency code associated with the order price' }),
    ),
    deliveryPrice: Type.Optional(
      Type.Number({
        description: 'The order delivery price in smallest unit of relevant currency',
      }),
    ),
    friendlyId: Type.Optional(Type.String({ description: 'The friendly order Id' })),
    id: Type.Optional(Type.String({ description: 'The Id of the order' })),
    orderPrice: Type.Optional(
      Type.Number({ description: 'The order price in smallest unit of relevant currency' }),
    ),
    orderStatus: Type.Optional(
      Type.Union([Type.Literal('Completed'), Type.Literal('Cancelled')], {
        description: 'Status of completed order',
      }),
    ),
    paymentType: Type.Optional(
      Type.Union([Type.Literal('Card'), Type.Literal('Cash')], {
        description: 'The payment type (cash or card)',
      }),
    ),
    placedDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The order placed date' }),
    ),
    serviceType: Type.Optional(
      Type.Union([Type.Literal('Collection'), Type.Literal('Delivery'), Type.Literal('DineIn')], {
        description: 'Type of service (collection, delivery or dine-in)',
      }),
    ),
  },
  { ref: 'RestaurantOrderSummary', description: 'An order summary' },
)

export type RestaurantOrderSummary = Static<typeof RestaurantOrderSummarySchema>

export const RestaurantOrderHistorySchema = Type.Object(
  {
    orders: Type.Optional(
      Type.Array(RestaurantOrderSummarySchema, {
        description: 'List of restaurant order summaries',
      }),
    ),
    paging: Type.Optional(
      Type.Object(
        {
          cursors: Type.Optional(
            Type.Object(
              {
                after: Type.Optional(
                  Type.String({
                    description:
                      'The value should be used in the query parameter named after. It is used as a cursor of the last returned record in the previous request, from which next offset going to be fetched. A missing or empty value indicates that the end of the result set has been reached',
                  }),
                ),
              },
              { description: 'Consists of cursors markers used in pagination' },
            ),
          ),
        },
        { description: 'Consists of pagination information' },
      ),
    ),
  },
  {
    ref: 'RestaurantOrderHistory',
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
  },
)

export type RestaurantOrderHistory = Static<typeof RestaurantOrderHistorySchema>

export const RestaurantOrderSummariesSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'Total number of all orders for date range' }),
    ),
    currencyCode: Type.Optional(
      Type.String({ description: 'The ISO-4217 currency code associated with the total values' }),
    ),
    totalCardOrderValue: Type.Optional(
      Type.Number({ description: 'Total value of card orders for date range' }),
    ),
    totalCashOrderValue: Type.Optional(
      Type.Number({ description: 'Total value of cash orders for date range' }),
    ),
    totalCollectionOrderValue: Type.Optional(
      Type.Number({ description: 'Total value of collection orders for date range' }),
    ),
    totalDeliveryOrderValue: Type.Optional(
      Type.Number({ description: 'Total value of delivery orders for date range' }),
    ),
    totalDeliveryPriceValue: Type.Optional(
      Type.Number({ description: 'Total delivery price value for date range' }),
    ),
    totalDineInOrderValue: Type.Optional(
      Type.Number({ description: 'Total value of dine-in orders for date range' }),
    ),
    totalOrderValue: Type.Optional(
      Type.Number({ description: 'Total value of all orders for date range' }),
    ),
  },
  {
    ref: 'RestaurantOrderSummaries',
    description:
      'An orders summary for date range (all total values in smallest unit of relevant currency)',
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
  },
)

export type RestaurantOrderSummaries = Static<typeof RestaurantOrderSummariesSchema>

export const RestaurantPromotedPlacementInfoSchema = Type.Object(
  {
    defaultPromoted: Type.Optional(Type.Boolean({ description: 'Should be promoted by default' })),
    restaurantId: Type.Optional(Type.String({ description: 'Id of the restaurant' })),
  },
  {
    ref: 'RestaurantPromotedPlacementInfo',
    examples: [{ defaultPromoted: true, restaurantId: '84335' }],
  },
)

export type RestaurantPromotedPlacementInfo = Static<typeof RestaurantPromotedPlacementInfoSchema>

export const RestaurantReviewsSchema = Type.Object(
  {
    reviews: Type.Optional(
      Type.Array(
        Type.Object({
          approvedRestaurantComments: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Any comments left by the restaurant in response to the review approved by a moderator',
              }),
              Type.Null(),
            ]),
          ),
          customerComments: Type.Optional(
            Type.Union([
              Type.String({ description: 'Any comments left by the customer in their review' }),
              Type.Null(),
            ]),
          ),
          customerName: Type.Optional(
            Type.String({ description: 'The (first) name of the customer who left the review' }),
          ),
          friendlyOrderId: Type.Optional(
            Type.String({ description: 'The friendly order Id the review is associated with' }),
          ),
          id: Type.Optional(Type.String({ description: 'The Id of the review' })),
          rateDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The date and time on which the order was made',
            }),
          ),
          ratingAverage: Type.Optional(
            Type.Number({ description: 'The average score left by the customer' }),
          ),
          restaurantComments: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Any comments left by the restaurant in response to the review',
              }),
              Type.Null(),
            ]),
          ),
        }),
        { description: 'List of restaurant reviews' },
      ),
    ),
  },
  {
    ref: 'RestaurantReviews',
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
  },
)

export type RestaurantReviews = Static<typeof RestaurantReviewsSchema>

export const RestaurantReviewsRatingBreakdownSchema = Type.Object(
  {
    badRatingsCount: Type.Optional(
      Type.Integer({ description: 'The count of bad (1,2 stars) ratings across all reviews' }),
    ),
    goodRatingsCount: Type.Optional(
      Type.Integer({ description: 'The count of good (5,6 stars) ratings across all reviews' }),
    ),
    neutralRatingsCount: Type.Optional(
      Type.Integer({ description: 'The count of neutral (3,4 stars) ratings across all reviews' }),
    ),
  },
  { ref: 'RestaurantReviewsRatingBreakdown' },
)

export type RestaurantReviewsRatingBreakdown = Static<typeof RestaurantReviewsRatingBreakdownSchema>

export const RestaurantReviewsSummarySchema = Type.Object(
  {
    ratingAverage: Type.Optional(Type.Number({ description: 'The average score of all reviews' })),
    ratingsBreakdown: Type.Optional(
      Type.Object(
        {
          delivery: Type.Optional(RestaurantReviewsRatingBreakdownSchema),
          overall: Type.Optional(RestaurantReviewsRatingBreakdownSchema),
          quality: Type.Optional(RestaurantReviewsRatingBreakdownSchema),
          service: Type.Optional(RestaurantReviewsRatingBreakdownSchema),
        },
        { description: 'The breakdown of good/neutral/bad reviews for different types of ratings' },
      ),
    ),
    reviewsCount: Type.Optional(Type.Integer({ description: 'The count of all reviews' })),
  },
  {
    ref: 'RestaurantReviewsSummary',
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
  },
)

export type RestaurantReviewsSummary = Static<typeof RestaurantReviewsSummarySchema>

export const RestaurantSearchProductSchema = Type.Object(
  {
    fullName: Type.Optional(Type.String({ description: 'The full name of the product' })),
    price: Type.Optional(Type.Number({ description: 'The price of the product' })),
    productId: Type.Optional(Type.String({ description: 'The id of the product' })),
  },
  {
    ref: 'RestaurantSearchProduct',
    examples: [{ fullName: 'Chicken Korma', price: 799, productId: '289347' }],
  },
)

export type RestaurantSearchProduct = Static<typeof RestaurantSearchProductSchema>

export const RestaurantSearchResponseItemSchema = Type.Object(
  {
    isSponsored: Type.Optional(
      Type.Boolean({
        description:
          'Flag to indicate if the restaurant is sponsored, so has been promoted to the top of the results',
      }),
    ),
    products: Type.Optional(
      Type.Array(RestaurantSearchProductSchema, {
        description:
          'Ordered list of products available from the restaurant which matched the search term',
      }),
    ),
    restaurantId: Type.Optional(Type.String({ description: 'The id of the restaurant' })),
  },
  {
    ref: 'RestaurantSearchResponseItem',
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
  },
)

export type RestaurantSearchResponseItem = Static<typeof RestaurantSearchResponseItemSchema>

export const RestaurantSearchResponseSchema = Type.Object(
  {
    restaurants: Type.Optional(
      Type.Array(RestaurantSearchResponseItemSchema, {
        description: 'Ordered list of restaurants',
      }),
    ),
  },
  {
    ref: 'RestaurantSearchResponse',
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
  },
)

export type RestaurantSearchResponse = Static<typeof RestaurantSearchResponseSchema>

export const RestaurantSettingsResponseSchema = Type.Object(
  {
    isMenuManagementTeaserVisible: Type.Optional(
      Type.Boolean({
        description:
          'A value indicated whether menu management teaser should be shown on restaurant edit menu page',
      }),
    ),
  },
  {
    ref: 'RestaurantSettingsResponse',
    description: 'response containing settings of the restaurant in partner centre',
    examples: [{ isMenuManagementTeaserVisible: false }],
  },
)

export type RestaurantSettingsResponse = Static<typeof RestaurantSettingsResponseSchema>

export const RestaurantSmileyRatingsInspectionSchema = Type.Object(
  {
    inspectionDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Date of the inspection (dd-mm-yyyy). It can be nullable if no inspection was done in the restaurant.',
        }),
        Type.Null(),
      ]),
    ),
    rate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 4,
          description:
            'Smiley Rating of this inspection (4 - lower, 1 - higher). It can be nullable if no inspection was done in the restaurant.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RestaurantSmileyRatingsInspection' },
)

export type RestaurantSmileyRatingsInspection = Static<
  typeof RestaurantSmileyRatingsInspectionSchema
>

export const RestaurantSmileyRatingsResponseSchema = Type.Object(
  {
    inspections: Type.Optional(
      Type.Object(
        {
          first: Type.Optional(RestaurantSmileyRatingsInspectionSchema),
          fourth: Type.Optional(RestaurantSmileyRatingsInspectionSchema),
          second: Type.Optional(RestaurantSmileyRatingsInspectionSchema),
          third: Type.Optional(RestaurantSmileyRatingsInspectionSchema),
        },
        { description: 'Object with the last four inspections from most recent to older' },
      ),
    ),
    isElite: Type.Optional(
      Type.Boolean({ description: 'Flag that ensures a restaurant is rated as Elite' }),
    ),
    restaurantSmileyId: Type.Optional(Type.String({ description: 'Restaurant Smiley Id' })),
    url: Type.Optional(
      Type.String({
        description: 'URL for complete info of this restaurant at https://www.findsmiley.dk',
      }),
    ),
  },
  {
    ref: 'RestaurantSmileyRatingsResponse',
    additionalProperties: false,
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
  },
)

export type RestaurantSmileyRatingsResponse = Static<typeof RestaurantSmileyRatingsResponseSchema>

export const RestaurantUpdateResponseSchema = Type.Object(
  {
    optimizelyData: Type.Optional(
      Type.Union([
        Type.Union([OptimizelyDataSchema], {
          description: 'Details of current Optimizely data file and location',
        }),
        Type.Null(),
      ]),
    ),
    ordersData: Type.Optional(
      Type.Union([
        Type.Union([OrdersDataSchema], {
          description: 'Data containing all changed orders for a restaurant since last call',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RestaurantUpdateResponse', additionalProperties: false },
)

export type RestaurantUpdateResponse = Static<typeof RestaurantUpdateResponseSchema>

export const ReverseGeocodingResponseSchema = Type.Object(
  {
    geometry: Type.Optional(
      Type.Object(
        {
          coordinates: Type.Optional(
            Type.Array(Type.Number(), {
              minItems: 2,
              maxItems: 2,
              description: 'longitude and latitude',
            }),
          ),
          type: Type.Optional(Type.String({ description: 'type of primitive' })),
        },
        { description: 'Geometry information for consumers location' },
      ),
    ),
    properties: Type.Optional(
      Type.Object(
        {
          address: Type.Optional(
            Type.Array(Type.String(), { description: 'list of address chunks' }),
          ),
        },
        { description: 'feature metadata' },
      ),
    ),
    type: Type.Optional(Type.String({ description: 'type of primitive' })),
  },
  {
    ref: 'ReverseGeocodingResponse',
    description: 'Best guess address for passed lat-long',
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
  },
)

export type ReverseGeocodingResponse = Static<typeof ReverseGeocodingResponseSchema>

export const ReviewCommentSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.Union([
        Type.String({ description: 'Comment left by customer/restaurant' }),
        Type.Null(),
      ]),
    ),
    processed: Type.Optional(
      Type.Boolean({ description: 'Will be false until processed by an agent/automation' }),
    ),
    showText: Type.Optional(
      Type.Boolean({
        description:
          "Text for the review comment will be hidden until it has been passed as OK. E.g. ensuring it doesn't contains swear words",
      }),
    ),
  },
  {
    ref: 'ReviewComment',
    additionalProperties: false,
    description: 'Details for a review comment',
    examples: [{ comment: 'Yum!', processed: true, showText: false }],
  },
)

export type ReviewComment = Static<typeof ReviewCommentSchema>

export const ReviewScoresSchema = Type.Object(
  {
    delivery: Type.Optional(Type.Integer({ description: 'The delivery rating' })),
    quality: Type.Optional(Type.Integer({ description: 'The food quality rating' })),
    service: Type.Optional(Type.Integer({ description: 'The restaurant service rating' })),
  },
  {
    ref: 'ReviewScores',
    additionalProperties: false,
    description: 'The star ratings given by a customer',
    examples: [{ delivery: 4, quality: 2, service: 3 }],
  },
)

export type ReviewScores = Static<typeof ReviewScoresSchema>

export const ReviewManagementDataSchema = Type.Object(
  {
    customerCity: Type.Optional(
      Type.Union([Type.String({ description: 'The customers city' }), Type.Null()]),
    ),
    customerComment: Type.Optional(ReviewCommentSchema),
    customerDisplayName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Customer name shown on the public site. Forename only to avoid disclosing PII',
        }),
        Type.Null(),
      ]),
    ),
    customerEmail: Type.Optional(
      Type.Union([
        Type.String({ format: 'email', description: 'The customers email' }),
        Type.Null(),
      ]),
    ),
    hideFromSite: Type.Optional(
      Type.Boolean({
        description:
          "This review is suspect (e.g. a restaurant self-reviewing) so don't display it on the public site",
      }),
    ),
    orderDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'When order was placed' }),
    ),
    orderNumber: Type.Optional(Type.String({ description: 'The user friendly order number' })),
    processed: Type.Optional(
      Type.Boolean({
        description:
          'Flag used to indicate that this review has passed through the validation process.',
      }),
    ),
    ratings: Type.Optional(ReviewScoresSchema),
    restaurantComment: Type.Optional(ReviewCommentSchema),
    restaurantId: Type.Optional(Type.String({ description: 'The restaurant partner Id' })),
    restaurantName: Type.Optional(
      Type.Union([
        Type.String({ description: 'The display name for the restaurant' }),
        Type.Null(),
      ]),
    ),
    reviewDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the review was submitted' }),
    ),
    reviewId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Identifier for ratings - will be equivalent to `RatingCode`' }),
        Type.Null(),
      ]),
    ),
    tenant: Type.Optional(
      Type.Union([Type.String({ description: 'A valid country code, e.g. "uk"' }), Type.Null()]),
    ),
  },
  {
    ref: 'ReviewManagementData',
    additionalProperties: false,
    description: 'A customer review for an order',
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
  },
)

export type ReviewManagementData = Static<typeof ReviewManagementDataSchema>

export const ReviewManagementPagingSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Integer({ description: 'The total number of reviews for the current search' }),
    ),
  },
  {
    ref: 'ReviewManagementPaging',
    additionalProperties: false,
    description: 'Meta data for a set of reviews',
    examples: [{ total: 77 }],
  },
)

export type ReviewManagementPaging = Static<typeof ReviewManagementPagingSchema>

export const ReviewManagementPagedListSchema = Type.Object(
  {
    paging: Type.Optional(ReviewManagementPagingSchema),
    reviews: Type.Optional(
      Type.Union([
        Type.Array(ReviewManagementDataSchema, { description: 'The current page of reviews' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ReviewManagementPagedList',
    additionalProperties: false,
    description:
      'Represents a page of reviews plus data about the overall result set. E.g. total number of results for the search.',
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
  },
)

export type ReviewManagementPagedList = Static<typeof ReviewManagementPagedListSchema>

export const RichMediaImageBatchResponseSchema = Type.Object(
  {
    batchStatus: Type.Union(
      [
        Type.Literal('Queued'),
        Type.Literal('Running'),
        Type.Literal('Succeeded'),
        Type.Literal('PartiallySucceeded'),
        Type.Literal('Failed'),
        Type.Literal('Cancelled'),
      ],
      { description: 'The status of batch request' },
    ),
    images: Type.Optional(
      Type.Array(
        Type.Object({
          failureReason: Type.Optional(
            Type.String({
              description: 'Can contain additional information about image publishing failure',
            }),
          ),
          imageContext: Type.Record(Type.String(), Type.String(), {
            description:
              'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
          }),
          imageStatus: Type.Union([Type.Literal('Succeeded'), Type.Literal('Failed')], {
            description: 'The status of individual image',
          }),
          sourceImageUrl: Type.String({
            description:
              'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
          }),
          urlTemplate: Type.Optional(
            Type.String({
              description:
                'Image URL template that can be used to access the image. Mandatory transformations are already baked in the URL template. The {transformations} placeholder can be replaced with additional Cloudinary transformations that suit your need (e.g. height, width etc). For more details see https://cloudinary.com/documentation/image_transformations',
            }),
          ),
        }),
        { maxItems: 500, description: 'The array of images in the batch' },
      ),
    ),
  },
  {
    ref: 'RichMediaImageBatchResponse',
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
  },
)

export type RichMediaImageBatchResponse = Static<typeof RichMediaImageBatchResponseSchema>

export const RichMediaImagePublishRequestSchema = Type.Object(
  {
    imageType: Type.String({
      description:
        'Image type of published images. Must match an image type defined in the metadata for your client.',
    }),
    images: Type.Array(
      Type.Object({
        imageContext: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Image context in dictionary format. Can contain additional data that will be published alongside the image.',
          }),
        ),
        sourceImageUrl: Type.Optional(
          Type.String({
            description:
              'Source image URL. The remote HTTP or HTTPS URL address of an existing image or a private S3 object URL in a whitelisted bucket.',
          }),
        ),
      }),
      { minItems: 1, maxItems: 500, description: 'The array of images to publish.' },
    ),
  },
  {
    ref: 'RichMediaImagePublishRequest',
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
  },
)

export type RichMediaImagePublishRequest = Static<typeof RichMediaImagePublishRequestSchema>

export const SearchByConsumerResponseSchema = Type.Object(
  {
    cards: Type.Optional(
      Type.Array(
        Type.Object({ amount: Type.Optional(Type.Integer()), pan: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'SearchByConsumerResponse' },
)

export type SearchByConsumerResponse = Static<typeof SearchByConsumerResponseSchema>

export const SearchByPanResponseSchema = Type.Object(
  {
    amount: Type.Optional(Type.Integer()),
    pan: Type.Optional(Type.String()),
    redemptionHistory: Type.Optional(
      Type.Array(
        Type.Object({
          consumerId: Type.Optional(Type.String()),
          redeemedOn: Type.Optional(Type.String({ format: 'date-time' })),
          status: Type.Optional(Type.Union([Type.Literal('Redeemed'), Type.Literal('Failed')])),
          statusDetails: Type.Optional(Type.String()),
          transactionId: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'SearchByPanResponse' },
)

export type SearchByPanResponse = Static<typeof SearchByPanResponseSchema>

export const LocalDateTimeSchema = Type.String({
  ref: 'local-date-time',
  pattern:
    '^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[01]|0[1-9]|[12][0-9])T(2[0-3]|[01][0-9]):([0-5][0-9]):([0-5][0-9])(\\.[0-9]+)?$',
  description:
    'A local date time object, conforming to `ISO-8601`, but with only a partial time representation and no time offset.',
})

export type LocalDateTime = Static<typeof LocalDateTimeSchema>

export const SearchRestaurantSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Object({
        City: Type.Optional(Type.String()),
        FirstLine: Type.Optional(Type.String()),
        Latitude: Type.Optional(Type.Number()),
        Longitude: Type.Optional(Type.Number()),
        Postcode: Type.Optional(Type.String()),
      }),
    ),
    Badges: Type.Optional(Type.Array(Type.Object({}))),
    BrandName: Type.Optional(Type.String()),
    City: Type.Optional(Type.String()),
    CollectionMenuId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    CuisineTypes: Type.Optional(
      Type.Array(
        Type.Object({
          Id: Type.Optional(Type.Number()),
          IsTopCuisine: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
    Cuisines: Type.Optional(
      Type.Array(
        Type.Object({ Name: Type.Optional(Type.String()), SeoName: Type.Optional(Type.String()) }),
      ),
    ),
    Deals: Type.Optional(
      Type.Array(
        Type.Object({
          Description: Type.Optional(Type.String()),
          DiscountPercent: Type.Optional(Type.Number()),
          OfferType: Type.Optional(Type.String()),
          QualifyingPrice: Type.Optional(Type.Number()),
        }),
      ),
    ),
    DefaultDisplayRank: Type.Optional(Type.Number()),
    DeliveryChargeBands: Type.Optional(
      Type.Array(
        Type.Object({
          BasketThresholdPrice: Type.Optional(Type.Number()),
          DeliveryChargeBelowThreshold: Type.Optional(Type.Number()),
        }),
      ),
    ),
    DeliveryCost: Type.Optional(Type.Number()),
    DeliveryEtaMinutes: Type.Optional(
      Type.Object({
        Approximate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        RangeLower: Type.Optional(Type.Number()),
        RangeUpper: Type.Optional(Type.Number()),
      }),
    ),
    DeliveryMenuId: Type.Optional(Type.Number()),
    DeliveryOpeningTime: Type.Optional(Type.String({ format: 'date-time' })),
    DeliveryOpeningTimeLocal: Type.Optional(LocalDateTimeSchema),
    DeliveryOpeningTimeUtc: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    DeliveryStartTime: Type.Optional(Type.String({ format: 'date-time' })),
    DeliveryTime: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DeliveryTimeMinutes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DeliveryWorkingTimeMinutes: Type.Optional(Type.Number()),
    DeliveryZipcode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Description: Type.Optional(Type.String()),
    DriveDistance: Type.Optional(Type.Number()),
    DriveInfoCalculated: Type.Optional(Type.Boolean()),
    HygieneRating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Id: Type.Optional(Type.Number()),
    IsBrand: Type.Optional(Type.Boolean()),
    IsCloseBy: Type.Optional(Type.Boolean()),
    IsCollection: Type.Optional(Type.Boolean()),
    IsDelivery: Type.Optional(Type.Boolean()),
    IsFreeDelivery: Type.Optional(Type.Boolean()),
    IsHalal: Type.Optional(Type.Boolean()),
    IsNew: Type.Optional(Type.Boolean()),
    IsOpenNow: Type.Optional(Type.Boolean()),
    IsOpenNowForCollection: Type.Optional(Type.Boolean()),
    IsOpenNowForDelivery: Type.Optional(Type.Boolean()),
    IsOpenNowForPreorder: Type.Optional(Type.Boolean()),
    IsPremier: Type.Optional(Type.Boolean()),
    IsSponsored: Type.Optional(Type.Boolean()),
    IsTemporarilyOffline: Type.Optional(Type.Boolean()),
    IsTemporaryBoost: Type.Optional(Type.Boolean()),
    IsTestRestaurant: Type.Optional(Type.Boolean()),
    LastUpdated: Type.Optional(LocalDateTimeSchema),
    Latitude: Type.Optional(Type.Number()),
    Logo: Type.Optional(
      Type.Array(Type.Object({ StandardResolutionURL: Type.Optional(Type.String()) })),
    ),
    LogoUrl: Type.Optional(Type.String()),
    Longitude: Type.Optional(Type.Number()),
    MinimumDeliveryValue: Type.Optional(Type.Number()),
    Name: Type.Optional(Type.String()),
    NewnessDate: Type.Optional(LocalDateTimeSchema),
    NumberOfRatings: Type.Optional(Type.Number()),
    OfferPercent: Type.Optional(Type.Number()),
    Offers: Type.Optional(Type.Array(Type.Any())),
    OpeningTime: Type.Optional(Type.String({ format: 'date-time' })),
    OpeningTimeIso: Type.Optional(LocalDateTimeSchema),
    OpeningTimeLocal: Type.Optional(LocalDateTimeSchema),
    OpeningTimeUtc: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    OpeningTimes: Type.Optional(Type.Array(Type.Object({}))),
    Postcode: Type.Optional(Type.String()),
    Rating: Type.Optional(
      Type.Object({
        Average: Type.Optional(Type.Number()),
        Count: Type.Optional(Type.Number()),
        StarRating: Type.Optional(Type.Number()),
      }),
    ),
    RatingAverage: Type.Optional(Type.Number()),
    RatingStars: Type.Optional(Type.Number()),
    ReasonWhyTemporarilyOffline: Type.Optional(Type.String()),
    Score: Type.Optional(Type.Number()),
    ScoreMetaData: Type.Optional(
      Type.Array(
        Type.Object({ Key: Type.Optional(Type.String()), Value: Type.Optional(Type.String()) }),
      ),
    ),
    SecondDateRank: Type.Optional(Type.Number()),
    SecondDateRanking: Type.Optional(Type.Number()),
    SendsOnItsWayNotifications: Type.Optional(Type.Boolean()),
    ServiceableAreas: Type.Optional(Type.Array(Type.Object({}))),
    ShowSmiley: Type.Optional(Type.Boolean()),
    SmileyDate: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    SmileyElite: Type.Optional(Type.Boolean()),
    SmileyResult: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    SmileyUrl: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    SponsoredPosition: Type.Optional(Type.Number()),
    Tags: Type.Optional(Type.Array(Type.String())),
    UniqueName: Type.Optional(Type.String()),
    Url: Type.Optional(Type.String()),
  },
  { ref: 'SearchRestaurant' },
)

export type SearchRestaurant = Static<typeof SearchRestaurantSchema>

export const SearchResponseSchema = Type.Object(
  {
    CuisineSets: Type.Optional(
      Type.Array(
        Type.Object({
          Cuisines: Type.Optional(
            Type.Array(
              Type.Object({
                Name: Type.Optional(Type.String()),
                SeoName: Type.Optional(Type.String()),
              }),
            ),
          ),
          Id: Type.Optional(Type.String()),
          Name: Type.Optional(Type.String()),
          Type: Type.Optional(Type.String()),
        }),
      ),
    ),
    Dishes: Type.Optional(
      Type.Array(
        Type.Object({
          Best: Type.Optional(
            Type.Array(
              Type.Object({
                FullName: Type.Optional(
                  Type.String({ description: 'The full name of the product' }),
                ),
                Price: Type.Optional(Type.Number({ description: 'The price of the product' })),
                ProductId: Type.Optional(
                  Type.Number({
                    description:
                      'Deprecated field no longer populated, but retained for backwards compatibility with clients',
                  }),
                ),
                StrProductId: Type.Optional(Type.String({ description: 'The id of the product' })),
              }),
            ),
          ),
          RestaurantId: Type.Optional(Type.Number()),
          Similar: Type.Optional(
            Type.Array(
              Type.Object({
                FullName: Type.Optional(Type.String()),
                Price: Type.Optional(Type.Number()),
                ProductId: Type.Optional(Type.Number()),
              }),
            ),
          ),
        }),
      ),
    ),
    MetaData: Type.Optional(
      Type.Object({
        Area: Type.Optional(Type.String()),
        CanonicalName: Type.Optional(Type.String()),
        CuisineDetails: Type.Optional(
          Type.Array(
            Type.Object({
              Name: Type.Optional(Type.String()),
              SeoName: Type.Optional(Type.String()),
              Total: Type.Optional(Type.Number()),
            }),
          ),
        ),
        District: Type.Optional(Type.String()),
        Latitude: Type.Optional(
          Type.Number({ description: 'The latitude of the search location' }),
        ),
        Longitude: Type.Optional(
          Type.Number({ description: 'The longitude of the search location' }),
        ),
        Postcode: Type.Optional(Type.String()),
        ResultCount: Type.Optional(Type.Number()),
        SearchedTerms: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
        TagDetails: Type.Optional(
          Type.Array(
            Type.Object({
              BackgroundColour: Type.Optional(Type.String()),
              Colour: Type.Optional(Type.String()),
              DisplayName: Type.Optional(Type.String()),
              Key: Type.Optional(Type.String()),
              Priority: Type.Optional(Type.Number()),
            }),
          ),
        ),
      }),
    ),
    RestaurantSets: Type.Optional(
      Type.Array(
        Type.Object({
          Id: Type.Optional(Type.String()),
          Name: Type.Optional(Type.String()),
          Restaurants: Type.Optional(
            Type.Array(
              Type.Object({
                Id: Type.Optional(Type.Number()),
                Metadata: Type.Optional(
                  Type.Array(
                    Type.Object({
                      Key: Type.Optional(Type.String()),
                      Value: Type.Optional(Type.String()),
                    }),
                  ),
                ),
              }),
            ),
          ),
          Type: Type.Optional(Type.String()),
        }),
      ),
    ),
    Restaurants: Type.Optional(Type.Array(SearchRestaurantSchema)),
    ShortResultText: Type.Optional(Type.String()),
    Views: Type.Optional(
      Type.Array(
        Type.Object({
          Components: Type.Optional(
            Type.Object({
              Id: Type.Optional(Type.String()),
              TemplateName: Type.Optional(Type.String()),
              TrackingId: Type.Optional(Type.String()),
              Type: Type.Optional(Type.String()),
              ViewData: Type.Optional(Type.Object({})),
            }),
          ),
          Target: Type.Optional(Type.String()),
        }),
      ),
    ),
    area: Type.Optional(Type.String()),
    deliveryFees: Type.Optional(
      Type.Object(
        {
          restaurants: Type.Optional(
            Type.Record(Type.String(), RestaurantDeliveryFeesSchema, {
              description: 'Dictionary of `restaurantIds` to delivery fees.',
            }),
          ),
        },
        { description: 'Information related to delivery fees.' },
      ),
    ),
    promotedPlacement: Type.Optional(
      Type.Object(
        {
          filteredSearchPromotedLimit: Type.Optional(
            Type.Number({ description: 'How many restaurants to promote when search is filtered' }),
          ),
          rankedIds: Type.Optional(
            Type.Array(Type.Number(), {
              description: 'Restaurants that can be promoted, in preferred order',
            }),
          ),
          restaurants: Type.Optional(
            Type.Record(Type.String(), RestaurantPromotedPlacementInfoSchema, {
              description: 'Dictionary of `restaurantIds` to promoted placement info.',
            }),
          ),
        },
        { description: 'Information related to promoted placement restaurants.' },
      ),
    ),
  },
  {
    ref: 'SearchResponse',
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
  },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const SearchWebResponseSchema = Type.Object(
  {
    Closed: Type.Optional(Type.Array(SearchRestaurantSchema)),
    Offline: Type.Optional(Type.Array(SearchRestaurantSchema)),
    Open: Type.Optional(Type.Array(SearchRestaurantSchema)),
  },
  { ref: 'SearchWebResponse' },
)

export type SearchWebResponse = Static<typeof SearchWebResponseSchema>

export const SecretsResponseSchema = Type.Object(
  {
    secrets: Type.Optional(
      Type.Union([
        Type.Record(
          Type.String(),
          Type.Record(Type.String(), Type.String({ description: 'Secret value' }), {
            description: 'Key of a single secret',
          }),
          { description: 'Dictionary of secrets providers available' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SecretsResponse', additionalProperties: false },
)

export type SecretsResponse = Static<typeof SecretsResponseSchema>

export const SendSmsRequestSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Union([Type.String({ description: 'Message to send' }), Type.Null()]),
    ),
  },
  { ref: 'SendSmsRequest', additionalProperties: false },
)

export type SendSmsRequest = Static<typeof SendSmsRequestSchema>

export const SendSmsResponseSchema = Type.Object(
  {
    mobileNumberUsed: Type.Optional(
      Type.Union([
        Type.String({ description: 'Mobile number to which message were sent' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SendSmsResponse', additionalProperties: false },
)

export type SendSmsResponse = Static<typeof SendSmsResponseSchema>

export const ServiceTimesCollectionSchema = Type.Array(
  Type.Object({
    end: Type.Optional(
      Type.String({
        pattern: '^([0-1]\\d|2[0-3]):[0-5]\\d$:[0-5]\\d$',
        description:
          "Local end time of the slot in hh:mm:ss format. The end time occurs on the next day if less than or equal to the start time. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
      }),
    ),
    start: Type.Optional(
      Type.String({
        pattern: '^([0-1]\\d|2[0-3]):[0-5]\\d$:[0-5]\\d$',
        description:
          "Start time of the slot in hh:mm:ss format. Times are in the restaurant's time zone which can be obtained by converting `location.geoPosition` value from [the restaurant's details](#operation/GetRestaurantDetails) using a lookup API such as `timezonedb.com`.",
      }),
    ),
  }),
  { ref: 'ServiceTimesCollection' },
)

export type ServiceTimesCollection = Static<typeof ServiceTimesCollectionSchema>

export const ServiceTimesServicesSchema = Type.Object(
  {
    collection: Type.Optional(ServiceTimesCollectionSchema),
    delivery: Type.Optional(ServiceTimesCollectionSchema),
  },
  { ref: 'ServiceTimesServices' },
)

export type ServiceTimesServices = Static<typeof ServiceTimesServicesSchema>

export const ServiceTimesDaysSchema = Type.Object(
  {
    friday: Type.Optional(ServiceTimesServicesSchema),
    monday: Type.Optional(ServiceTimesServicesSchema),
    saturday: Type.Optional(ServiceTimesServicesSchema),
    sunday: Type.Optional(ServiceTimesServicesSchema),
    thursday: Type.Optional(ServiceTimesServicesSchema),
    tuesday: Type.Optional(ServiceTimesServicesSchema),
    wednesday: Type.Optional(ServiceTimesServicesSchema),
  },
  { ref: 'ServiceTimesDays', description: 'The desired times at which a restaurant is in service' },
)

export type ServiceTimesDays = Static<typeof ServiceTimesDaysSchema>

export const ServiceTimesSchema = Type.Object(
  { serviceTimes: Type.Optional(ServiceTimesDaysSchema) },
  {
    ref: 'ServiceTimes',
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
  },
)

export type ServiceTimes = Static<typeof ServiceTimesSchema>

export const ServiceTypeSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'ServiceType',
  description: '',
})

export type ServiceType = Static<typeof ServiceTypeSchema>

export const SetPaymentModeRequestSchema = Type.Object(
  {
    paymentMode: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('CardOnly'), Type.Literal('CardAndCash')], {
          description: 'New payment mode',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SetPaymentModeRequest', additionalProperties: false },
)

export type SetPaymentModeRequest = Static<typeof SetPaymentModeRequestSchema>

export const SetProductsOfflineRequestSchema = Type.Object(
  {
    NextAvailableAt: Type.String({
      format: 'date-time',
      description:
        'The time when products should be brought back online. This may be delayed by up to 5 minutes. There is no upper time limit.',
    }),
    ProductIds: Type.Array(Type.String(), { description: 'Product ids to set offline.' }),
    RequestedBy: Type.String({
      description: 'Consists of information about who requested changes.',
    }),
  },
  { ref: 'SetProductsOfflineRequest' },
)

export type SetProductsOfflineRequest = Static<typeof SetProductsOfflineRequestSchema>

export const SetProductsOnlineRequestSchema = Type.Object(
  {
    ProductIds: Type.Array(Type.String(), { description: 'Product IDs to set online.' }),
    RequestedBy: Type.String({
      description: 'Consists of information about who requested changes.',
    }),
  },
  { ref: 'SetProductsOnlineRequest' },
)

export type SetProductsOnlineRequest = Static<typeof SetProductsOnlineRequestSchema>

export const SetupOrderpadRequestSchema = Type.Object(
  {
    phoneNumber: Type.Optional(
      Type.Union([Type.String({ description: 'Callback phone number' }), Type.Null()]),
    ),
    postCode: Type.Optional(
      Type.Union([Type.String({ description: 'Set up postcode' }), Type.Null()]),
    ),
    setupType: Type.Optional(OrderpadSetupTypeSchema),
  },
  { ref: 'SetupOrderpadRequest', additionalProperties: false },
)

export type SetupOrderpadRequest = Static<typeof SetupOrderpadRequestSchema>

export const SkipMenuEditorGatewayRequestSchema = Type.Object(
  {
    query: Type.Optional(Type.String({ description: 'GraphQL statement' })),
    variables: Type.Optional(Type.Object({}, { description: 'variables used in query' })),
  },
  { ref: 'SkipMenuEditorGatewayRequest', description: 'GraphQL request' },
)

export type SkipMenuEditorGatewayRequest = Static<typeof SkipMenuEditorGatewayRequestSchema>

export const SkipMenuEditorGatewayResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({}, { description: 'GraphQL data response' })),
    errors: Type.Optional(Type.Array(Type.Object({}), { description: 'GraphQL errors response' })),
  },
  { ref: 'SkipMenuEditorGatewayResponse', description: 'GraphQL response' },
)

export type SkipMenuEditorGatewayResponse = Static<typeof SkipMenuEditorGatewayResponseSchema>

export const TakeOfflineRequestSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.Union([Type.String({ description: 'Any additional information' }), Type.Null()]),
    ),
    tempOfflineType: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('TempOffline'), Type.Literal('ClosedToday')], {
          description: 'Identifier of the reason for taking the restaurant offline',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TakeOfflineRequest', additionalProperties: false },
)

export type TakeOfflineRequest = Static<typeof TakeOfflineRequestSchema>

export const TakeProductOffTheMenuCommandSchema = Type.Object(
  {
    createdBy: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Application which requested operation e.g. Orderpad, RestaurantApp',
        }),
        Type.Null(),
      ]),
    ),
    productIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'List of product Ids to be taken offline' }),
        Type.Null(),
      ]),
    ),
    requestedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Request date and time in ISO 8601 format',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TakeProductOffTheMenuCommand', additionalProperties: false },
)

export type TakeProductOffTheMenuCommand = Static<typeof TakeProductOffTheMenuCommandSchema>

export const Takeaway400ErrorResponseSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'A description of the error.' })),
    errorCode: Type.Optional(
      Type.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      }),
    ),
    validationErrors: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          {
            errors: Type.Optional(Type.Array(Type.String(), { description: 'Error explanation.' })),
          },
          { description: 'Field name that contains error.' },
        ),
        { description: 'Validation error messages for each field.' },
      ),
    ),
  },
  { ref: 'Takeaway400ErrorResponse', description: 'A HTTP 400 error response' },
)

export type Takeaway400ErrorResponse = Static<typeof Takeaway400ErrorResponseSchema>

export const Takeaway4XXErrorResponseSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'A description of the error.' })),
    errorCode: Type.Optional(
      Type.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      }),
    ),
  },
  { ref: 'Takeaway4XXErrorResponse', description: 'A HTTP 4xx error response' },
)

export type Takeaway4XXErrorResponse = Static<typeof Takeaway4XXErrorResponseSchema>

export const Takeaway500ErrorResponseSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'A description of the error.' })),
    errorCode: Type.Optional(
      Type.String({
        description:
          'A value that helps identify this response back to logs, so we can easily find this specific fault.',
      }),
    ),
  },
  { ref: 'Takeaway500ErrorResponse', description: 'A HTTP 500 error response' },
)

export type Takeaway500ErrorResponse = Static<typeof Takeaway500ErrorResponseSchema>

export const TokenRequestSchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Only required if the client is not authenticating with the same authorisation server.',
        }),
        Type.Null(),
      ]),
    ),
    code: Type.Optional(
      Type.String({
        description: 'The authorisation code received from the authorisation server.',
      }),
    ),
    code_verifier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'High-entropy cryptographic random string with a minimum length of 43 characters and a maximum length of 128 characters.',
        }),
        Type.Null(),
      ]),
    ),
    grant_type: Type.Optional(
      Type.String({ description: 'OAuth grant type. Value MUST be set to `authorization_code`.' }),
    ),
    redirect_uri: Type.Optional(
      Type.String({ description: 'URI to form the path for a redirect response.' }),
    ),
  },
  {
    ref: 'TokenRequest',
    description: 'The request object for retrieving an access token.',
    examples: [
      {
        client_id: 'example_clientid',
        code: 'D4DE0039-8193-48A1-BA2D-49E6F0C8ADFF',
        code_verifier: 'kPjhpIVnKGBq3YvnjLDBo65pi91YI4ReJoRV1WMryJa',
        grant_type: 'authorization_code',
        redirect_uri: 'example.com',
      },
    ],
  },
)

export type TokenRequest = Static<typeof TokenRequestSchema>

export const TokenRequestErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description:
          'Error code. Can be one of: `invalid_request`, `invalid_client`, `invalid_grant`, `unauthorized_client`, `unsupported_grant_type`, `invalid_scope`.',
      }),
    ),
  },
  {
    ref: 'TokenRequestErrorResponse',
    description: 'The error response object for token request endpoint.',
    examples: [{ error: 'invalid_request' }],
  },
)

export type TokenRequestErrorResponse = Static<typeof TokenRequestErrorResponseSchema>

export const TokenRequestSuccessResponseSchema = Type.Object(
  { access_token: Type.Optional(Type.String({ description: 'The JWT access token.' })) },
  {
    ref: 'TokenRequestSuccessResponse',
    description: 'The success response object for token request endpoint.',
    examples: [
      {
        access_token:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
      },
    ],
  },
)

export type TokenRequestSuccessResponse = Static<typeof TokenRequestSuccessResponseSchema>

export const TwiMLResultSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({
        description: 'set of special TwiML instructions defined by Twilio that will be executed',
        readOnly: true,
      }),
    ),
  },
  { ref: 'TwiMLResult' },
)

export type TwiMLResult = Static<typeof TwiMLResultSchema>

export const TwilioDebuggingEventRequestSchema = Type.Object(
  {
    accountSid: Type.Optional(
      Type.String({
        description: 'Unique identifier of the account that generated the Debugger event',
        examples: ['ACxxxxxxxxxxxxxxxxxxxxxxxx'],
      }),
    ),
    level: Type.Optional(
      Type.String({
        description: 'Severity of the Debugger event. Possible values are Error and Warning',
        examples: ['Error'],
      }),
    ),
    parentAccountSid: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the Parent Account. This parameter only exists if the above account is a sub account',
        examples: ['ACxxxxxxxxxxxxxxxxxxxxxxxx'],
      }),
    ),
    payload: Type.Optional(
      Type.String({
        description:
          'JSON data specific to the Debugging Event. More details - https://www.twilio.com/docs/usage/troubleshooting/debugging-event-webhooks#payload',
        examples: [
          '{resource_sid: CAxxxx, service_sid: SSxxxx, error_code: 13227 ,webhook: null, more_info: {  Msg : No International Permission. , ErrorCode : 13227 , LogLevel : WARN }}',
        ],
      }),
    ),
    payloadType: Type.Optional(
      Type.String({ description: 'Type of the payload', examples: ['application/json'] }),
    ),
    sid: Type.Optional(
      Type.String({
        description: 'Unique identifier of the Debugger event',
        examples: ['NOxxxxx'],
      }),
    ),
    timestamp: Type.Optional(
      Type.String({
        description: 'Time of occurrence of the Debugger event',
        examples: ['2020-01-01T23:28:54.000Z'],
      }),
    ),
  },
  {
    ref: 'TwilioDebuggingEventRequest',
    description: 'Information about errors and warnings which could occur on Twilio account',
  },
)

export type TwilioDebuggingEventRequest = Static<typeof TwilioDebuggingEventRequestSchema>

export const TwilioIncomingMessageCallbackRequestSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'The body of the text message being sent' })),
    from: Type.Optional(Type.String({ description: 'The number of the sender in E.164 format' })),
  },
  { ref: 'TwilioIncomingMessageCallbackRequest' },
)

export type TwilioIncomingMessageCallbackRequest = Static<
  typeof TwilioIncomingMessageCallbackRequestSchema
>

export const TwilioIncomingVoiceCallbackRequestSchema = Type.Object(
  {
    digits: Type.Optional(
      Type.String({ description: 'Any digits the caller has entered on their phone' }),
    ),
    from: Type.Optional(Type.String({ description: 'The number of the caller in E.164 format' })),
  },
  { ref: 'TwilioIncomingVoiceCallbackRequest' },
)

export type TwilioIncomingVoiceCallbackRequest = Static<
  typeof TwilioIncomingVoiceCallbackRequestSchema
>

export const TwilioInteractionCallbackRequestSchema = Type.Object(
  {
    inboundParticipantSid: Type.Optional(
      Type.String({ description: 'The SID of the inbound Participant resource' }),
    ),
    inboundResourceSid: Type.Optional(
      Type.String({ description: 'The SID of the inbound resource' }),
    ),
    inboundResourceStatus: Type.Optional(
      Type.String({ description: 'The inbound resource status of the Interaction' }),
    ),
    inboundResourceType: Type.Optional(Type.String({ description: 'The inbound resource type' })),
    inboundResourceUrl: Type.Optional(
      Type.String({ description: 'The URL of the Twilio inbound resource' }),
    ),
    interactionAccountSid: Type.Optional(
      Type.String({ description: 'The SID of the Account that created the Interaction resource' }),
    ),
    interactionData: Type.Optional(
      Type.String({
        description: 'A JSON string that includes the message body of message interactions',
      }),
    ),
    interactionDateCreated: Type.Optional(
      Type.String({ description: 'The date and time when the resource was created' }),
    ),
    interactionDateUpdated: Type.Optional(
      Type.String({ description: 'The date and time when the resource was last updated' }),
    ),
    interactionServiceSid: Type.Optional(
      Type.String({ description: 'The SID of the parent Service resource' }),
    ),
    interactionSessionSid: Type.Optional(
      Type.String({ description: 'The SID of the parent Session resource' }),
    ),
    interactionSid: Type.Optional(
      Type.String({ description: 'The unique string to identify the Interaction resource' }),
    ),
    interactionType: Type.Optional(Type.String({ description: 'The Type of the Interaction' })),
    outboundParticipantSid: Type.Optional(
      Type.String({ description: 'The SID of the outbound Participant' }),
    ),
    outboundResourceSid: Type.Optional(
      Type.String({ description: 'The SID of the outbound resource' }),
    ),
    outboundResourceStatus: Type.Optional(
      Type.String({ description: 'The outbound resource status of the Interaction' }),
    ),
    outboundResourceType: Type.Optional(Type.String({ description: 'The outbound resource type' })),
    outboundResourceUrl: Type.Optional(
      Type.String({ description: 'The URL of the Twilio outbound resource' }),
    ),
  },
  { ref: 'TwilioInteractionCallbackRequest' },
)

export type TwilioInteractionCallbackRequest = Static<typeof TwilioInteractionCallbackRequestSchema>

export const TwilioProxyOutOfSessionCallbackRequestSchema = Type.Object(
  {
    callSid: Type.Optional(
      Type.String({ description: 'A unique identifier for the call, generated by Twilio' }),
    ),
    from: Type.Optional(
      Type.String({ description: 'The number the call or text message is from in E.164 format' }),
    ),
    sessionDateEnded: Type.Optional(
      Type.Union([
        Type.String({ description: 'The date and time in which the proxy session ended' }),
        Type.Null(),
      ]),
    ),
    sessionSid: Type.Optional(
      Type.String({
        description: 'A unique identifier for the proxy session, generated by Twilio',
      }),
    ),
    smsSid: Type.Optional(
      Type.String({ description: 'A unique identifier for the sms, generated by Twilio' }),
    ),
  },
  { ref: 'TwilioProxyOutOfSessionCallbackRequest' },
)

export type TwilioProxyOutOfSessionCallbackRequest = Static<
  typeof TwilioProxyOutOfSessionCallbackRequestSchema
>

export const UnauthorisedMarketingResponseSchema = Type.Intersect(
  [
    MarketingErrorResponseSchema,
    Type.Object({}, { additionalProperties: false, description: '401 Unauthorised Returned' }),
  ],
  {
    ref: 'UnauthorisedMarketingResponse',
    examples: [
      {
        errors: [{ description: 'Unauthorised', errorCode: '401' }],
        faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
        message: 'Unauthorised',
      },
    ],
  },
)

export type UnauthorisedMarketingResponse = Static<typeof UnauthorisedMarketingResponseSchema>

export const UpdateModifierSchema = Type.Object(
  { ModifierId: Type.Optional(Type.String()), Quantity: Type.Optional(Type.Number()) },
  { ref: 'UpdateModifier' },
)

export type UpdateModifier = Static<typeof UpdateModifierSchema>

export const UpdateModifierGroupSchema = Type.Object(
  {
    ModifierGroupId: Type.Optional(Type.String()),
    Modifiers: Type.Optional(Type.Array(UpdateModifierSchema)),
  },
  { ref: 'UpdateModifierGroup' },
)

export type UpdateModifierGroup = Static<typeof UpdateModifierGroupSchema>

export const UpdateRemovedIngredientSchema = Type.Object(
  { Details: Type.Optional(Type.String()) },
  { ref: 'UpdateRemovedIngredient' },
)

export type UpdateRemovedIngredient = Static<typeof UpdateRemovedIngredientSchema>

export const UpdateAddedProductSchema = Type.Object(
  {
    Date: Type.Optional(Type.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
    ModifierGroups: Type.Optional(Type.Union([Type.Array(UpdateModifierGroupSchema), Type.Null()])),
    ProductId: Type.Optional(Type.String()),
    Quantity: Type.Optional(Type.Number()),
    RemovedIngredients: Type.Optional(
      Type.Union([Type.Array(UpdateRemovedIngredientSchema), Type.Null()]),
    ),
  },
  { ref: 'UpdateAddedProduct' },
)

export type UpdateAddedProduct = Static<typeof UpdateAddedProductSchema>

export const UpdateDealGroupSchema = Type.Object(
  {
    DealGroupId: Type.Optional(Type.String()),
    Products: Type.Optional(Type.Array(UpdateAddedProductSchema)),
  },
  { ref: 'UpdateDealGroup' },
)

export type UpdateDealGroup = Static<typeof UpdateDealGroupSchema>

export const UpdateAddedDealSchema = Type.Object(
  {
    Date: Type.Optional(Type.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
    DealGroups: Type.Optional(Type.Array(UpdateDealGroupSchema)),
    ProductId: Type.Optional(Type.String()),
    Quantity: Type.Optional(Type.Number()),
  },
  { ref: 'UpdateAddedDeal' },
)

export type UpdateAddedDeal = Static<typeof UpdateAddedDealSchema>

export const UpdateRemovedSchema = Type.Object(
  {
    BasketProductId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for a product in the basket. This is needed to support complex products to make sure remove/update is applied to the correct product.',
      }),
    ),
    Date: Type.Optional(Type.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
  },
  { ref: 'UpdateRemoved' },
)

export type UpdateRemoved = Static<typeof UpdateRemovedSchema>

export const UpdateQuantitySchema = Type.Object(
  {
    Change: Type.Optional(Type.Number({ description: 'Value to apply to existing quantity.' })),
    Total: Type.Optional(Type.Number({ description: 'Value that replaces the current quantity.' })),
  },
  { ref: 'UpdateQuantity' },
)

export type UpdateQuantity = Static<typeof UpdateQuantitySchema>

export const UpdateUpdatedDealSchema = Type.Object(
  {
    BasketProductId: Type.Optional(Type.String()),
    Date: Type.Optional(Type.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
    DealGroups: Type.Optional(Type.Array(UpdateDealGroupSchema)),
    Quantity: Type.Optional(Type.Object({})),
  },
  { ref: 'UpdateUpdatedDeal' },
)

export type UpdateUpdatedDeal = Static<typeof UpdateUpdatedDealSchema>

export const UpdateDealSchema = Type.Object(
  {
    Added: Type.Optional(Type.Union([Type.Array(UpdateAddedDealSchema), Type.Null()])),
    Removed: Type.Optional(Type.Union([Type.Array(UpdateRemovedSchema), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.Array(UpdateUpdatedDealSchema), Type.Null()])),
  },
  { ref: 'UpdateDeal' },
)

export type UpdateDeal = Static<typeof UpdateDealSchema>

export const UpdateLocationSchema = Type.Object(
  {
    GeoLocation: Type.Optional(
      Type.Union([
        Type.Object({
          Date: Type.Optional(Type.String()),
          Value: Type.Optional(
            Type.Object({
              Latitude: Type.Optional(Type.Number()),
              Longitude: Type.Optional(Type.Number()),
            }),
          ),
        }),
        Type.Null(),
      ]),
    ),
    ZipCode: Type.Optional(
      Type.Union([
        Type.Object({ Date: Type.Optional(Type.String()), Value: Type.Optional(Type.String()) }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UpdateLocation' },
)

export type UpdateLocation = Static<typeof UpdateLocationSchema>

export const UpdateMenuItemRequestSchema = Type.Object(
  {
    Category: Type.Optional(CategoryRequestSchema),
    Description: Type.Optional(Type.String({ description: 'Description' })),
    HasAllergens: Type.Optional(Type.Boolean({ description: 'Whether this item has allergens' })),
    Id: Type.Optional(Type.String({ description: 'Id' })),
    Labels: Type.Optional(Type.Array(Type.String(), { description: 'Labels' })),
    Name: Type.Optional(Type.String({ description: 'Name' })),
    OptionGroups: Type.Optional(
      Type.Array(UpdateModifierGroupRequestSchema, { description: 'Option Groups' }),
    ),
    PreferenceGroups: Type.Optional(
      Type.Array(UpdateModifierGroupRequestSchema, { description: 'Preference Groups' }),
    ),
    ReceiptNumber: Type.Optional(Type.String({ description: 'The receipt or kitchen number' })),
    Variations: Type.Optional(
      Type.Array(UpdateMenuItemVariationRequestSchema, { description: 'Variations' }),
    ),
  },
  {
    ref: 'UpdateMenuItemRequest',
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
  },
)

export type UpdateMenuItemRequest = Static<typeof UpdateMenuItemRequestSchema>

export const UpdateOrderAddressRequestSchema = Type.Object(
  {
    address: Type.Array(Type.String(), {
      description: "An array of strings containing lines of the customer's order address.",
    }),
    city: Type.String({
      description: "String value containing the city name of the customer's order address.",
    }),
    email: Type.String({ description: "The customer's email address." }),
    geoPosition: Type.Union([OrderGeoPositionSchema, Type.Null()]),
    name: Type.Optional(Type.String({ description: "The customer's name." })),
    phoneNumber: Type.String({ description: "The customer's phone number." }),
    polygonName: Type.String({
      description:
        "String value containing the polygon name of customer's order address (in tenants with no polygon name, will be the same as postcode).",
    }),
    postCode: Type.String({
      description: "String value containing the postcode of the customer's order address.",
    }),
    serviceType: Type.Optional(
      Type.Union([Type.Literal('delivery'), Type.Literal('collection')], {
        description: 'Service Type associated with the order details.',
      }),
    ),
    orderable: Type.Unknown(),
  },
  {
    ref: 'UpdateOrderAddressRequest',
    description: 'The request object for setting the order address of a basket.',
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
  },
)

export type UpdateOrderAddressRequest = Static<typeof UpdateOrderAddressRequestSchema>

export const UpdateOrderDetailsSchema = Type.Object(
  { Location: Type.Optional(Type.Union([UpdateLocationSchema, Type.Null()])) },
  { ref: 'UpdateOrderDetails' },
)

export type UpdateOrderDetails = Static<typeof UpdateOrderDetailsSchema>

export const UpdateOrderTimeRequestSchema = Type.Object(
  {
    asap: Type.Boolean({
      description: 'True if the user has selected as soon as possible on the order, else false',
    }),
    dateTime: Type.String({ description: 'The order time to set for the basket.' }),
    menuId: Type.String({
      description: 'The menu id that orderability of a basket is calculated against',
    }),
  },
  {
    ref: 'UpdateOrderTimeRequest',
    description: 'The request object for setting the order time for a basket.',
    examples: [{ asap: true, dateTime: '2020-02-05T16:26:30+0000', menuId: '12345' }],
  },
)

export type UpdateOrderTimeRequest = Static<typeof UpdateOrderTimeRequestSchema>

export const UpdatePasswordResetFlowResponseSchema = Type.Object(
  {
    accessCode: Type.Optional(Type.String({ description: 'The One Time Access Code (OTAC).' })),
    expiry: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The expiry of the OTAC.',
        examples: ['2021-01-20T19:35:13.643Z'],
      }),
    ),
  },
  {
    ref: 'UpdatePasswordResetFlowResponse',
    examples: [{ accessCode: '8It2lEaJjG82nJtxO00Iab0CoF0=', expiry: '2021-01-20T19:35:13.643Z' }],
  },
)

export type UpdatePasswordResetFlowResponse = Static<typeof UpdatePasswordResetFlowResponseSchema>

export const UpdateUpdatedProductSchema = Type.Object(
  {
    BasketProductId: Type.Optional(Type.String()),
    Date: Type.Optional(Type.String({ description: '`YYYY-MM-DDThh:mm:ssZ (UTC)`' })),
    ModifierGroups: Type.Optional(Type.Union([Type.Array(UpdateModifierGroupSchema), Type.Null()])),
    Quantity: Type.Optional(Type.Object({})),
    RemovedIngredients: Type.Optional(
      Type.Union([Type.Array(UpdateRemovedIngredientSchema), Type.Null()]),
    ),
  },
  { ref: 'UpdateUpdatedProduct' },
)

export type UpdateUpdatedProduct = Static<typeof UpdateUpdatedProductSchema>

export const UpdateProductSchema = Type.Object(
  {
    Added: Type.Optional(Type.Union([Type.Array(UpdateAddedProductSchema), Type.Null()])),
    Removed: Type.Optional(Type.Union([Type.Array(UpdateRemovedSchema), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.Array(UpdateUpdatedProductSchema), Type.Null()])),
  },
  { ref: 'UpdateProduct' },
)

export type UpdateProduct = Static<typeof UpdateProductSchema>

export const UpdateRequestSchema = Type.Object(
  {
    BasketId: Type.Optional(Type.String()),
    Deal: Type.Optional(Type.Union([UpdateDealSchema, Type.Null()])),
    OrderDetails: Type.Optional(Type.Union([UpdateOrderDetailsSchema, Type.Null()])),
    Product: Type.Optional(Type.Union([UpdateProductSchema, Type.Null()])),
    SelectedServiceType: Type.Optional(
      Type.Union([
        Type.Object({ Date: Type.Optional(Type.String()), Value: Type.Optional(Type.String()) }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UpdateRequest', description: 'The request object for updating a basket.' },
)

export type UpdateRequest = Static<typeof UpdateRequestSchema>

export const UserRoleSchema = Type.Union(
  [Type.Literal('System'), Type.Literal('Operations'), Type.Literal('Restaurant')],
  {
    ref: 'UserRole',
    description:
      '\n- `System` : Role for an automated process action.\n- `Operations` : Role for an operations user action.\n- `Restaurant` : Role for a restaurant owner/employee user action.',
  },
)

export type UserRole = Static<typeof UserRoleSchema>

export const ValidationErrorSchema = Type.Object(
  {
    attemptedValue: Type.Optional(
      Type.Union([
        Type.String({ description: 'The property value that caused the failure' }),
        Type.Null(),
      ]),
    ),
    customState: Type.Optional(
      Type.Union([
        Type.String({ description: 'Custom state associated with the failure' }),
        Type.Null(),
      ]),
    ),
    errorCode: Type.Optional(Type.String({ description: 'The error code' })),
    errorMessage: Type.Optional(Type.String({ description: 'The error message' })),
    formattedMessageArguments: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Custom formatted validator messages with placeholders',
      }),
    ),
    formattedMessagePlaceHolderValues: Type.Optional(
      Type.Any({ description: 'The values for placeholders in the formatted messages' }),
    ),
    propertyName: Type.Optional(
      Type.String({ description: 'The name of the property causing the failure' }),
    ),
    resourceName: Type.Optional(
      Type.Union([
        Type.String({ description: 'The resource name used for building the message' }),
        Type.Null(),
      ]),
    ),
    severity: Type.Optional(
      Type.Number({ description: 'Severity of a validation rule. Will always be 0 (Error).' }),
    ),
  },
  {
    ref: 'ValidationError',
    additionalProperties: false,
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
  },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const ValiditySchema = Type.Object(
  {
    CuisineIds: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'The cuisine ids the voucher is valid for' }),
        Type.Null(),
      ]),
    ),
    EndDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'The end date of the voucher' }),
        Type.Null(),
      ]),
    ),
    MinimumSpend: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The minimum spend to use the voucher' }),
        Type.Null(),
      ]),
    ),
    OrderNumberValidity: Type.Optional(
      Type.Union([
        Type.Union([OrderNumberValiditySchema], {
          description:
            'The number of orders a customer has placed to satisfy the requirements of the voucher',
        }),
        Type.Null(),
      ]),
    ),
    PaymentOptionTypes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'The payment options the voucher is restricted to',
        }),
        Type.Null(),
      ]),
    ),
    Platform: Type.Optional(
      Type.Union([
        Type.String({ description: 'The order platform using the voucher' }),
        Type.Null(),
      ]),
    ),
    PostCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'The post code applicable to the order' }),
        Type.Null(),
      ]),
    ),
    RestaurantIds: Type.Optional(
      Type.Union([
        Type.String({ description: 'A comma separate list of restaurant ids' }),
        Type.Null(),
      ]),
    ),
    RestrictedToConsumerStatus: Type.Optional(
      Type.Union([
        Type.Union([ConsumerStatusSchema], {
          description:
            'Whether the voucher is restricted to new customers, returning customers etc',
        }),
        Type.Null(),
      ]),
    ),
    ServiceType: Type.Optional(
      Type.Union([
        Type.Union([ServiceTypeSchema], {
          description: 'The service type for the voucher (e.g. Delivery, collection)',
        }),
        Type.Null(),
      ]),
    ),
    StartDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'The start date of the voucher' }),
        Type.Null(),
      ]),
    ),
    ValidFromHour: Type.Optional(
      Type.Union([
        Type.String({ description: 'Whether time the voucher is valid from' }),
        Type.Null(),
      ]),
    ),
    ValidOnDays: Type.Optional(
      Type.Union([
        Type.Array(DayOfWeekSchema, {
          description: 'The days of the week the voucher is valid on',
        }),
        Type.Null(),
      ]),
    ),
    ValidToHour: Type.Optional(
      Type.Union([
        Type.String({ description: 'Whether time the voucher is valid to' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Validity', additionalProperties: false },
)

export type Validity = Static<typeof ValiditySchema>

export const VariationReorderModifierSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.String({ description: 'A unique identifier for the variation modifier.' }),
    ),
    Quantity: Type.Optional(
      Type.Integer({
        description: 'How many of the modifier were previously added to the variation.',
      }),
    ),
  },
  { ref: 'VariationReorderModifier', additionalProperties: false },
)

export type VariationReorderModifier = Static<typeof VariationReorderModifierSchema>

export const VariationReorderModifierGroupSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'The unique identifier for a modifier group.' })),
    Modifiers: Type.Optional(
      Type.Array(VariationReorderModifierSchema, {
        description: 'A list of modifiers applied in this modifier group. 20 items maximum.',
      }),
    ),
  },
  { ref: 'VariationReorderModifierGroup', additionalProperties: false },
)

export type VariationReorderModifierGroup = Static<typeof VariationReorderModifierGroupSchema>

export const VariationReorderVariationSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'The unique identifier for the variation.' })),
    ModifierGroups: Type.Optional(
      Type.Array(VariationReorderModifierGroupSchema, {
        description:
          'A list of all the modifiers previously applied to the variation. 20 items maximum.',
      }),
    ),
    Quantity: Type.Optional(
      Type.Integer({ description: 'How many of the variation were previously ordered.' }),
    ),
  },
  { ref: 'VariationReorderVariation', additionalProperties: false },
)

export type VariationReorderVariation = Static<typeof VariationReorderVariationSchema>

export const VariationReorderDealGroupSchema = Type.Object(
  {
    Id: Type.Optional(Type.String({ description: 'The unique identifier for a deal group.' })),
    Variations: Type.Optional(
      Type.Array(VariationReorderVariationSchema, {
        description: 'A list of variations in the deal group. 20 items maximum.',
      }),
    ),
  },
  { ref: 'VariationReorderDealGroup', additionalProperties: false },
)

export type VariationReorderDealGroup = Static<typeof VariationReorderDealGroupSchema>

export const VariationReorderDealSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Object(
        {
          DealGroups: Type.Optional(
            Type.Array(VariationReorderDealGroupSchema, {
              description: 'A list of all the deal groups attached to a deal. 20 items maximum.',
            }),
          ),
          Quantity: Type.Optional(
            Type.Integer({
              description:
                'How many of the deal were previously ordered. When re-adding to basket this is the number that should be added.',
            }),
          ),
          Rank: Type.Optional(
            Type.Integer({
              description:
                'The position in the deal in the list. The data list is ordered by this ascending.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description: 'An object containing all the attributes of a Deal',
        },
      ),
    ),
    Id: Type.Optional(Type.String({ description: 'The unique identifier for the deal.' })),
    Type: Type.Optional(
      Type.String({ description: "The type of the object. This will always be 'deal'." }),
    ),
  },
  { ref: 'VariationReorderDeal', additionalProperties: false },
)

export type VariationReorderDeal = Static<typeof VariationReorderDealSchema>

export const VariationReorderRankedVariationSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Object(
        {
          ModifierGroups: Type.Optional(
            Type.Array(VariationReorderModifierGroupSchema, {
              description:
                'A list of all the modifiers previously applied to the variation. 20 items maximum.',
            }),
          ),
          Quantity: Type.Optional(
            Type.Integer({
              description:
                'How many of the variation were previously ordered. When re-adding to basket, this is the number that should be added.',
            }),
          ),
          Rank: Type.Optional(
            Type.Integer({
              description:
                'The position in the variation in the array. The data array is ordered by this ascending.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description: 'An object containing all the attributes of a Deal',
        },
      ),
    ),
    Id: Type.Optional(Type.String({ description: 'The unique identifier for the variation.' })),
    Type: Type.Optional(
      Type.String({ description: "The type of the object. This will always be 'variation'." }),
    ),
  },
  { ref: 'VariationReorderRankedVariation', additionalProperties: false },
)

export type VariationReorderRankedVariation = Static<typeof VariationReorderRankedVariationSchema>

export const VoucherStatesSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'VoucherStates',
  description: '',
})

export type VoucherStates = Static<typeof VoucherStatesSchema>

export const VoucherLockSchema = Type.Object(
  {
    Consumed: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'The UTC date it was consumed' }),
        Type.Null(),
      ]),
    ),
    ConsumerStatus: Type.Optional(
      Type.Union([
        Type.Union([ConsumerStatusSchema], {
          description: 'The Customer Status (i.e. new customers, returning customers etc)',
        }),
        Type.Null(),
      ]),
    ),
    CuisinesIds: Type.Optional(
      Type.Union([Type.Array(Type.String(), { description: 'The number of orders' }), Type.Null()]),
    ),
    CustomerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The Customer Id the voucher is locked to' }),
        Type.Null(),
      ]),
    ),
    DeliveryFee: Type.Optional(Type.Number({ description: 'The delivery fee' })),
    DiscountApplied: Type.Optional(Type.Number({ description: 'The Discount Applied' })),
    Locked: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'The UTC date it was locked' }),
        Type.Null(),
      ]),
    ),
    NumberOfOrders: Type.Optional(
      Type.Union([Type.Integer({ description: 'The number of orders' }), Type.Null()]),
    ),
    OrderAmount: Type.Optional(Type.Number({ description: 'The order amount' })),
    OrderId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The Order Id the voucher is locked to' }),
        Type.Null(),
      ]),
    ),
    OrderPlacedDateWithUtcOffset: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'The order placed date' }),
        Type.Null(),
      ]),
    ),
    PaymentOptionType: Type.Optional(
      Type.Union([Type.String({ description: 'The payment option' }), Type.Null()]),
    ),
    Platform: Type.Optional(
      Type.Union([Type.String({ description: 'The order platform' }), Type.Null()]),
    ),
    PostCode: Type.Optional(
      Type.Union([Type.String({ description: 'The post code' }), Type.Null()]),
    ),
    RestaurantId: Type.Optional(Type.Integer({ description: 'The restaurant id' })),
    ServiceType: Type.Optional(
      Type.Union([
        Type.Union([ServiceTypeSchema], {
          description: 'The service type (i.e. Delivery, Collection)',
        }),
        Type.Null(),
      ]),
    ),
    State: Type.Optional(VoucherStatesSchema),
    VoucherId: Type.Optional(Type.Integer({ description: 'The voucher id' })),
  },
  { ref: 'VoucherLock', additionalProperties: false },
)

export type VoucherLock = Static<typeof VoucherLockSchema>

export const VoucherSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Union([Type.String({ description: 'The voucher code' }), Type.Null()]),
    ),
    CodeType: Type.Optional(CodeTypeSchema),
    Created: Type.Optional(
      Type.String({ format: 'date-time', description: 'The created time (UTC) of the voucher' }),
    ),
    CreatedBy: Type.Optional(
      Type.Union([Type.String({ description: 'The creator of the voucher' }), Type.Null()]),
    ),
    Id: Type.Optional(Type.Integer({ description: 'The voucher id' })),
    Lock: Type.Optional(
      Type.Union([
        Type.Union([VoucherLockSchema], {
          description: 'If the voucher is locked and what it is locked to',
        }),
        Type.Null(),
      ]),
    ),
    PaymentOptionTypes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'The payment options the voucher is restricted to',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Voucher', additionalProperties: false },
)

export type Voucher = Static<typeof VoucherSchema>

export const VoucherGroupSchema = Type.Object(
  {
    Archived: Type.Optional(
      Type.Boolean({ description: 'Whether the voucher group is flagged as archived' }),
    ),
    Created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The created time (UTC) of the voucher group',
      }),
    ),
    CreatedBy: Type.Optional(
      Type.Union([Type.String({ description: 'The creator of the voucher group' }), Type.Null()]),
    ),
    Discount: Type.Optional(
      Type.Union([
        Type.Union([DiscountSchema], {
          description: 'The details of the discount (amount / type etc)',
        }),
        Type.Null(),
      ]),
    ),
    GroupType: Type.Optional(GroupTypeSchema),
    Hidden: Type.Optional(
      Type.Boolean({ description: 'Whether the voucher group is flagged as hidden' }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'The Id of the voucher group' })),
    Name: Type.Optional(
      Type.Union([Type.String({ description: 'The name of the voucher group' }), Type.Null()]),
    ),
    Source: Type.Optional(
      Type.Union([
        Type.String({ description: 'The source system creating the voucher group' }),
        Type.Null(),
      ]),
    ),
    StaticCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The static code of the voucher group (will be normalised as part of the creation)',
        }),
        Type.Null(),
      ]),
    ),
    Updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The updated time (UTC) of the voucher group',
      }),
    ),
    Validity: Type.Optional(
      Type.Union([
        Type.Union([ValiditySchema], {
          description: 'The parameters that determine the validity of the voucher group',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'VoucherGroup', additionalProperties: false },
)

export type VoucherGroup = Static<typeof VoucherGroupSchema>

export const WellKnownConfigurationResponseSchema = Type.Object(
  {
    authorization_endpoint: Type.Optional(
      Type.String({ description: 'URL of the authorisation endpoint.' }),
    ),
    issuer: Type.Optional(Type.String({ description: 'URL used to identify the issuer.' })),
    jwks_uri: Type.Optional(
      Type.String({
        description:
          'URL of the JSON Web Key Set. This contains the signing keys used to validate signatures.',
      }),
    ),
    response_types_supported: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List containing the OAuth 2.0 `response_type` values which are supported.',
        }),
        Type.Null(),
      ]),
    ),
    scopes_supported: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'List containing the scope values that the server supports.',
        }),
        Type.Null(),
      ]),
    ),
    token_endpoint: Type.Optional(Type.String({ description: 'URL of the token endpoint.' })),
    token_endpoint_auth_methods_supported: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'List containing the Client Authentication methods supported by this Token Endpoint.',
        }),
        Type.Null(),
      ]),
    ),
    userinfo_endpoint: Type.Optional(
      Type.String({ description: 'URL of the user info endpoint.' }),
    ),
  },
  {
    ref: 'WellKnownConfigurationResponse',
    description: 'The success response object for the well-known endpoint.',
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
  },
)

export type WellKnownConfigurationResponse = Static<typeof WellKnownConfigurationResponseSchema>

export const ZoneProfileSchema = Type.Object(
  {
    averageAssignableJobLoad: Type.Optional(
      Type.Number({
        description:
          "The burden over the couriers in a delivery zone. The average assignable job load is calculated by the sum of all jobs assigned to the couriers divided by the delivery zone's total assignable courier count.",
        examples: [0.7],
      }),
    ),
    bender: Type.Optional(
      Type.Object(
        { enabled: Type.Optional(Type.Boolean({ description: 'Bender Enabled/Disabled status' })) },
        { description: 'Bender On/Off object' },
      ),
    ),
    ema: Type.Optional(
      Type.Number({
        description:
          'The simple moving average is the usage for a given delivery zone, which is calculated by using the sum of all on-shift utilisation ( percentage of time a courier spends working on orders during their shift ) at the time, divided by the number of time periods gathered from all data points. Differently from simple moving average, exponential moving average also represents the usage however its equation places a greater weight on the most recent data points.',
        examples: [70],
      }),
    ),
    flexStateType: Type.Optional(BenderFlexStateTypeSchema),
    zoneId: Type.Optional(
      Type.String({
        description: 'Zone profile delivery zone id.',
        examples: ['53c3afb5-fcs5-4941-be6d-2179f812sc8d'],
      }),
    ),
  },
  { ref: 'ZoneProfile', description: 'The zone profile object for a given delivery zone.' },
)

export type ZoneProfile = Static<typeof ZoneProfileSchema>

export const OrderAddressSchema = Type.Object(
  {
    City: Type.Optional(Type.String()),
    Geolocation: Type.Optional(
      Type.Object({
        Latitude: Type.Optional(Type.Number()),
        Longitude: Type.Optional(Type.Number()),
      }),
    ),
    Lines: Type.Optional(Type.Array(Type.String())),
    PostalCode: Type.Optional(Type.String()),
  },
  { ref: 'order-address' },
)

export type OrderAddress = Static<typeof OrderAddressSchema>

export const OrderItem2Schema = Type.Cyclic(
  {
    OrderItem2Schema: Type.Array(
      Type.Object({
        Items: Type.Optional(Type.Ref('OrderItem2Schema')),
        Name: Type.Optional(Type.String()),
        Quantity: Type.Optional(Type.Number()),
        Reference: Type.Optional(Type.String()),
        TotalPrice: Type.Optional(Type.Number()),
        UnitPrice: Type.Optional(Type.Number()),
      }),
    ),
  },
  'OrderItem2Schema',
  { ref: 'order-item' },
)

export type OrderItem2 = Static<typeof OrderItem2Schema>

export const OrderItemRestrictionSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Literal('Alcohol', {
        description:
          "The type of restricted item contained in the order. The only supported value is 'Alcohol'.",
      }),
    ),
  },
  { ref: 'order-item-restriction' },
)

export type OrderItemRestriction = Static<typeof OrderItemRestrictionSchema>

export const AcceptanceRequestedSchema = Type.Object(
  {
    Currency: Type.Optional(Type.String()),
    Customer: Type.Optional(
      Type.Object({
        Id: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        Name: Type.Optional(Type.String()),
        PreviousRestaurantOrderCount: Type.Optional(
          Type.Number({
            description: "The customer's previous total number of orders made to this restaurant",
          }),
        ),
        PreviousTotalOrderCount: Type.Optional(
          Type.Number({
            description: "The customer's previous total number of orders made to all restaurants",
          }),
        ),
      }),
    ),
    CustomerNotes: Type.Optional(Type.Record(Type.String(), Type.String())),
    FriendlyOrderReference: Type.Optional(Type.String()),
    Fulfilment: Type.Optional(
      Type.Object({
        Address: Type.Optional(OrderAddressSchema),
        CustomerDueAsap: Type.Optional(Type.Boolean()),
        CustomerDueDate: Type.Optional(Type.String({ format: 'date-time' })),
        Method: Type.Optional(Type.Union([Type.Literal('Delivery'), Type.Literal('Collection')])),
        PhoneMaskingCode: Type.Optional(
          Type.String({
            description:
              'Code to use when calling customer phone masking number about this order. null if phone masking not enabled',
          }),
        ),
        PhoneNumber: Type.Optional(
          Type.String({
            description: 'Customer phone number (will be phone masking number if enabled)',
          }),
        ),
        PreparationTime: Type.Optional(Type.String()),
      }),
    ),
    IsTest: Type.Optional(Type.Boolean()),
    Items: Type.Optional(OrderItem2Schema),
    OrderId: Type.Optional(Type.String()),
    Payment: Type.Optional(
      Type.Object({
        Lines: Type.Optional(
          Type.Array(
            Type.Object({
              Paid: Type.Optional(Type.Boolean()),
              Type: Type.Optional(Type.String()),
              Value: Type.Optional(Type.Number()),
            }),
          ),
        ),
      }),
    ),
    PlacedDate: Type.Optional(Type.String({ format: 'date-time' })),
    PriceBreakdown: Type.Optional(
      Type.Object({
        Discount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        Fees: Type.Optional(
          Type.Object({
            Delivery: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            Other: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            ServiceCharge: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
          }),
        ),
        Items: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        Taxes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
        Tips: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
      }),
    ),
    Restaurant: Type.Optional(
      Type.Object({
        Address: Type.Optional(OrderAddressSchema),
        Id: Type.Optional(Type.String({ description: 'Restaurant Id' })),
        Name: Type.Optional(Type.String()),
        PhoneNumber: Type.Optional(Type.String()),
        Reference: Type.Optional(Type.String()),
        TimeZone: Type.Optional(Type.String()),
      }),
    ),
    Restrictions: Type.Optional(
      Type.Array(OrderItemRestrictionSchema, {
        description: 'This is a list of types of restricted items contained in the order.',
      }),
    ),
    TotalPrice: Type.Optional(Type.Number()),
  },
  {
    ref: 'acceptance-requested',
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
  },
)

export type AcceptanceRequested = Static<typeof AcceptanceRequestedSchema>

export const Address2Schema = Type.Object(
  {
    AddressLines: Type.Optional(Type.Array(Type.String())),
    City: Type.Optional(Type.String()),
    Postcode: Type.Optional(Type.String()),
  },
  { ref: 'address' },
)

export type Address2 = Static<typeof Address2Schema>

export const LocationV2Schema = Type.Object(
  { Latitude: Type.Number(), Longitude: Type.Number() },
  { ref: 'location-v2', examples: [{ Latitude: 51.51641, Longitude: -0.103198 }] },
)

export type LocationV2 = Static<typeof LocationV2Schema>

export const AddressV2Schema = Type.Object(
  {
    City: Type.String(),
    GeoLocation: Type.Optional(LocationV2Schema),
    Lines: Type.Array(Type.String()),
    PostalCode: Type.String(),
    Geolocation: Type.Unknown(),
  },
  { ref: 'address-v2' },
)

export type AddressV2 = Static<typeof AddressV2Schema>

export const ApplicationStateSchema = Type.Union(
  [
    Type.Literal('OpenApplication'),
    Type.Literal('ManualInterventionRequired'),
    Type.Literal('ReadyForInitialReview'),
    Type.Literal('InitialReviewRejected'),
    Type.Literal('ReadyForFinalReview'),
    Type.Literal('FinalReviewRejected'),
    Type.Literal('Approved'),
  ],
  { ref: 'applicationState', description: 'The application state i.e. Open, Approved etc.' },
)

export type ApplicationState = Static<typeof ApplicationStateSchema>

export const ApplicationSubmitResponseSchema = Type.Object(
  { applicationState: Type.Optional(ApplicationStateSchema) },
  { ref: 'applicationSubmitResponse' },
)

export type ApplicationSubmitResponse = Static<typeof ApplicationSubmitResponseSchema>

export const AssessmentStatusTypesSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'assessmentStatusTypes',
    description: 'Denotes the type of segmentation status that restaurant can have',
    examples: [1],
  },
)

export type AssessmentStatusTypes = Static<typeof AssessmentStatusTypesSchema>

export const AttemptedDeliveryCreatedSchema = Type.Object(
  {
    OrderId: Type.Optional(Type.String({ description: 'The id of the order' })),
    Reason: Type.Optional(
      Type.String({ description: 'The reason for creating the attempted delivery' }),
    ),
    RestaurantId: Type.Optional(Type.Number({ description: 'The id of the restaurant' })),
    Tenant: Type.Optional(Type.String({ description: 'The tenant associated with the order' })),
  },
  {
    ref: 'attempted-delivery-created',
    examples: [
      {
        OrderId: 'wiej234idf09i29jijgf4',
        Reason: 'Customer did not answer the door',
        RestaurantId: 110230,
        Tenant: 'uk',
      },
    ],
  },
)

export type AttemptedDeliveryCreated = Static<typeof AttemptedDeliveryCreatedSchema>

export const AttemptedDeliveryResolvedSchema = Type.Object(
  {
    OrderId: Type.Optional(
      Type.String({
        description: 'The ID of the order for which an attempted delivery query has been resolved',
      }),
    ),
    Resolution: Type.Optional(
      Type.Object(
        {
          Cancellation: Type.Optional(
            Type.Object(
              {
                Reason: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('new_address_not_within_area'),
                      Type.Literal('unable_to_reprepare'),
                      Type.Literal('driver_not_available'),
                      Type.Literal('area_unsafe'),
                      Type.Literal('customer_doesnt_want_anymore'),
                    ],
                    { description: 'The reason for cancelling the order' },
                  ),
                ),
              },
              {
                description:
                  'The cancellation properties. Only required if the order has been cancelled, otherwise null',
              },
            ),
          ),
          Redelivery: Type.Optional(
            Type.Object(
              {
                CustomerTimeZone: Type.Optional(
                  Type.String({
                    description:
                      'The IANA TZ database name of the time zone the customer that placed the order is in',
                  }),
                ),
                NewDueDate: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'Updated due date for delivery of the order in ISO 8601 format',
                  }),
                ),
                Status: Type.Optional(
                  Type.Union([Type.Literal('driver_at_address'), Type.Literal('repreparing')], {
                    description: 'The current status of the order',
                  }),
                ),
              },
              {
                description:
                  'The redelivery properties. Only required if the order is being redelivered, otherwise null',
              },
            ),
          ),
          Type: Type.Optional(
            Type.Union([Type.Literal('order_cancelled'), Type.Literal('redeliver_order')], {
              description: 'The type of resolution to the query, either cancellation or redelivery',
            }),
          ),
        },
        { description: 'Details of the resolution to the query' },
      ),
    ),
    Tenant: Type.Optional(
      Type.Union(
        [
          Type.Literal('uk'),
          Type.Literal('dk'),
          Type.Literal('es'),
          Type.Literal('ie'),
          Type.Literal('it'),
          Type.Literal('no'),
          Type.Literal('au'),
          Type.Literal('nz'),
        ],
        { description: 'The tenant of the restaurant the order was placed at' },
      ),
    ),
  },
  {
    ref: 'attempted-delivery-resolved',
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
  },
)

export type AttemptedDeliveryResolved = Static<typeof AttemptedDeliveryResolvedSchema>

export const AttemptedDeliveryResponseReceivedSchema = Type.Object(
  {
    Notes: Type.Optional(Type.String()),
    OrderId: Type.Optional(Type.String()),
    Tenant: Type.Optional(Type.String()),
    Update: Type.Optional(Type.String()),
  },
  {
    ref: 'attempted-delivery-response-received',
    examples: [
      {
        Notes: 'Please press 123 on the door',
        OrderId: 'wiej234idf09i29jijgf4',
        Tenant: 'uk',
        Update: 'Please redeliver',
      },
    ],
  },
)

export type AttemptedDeliveryResponseReceived = Static<
  typeof AttemptedDeliveryResponseReceivedSchema
>

export const AvailabilityResultSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description:
          'Error description when something went wrong or `unprocessedPartnerProductIds` any',
      }),
    ),
    processedPartnerProductIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of partner product identifiers that have been successfully processed',
      }),
    ),
    unprocessedPartnerProductIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of partner product identifiers that have not been processed',
      }),
    ),
  },
  { ref: 'availability-result' },
)

export type AvailabilityResult = Static<typeof AvailabilityResultSchema>

export const AvailabilityResultErrorSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'Short error description' })) },
  { ref: 'availability-result-error' },
)

export type AvailabilityResultError = Static<typeof AvailabilityResultErrorSchema>

export const BinaryObjectSchema = Type.String({ ref: 'binary-object' })

export type BinaryObject = Static<typeof BinaryObjectSchema>

export const LocationSchema = Type.Object(
  {
    Accuracy: Type.Optional(
      Type.Number({ description: "This should represent the accuracy of driver's location." }),
    ),
    Heading: Type.Optional(
      Type.Number({
        description:
          'This should represent the degree of heading direction, for example, 0 is north, 90 is east.',
      }),
    ),
    Latitude: Type.Number({
      description: "This should represent the latitude of the driver's location.",
    }),
    Longitude: Type.Number({
      description: "This should represent the longitude of the driver's location.",
    }),
    Speed: Type.Optional(
      Type.Number({ description: 'This should represent the travel speed of the driver.' }),
    ),
  },
  {
    ref: 'location',
    description: 'GeoLocation object containing latitude and longitude values.',
    examples: [
      {
        Accuracy: 12.814,
        Heading: 357.10382,
        Latitude: 51.51641,
        Longitude: -0.103198,
        Speed: 8.68,
      },
    ],
  },
)

export type Location = Static<typeof LocationSchema>

export const BulkDeliveryDetailsSchema = Type.Object(
  {
    EtaAtDeliveryAddress: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        examples: ['2020-12-25T16:45:28.7537228+00:00'],
      }),
    ),
    EtaAtRestaurant: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
        examples: ['2020-12-25T16:30:28.7537228+00:00'],
      }),
    ),
    Location: Type.Optional(LocationSchema),
    OrderId: Type.Optional(Type.String({ description: 'Just Eat order identifier' })),
    TimeStampWithUtcOffset: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This should represent the bulk delivery updated timestamp.',
      }),
    ),
  },
  { ref: 'bulk-delivery-details' },
)

export type BulkDeliveryDetails = Static<typeof BulkDeliveryDetailsSchema>

export const BulkDeliveryDetailsListSchema = Type.Array(BulkDeliveryDetailsSchema, {
  ref: 'bulk-delivery-details-list',
})

export type BulkDeliveryDetailsList = Static<typeof BulkDeliveryDetailsListSchema>

export const CampaignIdSchema = Type.Object(
  { campaignId: Type.Optional(Type.String({ description: 'Id of the campaign' })) },
  { ref: 'campaignId' },
)

export type CampaignId = Static<typeof CampaignIdSchema>

export const ConnectorderSchema = Type.Object(
  {
    BasketInfo: Type.Optional(
      Type.Object(
        {
          BasketId: Type.Optional(
            Type.String({
              description: 'Unique Basket Id for the Order.',
              examples: ['ABCb8DzdnUy7G481b0JN5g'],
            }),
          ),
          DeliveryCharge: Type.Optional(
            Type.Number({ description: 'Amount of cost that comes from delivery.', examples: [5] }),
          ),
          Discount: Type.Optional(
            Type.Number({
              description: 'The discount amount, used in conjunction with `DiscountType`.',
              examples: [4.78],
            }),
          ),
          Discounts: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  Discount: Type.Optional(
                    Type.Number({
                      description: 'The discount amount, used in conjunction with `DiscountType`.',
                      examples: [10],
                    }),
                  ),
                  DiscountType: Type.Optional(
                    Type.String({
                      description:
                        'The type of discount, e.g. a percentage or the order or fixed amount.',
                      examples: ['Percent'],
                    }),
                  ),
                  Id: Type.Optional(
                    Type.Number({ description: 'Basket item id.', examples: [21950] }),
                  ),
                  QualifyingValue: Type.Optional(
                    Type.Number({
                      description:
                        'The minimum order amount in order for this discount to be applicable.',
                      examples: [4.78],
                    }),
                  ),
                },
                { description: 'Discount data' },
              ),
              { description: 'Any Discounts applied to the Order.' },
            ),
          ),
          GroupedBasketItems: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  BasketItem: Type.Optional(
                    Type.Object(
                      {
                        CombinedPrice: Type.Optional(
                          Type.Number({
                            description: 'Unit Price plus individual Meal Part item cost.',
                            examples: [3.58],
                          }),
                        ),
                        Discounts: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                Amount: Type.Optional(
                                  Type.Number({
                                    description: 'Amount of the discount applied',
                                    examples: [4.5],
                                  }),
                                ),
                                DiscountType: Type.Optional(
                                  Type.String({
                                    description: 'Type of the discount applied',
                                    examples: ['Percent'],
                                  }),
                                ),
                              },
                              { description: 'Discount data' },
                            ),
                            { description: 'Any discounts applied to this specific item.' },
                          ),
                        ),
                        MealParts: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                GroupId: Type.Optional(
                                  Type.Number({ description: 'The group Id.', examples: [1] }),
                                ),
                                MealPartId: Type.Optional(
                                  Type.Number({
                                    description: 'The meal part Id.',
                                    examples: [45822750],
                                  }),
                                ),
                                Name: Type.Optional(
                                  Type.String({
                                    description: 'The name of the meal part.',
                                    examples: ['Any Sides?'],
                                  }),
                                ),
                                OptionalAccessories: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        Name: Type.Optional(
                                          Type.String({
                                            description: 'The name of the accessory.',
                                            examples: ['Add Bacon'],
                                          }),
                                        ),
                                        OptionalAccessoryId: Type.Optional(
                                          Type.Number({
                                            description: 'The accessory Id.',
                                            examples: [56168],
                                          }),
                                        ),
                                        Quantity: Type.Optional(
                                          Type.Number({
                                            description: 'The quantity of the accessory.',
                                            examples: [1],
                                          }),
                                        ),
                                        UnitPrice: Type.Optional(
                                          Type.Number({
                                            description: 'The unit price of the accessory.',
                                            examples: [0.5],
                                          }),
                                        ),
                                      },
                                      { description: 'Optional accessory' },
                                    ),
                                    { description: 'Optional accessories' },
                                  ),
                                ),
                                RequiredAccessories: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        GroupId: Type.Optional(
                                          Type.Number({
                                            description: 'The group Id of the accessory.',
                                            examples: [3],
                                          }),
                                        ),
                                        Name: Type.Optional(
                                          Type.String({
                                            description: 'The name of the accessory.',
                                            examples: ['Coca-Cola Original Taste'],
                                          }),
                                        ),
                                        RequiredAccessoryId: Type.Optional(
                                          Type.Number({
                                            description: 'The accessory Id.',
                                            examples: [225025],
                                          }),
                                        ),
                                        UnitPrice: Type.Optional(
                                          Type.Number({
                                            description: 'The unit price of the accessory.',
                                            examples: [0.16],
                                          }),
                                        ),
                                      },
                                      { description: 'Required accessory' },
                                    ),
                                    { description: 'Required accessories' },
                                  ),
                                ),
                                Synonym: Type.Optional(
                                  Type.String({ description: 'The synonym of the meal part.' }),
                                ),
                              },
                              { description: 'Meal part data' },
                            ),
                            { description: 'Represents sub-parts of a meal.' },
                          ),
                        ),
                        MenuCardNumber: Type.Optional(
                          Type.String({ description: 'Menu card number.', examples: ['1'] }),
                        ),
                        MultiBuyDiscounts: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                Amount: Type.Optional(
                                  Type.Number({
                                    description: 'Amount of the discount applied',
                                    examples: [4.5],
                                  }),
                                ),
                                DiscountType: Type.Optional(
                                  Type.String({
                                    description: 'Type of the discount applied',
                                    examples: ['Percent'],
                                  }),
                                ),
                                OrderItemId: Type.Optional(
                                  Type.String({ description: 'Id of the Order item.' }),
                                ),
                                ProductTypeId: Type.Optional(
                                  Type.Number({
                                    description:
                                      'The Id of the product type the discount applies to.',
                                  }),
                                ),
                              },
                              { description: 'Multi-purchase discount data' },
                            ),
                            { description: 'Any multi-purchase discounts applied to this item.' },
                          ),
                        ),
                        Name: Type.Optional(
                          Type.String({
                            description:
                              'The Item name, e.g. Chicken Tikka Masala or Family Meal Deal 3.',
                            examples: ['Mini Fillet Burger'],
                          }),
                        ),
                        OptionalAccessories: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                Name: Type.Optional(
                                  Type.String({
                                    description: 'The name of the accessory.',
                                    examples: ['Add Bacon'],
                                  }),
                                ),
                                OptionalAccessoryId: Type.Optional(
                                  Type.Number({
                                    description: 'The accessory Id.',
                                    examples: [56168],
                                  }),
                                ),
                                Quantity: Type.Optional(
                                  Type.Number({
                                    description: 'The quantity of the accessory.',
                                    examples: [1],
                                  }),
                                ),
                                UnitPrice: Type.Optional(
                                  Type.Number({
                                    description: 'The unit price of the accessory.',
                                    examples: [0.5],
                                  }),
                                ),
                              },
                              { description: 'Optional accessory' },
                            ),
                            {
                              description:
                                'An option item added to the Basket Item, this may be options such as Garlic Bread or a bottle of Coke.',
                            },
                          ),
                        ),
                        ProductId: Type.Optional(
                          Type.Number({ description: 'Id of the Product.', examples: [45858074] }),
                        ),
                        ProductTypeId: Type.Optional(
                          Type.Number({ description: 'Id of the Product.', examples: [428] }),
                        ),
                        RequiredAccessories: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                GroupId: Type.Optional(
                                  Type.Number({
                                    description: 'The group Id of the accessory.',
                                    examples: [3],
                                  }),
                                ),
                                Name: Type.Optional(
                                  Type.String({
                                    description: 'The name of the accessory.',
                                    examples: ['Large Meal'],
                                  }),
                                ),
                                RequiredAccessoryId: Type.Optional(
                                  Type.Number({
                                    description: 'The accessory Id.',
                                    examples: [225025],
                                  }),
                                ),
                                UnitPrice: Type.Optional(
                                  Type.Number({
                                    description: 'The unit price of the accessory.',
                                    examples: [0.1],
                                  }),
                                ),
                              },
                              { description: 'Required accessory' },
                            ),
                            {
                              description:
                                'Items required as part of the Item, for example, Pizza base sauce.',
                            },
                          ),
                        ),
                        Synonym: Type.Optional(Type.String({ description: 'Legacy - ignore.' })),
                        UnitPrice: Type.Optional(
                          Type.Number({ description: 'The price of the item.', examples: [1.79] }),
                        ),
                      },
                      { description: 'An item in the Basket.' },
                    ),
                  ),
                  CombinedPrice: Type.Optional(
                    Type.Number({
                      description: 'The total price of the Basket Item (including discounts).',
                      examples: [3.58],
                    }),
                  ),
                  MenuCardNumber: Type.Optional(
                    Type.String({ description: 'Menu card number.', examples: ['1'] }),
                  ),
                  OrderSubId: Type.Optional(
                    Type.Number({ description: 'Order `SubId`', examples: [0] }),
                  ),
                  Quantity: Type.Optional(
                    Type.Number({
                      description: 'The quantity of Basket Items requested.',
                      examples: [2],
                    }),
                  ),
                },
                { description: 'An item in the Basket.' },
              ),
              { description: 'Grouped basket items' },
            ),
          ),
          MenuId: Type.Optional(
            Type.Number({ description: "Id of the Restaurant's menu.", examples: [777890] }),
          ),
          MultiBuyDiscount: Type.Optional(
            Type.Number({ description: 'MultiBuy discount.', examples: [0] }),
          ),
          SubTotal: Type.Optional(
            Type.Number({
              description: 'The Basket total cost, excluding any discounts.',
              examples: [47.75],
            }),
          ),
          ToSpend: Type.Optional(Type.Number({ description: 'Amount to spend.', examples: [0] })),
          Total: Type.Optional(
            Type.Number({ description: 'Total price of the Order.', examples: [47.97] }),
          ),
        },
        { description: 'Basket data' },
      ),
    ),
    CustomerInfo: Type.Optional(
      Type.Object(
        {
          Address: Type.Optional(
            Type.String({
              description: 'Customer Address. Note that Address is comma delimited.',
              examples: ['Fleet Place House, 2 Fleet Place, London'],
            }),
          ),
          City: Type.Optional(
            Type.String({
              description: 'The name of the city where the Customer is located.',
              examples: ['London'],
            }),
          ),
          DisplayPhoneNumber: Type.Optional(
            Type.String({
              description: "The customer's masked phone number.",
              examples: ['(01) 872 7863'],
            }),
          ),
          Email: Type.Optional(
            Type.String({
              description: 'Email address for the Customer.',
              examples: ['contact@just-eat.com'],
            }),
          ),
          Id: Type.Optional(
            Type.String({ description: 'The JUST EAT Customer Id.', examples: ['123456'] }),
          ),
          Latitude: Type.Optional(
            Type.Number({
              description: 'Customer address latitude. Will be 0 if not provided.',
              examples: [51.50015],
            }),
          ),
          LocationAccuracyDescription: Type.Optional(
            Type.String({ description: 'Location accuracy description', examples: ['ROOFTOP'] }),
          ),
          LocationAccuracyInMeters: Type.Optional(
            Type.Number({ description: 'Accuracy of the location data in meters.', examples: [0] }),
          ),
          LocationSource: Type.Optional(
            Type.String({
              description: 'Provider of the location data.',
              examples: ['GeodataGeocoder'],
            }),
          ),
          Longitude: Type.Optional(
            Type.Number({
              description: 'Customer address longitude. Will be 0 if not provided.',
              examples: [-0.12624],
            }),
          ),
          Name: Type.Optional(
            Type.String({ description: 'The name of the Customer.', examples: ['Just Eat'] }),
          ),
          PhoneMaskingCode: Type.Optional(
            Type.String({
              description:
                'Code to use when calling customer phone masked number (`DisplayPhoneNumber`) about this order. Null if phone masking not enabled',
              examples: ['444333222'],
            }),
          ),
          PhoneNumber: Type.Optional(
            Type.String({
              description:
                "The customer's unmasked phone number. Please don't expose this to drivers, instead use this number to provide your own phone masking number or use the JustEat masked number `DisplayPhoneNumber` below",
              examples: ['018727863'],
            }),
          ),
          Postcode: Type.Optional(
            Type.String({
              description: 'The post code where Customer is located.',
              examples: ['EC4M 7RF'],
            }),
          ),
          PreviousRestuarantOrderCount: Type.Optional(
            Type.Number({
              description:
                'The number of Orders the Customer has placed at this Restaurant via JUST EAT',
            }),
          ),
          TimeZone: Type.Optional(
            Type.String({
              description: "Customer timezone, e.g. 'Central European Standard Time'.",
              examples: ['GMT Standard Time'],
            }),
          ),
        },
        { description: 'Customer data' },
      ),
    ),
    CustomerOrderId: Type.Optional(
      Type.Number({
        description:
          'This is a deprecated customer-facing ID that we maintain to support existing implementations.',
        examples: [348322088],
        deprecated: true,
      }),
    ),
    FriendlyOrderReference: Type.Optional(
      Type.String({
        description:
          'The customer facing identifier for the order, which should be used in any UI or receipts to identify the order to the customer, driver or restaurant. This identifier is not guaranteed to be globally unique.',
        examples: ['348322088'],
      }),
    ),
    Id: Type.Optional(
      Type.String({
        description:
          'The unique identifier for an order within the country. You can provide this ID whenever sending requests related to the order. Note that further messages from Just Eat relating to this order may not use this same identifier, use `OrderId` for a more consistent identifier.',
        examples: ['348322088'],
        deprecated: true,
      }),
    ),
    IsAMiniFistPumpOrder: Type.Optional(
      Type.Boolean({ description: 'Legacy Promotion - Ignore.', deprecated: true }),
    ),
    Order: Type.Optional(
      Type.Object(
        {
          DueDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Ignore - use `DueDateWithUtcOffset`.',
              deprecated: true,
            }),
          ),
          DueDateWithUtcOffset: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'The DateTime when the Customer has been told they will receive the Order.',
            }),
          ),
          InitialDueDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Ignore - use `IntialDueDateWithUtcOffset`.',
              deprecated: true,
            }),
          ),
          InitialDueDateWithUtcOffset: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'When the Customer was originally told the order would be delivered (prior to Restaurant adjustment)',
            }),
          ),
          NoteToRestaurant: Type.Optional(
            Type.String({
              description:
                'Notes from the customer about their order. In addition to notes for the restaurant, this field can also delivery instructions - and should be displayed to the delivery driver.',
              examples: ['Contact-free delivery'],
            }),
          ),
          PickupNoticePeriod: Type.Optional(
            Type.String({
              description:
                'Desired minimum amount of notice needed before the driver arrives to pickup the order at the restaurant. This is to allow restaurant enough time to prepare the order. If less notice is given the driver may have to wait for the order to be prepared. Field is in the format "hh:mm:ss"',
              examples: ['00:10:00'],
            }),
          ),
          PlacedDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Date Customer placed the order. Note that JUST EAT accepts pre-orders therefore there may be a significant difference between Placed Date and Due Date This Date/Time is set as UTC without an offset, regardless of Country.',
            }),
          ),
          PromptAsap: Type.Optional(
            Type.Boolean({ description: 'Did the Customer request the Order to ready ASAP' }),
          ),
          RdsPickupTimeWithUtcOffset: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'When the Delivery Partner needs to be at the Restaurant to pickup the Order.',
            }),
          ),
          ServiceType: Type.Optional(
            Type.Union([Type.Literal('Collection'), Type.Literal('Delivery')], {
              description: 'Type of the Order.',
            }),
          ),
        },
        { description: 'Order data' },
      ),
    ),
    OrderId: Type.Optional(
      Type.String({
        description:
          'Globally unique Identifier for the order. Please use this whenever sending requests related to this order. Just Eat will provide this same identifier on any further messages relating to this order.',
        examples: ['ijdhpy7bdusgtc28bapspa'],
      }),
    ),
    OrderReference: Type.Optional(
      Type.String({
        description:
          'This field is used to store external references to the order. This is defined by either Just Eat or the partner that created the order.',
        examples: ['39cce3f0-0278-dd25-ae32-e8effe1ce4eb'],
        deprecated: true,
      }),
    ),
    PaymentInfo: Type.Optional(
      Type.Object(
        {
          CashOnDelivery: Type.Optional(
            Type.Boolean({ description: 'Is the Customer paying on Delivery.' }),
          ),
          DriverTipValue: Type.Optional(
            Type.Number({
              description: 'The value of the tip given to the Driver.',
              examples: [0],
            }),
          ),
          PaidDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'DateTime when the Order was Paid (excludes UTC offset).',
            }),
          ),
          PaymentLines: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  CardFee: Type.Optional(
                    Type.Number({
                      description: 'Was there a fee for the payment mechanism.',
                      examples: [0.5],
                    }),
                  ),
                  Type: Type.Optional(
                    Type.Literal('Card', { description: 'How was the order Paid.' }),
                  ),
                  Value: Type.Optional(
                    Type.Number({ description: 'The value of the payment.', examples: [22.05] }),
                  ),
                },
                { description: 'Payment line data' },
              ),
              { description: 'How the Customer has paid for the Order.' },
            ),
          ),
          Total: Type.Optional(
            Type.Number({ description: 'The total order value.', examples: [22.55] }),
          ),
          TotalComplementary: Type.Optional(
            Type.Number({ description: 'Order amount covered by JUST EAT.', examples: [0] }),
          ),
        },
        { description: 'Payment data' },
      ),
    ),
    RestaurantInfo: Type.Optional(
      Type.Object(
        {
          AddressLines: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Address line',
                examples: ['Fleet Place House 2, Fleet Place, London'],
              }),
              { description: 'Restaurant address.' },
            ),
          ),
          City: Type.Optional(
            Type.String({
              description: 'The name of the city where the Restaurant is located',
              examples: ['London'],
            }),
          ),
          DispatchMethod: Type.Optional(
            Type.String({ description: '`DispatchMethod` to use.', examples: ['Phone'] }),
          ),
          EmailAddress: Type.Optional(
            Type.String({
              description: 'Email address for the Restaurant.',
              examples: ['contact@testrestaurant.com'],
            }),
          ),
          Id: Type.Optional(
            Type.String({ description: 'Unique ID of the Restaurant.', examples: ['123456'] }),
          ),
          Latitude: Type.Optional(
            Type.Number({
              description: 'Restaurant address latitude. Will be 0 if not provided.',
              examples: [51.50015],
            }),
          ),
          Longitude: Type.Optional(
            Type.Number({
              description: 'Restaurant address longitude. Will be 0 if not provided.',
              examples: [-0.12624],
            }),
          ),
          Name: Type.Optional(
            Type.String({
              description: 'The name of the Restaurant.',
              examples: ['Test Restaurant'],
            }),
          ),
          PhoneNumber: Type.Optional(
            Type.String({ description: 'The Restaurant phone number.', examples: ['07123456789'] }),
          ),
          PickupNotes: Type.Optional(
            Type.String({
              description: 'Order pickup instructions for the Delivery Partner.',
              examples: ['Use the back entrance'],
            }),
          ),
          Postcode: Type.Optional(
            Type.String({
              description: 'The post code where Restaurant is located',
              examples: ['EC4M 7RF'],
            }),
          ),
        },
        { description: 'Restaurant data' },
      ),
    ),
    Restrictions: Type.Optional(
      Type.Array(OrderItemRestrictionSchema, {
        description: 'This is a list of types of restricted items contained in the order.',
      }),
    ),
  },
  { ref: 'connectorder' },
)

export type Connectorder = Static<typeof ConnectorderSchema>

export const ConnectorderListSchema = Type.Array(ConnectorderSchema, { ref: 'connectorder-list' })

export type ConnectorderList = Static<typeof ConnectorderListSchema>

export const ConsumerMarketingPreferencev2Schema = Type.Object(
  {
    emailAddress: Type.Optional(Type.String({ description: 'The email address of the consumer' })),
    updates: Type.Optional(ConsumerMarketingPreferenceSchema),
  },
  {
    ref: 'consumerMarketingPreferencev2',
    examples: [
      {
        emailAddress: 'consumer@just-eat.com',
        updates: [
          { channelName: 'Email', dateUpdated: '2020-07-20T15:07:23.000Z', isSubscribed: true },
        ],
      },
    ],
  },
)

export type ConsumerMarketingPreferencev2 = Static<typeof ConsumerMarketingPreferencev2Schema>

export const CreateAttemptedDeliverySchema = Type.Object(
  {
    ReasonCode: Type.Optional(
      Type.Union([Type.Literal('problem_with_address'), Type.Literal('no_answer')], {
        description: 'The reason the attempted delivery event was created',
      }),
    ),
  },
  { ref: 'create-attempted-delivery', examples: [{ ReasonCode: 'problem_with_address' }] },
)

export type CreateAttemptedDelivery = Static<typeof CreateAttemptedDeliverySchema>

export const CreateDeliveryPoolSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the pool, used by operations teams, in reports, etc.',
    }),
    restaurants: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'A list of Just Eat restaurant ids served by the delivery pool.',
      }),
    ),
  },
  { ref: 'create-delivery-pool', examples: [{ name: 'Toronto - West', restaurants: [123, 456] }] },
)

export type CreateDeliveryPool = Static<typeof CreateDeliveryPoolSchema>

export const CustomerSchema = Type.Object(
  {
    Address: Type.Optional(Address2Schema),
    CustomerReference: Type.Optional(Type.String()),
    Email: Type.Optional(Type.String()),
    Location: Type.Optional(LocationSchema),
    Name: Type.Optional(Type.String()),
    PhoneNumber: Type.Optional(Type.String()),
  },
  { ref: 'customer' },
)

export type Customer = Static<typeof CustomerSchema>

export const CustomerV2Schema = Type.Object(
  {
    Address: AddressV2Schema,
    DisplayPhoneNumber: Type.Optional(
      Type.String({ description: 'If you implement phone masking provide a masked number here' }),
    ),
    Email: Type.Optional(Type.String()),
    Name: Type.String(),
    PhoneNumber: Type.String({ description: "The customer's real phone number" }),
  },
  { ref: 'customer-v2' },
)

export type CustomerV2 = Static<typeof CustomerV2Schema>

export const ScoreTypesSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'scoreTypes',
  description: 'Represent the type of score data. Value of this field will depend on the category.',
  examples: [2],
})

export type ScoreTypes = Static<typeof ScoreTypesSchema>

export const CustomerExperienceScoreDetailSchema = Type.Object(
  {
    hasPassed: Type.Optional(
      Type.Boolean({
        description:
          'Represent if the restaurant has passed the customer experience score criteria',
      }),
    ),
    maximumScore: Type.Optional(
      Type.Number({
        description:
          'Represent the maximum customer experience score that can be achieved by the restaurant',
      }),
    ),
    requiredScore: Type.Optional(
      Type.Number({
        description:
          'Represent the customer experience score required to pass the customer experience score criteria',
      }),
    ),
    score: Type.Optional(
      Type.Number({
        description: 'Represent the customer experience score achieved by the restaurant',
      }),
    ),
    scoreType: Type.Optional(ScoreTypesSchema),
  },
  {
    ref: 'customerExperienceScoreDetail',
    description:
      'Details of how customer experience score has contributed to get the segmentation status',
    examples: [{ hasPassed: false, maximumScore: 50, requiredScore: 40, score: 12, scoreType: 0 }],
  },
)

export type CustomerExperienceScoreDetail = Static<typeof CustomerExperienceScoreDetailSchema>

export const DeliveryAbortWithReasonSchema = Type.Object(
  {
    deliveryPartnerReasonCode: Type.Optional(
      Type.String({
        description: 'The original reason code from the delivery partner',
        examples: ['package_damaged'],
      }),
    ),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('cancelled_by_requester'),
          Type.Literal('package_not_available'),
          Type.Literal('restaurant_closed'),
          Type.Literal('package_damaged'),
          Type.Literal('address_error'),
          Type.Literal('driver_problem'),
          Type.Literal('could_not_reach_customer'),
          Type.Literal('technical_problem'),
          Type.Literal('incorrect_package'),
          Type.Literal('other'),
        ],
        {
          description: 'The detailed Just Eat delivery partner cancellation reason code',
          examples: ['incorrect_package'],
        },
      ),
    ),
  },
  {
    ref: 'delivery-abort-with-reason',
    examples: [{ deliveryPartnerReasonCode: 'courier_issue', reason: 'driver_problem' }],
  },
)

export type DeliveryAbortWithReason = Static<typeof DeliveryAbortWithReasonSchema>

export const DeliveryDetailsSchema = Type.Object(
  {
    Location: Type.Optional(LocationSchema),
    TimeStampWithUtcOffset: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This should represent the delivery detailed updated timestamp.',
      }),
    ),
  },
  {
    ref: 'delivery-details',
    examples: [{ TimeStampWithUtcOffset: '2018-03-10T14:45:28.7537228+00:00' }],
  },
)

export type DeliveryDetails = Static<typeof DeliveryDetailsSchema>

export const VehicleDetailsSchema = Type.Object(
  {
    Vehicle: Type.Optional(Type.String({ examples: ['Motorbike'] })),
    VehicleRegistration: Type.Optional(Type.String({ examples: ['JU51 SAY'] })),
  },
  { ref: 'vehicle-details' },
)

export type VehicleDetails = Static<typeof VehicleDetailsSchema>

export const DeliveryDriverAssignedDetailsSchema = Type.Object(
  {
    DriverContactNumber: Type.Optional(
      Type.String({
        description: "This should represent the driver's contact number.",
        examples: ['07123456789'],
      }),
    ),
    DriverName: Type.Optional(
      Type.String({ description: "This should represent the driver's name.", examples: ['David'] }),
    ),
    EtaAtDeliveryAddress: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        examples: ['2020-12-25T16:45:28.7537228+00:00'],
      }),
    ),
    EtaAtRestaurant: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
        examples: ['2020-12-25T15:30:28.7537228+00:00'],
      }),
    ),
    Location: Type.Optional(LocationSchema),
    TimeStampWithUtcOffset: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This should represent the driver assigned timestamp.',
        examples: ['2020-12-25T15:45:28.7537228+00:00'],
      }),
    ),
    VehicleDetails: Type.Optional(VehicleDetailsSchema),
  },
  { ref: 'delivery-driver-assigned-details' },
)

export type DeliveryDriverAssignedDetails = Static<typeof DeliveryDriverAssignedDetailsSchema>

export const DeliveryDriverDetailsWithEtaSchema = Type.Object(
  {
    EtaAtDeliveryAddress: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
      }),
    ),
    Location: Type.Optional(LocationSchema),
    TimeStampWithUtcOffset: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This should represent the Eta calculated timestamp.',
      }),
    ),
  },
  {
    ref: 'delivery-driver-details-with-eta',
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
  },
)

export type DeliveryDriverDetailsWithEta = Static<typeof DeliveryDriverDetailsWithEtaSchema>

export const DeliveryDriverLocationSchema = Type.Object(
  {
    EtaAtDeliveryAddress: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        examples: ['2020-12-25T16:45:28.7537228+00:00'],
      }),
    ),
    EtaAtRestaurant: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
        examples: ['2020-12-25T16:30:28.7537228+00:00'],
      }),
    ),
    Location: Type.Optional(LocationSchema),
    TimeStampWithUtcOffset: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This should represent the location updated timestamp.',
        examples: ['2020-12-25T15:45:28.7537228+00:00'],
      }),
    ),
  },
  { ref: 'delivery-driver-location' },
)

export type DeliveryDriverLocation = Static<typeof DeliveryDriverLocationSchema>

export const DeliveryDriverUnassignedDetailsSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.String({
        description: 'This should represent the comment on the unassignment.',
        examples: ['Order was not ready'],
      }),
    ),
    DriverContactNumber: Type.Optional(
      Type.String({
        description: "This should represent the driver's contact number.",
        examples: ['07123456789'],
      }),
    ),
    DriverName: Type.Optional(
      Type.String({
        description: "This should represent the driver's name.",
        examples: ['David McDriverson'],
      }),
    ),
    EtaAtDeliveryAddress: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the delivery address.",
        examples: ['2020-12-25T16:45:28.7537228+00:00'],
      }),
    ),
    EtaAtRestaurant: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant. In other words, it should not just contain the pick-up time initially requested by Just Eat.",
        examples: ['2020-12-25T16:30:28.7537228+00:00'],
      }),
    ),
    'Location:': Type.Optional(LocationSchema),
    Reason: Type.Optional(
      Type.String({
        description:
          "This should represent the delivery partner's reason for unassigning themselves from the order.",
        examples: ['package_not_ready'],
      }),
    ),
    TimeStampWithUtcOffset: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This should represent the driver unassigned timestamp.',
        examples: ['2020-12-25T15:30:28.7537228+00:00'],
      }),
    ),
    UnassignedBy: Type.Optional(
      Type.String({
        description: 'This should represent the actor who triggered unassignment.',
        examples: ['operation'],
      }),
    ),
  },
  { ref: 'delivery-driver-unassigned-details' },
)

export type DeliveryDriverUnassignedDetails = Static<typeof DeliveryDriverUnassignedDetailsSchema>

export const DeliveryEtaMinutesSchema = Type.Union([
  Type.Object(
    {
      Approximate: Type.Optional(
        Type.Union([
          Type.Integer({ description: 'Approximate delivery eta in minutes' }),
          Type.Null(),
        ]),
      ),
      RangeLower: Type.Optional(
        Type.Union([
          Type.Integer({ description: 'Lower bound of delivery eta in minutes' }),
          Type.Null(),
        ]),
      ),
      RangeUpper: Type.Optional(
        Type.Union([
          Type.Integer({ description: 'Upper bound of delivery eta in minutes' }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'delivery-eta-minutes',
      examples: [{ Approximate: null, RangeLower: 35, RangeUpper: 50 }],
    },
  ),
  Type.Null(),
])

export type DeliveryEtaMinutes = Static<typeof DeliveryEtaMinutesSchema>

export const DeliveryPoolSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the pool, used by operations teams, in reports, etc.',
      }),
    ),
    restaurants: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'A list of Just Eat restaurant ids served by the delivery pool.',
      }),
    ),
  },
  { ref: 'delivery-pool', examples: [{ name: 'Toronto - West', restaurants: [123, 456] }] },
)

export type DeliveryPool = Static<typeof DeliveryPoolSchema>

export const DeliveryPoolHoursSchema = Type.Object(
  {
    friday: Type.Object({
      closed: Type.Optional(
        Type.Boolean({ description: 'true if the pool is closed for the day' }),
      ),
      poolTimes: Type.Array(
        Type.Object({
          endTime: Type.String({ description: 'pool end time for Friday (HH:mm)' }),
          startTime: Type.String({ description: 'pool start time for Friday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    monday: Type.Object({
      closed: Type.Optional(
        Type.Boolean({ description: 'true if the pool is closed for the day' }),
      ),
      poolTimes: Type.Array(
        Type.Object({
          endTime: Type.String({ description: 'pool end time for Monday (HH:mm)' }),
          startTime: Type.String({ description: 'pool start time for Monday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    saturday: Type.Object({
      closed: Type.Optional(
        Type.Boolean({ description: 'true if the pool is closed for the day' }),
      ),
      poolTimes: Type.Array(
        Type.Object({
          endTime: Type.String({ description: 'pool end time for Saturday (HH:mm)' }),
          startTime: Type.String({ description: 'pool start time for Saturday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    sunday: Type.Object({
      closed: Type.Optional(
        Type.Boolean({ description: 'true if the pool is closed for the day' }),
      ),
      poolTimes: Type.Array(
        Type.Object({
          endTime: Type.String({ description: 'pool end time for Sunday (HH:mm)' }),
          startTime: Type.String({ description: 'pool start time for Sunday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    thursday: Type.Object({
      closed: Type.Optional(
        Type.Boolean({ description: 'true if the pool is closed for the day' }),
      ),
      poolTimes: Type.Array(
        Type.Object({
          endTime: Type.String({ description: 'pool end time for Thursday (HH:mm)' }),
          startTime: Type.String({ description: 'pool start time for Thursday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    tuesday: Type.Object({
      closed: Type.Optional(
        Type.Boolean({ description: 'true if the pool is closed for the day' }),
      ),
      poolTimes: Type.Array(
        Type.Object({
          endTime: Type.String({ description: 'pool end time for Tuesday (HH:mm)' }),
          startTime: Type.String({ description: 'pool start time for Tuesday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
    wednesday: Type.Object({
      closed: Type.Optional(
        Type.Boolean({ description: 'true if the pool is closed for the day' }),
      ),
      poolTimes: Type.Array(
        Type.Object({
          endTime: Type.String({ description: 'pool end time for Wednesday (HH:mm)' }),
          startTime: Type.String({ description: 'pool start time for Wednesday (HH:mm)' }),
        }),
        { description: 'pool start and end times for the day' },
      ),
    }),
  },
  {
    ref: 'delivery-pool-hours',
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
  },
)

export type DeliveryPoolHours = Static<typeof DeliveryPoolHoursSchema>

export const DeliveryRestaurantslistSchema = Type.Object(
  {
    restaurants: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'A list of Just Eat restaurant ids served by the pool.',
        examples: [[10202, 10203]],
      }),
    ),
  },
  { ref: 'delivery-restaurantslist' },
)

export type DeliveryRestaurantslist = Static<typeof DeliveryRestaurantslistSchema>

export const DocumentContentTypeSchema = Type.Union(
  [
    Type.Literal('image/jpeg'),
    Type.Literal('image/png'),
    Type.Literal('application/pdf'),
    Type.Literal('application/msword'),
  ],
  {
    ref: 'documentContentType',
    description:
      'The content type of this document. Can be used by the client to display the file correctly',
  },
)

export type DocumentContentType = Static<typeof DocumentContentTypeSchema>

export const DocumentMetadataSchema = Type.Object(
  {
    contentType: Type.Optional(DocumentContentTypeSchema),
    dateAdded: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the document is added [YYYY-MM-DDThh:mm:ssZ (UTC)]',
      }),
    ),
    documentKey: Type.Optional(
      Type.String({
        description:
          'Key of document being added. This is the s3 object key that you have already added',
        examples: ['images/signup/menu-1.jpg'],
      }),
    ),
  },
  { ref: 'documentMetadata' },
)

export type DocumentMetadata = Static<typeof DocumentMetadataSchema>

export const DocumentTypeSchema = Type.Union(
  [
    Type.Literal('Menu'),
    Type.Literal('PhotoId'),
    Type.Literal('AddressProof'),
    Type.Literal('FsaCertificate'),
    Type.Literal('Logo'),
    Type.Literal('OwnershipInfo'),
    Type.Literal('Shopfront'),
  ],
  { ref: 'documentType', description: 'The type of the document' },
)

export type DocumentType = Static<typeof DocumentTypeSchema>

export const DocumentSchema = Type.Object(
  {
    documentMetadata: Type.Optional(DocumentMetadataSchema),
    documentType: Type.Optional(DocumentTypeSchema),
  },
  { ref: 'document' },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentLinkResponseSchema = Type.Object(
  {
    documentKey: Type.Optional(Type.String({ description: 'The name of the document' })),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Headers that will be passed when calling S3',
      }),
    ),
    href: Type.Optional(
      Type.String({
        description:
          'The signed URL for S3. It includes the random generated file name which is usually a GUID.',
      }),
    ),
    method: Type.Optional(
      Type.Union([Type.Literal('GET'), Type.Literal('PUT'), Type.Literal('DELETE')], {
        description: 'The method the client should use when calling S3',
      }),
    ),
  },
  {
    ref: 'documentLinkResponse',
    examples: [
      {
        headers: { 'x-amz-meta-documenttype': 'Menu', 'x-amz-server-side-encryption': 'AES256' },
        href: 'https://s3.eu-west-1.amazonaws.com/uk/restaurants/restaurantId/fileName?X-Amz-Expires=180',
      },
    ],
  },
)

export type DocumentLinkResponse = Static<typeof DocumentLinkResponseSchema>

export const DocumentRejectionTypeSchema = Type.Union(
  [
    Type.Literal('Other'),
    Type.Literal('IncorrectDocument'),
    Type.Literal('NotClearEnough'),
    Type.Literal('Outdated'),
    Type.Literal('NoOwnersName'),
    Type.Literal('NoOwnersPhoto'),
    Type.Literal('NoBusinessAddress'),
    Type.Literal('NoBusinessName'),
    Type.Literal('MissingPages'),
    Type.Literal('Handwritten'),
    Type.Literal('MissingInformation'),
    Type.Literal('NoAllergenKey'),
    Type.Literal('LogoNameDoesNotMatch'),
    Type.Literal('CopyrightInfringement'),
    Type.Literal('PhotoFromInternet'),
  ],
  { ref: 'documentRejectionType', description: 'The rejection reason of a document' },
)

export type DocumentRejectionType = Static<typeof DocumentRejectionTypeSchema>

export const DocumentReviewsSchema = Type.Object(
  {
    rejectionReasons: Type.Optional(
      Type.Array(
        Type.Object({
          comment: Type.Optional(Type.String({ description: 'Any other review comments' })),
          type: Type.Optional(DocumentRejectionTypeSchema),
        }),
        { minItems: 0, maxItems: 10, description: 'An array of rejection reasons' },
      ),
    ),
  },
  { ref: 'documentReviews' },
)

export type DocumentReviews = Static<typeof DocumentReviewsSchema>

export const DocumentStateSchema = Type.Union(
  [
    Type.Literal('NotAvailable'),
    Type.Literal('Received'),
    Type.Literal('ReadyForInitialReview'),
    Type.Literal('InitialToBeRejected'),
    Type.Literal('InitialNoIssuesFound'),
    Type.Literal('InitialReviewRejected'),
    Type.Literal('ReadyForFinalReview'),
    Type.Literal('FinalReviewNoIssuesFound'),
    Type.Literal('FinalReviewToBeRejected'),
    Type.Literal('FinalReviewRejected'),
    Type.Literal('Approved'),
  ],
  { ref: 'documentState', description: 'The state of a document' },
)

export type DocumentState = Static<typeof DocumentStateSchema>

export const DocumentStateUpdateSchema = Type.Object(
  { documentState: Type.Optional(DocumentStateSchema) },
  { ref: 'documentStateUpdate' },
)

export type DocumentStateUpdate = Static<typeof DocumentStateUpdateSchema>

export const DriverLocationSchema = Type.Object(
  {
    Location: Type.Optional(LocationV2Schema),
    OrderId: Type.Optional(Type.String()),
    TimeStamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'driver-location' },
)

export type DriverLocation = Static<typeof DriverLocationSchema>

export const DriverStatusSchema = Type.Object(
  {
    DriverContactNumber: Type.Optional(Type.String()),
    DriverName: Type.Optional(Type.String()),
    EstimatedDeliveryTime: Type.Optional(Type.String({ format: 'date-time' })),
    EstimatedPickupTime: Type.Optional(Type.String({ format: 'date-time' })),
    Event: Type.Optional(
      Type.Union([
        Type.Literal('DriverAssigned'),
        Type.Literal('DriverAtRestaurant'),
        Type.Literal('OnItsWay'),
        Type.Literal('AtDeliveryAddress'),
        Type.Literal('Delivered'),
      ]),
    ),
    OrderId: Type.Optional(Type.String()),
    TimeStamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'driver-status' },
)

export type DriverStatus = Static<typeof DriverStatusSchema>

export const EmailaddressSchema = Type.Object(
  { EmailAddress: Type.Optional(Type.String({ description: 'An email address for an account.' })) },
  { ref: 'emailaddress' },
)

export type Emailaddress = Static<typeof EmailaddressSchema>

export const EstimatedDeliveryTimeSchema = Type.Object(
  {
    DurationInMinutes: Type.Optional(Type.String()),
    RestaurantReference: Type.Optional(Type.String()),
  },
  { ref: 'estimated-delivery-time' },
)

export type EstimatedDeliveryTime = Static<typeof EstimatedDeliveryTimeSchema>

export const EstimatedTimeSchema = Type.Object(
  { bestGuess: Type.Optional(Type.String({ description: 'Your best estimation (hh:mm:ss)' })) },
  { ref: 'estimated-time', examples: [{ bestGuess: '00:35:00' }] },
)

export type EstimatedTime = Static<typeof EstimatedTimeSchema>

export const EtaEstimateSchema = Type.Object(
  {
    bestGuess: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the restaurant.",
      }),
    ),
    estimatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This is the time at which you are doing the estimation',
      }),
    ),
  },
  { ref: 'eta-estimate' },
)

export type EtaEstimate = Static<typeof EtaEstimateSchema>

export const ExtensibleObjectSchema = Type.Any({ ref: 'extensibleObject' })

export type ExtensibleObject = Static<typeof ExtensibleObjectSchema>

export const Fee2Schema = Type.Object(
  { Type: Type.Optional(Type.String()), Value: Type.Optional(Type.Number()) },
  { ref: 'fee' },
)

export type Fee2 = Static<typeof Fee2Schema>

export const FulfillmentSchema = Type.Object(
  {
    Method: Type.Optional(Type.String()),
    PickupTime: Type.Optional(Type.String({ format: 'date-time' })),
    Table: Type.Optional(Type.String()),
  },
  { ref: 'fulfillment' },
)

export type Fulfillment = Static<typeof FulfillmentSchema>

export const FulfilmentV2Schema = Type.Object(
  {
    DueAsap: Type.Optional(Type.Boolean({ description: 'If food should be delivered ASAP' })),
    DueDate: Type.String({
      format: 'date-time',
      description: 'The time the customer expects the food. Time must be in the future',
    }),
    Method: Type.Union([Type.Literal('Delivery'), Type.Literal('Collection')]),
  },
  {
    ref: 'fulfilment-v2',
    examples: [{ DueAsap: false, DueDate: '2020-01-01T09:00:00.000Z', Method: 'Delivery' }],
  },
)

export type FulfilmentV2 = Static<typeof FulfilmentV2Schema>

export const HygieneSchemeSchema = Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
  ref: 'hygieneScheme',
  description: 'Denotes the type of hygiene scheme supported',
  examples: [1],
})

export type HygieneScheme = Static<typeof HygieneSchemeSchema>

export const HygieneScoreDetailSchema = Type.Object(
  {
    hasPassed: Type.Optional(
      Type.Boolean({
        description: 'Represent if the restaurant has passed the hygiene score criteria',
      }),
    ),
    maximumScore: Type.Optional(
      Type.Union([
        Type.Union([Type.Number(), Type.String(), Type.Object({})], {
          description:
            'Represent the maximum hygiene score that can be achieved. Based in the score type value, type of this field can be string or number of in future anything else',
        }),
        Type.Null(),
      ]),
    ),
    requiredScore: Type.Optional(
      Type.Union([Type.Number(), Type.String(), Type.Object({})], {
        description:
          'Represent the hygiene score required to pass hygiene criteria. Based in the score type value, type of this field can be string or number of in future anything else',
      }),
    ),
    scheme: Type.Optional(HygieneSchemeSchema),
    score: Type.Optional(
      Type.Union([Type.Number(), Type.String(), Type.Object({})], {
        description:
          'Represent the hygiene score achieved by restaurant. Based in the score type value, type of this field can be string or number of in future anything else',
      }),
    ),
    scoreType: Type.Optional(ScoreTypesSchema),
  },
  {
    ref: 'hygieneScoreDetail',
    description:
      'Details of hygiene rating experience score has contributed to get the segmentation status',
    examples: [
      { hasPassed: true, maximumScore: 5, requiredScore: 3, scheme: 1, score: 5, scoreType: 0 },
    ],
  },
)

export type HygieneScoreDetail = Static<typeof HygieneScoreDetailSchema>

export const InitialRestaurantRequestSchema = Type.Object(
  {
    address: Type.Object(
      {
        city: Type.Optional(
          Type.String({ description: 'The name of the city the restaurant is located' }),
        ),
        lines: Type.Optional(
          Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 3,
            description: 'The address lines the restaurant is located',
          }),
        ),
        postalCode: Type.Optional(
          Type.String({ description: 'The post code the restaurant is located' }),
        ),
      },
      { description: 'The address of the restaurant' },
    ),
    name: Type.String({ description: 'The name of the restaurant' }),
    owner: Type.Object(
      {
        emailAddress: Type.Optional(
          Type.String({ description: 'The email address of the restaurant owner' }),
        ),
        familyName: Type.Optional(
          Type.String({ description: 'The last name of the restaurant owner' }),
        ),
        givenName: Type.Optional(
          Type.String({ description: 'The first name of the restaurant owner' }),
        ),
        phoneNumber: Type.Optional(
          Type.String({ description: 'The phone number of the restaurant owner' }),
        ),
      },
      { description: 'The owner of the restaurant' },
    ),
  },
  {
    ref: 'initialRestaurantRequest',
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
  },
)

export type InitialRestaurantRequest = Static<typeof InitialRestaurantRequestSchema>

export const Item2Schema = Type.Cyclic(
  {
    Item2Schema: Type.Object({
      Description: Type.Optional(Type.String()),
      Items: Type.Optional(Type.Array(Type.Ref('Item2Schema'))),
      OptionReference: Type.Optional(Type.String()),
      Quantity: Type.Optional(Type.Number()),
      Reference: Type.Optional(Type.String()),
    }),
  },
  'Item2Schema',
  { ref: 'item' },
)

export type Item2 = Static<typeof Item2Schema>

export const ItemV2Schema = Type.Cyclic(
  {
    ItemV2Schema: Type.Object({
      Items: Type.Optional(Type.Array(Type.Ref('ItemV2Schema'))),
      Name: Type.Optional(Type.String()),
      Quantity: Type.Optional(Type.Integer()),
      Reference: Type.Optional(Type.String()),
      UnitPrice: Type.Optional(Type.Integer()),
    }),
  },
  'ItemV2Schema',
  { ref: 'item-v2' },
)

export type ItemV2 = Static<typeof ItemV2Schema>

export const ItemsV2Schema = Type.Object(
  {
    Items: Type.Optional(Type.Array(ItemV2Schema)),
    Name: Type.String(),
    Quantity: Type.Integer({ minimum: 1 }),
    Reference: Type.String({ description: "The item's ID that you hold" }),
    TotalPrice: Type.Number({ description: 'Price of this item x quantity and all sub items' }),
    UnitPrice: Type.Optional(Type.Integer()),
  },
  { ref: 'items-v2' },
)

export type ItemsV2 = Static<typeof ItemsV2Schema>

export const LateOrderCompensationOptionsSchema = Type.Array(LateOrderCompensationOptionSchema, {
  ref: 'late-order-compensation-options',
})

export type LateOrderCompensationOptions = Static<typeof LateOrderCompensationOptionsSchema>

export const LateOrderCompensationQuery2Schema = Type.Object(
  {
    compensationOptions: Type.Optional(LateOrderCompensationOptionsSchema),
    orderId: Type.Optional(Type.String({ description: 'Just Eat order identifier' })),
    restaurantId: Type.Optional(Type.String({ description: 'Just Eat restaurant identifier' })),
    tenant: Type.Optional(Type.String({ description: 'Tenant (Country) of order restaurant.' })),
  },
  {
    ref: 'late-order-compensation-query',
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
  },
)

export type LateOrderCompensationQuery2 = Static<typeof LateOrderCompensationQuery2Schema>

export const LateOrderQuerySchema = Type.Object(
  {
    orderId: Type.Optional(Type.String({ description: 'Just Eat order identifier' })),
    restaurantId: Type.Optional(Type.String({ description: 'Just Eat restaurant identifier' })),
    tenant: Type.Optional(Type.String({ description: 'Tenant (Country) of order restaurant.' })),
  },
  {
    ref: 'late-order-query',
    examples: [{ OrderId: 'wiej234idf09i29jijgf4', RestaurantId: '110230', Tenant: 'uk' }],
  },
)

export type LateOrderQuery = Static<typeof LateOrderQuerySchema>

export const LinesV2Schema = Type.Object(
  {
    LastCardDigits: Type.Optional(Type.String()),
    Paid: Type.Optional(Type.Boolean()),
    ServiceFee: Type.Optional(Type.Number()),
    Type: Type.Union([
      Type.Literal('Cash'),
      Type.Literal('Card'),
      Type.Literal('AccountCredit'),
      Type.Literal('Voucher'),
    ]),
    Value: Type.Optional(Type.Number()),
  },
  { ref: 'lines-v2' },
)

export type LinesV2 = Static<typeof LinesV2Schema>

export const MenuIngestionCompleteSchema = Type.Object(
  {
    correlationId: Type.Optional(
      Type.String({ description: 'The ID of the execution which has been completed' }),
    ),
    fault: Type.Optional(
      Type.Object(
        {
          errors: Type.Optional(
            Type.Array(
              Type.Object({
                code: Type.Optional(
                  Type.String({ description: 'An alphanumeric code for the error' }),
                ),
                description: Type.Optional(
                  Type.String({
                    description: 'A description of the error to help you resolve the issue',
                  }),
                ),
              }),
              { description: 'Details of errors which caused the fault' },
            ),
          ),
          id: Type.Optional(Type.String({ description: 'A unique ID for the fault' })),
        },
        {
          description:
            'Details of the fault which caused the menu ingestion to fail. This is only present if menu ingestion did not complete successfully',
        },
      ),
    ),
    restaurantId: Type.Optional(Type.String({ description: 'The Just Eat restaurant ID' })),
    result: Type.Optional(
      Type.Union([Type.Literal('success'), Type.Literal('fail')], {
        description: 'The result of the menu ingestion process',
      }),
    ),
    tenant: Type.Optional(
      Type.Union(
        [
          Type.Literal('au'),
          Type.Literal('dk'),
          Type.Literal('es'),
          Type.Literal('ie'),
          Type.Literal('it'),
          Type.Literal('no'),
          Type.Literal('uk'),
          Type.Literal('nz'),
        ],
        { description: 'Country code for the market the restaurant is in' },
      ),
    ),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The ISO-8601 datetime at which the menu ingestion completed',
      }),
    ),
  },
  {
    ref: 'menu-ingestion-complete',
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
  },
)

export type MenuIngestionComplete = Static<typeof MenuIngestionCompleteSchema>

export const ObjectSchema = Type.Object({}, { ref: 'object' })

export type Object = Static<typeof ObjectSchema>

export const OnItsWayDetailsSchema = Type.Object(
  {
    EstimatedArrivalTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "This should represent the delivery partner's best guess at when the driver will arrive at the customer's address. In other words, it should not just contain the delivery time initially requested by Just Eat.",
        examples: ['2020-12-25T16:45:28.7537228+00:00'],
      }),
    ),
    Location: Type.Optional(LocationSchema),
    TimeStampWithUtcOffset: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'This should represent the driver on its ways timestamp.',
        examples: ['2020-12-25T15:30:28.7537228+00:00'],
      }),
    ),
  },
  { ref: 'on-its-way-details' },
)

export type OnItsWayDetails = Static<typeof OnItsWayDetailsSchema>

export const OnItsWayPercentageSchema = Type.Object(
  {
    hasPassed: Type.Optional(
      Type.Boolean({
        description: 'Represent if the restaurant has passed the on-its-way threshold',
      }),
    ),
    requiredScore: Type.Optional(
      Type.Number({
        description:
          'Represent the on its way percentage required to pass the on-its-way threshold',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Represent the on-its-way percentage of restaurant' }),
    ),
    scoreType: Type.Optional(ScoreTypesSchema),
  },
  {
    ref: 'onItsWayPercentage',
    description:
      'Details of how on its way experience score has contributed to get the segmentation status',
    examples: [{ hasPassed: true, requiredScore: 70, score: 84, scoreType: 1 }],
  },
)

export type OnItsWayPercentage = Static<typeof OnItsWayPercentageSchema>

export const OrderAcceptRequestSchema = Type.Object(
  { TimeAcceptedFor: Type.Optional(Type.String({ format: 'date-time' })) },
  { ref: 'order-accept-request', examples: [{ TimeAcceptedFor: '2018-03-10T14:45:28Z' }] },
)

export type OrderAcceptRequest = Static<typeof OrderAcceptRequestSchema>

export const OrderAcceptedSchema = Type.Object(
  {
    AcceptedFor: Type.Optional(Type.String({ format: 'date-time' })),
    Event: Type.Optional(Type.String()),
    OrderId: Type.Optional(Type.String()),
  },
  {
    ref: 'order-accepted',
    examples: [{ AcceptedFor: '2018-03-10T14:45:28Z', Event: 'OrderAccepted', OrderId: '123456' }],
  },
)

export type OrderAccepted = Static<typeof OrderAcceptedSchema>

export const OrderCancelRequestSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.String({ description: 'Reason why this order is being cancelled.' }),
    ),
  },
  {
    ref: 'order-cancel-request',
    examples: [{ Message: 'Customer requested the order to be cancelled' }],
  },
)

export type OrderCancelRequest = Static<typeof OrderCancelRequestSchema>

export const OrderCancelled2Schema = Type.Object(
  {
    Event: Type.Optional(Type.String()),
    OrderId: Type.Optional(Type.String()),
    Reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('cust_cancelled_changed_mind'),
          Type.Literal('cust_cancelled_delivery_too_long'),
          Type.Literal('cust_cancelled_made_mistake'),
          Type.Literal('cust_cancelled_other'),
          Type.Literal('delivery_partner_cancelled'),
          Type.Literal('rest_cancelled_customer_absent'),
          Type.Literal('rest_cancelled_customer_requested'),
          Type.Literal('rest_cancelled_declined'),
          Type.Literal('rest_cancelled_drivers_unavailable'),
          Type.Literal('rest_cancelled_fake_order'),
          Type.Literal('rest_cancelled_other'),
          Type.Literal('rest_cancelled_out_of_stock'),
          Type.Literal('rest_cancelled_too_busy'),
          Type.Literal('system_cancelled_other'),
          Type.Literal('system_cancelled_test_order'),
        ],
        { description: 'The reason the order was cancelled.' },
      ),
    ),
  },
  {
    ref: 'order-cancelled',
    examples: [
      {
        Event: 'OrderCancelled',
        OrderId: 'ijdhpy7bdusgtc28bapspa',
        Reason: 'system_cancelled_other',
      },
    ],
  },
)

export type OrderCancelled2 = Static<typeof OrderCancelled2Schema>

export const OrderDueDateRequestSchema = Type.Object(
  {
    DueDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The updated ETA for the order' }),
    ),
  },
  { ref: 'order-due-date-request', examples: [{ DueDate: '2019-12-25T14:45:28Z' }] },
)

export type OrderDueDateRequest = Static<typeof OrderDueDateRequestSchema>

export const OrderReadyForPreparationSchema = Type.Object(
  {
    Currency: Type.Optional(Type.String()),
    Customer: Type.Optional(
      Type.Object({ Id: Type.Optional(Type.String()), Name: Type.Optional(Type.String()) }),
    ),
    CustomerNotes: Type.Optional(Type.Record(Type.String(), Type.String())),
    Fulfilment: Type.Optional(
      Type.Object({
        Address: Type.Optional(
          Type.Object({
            City: Type.Optional(Type.String()),
            Geolocation: Type.Optional(LocationSchema),
            Lines: Type.Optional(Type.Array(Type.String())),
            PostalCode: Type.Optional(Type.String()),
          }),
        ),
        CustomerDueAsap: Type.Optional(Type.Boolean()),
        CustomerDueDate: Type.Optional(Type.String({ format: 'date-time' })),
        Method: Type.Optional(Type.Union([Type.Literal('Delivery'), Type.Literal('Collection')])),
        PhoneNumber: Type.Optional(Type.String()),
        PreparationTime: Type.Optional(Type.String()),
        PrepareFor: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    IsTest: Type.Optional(Type.Boolean()),
    Items: Type.Optional(Type.Array(ItemV2Schema)),
    OrderId: Type.Optional(Type.String()),
    Payment: Type.Optional(
      Type.Object({
        Lines: Type.Optional(
          Type.Array(
            Type.Object({
              Paid: Type.Optional(Type.Boolean()),
              Type: Type.Optional(
                Type.Union([
                  Type.Literal('card'),
                  Type.Literal('cash'),
                  Type.Literal('credit'),
                  Type.Literal('other'),
                ]),
              ),
              Value: Type.Optional(Type.Number()),
            }),
          ),
        ),
      }),
    ),
    PlacedDate: Type.Optional(Type.String({ format: 'date-time' })),
    PriceBreakdown: Type.Optional(
      Type.Object({
        Discount: Type.Optional(Type.Number()),
        Fees: Type.Optional(
          Type.Object({
            Delivery: Type.Optional(Type.Number()),
            Other: Type.Optional(Type.Number()),
            ServiceCharge: Type.Optional(Type.Number()),
          }),
        ),
        Items: Type.Optional(Type.Number()),
        Taxes: Type.Optional(Type.Number()),
        Tips: Type.Optional(Type.Number()),
      }),
    ),
    Restaurant: Type.Optional(
      Type.Object({
        Address: Type.Optional(
          Type.Object({
            City: Type.Optional(Type.String()),
            Geolocation: Type.Optional(LocationSchema),
            Lines: Type.Optional(Type.Array(Type.String())),
            PostalCode: Type.Optional(Type.String()),
          }),
        ),
        Id: Type.Optional(Type.String()),
        Name: Type.Optional(Type.String()),
        PhoneNumber: Type.Optional(Type.String()),
        Reference: Type.Optional(Type.String()),
      }),
    ),
    TotalPrice: Type.Optional(Type.Number()),
  },
  {
    ref: 'order-ready-for-preparation',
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
  },
)

export type OrderReadyForPreparation = Static<typeof OrderReadyForPreparationSchema>

export const OrderRejectRequestSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.String({ description: 'Reason why this order is being rejected.' }),
    ),
  },
  { ref: 'order-reject-request', examples: [{ Message: 'Kitchen overloaded' }] },
)

export type OrderRejectRequest = Static<typeof OrderRejectRequestSchema>

export const OrderRejectedSchema = Type.Object(
  {
    Event: Type.Optional(Type.String()),
    RejectedAt: Type.Optional(Type.String({ format: 'date-time' })),
    RejectedBy: Type.Optional(Type.String()),
    RejectedReason: Type.Optional(Type.String()),
  },
  {
    ref: 'order-rejected',
    examples: [
      {
        Event: 'OrderRejected',
        RejectedAt: '2018-03-10T14:45:28Z',
        RejectedBy: '123456',
        RejectedReason: 'Kitchen overloaded',
      },
    ],
  },
)

export type OrderRejected = Static<typeof OrderRejectedSchema>

export const PaymentSchema = Type.Object(
  {
    CardCharges: Type.Optional(Type.Number()),
    CashOnDelivery: Type.Optional(Type.Boolean()),
    DeliveryCharge: Type.Optional(Type.Number()),
    DriverTipValue: Type.Optional(Type.Number()),
    Fees: Type.Optional(Type.Array(Fee2Schema)),
    RestaurantTipValue: Type.Optional(Type.Number()),
    Total: Type.Optional(Type.Number()),
  },
  { ref: 'payment' },
)

export type Payment = Static<typeof PaymentSchema>

export const RestaurantDetailsSchema = Type.Object(
  {
    Address: Type.String(),
    City: Type.Optional(Type.String()),
    Email: Type.String(),
    Id: Type.Integer(),
    Location: LocationSchema,
    Name: Type.String(),
    PhoneNumber: Type.Optional(Type.String()),
    Postcode: Type.Optional(Type.String()),
  },
  { ref: 'restaurant-details' },
)

export type RestaurantDetails = Static<typeof RestaurantDetailsSchema>

export const OrderRequestSchema = Type.Object(
  {
    Basket: Type.String(),
    Customer: CustomerSchema,
    CustomerNote: Type.Optional(Type.String()),
    DueDate: Type.String({ format: 'date-time' }),
    EventUpdateUri: Type.Optional(Type.String()),
    FriendlyOrderReference: Type.Optional(Type.String()),
    Fulfillment: Type.Optional(FulfillmentSchema),
    IsRds: Type.Optional(Type.Boolean()),
    OrderReference: Type.String(),
    PartnerName: Type.Optional(Type.String()),
    PartnerSubscriptionId: Type.Integer(),
    Payment: PaymentSchema,
    PlacedDate: Type.String({ format: 'date-time' }),
    RestaurantDetails: RestaurantDetailsSchema,
    RestaurantReference: Type.Optional(Type.String()),
    TimeStampAccepted: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'order-request' },
)

export type OrderRequest = Static<typeof OrderRequestSchema>

export const TaxV2Schema = Type.Object(
  { Percentage: Type.Number(), Type: Type.String(), Value: Type.Number() },
  { ref: 'tax-v2' },
)

export type TaxV2 = Static<typeof TaxV2Schema>

export const PaymentV2Schema = Type.Object(
  {
    Fees: Type.Optional(Type.Array(Fee2Schema)),
    Lines: Type.Array(LinesV2Schema),
    PaidDate: Type.Optional(Type.String({ format: 'date-time' })),
    Taxes: Type.Optional(Type.Array(TaxV2Schema)),
    Tips: Type.Optional(Type.Array(Fee2Schema)),
  },
  {
    ref: 'payment-v2',
    examples: [
      {
        Fees: [
          { Type: 'card', Value: 0.25 },
          { Type: 'delivery', Value: 3.5 },
        ],
        Lines: [{ LastCardDigits: '1234', Paid: true, ServiceFee: 0, Type: 'Card', Value: 19.95 }],
        Tips: [{ Type: 'driver', Value: 2.5 }],
      },
    ],
  },
)

export type PaymentV2 = Static<typeof PaymentV2Schema>

export const RestaurantV2Schema = Type.Union(
  [
    Type.Object({ Id: Type.Optional(Type.Integer({ description: 'Our restaurant ID' })) }),
    Type.Object({
      Reference: Type.Optional(
        Type.String({
          description: 'If we hold a mapping for your restaurant IDs to ours - use your ID here',
        }),
      ),
    }),
  ],
  { ref: 'restaurant-v2' },
)

export type RestaurantV2 = Static<typeof RestaurantV2Schema>

export const OrderRequestV2Schema = Type.Object(
  {
    Customer: CustomerV2Schema,
    CustomerNotes: Type.Optional(
      Type.Object(
        {
          NoteForDelivery: Type.Optional(Type.String()),
          NoteForRestaurant: Type.Optional(Type.String()),
        },
        { examples: [{ NoteForDelivery: 'Red door', NoteForRestaurant: 'Make it spicy' }] },
      ),
    ),
    FriendlyOrderReference: Type.Optional(Type.String()),
    Fulfilment: FulfilmentV2Schema,
    IsTest: Type.Optional(Type.Boolean()),
    Items: Type.Array(ItemsV2Schema),
    OrderReference: Type.String(),
    Payment: PaymentV2Schema,
    Restaurant: RestaurantV2Schema,
    TotalPrice: Type.Number(),
  },
  { ref: 'order-request-v2' },
)

export type OrderRequestV2 = Static<typeof OrderRequestV2Schema>

export const OrderStatusRequestSchema = Type.Object(
  {
    Data: Type.Optional(Type.Record(Type.String(), Type.String())),
    Message: Type.Optional(Type.String()),
    Status: Type.Union(
      [
        Type.Literal('InKitchen'),
        Type.Literal('FailedToSendToKitchen'),
        Type.Literal('Accepted'),
        Type.Literal('Rejected'),
      ],
      { description: 'The requested new state of the order' },
    ),
    TimeAcceptedFor: Type.Optional(Type.String({ format: 'date-time' })),
    TimeStamp: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'order-status-request',
    examples: [{ Status: 'Accepted', TimeStamp: '2018-03-10T14:45:28Z' }],
  },
)

export type OrderStatusRequest = Static<typeof OrderStatusRequestSchema>

export const OrderTimeUpdatedSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('Sunday'),
          Type.Literal('Monday'),
          Type.Literal('Tuesday'),
          Type.Literal('Wednesday'),
          Type.Literal('Thursday'),
          Type.Literal('Friday'),
          Type.Literal('Saturday'),
        ],
        { description: 'The day of the week that has been updated.' },
      ),
    ),
    lowerBoundMinutes: Type.Optional(
      Type.Integer({ description: 'Order time lower bound value, in minutes.' }),
    ),
    restaurantId: Type.Optional(Type.String({ description: 'The Just Eat restaurant ID' })),
    serviceType: Type.Optional(
      Type.Union([Type.Literal('Delivery'), Type.Literal('Collection')], {
        description: 'Service type of the order time.',
      }),
    ),
    upperBoundMinutes: Type.Optional(
      Type.Integer({ description: 'Order time upper bound value, in minutes.' }),
    ),
  },
  {
    ref: 'order-time-updated',
    examples: [
      {
        dayOfWeek: 'Monday',
        lowerBoundMinutes: 35,
        restaurantId: '123456',
        serviceType: 'Delivery',
        upperBoundMinutes: 50,
      },
    ],
  },
)

export type OrderTimeUpdated = Static<typeof OrderTimeUpdatedSchema>

export const OrderScoreDetailSchema = Type.Object(
  {
    hasPassed: Type.Optional(
      Type.Boolean({
        description: 'Represent if the restaurant has passed the order score criteria',
      }),
    ),
    maximumScore: Type.Optional(
      Type.Number({
        description: 'Represent the maximum order score that can be achieved by the restaurant',
      }),
    ),
    requiredScore: Type.Optional(
      Type.Number({
        description: 'Represent the order score required to pass the order score criteria',
      }),
    ),
    score: Type.Optional(
      Type.Number({ description: 'Represent the order score achieved by the restaurant' }),
    ),
    scoreType: Type.Optional(ScoreTypesSchema),
  },
  {
    ref: 'orderScoreDetail',
    description: 'Details of how order score has contributed to get the segmentation status',
    examples: [{ hasPassed: true, maximumScore: 50, requiredScore: 20, score: 48, scoreType: 0 }],
  },
)

export type OrderScoreDetail = Static<typeof OrderScoreDetailSchema>

export const OrderTimeSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('Sunday'),
          Type.Literal('Monday'),
          Type.Literal('Tuesday'),
          Type.Literal('Wednesday'),
          Type.Literal('Thursday'),
          Type.Literal('Friday'),
          Type.Literal('Saturday'),
        ],
        { description: 'Day of week for order time' },
      ),
    ),
    lowerBoundMinutes: Type.Optional(
      Type.Integer({ description: 'Order time lower bound value, in minutes.' }),
    ),
    serviceType: Type.Optional(
      Type.Union([Type.Literal('Delivery'), Type.Literal('Collection')], {
        description: 'Service type of the order time',
      }),
    ),
    upperBoundMinutes: Type.Optional(
      Type.Integer({ description: 'Order time upper bound value, in minutes.' }),
    ),
  },
  {
    ref: 'orderTime',
    description: 'The object representing order time entry',
    examples: [
      {
        dayOfWeek: 'Monday',
        lowerBoundMinutes: 35,
        serviceType: 'Delivery',
        upperBoundMinutes: 50,
      },
    ],
  },
)

export type OrderTime = Static<typeof OrderTimeSchema>

export const PartnerRestaurantTemporaryOfflineStatusSchema = Type.Object(
  {
    Message: Type.Optional(Type.String()),
    Status: Type.Optional(
      Type.Union([Type.Literal('TempOffline'), Type.Literal('ClosedToday'), Type.Literal('None')]),
    ),
  },
  {
    ref: 'partner-restaurant-temporary-offline-status',
    examples: [{ Message: 'Too busy', Status: 'TempOffline' }],
  },
)

export type PartnerRestaurantTemporaryOfflineStatus = Static<
  typeof PartnerRestaurantTemporaryOfflineStatusSchema
>

export const PasswordSchema = Type.Object(
  { Password: Type.Optional(Type.String({ description: 'A password for a consumers account.' })) },
  { ref: 'password' },
)

export type Password = Static<typeof PasswordSchema>

export const PatchDeliveryPoolSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the pool, used by operations teams, in reports, etc.',
      }),
    ),
    restaurants: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'A list of Just Eat restaurant ids served by the delivery pool.',
      }),
    ),
  },
  { ref: 'patch-delivery-pool', examples: [{ name: 'Toronto - North' }] },
)

export type PatchDeliveryPool = Static<typeof PatchDeliveryPoolSchema>

export const ProductIdListSchema = Type.Array(
  Type.String({ description: 'Array of partner product identifiers' }),
  { ref: 'product-id-list' },
)

export type ProductIdList = Static<typeof ProductIdListSchema>

export const ReadyForPickupSchema = Type.Object(
  {
    Event: Type.Optional(Type.Literal('Ready for pickup')),
    Timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ready-for-pickup' },
)

export type ReadyForPickup = Static<typeof ReadyForPickupSchema>

export const ResolveAttemptedDeliveryCancelSchema = Type.Object(
  {
    ReasonCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('new_address_not_within_area'),
          Type.Literal('unable_to_reprepare'),
          Type.Literal('driver_not_available'),
          Type.Literal('area_unsafe'),
          Type.Literal('customer_doesnt_want_anymore'),
        ],
        { description: 'The reason the order has been cancelled' },
      ),
    ),
  },
  {
    ref: 'resolve-attempted-delivery-cancel',
    examples: [{ ReasonCode: 'new_address_not_within_area' }],
  },
)

export type ResolveAttemptedDeliveryCancel = Static<typeof ResolveAttemptedDeliveryCancelSchema>

export const ResolveAttemptedDeliveryRedeliverSchema = Type.Object(
  {
    NewDueDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Updated due date for delivery of the order',
      }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('driver_at_address'), Type.Literal('repreparing')], {
        description: 'The current status of the order',
      }),
    ),
  },
  {
    ref: 'resolve-attempted-delivery-redeliver',
    examples: [{ NewDueDate: '2018-03-10T14:45:28Z', Status: 'driver_at_address' }],
  },
)

export type ResolveAttemptedDeliveryRedeliver = Static<
  typeof ResolveAttemptedDeliveryRedeliverSchema
>

export const RestaurantSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Object(
        {
          city: Type.Optional(
            Type.String({ description: 'The name of the city the restaurant is located' }),
          ),
          lines: Type.Optional(
            Type.Array(Type.String(), {
              minItems: 1,
              maxItems: 3,
              description: 'The address lines the restaurant is located',
            }),
          ),
          postalCode: Type.Optional(
            Type.String({ description: 'The post code the restaurant is located' }),
          ),
        },
        { description: 'The address of the restaurant' },
      ),
    ),
    applicationMetadata: Type.Optional(
      Type.Union([
        Type.Object(
          {
            applicationType: Type.Optional(
              Type.Union([
                Type.Union(
                  [Type.Literal('Unknown'), Type.Literal('Standard'), Type.Literal('NonStandard')],
                  { description: 'The type of sign up application i.e. Standard, Non-Standard.' },
                ),
                Type.Null(),
              ]),
            ),
            occupancyType: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('Unknown'),
                    Type.Literal('Single'),
                    Type.Literal('MultipleBusinessSingleOwnership'),
                    Type.Literal('MultipleBusinessMultipleOwnership'),
                    Type.Literal('Other'),
                  ],
                  {
                    description:
                      'The nature of occupancy that restaurant is using e.g Single, Multiple businesses under one ownership, Multiple businesses under multiple ownership etc...',
                  },
                ),
                Type.Null(),
              ]),
            ),
            premiseType: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('Unknown'),
                    Type.Literal('HighStreet'),
                    Type.Literal('GhostKitchen'),
                    Type.Literal('Residential'),
                    Type.Literal('PubOrHotelSameName'),
                    Type.Literal('PubOrHotelDifferentName'),
                    Type.Literal('PubOrHotelLeased'),
                    Type.Literal('PubOrHotelUnknown'),
                    Type.Literal('Unit'),
                    Type.Literal('Stall'),
                    Type.Literal('ShoppingCentre'),
                    Type.Literal('Van'),
                    Type.Literal('Other'),
                  ],
                  {
                    description:
                      'The type of premises that restaurant is using e.g Pub, Hotel, Stall etc...',
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Extra information about the restaurant, like the premises and ownership status',
          },
        ),
        Type.Null(),
      ]),
    ),
    applicationState: Type.Optional(ApplicationStateSchema),
    bankDetails: Type.Optional(
      Type.Object(
        {
          accountHolderName: Type.Optional(
            Type.String({ description: 'The name on the bank account' }),
          ),
          bankAccountNumber: Type.Optional(Type.String({ description: 'The bank account number' })),
          bankName: Type.Optional(Type.String({ description: 'The name of the bank' })),
          bankSortCode: Type.Optional(Type.String({ description: 'The sort code' })),
        },
        { description: 'Account holder information for the restaurant' },
      ),
    ),
    createdDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the restaurant was created [YYYY-MM-DDThh:mm:ssZ (UTC)]',
      }),
    ),
    fulfilment: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('DeliveryAndCollection'),
                Type.Literal('CollectionOnly'),
                Type.Literal('JustEatDelivery'),
              ],
              { description: 'The delivery type of the restaurant' },
            ),
          ),
        },
        { description: 'The delivery type of the restaurant' },
      ),
    ),
    hygiene: Type.Optional(
      Type.Object(
        { rating: Type.Optional(Type.String({ description: 'The rating score' })) },
        { description: 'The food hygiene rating for the restaurant' },
      ),
    ),
    lastUpdatedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the restaurant was last updated [YYYY-MM-DDThh:mm:ssZ (UTC)]',
      }),
    ),
    menu: Type.Optional(
      Type.Object(
        {
          requestedCuisines: Type.Optional(
            Type.Array(Type.String(), {
              minItems: 1,
              maxItems: 2,
              description: 'The restaurant cuisines',
            }),
          ),
        },
        { description: 'The restaurant menu' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the restaurant' })),
    owner: Type.Optional(
      Type.Object(
        {
          emailAddress: Type.Optional(
            Type.String({ description: 'The email address of the restaurant owner' }),
          ),
          familyName: Type.Optional(
            Type.String({ description: 'The last name of the restaurant owner' }),
          ),
          givenName: Type.Optional(
            Type.String({ description: 'The first name of the restaurant owner' }),
          ),
          phoneNumber: Type.Optional(
            Type.String({ description: 'The phone number of the restaurant owner' }),
          ),
        },
        { description: 'The restaurant owner' },
      ),
    ),
  },
  {
    ref: 'restaurant',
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
  },
)

export type Restaurant = Static<typeof RestaurantSchema>

export const RestaurantDetailsUpdatedSchema = Type.Object(
  {
    event: Type.Optional(Type.Literal('RestaurantUpdated')),
    restaurants: Type.Optional(
      Type.Array(
        Type.Object({
          city: Type.Optional(Type.String()),
          firstLine: Type.Optional(Type.String()),
          id: Type.Optional(Type.Number({ description: 'The JUST EAT restaurant id' })),
          latitude: Type.Optional(Type.Number()),
          longitude: Type.Optional(Type.Number()),
          name: Type.Optional(Type.String()),
          postcode: Type.Optional(Type.String()),
        }),
      ),
    ),
    tenant: Type.Optional(Type.String({ description: 'The country the restaurant(s) exists in' })),
  },
  { ref: 'restaurant-details-updated' },
)

export type RestaurantDetailsUpdated = Static<typeof RestaurantDetailsUpdatedSchema>

export const RestaurantHoursChangedSchema = Type.Object(
  {
    Event: Type.Optional(Type.Literal('OpenHoursForRestaurantChanged')),
    OpenHours: Type.Optional(
      Type.Array(
        Type.Object({
          CloseTime: Type.Optional(
            Type.String({
              description:
                'The close time (HH:mm) (Wide clock, i.e. if before start it is following day)',
            }),
          ),
          Closed: Type.Optional(
            Type.Boolean({ description: 'The restaurant is closed for the day' }),
          ),
          DayOfWeek: Type.Optional(
            Type.Union(
              [
                Type.Literal('Sunday'),
                Type.Literal('Monday'),
                Type.Literal('Tuesday'),
                Type.Literal('Wednesday'),
                Type.Literal('Thursday'),
                Type.Literal('Friday'),
                Type.Literal('Saturday'),
              ],
              { description: 'The day of the week the times are for.' },
            ),
          ),
          OpenTime: Type.Optional(Type.String({ description: 'The open time (HH:mm)' })),
        }),
      ),
    ),
    RestaurantReference: Type.Optional(Type.String({ description: 'The JUST EAT Restaurant Id' })),
    Tenant: Type.Optional(Type.String({ description: 'The country the restaurant exists in' })),
  },
  { ref: 'restaurant-hours-changed' },
)

export type RestaurantHoursChanged = Static<typeof RestaurantHoursChangedSchema>

export const RestaurantInformationUpdatedSchema = Type.Object(
  {
    RestaurantInformationUpdated: Type.Optional(
      Type.Object({
        RestaurantId: Type.Optional(Type.String({ description: 'The JUST EAT Restaurant Id' })),
        RestaurantInfo: Type.Optional(
          Type.Object({
            address: Type.Optional(
              Type.Object({
                city: Type.Optional(Type.String()),
                firstLine: Type.Optional(Type.String()),
                location: Type.Optional(
                  Type.Object({
                    lat: Type.Optional(Type.Number()),
                    lng: Type.Optional(Type.Number()),
                  }),
                ),
                postcode: Type.Optional(Type.String()),
              }),
            ),
            allergenPhoneNumber: Type.Optional(Type.String()),
            allergenUrl: Type.Optional(Type.String()),
            alternativeOwnerName: Type.Optional(Type.String()),
            alternativeOwnerNumber: Type.Optional(Type.String()),
            brandName: Type.Optional(Type.String()),
            companyNo: Type.Optional(Type.String()),
            email: Type.Optional(Type.String()),
            id: Type.Optional(Type.Integer()),
            legalName: Type.Optional(Type.String()),
            logoUrl: Type.Optional(Type.String()),
            mobileNumber: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
            openingClosingTimes: Type.Optional(
              Type.Object({
                fridayClosed: Type.Optional(Type.Boolean()),
                fridayClosingTimeOfDay: Type.Optional(Type.String()),
                fridayOpeningTimeOfDay: Type.Optional(Type.String()),
                mondayClosed: Type.Optional(Type.Boolean()),
                mondayClosingTimeOfDay: Type.Optional(Type.String()),
                mondayOpeningTimeOfDay: Type.Optional(Type.String()),
                saturdayClosed: Type.Optional(Type.Boolean()),
                saturdayClosingTimeOfDay: Type.Optional(Type.String()),
                saturdayOpeningTimeOfDay: Type.Optional(Type.String()),
                sundayClosed: Type.Optional(Type.Boolean()),
                sundayClosingTimeOfDay: Type.Optional(Type.String()),
                sundayOpeningTimeOfDay: Type.Optional(Type.String()),
                thursdayClosed: Type.Optional(Type.Boolean()),
                thursdayClosingTimeOfDay: Type.Optional(Type.String()),
                thursdayOpeningTimeOfDay: Type.Optional(Type.String()),
                tuesdayClosed: Type.Optional(Type.Boolean()),
                tuesdayClosingTimeOfDay: Type.Optional(Type.String()),
                tuesdayOpeningTimeOfDay: Type.Optional(Type.String()),
                wednesdayClosed: Type.Optional(Type.Boolean()),
                wednesdayClosingTimeOfDay: Type.Optional(Type.String()),
                wednesdayOpeningTimeOfDay: Type.Optional(Type.String()),
              }),
            ),
            ownerName: Type.Optional(Type.String()),
            phoneNumber: Type.Optional(Type.String()),
            seoName: Type.Optional(Type.String()),
            signupReference: Type.Optional(Type.String()),
          }),
        ),
        Tenant: Type.Optional(Type.String({ description: 'The country the restaurant exists in' })),
      }),
    ),
    event: Type.Optional(Type.Literal('RestaurantInformationUpdated')),
  },
  { ref: 'restaurant-information-updated' },
)

export type RestaurantInformationUpdated = Static<typeof RestaurantInformationUpdatedSchema>

export const RestaurantOfflineStatus2Schema = Type.Object(
  {
    Event: Type.Optional(Type.Literal('RestaurantOfflineStatus')),
    RestaurantOfflineStatus: Type.Optional(RestaurantOfflineStatusSchema),
    RestaurantReference: Type.Optional(Type.String({ description: 'The JUST EAT Restaurant Id' })),
  },
  { ref: 'restaurant-offline-status' },
)

export type RestaurantOfflineStatus2 = Static<typeof RestaurantOfflineStatus2Schema>

export const RestaurantStatusSchema = Type.Object(
  {
    Event: Type.Optional(Type.Literal('RestaurantStatusChange')),
    Message: Type.Optional(
      Type.String({
        description:
          'This field should not be used but has been left in the callback for backwards compatibility purposes',
        deprecated: true,
      }),
    ),
    RestaurantReference: Type.Optional(Type.String({ description: 'The JUST EAT Restaurant Id' })),
    Status: Type.Optional(Type.Union([Type.Literal('online'), Type.Literal('offline')])),
  },
  { ref: 'restaurant-status' },
)

export type RestaurantStatus = Static<typeof RestaurantStatusSchema>

export const RestaurantEmailAddressSchema = Type.Object(
  {
    emailAddress: Type.Optional(
      Type.String({
        description: 'The email address of the restaurant that the login link will be sent to',
      }),
    ),
  },
  { ref: 'restaurantEmailAddress' },
)

export type RestaurantEmailAddress = Static<typeof RestaurantEmailAddressSchema>

export const SearchAddressSchema = Type.Object(
  {
    City: Type.Optional(Type.String({ description: 'City the restaurant is in' })),
    FirstLine: Type.Optional(
      Type.String({ description: "First line of the restaurant's address" }),
    ),
    Latitude: Type.Optional(Type.Number({ description: 'Latitude of the restaurant' })),
    Longitude: Type.Optional(Type.Number({ description: 'Longitude of the restaurant' })),
    Postcode: Type.Optional(Type.String({ description: 'Postcode of the restaurant' })),
  },
  { ref: 'search-address', description: 'The address of the restaurant' },
)

export type SearchAddress = Static<typeof SearchAddressSchema>

export const SearchRestaurant2Schema = Type.Object(
  {
    Address: Type.Optional(SearchAddressSchema),
    DeliveryEtaMinutes: Type.Optional(DeliveryEtaMinutesSchema),
    DriveDistance: Type.Optional(
      Type.Number({
        description: 'The distance to drive from restaurant to delivery location in miles',
      }),
    ),
    DriveInfoCalculated: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating that the driving information has been calculated',
      }),
    ),
    Id: Type.Optional(Type.Number({ description: 'The id of the restaurant' })),
    IsOpenNowForDelivery: Type.Optional(
      Type.Boolean({ description: 'Indicates the restaurant is now open for delivery' }),
    ),
    Name: Type.Optional(Type.String({ description: 'The name of the restaurant' })),
    UniqueName: Type.Optional(
      Type.String({ description: 'The unique name of the restaurant on Just Eat' }),
    ),
    Url: Type.Optional(Type.String({ description: "The URL of the restaurant's menu page" })),
  },
  { ref: 'search-restaurant' },
)

export type SearchRestaurant2 = Static<typeof SearchRestaurant2Schema>

export const SearchRestaurantsSchema = Type.Object(
  {
    Restaurants: Type.Optional(
      Type.Array(SearchRestaurant2Schema, {
        description: 'A list of restaurants matching the search criteria',
      }),
    ),
  },
  { ref: 'search-restaurants' },
)

export type SearchRestaurants = Static<typeof SearchRestaurantsSchema>

export const SegmentationHistorySchema = Type.Object(
  {
    dateAssessed: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when the segmentation assessment was made',
      }),
    ),
    hasLocalLegendCriteriaBeenMet: Type.Optional(
      Type.Boolean({
        description:
          'Represents if the restaurant achieved local legend status at that point or not',
      }),
    ),
    status: Type.Optional(AssessmentStatusTypesSchema),
  },
  {
    ref: 'segmentationHistory',
    description:
      'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
    examples: [
      { dateAssessed: '2019-12-31T00:00:00Z', hasLocalLegendCriteriaBeenMet: true, status: 1 },
    ],
  },
)

export type SegmentationHistory = Static<typeof SegmentationHistorySchema>

export const SegmentationHistoryListSchema = Type.Array(SegmentationHistorySchema, {
  ref: 'segmentationHistoryList',
  description:
    'Represents list of last four segmentation statuses, sorted reverse chronologically by assessment date.',
})

export type SegmentationHistoryList = Static<typeof SegmentationHistoryListSchema>

export const SegmentationStatusDetailSchema = Type.Object(
  {
    customerExperienceScore: Type.Optional(CustomerExperienceScoreDetailSchema),
    hygiene: Type.Optional(HygieneScoreDetailSchema),
    onItsWayPercentage: Type.Optional(OnItsWayPercentageSchema),
    orderScore: Type.Optional(OrderScoreDetailSchema),
  },
  {
    ref: 'segmentationStatusDetail',
    description: 'Represent the details of segmentation status sub-scores',
  },
)

export type SegmentationStatusDetail = Static<typeof SegmentationStatusDetailSchema>

export const SegmentationStatusSchema = Type.Object(
  {
    details: Type.Optional(SegmentationStatusDetailSchema),
    id: Type.Optional(Type.Number({ description: 'The JUST EAT restaurant id' })),
    lastUpdated: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp of last status change' }),
    ),
    status: Type.Optional(AssessmentStatusTypesSchema),
  },
  { ref: 'segmentationStatus' },
)

export type SegmentationStatus = Static<typeof SegmentationStatusSchema>

export const SendToPosFailedSchema = Type.Object(
  { OrderId: Type.Optional(Type.String()) },
  { ref: 'send-to-pos-failed' },
)

export type SendToPosFailed = Static<typeof SendToPosFailedSchema>

export const SupportRequest2Schema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'Detail of the request' })),
    orderid: Type.Optional(
      Type.String({ description: 'The id of the order this request relates to' }),
    ),
    subject: Type.Optional(Type.String({ description: 'What is this request about?' })),
  },
  { ref: 'supportRequest' },
)

export type SupportRequest2 = Static<typeof SupportRequest2Schema>

export const TenantsSchema = Type.Union(
  [
    Type.Literal('au'),
    Type.Literal('ca'),
    Type.Literal('dk'),
    Type.Literal('es'),
    Type.Literal('ie'),
    Type.Literal('it'),
    Type.Literal('nz'),
    Type.Literal('uk'),
  ],
  { ref: 'tenants' },
)

export type Tenants = Static<typeof TenantsSchema>

export const UpdateOrderTimeRequest2Schema = Type.Object(
  {
    lowerBoundMinutes: Type.Optional(
      Type.Integer({ description: 'Order time lower bound value, in minutes.' }),
    ),
    upperBoundMinutes: Type.Optional(
      Type.Integer({ description: 'Order time upper bound value, in minutes.' }),
    ),
  },
  {
    ref: 'updateOrderTimeRequest',
    description: 'Request object for order time update',
    examples: [{ lowerBoundMinutes: 35, upperBoundMinutes: 50 }],
  },
)

export type UpdateOrderTimeRequest2 = Static<typeof UpdateOrderTimeRequest2Schema>

export const ExpiresAfterHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const RetryAfterHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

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
      schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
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
      schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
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
      schema: resolver(toStandardSchemaV1(_500ErrorSchemaSchema)),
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
      schema: resolver(toStandardSchemaV1(_5XXErrorSchemaSchema)),
    },
  },
  description: 'Service Unavailable',
  headers: { 'Retry-After': { $ref: '#/components/headers/Retry-After' } },
}
